/* Visual Design · Unit 4 · Color */
ICA.addUnit({
  id:"d1u4", track:"d1", n:4, title:"Color", icon:"🎨",
  blurb:"How color works and how to use it with care. You learn how the eye and brain make color, the three dimensions of every color, the color wheel and its harmonies, and what research does and doesn’t show about color, mood and meaning across cultures. Then you learn the practical side: RGB, CMYK and HEX codes, contrast that meets WCAG, designing for people with color vision deficiency, and building a palette. You start and finish the unit by recoloring the same social media post, so you can see what changed.",
  goals:[
    "Explain how light, the eye and the brain together make the colors we see, and why context changes them",
    "Describe any color by its hue, value and saturation, and make tints, tones and shades",
    "Use the color wheel to build complementary, analogous, triadic and other harmonies",
    "Judge claims about color and mood by their evidence, and avoid overclaiming",
    "Research what colors mean to a real audience instead of trusting a single meaning chart",
    "Read and write colors as RGB, HEX and HSL, and know why print uses CMYK and color profiles",
    "Check text and graphics against the WCAG 2.2 contrast rules and fix colors that fail",
    "Design so that people with color vision deficiency get the same information",
    "Build a small palette with clear roles, from a harmony or from a photo, and use it to recolor a design"
  ],
  read:[
    {book:"gdppf", where:"Chapter 4, Section 4.2 “Colour Science”", note:"An open graphic design textbook. This section covers light, the eye, additive and subtractive color, and how context changes what we see. Lessons 1 and 6 point to it."}
  ],
  sources:[
    {t:"Graphic Design and Print Production Fundamentals, 4.2 Colour Science (BCcampus, CC BY 4.0)", url:"https://opentextbc.ca/graphicdesign/chapter/colour-science/"},
    {t:"W3C: Understanding WCAG 2.2, Success Criterion 1.4.3 Contrast (Minimum)", url:"https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum"},
    {t:"MedlinePlus Genetics: Color vision deficiency (US National Library of Medicine)", url:"https://medlineplus.gov/genetics/condition/color-vision-deficiency/"},
    {t:"Jonauskaite et al. (2020), Universal patterns in color-emotion associations are further shaped by linguistic and geographic proximity (Psychological Science, author copy)", url:"https://biopen.bi.no/bi-xmlui/bitstream/11250/2761614/1/Jonauskaite_etal_2020_PsychScience.pdf"},
    {t:"Elliot (2015), Color and psychological functioning: a review of theoretical and empirical work (Frontiers in Psychology, open access)", url:"https://www.frontiersin.org/articles/10.3389/fpsyg.2015.00368/full"}
  ],
  checkpoint:["d1u4-q03","d1u4-q09","d1u4-q16","d1u4-q22","d1u4-q26","d1u4-q32","d1u4-q37","d1u4-q40","d1u4-q45","d1u4-q50","d1u4-q52","d1u4-q58","d1u4-q64"],
  lessons:[
  /* ===================== LESSON 1 · How we see color ===================== */
  {id:"d1u4-l1", title:"How we see color", minutes:70,
   hook:{q:"A small gray square is placed on a black background. An identical gray square is placed on a white background. What do most people see?", options:["The square on black looks lighter","Both squares look exactly the same","The square on white looks lighter"], answer:0,
     reveal:"**The square on black looks lighter.** The two grays are the same color code, but the brain judges each color against its neighbors. A dark surround makes a gray look lighter, and a light surround makes it look darker. Color belongs to paint and pixels, and it is also something your eye and brain make. This lesson shows how, and what that means for design."},
   goals:[
     "Recolor a social media post as a starting design, to compare with at the end of the unit",
     "Explain the three parts of seeing color: light, the object and the observer",
     "Describe how three types of cone cells and opponent channels in the eye and brain create color",
     "Recognize simultaneous contrast and color constancy, and test colors in their real setting"
   ],
   learn:[
    {h:"Color happens in three places", body:[
      {lead:"A red tomato isn’t red in the dark. Color needs light, an object and someone to see it."},
      "Color scientists describe a **color event** with three parts. There is a **light source**, such as the sun, a lamp or a screen. There is an **object**, which keeps some of the light and sends the rest back. And there is an **observer**: an eye and a brain that turn that light into the experience of color.",
      {fig:'<svg viewBox="0 0 340 132"><rect x="10" y="22" width="58" height="8" fill="#6a3df0"/><rect x="10" y="30" width="58" height="8" fill="#2b6fe0"/><rect x="10" y="38" width="58" height="8" fill="#1aa35a"/><rect x="10" y="46" width="58" height="8" fill="#f2d21b"/><rect x="10" y="54" width="58" height="8" fill="#f28a1b"/><rect x="10" y="62" width="58" height="8" fill="#e0301e"/><path class="d-ink" d="M74 46 H92 M86 40 L92 46 L86 52" stroke-width="2"/><circle cx="124" cy="46" r="24" fill="#e0301e"/><path class="d-ink" d="M154 46 H172 M166 40 L172 46 L166 52" stroke-width="2"/><ellipse class="d-ink" cx="206" cy="46" rx="26" ry="15" stroke-width="2"/><circle class="d-inkf" cx="206" cy="46" r="8"/><path class="d-ink" d="M238 46 H256 M250 40 L256 46 L250 52" stroke-width="2"/><path class="d-lup" d="M268 46 C268 26 288 22 298 28 C310 20 330 30 326 46 C334 60 316 72 300 66 C288 74 266 66 268 46 Z" stroke-width="2"/><text x="39" y="96" text-anchor="middle" font-weight="bold">Light</text><text x="124" y="96" text-anchor="middle" font-weight="bold">Object</text><text x="206" y="96" text-anchor="middle" font-weight="bold">Eye</text><text x="297" y="96" text-anchor="middle" font-weight="bold">Brain</text><text class="s" x="39" y="114" text-anchor="middle">all colors</text><text class="s" x="124" y="114" text-anchor="middle">sends red</text><text class="s" x="206" y="114" text-anchor="middle">3 cone types</text><text class="s" x="297" y="114" text-anchor="middle">“red!”</text></svg>', alt:"Four steps from left to right with arrows between them. Light: a band of six colors from violet to red. Object: a red circle. Eye: an eye shape. Brain: a cloud shape. Under them: all colors, sends red back, three cone types, red.", cap:"The color event. Change any one part, the light, the object or the viewer, and the color you see changes."},
      "This matters for design. The same poster looks different under a warm lamp, in bright sunlight and on a phone screen at night. The same color code can look different next to other colors. A good designer checks colors in the places where people will really see them."
    ]},
    {h:"Your starting design", body:[
      "Before you learn anything new, recolor one design. In lesson 11 you will do the same task again, and the Design Lab will show the two versions side by side. Don’t study first. Do what feels right today.",
      {lab:"design", tool:"poster", task:"d1u4-l1-s0", start:"social-square", textLabel:"Your brief", t:"Starting task: recolor the Repair Café post",
       prompt:"Recolor the square Repair Café post. Change only the colors: the background, the text, and the picture at the top. Make it feel welcoming and make every line easy to read. Work quickly, then save.",
       text:"**Starting task: recolor the Repair Café post.**\n\nA repair café is a free event where volunteers help people fix broken things: lamps, clothes, bicycles, toasters. The library hall hosts one every month. The organizers want a square post for social media.\n\n**Your task:** the lab opens their post. Keep the words, sizes and positions. Change only the **colors**:\n\n· the page background (under **Page and grid**, tap **Background**)\n· the color of each text block (tap the text, then **Color**)\n· the picture at the top (tap it, then choose under **Pattern colors**: **Grays only**, **Custom** two colors, or **My palette** if you made one in the Color Studio)\n\n**Aim:** the post should feel friendly and welcoming, and every line should be easy to read on a phone.\n\nThere is no wrong answer. In lesson 11 you will recolor the same post again and compare.",
       rubric:["Every line of text is easy to read","The colors feel friendly and welcoming","One color leads and the others support it","The date and time are easy to find","I saved my design in the lab"]},
      "Tap a text block to select it. Its **Color** choices appear beside the page (on a phone, below it): **Basic colors**, **Used on this page** and **Custom color**. If you get stuck, tap **?** for help. When you finish, check only the rubric points that are true for you, and keep your design."
    ]},
    {h:"Light and the eye", body:[
      "In the 1660s, Isaac Newton passed sunlight through a glass prism and split it into a band of colors, from violet to red. He showed that white sunlight is a mix of many colors. The light we can see is called **[[visible-spectrum|visible light]]**. Its waves are roughly 400 to 700 nanometers long (a nanometer is a millionth of a millimeter). Books give slightly different limits.",
      "An object looks red because its surface absorbs most of the other wavelengths and sends mostly the long, red ones back to your eye. A leaf sends back mostly green. White paper sends back almost all the light; black cloth absorbs almost all of it.",
      "At the back of the eye, the retina has light-sensitive cells. **[[cone-cell|Cone cells]]** work in good light and give us color. Most people have three types: one most sensitive to short (bluish) waves, one to medium (greenish) waves and one to long (yellowish-red) waves. The brain compares how strongly each type responds. This idea, that three receptors are enough to make every color we see, is called **[[trichromacy]]**. Thomas Young proposed it in 1802, and Hermann von Helmholtz developed it later.",
      {tip:"Three cone types explain why screens need only three colors of light, red, green and blue, to show thousands of colors. Lesson 6 comes back to this."}
    ]},
    {h:"See an afterimage", body:[
      {h:"Your turn 1"},
      "Try this with the drawing below. You need good light and about one minute.",
      {fig:'<svg viewBox="0 0 340 150"><rect x="4" y="4" width="160" height="140" fill="#ffffff" stroke="#999999" stroke-width="2"/><circle cx="84" cy="74" r="52" fill="#00a6a6"/><circle cx="84" cy="74" r="3" fill="#000000"/><rect x="176" y="4" width="160" height="140" fill="#ffffff" stroke="#999999" stroke-width="2"/><circle cx="256" cy="74" r="3" fill="#000000"/></svg>', alt:"Left: a large teal circle with a small black dot in its center. Right: a white square with a small black dot in its center.", cap:"Stare at the left dot, then look at the right dot."},
      {ol:[
        "Look at the black dot in the middle of the teal circle. Keep your eyes still for about 30 seconds.",
        "Then look straight at the black dot in the white square.",
        "Write down what you see, and its color. How long does it last?",
        "Optional: try again with any strongly colored object in your home, then look at a white wall."
      ]},
      "What most people see is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**What most people see.** A pale circle appears in the white square for a few seconds. It is pinkish red: the opposite of teal.",
      "This is an **[[afterimage]]**. Your eye sends color signals to the brain as pairs of opposites: red against green, and blue against yellow, plus light against dark. The physiologist Ewald Hering described these **[[opponent-process|opponent channels]]** in the 1870s. When you stare at teal, the cells that signal it get tired. When you look at white, the opposite signal wins for a moment, so you see red.",
      "Both ideas are true at the same time. Three cone types collect the light, and opponent channels compare their signals. Designers meet opponent effects every day: strong opposite colors side by side can seem to vibrate, and a long look at one bright color changes the next color you see."
    ]},
    {h:"Context changes color", body:[
      "The brain never judges a color alone. It compares it with what is around it. This is called **[[simultaneous-contrast|simultaneous contrast]]**.",
      {fig:'<svg viewBox="0 0 340 236"><rect x="6" y="6" width="158" height="96" fill="#111111"/><rect x="176" y="6" width="158" height="96" fill="#ffffff" stroke="#999999" stroke-width="1"/><rect x="61" y="30" width="48" height="48" fill="#808080"/><rect x="231" y="30" width="48" height="48" fill="#808080"/><rect x="6" y="126" width="158" height="80" fill="#f28a1b"/><rect x="176" y="126" width="158" height="80" fill="#2b6fe0"/><rect x="61" y="142" width="48" height="48" fill="#a89c8c"/><rect x="231" y="142" width="48" height="48" fill="#a89c8c"/><text class="s" x="170" y="118" text-anchor="middle">Same gray in both: #808080</text><text class="s" x="170" y="226" text-anchor="middle">Same beige in both: #A89C8C</text></svg>', alt:"Top row: a mid-gray square on black and the same mid-gray square on white. Bottom row: a grayish-beige square on orange and the same square on blue.", cap:"Each pair of small squares has the same color code. Most people see the gray on black as lighter, and the beige on orange as bluer and cooler than the beige on blue."},
      "Two things happen. A dark surround makes a color look lighter, and a light surround makes it look darker. A strongly colored surround also pushes a color toward its opposite: a gray square on orange looks slightly blue.",
      "This happens to everyone. A contrast checker (lesson 7) measures the codes, but only your eyes show what the neighbors do."
    ]},
    {h:"A discovery in a tapestry factory", body:[
      "In 1839, the French chemist Michel-Eugène Chevreul published a book about this. He ran the dye works at the Gobelins tapestry factory in Paris. Weavers had complained that some dyes looked wrong, but the dyes were fine. The colors next to them had changed how they looked. Over a century later, the artist and teacher Josef Albers built a whole course on the idea. His book *Interaction of Color* (1963) shows the same color looking like two different colors, and two different colors looking the same.",
      {key:"A color has no fixed look. Judge every color next to the colors that will really surround it."}
    ]},
    {h:"Make the illusion yourself", body:[
      {h:"Your turn 2"},
      "Build a simultaneous contrast test in the Design Lab, then use it to see how far context can push a color.",
      {lab:"design", tool:"poster", task:"d1u4-l1-s1", start:"poster-blank", textLabel:"Your brief", t:"Your turn 2: one gray, two backgrounds",
       prompt:"Build a simultaneous contrast test: the same gray square on a dark and on a light background, then on two strong colors. Then change one of the grays until the two squares LOOK the same, and write down both color codes.",
       text:"**One gray, two backgrounds.**\n\n**Step 1.** First, under **Page and grid**, tap **Background** and make the page light gray (#D9D9D9). Otherwise your white shape will be invisible on the white page. Add a large shape on the left half of the page and color it near-black (#111111). Add a large shape on the right half and color it white (#FFFFFF). Make sure Grid is on, so they line up.\n\n**Step 2.** Add a small square in the middle of each large shape. Color both #808080, using **Custom color**.\n\n**Step 3.** Look. Which small square seems lighter?\n\n**Step 4.** Now change the gray on the **dark** side, step by step, until the two small squares look the same to you. Write down its code.\n\n**Step 5 (optional).** Below, repeat with an orange and a blue background, and one beige square on each (#A89C8C).\n\nSave a version after Step 3 and another after Step 4.",
       rubric:["The two large shapes are clearly dark and light","Both small squares started with the same code, #808080","I changed one gray until they looked the same, and wrote down its code","I tried the colored backgrounds too, or explained why not","I saved two versions"]},
      "Add shapes with **＋ Shape** under the page. The **Fill** of a shape has a **Custom color** box where you can type a code. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Step 3: the gray on black looks lighter than the gray on white.\n\nStep 4: to make them look equal, I made the gray on black darker. At #6E6E6E they looked about the same to me. That is a big change: the two codes are clearly different.\n\nStep 5: the beige on orange looked bluish and gray; on blue it looked warmer, almost pink.", label:"Model answer to Your turn 2"},
      "Your number will be different, because people see slightly differently and screens differ. Most people need a clearly darker gray on the dark side. That is the point: **equal codes don’t always look equal**, and the effect is strong enough to matter on a real poster or screen."
    ]},
    {h:"Color constancy", body:[
      "Here is the opposite surprise. A white sheet of paper sends back yellowish light under a warm lamp and bluish light in the shade. Yet you still see it as white. The brain estimates the light in the scene and partly removes it. This is **[[color-constancy|color constancy]]**.",
      "Color constancy helps in daily life: a banana looks yellow at noon and at sunset. But it is not perfect, and cameras don’t have it in the same way. A phone camera guesses the light with its **white balance** setting, and it sometimes guesses wrong. That is why a photo taken under a warm lamp can look orange, even though the room looked normal to you.",
      "For designers this means two things. Colors in photos are not always the colors of the real object. And a printed piece should be checked in the kind of light where people will see it: a store under warm lamps, a bus stop in daylight, an office under white ceiling lights."
    ]},
    {h:"Catch your camera guessing", body:[
      {h:"Your turn 3"},
      "You need a sheet of white paper, your phone camera, and two kinds of light: daylight near a window, and a warm lamp in the evening or in a dim room. If it is daytime now, take the first photo today and the second one this evening, then come back to finish.",
      {ol:[
        "Photograph the paper near a window in daylight. Fill most of the photo with the paper.",
        "Photograph it again under a warm lamp, without flash.",
        "Look at the room with your own eyes. Does the paper look white in both places?",
        "Compare the two photos side by side. Describe the color of the paper in each.",
        "Optional: open the **Color Studio** in the Design Lab, go to **Palette from a photo**, and choose each photo. The lab finds its main colors. Tap a color under **Your palette** to read its code. The photo stays on your device."
      ]},
      "What people usually find is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"To my eyes, the paper looked white in both places.\n\nDaylight photo: white, slightly blue. The Color Studio found #E8ECEF as the main color.\nLamp photo: clearly yellow-orange. The main color was #E9C99A.", label:"Example result for Your turn 3"},
      "Your codes will differ, and some phones correct the color very well. Most people find that the lamp photo looks warmer than the room did. Your brain corrected the light; the camera corrected only some of it. When you take photos for a design, check their colors, and fix the white balance in a photo app if needed."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Choosing a color from a tiny swatch on a white screen","Test it at real size, next to the real neighboring colors"],["Thinking a color code always looks the same","The same code can look lighter, darker or tinted beside other colors"],["Trusting photos for exact colors","Check white balance; cameras guess the light"],["Checking a print design only on screen","Look at a print in the light where people will see it"],["Thinking color is only in the object","Light, object and viewer all count, and viewers differ"]]}
    ]},
    {h:"Key words", body:[
      {terms:["visible-spectrum","cone-cell","trichromacy","opponent-process"]}
    ]},
    {h:"More key words", body:[
      {terms:["afterimage","simultaneous-contrast","color-constancy"]},
      "Read more: [section 4.2 of the BCcampus textbook](https://opentextbc.ca/graphicdesign/chapter/colour-science/). It covers the color event, the eye, opponency and color constancy."
    ]}
   ],
   try:[
    {id:"d1u4-l1-x1", after:0, type:"order", q:"Put the color event in order, from start to finish.", items:[
      {t:"A light source gives off light of many wavelengths", why:"Without light there is no color."},
      {t:"An object absorbs some wavelengths and sends others back", why:"The object changes the light."},
      {t:"Cone cells in the eye respond to the light", why:"The eye collects the light that reaches it."},
      {t:"The brain compares the signals and you see a color", why:"The experience of color is made in the brain."}
    ]},
    {id:"d1u4-l1-x2", after:2, type:"mcq", q:"A ripe lemon looks yellow in daylight. What is its surface doing?", options:[
      {t:"Sending back mostly yellow wavelengths", ok:true, why:"An object’s color comes from the light it sends back."},
      {t:"Producing its own yellow light", why:"A lemon doesn’t glow; it changes the light that falls on it."},
      {t:"Absorbing all the yellow light", why:"Absorbed light doesn’t reach your eye, so it can’t make the lemon look yellow."},
      {t:"Changing the color of the sunlight into pure yellow", why:"Sunlight stays a mix; the lemon sends back only part of it."}
    ]},
    {id:"d1u4-l1-x3", after:2, type:"mcq", q:"Why can a phone screen show thousands of colors with only red, green and blue lights?", options:[
      {t:"Because three cone types respond to mixes of three lights", ok:true, why:"This is trichromacy: three receptors, so three lights are enough for most colors."},
      {t:"Because red, green and blue are the only colors in sunlight", why:"Sunlight contains all visible wavelengths."},
      {t:"Because the screen secretly has hundreds of colored lights", why:"Each pixel usually has just three: red, green and blue."},
      {t:"Because the brain cannot see yellow or orange", why:"We see them; a screen makes them by mixing red and green light."}
    ]},
    {id:"d1u4-l1-x4", after:4, type:"mcq", q:"You stare at a bright yellow square for 30 seconds, then look at a white wall. Which color is the afterimage most likely to be?", options:[
      {t:"Pale blue", ok:true, why:"Opponent channels pair blue with yellow, so the tired yellow signal lets blue win for a moment."},
      {t:"Pale yellow", why:"An afterimage shows the opposite color, not the same one."},
      {t:"Pale green", why:"Green pairs with red in the opponent channels, not with yellow."},
      {t:"There is never an afterimage after yellow", why:"Any strong color can leave an afterimage."}
    ]},
    {id:"d1u4-l1-x5", after:5, type:"mcq", q:"The small squares A and B have exactly the same color code. Which looks lighter to most people?", fig:'<svg viewBox="0 0 340 150"><rect x="6" y="6" width="158" height="120" fill="#ffffff" stroke="#999999" stroke-width="1"/><rect x="176" y="6" width="158" height="120" fill="#1a1a1a"/><rect x="61" y="42" width="48" height="48" fill="#7a7a7a"/><rect x="231" y="42" width="48" height="48" fill="#7a7a7a"/><text x="85" y="144" text-anchor="middle" font-weight="bold">A</text><text x="255" y="144" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"Square A: a mid-gray square on a white background. Square B: the same mid-gray square on a near-black background.", cap:"Both small squares are #7A7A7A.", options:[
      {t:"A", why:"A light surround makes a gray look darker, so A tends to look darker."},
      {t:"B", ok:true, why:"A dark surround makes the gray look lighter. This is simultaneous contrast."},
      {t:"They look exactly the same", why:"They have the same code, but most people see B as lighter because of its surround."}
    ]},
    {id:"d1u4-l1-x8", after:5, type:"mcq", q:"Squares A and B have the same color code. Which one looks bluer and cooler to most people?", fig:'<svg viewBox="0 0 340 130"><rect x="6" y="6" width="158" height="100" fill="#f28a1b"/><rect x="176" y="6" width="158" height="100" fill="#2b6fe0"/><rect x="61" y="32" width="48" height="48" fill="#a89c8c"/><rect x="231" y="32" width="48" height="48" fill="#a89c8c"/><text x="85" y="124" text-anchor="middle" font-weight="bold">A</text><text x="255" y="124" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"A: a grayish-beige square on orange. B: the same square on blue.", options:[
      {t:"A", ok:true, why:"The orange surround pushes the beige toward its opposite, blue."},
      {t:"B", why:"On blue, the beige is pushed toward orange, so it looks warmer."},
      {t:"They look the same", why:"The code is the same, but the surrounds change how the squares look."}
    ]},
    {id:"d1u4-l1-x6", after:9, type:"sort", q:"Which effect explains each situation?", buckets:["Simultaneous contrast","Color constancy"], items:[
      {t:"A beige button looks bluish on an orange web page", b:0, why:"The orange surround pushes the beige toward its opposite."},
      {t:"A white shirt still looks white to you under a yellow lamp", b:1, why:"The brain removes much of the lamp’s color."},
      {t:"Gray text looks lighter on a black slide than on a white one", b:0, why:"The surround changes how light it looks."},
      {t:"Your friend’s face looks normal at sunset and at noon", b:1, why:"The brain adjusts for the changing light."},
      {t:"The same green looks brighter beside dark navy than beside pale mint", b:0, why:"Its neighbors change how it looks."}
    ]},
    {id:"d1u4-l1-x7", after:11, type:"mcq", q:"Amara chose a soft blue for a café menu by looking at a small swatch on her white laptop screen. The printed menus will hang on a dark wooden wall under warm lamps. What should she do before printing them all?", options:[
      {t:"Print one test menu and look at it on that wall, under those lamps", ok:true, why:"Light and neighboring colors both change how the blue looks."},
      {t:"Nothing, because a color code always looks the same everywhere", why:"Both simultaneous contrast and the lamps can change the look."},
      {t:"Turn her laptop screen brighter and check the same small swatch again", why:"A brighter screen doesn’t show the wall or the lamps."},
      {t:"Choose the color again from a bigger swatch on the same screen", why:"A bigger swatch helps a little, but it still isn’t the real setting."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Context hunt", how:["Find one place where the same color looks different because of what is around it: a white plate on two tablecloths, a gray sweater beside two other clothes, a sign on two walls.","Photograph both, or describe them in a few words."]},
     {t:"One color, three lights", how:["Choose a colored object: a mug, a book cover, a scarf.","Look at it in daylight, under a warm lamp and under your phone’s flashlight. Write one sentence about each."]},
     {t:"Reflect", how:["Where would these effects matter for something you might design: a sign, a menu, a slide, a social post?"]}
   ], proof:"Your starting Repair Café design saved in the Design Lab, your afterimage notes, two versions of your gray-square test, and two photos of the same white paper."},
   read:[{book:"gdppf", where:"Chapter 4, Section 4.2 “Colour Science”", note:"Optional. Read “The Colour Event”, “Trichromacy”, “Opponency” and “Colour Constancy”."}],
   sources:[
     {t:"Graphic Design and Print Production Fundamentals, 4.2 Colour Science (BCcampus, CC BY 4.0)", url:"https://opentextbc.ca/graphicdesign/chapter/colour-science/"},
     {t:"Britannica: Human eye, Colour vision", url:"https://www.britannica.com/science/human-eye/Colour-vision"}
   ]
  },
  /* ===================== LESSON 2 · Hue, value and saturation ===================== */
  {id:"d1u4-l2", title:"Hue, value and saturation", minutes:65,
   hook:{q:"Pure yellow and pure blue are both as strong as a screen can make them. If you print them in black and white, what happens?", options:["Yellow turns pale gray and blue turns dark gray","Both turn the same middle gray","Both disappear"], answer:0,
     reveal:"**Yellow becomes almost white, and blue becomes dark gray.** Each hue has its own natural lightness. Two colors can be equally strong and still be very different in lightness. To use color well, you need to see three separate things in every color: its hue, its value and its saturation. This lesson teaches you to see and change each one."},
   goals:[
     "Describe any color by its hue, value and saturation",
     "Explain why value matters most for readability and hierarchy",
     "Make tints, tones and shades of one hue",
     "Read HSL numbers and change one dimension at a time in the Color Studio"
   ],
   learn:[
    {h:"Three ways a color can change", body:[
      {lead:"“Make it a bit more blue.” “Make it lighter.” “Make it less loud.” These are three different changes."},
      "Every color you see can be described with three separate dimensions:",
      {list:[
        "**[[hue|Hue]]**: the color family, the name we usually give a color: red, orange, yellow, green, blue, purple.",
        "**[[visual-value|Value]]**: how light or dark it is. You met value in Unit 3.",
        "**[[saturation|Saturation]]**: how strong or pure the color is, from vivid to grayish. Some books call this **chroma** or **intensity**."
      ]},
      {fig:'<svg viewBox="0 0 340 196"><text x="6" y="16" font-weight="bold">Hue changes</text><rect x="6" y="24" width="54" height="34" fill="#c0392b"/><rect x="62" y="24" width="54" height="34" fill="#c07a2b"/><rect x="118" y="24" width="54" height="34" fill="#a9a02b"/><rect x="174" y="24" width="54" height="34" fill="#2bc04f"/><rect x="230" y="24" width="54" height="34" fill="#2b72c0"/><rect x="286" y="24" width="48" height="34" fill="#842bc0"/><text x="6" y="80" font-weight="bold">Value changes</text><rect x="6" y="88" width="54" height="34" fill="#f2d4d1"/><rect x="62" y="88" width="54" height="34" fill="#e39d95"/><rect x="118" y="88" width="54" height="34" fill="#c0392b"/><rect x="174" y="88" width="54" height="34" fill="#8a2a1f"/><rect x="230" y="88" width="54" height="34" fill="#561a13" stroke="#999999" stroke-width="1"/><rect x="286" y="88" width="48" height="34" fill="#2b0d0a" stroke="#999999" stroke-width="1"/><text x="6" y="144" font-weight="bold">Saturation changes</text><rect x="6" y="152" width="54" height="34" fill="#e0281a"/><rect x="62" y="152" width="54" height="34" fill="#c0392b"/><rect x="118" y="152" width="54" height="34" fill="#a64b42"/><rect x="174" y="152" width="54" height="34" fill="#8e5d58"/><rect x="230" y="152" width="54" height="34" fill="#7b6a68"/><rect x="286" y="152" width="48" height="34" fill="#737373"/></svg>', alt:"Three rows of six swatches. Hue changes: red, orange, olive yellow, green, blue, purple. Value changes: the same red from very pale pink through red to almost black. Saturation changes: from vivid red through dusty reds to gray.", cap:"Change one dimension and keep the other two. The red in the middle of each lower row is the same red."},
      "Designers learn to separate these three. When a color feels wrong, it is usually one of them. A calm poster with one “shouting” color may need less saturation, not a new hue. Text that is hard to read usually needs a different value, not a different hue."
    ]},
    {h:"Hue", body:[
      "Hue is what most people mean by “color”. It goes around in a circle: red turns into orange, orange into yellow, then green, blue, purple, and purple leads back to red. Because it is a circle, many color tools give hue as an angle from 0° to 360°. In most digital tools, 0° is red, 120° is green and 240° is blue.",
      "Names for hues are fuzzy. One person’s “turquoise” is another person’s “teal” or “blue-green”, and languages divide the colors in different places. Lesson 5 comes back to this. When you need to be exact, use a color code instead of a name. Lesson 6 explains codes."
    ]},
    {h:"Same hue, different colors", body:[
      {h:"Your turn 1"},
      "Find the three dimensions in your own home. You need your phone camera and a photo editing app (the one built into your phone is enough).",
      {ol:[
        "Find **three objects of about the same hue**, for example three blue things, or three green things: a towel, a book, a cup, a plant.",
        "Photograph them together, side by side, in good light.",
        "For each object, write whether it is **lighter or darker** than the others, and whether it is **more vivid or more grayish**.",
        "Make a copy of the photo and turn it black and white. In most phone photo editors, you can lower **Saturation** to the minimum, or choose a black-and-white filter. If your version looks different, look for a filter called “Mono” or “Black & White”.",
        "Check your notes on lighter and darker against the black-and-white copy."
      ]},
      "What people often notice is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Three blue things: a navy towel, a sky-blue cup and a faded denim book cover.\n\nValue: cup lightest, book in the middle, towel darkest.\nSaturation: cup most vivid, towel fairly strong, book the most grayish.\n\nIn the black-and-white copy, the cup and the book looked closer in value than I expected. The cup’s bright color made it seem lighter than it is.", label:"Example result for Your turn 1"},
      "Many people misjudge value when saturation is high. Vivid colors can seem lighter or more important than they are. The black-and-white copy shows value alone. That is why designers check designs in grayscale, as you did with the Squint test in Unit 3."
    ]},
    {h:"Value matters most", body:[
      "Of the three dimensions, **value** does the most work in a design. It decides whether text can be read, what stands out first and how a design survives a black-and-white copy. In Unit 3 you saw that [[value-contrast|value contrast]] is the main reason text is readable. Two colors of very different hue but the same value can be almost impossible to read together.",
      "Each hue has a natural value at full strength. Yellow is very light. Violet and blue are dark. Red and magenta are in the middle.",
      {fig:'<svg viewBox="0 0 340 128"><rect x="6" y="10" width="38" height="40" fill="#ff0000"/><rect x="48" y="10" width="38" height="40" fill="#ff8000"/><rect x="90" y="10" width="38" height="40" fill="#ffff00"/><rect x="132" y="10" width="38" height="40" fill="#00ff00"/><rect x="174" y="10" width="38" height="40" fill="#00ffff"/><rect x="216" y="10" width="38" height="40" fill="#0055ff"/><rect x="258" y="10" width="38" height="40" fill="#8000ff"/><rect x="300" y="10" width="34" height="40" fill="#ff00ff"/><rect x="6" y="56" width="38" height="40" fill="#7f7f7f"/><rect x="48" y="56" width="38" height="40" fill="#a3a3a3"/><rect x="90" y="56" width="38" height="40" fill="#f7f7f7" stroke="#999999" stroke-width="1"/><rect x="132" y="56" width="38" height="40" fill="#dcdcdc"/><rect x="174" y="56" width="38" height="40" fill="#e5e5e5"/><rect x="216" y="56" width="38" height="40" fill="#686868"/><rect x="258" y="56" width="38" height="40" fill="#606060"/><rect x="300" y="56" width="34" height="40" fill="#919191"/><text class="s" x="170" y="116" text-anchor="middle">Top: full-strength hues. Bottom: their values in gray.</text></svg>', alt:"Top row: eight fully saturated hues: red, orange, yellow, green, cyan, blue, violet, magenta. Bottom row: the same colors turned to gray. Yellow, green and cyan become very light gray; blue and violet become dark gray; red and magenta become middle gray.", cap:"At full strength, yellow is almost as light as white, and blue and violet are dark. Grays calculated from the screen colors."},
      "This is why yellow text on white is hard to read, and why dark blue text on white works well. It is also why a red and a green of similar value, such as a tomato red and a leaf green, can blur together in a black-and-white copy, even though their hues are opposite."
    ]},
    {h:"Saturation", body:[
      "A saturated color is vivid and pure: a fire truck red, a lime green. A less saturated color is muted: dusty pink, olive, slate blue. With no saturation at all, you get a gray.",
      "Strong saturation pulls the eye, like a loud voice. That makes it useful for the one thing you want people to notice, such as a button or a price. But large areas of very saturated color can feel tiring and make text harder to read. Many good designs use **muted colors for large areas** and **one or two saturated colors** as accents.",
      {tip:"If two strong colors seem to “fight” or vibrate where they meet, lower the saturation of one, or change its value so the two are clearly different in lightness."}
    ]},
    {h:"Tints, tones and shades", body:[
      "Painters have old words for three ways to change a color by mixing:",
      {fig:'<svg viewBox="0 0 340 174"><text x="6" y="16" font-weight="bold">Tints: add white</text><rect x="6" y="24" width="80" height="30" fill="#2a8c8c"/><rect x="88" y="24" width="80" height="30" fill="#7fbaba"/><rect x="170" y="24" width="80" height="30" fill="#bfdddd"/><rect x="252" y="24" width="82" height="30" fill="#eaf4f4" stroke="#999999" stroke-width="1"/><text x="6" y="74" font-weight="bold">Tones: add gray</text><rect x="6" y="82" width="80" height="30" fill="#2a8c8c"/><rect x="88" y="82" width="80" height="30" fill="#438986"/><rect x="170" y="82" width="80" height="30" fill="#558686"/><rect x="252" y="82" width="82" height="30" fill="#6b8383"/><text x="6" y="132" font-weight="bold">Shades: add black</text><rect x="6" y="140" width="80" height="30" fill="#2a8c8c"/><rect x="88" y="140" width="80" height="30" fill="#195454"/><rect x="170" y="140" width="80" height="30" fill="#0d2a2a" stroke="#999999" stroke-width="1"/><rect x="252" y="140" width="82" height="30" fill="#061515" stroke="#999999" stroke-width="1"/></svg>', alt:"Three rows starting from the same teal. Tints: teal getting paler toward almost white. Tones: teal getting grayer and duller. Shades: teal getting darker toward almost black.", cap:"Tints, tones and shades of one teal."},
      {list:[
        "A **[[tint]]** is a hue mixed with white. It is lighter and softer: pastel colors are tints.",
        "A **[[color-shade|shade]]** is a hue mixed with black. It is darker and heavier.",
        "A **[[color-tone|tone]]** is a hue mixed with gray. It is less saturated, calmer and more “grown-up”."
      ]},
      "With tints and shades of one hue, you can build a whole design that feels unified. You still get strong value contrast, because the lightest tint and the darkest shade are far apart.",
      "In 1905 the American painter and teacher Albert Munsell published *A Color Notation*. His system describes every color by **hue, value and chroma**, with value in equal-looking steps from black to white. The **[[munsell-system|Munsell system]]** is still used today, for example by soil scientists to record the color of soil. It also helped make hue, value and chroma the usual way to describe a color."
    ]},
    {h:"One hue in the Color Studio", body:[
      {h:"Your turn 2"},
      "Now make tints and shades in the Design Lab’s Color Studio, and watch the numbers change.",
      {lab:"design", tool:"color", task:"d1u4-l2-s1", textLabel:"Your brief", t:"Your turn 2: one hue, many values",
       prompt:"Make a Monochrome palette of one hue. Read the HSL numbers of each color and note which number changes. Then change the Brightness and watch the numbers again. Save the palette.",
       text:"**One hue, many values.**\n\n**Step 1.** Under **Color wheel**, tap **Monochrome**. Drag the big dot on the wheel to a hue you like.\n\n**Step 2.** Under **Your palette**, tap each of the five colors. Write down its **HSL** numbers. HSL means hue, saturation and lightness.\n\n**Step 3.** Which of the three numbers stays almost the same across all five colors? Which ones change?\n\n**Step 4.** Move the **Brightness** slider. What happens to the palette?\n\n**Step 5.** Choose the darkest and lightest colors of your palette. Under **Contrast checker**, put one as the text color and one as the background. Write the ratio.\n\n**Step 6.** Tap **♥ Save this palette**.",
       rubric:["I made a Monochrome palette of one hue","I wrote down the HSL numbers of all five colors","I noted which number stays the same and which ones change","I checked the darkest and lightest colors in the Contrast checker","I saved the palette"]},
      "Tap a color code in the lab to copy it. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Hue: about 200° (a blue).\n\nHSL of my five colors:\n1. 200°, 71%, 58%\n2. 200°, 82%, 78%\n3. 201°, 100%, 93%\n4. 200°, 51%, 40%\n5. 200°, 56%, 21%\n\nThe hue (first number) stayed at about 200° for all five. Saturation and lightness changed.\n\nBrightness: moving it down made the whole palette darker, but the hue didn’t change. The saturation (second number) changed on some colors too. That is normal: the wheel and HSL measure strength in slightly different ways, so darker colors can show a different S.\n\nContrast, darkest on lightest: about 9.5 : 1. The swatches are not in order of lightness, so I used the third number (L) to find the darkest (21%) and the lightest (93%).", label:"Model answer to Your turn 2"},
      "Your numbers depend on the hue and where you dragged the dot. What should match: in a monochrome palette, the **hue number stays the same**, and the other two change. The darkest and lightest colors of a monochrome palette often give strong contrast, so one palette can supply both text and background colors."
    ]},
    {h:"HSL: three numbers you can read", body:[
      "The Color Studio shows each color as **[[hsl-color|HSL]]**: hue, saturation and lightness.",
      {list:[
        "**H** is the hue angle, 0° to 360°.",
        "**S** is the saturation, from 0% (gray) to 100% (as vivid as the screen allows).",
        "**L** is the lightness, from 0% (black) to 100% (white). At 50%, the color is at its purest."
      ]},
      "HSL lets you change one dimension at a time. To make a darker version of a brand color for a button border, keep H and S and lower L. To calm down a loud color, keep H and L and lower S.",
      {warn:"HSL lightness is a math formula, not what your eye sees. Pure yellow and pure blue both have L = 50%, but yellow looks far lighter. To check real readability, always use a contrast checker or a grayscale view, not the L number."}
    ]},
    {h:"A value scale by hand", body:[
      {h:"Your turn 3"},
      "Make a five-step value scale of one hue. Choose paper or ibisPaint X.",
      {ol:[
        "**On paper:** with paints, colored pencils or markers of one hue, fill five boxes in a row, from the lightest tint you can make to the darkest shade. Press lightly or add white for tints; press hard, layer, or add black for shades.",
        "**In ibisPaint X:** make a new canvas. Draw five squares in a row. Fill the middle one with a strong color. For the two on the left, pick the same hue and move the color picker toward white. For the two on the right, move it toward black.",
        "Aim for **equal-looking steps**: each box should differ from its neighbor by about the same amount.",
        "Photograph the scale or save the image, then make a black-and-white copy as in Your turn 1.",
        "In the gray copy, are the steps even? Is any pair of boxes almost the same gray?"
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Hue: green. Boxes: very pale mint, light green, leaf green, forest green, almost black green.\n\nIn the black-and-white copy, boxes 2 and 3 looked almost the same gray, and the jump from 4 to 5 was big. I made box 2 paler and box 4 a little lighter. Then the steps looked more even.", label:"Example result for Your turn 3"},
      "Even steps are hard; professionals find them hard too. Our eyes don’t see lightness in a straight line, which is why Munsell built his value scale by testing what looks equal. The black-and-white copy is your best check. Uneven steps are normal on a first try."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Changing the hue when the problem is value","For readability, change lightness first"],["Using several fully saturated colors in large areas","Mute the big areas; keep strong saturation for accents"],["Trusting the L in HSL as real lightness","Check with a contrast checker or a grayscale copy"],["Yellow or light green text on white","Choose a dark color for text; use yellow as a background or accent"],["Calling colors only by names","Use codes when people must match a color exactly"]]}
    ]},
    {h:"Key words", body:[
      {terms:["hue","visual-value","saturation","tint","color-tone","color-shade","munsell-system","hsl-color"]}
    ]}
   ],
   try:[
    {id:"d1u4-l2-x1", after:0, type:"match", q:"Match each request to the dimension it changes.", pairs:[
      ["“Make it more orange than red.”","Hue","Moving between color families changes hue."],
      ["“Make it darker so the text is easier to read.”","Value","Light and dark is value."],
      ["“Make it less loud and more grayish.”","Saturation","Vivid versus grayish is saturation."]
    ]},
    {id:"d1u4-l2-x2", after:4, type:"mcq", q:"Which text color is easiest to read on white?", fig:'<svg viewBox="0 0 340 120"><rect x="4" y="4" width="332" height="112" fill="#ffffff" stroke="#999999" stroke-width="1"/><text x="20" y="36" font-weight="bold" style="fill:#e6d200">A  Open today</text><text x="20" y="68" font-weight="bold" style="fill:#33cc33">B  Open today</text><text x="20" y="100" font-weight="bold" style="fill:#1f3a93">C  Open today</text></svg>', alt:"Three lines on white: A in bright yellow, B in bright green, C in dark blue.", options:[
      {t:"A", why:"Yellow is naturally very light, so it has little value contrast with white."},
      {t:"B", why:"Bright green is also light; the contrast with white is weak."},
      {t:"C", ok:true, why:"Dark blue is far darker than white: strong value contrast."}
    ]},
    {id:"d1u4-l2-x3", after:4, type:"mcq", q:"Two colors have very different hues but almost the same value. What is likely if one is used for text on the other?", options:[
      {t:"The text will be hard to read", ok:true, why:"Readability depends mostly on value contrast, not hue."},
      {t:"The text will be very easy to read, because different hues always contrast", why:"Different hues with the same value can blur together."},
      {t:"Nothing changes, because value doesn’t matter for text", why:"Value is the main thing that makes text readable."},
      {t:"It depends only on the font", why:"The font matters too, but low value contrast makes any font harder to read."}
    ]},
    {id:"d1u4-l2-x4", after:6, type:"sort", q:"Is each color a tint, a tone or a shade of the original teal?", buckets:["Tint","Tone","Shade"], items:[
      {t:"Teal mixed with a lot of white: pale aqua", b:0, why:"Adding white makes a tint."},
      {t:"Teal mixed with black: deep sea green", b:2, why:"Adding black makes a shade."},
      {t:"Teal mixed with mid-gray: dusty teal", b:1, why:"Adding gray makes a tone."},
      {t:"Teal mixed with a little white: soft teal", b:0, why:"Any amount of white makes a tint."},
      {t:"Teal mixed with a lot of black: almost black teal", b:2, why:"More black makes a darker shade."}
    ]},
    {id:"d1u4-l2-x5", after:9, type:"mcq", q:"A brand’s main color is HSL 210°, 70%, 45%. The designer needs a much paler version of the same color for a background. Which change is best?", options:[
      {t:"Keep H and S, raise L to about 92%", ok:true, why:"Raising lightness makes a pale tint of the same hue."},
      {t:"Change H to 30°", why:"That changes the hue to orange."},
      {t:"Lower S to 0% and keep the other two numbers", why:"That makes gray, not a pale version of the blue."},
      {t:"Lower L to 20%", why:"That makes a dark shade, not a pale background."}
    ]},
    {id:"d1u4-l2-x6", after:9, type:"mcq", q:"Pure yellow and pure blue both have HSL lightness 50%. What does this show?", options:[
      {t:"HSL lightness isn’t what our eyes see", ok:true, why:"Yellow looks far lighter than blue; check with a contrast checker or grayscale."},
      {t:"Yellow and blue look equally light", why:"They don’t: yellow looks much lighter."},
      {t:"Both colors will give the same contrast on white", why:"Blue gives far more contrast on white than yellow."},
      {t:"The HSL numbers must be wrong", why:"The numbers are right; L is a formula, not a measure of perception."}
    ]},
    {id:"d1u4-l2-x7", after:5, type:"mcq", q:"Which poster is likely to be easier to look at for a long time?", fig:'<svg viewBox="0 0 340 150"><rect x="20" y="6" width="130" height="120" fill="#ff00aa"/><rect x="34" y="20" width="102" height="16" fill="#00ff22"/><rect x="34" y="44" width="70" height="8" fill="#ffee00"/><rect x="34" y="58" width="80" height="8" fill="#ffee00"/><circle cx="85" cy="98" r="18" fill="#0022ff"/><rect x="190" y="6" width="130" height="120" fill="#e9e2d6"/><rect x="204" y="20" width="102" height="16" fill="#2f4858"/><rect x="204" y="44" width="70" height="8" fill="#5e6b73"/><rect x="204" y="58" width="80" height="8" fill="#5e6b73"/><circle cx="255" cy="98" r="18" fill="#e4572e"/><text x="85" y="144" text-anchor="middle" font-weight="bold">A</text><text x="255" y="144" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"Poster A: bright magenta background, bright green title bar, yellow text lines and a bright blue circle. Poster B: a muted cream background, a dark slate title bar, gray-blue text lines and one orange circle.", options:[
      {t:"A", why:"Several fully saturated colors in large areas compete and tire the eye."},
      {t:"B", ok:true, why:"Muted large areas with one saturated accent are calmer, and the orange circle still stands out."},
      {t:"Both equally", why:"Large areas of strong saturation are harder to look at."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Describe three colors", how:["Pick three colors you see today: a wall, a bag, a sign.","Describe each with hue, value and saturation, for example “a dark, muted green”."]},
     {t:"Gray check", how:["Take a photo of a poster, sign or package you think is clear.","Turn the photo black and white. Is it still clear? What does the value contrast do?"]},
     {t:"Reflect", how:["Which dimension do you notice least: hue, value or saturation? How will you train your eye to see it?"]}
   ], proof:"A photo of three same-hue objects with your notes, a saved Monochrome palette with HSL numbers, and a five-step value scale with its black-and-white copy."},
   read:[{book:"gdppf", where:"Chapter 4, Section 4.2 “Colour Science”", note:"Optional. The part “Lab Colour Space” shows another way to describe a color by lightness and two color axes."}],
   sources:[
     {t:"Graphic Design and Print Production Fundamentals, 4.2 Colour Science (BCcampus, CC BY 4.0)", url:"https://opentextbc.ca/graphicdesign/chapter/colour-science/"},
     {t:"W3C: WCAG 2.2, relative luminance definition", url:"https://www.w3.org/WAI/WCAG22/Understanding/relative-luminance.html"}
   ]
  },
  /* ===================== LESSON 3 · The color wheel and harmonies ===================== */
  {id:"d1u4-l3", title:"The color wheel and harmonies", minutes:70,
   hook:{q:"What is the opposite of red on the color wheel?", options:["Green","Cyan, a bright blue-green","It depends on which color wheel you use"], answer:2,
     reveal:"**It depends on the wheel.** On a painter’s wheel, based on red, yellow and blue paint, red is opposite green. On a wheel for screen light, based on red, green and blue light, red is opposite cyan. Both wheels are useful tools, and neither is a law of nature. This lesson shows how designers use a wheel to find colors that work together, and where the wheel stops helping."},
   goals:[
     "Explain why there is more than one color wheel, and which one your tools use",
     "Build complementary, analogous, triadic, split complementary, tetradic and monochrome palettes",
     "Use one dominant color and give each color a share, so harmonies feel planned",
     "Check a harmony for value contrast, because a harmony alone doesn’t make text readable"
   ],
   learn:[
    {h:"A circle of hues", body:[
      {lead:"Hues blend from one to the next and come back to the start. A circle is a natural way to draw them."},
      "Isaac Newton drew one of the first color circles in his book *Opticks* (1704). Since then, painters, teachers and scientists have drawn many versions. A **[[color-wheel|color wheel]]** puts hues around a circle so you can see which ones are neighbors and which are opposites.",
      "A wheel is built from **[[primary-colors|primary colors]]**: a few colors that you mix to make the others. Which colors are primary depends on what you are mixing:",
      {table:[["You mix","Primaries","Used by"],["Paint (traditional)","Red, yellow, blue","Art classes, many painters"],["Light","Red, green, blue","Screens, cameras, the Color Studio"],["Printing inks","Cyan, magenta, yellow (plus black)","Printers, Lesson 6"]]},
      "The red–yellow–blue wheel comes from the long tradition of painting. The Swiss artist Johannes Itten taught a 12-part version at the Bauhaus, and his book *The Art of Color* (1961) made it famous in design schools. Modern color science prefers the light and ink systems, because they predict mixing more accurately."
    ]},
    {h:"Two wheels, two opposites", body:[
      {fig:'<svg viewBox="0 0 340 196"><path class="d-ink" d="M138.7 117.0 L31.3 55.0" stroke-width="2" stroke-dasharray="4 3"/><circle cx="85.0" cy="24.0" r="10" fill="#f7d117"/><circle cx="116.0" cy="32.3" r="10" fill="#f5a31a"/><circle cx="138.7" cy="55.0" r="10" fill="#f07f1c"/><circle cx="147.0" cy="86.0" r="10" fill="#e8541e"/><circle cx="138.7" cy="117.0" r="13" fill="#d7261e"/><circle cx="116.0" cy="139.7" r="10" fill="#a81f5b"/><circle cx="85.0" cy="148.0" r="10" fill="#6b2a8c"/><circle cx="54.0" cy="139.7" r="10" fill="#3f3a99"/><circle cx="31.3" cy="117.0" r="10" fill="#2353a6"/><circle cx="23.0" cy="86.0" r="10" fill="#1d8a8a"/><circle cx="31.3" cy="55.0" r="13" fill="#2e9e48"/><circle cx="54.0" cy="32.3" r="10" fill="#9cc32a"/><text x="85" y="172" text-anchor="middle" font-weight="bold">Painter’s wheel</text><text class="s" x="85" y="190" text-anchor="middle">red–yellow–blue</text><path class="d-ink" d="M255.0 24.0 L255.0 148.0" stroke-width="2" stroke-dasharray="4 3"/><circle cx="255.0" cy="24.0" r="13" fill="#ec1313"/><circle cx="286.0" cy="32.3" r="10" fill="#ec7f13"/><circle cx="308.7" cy="55.0" r="10" fill="#ecec13"/><circle cx="317.0" cy="86.0" r="10" fill="#80ec13"/><circle cx="308.7" cy="117.0" r="10" fill="#13ec13"/><circle cx="286.0" cy="139.7" r="10" fill="#13ec80"/><circle cx="255.0" cy="148.0" r="13" fill="#13ecec"/><circle cx="224.0" cy="139.7" r="10" fill="#137fec"/><circle cx="201.3" cy="117.0" r="10" fill="#1313ec"/><circle cx="193.0" cy="86.0" r="10" fill="#7f13ec"/><circle cx="201.3" cy="55.0" r="10" fill="#ec13ec"/><circle cx="224.0" cy="32.3" r="10" fill="#ec1380"/><text x="255" y="172" text-anchor="middle" font-weight="bold">Light wheel</text><text class="s" x="255" y="190" text-anchor="middle">red–green–blue</text></svg>', alt:"Two color wheels made of twelve colored dots. Left, the painter’s wheel: yellow at the top, red at the lower right, and a dashed line from red to green. Right, the light wheel: red at the top and a dashed line from red to cyan at the bottom.", cap:"The painter’s wheel puts red opposite green. The light wheel, used by screens and by the Color Studio, puts red opposite cyan."},
      "On both wheels, opposite colors give strong contrast. But the exact opposite differs. The Color Studio, like most design apps, uses the **light wheel**, because screens mix light. When this unit says “opposite on the wheel”, it means the wheel in your tool.",
      "On the light wheel, the three pairs of opposites are **red and cyan**, **green and magenta**, and **blue and yellow**. On the painter’s wheel, they are **red and green**, **yellow and purple**, and **blue and orange**.",
      {tip:"Don’t worry about which wheel is “right”. Use the wheel in your tool to find candidates, then judge the colors with your eyes and with a contrast check."}
    ]},
    {h:"Six classic harmonies", body:[
      "A **[[color-harmony|color harmony]]** is a set of colors chosen by a pattern on the wheel. The patterns give you a starting point that usually looks planned.",
      {fig:'<svg viewBox="0 0 340 250"><path class="d-ink" d="M58.0 18.0 L58.0 90.0" stroke-width="1.5"/><circle cx="58.0" cy="18.0" r="9" fill="#ec1313"/><circle cx="76.0" cy="22.8" r="4" fill="#ec7f13"/><circle cx="89.2" cy="36.0" r="4" fill="#ecec13"/><circle cx="94.0" cy="54.0" r="4" fill="#80ec13"/><circle cx="89.2" cy="72.0" r="4" fill="#13ec13"/><circle cx="76.0" cy="85.2" r="4" fill="#13ec80"/><circle cx="58.0" cy="90.0" r="9" fill="#13ecec"/><circle cx="40.0" cy="85.2" r="4" fill="#137fec"/><circle cx="26.8" cy="72.0" r="4" fill="#1313ec"/><circle cx="22.0" cy="54.0" r="4" fill="#7f13ec"/><circle cx="26.8" cy="36.0" r="4" fill="#ec13ec"/><circle cx="40.0" cy="22.8" r="4" fill="#ec1380"/><text x="58" y="112" text-anchor="middle" font-weight="bold">Complementary</text><path class="d-ink" d="M152.0 22.8 L170.0 18.0 L188.0 22.8 Z" stroke-width="1.5"/><circle cx="170.0" cy="18.0" r="9" fill="#ec1313"/><circle cx="188.0" cy="22.8" r="9" fill="#ec7f13"/><circle cx="201.2" cy="36.0" r="4" fill="#ecec13"/><circle cx="206.0" cy="54.0" r="4" fill="#80ec13"/><circle cx="201.2" cy="72.0" r="4" fill="#13ec13"/><circle cx="188.0" cy="85.2" r="4" fill="#13ec80"/><circle cx="170.0" cy="90.0" r="4" fill="#13ecec"/><circle cx="152.0" cy="85.2" r="4" fill="#137fec"/><circle cx="138.8" cy="72.0" r="4" fill="#1313ec"/><circle cx="134.0" cy="54.0" r="4" fill="#7f13ec"/><circle cx="138.8" cy="36.0" r="4" fill="#ec13ec"/><circle cx="152.0" cy="22.8" r="9" fill="#ec1380"/><text x="170" y="112" text-anchor="middle" font-weight="bold">Analogous</text><path class="d-ink" d="M282.0 18.0 L313.2 72.0 L250.8 72.0 Z" stroke-width="1.5"/><circle cx="282.0" cy="18.0" r="9" fill="#ec1313"/><circle cx="300.0" cy="22.8" r="4" fill="#ec7f13"/><circle cx="313.2" cy="36.0" r="4" fill="#ecec13"/><circle cx="318.0" cy="54.0" r="4" fill="#80ec13"/><circle cx="313.2" cy="72.0" r="9" fill="#13ec13"/><circle cx="300.0" cy="85.2" r="4" fill="#13ec80"/><circle cx="282.0" cy="90.0" r="4" fill="#13ecec"/><circle cx="264.0" cy="85.2" r="4" fill="#137fec"/><circle cx="250.8" cy="72.0" r="9" fill="#1313ec"/><circle cx="246.0" cy="54.0" r="4" fill="#7f13ec"/><circle cx="250.8" cy="36.0" r="4" fill="#ec13ec"/><circle cx="264.0" cy="22.8" r="4" fill="#ec1380"/><text x="282" y="112" text-anchor="middle" font-weight="bold">Triadic</text><path class="d-ink" d="M58.0 140.0 L76.0 207.2 L40.0 207.2 Z" stroke-width="1.5"/><circle cx="58.0" cy="140.0" r="9" fill="#ec1313"/><circle cx="76.0" cy="144.8" r="4" fill="#ec7f13"/><circle cx="89.2" cy="158.0" r="4" fill="#ecec13"/><circle cx="94.0" cy="176.0" r="4" fill="#80ec13"/><circle cx="89.2" cy="194.0" r="4" fill="#13ec13"/><circle cx="76.0" cy="207.2" r="9" fill="#13ec80"/><circle cx="58.0" cy="212.0" r="4" fill="#13ecec"/><circle cx="40.0" cy="207.2" r="9" fill="#137fec"/><circle cx="26.8" cy="194.0" r="4" fill="#1313ec"/><circle cx="22.0" cy="176.0" r="4" fill="#7f13ec"/><circle cx="26.8" cy="158.0" r="4" fill="#ec13ec"/><circle cx="40.0" cy="144.8" r="4" fill="#ec1380"/><text x="58" y="234" text-anchor="middle" font-weight="bold">Split</text><path class="d-ink" d="M170.0 140.0 L201.2 158.0 L170.0 212.0 L138.8 194.0 Z" stroke-width="1.5"/><circle cx="170.0" cy="140.0" r="9" fill="#ec1313"/><circle cx="188.0" cy="144.8" r="4" fill="#ec7f13"/><circle cx="201.2" cy="158.0" r="9" fill="#ecec13"/><circle cx="206.0" cy="176.0" r="4" fill="#80ec13"/><circle cx="201.2" cy="194.0" r="4" fill="#13ec13"/><circle cx="188.0" cy="207.2" r="4" fill="#13ec80"/><circle cx="170.0" cy="212.0" r="9" fill="#13ecec"/><circle cx="152.0" cy="207.2" r="4" fill="#137fec"/><circle cx="138.8" cy="194.0" r="9" fill="#1313ec"/><circle cx="134.0" cy="176.0" r="4" fill="#7f13ec"/><circle cx="138.8" cy="158.0" r="4" fill="#ec13ec"/><circle cx="152.0" cy="144.8" r="4" fill="#ec1380"/><text x="170" y="234" text-anchor="middle" font-weight="bold">Tetradic</text><circle cx="282.0" cy="140.0" r="4" fill="#ec1313"/><circle cx="300.0" cy="144.8" r="4" fill="#ec7f13"/><circle cx="313.2" cy="158.0" r="4" fill="#ecec13"/><circle cx="318.0" cy="176.0" r="4" fill="#80ec13"/><circle cx="313.2" cy="194.0" r="4" fill="#13ec13"/><circle cx="300.0" cy="207.2" r="4" fill="#13ec80"/><circle cx="282.0" cy="212.0" r="4" fill="#13ecec"/><circle cx="264.0" cy="207.2" r="4" fill="#137fec"/><circle cx="250.8" cy="194.0" r="4" fill="#1313ec"/><circle cx="246.0" cy="176.0" r="4" fill="#7f13ec"/><circle cx="250.8" cy="158.0" r="4" fill="#ec13ec"/><circle cx="264.0" cy="144.8" r="4" fill="#ec1380"/><circle cx="254.0" cy="176.0" r="7" fill="#13406c"/><circle cx="268.0" cy="176.0" r="7" fill="#1d61a5"/><circle cx="282.0" cy="176.0" r="7" fill="#267fd9"/><circle cx="296.0" cy="176.0" r="7" fill="#67a6e4"/><circle cx="310.0" cy="176.0" r="7" fill="#a8ccf0"/><text x="282" y="234" text-anchor="middle" font-weight="bold">Monochrome</text></svg>', alt:"Six small color wheels. Complementary: two opposite dots joined by a line. Analogous: three neighboring dots. Triadic: three dots in an even triangle. Split: one dot and the two dots beside its opposite. Tetradic: four dots in a rectangle. Monochrome: a row of five blues from dark to light.", cap:"The six harmonies in the Color Studio, shown on the light wheel."},
      {list:[
        "**[[complementary-colors|Complementary]]:** two opposite hues. Strong contrast and energy. Use one as the main color and the other as an accent.",
        "**[[analogous-colors|Analogous]]:** three to five neighbors, like a sunset or a forest. Calm and natural; add a dark or light color for contrast.",
        "**[[triadic-colors|Triadic]]:** three hues evenly spaced. Lively and balanced, but busy; let one lead.",
        "**[[split-complementary|Split complementary]]:** one hue plus the two neighbors of its opposite. Contrast that is gentler than complementary.",
        "**[[tetradic-colors|Tetradic]]:** two pairs of opposites, a rectangle on the wheel. Rich and hard to balance; keep one color in charge.",
        "**[[monochromatic-scheme|Monochrome]]:** one hue in different values and saturations, as in lesson 2. Tidy and elegant; check the contrast."
      ]}
    ]},
    {h:"Two palettes, two jobs", body:[
      {h:"Your turn 1"},
      "Use the harmony modes in the Color Studio to make two palettes for two different jobs.",
      {lab:"design", tool:"color", task:"d1u4-l3-s1", textLabel:"Your brief", t:"Your turn 1: two palettes, two jobs",
       prompt:"Make and save two palettes with the harmony modes: a calm one for a small bookstore, and an energetic one for a children’s sports day. Note which harmony and main hue you chose for each, and why.",
       text:"**Two palettes, two jobs.**\n\n**Job A:** Ink & Leaf, a small, quiet bookstore with a reading corner. It wants to feel calm and welcoming.\n\n**Job B:** Sports Day at Hillside Primary, a children’s sports day. It should feel cheerful and full of energy.\n\n**Step 1.** Try each harmony under **Color wheel**: Complementary, Analogous, Triadic, Split, Tetradic and Monochrome. Drag the big dot to change the main hue. Move **Spread** where it appears.\n\n**Step 2.** For Job A, choose a harmony and hue that feel calm. Tap **♥ Save this palette**.\n\n**Step 3.** For Job B, choose a harmony and hue that feel energetic. Save it.\n\n**Step 4.** In your notes, write the harmony and main hue for each, and one reason.\n\n**Step 5.** Tap **🎲 Random harmony** a few times. Did any random palette suit one of the jobs better?",
       rubric:["I tried all six harmony modes","I saved a calm palette for the bookstore","I saved an energetic palette for the sports day","I wrote the harmony, main hue and a reason for each","I tried Random harmony and compared"]},
      "Your saved palettes appear under **Saved palettes**. The Poster Desk’s **My palette (from the Color Studio)** shows the palette that is on screen in the Color Studio, saved or not. So before you open the Poster Desk, tap the saved palette you want to use. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Job A, Ink & Leaf: Analogous, main hue about 150° (green), Spread low. Greens and blue-greens, lowered Brightness a little. Reason: neighbors feel calm, and green suggests leaves and quiet.\n\nJob B, Sports Day: Triadic, main hue about 210° (blue), with pink-magenta and yellow-green. Reason: three very different hues feel lively, and the strong blue can lead.\n\nRandom harmony gave me a split palette with orange and two blues. It also suited the sports day.", label:"Model answer to Your turn 1"},
      "Other choices can be just as good. A monochrome brown palette could suit a bookstore; a complementary orange and blue could suit a sports day. The test is your reason: does the pattern and the hue fit the feeling of the job?"
    ]},
    {h:"What harmony can and can’t do", body:[
      "Color harmonies are a tradition, not a scientific law. Research on color preferences has tested what people actually like. In one well-known set of studies, Karen Schloss and Stephen Palmer (2011) showed people pairs of colors. People rated pairs as more harmonious when the hues were similar, and they also liked those pairs a little more. But whether people **liked** a pair depended on two other things even more: whether they liked each color on its own, and the **lightness contrast** between the two colors.",
      "So a pair can follow a perfect wheel pattern and still look muddy or be unreadable. Here is what harmonies don’t decide for you:",
      {list:[
        "**Value contrast.** A complementary red and green with the same value vibrate and are unreadable together.",
        "**Saturation.** Five fully saturated colors from a triadic or tetradic pattern can shout.",
        "**Proportion.** Equal amounts of every color often feel flat or chaotic.",
        "**Meaning.** The colors still have to suit the message and the audience (lessons 4 and 5)."
      ]},
      {fig:'<svg viewBox="0 0 340 120"><rect x="6" y="6" width="158" height="90" fill="#2f9e44"/><text x="85" y="58" text-anchor="middle" font-weight="bold" style="fill:#e8402a">SALE TODAY</text><rect x="176" y="6" width="158" height="90" fill="#1d4d2b"/><text x="255" y="58" text-anchor="middle" font-weight="bold" style="fill:#ffd9d2">SALE TODAY</text><text class="s" x="85" y="114" text-anchor="middle">Same value: 1.2 : 1</text><text class="s" x="255" y="114" text-anchor="middle">Dark and light: high contrast</text></svg>', alt:"Left: red text on a green background of almost the same lightness; the letters seem to shimmer. Right: very pale pink text on a dark green background, easy to read.", cap:"Both use red and green, which are opposites on the painter’s wheel. Only the right one changes value too."},
      {key:"Use a harmony to choose hues. Then set values and proportions so the design works."}
    ]},
    {h:"Diagnose three palettes", body:[
      {h:"Your turn 2"},
      "Read the three palettes below. For each one, write (a) which harmony it is, (b) one problem, and (c) one fix. Use paper or your notes app.",
      {fig:'<svg viewBox="0 0 340 186"><text x="6" y="16" font-weight="bold">1</text><rect x="24" y="4" width="60" height="44" fill="#e8402a"/><rect x="86" y="4" width="60" height="44" fill="#2f9e44"/><text class="s" x="160" y="22">poster background and</text><text class="s" x="160" y="38">headline, same value</text><text x="6" y="78" font-weight="bold">2</text><rect x="24" y="64" width="48" height="44" fill="#ff1f1f"/><rect x="74" y="64" width="48" height="44" fill="#1fff3a"/><rect x="124" y="64" width="48" height="44" fill="#1f4bff"/><text class="s" x="184" y="82">equal areas, all at</text><text class="s" x="184" y="98">full strength</text><text x="6" y="140" font-weight="bold">3</text><rect x="24" y="126" width="48" height="44" fill="#a7c4e0"/><rect x="74" y="126" width="48" height="44" fill="#b4d3cf"/><rect x="124" y="126" width="48" height="44" fill="#c3cfe6"/><text class="s" x="184" y="144">text and background,</text><text class="s" x="184" y="160">all pale</text></svg>', alt:"Palette 1: a red and a green of the same lightness, used as poster background and headline. Palette 2: pure red, pure green and pure blue in equal areas. Palette 3: three pale blues and blue-greens used for text and background.", cap:"Three palettes with problems."},
      "Answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"1. Complementary (painter’s wheel). Problem: red and green with the same value vibrate, and the headline is unreadable; people with red–green color vision deficiency may not see it at all. Fix: make one much darker, for example a deep green background with a pale or white headline.\n\n2. Triadic. Problem: three full-strength colors in equal areas shout and compete. Fix: let one lead (for example, blue for large areas), mute it, and use the others as small accents.\n\n3. Analogous. Problem: all three are pale, so there is almost no value contrast for text. Fix: keep the pale colors for backgrounds and add a dark blue for text.", label:"Answers to Your turn 2"},
      "Notice that none of the fixes changes the harmony. Each one changes **value, saturation or proportion**. That is usually where a palette goes wrong."
    ]},
    {h:"One color leads", body:[
      "Most strong palettes have a clear leader. One color covers most of the colored area or carries the identity. The others support it, and one may appear only in small amounts as an **accent**, to draw the eye to what matters, like a button or a date.",
      "Itten called this the contrast of extension: the area of each color changes how strong it feels. A small spot of a saturated color can balance a large area of a muted one, just like the visual weight you met in Unit 3.",
      "Lesson 9 turns this into a method for building palettes. For now, when you test a harmony, ask: **which color leads?**"
    ]},
    {h:"Same drawing, two harmonies", body:[
      {h:"Your turn 3"},
      "Color the same simple drawing twice, with two different harmonies. Use paper and colored pencils or markers, or ibisPaint X.",
      {ol:[
        "Draw a simple scene twice, side by side: for example a house with a door, a window, a tree and the sky. Keep it simple: about six shapes.",
        "Color the first one with an **analogous** palette: three neighboring hues, plus white or a very dark color.",
        "Color the second one with a **complementary** palette: one main hue for most of the picture and its opposite as a small accent, for example only the door.",
        "In ibisPaint X, draw the scene on one layer, duplicate the layer, and fill the shapes with the bucket tool. If your version looks different, look for the paint bucket or “Fill” tool.",
        "Look at both from across the room. Which one leads your eye to the door? Which one feels calmer?"
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Analogous version: sky pale blue, house blue-green, tree green, door dark green, window white. It feels calm and quiet; nothing stands out much.\n\nComplementary version: sky, house and tree in blues and blue-greens; the door orange. From across the room, the eye goes straight to the orange door.", label:"Model answer to Your turn 3"},
      "This is the usual result: analogous palettes feel calm and unified, and a complementary accent creates a focal point. Neither is better. Choose the one that fits the job, and use the accent where you want people to look first."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Thinking a wheel pattern guarantees a good palette","Use it to choose hues, then adjust value, saturation and proportion"],["Using all colors of a harmony in equal amounts","Let one color lead; use accents in small areas"],["Putting complements of the same value side by side","Make one much darker or lighter"],["Mixing up the painter’s and the light wheel","Know which wheel your tool uses"],["Picking a harmony before reading the brief","Start from the feeling and the audience, then choose the pattern"]]}
    ]},
    {h:"Key words", body:[
      {terms:["color-wheel","primary-colors","color-harmony","complementary-colors","analogous-colors"]}
    ]},
    {h:"More key words", body:[
      {terms:["triadic-colors","split-complementary","tetradic-colors","monochromatic-scheme","accent-color"]}
    ]}
   ],
   try:[
    {id:"d1u4-l3-x1", after:1, type:"mcq", q:"In the Color Studio, which color is opposite red on the wheel?", options:[
      {t:"Cyan", ok:true, why:"The Color Studio uses the light wheel, where red is opposite cyan."},
      {t:"Green", why:"Green is opposite red on the traditional painter’s wheel, not on the light wheel."},
      {t:"Yellow", why:"Yellow is a neighbor of red’s side of the wheel, not its opposite."},
      {t:"Black", why:"Black is not a hue on the wheel."}
    ]},
    {id:"d1u4-l3-x2", after:2, type:"match", q:"Match each palette to its harmony.", pairs:[
      ["Orange, red-orange and yellow-orange","Analogous","They are three neighbors on the wheel."],
      ["Red and cyan","Complementary","They are opposites on the light wheel, the wheel the Color Studio uses."],
      ["Red, green and blue, evenly spaced","Triadic","They are three hues, each a third of the circle apart."],
      ["Navy, mid blue and pale blue","Monochrome","One hue in different values."]
    ]},
    {id:"d1u4-l3-x3", after:2, type:"mcq", q:"Which harmony is this palette?", fig:'<svg viewBox="0 0 340 70"><rect x="10" y="10" width="100" height="50" fill="#2b72d6"/><rect x="120" y="10" width="100" height="50" fill="#d6a12b"/><rect x="230" y="10" width="100" height="50" fill="#d64a2b"/></svg>', alt:"Three swatches: a blue, a yellow-orange and a red-orange.", cap:"A blue, plus the two neighbors of orange, its opposite.", options:[
      {t:"Split complementary", ok:true, why:"One hue plus the two neighbors of its opposite."},
      {t:"Analogous, because all three are neighbors", why:"Blue isn’t a neighbor of the oranges."},
      {t:"Monochrome", why:"There are three different hues."},
      {t:"Tetradic", why:"Tetradic uses four colors in two opposite pairs."}
    ]},
    {id:"d1u4-l3-x4", after:5, type:"mcq", q:"What is wrong with this headline?", fig:'<svg viewBox="0 0 340 110"><rect x="40" y="6" width="260" height="96" fill="#2f9e44"/><text x="170" y="60" text-anchor="middle" font-weight="bold" style="fill:#e8402a">FRESH FRUIT</text></svg>', alt:"Red text, FRESH FRUIT, on a green background of almost the same lightness.", options:[
      {t:"The two colors have almost the same value", ok:true, why:"Opposite hues need a value difference too."},
      {t:"Red and green are not a real harmony", why:"They are complementary on the painter’s wheel; the problem is value."},
      {t:"The text should be in italic", why:"The style doesn’t fix the missing value contrast."},
      {t:"Nothing: complementary colors are always easy to read", why:"With the same value, complements vibrate and blur."}
    ]},
    {id:"d1u4-l3-x5", after:5, type:"mcq", q:"What did Schloss and Palmer (2011) find about color pairs?", options:[
      {t:"Similar hues looked harmonious; lightness contrast mattered for liking", ok:true, why:"Harmony and preference were related, but not the same thing in their studies."},
      {t:"Only complementary pairs, opposite each other on the wheel, were liked", why:"That was not their finding; similar hues were rated more harmonious."},
      {t:"Color preferences are random", why:"They found clear patterns in what people liked."},
      {t:"Every wheel pattern is liked equally", why:"Preferences varied with hue similarity, lightness contrast and the individual colors."}
    ]},
    {id:"d1u4-l3-x6", after:8, type:"mcq", q:"A triadic palette of blue, red and yellow feels chaotic on a flyer. Which change usually helps most?", options:[
      {t:"Let blue lead and keep red and yellow small", ok:true, why:"One leading color with small accents feels planned."},
      {t:"Add a fourth bright color", why:"That adds more competition."},
      {t:"Make all three colors cover exactly equal areas, so none of them dominates", why:"Equal areas often feel chaotic."},
      {t:"Swap red for an even brighter red", why:"More saturation makes it louder, not calmer."}
    ]},
    {id:"d1u4-l3-x7", after:8, type:"sort", q:"Does each change mainly fix value, saturation or proportion?", buckets:["Value","Saturation","Proportion"], items:[
      {t:"Making the text color much darker than the background", b:0, why:"Light versus dark is value."},
      {t:"Using the accent orange only for the button", b:2, why:"How much area a color covers is proportion."},
      {t:"Muting a neon green to a sage green", b:1, why:"Less vivid is lower saturation."},
      {t:"Letting navy cover most of the page", b:2, why:"Choosing a leading color is proportion."},
      {t:"Changing pale yellow text to deep brown", b:0, why:"This mainly changes lightness."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Harmony hunt", how:["Find one analogous and one complementary color scheme around you: a market stall, a garden, a store sign, clothes.","Photograph them and name the harmony and the leading color."]},
     {t:"Dress a table, a shelf or an outfit", how:["Choose a harmony for a real arrangement: plates and napkins, books on a shelf, or an outfit.","Let one color lead and use one small accent. Does it feel planned?"]},
     {t:"Reflect", how:["Which harmony do you like most? Which jobs would it not suit?"]}
   ], proof:"Two saved palettes with your notes, written answers for three palettes, and one drawing colored in two harmonies."},
   read:[{book:"gdppf", where:"Chapter 4, Section 4.2 “Colour Science”", note:"Optional. “The Additive Primaries” and “The Subtractive Primaries” explain why light and ink have different primaries."}],
   sources:[
     {t:"Schloss and Palmer (2011), Aesthetic response to color combinations: preference, harmony, and similarity (open access)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC3037488"},
     {t:"Graphic Design and Print Production Fundamentals, 4.2 Colour Science (BCcampus, CC BY 4.0)", url:"https://opentextbc.ca/graphicdesign/chapter/colour-science/"}
   ]
  },
  /* ===================== LESSON 4 · Color and mood ===================== */
  {id:"d1u4-l4", title:"Color and mood: what the evidence says", minutes:70,
   hook:{q:"Many fast-food brands use red. A website says: “Red makes people hungry, so restaurants use it.” How strong is the evidence for that claim?", options:["Strong: many studies show it","Weak: studies are few and point in different directions","There are no studies about color and eating at all"], answer:1,
     reveal:"**The evidence is weak.** A few studies have looked at red and eating, and they point in different directions. One found that people ate fewer snacks from red plates; another found people ate more from red and from black plates than from white ones. No reliable research shows that a red logo makes people hungry. Brands may choose red because it is bold and easy to see. This lesson shows what research on color and mood does support, and how to talk about it honestly."},
   goals:[
     "Tell apart color associations, which are well supported, from claims that color changes behavior, which mostly aren’t",
     "Judge a color claim by the strength of its evidence",
     "Check famous claims: red and hunger, pink and calm, red and test scores",
     "Choose colors for a mood by testing with real people, and describe your choices without overclaiming"
   ],
   learn:[
    {h:"Claims you will hear", body:[
      {lead:"Color psychology is full of confident claims. Some are supported by research, many are not."},
      "Search online for “color psychology” and you will find charts like these: blue builds trust, green relaxes, yellow makes people anxious, red raises your heart rate and makes you hungry, pink calms angry people. They are often shown as facts, without any sources.",
      "**[[color-psychology|Color psychology]]** is the study of how colors affect what people feel, think and do. It is a real research field. But in a 2015 review, the psychologist Andrew Elliot wrote that the field “is at a nascent stage of development”, meaning it is still young. He warned that many early studies used small groups of people and had weak methods, and he asked for “patience and prudence” before applying findings in the real world.",
      {key:"Before you use a color “rule”, ask: who found this, in which study, and with how many people?"}
    ]},
    {h:"How strong is the evidence?", body:[
      "Not all evidence is equal. Use this ladder to judge a claim:",
      {fig:'<svg viewBox="0 0 340 236"><rect class="d-sage" x="40" y="8" width="260" height="44" rx="6" stroke-width="2"/><text x="170" y="27" text-anchor="middle" font-weight="bold">Many studies combined</text><text class="s" x="170" y="43" text-anchor="middle">checked for publication bias</text><rect class="d-lup" x="40" y="62" width="260" height="44" rx="6" stroke-width="2"/><text x="170" y="81" text-anchor="middle" font-weight="bold">Several labs, same result</text><text class="s" x="170" y="97" text-anchor="middle">independent repeats</text><rect class="d-gold" x="40" y="116" width="260" height="44" rx="6" stroke-width="2"/><text x="170" y="135" text-anchor="middle" font-weight="bold">One study</text><text class="s" x="170" y="151" text-anchor="middle">often small; may not repeat</text><rect class="d-rose" x="40" y="170" width="260" height="44" rx="6" stroke-width="2"/><text x="170" y="189" text-anchor="middle" font-weight="bold">A story, chart or opinion</text><text class="s" x="170" y="205" text-anchor="middle">no study given</text><path class="d-ink" d="M20 210 V18 M14 26 L20 16 L26 26" stroke-width="2"/><text class="s" x="320" y="230" text-anchor="end">Higher is stronger</text></svg>', alt:"A ladder of four boxes. Bottom: a story, chart or opinion, with no study given. Then: one study, often small. Then: several labs with the same result. Top: many studies combined, checked for publication bias. An arrow points up.", cap:"A ladder of evidence. Most color “rules” online are on the bottom step."},
      "Two words help here. **[[replication|Replication]]** means repeating a study, usually by another team, to see whether the result holds. **[[publication-bias|Publication bias]]** means that exciting results get published more often than results that found nothing. It can make an effect look bigger than it is. A **[[meta-analysis]]** combines many studies and can check for this bias."
    ]},
    {h:"Two famous claims: hunger and calm", body:[
      "Here is what studies found when researchers tested four popular claims. First, two about food and calm.",
      {table:[["Claim","What studies found"],["Red makes you hungry","Few studies, mixed results. In a 2012 study, people ate fewer snacks from red plates. In a 2018 trial with 54 women, people ate more from red and from black plates than from white ones. No reliable evidence that a red logo makes people hungry."],["Pink calms angry people","The idea of “Baker-Miller pink” came from small studies in the 1970s and 1980s with weak methods. In a 2015 study in Switzerland, 59 prisoners were placed at random in pink or white cells. Aggression fell over three days in both, with no difference between the colors."]]},
      "Both claims started from a few small studies. When other teams tested them again, the effect was weaker, mixed or gone."
    ]},
    {h:"Two more claims about red", body:[
      "The next two claims are about red and how people perform or look to others.",
      {table:[["Claim","What studies found"],["Seeing red lowers test scores","A 2007 study found this, and others followed. A 2020 meta-analysis by Timo Gnambs combined 67 results. After correcting for publication bias, it found no reliable effect of red on intellectual performance."],["Red clothing makes people more attractive","A 2008 study by Andrew Elliot and Daniela Niesta found this, with small groups. A 2018 meta-analysis by Elliot and two colleagues found only a small effect, probably made larger by publication bias, and smaller in newer studies."]]},
      "None of these studies proves that color never matters. They show that the popular versions of these claims go far beyond the evidence. When an effect exists, it is often small and depends on the situation.",
      {tip:"Watch for “color X makes people do Y” or “color X increases sales by Z%”. Ask for the source. If there is none, treat it as an opinion."}
    ]},
    {h:"Spot the overclaims", body:[
      {h:"Your turn 1"},
      "Read these five sentences from imaginary design blogs and pitches. For each, decide: **supported**, **overclaimed** or **can’t tell without a source**. Then rewrite one overclaimed sentence so it is honest.",
      {ol:[
        "“Paint your restaurant red and your customers will order more food.”",
        "“In a large international survey, people in many countries linked red with love and anger.”",
        "“Blue is the color of trust, so every bank should use blue.”",
        "“A 2015 study found no difference in aggression between prisoners in pink cells and in white cells.”",
        "“Our new yellow packaging boosted sales by 40% because yellow makes people happy.”"
      ]},
      "Answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"1. Overclaimed. There is no reliable evidence that red walls make people order more.\n2. Supported. This matches a 2020 study of 30 countries (more on it below).\n3. Overclaimed. Many people may link blue with calm or trust, but “every bank should” doesn’t follow, and it ignores the audience and the competition.\n4. Supported. This is the Swiss study in “Two famous claims: hunger and calm”.\n5. Can’t tell, and probably overclaimed. Sales can rise for many reasons: price, a new shelf position, a season. Even if sales rose, the reason “because yellow makes people happy” isn’t shown.\n\nHonest rewrite of 3: “Many people link blue with calm and reliability, so blue may suit a bank. We will test our colors with customers.”", label:"Answers to Your turn 1"},
      "The honest version is not weaker. It is more useful, because it tells the team what to do next: test with the audience."
    ]},
    {h:"What does hold up: associations", body:[
      "The best-supported findings are about **[[color-association|associations]]**: what people link a color with when they think about it. These are different from claims that a color changes what people do.",
      "In a 2020 study, Domicele Jonauskaite and colleagues asked 4,598 people in 30 countries, speaking 22 languages, which emotions they linked with 12 color words. Across countries, the patterns were very similar. On average, each country’s pattern matched the global pattern closely (a similarity of 0.88 on a scale where 1 is identical). Some links were strong almost everywhere: black with sadness and fear, red with love and anger, pink with love and joy, yellow and orange with joy.",
      "But there were real differences too. Countries that were close in language or geography were more similar. Purple was the least shared: people in Greece linked it with sadness, while most others linked it with positive feelings. Chinese participants also linked white with sadness. Participants in Nigeria linked red with fear as well as love and anger. Lesson 5 looks at these differences.",
      "Designers also talk about **[[warm-colors|warm colors]]** (reds, oranges, yellows) and **[[cool-colors|cool colors]]** (blues, blue-greens, violets). Many people describe warm colors as lively and cool colors as calm. Use this as a common association, not a fixed effect."
    ]},
    {h:"Context decides", body:[
      "The same color can mean opposite things in different settings. Elliot and Markus Maier call this “color-in-context”: the meaning of a color depends on where it appears and what people expect there.",
      {fig:'<svg viewBox="0 0 340 150"><path d="M37 14 H73 L96 37 V73 L73 96 H37 L14 73 V37 Z" fill="#c8102e"/><text x="55" y="60" text-anchor="middle" font-weight="bold" style="fill:#ffffff">STOP</text><path d="M170 92 C130 66 132 30 154 28 C164 27 170 36 170 42 C170 36 176 27 186 28 C208 30 210 66 170 92 Z" fill="#c8102e"/><path d="M252 26 H322 V86 H252 L236 56 Z" fill="#c8102e"/><text x="284" y="62" text-anchor="middle" font-weight="bold" style="fill:#ffffff">−30%</text><text x="55" y="124" text-anchor="middle" font-weight="bold">Stop, danger</text><text x="170" y="124" text-anchor="middle" font-weight="bold">Love</text><text x="284" y="124" text-anchor="middle" font-weight="bold">Sale</text><text class="s" x="170" y="144" text-anchor="middle">The same red, three meanings</text></svg>', alt:"Three red shapes: an octagon with the word STOP, a heart, and a price tag that says minus 30 percent. Labels: stop and danger, love, sale.", cap:"One red, three meanings. People read the shape, the words and the setting along with the color."},
      "So don’t ask “What does red mean?” Ask “What will **these people**, in **this place**, read from red **on this design**?” The words, shapes and setting carry much of the meaning."
    ]},
    {h:"Ask real people", body:[
      {h:"Your turn 2"},
      "Test your own guesses about color and mood with a few real people. Don’t collect names or other personal details.",
      {ol:[
        "In the Color Studio, make three palettes and save each: one with warm hues, one with cool hues, and one gray-blue. For the gray-blue, choose **Monochrome** and drag the big dot toward the **center** of the wheel: colors near the center are grayer (less saturated). Or draw three color strips on paper.",
        "Before you ask anyone, write your own guess: which palette will people choose for **a calm dental clinic**? And for **a street food festival**?",
        "Show the three palettes to three to five people: friends, family or classmates. Ask: “Which of these fits a calm dental clinic? Which fits a street food festival? Why?”",
        "Write down their choices and the words they use.",
        "Compare their answers with your guess. Where did people agree? Where did they surprise you?"
      ]},
      "An example is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"My guess: cool palette for the clinic, warm palette for the festival.\n\nFive people asked. Clinic: four chose the cool palette (“clean”, “quiet”), one chose the gray-blue (“serious, not childish”). Festival: all five chose the warm palette (“hot food”, “fun”).\n\nSurprise: two people said the cool palette felt “cold” and a bit unfriendly for a clinic. One suggested adding a warm accent.", label:"Example result for Your turn 2"},
      "Five people are not a scientific study, and your results may differ. That is fine. A small check like this catches surprises early, and the reasons people give are often more useful than their votes. Professional designers run the same kind of test, with more people from the real audience."
    ]},
    {h:"Using mood honestly", body:[
      "Here is a practical way to choose colors for a mood:",
      {ol:[
        "Start from the brief: who is the audience, and what should they feel?",
        "Pick candidate colors from common associations and from the setting (a clinic, a festival, a bank).",
        "Check readability first: mood never excuses unreadable text.",
        "Test with a few people from the audience.",
        "Describe your choice honestly: “Many people link these colors with calm,” not “These colors lower stress.”"
      ]},
      "Remember Unit 1’s [[inclusive-design|inclusive design]] and ethics: don’t promise effects you can’t show, and don’t use color to trick people, for example by making a “cancel” button hard to see."
    ]},
    {h:"One flyer, two moods", body:[
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u4-l4-s1", start:"flyer-plain", textLabel:"Your brief", t:"Your turn 3: one flyer, two moods",
       prompt:"Recolor the garden open day flyer twice: once calm and restful, once lively and festive. Change only colors. Save each version, then ask one or two people which feels which, and why.",
       text:"**One flyer, two moods.**\n\nThe Riverside Community Garden holds an open day. The lab opens their plain flyer.\n\n**Version 1: calm and restful.** For a quiet garden where people come to relax. Change the background, the text colors and the picture’s colors only. Save with **☆ Save version**.\n\n**Version 2: lively and festive.** For a busy day with children’s activities and music. Recolor again and save.\n\n**Rules for both:** every line stays easy to read (the Poster Desk shows the contrast under **Color**), and one color leads.\n\n**Then:** show both versions to one or two people. Ask which feels calm and which feels lively, and why. Write their words.",
       rubric:["Version 1 feels calm and Version 2 feels lively","Only colors changed; words and layout stayed the same","Every line passes the contrast check shown under Color","One color leads in each version","I asked at least one person and wrote down their words"]},
      "To recolor the picture, make a palette in the Color Studio first and save it. Leave it on screen in the Color Studio, because **My palette** in the Poster Desk shows the palette that is on screen there. Then tap the picture and, under **Pattern colors**, choose **My palette**. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Version 1, calm: background pale sage (#EEF3EC). Title and facts in deep green (#24452F), contrast about 9.5 : 1. Picture in an analogous palette of greens and soft blue-greens.\n\nVersion 2, lively: background warm cream (#FFF6E5). Title in deep red-orange (#A23B12), about 6.2 : 1. Facts in dark brown. The sign-up line in a strong orange box with dark text. Picture in a triadic palette.\n\nTwo people chose correctly. One said Version 2 “looks like a market day”. The other said Version 1 “looks like a spa” and wanted a little more color.", label:"Model answer to Your turn 3"},
      "Notice what made the difference: hue (greens versus warm reds and oranges), saturation (muted versus strong) and the number of hues. The words stayed the same, but people read a different mood."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Repeating a color “meaning chart” as fact","Use associations as starting points, and test with your audience"],["Promising behavior effects: “this color boosts sales”","Describe associations: “many people link this color with…”"],["Ignoring context","Ask what this audience will read from the color in this setting"],["Choosing mood over readability","Readable first, then mood"],["Trusting a single small study","Look for repeats by other teams and for meta-analyses"]]}
    ]},
    {h:"Key words", body:[
      {terms:["color-psychology","color-association","warm-colors","cool-colors","replication","publication-bias","meta-analysis"]}
    ]}
   ],
   try:[
    {id:"d1u4-l4-x1", after:1, type:"order", q:"Order these kinds of evidence from weakest to strongest.", items:[
      {t:"A color chart on a blog, with no sources", why:"An opinion or chart without a study is the weakest."},
      {t:"One small study", why:"A single study is a start, but it may not repeat."},
      {t:"Several studies by different labs with the same result", why:"Independent repeats make a result more trustworthy."},
      {t:"A meta-analysis of many studies, checked for publication bias", why:"Combining many studies and checking for bias is strongest."}
    ]},
    {id:"d1u4-l4-x2", after:2, type:"mcq", q:"What did the 2015 study of pink prison cells in Switzerland find?", options:[
      {t:"No difference in aggression between pink and white cells", ok:true, why:"Aggression fell in both kinds of cell, by the same amount."},
      {t:"Prisoners in pink cells became much calmer within three days", why:"That was the popular claim; this study didn’t support it."},
      {t:"Prisoners in pink cells became more aggressive", why:"The study found no difference between the colors."},
      {t:"Only the original 1970s studies were repeated exactly", why:"It was a new randomized study, not an exact repeat."}
    ]},
    {id:"d1u4-l4-x3", after:2, type:"mcq", q:"A client says: “Red makes people hungry, so our café logo must be red.” What is the most accurate reply?", options:[
      {t:"The evidence is weak, but red may still suit you because it is bold", ok:true, why:"It is honest about the evidence and still gives a useful reason."},
      {t:"Yes, science proves that red makes people hungry", why:"The evidence is weak and mixed."},
      {t:"Red actually makes people lose their appetite, so it should never be used for food", why:"That overclaims in the other direction."},
      {t:"Color never affects anything, so any color is fine", why:"Colors carry associations and affect visibility; that matters."}
    ]},
    {id:"d1u4-l4-x4", after:6, type:"sort", q:"Is each statement supported by the research in this lesson, or an overclaim?", buckets:["Supported","Overclaim"], items:[
      {t:"People in many countries link black with sadness", b:0, why:"Found across 30 countries in the 2020 study."},
      {t:"Pink walls will calm any angry person", b:1, why:"A careful 2015 study found no effect on prisoners."},
      {t:"Red reliably lowers test scores", b:1, why:"A 2020 meta-analysis found no reliable effect after correcting for publication bias."},
      {t:"Color associations differ somewhat between countries", b:0, why:"The 2020 study found differences, for example for purple, white and red."},
      {t:"A red logo increases restaurant sales", b:1, why:"No reliable evidence shows this."}
    ]},
    {id:"d1u4-l4-x5", after:6, type:"mcq", q:"In Jonauskaite and colleagues’ 2020 study of 30 countries, which color showed the least agreement between countries?", options:[
      {t:"Purple", ok:true, why:"Purple had the lowest similarity; for example, people in Greece linked it with sadness."},
      {t:"Black", why:"Black was linked with sadness and fear in most countries."},
      {t:"Pink", why:"Pink was linked with love and joy fairly consistently."},
      {t:"Red", why:"Red was linked with love and anger in most countries, though some added other links."}
    ]},
    {id:"d1u4-l4-x6", after:7, type:"mcq", q:"These three signs use the same red. Why do people read three different meanings?", fig:'<svg viewBox="0 0 340 110"><path d="M37 8 H73 L96 31 V67 L73 90 H37 L14 67 V31 Z" fill="#c8102e"/><text x="55" y="54" text-anchor="middle" font-weight="bold" style="fill:#ffffff">STOP</text><path d="M170 86 C130 60 132 24 154 22 C164 21 170 30 170 36 C170 30 176 21 186 22 C208 24 210 60 170 86 Z" fill="#c8102e"/><path d="M252 20 H322 V80 H252 L236 50 Z" fill="#c8102e"/><text x="284" y="56" text-anchor="middle" font-weight="bold" style="fill:#ffffff">−30%</text></svg>', alt:"A red octagon with STOP, a red heart, and a red price tag with minus 30 percent.", options:[
      {t:"Because the shape, words and setting differ", ok:true, why:"The meaning of a color depends on its context: the shape, the words and the setting around it."},
      {t:"Because they are three slightly different reds", why:"They are the same red."},
      {t:"Because red has no meaning at all", why:"Red carries associations, but which one depends on context."},
      {t:"Because people see red differently in each shape", why:"The color looks the same; the context changes what it means."}
    ]},
    {id:"d1u4-l4-x7", after:10, type:"mcq", q:"Which sentence is the most honest way to explain a color choice to a client?", options:[
      {t:"“Many people link soft greens with calm, and four of five testers chose them.”", ok:true, why:"It names the association and the test, without promising an effect."},
      {t:"“This green is scientifically proven to lower stress and blood pressure in waiting rooms.”", why:"That overclaims."},
      {t:"“Green always means health in every culture.”", why:"No color means the same thing everywhere."},
      {t:"“I like green.”", why:"It is honest, but it gives no reason linked to the audience."}
    ]},
    {id:"d1u4-l4-x8", after:3, type:"mcq", q:"What is the main problem with this chart from a design blog?", fig:'<svg viewBox="0 0 340 150"><rect class="d-panel" x="6" y="6" width="328" height="138" rx="6" stroke-width="1"/><rect x="20" y="20" width="40" height="30" fill="#c8102e"/><text x="72" y="41">Red: makes you hungry</text><rect x="20" y="60" width="40" height="30" fill="#1f5fae"/><text x="72" y="81">Blue: builds trust</text><rect x="20" y="100" width="40" height="30" fill="#e98bb3"/><text x="72" y="121">Pink: calms anger</text></svg>', alt:"A chart with three swatches: red, makes you hungry; blue, builds trust; pink, calms anger. No sources are shown.", options:[
      {t:"It states effects as facts, with no sources", ok:true, why:"These claims are weak or unsupported by research."},
      {t:"The swatches are the wrong size", why:"Size isn’t the problem; the claims are."},
      {t:"It should list more colors so it covers every situation", why:"More unsupported claims wouldn’t help."},
      {t:"Pink should be listed first", why:"Order doesn’t matter; the claims lack evidence."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Claim check", how:["Find one claim about color and mood: in an article, an advertisement, a video or a store.","Find out whether it gives a source. Write which step of the evidence ladder it is on."]},
     {t:"Mood test at home", how:["Choose two colors for one real thing: a gift wrap, a party invitation, a desktop background.","Ask two people what feeling each color gives them, and why."]},
     {t:"Reflect", how:["Which color belief did you hold before this lesson? Do you still believe it? Why or why not?"]}
   ], proof:"Your answers to the five claims with one honest rewrite, notes from your small palette test, and two saved versions of the garden flyer."},
   read:[{book:"gdppf", where:"Chapter 4, Section 4.2 “Colour Science”", note:"Optional. The part “Psychology of Colour Perception”."}],
   sources:[
     {t:"Elliot (2015), Color and psychological functioning: a review of theoretical and empirical work (Frontiers in Psychology)", url:"https://www.frontiersin.org/articles/10.3389/fpsyg.2015.00368/full"},
     {t:"Lehmann, Elliot and Calin-Jageman (2018), Meta-analysis of the effect of red on perceived attractiveness (Evolutionary Psychology, open access)", url:"https://doi.org/10.1177/1474704918802412"},
     {t:"Gnambs (2020), Limited evidence for the effect of red color on cognitive performance: a meta-analysis (Psychonomic Bulletin & Review, open access)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC7704521/"},
     {t:"British Psychological Society Research Digest: Are prisoners calmer when their cells are painted pink? (on Genschow et al., 2015)", url:"https://www.bps.org.uk/research-digest/are-prisoners-calmer-when-their-cells-are-painted-pink"},
     {t:"Genschow, Reutner and Wänke (2012), The color red reduces snack food and soft drink intake (Appetite; PubMed record)", url:"https://pubmed.ncbi.nlm.nih.gov/22245725"},
     {t:"Impact of three different plate colours on short-term satiety and energy intake: a randomized controlled trial (2018; PubMed record)", url:"https://pubmed.ncbi.nlm.nih.gov/29679981/"},
     {t:"Jonauskaite et al. (2020), Universal patterns in color-emotion associations (Psychological Science, author copy)", url:"https://biopen.bi.no/bi-xmlui/bitstream/11250/2761614/1/Jonauskaite_etal_2020_PsychScience.pdf"}
   ]
  },
  /* ===================== LESSON 5 · Color meanings across cultures ===================== */
  {id:"d1u4-l5", title:"Color meanings across cultures", minutes:85,
   hook:{q:"A share price app shows a price in red with an arrow. What does the red mean?", options:["The price went down","The price went up","It depends on where the app is made and used"], answer:2,
     reveal:"**It depends.** In the United States and many other markets, red marks falling prices and green marks rising ones. In mainland China, the convention is the opposite: red marks rising prices. In Hong Kong, rising prices are usually green. A color’s meaning is learned, and it can change from one place, group or setting to the next. This lesson shows how to find out what a color will mean to your audience, without relying on stereotypes."},
   goals:[
     "Explain why no color has one meaning everywhere, and why “meaning charts” mislead",
     "Tell apart color conventions, traditions and personal associations",
     "Describe how languages divide colors in different ways",
     "Research what colors mean to a real audience, and design with that knowledge"
   ],
   learn:[
    {h:"No color means one thing everywhere", body:[
      {lead:"Online you will find tables like “red: luck in China, danger in the West”. They are easy to share and often wrong."},
      "These charts have three problems. First, they treat a whole country, or even half the world, as if everyone shared one culture. A large country contains many regions, religions, languages and generations. Second, they mix up different kinds of meaning, such as a traffic rule, a wedding tradition and a feeling. Third, meanings change over time, and charts copied from older charts don’t.",
      "That doesn’t mean culture doesn’t matter. It means you have to find out what colors mean to **your** audience, in **your** setting, now.",
      {key:"Treat any color meaning as a question to check, not an answer to copy."}
    ]},
    {h:"Shared, and different", body:[
      "In lesson 4 you met a study of 4,598 people in 30 countries. It found that color–emotion links were **mostly shared**: black with sadness, red with love and anger, yellow with joy in most places. It also found **real differences**. Purple varied most; Chinese participants also linked white with sadness; participants in Nigeria also linked red with fear; participants in Egypt didn’t link yellow with joy as most others did. Countries close in language or geography were more alike.",
      "So both statements are true: many color associations are widely shared, and some differ between groups. A careful designer expects both."
    ]},
    {h:"Three kinds of color meaning", body:[
      "It helps to separate three kinds of meaning:",
      {table:[["Kind","Example","How fixed?"],["Convention: a rule people learn","Red for “stop” on traffic lights; green or red for rising share prices","Very fixed in its setting; breaking it causes mistakes"],["Tradition: use in ceremonies, religion, dress","Red at many weddings in India; white wedding dresses in Europe and North America","Strong in its community, but varies and changes"],["Association: a feeling or idea people link with a color","Blue with calm, black with sadness","Loose; varies between people"]]},
      "A **[[color-convention|color convention]]** is the strongest. If your design breaks one, people may misread it. Traditions and associations are softer, and they depend on the person and the occasion. The study of what colors stand for in a culture is often called **[[color-symbolism|color symbolism]]**."
    ]},
    {h:"When the rule flips", body:[
      "Share prices show how strong a convention can be, and how local.",
      {fig:'<svg viewBox="0 0 340 190"><rect x="6" y="6" width="158" height="140" rx="6" fill="#ffffff" stroke="#bbbbbb" stroke-width="2"/><rect x="176" y="6" width="158" height="140" rx="6" fill="#ffffff" stroke="#bbbbbb" stroke-width="2"/><text x="85" y="28" text-anchor="middle" font-weight="bold" style="fill:#222222">Convention A</text><text x="255" y="28" text-anchor="middle" font-weight="bold" style="fill:#222222">Convention B</text><path d="M22 120 L52 96 L72 104 L100 70 L146 50" fill="none" stroke="#1a8a3a" stroke-width="4"/><text x="85" y="138" text-anchor="middle" style="fill:#1a8a3a" font-weight="bold">▲ +2.4%</text><path d="M192 120 L222 96 L242 104 L270 70 L316 50" fill="none" stroke="#c8102e" stroke-width="4"/><text x="255" y="138" text-anchor="middle" style="fill:#c8102e" font-weight="bold">▲ +2.4%</text><text class="s" x="85" y="166" text-anchor="middle">rising in green: US,</text><text class="s" x="85" y="182" text-anchor="middle">Hong Kong and others</text><text class="s" x="255" y="166" text-anchor="middle">rising in red:</text><text class="s" x="255" y="182" text-anchor="middle">mainland China</text></svg>', alt:"Two small price charts, both rising by 2.4 percent with an up arrow. In the left chart the line and number are green; in the right chart they are red. Under the left: rising in green, used in the US, Hong Kong and others. Under the right: rising in red, used in mainland China.", cap:"The same rise, two conventions. The arrow and the plus sign carry the meaning even when the color doesn’t."},
      "A study by Feng Jiang, Rui Zhang and Su Lu compared people in the United States and mainland China, and also looked at Hong Kong. In mainland China, red marks rising prices and is a common symbol of prosperity. In the US and in Hong Kong, green marks rising prices. The researchers also found that individual people differed: not everyone in a place held the local association equally strongly.",
      "Notice two lessons for design. A convention can differ even between places that share a language. And the fix is the same as for color vision deficiency in lesson 8: **don’t let color carry the meaning alone**. An arrow and a plus or minus sign work everywhere."
    ]},
    {h:"Map the meanings around you", body:[
      {h:"Your turn 1"},
      "Find the color conventions and traditions in your own daily life. Use your notes app or paper.",
      {ol:[
        "List **five color conventions** you see in a normal week. Look at traffic, maps, money and banking apps, phone battery icons, recycling bins, school or exam results, safety signs at work, and sports.",
        "For each one, write the color, what it means, and **what else carries the same meaning** (a word, a shape, a position, an icon).",
        "List **two color traditions** you know from celebrations or ceremonies in your community or family.",
        "Ask one person from a different region, country or generation about the same items. Do any differ? Don’t write down names or personal details."
      ]},
      "An example is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Conventions:\n1. Traffic lights: red stop, green go. Also position: red is at the top.\n2. Phone battery: red when low. Also the number and the empty bar.\n3. Banking app: spending in red, money in green. Also the minus sign.\n4. Recycling bins in my town: blue for paper, yellow for plastic. Also the words and pictures on the lid.\n5. Weather map: blue cold, red hot. Also the numbers.\n\nTraditions: gold and red decorations at our New Year; white clothes for a family member’s naming ceremony.\n\nThe person I asked comes from another city. Their recycling bins use different colors for paper and plastic. Their grandmother wore dark colors, not white, for ceremonies.", label:"Example result for Your turn 1"},
      "Most people find that nearly every convention also has a backup: a word, a sign, a shape or a position. That is good design, and it is why people who see colors differently can still use them. Many also find that recycling colors and similar local systems differ from one town to the next."
    ]},
    {h:"Traditions: examples, not rules", body:[
      "Color traditions in ceremonies are real and meaningful, but they belong to communities, not to whole continents. Two examples show how they vary and change:",
      {list:[
        "**Weddings.** The Victoria and Albert Museum in London notes that red is a popular wedding color in India, linked with success and prosperity. In Europe, brides once wore many colors, including red, blue and brown. The white wedding dress became fashionable after Queen Victoria wore white in 1840, and only later became the usual choice. Today many couples everywhere mix traditions.",
        "**Celebration and loss.** Colors for festivals and for mourning differ between religions, regions and families, and even within one family over time. In the 30-country study, Chinese participants linked white with sadness as well as with relief; most others linked it mainly with relief."
      ]},
      "If your design is for a ceremony, a religious group or a community you don’t belong to, ask people from that community. Unit 2’s lesson on [[cultural-appropriation|respectful borrowing]] applies here too: learn what colors and patterns mean before you use them."
    ]},
    {h:"Languages divide colors differently", body:[
      "Languages also cut the color circle into different pieces. In 1969, the anthropologist Brent Berlin and the linguist Paul Kay compared color words in many languages. They looked for **[[basic-color-terms|basic color terms]]**: short, common words like “red” or “blue” that aren’t part of another color. Some languages had only a few; English has about eleven. Later research has debated the details of their theory, but the main finding holds: languages differ in how many basic color words they have and where the boundaries fall.",
      {fig:'<svg viewBox="0 0 340 142"><rect x="10" y="40" width="32" height="40" fill="#c9e6f7"/><rect x="42" y="40" width="32" height="40" fill="#a9d6f2"/><rect x="74" y="40" width="32" height="40" fill="#86c3eb"/><rect x="106" y="40" width="32" height="40" fill="#62aee2"/><rect x="138" y="40" width="32" height="40" fill="#3f95d6"/><rect x="170" y="40" width="32" height="40" fill="#2a7cc4"/><rect x="202" y="40" width="32" height="40" fill="#1f63a8"/><rect x="234" y="40" width="32" height="40" fill="#184c8a"/><rect x="266" y="40" width="32" height="40" fill="#12386b"/><rect x="298" y="40" width="32" height="40" fill="#0c264d"/><path class="d-ink" d="M10 30 V22 H330 V30" stroke-width="2"/><text x="170" y="16" text-anchor="middle" font-weight="bold">English: blue</text><path class="d-ink" d="M10 90 V98 H134 V90 M146 90 V98 H330 V90" stroke-width="2"/><text x="72" y="116" text-anchor="middle" font-weight="bold">goluboy</text><text x="238" y="116" text-anchor="middle" font-weight="bold">siniy</text><text class="s" x="170" y="136" text-anchor="middle">Russian: two basic words for blue</text></svg>', alt:"A row of ten blues from very light to very dark. Above, one bracket covers all of them: English, blue. Below, two brackets: goluboy for the lighter blues and siniy for the darker blues, labeled Russian, two basic words for blue.", cap:"Where one English word covers all these blues, Russian has two basic words. The exact boundary is drawn here only roughly."},
      "Russian, for example, has two basic words for blue: *goluboy* for lighter blues and *siniy* for darker ones. In a 2007 study, Jonathan Winawer and colleagues found that Russian speakers were slightly faster at telling two blues apart when the blues fell on different sides of that boundary. English speakers showed no such effect. The difference was small, and it shows that language can affect color judgments a little; it doesn’t mean people “can’t see” colors their language has no word for.",
      "For design, the practical point is simple: color names don’t translate exactly. When you brief a printer or a team in another language, send **color codes**, not just names."
    ]},
    {h:"Plan your color research", body:[
      {h:"Your turn 2"},
      "A food bank in a large, diverse city is making a poster to invite families to a free weekly grocery pick-up. The volunteer team speaks many languages, and the families come from many backgrounds. The team leader, Nasrin, says: “Let’s use green, because green means fresh food everywhere.”",
      {ol:[
        "Is Nasrin’s claim safe? Write one or two sentences.",
        "Write **four questions** you would ask a few families and volunteers before choosing colors.",
        "Name **two other things**, besides color, that could carry the main message.",
        "Write one way to test the finished poster with the real audience."
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"1. Not safe as stated. Green is often linked with nature and fresh food, but no color means the same thing to everyone. Green may also already be used by another local service, or carry other meanings for some families. It might still be a good choice after checking.\n\n2. Questions:\n· Which colors do you see on signs or posters for free services here? Which ones do you trust?\n· Do any colors feel wrong or unlucky for food or for a family event?\n· Which colors are used by other organizations nearby, so we don’t look like them?\n· Here are three palettes. Which one feels most welcoming? Why?\n\n3. Clear pictures of groceries, a short headline in several languages, a familiar symbol such as a shopping bag, and the address in large type.\n\n4. Put up two versions for a week, or show both to ten families at pick-up, and ask which one they noticed and understood.", label:"Model answer to Your turn 2"},
      "The model doesn’t replace Nasrin’s idea with a different “correct” color. It turns her guess into a question and checks it with the people the poster is for."
    ]},
    {h:"How to research color meaning", body:[
      {ol:[
        "**Ask the audience.** A few short conversations with people from the audience beat any chart.",
        "**Look at local conventions.** What colors do signs, apps, packaging and services already use in this place?",
        "**Look at competitors and neighbors.** Avoid colors that make you look like someone else.",
        "**Check special occasions.** For ceremonies, religious events and community celebrations, ask people from that community.",
        "**Back up color with words, shapes and icons**, so the meaning doesn’t depend on color alone.",
        "**Test the finished design** with real people, and be ready to change it."
      ]},
      {warn:"Avoid describing groups as single blocks: “Asian colors”, “African colors”, “Western colors”. Name the specific community, place and occasion you mean, and check with people from it."}
    ]},
    {h:"A poster for many neighbors", body:[
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u4-l5-s1", start:"poster-blank", textLabel:"Your brief", t:"Your turn 3: a poster for many neighbors",
       prompt:"Design an A4 poster for a neighborhood food fair that welcomes everyone. Before choosing colors, ask at least two people what feels welcoming to them. Make sure the meaning doesn’t depend on color alone, and every line passes the contrast check.",
       text:"**A poster for many neighbors.**\n\nThe Maple Street community center holds a food fair. Neighbors from many backgrounds bring dishes to share.\n\n**Must include:** Neighborhood Food Fair · Taste dishes from 20 home cooks · Saturday, September 12 · 12 to 4 p.m. · Maple Street Community Center · Free entry · Everyone welcome\n\n**Before you design:** ask at least two people which colors feel welcoming and festive to them, and whether any colors would feel wrong for a food event. Write their answers in your notes.\n\n**Design:** choose a palette in the Color Studio based on what you heard, save it, and use it here. Add one symbol from **＋ Symbol** that supports the message (for example Cake, Bread or Heart).\n\n**Check:** every line passes the contrast check shown under **Color**.",
       rubric:["I asked at least two people before choosing colors","My colors follow what they told me, not a stereotype","The message is clear in words and a symbol, not only in color","Every line passes the contrast check","Every fact from the brief is on the poster"]},
      "Look at the **＋ Symbol** list in the lab to see which symbols are available. The contrast line under **Color** checks the color behind the **middle** of a text block. If a line of text crosses two colors, for example half on a circle and half on the page, test the other color too, in the Color Studio’s **Contrast checker**. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"What I heard: Lina said warm colors like orange and yellow feel like a party. Tomás said gold and red feel festive, but too much red reminds him of warning signs. Both liked a light background.\n\nPalette: warm cream background (#FFF4E0), deep red-brown for the title (#7A2E1F), dark teal for the facts (#1F4E5A, 8.39 : 1), a golden yellow (#F2B33D) for a large circle behind half of the title, and a small orange accent.\n\nThe title is partly on the cream and partly on the gold. The Poster Desk said 8.61 : 1, but that was against the cream only. In the Contrast checker, #7A2E1F on #F2B33D gives 5.04 : 1, so it passes on the gold too.\n\nSymbol: a large Cake symbol in dark teal beside the title.\n\nAll text passes AA. The title, the cake and the words “Everyone welcome” carry the message even in black and white.", label:"Model answer to Your turn 3"},
      "Your colors will be different, because the people you asked are different. That is the point. What matters is the process: ask, choose, back up with words and symbols, and check contrast."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Copying a color meaning chart","Ask your real audience"],["Talking about “Eastern” or “Western” colors","Name the specific community, place and occasion"],["Breaking a local convention by accident","Check signs, apps and services in that place"],["Using color alone for up, down, stop or go","Add words, arrows, signs or icons"],["Sending only color names to a team abroad","Send color codes too"]]}
    ]},
    {h:"Key words", body:[
      {terms:["color-convention","color-symbolism","basic-color-terms","color-association","cultural-appropriation"]}
    ]}
   ],
   try:[
    {id:"d1u4-l5-x1", after:0, type:"mcq", q:"Why are color meaning charts that list “what each color means in each country” misleading?", options:[
      {t:"Because they oversimplify cultures, mix kinds of meaning and go out of date", ok:true, why:"These three problems make the charts unreliable."},
      {t:"Because colors have no meanings at all", why:"Colors do carry meanings; the problem is that they vary."},
      {t:"Because they always use the wrong color codes", why:"The problem is the meanings, not the codes."},
      {t:"Because only designers in one country are allowed to make them, so they are biased", why:"Anyone can make them; the problem is how they simplify."}
    ]},
    {id:"d1u4-l5-x2", after:2, type:"sort", q:"Is each one a convention, a tradition or an association?", buckets:["Convention","Tradition","Association"], items:[
      {t:"Red means stop at traffic lights", b:0, why:"It is a learned rule in a specific setting."},
      {t:"Many brides in India wear red", b:1, why:"It is a ceremonial tradition in a community."},
      {t:"Many people feel blue is calm", b:2, why:"It is a loose feeling that varies between people."},
      {t:"A low phone battery shows in red", b:0, why:"It is a rule of the interface that users learn."},
      {t:"Gold decorations for a New Year festival", b:1, why:"It is a tradition for a celebration."}
    ]},
    {id:"d1u4-l5-x3", after:3, type:"mcq", q:"A finance app made in the US will launch in mainland China. Rising prices are shown in green with no arrow. What is the best change?", options:[
      {t:"Add arrows and signs, and follow local colors", ok:true, why:"Local conventions differ; arrows and signs work everywhere."},
      {t:"Keep green, because green means rising prices in every market", why:"In mainland China, red usually marks rising prices."},
      {t:"Use only gray so nobody is confused", why:"That removes a useful signal; better to follow the local convention and add signs."},
      {t:"Use purple for rising prices", why:"Inventing a new convention would confuse everyone."}
    ]},
    {id:"d1u4-l5-x4", after:3, type:"mcq", q:"Which version of this alert still works if the reader’s color convention is different from yours?", fig:'<svg viewBox="0 0 340 120"><rect x="6" y="6" width="158" height="90" rx="6" fill="#ffffff" stroke="#bbbbbb" stroke-width="2"/><text x="85" y="58" text-anchor="middle" font-weight="bold" style="fill:#c8102e">1,250.40</text><rect x="176" y="6" width="158" height="90" rx="6" fill="#ffffff" stroke="#bbbbbb" stroke-width="2"/><text x="255" y="48" text-anchor="middle" font-weight="bold" style="fill:#c8102e">1,250.40</text><text x="255" y="74" text-anchor="middle" font-weight="bold" style="fill:#c8102e">▼ −3.1%</text><text x="85" y="114" text-anchor="middle" font-weight="bold">A</text><text x="255" y="114" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"A: a price, 1,250.40, in red only. B: the same red price with a down arrow and minus 3.1 percent below it.", options:[
      {t:"A", why:"Red alone can mean up or down, depending on the convention."},
      {t:"B", ok:true, why:"The down arrow and the minus sign carry the meaning in any convention."},
      {t:"Both work equally", why:"A depends entirely on the reader’s color convention."}
    ]},
    {id:"d1u4-l5-x5", after:7, type:"mcq", q:"What did Winawer and colleagues (2007) find about Russian speakers and blues?", options:[
      {t:"They were slightly faster at telling apart blues across their two-word boundary", ok:true, why:"They found a small effect of language on color judgments."},
      {t:"They could not see light blue", why:"Everyone saw the colors; the effect was on speed of telling them apart."},
      {t:"They saw blue and green as the same color", why:"The study was about light and dark blues."},
      {t:"English speakers showed exactly the same effect at the same boundary between the two blues", why:"English speakers showed no such effect."}
    ]},
    {id:"d1u4-l5-x6", after:10, type:"order", q:"Put these research steps in a sensible order for choosing colors for a community event.", items:[
      {t:"Ask a few people from the audience what feels welcoming", why:"Start with the people the design is for."},
      {t:"Check local conventions and what nearby organizations use", why:"Then look at the setting."},
      {t:"Choose a palette and back up the meaning with words and symbols", why:"Design using what you learned."},
      {t:"Test the finished design with real people and adjust it", why:"Testing comes last, and may send you back to change things."}
    ]},
    {id:"d1u4-l5-x7", after:10, type:"mcq", q:"Which sentence describes the audience in the most useful way for choosing colors?", options:[
      {t:"“Families who use the Eastside food bank. We will ask some of them.”", ok:true, why:"It names a specific group and plans to ask them."},
      {t:"“Asian families”", why:"It treats a huge, varied region as one culture."},
      {t:"“Western people”", why:"It is too broad to tell you anything about colors."},
      {t:"“Everyone in the world, because good design should work for every person”", why:"No design can be checked against everyone; name the real audience."}
    ]},
    {id:"d1u4-l5-x8", after:5, type:"mcq", q:"Recycling bin colors differ from town to town. Which set of bins works for visitors from anywhere?", fig:'<svg viewBox="0 0 340 130"><rect x="10" y="10" width="70" height="80" rx="6" fill="#1f5fae"/><rect x="90" y="10" width="70" height="80" rx="6" fill="#f2c230"/><rect x="180" y="10" width="70" height="80" rx="6" fill="#1f5fae"/><rect x="260" y="10" width="70" height="80" rx="6" fill="#f2c230"/><text x="215" y="56" text-anchor="middle" font-weight="bold" style="fill:#ffffff">Paper</text><text x="295" y="56" text-anchor="middle" font-weight="bold" style="fill:#1a1a1a">Plastic</text><text x="85" y="118" text-anchor="middle" font-weight="bold">A</text><text x="255" y="118" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"A: a blue bin and a yellow bin with no words. B: the same blue and yellow bins labeled Paper and Plastic.", options:[
      {t:"A", why:"Visitors may know a different color system."},
      {t:"B", ok:true, why:"The words work whatever color system people know."},
      {t:"Both", why:"A depends on knowing the local colors."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Convention hunt", how:["Find two color conventions in a place you don’t usually go: another neighborhood, a hospital, a train station, a foreign website.","Do they match the ones you know? What backs them up besides color?"]},
     {t:"Ask before you choose", how:["Before you choose colors for something real (a card, an invitation, a slide), ask the person or group it is for what colors they like for it.","Use their answer, and note whether it surprised you."]},
     {t:"Reflect", how:["Which color meaning did you think was universal before this lesson? What do you think now?"]}
   ], proof:"Your list of five conventions and two traditions, your research plan for the food bank, and a saved food fair poster with notes from the people you asked."},
   sources:[
     {t:"Jonauskaite et al. (2020), Universal patterns in color-emotion associations are further shaped by linguistic and geographic proximity (Psychological Science, author copy)", url:"https://biopen.bi.no/bi-xmlui/bitstream/11250/2761614/1/Jonauskaite_etal_2020_PsychScience.pdf"},
     {t:"BehavioralEconomics.com: When red means go, a summary of Jiang, Zhang and Lu (Journal of Behavioral Decision Making)", url:"https://behavioraleconomics.com/when-red-means-go"},
     {t:"Victoria and Albert Museum: Wedding colour", url:"https://www.vam.ac.uk/articles/wedding-colour"},
     {t:"Winawer et al. (2007), Russian blues reveal effects of language on color discrimination (PNAS, author copy)", url:"https://langcog.stanford.edu/papers/winawer2007.pdf"}
   ]
  },
  /* ===================== LESSON 6 · RGB, CMYK, HEX and color profiles ===================== */
  {id:"d1u4-l6", title:"RGB, CMYK, HEX and color profiles", minutes:80,
   hook:{q:"A designer picks a glowing bright green on screen for a printed flyer. What usually happens when it is printed with ordinary office or print-shop inks?", options:["It prints exactly the same","It prints duller, because inks can’t make every screen color","It prints brighter, because paper reflects light"], answer:1,
     reveal:"**It prints duller.** Screens make color with light, and printers make color with ink on paper. Each can make a different range of colors, and very bright screen greens, blues and oranges are outside what normal inks can print. This lesson explains the two systems, the color codes designers use, and the color profiles that help colors travel between devices."},
   goals:[
     "Explain additive (RGB) and subtractive (CMYK) color, and which one each job uses",
     "Read and convert HEX codes into RGB numbers",
     "Explain what a gamut is and why some screen colors can’t be printed",
     "Explain what a color profile does, and follow simple rules for sRGB and print"
   ],
   learn:[
    {h:"Two ways to make color", body:[
      {lead:"A phone screen glows. A printed page doesn’t. That difference changes everything about how color is made."},
      {fig:'<svg viewBox="0 0 340 196"><rect x="4" y="4" width="160" height="150" fill="#000000"/><g style="isolation:isolate"><circle cx="66" cy="62" r="38" fill="#ff0000" style="mix-blend-mode:screen"/><circle cx="102" cy="62" r="38" fill="#00ff00" style="mix-blend-mode:screen"/><circle cx="84" cy="94" r="38" fill="#0000ff" style="mix-blend-mode:screen"/></g><rect x="176" y="4" width="160" height="150" fill="#ffffff" stroke="#999999" stroke-width="1"/><g style="isolation:isolate"><circle cx="238" cy="62" r="38" fill="#00ffff" style="mix-blend-mode:multiply"/><circle cx="274" cy="62" r="38" fill="#ff00ff" style="mix-blend-mode:multiply"/><circle cx="256" cy="94" r="38" fill="#ffff00" style="mix-blend-mode:multiply"/></g><text x="84" y="174" text-anchor="middle" font-weight="bold">Light: RGB</text><text class="s" x="84" y="190" text-anchor="middle">all three make white</text><text x="256" y="174" text-anchor="middle" font-weight="bold">Ink: CMY</text><text class="s" x="256" y="190" text-anchor="middle">all three make dark</text></svg>', alt:"Left, on black: red, green and blue circles overlap. Where red and green overlap, yellow; green and blue, cyan; red and blue, magenta; the center is white. Right, on white: cyan, magenta and yellow circles overlap. Cyan and magenta make blue; magenta and yellow make red; cyan and yellow make green; the center is nearly black.", cap:"Adding light (left) and adding ink (right). Each system’s mixes are the other system’s primaries."},
      "**[[additive-color|Additive color]]** starts with darkness and adds light. Screens have tiny red, green and blue lights in every [[pixel]]. Mix all three at full strength and you get white. This is **[[rgb-color|RGB]]**: red, green, blue.",
      "**[[subtractive-color|Subtractive color]]** starts with white paper and adds ink. Each ink absorbs, or subtracts, part of the light that the paper would reflect. Cyan, magenta and yellow inks together absorb nearly everything, giving a dark brown-black. Printers add a separate black ink, called **K**, for sharp text and deep shadows. This is **[[cmyk|CMYK]]**.",
      {table:[["","RGB","CMYK"],["Makes color with","Light","Ink on paper"],["Starts from","Black (no light)","White (paper)"],["Used for","Screens: web, apps, slides, social media, video","Print: flyers, posters, books, packaging"],["Numbers","0 to 255 for each light","0% to 100% for each ink"]]}
    ]},
    {h:"RGB numbers", body:[
      "In RGB, each of the three lights gets a number from **0** (off) to **255** (full strength). That gives 256 levels for each light, and 256 × 256 × 256 = 16,777,216 possible colors.",
      {table:[["RGB","Color"],["255, 0, 0","Red"],["0, 255, 0","Green"],["255, 255, 0","Yellow (red + green light)"],["0, 0, 0","Black"],["255, 255, 255","White"],["128, 128, 128","Middle gray: all three equal"]]},
      "When the three numbers are equal, the color is a gray. The higher they are, the lighter the gray. When one number is much higher than the others, that light’s color leads."
    ]},
    {h:"HEX codes", body:[
      "A **[[hex-color|HEX code]]** writes the same three RGB numbers in a short form: a # sign and six characters, two for each light: `#RRGGBB`. It is the most common way to share a screen color, and it is what you type into **Custom color** in the Design Lab.",
      "HEX uses **hexadecimal**, a way of counting with sixteen digits: 0 to 9, then A (10), B (11), C (12), D (13), E (14) and F (15). Each pair goes from 00 (0) to FF (255). Capital and small letters mean the same.",
      {fig:'<svg viewBox="0 0 340 172"><text x="170" y="30" text-anchor="middle" font-weight="bold" font-family="monospace">#  E0  7A  4D</text><path class="d-ink" d="M108 40 V48 H146 V40 M158 40 V48 H196 V40 M208 40 V48 H246 V40" stroke-width="2"/><text x="127" y="70" text-anchor="middle">14×16+0</text><text x="177" y="70" text-anchor="middle">7×16+10</text><text x="227" y="70" text-anchor="middle">4×16+13</text><text x="127" y="96" text-anchor="middle" font-weight="bold">224</text><text x="177" y="96" text-anchor="middle" font-weight="bold">122</text><text x="227" y="96" text-anchor="middle" font-weight="bold">77</text><text class="s" x="127" y="114" text-anchor="middle">red</text><text class="s" x="177" y="114" text-anchor="middle">green</text><text class="s" x="227" y="114" text-anchor="middle">blue</text><rect x="110" y="124" width="120" height="40" rx="6" fill="#e07a4d"/></svg>', alt:"The code #E07A4D split into three pairs: E0, 7A and 4D. Under them: 14 times 16 plus 0 equals 224 for red; 7 times 16 plus 10 equals 122 for green; 4 times 16 plus 13 equals 77 for blue. Below, a swatch of the warm orange color.", cap:"Reading a HEX code. Multiply the first digit of each pair by 16 and add the second."},
      {ex:"#E07A4D\nRed: E0 → E is 14, so 14 × 16 + 0 = 224\nGreen: 7A → 7 × 16 + A (10) = 122\nBlue: 4D → 4 × 16 + D (13) = 77\nRGB: 224, 122, 77. Red leads, so it is a warm orange.", label:"Worked example", mono:true},
      "Some tools accept a short form with three characters, where each one is doubled: `#F80` means `#FF8800`. If you have used the Web Lab, you met HEX codes in CSS; see {{css-colors}}."
    ]},
    {h:"Decode a palette", body:[
      {h:"Your turn 1"},
      "Convert HEX codes to RGB by hand, then check your answers in the Color Studio.",
      {lab:"design", tool:"color", task:"d1u4-l6-s1", textLabel:"Your brief", t:"Your turn 1: decode HEX codes",
       prompt:"Convert two given HEX codes and two from your own palette into RGB by hand. Then compare with the RGB readouts in the Color Studio.",
       text:"**Decode HEX codes.**\n\n**Part A.** On paper, convert these two codes to RGB. Show your working.\n\n· #1D3B3A\n· #F2B84B\n\nFor each, say which light leads, and whether the color is light or dark.\n\n**Part B.** In the Color Studio, tap the first color under **Your palette**. Write down its **HEX** code. Convert it to RGB by hand, then compare with the **RGB** readout. Do the same for one more color.\n\n**Part C.** Under **Contrast checker**, type #1D3B3A as the text color and #F2B84B as the background. Write the contrast ratio.",
       rubric:["I converted #1D3B3A and #F2B84B with working","I said which light leads in each","My two palette conversions match the RGB readouts","I wrote the contrast ratio of the two given colors"]},
      "Answers for Part A are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"#1D3B3A\n1D: 1 × 16 + 13 = 29\n3B: 3 × 16 + 11 = 59\n3A: 3 × 16 + 10 = 58\nRGB 29, 59, 58: all low, so it is very dark. Green and blue are about equal and higher than red: a dark teal.\n\n#F2B84B\nF2: 15 × 16 + 2 = 242\nB8: 11 × 16 + 8 = 184\n4B: 4 × 16 + 11 = 75\nRGB 242, 184, 75: red leads, green is fairly high, blue is low. A warm golden yellow, fairly light.\n\nPart C: about 6.75 : 1.", label:"Answers to Your turn 1, Parts A and C", mono:true},
      "If a palette conversion didn’t match, check the letters: B is 11 and D is 13, which are easy to mix up. Part C shows why this pair works well together: a very dark color and a light one give strong contrast."
    ]},
    {h:"CMYK for print", body:[
      "In CMYK, each ink gets a percentage: how much of the paper it covers. A bright red might be C 0%, M 95%, Y 90%, K 0%. Printers lay down tiny dots of each ink, too small to see one by one. From a normal distance, the eye mixes the dots.",
      "You don’t need to choose CMYK numbers for screen work. For print, the designer or printer converts the design to CMYK before printing. The conversion is not a simple formula: it depends on the inks, the paper and the press. Unit 11 covers print in detail, including special inks and deep blacks."
    ]},
    {h:"Gamut: not every color can travel", body:[
      "The full range of colors a device or process can make is its **[[color-gamut|gamut]]**. People can see more colors than any screen can show, and a typical screen can show some colors that ink on paper can’t.",
      {fig:'<svg viewBox="0 0 340 200"><path class="d-panel" d="M40 182 C10 120 60 20 150 12 C250 6 330 70 318 150 C310 190 120 196 40 182 Z" stroke-width="2"/><path class="d-lup" d="M86 160 L166 40 L262 156 Z" stroke-width="2"/><path class="d-gold" d="M112 148 C110 120 140 74 168 70 C200 72 236 124 232 146 C200 160 140 160 112 148 Z" stroke-width="2"/><text x="250" y="34" text-anchor="middle" font-weight="bold">What people see</text><text x="290" y="106" text-anchor="middle" font-weight="bold">Screen</text><text class="s" x="290" y="122" text-anchor="middle">(sRGB)</text><text x="172" y="120" text-anchor="middle" font-weight="bold">Print</text><text class="s" x="172" y="136" text-anchor="middle">(CMYK)</text></svg>', alt:"A large rounded shape labeled what people see. Inside it, a triangle labeled screen, sRGB. Inside the triangle, a smaller rounded shape labeled print, CMYK.", cap:"A simplified picture of gamuts. Real gamuts are three-dimensional and overlap in irregular ways; some printable cyans, for example, are outside sRGB."},
      "When a color is **out of gamut**, the device uses the nearest color it can make. That is why very bright screen greens, blues and oranges print duller. Some print jobs use **[[spot-color|spot colors]]**: inks mixed in advance to an exact color, such as those in the Pantone system. They can reach some colors that CMYK dots can’t.",
      {tip:"If a design will be printed, check its key colors in print early. Don’t fall in love with a glowing screen color the printer can’t make."}
    ]},
    {h:"Color profiles", body:[
      "The same RGB numbers can look different on two screens. One may be bluer, brighter or more vivid. A **[[color-profile|color profile]]** is a small file that describes how a device or an image file turns numbers into real colors. Software uses profiles to translate colors from one device to another, so a photo looks as similar as possible on a laptop, a phone and in print. The International Color Consortium (ICC) defines the standard format, so profiles are often called **ICC profiles**.",
      "The most common profile for screens is **[[srgb|sRGB]]**, a standard color space published in 1999 (IEC 61966-2-1). Most web browsers treat an image with no profile as sRGB, and HEX codes in CSS are sRGB colors. Many newer phones, laptops and cameras can show or capture a wider range, often called **Display P3**.",
      {list:[
        "**For screens and the web:** save images in sRGB. It is the safest choice for most viewers.",
        "**For print:** ask the printer which CMYK profile and file format they want. Many print shops publish simple instructions.",
        "**For both:** remember that your own screen may not be accurate. Check important colors on more than one device."
      ]}
    ]},
    {h:"Same color, two devices", body:[
      {h:"Your turn 2"},
      "See color travel. Choose one of these two tests.",
      {ol:[
        "**Test A, two screens:** open the Color Studio on two devices, for example your phone and a laptop, or ask a friend to open it on theirs. On both, type the same code in the **Contrast checker** as the background: a vivid green such as #00E060, then a soft beige such as #E8DCC8. Compare the colors side by side.",
        "**Test B, screen and print:** if you can print in color, make a page with three swatches: a vivid green (#00E060), a vivid blue (#0050FF) and a soft beige (#E8DCC8). Print it, then hold the printout next to the screen.",
        "For your test, write which color changed most, and how: duller, darker, bluer, yellower?",
        "Which color changed least?"
      ]},
      "What people usually find is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Test B on an office inkjet printer.\nVivid green: changed most. It printed as a duller, darker grass green.\nVivid blue: printed more purple and less bright.\nBeige: very close to the screen, a little darker.", label:"Example result for Your turn 2"},
      "Most people find that the **vivid** colors change most and the **soft** colors change least. Vivid screen colors are near the edge of the screen’s gamut, and often outside the printer’s. Soft, muted colors are inside both gamuts, so they travel well. On two screens, people usually notice differences in brightness and in how blue or yellow the whites look."
    ]},
    {h:"Make a color spec sheet", body:[
      {h:"Your turn 3"},
      "Designers often hand over a short **color spec sheet**, so everyone uses the same colors. Make one for an invented business.",
      {lab:"design", tool:"poster", task:"d1u4-l6-s2", start:"poster-blank", textLabel:"Your brief", t:"Your turn 3: a color spec sheet",
       prompt:"Make an A4 color spec sheet for an invented bakery: three swatches, each with its name, HEX code, RGB numbers and what it is used for. Check that your text colors pass the contrast check.",
       text:"**A color spec sheet for Golden Crumb Bakery.**\n\nGolden Crumb is a small neighborhood bakery. Make a one-page sheet that tells a printer, a web designer and a sign maker exactly which colors to use.\n\n**Step 1.** In the Color Studio, choose three colors that suit a warm, friendly bakery: one dark color for text, one main color and one light background. Save the palette.\n\n**Step 2.** On the poster, add a title: “Golden Crumb Bakery: colors”.\n\n**Step 3.** For each color, add a large square in that color (**＋ Shape**), and beside it:\n· a name, such as “Crust Brown”\n· the HEX code\n· the RGB numbers (convert by hand or copy from the Color Studio)\n· what it is for: text, main color or background\n\n**Step 4.** Add one line at the bottom: “For print, ask the printer to match these colors on our paper.”\n\nMake sure Grid is on, so the swatches and labels line up. A very light swatch disappears on a white page: under **Page and grid**, tap **Background** and give the page a light gray (for example #E6E6E6).",
       rubric:["Three swatches, each with a name, HEX code, RGB numbers and a use","The HEX and RGB numbers match each other","The swatches and labels line up on the grid","All text passes the contrast check shown under Color","The sheet includes a note for print"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Golden Crumb Bakery: colors\n\nCrust Brown · #5A3A22 · RGB 90, 58, 34 · text and logo\nHoney Gold · #E8A93A · RGB 232, 169, 58 · main color, shapes and highlights\nFlour White · #FFF8EE · RGB 255, 248, 238 · backgrounds\n\nText: Crust Brown on Flour White, about 9.6 : 1.\n\nFor print, ask the printer to match these colors on our paper.", label:"Model answer to Your turn 3", mono:true},
      "Notice that Honey Gold isn’t used for text on white: it would be too light. A spec sheet that says what each color is **for** prevents that mistake. Professional brand guides also list CMYK values and spot colors for print; Unit 10 builds a full brand guide."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Designing a print piece with glowing screen colors","Check key colors in print early, or choose softer colors"],["Sending only color names to others","Send HEX and RGB codes; for print, ask the printer"],["Mixing up B (11) and D (13) when reading HEX","Check each pair slowly"],["Saving web images in an unusual color profile","Use sRGB for screens"],["Trusting one screen to show the true color","Check important colors on more than one device"]]}
    ]},
    {h:"Key words", body:[
      {terms:["additive-color","subtractive-color","rgb-color","cmyk","hex-color"]}
    ]},
    {h:"More key words", body:[
      {terms:["color-gamut","spot-color","color-profile","srgb"]},
      "Read more: [section 4.2 of the BCcampus textbook](https://opentextbc.ca/graphicdesign/chapter/colour-science/), on primaries. For spot colors, see [section 5.3](https://opentextbc.ca/graphicdesign/chapter/5-3-colour/)."
    ]}
   ],
   try:[
    {id:"d1u4-l6-x1", after:0, type:"sort", q:"Which color system does each job mainly use?", buckets:["RGB (light)","CMYK (ink)"], items:[
      {t:"A post for a social media app", b:0, why:"Phone screens make color with light."},
      {t:"A printed menu", b:1, why:"Printing uses ink on paper."},
      {t:"Slides shown on a projector", b:0, why:"Projectors make color with light."},
      {t:"A cereal box", b:1, why:"Packaging is printed."},
      {t:"A website button", b:0, why:"Web pages are shown on screens."}
    ]},
    {id:"d1u4-l6-x2", after:1, type:"mcq", q:"Which swatch is RGB 200, 200, 200?", fig:'<svg viewBox="0 0 340 100"><rect x="10" y="8" width="100" height="60" fill="#c8c8c8"/><rect x="120" y="8" width="100" height="60" fill="#323232"/><rect x="230" y="8" width="100" height="60" fill="#c83232"/><text x="60" y="90" text-anchor="middle" font-weight="bold">A</text><text x="170" y="90" text-anchor="middle" font-weight="bold">B</text><text x="280" y="90" text-anchor="middle" font-weight="bold">C</text></svg>', alt:"Three swatches: A light gray, B very dark gray, C a strong red.", options:[
      {t:"A", ok:true, why:"Three equal, high values make a light gray."},
      {t:"B", why:"B is a gray too, but a dark one: about 50, 50, 50."},
      {t:"C", why:"C has a high red and low green and blue: about 200, 50, 50."}
    ]},
    {id:"d1u4-l6-x3", after:2, type:"number", q:"What is the red value of #C84B31? Convert the first pair, C8, to a number from 0 to 255.", answer:200, tol:0, unit:"", why:"C is 12. 12 × 16 + 8 = 192 + 8 = 200.", wrongs:[
      {v:128, tol:0, why:"That is 80 in HEX. C8 starts with C, which is 12, not 8."},
      {v:20, tol:0, why:"You added 12 + 8. Multiply the first digit by 16 first: 12 × 16 = 192, then add 8."},
      {v:96, tol:0, why:"You multiplied 12 × 8. The rule is first digit × 16, plus the second digit."}
    ]},
    {id:"d1u4-l6-x4", after:2, type:"mcq", q:"Which swatch is #0000FF?", fig:'<svg viewBox="0 0 340 100"><rect x="10" y="8" width="100" height="60" fill="#ff0000"/><rect x="120" y="8" width="100" height="60" fill="#ffffff" stroke="#999999" stroke-width="1"/><rect x="230" y="8" width="100" height="60" fill="#0000ff"/><text x="60" y="90" text-anchor="middle" font-weight="bold">A</text><text x="170" y="90" text-anchor="middle" font-weight="bold">B</text><text x="280" y="90" text-anchor="middle" font-weight="bold">C</text></svg>', alt:"Three swatches: A pure red, B white, C pure blue.", options:[
      {t:"A", why:"Red would be #FF0000: the first pair is red."},
      {t:"B", why:"White is #FFFFFF: all three lights at full strength."},
      {t:"C", ok:true, why:"Red is 00, green is 00 and blue is FF (255), so it is pure blue."}
    ]},
    {id:"d1u4-l6-x5", after:6, type:"mcq", q:"A vivid screen orange prints as a duller orange. What is the best explanation?", options:[
      {t:"The orange is outside the printer’s gamut", ok:true, why:"Ink on paper can’t make every screen color."},
      {t:"The HEX code was typed wrong", why:"A wrong code would give a different color, not the same color duller."},
      {t:"Paper always makes colors brighter, because it reflects extra light back", why:"Paper and ink usually make vivid colors duller, not brighter."},
      {t:"Printers can only print gray", why:"Color printers mix cyan, magenta, yellow and black."}
    ]},
    {id:"d1u4-l6-x6", after:7, type:"mcq", q:"Kofi is saving photos for a website. Which color profile is the safest choice for most viewers?", options:[
      {t:"sRGB", ok:true, why:"sRGB is the standard for the web and most screens."},
      {t:"A CMYK print profile", why:"CMYK profiles are for printing, not for web pages."},
      {t:"No profile and the brightest colors his camera can capture", why:"Most browsers treat images without a profile as sRGB, so wide colors may look wrong."},
      {t:"Any profile, because profiles change nothing", why:"Profiles change how numbers become colors."}
    ]},
    {id:"d1u4-l6-x7", after:5, type:"mcq", q:"Why do printers use a separate black ink (K) as well as cyan, magenta and yellow?", options:[
      {t:"Because CMY together make a muddy dark brown", ok:true, why:"K gives crisp text and deep shadows with less ink."},
      {t:"Because black is a primary color of light", why:"The primaries of light are red, green and blue."},
      {t:"Because screens need it", why:"Screens make black by turning lights off."},
      {t:"Because CMY can’t make any dark colors at all", why:"They can make dark colors, just not a clean black."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Read real codes", how:["Find a color code in a real place: a website’s brand page, an app’s settings, a paint can’s label, a print-shop form.","Is it HEX, RGB, CMYK or something else? What would you need to send if you wanted that color?"]},
     {t:"Print check", how:["Next time you print something in color, hold it next to the screen. Which colors changed most?"]},
     {t:"Reflect", how:["Which of your future projects will be on screens, in print, or both? What will you check for each?"]}
   ], proof:"Your HEX-to-RGB working, notes from the two-device or print test, and a saved color spec sheet."},
   read:[
     {book:"gdppf", where:"Chapter 4, Section 4.2 “Colour Science”", note:"Optional. Read “The Additive Primaries” and “The Subtractive Primaries”."},
     {book:"gdppf", where:"Chapter 5, Section 5.3 “Colour”", note:"Optional. On specifying colors for print and on Pantone spot colors."}
   ],
   sources:[
     {t:"Graphic Design and Print Production Fundamentals, 4.2 Colour Science (BCcampus, CC BY 4.0)", url:"https://opentextbc.ca/graphicdesign/chapter/colour-science/"},
     {t:"Graphic Design and Print Production Fundamentals, 5.3 Colour (BCcampus, CC BY 4.0)", url:"https://opentextbc.ca/graphicdesign/chapter/5-3-colour/"},
     {t:"International Color Consortium: sRGB (IEC 61966-2-1:1999) registry entry", url:"https://registry.color.org/rgb-registry/srgb"}
   ]
  },
  /* ===================== LESSON 7 · Contrast and WCAG ===================== */
  {id:"d1u4-l7", title:"Contrast and WCAG", minutes:70,
   hook:{q:"White text on a medium orange button (#E07A4D) looks fine to many designers. Under WCAG 2.2, does it pass for normal-size text?", options:["Yes, white on any color passes","No: the ratio is about 3 : 1, below the 4.5 : 1 needed","WCAG has no rule about button text"], answer:1,
     reveal:"**No. The contrast ratio is about 2.97 : 1.** That fails the 4.5 : 1 that WCAG 2.2 asks for normal text, and even the 3 : 1 for large text. Black text on the same orange gives about 7 : 1. Many colors that look bright and clear to the designer are hard to read for people with low vision, on a phone in sunlight, or on an old screen. This lesson shows how contrast is measured, what the rules ask, and how to fix colors that fail."},
   goals:[
     "Explain what a contrast ratio measures and how relative luminance is calculated",
     "Apply the WCAG 2.2 contrast rules for normal text, large text and non-text elements",
     "Use the contrast checker to test colors and find the nearest passing color",
     "Fix low-contrast colors in a real design without losing its character"
   ],
   learn:[
    {h:"Why contrast rules exist", body:[
      {lead:"Text that is easy for you to read today may be hard for someone else, or for you on a sunny day."},
      "Many people read with low vision, cataracts or tired eyes. Most people’s eyes need more contrast as they age. And everyone reads in hard conditions sometimes: bright sun on a phone, a dim projector, a cheap printer. Good contrast helps all of them.",
      "The **Web Content Accessibility Guidelines**, or **[[wcag|WCAG]]**, are the international standard for accessible digital content. They are written by the W3C, the organization that develops web standards. The current version, WCAG 2.2, became a W3C Recommendation in 2023. Its contrast rules are used for websites and apps, and they are a good guide for slides, posters and print too.",
      "WCAG measures contrast as a **[[contrast-ratio|contrast ratio]]** between two colors: from **1 : 1** (the same color) to **21 : 1** (black on white).",
      {fig:'<svg viewBox="0 0 340 168"><rect x="47" y="8" width="40" height="34" fill="#ffffff" stroke="#999999" stroke-width="1"/><text x="67" y="31" text-anchor="middle" font-weight="bold" style="fill:#cccccc">Aa</text><path class="d-soft" d="M67 44 V62" stroke-width="1.5"/><rect x="109" y="8" width="40" height="34" fill="#ffffff" stroke="#999999" stroke-width="1"/><text x="129" y="31" text-anchor="middle" font-weight="bold" style="fill:#949494">Aa</text><path class="d-soft" d="M129 44 V62" stroke-width="1.5"/><rect x="149" y="8" width="40" height="34" fill="#ffffff" stroke="#999999" stroke-width="1"/><text x="169" y="31" text-anchor="middle" font-weight="bold" style="fill:#767676">Aa</text><path class="d-soft" d="M169 44 V62" stroke-width="1.5"/><rect x="192" y="8" width="40" height="34" fill="#ffffff" stroke="#999999" stroke-width="1"/><text x="212" y="31" text-anchor="middle" font-weight="bold" style="fill:#595959">Aa</text><path class="d-soft" d="M212 44 V62" stroke-width="1.5"/><rect x="276" y="8" width="40" height="34" fill="#ffffff" stroke="#999999" stroke-width="1"/><text x="296" y="31" text-anchor="middle" font-weight="bold" style="fill:#000000">Aa</text><path class="d-soft" d="M320 44 V62" stroke-width="1.5"/><path class="d-ink" d="M20 70 H320" stroke-width="3"/><path class="d-ink" d="M20 64 V76" stroke-width="2"/><text x="20" y="94" text-anchor="middle" font-weight="bold">1</text><path class="d-ink" d="M128 64 V76" stroke-width="2"/><text x="128" y="94" text-anchor="middle" font-weight="bold">3</text><path class="d-ink" d="M168 64 V76" stroke-width="2"/><text x="168" y="94" text-anchor="middle" font-weight="bold">4.5</text><path class="d-ink" d="M212 64 V76" stroke-width="2"/><text x="212" y="94" text-anchor="middle" font-weight="bold">7</text><path class="d-ink" d="M320 64 V76" stroke-width="2"/><text x="320" y="94" text-anchor="middle" font-weight="bold">21</text><rect class="d-gold" x="128" y="104" width="40" height="26" stroke-width="1.5"/><rect class="d-sage" x="168" y="104" width="152" height="26" stroke-width="1.5"/><rect class="d-rose" x="20" y="104" width="108" height="26" stroke-width="1.5"/><text class="s" x="74" y="122" text-anchor="middle">fails</text><text class="s" x="148" y="122" text-anchor="middle">large</text><text class="s" x="244" y="122" text-anchor="middle">passes AA for all text</text><text class="s" x="170" y="156" text-anchor="middle">Contrast ratio with white, AA levels</text></svg>', alt:"Five white boxes with the letters Aa in grays of increasing darkness, placed above a scale from 1 to 21. Marks at 1, 3, 4.5, 7 and 21. Below the scale: from 1 to 3, fails; from 3 to 4.5, large text only; from 4.5 up, passes AA for all text.", cap:"Grays on white along the contrast scale. Below 3 : 1 fails; 3 to 4.5 passes for large text only; 4.5 and up passes level AA for all text."}
    ]},
    {h:"The rules", body:[
      {table:[["WCAG 2.2 rule","What it asks"],["1.4.3 Contrast (Minimum), level AA","Text: at least 4.5 : 1. Large text: at least 3 : 1."],["1.4.6 Contrast (Enhanced), level AAA","Text: at least 7 : 1. Large text: at least 4.5 : 1."],["1.4.11 Non-text Contrast, level AA","Parts of buttons, form fields, icons and charts that people need to see: at least 3 : 1 against their neighbors."],["1.4.1 Use of Color, level A","Color must not be the only way to show information (lesson 8)."]]},
      "**[[large-scale-text|Large text]]** means at least 18 point, or 14 point if bold. On screens, that is about 24 px, or 18.66 px bold. Most body text is smaller, so it needs 4.5 : 1.",
      "Level **AA** is the usual target for public websites and many laws and policies. Level AAA is stricter and good for long reading.",
      "Some text has no contrast requirement: logos, pure decoration, text in a photo with lots of other content, and buttons that are switched off. The ratio is never rounded up: **4.49 : 1 fails** the 4.5 : 1 rule.",
      "Checkers, including the lab, show the ratio rounded to two decimals, but they test the exact value. #777777 on white is 4.4781, so the lab shows **4.48** and says it fails. If rounding would show a failing ratio as exactly 4.50, the lab adds “just under 4.5”.",
      {tip:"Why 4.5? The W3C explains that people with 20/40 vision, which is common in older adults, typically need about one and a half times more contrast than the 3 : 1 that people with full vision need. 3 × 1.5 = 4.5."}
    ]},
    {h:"How the ratio is calculated", body:[
      "The ratio compares the **[[relative-luminance|relative luminance]]** of the two colors: how much light each one sends out, from 0 for black to 1 for white. You don’t need to calculate it by hand; the Color Studio and the Poster Desk do it for you. But knowing the steps explains some surprises.",
      {ol:[
        "Each of the R, G and B values (0–255) is divided by 255 and adjusted with a curve that matches how screens work.",
        "The three results are added with different weights: **0.2126 × red + 0.7152 × green + 0.0722 × blue**. Green counts most and blue least, because our eyes are most sensitive to green light.",
        "Then: ratio = (lighter luminance + 0.05) ÷ (darker luminance + 0.05)."
      ]},
      {ex:"Gray #767676 on white #FFFFFF\nLuminance of #767676 = 0.181\nLuminance of white = 1.000\nRatio = (1.000 + 0.05) ÷ (0.181 + 0.05)\n      = 1.05 ÷ 0.231 = 4.54\nPasses AA for normal text (just).\n\nOne step lighter, #777777: luminance 0.1845\nRatio = 1.05 ÷ 0.2345 = 4.48: fails.", label:"Worked example", mono:true},
      "The weights explain why pure blue text (#0000FF) on black is hard to read, even though it looks strong: blue counts for very little light. They also explain why yellow, which is mostly red and green light, is so light."
    ]},
    {h:"Test five pairs", body:[
      {h:"Your turn 1"},
      {lab:"design", tool:"color", task:"d1u4-l7-s1", textLabel:"Your brief", t:"Your turn 1: test five pairs",
       prompt:"Test five color pairs in the Contrast checker. For each, write the ratio and which badges pass. For each pair that fails AA for normal text, write the closest passing text color that the lab suggests.",
       text:"**Test five pairs.**\n\nIn the **Contrast checker**, type each pair: the text color first, then the background. Read the ratio and the AA and AAA badges.\n\n1. #777777 on #FFFFFF\n2. #767676 on #FFFFFF\n3. #FFFFFF on #E07A4D (white on orange)\n4. #000000 on #E07A4D (black on orange)\n5. #E07A4D on #FBF7F0 (orange on cream: the date line in the Repair Café post)\n\nFor each pair, write: the ratio, and whether it passes for normal text, for large text, or not at all.\n\nFor each pair that fails for normal text, write the closest text color that passes AA, as the lab suggests.\n\nTry **⇄** (swap) on pair 3. Does swapping text and background change the ratio?",
       rubric:["I tested all five pairs and wrote each ratio","I said for each pair whether it passes for normal text, large text or neither","I wrote a passing color for each pair that failed","I tried the swap button and noted what happened"]},
      "Answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {table:[["Pair","Ratio and result"],["#777777 on white","4.48 : 1, large text only"],["#767676 on white","4.54 : 1, passes AA"],["White on orange","2.97 : 1, fails"],["Black on orange","7.06 : 1, passes AA and AAA"],["Orange on cream","2.79 : 1, fails"]]},
      "The lab’s closest passing colors for AA: pair 1, **#767676** (4.54 : 1); pair 3, **#2F2F2F** (4.50 : 1); pair 5, **#BD5121** (4.51 : 1). For a colored text, like the orange in pair 5, the lab suggests a darker version of the same hue, so the design keeps its character. Gray and white have no hue, so for pairs 1 and 3 it suggests a gray. White can’t get any lighter, so for pair 3 the closest pass is a dark gray.",
      "Swapping text and background **doesn’t change the ratio**, because the formula always divides the lighter by the darker. Notice pairs 1 and 2: one step of gray decides pass or fail, so check with a tool."
    ]},
    {h:"Beyond text: buttons, icons and charts", body:[
      "Text is not the only thing people need to see. WCAG’s **[[non-text-contrast|non-text contrast]]** rule asks for 3 : 1 for the parts of controls and graphics that people need to find and understand: the border of a text box, an icon without a label, a chart line, the ring that shows which button is selected.",
      {fig:'<svg viewBox="0 0 340 172"><rect x="6" y="6" width="328" height="160" fill="#ffffff" stroke="#999999" stroke-width="1"/><text x="20" y="30" font-weight="bold" style="fill:#3a3a3a">Email</text><rect x="20" y="38" width="130" height="34" rx="4" fill="#ffffff" stroke="#e0e0e0" stroke-width="2"/><text x="20" y="96" font-weight="bold" style="fill:#3a3a3a">Email</text><rect x="20" y="104" width="130" height="34" rx="4" fill="#ffffff" stroke="#767676" stroke-width="2"/><text x="186" y="60" style="fill:#3a3a3a">box edge 1.3 : 1</text><text x="186" y="78" font-weight="bold" style="fill:#b3261e">✗ hard to find</text><text x="186" y="126" style="fill:#3a3a3a">box edge 4.5 : 1</text><text x="186" y="144" font-weight="bold" style="fill:#1d6b3a">✓ passes 3 : 1</text></svg>', alt:"Two text boxes labeled Email. The top box has a very pale gray border, ratio 1.3 to 1, marked hard to find. The bottom box has a mid-gray border, ratio 4.5 to 1, marked passes 3 to 1.", cap:"A pale border makes a text box hard to find. The rule asks for 3 : 1 against the background."},
      "The Poster Desk checks symbols this way: under **Color**, it shows “Contrast with what’s behind it” and asks symbols for 3 : 1."
    ]},
    {h:"What the ratio doesn’t tell you", body:[
      "The contrast ratio is a useful minimum, not a full measure of readability. Keep these limits in mind:",
      {list:[
        "**Thin and small type** needs more than the minimum. A light, thin font at 4.5 : 1 can still be hard to read.",
        "**Busy backgrounds** change from place to place. Text over a photo may pass in one spot and fail in another. Put text on a calm area or a solid panel.",
        "**The formula has quirks.** For some mid-tone colors, such as orange, it says that black text passes while white text fails, even when some people find the white version easier. Follow the rule, and test with people when it feels wrong.",
        "**Very strong contrast** over large areas, such as pure white text on pure black for long reading, can feel harsh to some readers. A very dark gray and an off-white still give high ratios."
      ]},
      "The W3C is drafting a future version, WCAG 3, which may measure contrast differently. Until it is finished, WCAG 2.2 is the current standard, and its ratios are what checkers and most policies use.",
      {key:"Meet the ratio first. Then look, squint and test, because the ratio is a floor, not a ceiling."}
    ]},
    {h:"Fix an app screen", body:[
      {h:"Your turn 2"},
      {lab:"design", tool:"poster", task:"d1u4-l7-s2", start:"app-screen", textLabel:"Your brief", t:"Your turn 2: fix an app screen",
       prompt:"The booking screen has several low-contrast colors. Fix every one so that all text passes AA and the main button is easy to find. Keep the layout. Change only colors. Save, and note each change with its new ratio.",
       text:"**Fix the booking screen.**\n\nThe lab opens a booking screen for Lantern Noodle Bar. Several colors fail WCAG 2.2.\n\n**Step 1.** Tap each text block and read the line under **Color**: “Contrast with what’s behind it”. Write down each block that fails.\n\n**Step 2.** Fix them. Ideas:\n· the gray **Reserve** button: give it a strong, dark fill and light text, or a light fill and dark text. Tap the button once to select its **shape** and change its **Fill**. To change the word, tap it again or use **✎ Edit text**. The top bar works the same way.\n· the gray details line and the **Cancel** link: darken them\n· check the white title on the dark top bar too\n\n**Step 3.** Keep it looking like the same app: same layout, and one main color for the button.\n\n**Step 4.** In your notes, list each change: block, old color, new color, new ratio.",
       rubric:["Every text block now passes AA (4.5 : 1, or 3 : 1 if large)","The Reserve button is the most noticeable thing on the screen","Cancel is readable but quieter than Reserve","Only colors changed; the layout stayed the same","I listed each change with its new ratio"]},
      "Text sizes on this screen are in pixels. Remember: 24 px and up, or 18.66 px and up in bold, counts as large text. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Failures I found:\n· Reserve: #F0F0F0 on #9A9A9A = 2.47 : 1\n· Cancel: #9A9A9A on white = 2.81 : 1\n· Details line: #777777 on white = 4.48 : 1 (14 px, so it needs 4.5)\nThe white title on the dark bar (#3A3A3A) passed: 11.37 : 1.\n\nChanges:\n· Reserve button: fill changed to deep green #1F6F5C, text changed to white: 6.02 : 1\n· Cancel: changed to #3A3A3A: 11.37 : 1 (quieter because it is smaller and has no box)\n· Details line: changed to #595959: 7.00 : 1\n· Top bar: changed to the same deep green, to tie it to the button", label:"Model answer to Your turn 2", mono:true},
      "The screen looks like the same app, but now the Reserve button is the clear focal point and everything can be read. Your colors can be different. Check that each ratio passes, and that the most important action stands out."
    ]},
    {h:"Contrast in the real world", body:[
      "Screens and prints meet the real world: glare, dirty glass, a cracked phone, a sign seen from across the street. A few habits help:",
      {list:[
        "Check text over photos in its **weakest spot**, not its best one.",
        "Test a phone design **outdoors** at normal brightness.",
        "For print, check a **real print**: printers often make dark colors lighter and light colors darker, lowering contrast.",
        "Use the **Squint test** from Unit 3: does the important text still stand out?"
      ]}
    ]},
    {h:"Audit something real", body:[
      {h:"Your turn 3"},
      "Check the contrast of something you see every day: a sign, a menu, a bus schedule, a website, an app.",
      {ol:[
        "Photograph it, or take a screenshot, with the text filling much of the picture.",
        "In the Color Studio, open **Palette from a photo** and choose the picture. The lab finds its main colors. The picture stays on your device.",
        "Tap **Use these colors**, then tap the color that is closest to the text. Find its **HEX** code. Do the same for the background.",
        "Type both codes into the **Contrast checker**. Write the ratio.",
        "If it fails, write one fix: a new text or background color that passes."
      ]},
      {tip:"Photos change colors a little (lesson 1), so treat your result as an estimate. For a website, a browser’s developer tools give exact colors; that needs a computer."},
      "An example is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"A café menu board: pale yellow text on a light wooden background.\nPalette from a photo: text about #F2E2A0, background about #C9A77C.\nRatio: about 1.7 : 1. Fails badly.\nFix: dark brown text (#3B2616) on the same wood: about 6.3 : 1. Or a dark panel behind the yellow text.", label:"Example result for Your turn 3"},
      "Many people are surprised how often real signs fail, especially pale text on photos or wood. Your audit shows you the problem in a way you won’t forget."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Judging contrast by eye on a bright screen","Check the ratio with a tool"],["Rounding 4.48 up to 4.5","Never round: 4.49 fails"],["White text on every colored button","Check; on mid-tone colors, dark text often passes and white fails"],["Checking only text","Check borders, icons and chart lines too: 3 : 1"],["Text over a busy photo","Put text on a calm area or a solid panel, and check the weakest spot"]]}
    ]},
    {h:"Key words", body:[
      {terms:["contrast-ratio","wcag","relative-luminance","large-scale-text","non-text-contrast"]},
      "Read more on the W3C site: [contrast for text](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) and [contrast for other things](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)."
    ]}
   ],
   try:[
    {id:"d1u4-l7-x1", after:1, type:"match", q:"Match each element to the minimum contrast WCAG 2.2 level AA asks for.", pairs:[
      ["Body text at 16 px","4.5 : 1","Normal-size text needs 4.5 : 1."],
      ["A bold heading at 24 px","3 : 1","Large text needs 3 : 1."],
      ["The border of a text input box","3 : 1 against its neighbors","Non-text contrast: 3 : 1 for parts of controls people need to see."]
    ]},
    {id:"d1u4-l7-x2", after:1, type:"mcq", q:"A checker shows 4.49 : 1 for body text. Does it pass level AA?", options:[
      {t:"No: ratios are never rounded", ok:true, why:"WCAG says values are not rounded."},
      {t:"Yes, because it rounds to 4.5", why:"The W3C says not to round: 4.49 fails."},
      {t:"Yes, because body text only needs 3 : 1", why:"3 : 1 is for large text."},
      {t:"It depends on the color of the text, not on the ratio", why:"The rule is based on the ratio."}
    ]},
    {id:"d1u4-l7-x3", after:2, type:"mcq", q:"Why does green count most in the relative luminance formula?", options:[
      {t:"Because our eyes are most sensitive to green light", ok:true, why:"The weights (0.2126, 0.7152, 0.0722) follow how bright each light looks to us."},
      {t:"Because green is the most popular color", why:"Popularity has nothing to do with the formula."},
      {t:"Because screens have more green lights than red or blue ones", why:"Each pixel usually has one of each; the weights are about our eyes."},
      {t:"Because green is the opposite of red", why:"Opposites don’t decide the weights."}
    ]},
    {id:"d1u4-l7-x4", after:4, type:"mcq", q:"Which button label passes WCAG AA for normal-size text?", fig:'<svg viewBox="0 0 340 100"><rect x="10" y="10" width="150" height="54" rx="27" fill="#e07a4d"/><text x="85" y="42" text-anchor="middle" font-weight="bold" style="fill:#ffffff">Book now</text><rect x="180" y="10" width="150" height="54" rx="27" fill="#e07a4d"/><text x="255" y="42" text-anchor="middle" font-weight="bold" style="fill:#1d1d1d">Book now</text><text x="85" y="88" text-anchor="middle" font-weight="bold">A</text><text x="255" y="88" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"Two orange buttons that say Book now. A has white text. B has near-black text.", options:[
      {t:"A", why:"White on this orange is about 2.97 : 1, which fails."},
      {t:"B", ok:true, why:"Near-black on this orange is about 5.7 : 1, which passes."},
      {t:"Both pass", why:"White on mid-tone orange fails."},
      {t:"Neither passes", why:"The dark text passes."}
    ]},
    {id:"d1u4-l7-x5", after:5, type:"mcq", q:"Which of these must meet WCAG’s 3 : 1 non-text contrast rule?", options:[
      {t:"An icon-only “search” button that people need to find", ok:true, why:"Graphics and controls that people need to see must reach 3 : 1."},
      {t:"A company logo", why:"Logos have no contrast requirement."},
      {t:"A decorative pattern in the background", why:"Pure decoration is not covered."},
      {t:"A button that is switched off and can’t be used", why:"Inactive controls are excluded."}
    ]},
    {id:"d1u4-l7-x6", after:6, type:"mcq", q:"White text on a photo of a beach passes 4.5 : 1 over the dark rocks but not over the pale sand. What is the best fix?", options:[
      {t:"Put the text on a solid panel", ok:true, why:"Text over photos must pass at its weakest spot."},
      {t:"Measure only over the rocks and call it a pass", why:"Readers see all of the text, including the parts over sand."},
      {t:"Make the text thinner", why:"Thin text is harder to read, not easier."},
      {t:"Add more colors to the photo", why:"That makes the background busier."}
    ]},
    {id:"d1u4-l7-x7", after:2, type:"number", q:"Text has relative luminance 0.10 and its background 0.90. What is the contrast ratio? Give one decimal place.", answer:6.3, tol:0.05, unit:": 1", why:"(0.90 + 0.05) ÷ (0.10 + 0.05) = 0.95 ÷ 0.15 = 6.33, so about 6.3 : 1.", wrongs:[
      {v:9, tol:0.05, why:"You divided 0.90 by 0.10. Add 0.05 to both first."},
      {v:0.2, tol:0.05, why:"You divided the darker by the lighter. Put the lighter on top."},
      {v:6.4, tol:0.04, why:"Check your rounding: 6.33 rounds to 6.3."}
    ], hint2:"Ratio = (lighter + 0.05) ÷ (darker + 0.05)."},
    {id:"d1u4-l7-x8", after:4, type:"mcq", q:"Which line of gray text passes AA for normal text on white?", fig:'<svg viewBox="0 0 340 96"><rect x="4" y="4" width="332" height="88" fill="#ffffff" stroke="#999999" stroke-width="1"/><text x="18" y="38" style="fill:#777777">A  Opening hours: 9 to 5</text><text x="18" y="72" style="fill:#767676">B  Opening hours: 9 to 5</text></svg>', alt:"Two lines of gray text on white that look identical. A is #777777 and B is #767676.", cap:"A is #777777. B is #767676.", options:[
      {t:"A", why:"#777777 on white is 4.48 : 1, just below 4.5."},
      {t:"B", ok:true, why:"#767676 on white is 4.54 : 1, just above 4.5."},
      {t:"Both", why:"They look the same, but A is 4.48 : 1 and fails."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Fix something you made", how:["Open a slide, document or post you made before.","Check its text colors with the contrast checker. Fix anything below 4.5 : 1."]},
     {t:"Outdoor test", how:["Look at your phone outdoors in daylight at your normal brightness.","Which apps or sites become hard to read? What do they have in common?"]},
     {t:"Reflect", how:["Who in your life would benefit most from better contrast? What will you check every time from now on?"]}
   ], proof:"Ratios for five color pairs, a saved fixed booking screen with a list of changes, and one real-world contrast audit."},
   sources:[
     {t:"W3C: Understanding WCAG 2.2, Success Criterion 1.4.3 Contrast (Minimum)", url:"https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum"},
     {t:"W3C: Understanding WCAG 2.2, Success Criterion 1.4.11 Non-text Contrast", url:"https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html"},
     {t:"W3C: WCAG 2.2 definition of relative luminance", url:"https://www.w3.org/WAI/WCAG22/Understanding/relative-luminance.html"}
   ]
  },
  /* ===================== LESSON 8 · Color vision deficiency ===================== */
  {id:"d1u4-l8", title:"Designing for color vision deficiency", minutes:85,
   hook:{q:"Most people described as “color blind” see…", options:["Only black, white and gray","Colors, but confuse some pairs, often reds and greens","Everything in shades of blue"], answer:1,
     reveal:"**They see colors, but confuse some pairs.** Seeing no color at all is very rare. The most common kind of color vision deficiency makes some reds, greens, browns and oranges hard to tell apart. Among men of Northern European ancestry it affects about 1 in 12. Rates are lower in many other populations, but every audience includes some people with it. This lesson shows how to design so that nobody misses information."},
   goals:[
     "Describe the main types of color vision deficiency and how common they are, with sources",
     "Predict which color pairs people with color vision deficiency may confuse",
     "Use a simulator to check a design, and know its limits",
     "Make sure color is never the only way information is shown"
   ],
   learn:[
    {h:"Seeing colors differently", body:[
      {lead:"A color vision deficiency is a difference in how a person’s cone cells respond to light. It changes which colors look alike."},
      "You met **[[color-vision-deficiency|color vision deficiency]]** (CVD) in Unit 1. It is often called color blindness, but most people with it see many colors. They confuse certain pairs that look clearly different to others. Some people don’t know they have it until a test, or until a design fails them.",
      "How common is it? The figures depend on the population studied:",
      {list:[
        "**Red–green CVD** is the most common kind. MedlinePlus, a US government health site, says it affects about **1 in 12 men and 1 in 200 women** with Northern European ancestry.",
        "A 2012 review by Jennifer Birch gives about **8% of men and 0.4% of women** of European ancestry, and **4% to 6.5% of men** in large surveys in China and Japan. Rates in many other populations are lower but not zero.",
        "**Blue–yellow CVD** is rare: fewer than 1 in 10,000 people worldwide, men and women equally.",
        "**Complete color blindness** (achromatopsia) is very rare."
      ]},
      "Red–green CVD is inherited on the X chromosome. Men have one X chromosome, so one changed copy is enough; women have two, so they are affected far less often. CVD can also be **acquired**: some eye diseases, some medicines and aging can change color vision."
    ]},
    {h:"The main types", body:[
      {table:[["Type","What is different","Common confusions"],["Protan (red)","Red-sensitive cones missing or altered","Red with green, brown and dark gray; reds look darker"],["Deutan (green)","Green-sensitive cones missing or altered; the most common type","Red with green, brown and orange"],["Tritan (blue)","Blue-sensitive cones missing or altered; rare","Blue with green, yellow with pink"],["Achromatopsia","No working cones; very rare","All hues: only lightness is left"]]},
      "Names ending in **-anopia** mean a cone type is missing: **[[protanopia]]**, **[[deuteranopia]]**, **[[tritanopia]]**. Names ending in **-anomaly** mean a cone type is present but shifted, which is milder and much more common. This milder form is called **[[anomalous-trichromacy|anomalous trichromacy]]**. Britannica notes that only about 1% of men have a missing cone type; most men with red–green CVD have the milder form.",
      "**[[achromatopsia|Achromatopsia]]** means seeing no hue at all. A grayscale view is a good test for it, and also for anyone reading a black-and-white printout."
    ]},
    {h:"What gets confused", body:[
      {fig:'<svg viewBox="0 0 340 196"><text x="85" y="16" text-anchor="middle" font-weight="bold">Typical vision</text><text x="255" y="16" text-anchor="middle" font-weight="bold">Deuteranopia</text><g><circle cx="30" cy="40" r="10" fill="#2e7d32"/><text x="48" y="45">Open</text><circle cx="30" cy="70" r="10" fill="#c62828"/><text x="48" y="75">Closed</text><circle cx="30" cy="100" r="10" fill="#2e7d32"/><text x="48" y="105">Open</text><circle cx="30" cy="130" r="10" fill="#c62828"/><text x="48" y="135">Closed</text></g><g><circle cx="200" cy="40" r="10" fill="#756b38"/><text x="218" y="45">Open</text><circle cx="200" cy="70" r="10" fill="#817420"/><text x="218" y="75">Closed</text><circle cx="200" cy="100" r="10" fill="#756b38"/><text x="218" y="105">Open</text><circle cx="200" cy="130" r="10" fill="#817420"/><text x="218" y="135">Closed</text></g><path class="d-soft" d="M170 26 V146" stroke-width="1" stroke-dasharray="3 4"/><text class="s" x="170" y="172" text-anchor="middle">Same status dots, simulated</text><text class="s" x="170" y="188" text-anchor="middle">(Machado and others, 2009)</text></svg>', alt:"Left, typical vision: four status dots, green for open and red for closed, each with its word. Right, the same dots simulated for deuteranopia: all four are similar olive-brown, so only the words show which is which.", cap:"With the words, everyone can read this list. Without them, a person with deuteranopia could not tell open from closed."},
      "Common problem pairs for red–green CVD: red and green; green and brown; orange and yellow-green; pink and gray; blue and purple. Problems are worst when the two colors also have **similar value**. Two colors that differ a lot in lightness can usually be told apart even when their hues look alike.",
      "Notice that red and green are a problem pair, and on a painter’s wheel they are opposites. The Color Studio’s wheel is the light wheel from lesson 3, where red is opposite **cyan**, so its **Complementary** harmony never gives you red and green. To test a red–green pair there, add the two colors yourself with **＋ Add my own colors**.",
      {tip:"A quick rule: if two colors still look clearly different in grayscale, most people with CVD can tell them apart too."}
    ]},
    {h:"Simulate your palettes", body:[
      {h:"Your turn 1"},
      {lab:"design", tool:"color", task:"d1u4-l8-s1", textLabel:"Your brief", t:"Your turn 1: simulate your palettes",
       prompt:"Check two saved palettes and one photo of a real chart, map or sign in the Color-vision simulator. Note which colors become hard to tell apart for each type, then change one palette so that every pair stays distinct.",
       text:"**Simulate your palettes.**\n\n**Step 1.** Load one of the palettes you saved in earlier lessons: tap it under **Saved palettes**. A loaded palette is **your own palette**: the wheel and the harmonies won’t replace it until you tap **↺ Use the wheel again**.\n\nAlso test a red–green pair. The Studio’s wheel puts red opposite cyan, not green, so add them yourself: tap **＋ Add my own colors**, then add **#C62828** (red) and **#2E7D32** (green).\n\n**Step 2.** Under **Color-vision simulator**, tap each type: **Protanopia**, **Deuteranopia**, **Tritanopia** and **Achromatopsia**. Compare the **Typical** strip with the **Simulated** strip.\n\n**Step 3.** For each type, write which colors look almost the same.\n\n**Step 4.** Under **Palette from a photo**, choose a photo of a real chart, map, schedule or sign. Then try the simulator again. The lab shows your photo simulated too. The photo stays on your device.\n\n**Step 5.** Go back to your loaded palette and fix it. Tap one of two colors that look the same. Under **Change color**, move that color’s own **Brightness** slider, or type a new code, until the two colors are clearly lighter and darker than each other. Run all four simulations again, because one fix can create a new close pair. When no two colors look the same in any simulation, tap **♥ Save this palette**.",
       rubric:["I tested a palette in all four simulations","I wrote which colors became hard to tell apart","I tested a photo of a real chart, map or sign","I changed a palette until every pair stayed distinct, and saved it"]},
      "An example is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Palette: my triadic sports day palette from lesson 3: blue #4894E0, pink #E04894, lime #94E048, pale blue #CBE5FF and dark green #4A7024.\nProtanopia: the blue and the pink both turned grayish blue and looked close.\nDeuteranopia: the pink turned almost gray, and the lime and the dark green both turned yellow-brown, but one is light and one is dark.\nTritanopia: the blue turned teal and the lime turned mint, but every pair still looked different.\nAchromatopsia: the blue and the pink became almost the same mid gray.\n\nRed–green pair (#C62828 and #2E7D32): in protanopia and deuteranopia both became olive brown, and in achromatopsia almost the same gray.\n\nPhoto: a metro map from a station. Two lines, red and green, looked the same in deuteranopia, but each line had a letter in a circle, so the map still worked.", label:"Example result for Your turn 1"},
      "Many people are surprised how many pairs collapse."
    ]},
    {h:"Fixing a palette that collapses", body:[
      {ex:"I tapped the pink and moved its own Brightness down to 60. It became a deep raspberry, #993165, much darker than the blue. But in achromatopsia the raspberry was now close to the dark green, so I tapped the dark green and moved its Brightness down to 25 (#2A4014). Now the five grays are clearly different, and every pair stays distinct in every simulation.", label:"Example fix for Your turn 1"},
      "The fix is usually a **value change**, not a hue change. Making one color clearly lighter or darker is often enough. Check every pair again after each change."
    ]},
    {h:"Never use color alone", body:[
      "WCAG 2.2 has a rule for this, success criterion 1.4.1 “Use of Color” (level A): color must not be the **only** way to show information, to ask for an action or to tell elements apart. The W3C’s example: a form marks required fields in red **and** with an icon, so people who can’t see the red still find them.",
      {fig:'<svg viewBox="0 0 340 170"><text x="85" y="16" text-anchor="middle" font-weight="bold">Color only</text><text x="255" y="16" text-anchor="middle" font-weight="bold">Color + shape + word</text><rect x="20" y="30" width="130" height="30" rx="4" fill="#2e7d32"/><rect x="20" y="70" width="130" height="30" rx="4" fill="#c62828"/><rect x="20" y="110" width="130" height="30" rx="4" fill="#2e7d32"/><text x="85" y="50" text-anchor="middle" style="fill:#ffffff">Plot 1</text><text x="85" y="90" text-anchor="middle" style="fill:#ffffff">Plot 2</text><text x="85" y="130" text-anchor="middle" style="fill:#ffffff">Plot 3</text><rect x="190" y="30" width="130" height="30" rx="4" fill="#2e7d32"/><rect x="190" y="70" width="130" height="30" rx="4" fill="#ffffff" stroke="#c62828" stroke-width="3" stroke-dasharray="6 4"/><rect x="190" y="110" width="130" height="30" rx="4" fill="#2e7d32"/><text x="255" y="50" text-anchor="middle" style="fill:#ffffff">✓ 1 free</text><text x="255" y="90" text-anchor="middle" font-weight="bold" style="fill:#c62828">✗ 2 taken</text><text x="255" y="130" text-anchor="middle" style="fill:#ffffff">✓ 3 free</text><text class="s" x="170" y="164" text-anchor="middle">Right: fill, border, mark and word too.</text></svg>', alt:"Left: three garden plots in solid green, red and green, labeled only Plot 1, 2 and 3. Right: the free plots are solid green with a check mark and the word free; the taken plot is white with a dashed red border, a cross and the word taken.", cap:"The right version works for everyone: in grayscale, on a bad printer, and with any type of CVD."},
      "Ways to back up color:",
      {list:[
        "**Words:** “Open”, “Closed”, “Required”.",
        "**Icons and marks:** ✓ and ✗, arrows, warning triangles.",
        "**Shape, fill and pattern:** solid versus outlined, dashed versus solid lines, stripes on a chart.",
        "**Position and order:** in a vertical traffic signal, the top light means stop, whatever its color looks like.",
        "**Value contrast:** choose colors that differ in lightness as well as hue.",
        "**Underlined links** in text, as well as colored ones."
      ]},
      "For charts, some palettes are designed to stay distinct for common CVD types. A well-known example is the **Okabe–Ito** palette, which the Data Literacy track uses; see [[colourblind-safe|color-blind safe]] and {{colour-in-charts}}."
    ]},
    {h:"Redesign a plot map", body:[
      {h:"Your turn 2"},
      "A community garden shows free and taken plots on a printed map at the gate: 12 squares in a grid, green for free and red for taken, with nothing else. Several members say they can’t read it.",
      {ol:[
        "On paper, or in ibisPaint X, draw the map: 12 squares in 3 rows of 4. Choose 5 to be taken.",
        "Redesign it so that a person with red–green CVD, and a person looking at a black-and-white copy, can see which plots are free.",
        "Use **at least two** ways to back up color from the list above.",
        "Add a small **key** (a legend) that explains the marks.",
        "If you drew it in ibisPaint X, turn the image to grayscale (a filter, or lower the saturation in your phone’s photo editor) and check it."
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Free plots: solid light green squares, each with the plot number and a ✓.\nTaken plots: white squares with a thick dark outline, diagonal stripes, the plot number and the word “taken”.\nKey at the bottom: “✓ green = free · striped = taken”.\n\nIn grayscale: the free plots are a light solid gray with ✓; the taken plots are white with dark stripes. Easy to tell apart.", label:"Model answer to Your turn 2"},
      "The color still helps people who see it, and the stripes, marks and words help everyone. Notice that this redesign also helps people who don’t have CVD but read the map in poor light, or from a cheap black-and-white printout."
    ]},
    {h:"Simulators: useful, not perfect", body:[
      "Simulators like the one in the Color Studio use published models. The lab uses one by Gustavo Machado, Manuel Oliveira and Leandro Fernandes (2009). They are good for finding problems early. But remember:",
      {list:[
        "A simulation shows the strongest form of each type. Most people with CVD have a milder form, and every person is a little different.",
        "A simulation can’t tell you what is **comfortable** to read, or how people actually find their way through your design.",
        "Passing a simulation doesn’t make a design accessible by itself. Check contrast too (lesson 7), and back up color with words and shapes."
      ]},
      "The best test is to ask people with CVD to try your design. Many are happy to give feedback, and they will often notice things a simulator can’t.",
      {key:"Design so color helps, but never carries meaning alone."}
    ]},
    {h:"A recycling sign for everyone", body:[
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u4-l8-s2", start:"poster-blank", textLabel:"Your brief", t:"Your turn 3: a recycling sign for everyone",
       prompt:"Design an A4 sign for three recycling bins that works for people with any type of color vision, and in a black-and-white copy. Use color, plus words, symbols and position. Check it in the Color-vision simulator.",
       text:"**A recycling sign for everyone.**\n\nAn office kitchen has three bins in a row, left to right: **Paper**, **Food waste**, **Everything else**. Make an A4 sign to hang above them.\n\n**Must include:** a title, “Which bin?”; three columns, one per bin, in the same order as the bins; for each: a color, a name, a symbol and one short line of examples.\n\n**Examples:** Paper: “newspapers, boxes, envelopes” · Food waste: “fruit, tea bags, leftovers” · Everything else: “wrappers, cups, broken things”\n\n**Symbols:** choose from **＋ Symbol**. Some that might fit: Book, Apple, Leaf, Cup, Cross.\n\n**Check the colors:** in the Color Studio, tap **＋ Add my own colors** and add your three panel colors by their codes. Then tap each of the other colors and tap **Remove**, so only your three are left. Test them in every simulation.\n\n**Check the whole sign (optional):** export the sign as a PNG, then choose it under **Palette from a photo**. The simulator then shows your whole sign simulated.\n\n**Check the text:** make sure each name and example passes the contrast check under **Color**.",
       rubric:["Each bin has a name, a symbol and examples, not only a color","The columns are in the same order as the bins","The three colors differ in value, so they stay distinct in grayscale","All text passes the contrast check","I tested the colors in the Color-vision simulator"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Background: white. Title “Which bin?” in near-black.\n\nLeft column, Paper: a tall light blue panel (#CFE3F5) with a Book symbol and “PAPER” in dark navy (#12355B, 9.47 : 1 on the panel).\nMiddle column, Food waste: a mid green panel (#5FA35F) with an Apple symbol and “FOOD WASTE” in near-black #111111 (6.20 : 1).\nRight column, Everything else: a dark gray panel (#3D3D3D) with a Cross symbol and “EVERYTHING ELSE” in white (10.86 : 1).\n\nLight, middle and dark panels: easy to tell apart in grayscale and in every simulation.", label:"Model answer to Your turn 3"},
      "This model uses value as the main difference between the panels: light, middle and dark. Hue adds a little extra help for people who see it. The names, symbols and order carry the meaning for everyone."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Red for bad, green for good, with nothing else","Add words, icons, shapes or patterns"],["Choosing colors that differ only in hue","Make them differ in value too"],["Treating a simulation as proof of accessibility","Also check contrast and ask real people"],["Thinking CVD is too rare to matter","Some of every audience has it; good fixes help everyone"],["Links shown only by color","Underline links in text"]]}
    ]},
    {h:"Key words", body:[
      {terms:["color-vision-deficiency","protanopia","deuteranopia","tritanopia","anomalous-trichromacy","achromatopsia","colourblind-safe"]}
    ]}
   ],
   try:[
    {id:"d1u4-l8-x1", after:0, type:"mcq", q:"How common is red–green CVD in people of Northern European ancestry, according to MedlinePlus?", options:[
      {t:"About 1 in 12 men and 1 in 200 women", ok:true, why:"These are the figures given by the US National Library of Medicine."},
      {t:"About 1 in 12 people, men and women equally", why:"It is far more common in men, because it is inherited on the X chromosome."},
      {t:"About 1 in 10,000 people", why:"That is the rate for the rare blue–yellow type."},
      {t:"About half of all men in every country of the world", why:"It is much rarer, and rates differ between populations."}
    ]},
    {id:"d1u4-l8-x2", after:0, type:"mcq", q:"Why is red–green color vision deficiency much more common in men than in women?", options:[
      {t:"It is inherited on the X chromosome", ok:true, why:"Women have two X chromosomes, so both copies would need the change."},
      {t:"Men look at screens more often", why:"Screen time doesn’t cause inherited CVD."},
      {t:"Women have four types of cone cells", why:"That doesn’t explain the difference; the cause is X-linked inheritance."},
      {t:"It is caused by working in bright light", why:"Inherited CVD is present from birth."}
    ]},
    {id:"d1u4-l8-x3", after:1, type:"match", q:"Match each type to what is different.", pairs:[
      ["Protanopia","Red-sensitive cones missing","A red–green type in which reds also look darker."],
      ["Deuteranopia","Green-sensitive cones missing","It belongs to the deutan family, the most common kind of CVD."],
      ["Tritanopia","Blue-sensitive cones missing","It is rare. People with it confuse blue with green, and yellow with pink."],
      ["Achromatopsia","No color vision at all","It is very rare. Only lightness is left."]
    ]},
    {id:"d1u4-l8-x4", after:2, type:"mcq", q:"Which pair is most likely to be confused by someone with red–green CVD?", fig:'<svg viewBox="0 0 340 100"><rect x="10" y="8" width="45" height="56" fill="#c62828"/><rect x="57" y="8" width="45" height="56" fill="#2e7d32"/><rect x="120" y="8" width="45" height="56" fill="#0d2a66"/><rect x="167" y="8" width="45" height="56" fill="#ffe08a"/><rect x="230" y="8" width="45" height="56" fill="#1a1a1a"/><rect x="277" y="8" width="45" height="56" fill="#ffffff" stroke="#999999" stroke-width="1"/><text x="56" y="88" text-anchor="middle" font-weight="bold">A</text><text x="166" y="88" text-anchor="middle" font-weight="bold">B</text><text x="276" y="88" text-anchor="middle" font-weight="bold">C</text></svg>', alt:"Three pairs of swatches. A: a red and a green of similar lightness. B: dark navy and pale yellow. C: near-black and white.", options:[
      {t:"A", ok:true, why:"Red and green of similar value are the classic problem pair."},
      {t:"B", why:"Navy and pale yellow differ greatly in value, so they stay distinct."},
      {t:"C", why:"Black and white differ only in value, which CVD doesn’t affect."}
    ]},
    {id:"d1u4-l8-x5", after:6, type:"sort", q:"Does each design rely on color alone, or does it back color up?", buckets:["Color alone","Backed up"], items:[
      {t:"Required form fields shown only with red labels", b:0, why:"Nothing but color marks them."},
      {t:"Required fields with red labels and the word “(required)”", b:1, why:"The word carries the meaning without color."},
      {t:"Links in text shown in blue and underlined", b:1, why:"The underline marks them too."},
      {t:"A map where only line colors tell the bus routes apart", b:0, why:"Color is the only clue."},
      {t:"A chart with a solid line and a dashed line, each labeled", b:1, why:"Line style and labels carry the meaning."},
      {t:"A battery icon that only turns red when low", b:0, why:"Unless the fill level or a number also changes, color is the only clue."}
    ]},
    {id:"d1u4-l8-x6", after:6, type:"mcq", q:"Which line chart can be read without color?", fig:'<svg viewBox="0 0 340 130"><rect x="4" y="4" width="160" height="100" fill="#ffffff" stroke="#bbbbbb" stroke-width="1"/><path d="M14 86 L54 64 L94 70 L154 30" fill="none" stroke="#c62828" stroke-width="3"/><path d="M14 74 L54 80 L94 52 L154 58" fill="none" stroke="#2e7d32" stroke-width="3"/><rect x="176" y="4" width="160" height="100" fill="#ffffff" stroke="#bbbbbb" stroke-width="1"/><path d="M186 86 L226 64 L266 70 L326 30" fill="none" stroke="#c62828" stroke-width="3"/><path d="M186 74 L226 80 L266 52 L326 58" fill="none" stroke="#2e7d32" stroke-width="3" stroke-dasharray="7 5"/><circle cx="326" cy="30" r="4" fill="#c62828"/><text x="320" y="24" text-anchor="end" style="fill:#222222;font-size:12px">Rent</text><text x="320" y="72" text-anchor="end" style="fill:#222222;font-size:12px">Food</text><text x="84" y="122" text-anchor="middle" font-weight="bold">A</text><text x="256" y="122" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"Chart A: a red line and a green line with no labels. Chart B: the same lines, but one is solid and one is dashed, and each has its name, Rent or Food, written next to it.", options:[
      {t:"A", why:"Only color separates the two lines."},
      {t:"B", ok:true, why:"Line style and direct labels carry the meaning without color."},
      {t:"Both", why:"In A, nothing but color tells the lines apart."}
    ]},
    {id:"d1u4-l8-x7", after:9, type:"mcq", q:"Hyun-woo’s palette passes every simulation in the Color Studio. What else should he still do?", options:[
      {t:"Check text contrast and ask people with CVD", ok:true, why:"Simulations are approximate and don’t check readability or real use."},
      {t:"Nothing: passing simulations proves the design is accessible", why:"Simulations show the strongest form only, and don’t check contrast or real use."},
      {t:"Remove all color from the design to be completely safe", why:"Color helps many people; the goal is not to rely on it alone."},
      {t:"Use only red and green, because they passed", why:"Red and green are the riskiest pair; passing once is no reason to choose them."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Color-only hunt", how:["Find one thing that uses color alone to give information: a chart at work or school, a calendar, a game, a map, an app.","Write how you would back it up: a word, an icon, a pattern or a position."]},
     {t:"Fix one of your own", how:["Open a chart, a slide or a spreadsheet you made with colored categories.","Add labels, patterns or value differences so it works in grayscale."]},
     {t:"Reflect", how:["How did this lesson change the way you see red and green signals around you?"]}
   ], proof:"Notes from simulating a palette and a real photo, a redesigned plot map, and a saved recycling sign."},
   sources:[
     {t:"MedlinePlus Genetics: Color vision deficiency (US National Library of Medicine)", url:"https://medlineplus.gov/genetics/condition/color-vision-deficiency/"},
     {t:"National Eye Institute: Color blindness (about 1 in 12 men)", url:"https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/color-blindness"},
     {t:"Birch (2012), Worldwide prevalence of red-green color deficiency (Journal of the Optical Society of America A; PubMed record)", url:"https://pubmed.ncbi.nlm.nih.gov/22472762/"},
     {t:"Britannica: Human eye, Colour vision", url:"https://www.britannica.com/science/human-eye/Colour-vision"},
     {t:"W3C: Understanding WCAG 2.2, Success Criterion 1.4.1 Use of Color", url:"https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html"}
   ]
  },
  /* ===================== LESSON 9 · Building a palette ===================== */
  {id:"d1u4-l9", title:"Building a palette", minutes:70,
   hook:{q:"A designer has five lovely colors that look great together as swatches. What is the most likely problem when she uses them in a real design?", options:["None: if the swatches look good, the design will too","She hasn’t decided which color does which job, so text may be unreadable and nothing leads","Five colors is always too many"], answer:1,
     reveal:"**She hasn’t given the colors jobs.** A palette is more than a row of nice colors. Each color needs a role: background, text, main color, accent. Without roles, people put light text on light backgrounds and give every color equal space, so nothing stands out. This lesson shows a practical method: start from a harmony or a photo, give each color a role, plan the amounts, and test."},
   goals:[
     "Give each color in a palette a role: background, text, main color, accent",
     "Build a palette from a harmony or from a photo, and adjust it for value contrast",
     "Use proportion, such as the 60–30–10 rule of thumb, to let one color lead",
     "Test a palette for contrast, grayscale, color vision deficiency and real use"
   ],
   learn:[
    {h:"A palette is a set of jobs", body:[
      {lead:"In a design, every color should have a job. A palette lists the colors and their jobs."},
      "A **[[colour-palette|color palette]]** is the small set of colors a design or a brand uses. In the Data Literacy track, you met palettes for charts. For posters, screens and brands, a palette usually gives each color a **role**:",
      {fig:'<svg viewBox="0 0 340 186"><rect x="6" y="6" width="328" height="34" fill="#fbf6ee" stroke="#999999" stroke-width="1"/><text x="16" y="28" style="fill:#2a2522">Background · #FBF6EE</text><rect x="6" y="46" width="328" height="34" fill="#2a2522"/><text x="16" y="68" style="fill:#fbf6ee">Text · #2A2522</text><rect x="6" y="86" width="328" height="34" fill="#1f5f6b"/><text x="16" y="108" style="fill:#ffffff">Main color · #1F5F6B</text><rect x="6" y="126" width="328" height="34" fill="#e8b04a"/><text x="16" y="148" style="fill:#2a2522">Accent · #E8B04A</text><rect x="6" y="166" width="160" height="16" fill="#d9d2c7"/><text class="s" x="178" y="179">Neutral for lines · #D9D2C7</text></svg>', alt:"Five horizontal bands. Background: a warm off-white, #FBF6EE. Text: a very dark brown, #2A2522. Main color: a deep teal, #1F5F6B. Accent: a golden yellow, #E8B04A. A short band of light warm gray labeled neutral for lines, #D9D2C7.", cap:"A small palette with roles. The codes make it easy for anyone to use the same colors."},
      "Each band in the figure has a different job."
    ]},
    {h:"The usual roles", body:[
      {list:[
        "**Background:** usually a light or very dark **[[neutral-color|neutral]]**, a color with little saturation, such as off-white, warm gray or charcoal. It covers the most area.",
        "**Text:** a color with strong contrast against the background, usually very dark or very light.",
        "**Main color:** the color people will remember. It is used for big shapes, headings or a top bar.",
        "**[[accent-color|Accent]]:** a small amount of a strong color that pulls the eye to what matters: a button, a date, a price.",
        "**Extras:** a neutral for lines and borders, and sometimes colors for states such as error and success."
      ]},
      "Giving colors **[[color-roles|roles]]** prevents most palette mistakes. It also tells other people how to use your colors, as in the spec sheet you made in lesson 6."
    ]},
    {h:"Plan the values first", body:[
      "Before you think about hues, plan the **values**. A working palette needs at least one very light and one very dark color, so text can be read. The main color and the accent are usually in the middle, clearly separate in lightness from the background.",
      "Here is a quick check for any palette. Every pair that will hold text must pass the contrast rules from lesson 7:",
      {table:[["Pair (text on background)","Ratio","Use"],["Text on background","14.1 : 1","Body text"],["White on main color","7.2 : 1","Text on the top bar and buttons"],["Text on accent","7.7 : 1","Text on accent badges"],["Accent on background","1.8 : 1","Shapes only, never text"]]},
      "The last row matters. Many accents are light and bright, so they fail as text on a light background. That is fine, as long as the palette says so: the accent is for shapes, highlights and backgrounds of small labels."
    ]},
    {h:"Start from a harmony or a photo", body:[
      "You can start a palette in two ways:",
      {list:[
        "**From a harmony.** Choose a harmony and a main hue in the Color Studio (lesson 3). Then add neutrals and adjust values. This works well when you know the feeling you want.",
        "**From a photo.** A photo of a place, a product or a material already has colors that belong together. The Color Studio’s **Palette from a photo** finds its main colors. It groups similar pixels together and gives the average color of each group, a method called k-means clustering."
      ]},
      "Colors from photos are often **muted and close in value**, because real scenes have shadows and soft light. So photo palettes usually need adjusting: darken one color for text, lighten one for backgrounds, and raise the saturation of one for an accent.",
      {tip:"Choose photos you took yourself, or photos you have the right to use. A palette taken from a famous artwork or a brand may look like a copy (see Unit 1 on credit and reuse)."}
    ]},
    {h:"A palette from your photo", body:[
      {h:"Your turn 1"},
      {lab:"design", tool:"color", task:"d1u4-l9-s1", textLabel:"Your brief", t:"Your turn 1: a palette from your photo",
       prompt:"Make a palette from a photo you took. Give each color a role, adjust the colors so text pairs pass contrast, test them in the simulator, and save the palette.",
       text:"**A palette from your photo.**\n\n**Step 1.** Choose a photo you took of a place, a meal, a plant, a market, a street or a material. It doesn’t need people. Under **Palette from a photo**, tap **📷 Choose a photo**, then pick **5 colors** or **6 colors**. The photo stays on your device.\n\n**Step 2.** Tap **Use these colors**. Under **Your palette**, read each color’s code.\n\n**Step 3.** In your notes, give each color a role: background, text, main, accent, or “not used”.\n\n**Step 4.** In the **Contrast checker**, test text on background, and any other text pair. If a pair fails, use the lab’s closest passing color. Then put it into your palette: tap that color under **Your palette** and type the new code under **Change color**.\n\n**Step 5.** Check the palette in the **Color-vision simulator**.\n\n**Step 6.** Tap **♥ Save this palette**. In your notes, write the final codes and roles.",
       rubric:["I made a palette from a photo I took","Each color has a role, or is marked as not used","My text-on-background pair passes 4.5 : 1","I checked the palette in the simulator","I saved the palette and wrote the final codes and roles"]},
      "Changing a color in the Contrast checker doesn’t change your palette. That is why Step 4 asks you to type the new code into the palette too. You can also lighten or darken one color with its own **Brightness** slider under **Change color**. An example is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Photo: a bowl of noodle soup on a wooden table.\n\nFrom the photo: #E9DCC4 (broth), #B9874F (wood), #6B4428 (dark wood), #D9603A (chili oil), #5D7C3A (green onion).\n\nRoles:\n· Background: #E9DCC4. I tapped it and typed a lighter cream, #F7F0E4\n· Text: #6B4428 passed on the background (7.47 : 1), but I wanted stronger contrast for small text, so I typed a darker brown, #3A2414: 12.85 : 1\n· Main: #B9874F for shapes only (2.79 : 1 on the background)\n· Accent: #D9603A for one button with dark text\n· #5D7C3A not used\n\nSimulator: in deuteranopia, the green and the wood brown looked alike. I didn’t use the green, so that was fine.", label:"Example result for Your turn 1"},
      "Most photo palettes need changes like these. The photo gives you a mood that feels real; the roles and the contrast checks make the palette usable."
    ]},
    {h:"Proportion: let one color lead", body:[
      "In lesson 3 you saw that equal amounts of every color feel flat. A common rule of thumb from interior design is **[[sixty-thirty-ten|60–30–10]]**: about 60% of the area in a dominant color (often the background), about 30% in a secondary color, and about 10% in an accent.",
      {fig:'<svg viewBox="0 0 340 178"><rect x="6" y="6" width="198" height="30" fill="#fbf6ee" stroke="#999999" stroke-width="1"/><rect x="204" y="6" width="99" height="30" fill="#1f5f6b"/><rect x="303" y="6" width="31" height="30" fill="#e8b04a"/><text class="s" x="105" y="54" text-anchor="middle">about 60%</text><text class="s" x="253" y="54" text-anchor="middle">30%</text><text class="s" x="318" y="54" text-anchor="middle">10%</text><rect x="90" y="66" width="160" height="106" fill="#fbf6ee" stroke="#999999" stroke-width="1"/><rect x="90" y="66" width="160" height="30" fill="#1f5f6b"/><rect x="102" y="76" width="70" height="8" fill="#ffffff"/><rect x="102" y="108" width="136" height="6" fill="#2a2522"/><rect x="102" y="120" width="120" height="6" fill="#2a2522"/><rect x="102" y="132" width="128" height="6" fill="#2a2522"/><rect x="102" y="148" width="54" height="16" rx="8" fill="#e8b04a"/></svg>', alt:"Top: a bar split into a wide off-white part labeled about 60 percent, a teal part labeled 30 percent and a small gold part labeled 10 percent. Below: a small page layout with an off-white background, a teal top bar, dark text lines and one small gold button.", cap:"A rough 60–30–10 split. Text colors are extra, and the numbers are a guide, not a measurement."},
      "This rule is a habit designers share, not a research finding. Many good designs use 70–25–5, or 90% neutral with one bold color. Use it as a starting point when you don’t know where to begin, and adjust by eye.",
      {key:"One color leads, one supports, and a small accent points to what matters."}
    ]},
    {h:"Test your palette", body:[
      "Before you use a palette for real, run five checks:",
      {ol:[
        "**Contrast:** every pair that holds text passes 4.5 : 1 (or 3 : 1 for large text).",
        "**Grayscale:** turn the design gray. Do the important parts still stand out?",
        "**Color vision:** no two colors that carry different meanings collapse in the simulator, and meaning is backed up with words or shapes.",
        "**Setting:** look at it where people will see it: on a phone, in print, under store lights.",
        "**Audience:** show it to a few people from the audience. Does it feel right to them?"
      ]},
      "You can also add **tints and shades** of the main color for extra variety (lesson 2) without adding new hues. A pale tint of the main color makes a good background for a box or a card."
    ]},
    {h:"A palette from real things", body:[
      {h:"Your turn 2"},
      "Build a palette with your hands, from objects around you.",
      {ol:[
        "Collect **five to seven small things** whose colors you like together: fabric, paper, food packaging, leaves, stones, paint chips from a hardware store.",
        "Lay them on a plain white or gray surface. Move them around and remove any that don’t fit.",
        "Arrange them by **area**: give the most space to the one you want as the dominant color, less to a secondary one, and the least to an accent. Use the 60–30–10 rule as a rough guide.",
        "Photograph the arrangement from above.",
        "Write each object’s role: background, text, main, accent. Which one is the darkest? Could it work for text?"
      ]},
      "An example is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Objects: a cream linen napkin (big, dominant), a navy notebook (secondary), a gray stone, a mustard yellow pencil (accent), a terracotta tile.\n\nRoles: napkin = background; notebook = main color and text (it is the darkest); pencil = accent; stone = neutral for lines; tile = removed, because it fought with the mustard.\n\nThe arrangement looked calm, with the pencil drawing the eye.", label:"Example result for Your turn 2"},
      "Building with real objects trains your eye for proportion. You can see right away how a small amount of a strong color changes the whole group. If you want codes, choose this photo in the Color Studio’s **Palette from a photo**."
    ]},
    {h:"Brand a business card", body:[
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u4-l9-s2", start:"card-business", textLabel:"Your brief", t:"Your turn 3: brand a business card",
       prompt:"Recolor Rosa’s business card for her bicycle repair shop with a palette you build: a background, a text color, a main color and an accent. Every text pair passes contrast, one color leads, and the accent is small.",
       text:"**Brand a business card.**\n\nRosa Delgado runs Spoke & Chain, a small bicycle repair and restoration shop. She wants her cards to feel friendly, skilled and a little bit bold.\n\n**Step 1.** In the Color Studio, build a palette for her with four roles: background, text, main color, accent. Start from a harmony, or from a photo of bicycles, tools or a workshop that you took yourself. A harmony rarely gives a good off-white or a near-black, so make the palette your own:\n· tap a color and type a new code under **Change color**, for example an off-white for the background\n· tap **＋ Add my own colors** for any color that is missing\n· tap a color you don’t need and tap **Remove**\nTap **♥ Save this palette**, and leave it on screen: the Poster Desk shows it under **My palette**.\n\n**Step 2.** In the Poster Desk, recolor the card: the background, the name, the tagline under the name (“Bicycle repair and restoration”) and the contact details.\n\n**Step 3.** Add **one** shape or symbol in the main color, and **one small** touch of the accent. There is a **Bicycle** and a **Wrench** under **＋ Symbol**. The name block is as wide as the card, so a symbol beside it shows a red “Blocks overlap” outline. Make the name block narrower first (drag its side handle), or put the symbol in an empty corner.\n\n**Step 4.** Check every text block’s contrast under **Color**.\n\n**Step 5.** In your notes, list your four colors with their codes and roles.",
       rubric:["The card uses a planned palette with four roles","Every text block passes the contrast check","One color clearly leads, and the accent is small","The colors suit a friendly, skilled repair shop","I listed my colors with codes and roles"]},
      "Make sure Grid is on, so any shape you add lines up with the text. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Palette: I started from a split complementary harmony with a deep blue as the main hue. I typed new codes for the background and the text, and removed one color I didn’t need.\nBackground: off-white #F6F3EC.\nText: charcoal #23262B, 13.70 : 1.\nMain: deep blue #1E4E8C, 7.51 : 1. It is used for the name and a Bicycle symbol in the top-right corner.\nAccent: orange #F08A24. It is used only for a thin line shape between the tagline and the contact details.\n\nThe card feels clean and skilled. The small orange line gives it energy without shouting.", label:"Model answer to Your turn 3"},
      "Notice that the accent carries no text. It is a small shape, so its low contrast on the off-white doesn’t matter. The name in the main color makes the brand easy to remember."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["A row of nice colors with no roles","Give each color a job"],["Using the accent for body text","Keep light accents for shapes and highlights"],["Equal amounts of every color","Let one lead; keep the accent small"],["Using a photo palette without changes","Adjust values so text pairs pass contrast"],["Treating 60–30–10 as a law","Use it as a starting point and judge by eye"]]}
    ]},
    {h:"Key words", body:[
      {terms:["colour-palette","color-roles","neutral-color","accent-color","sixty-thirty-ten"]}
    ]}
   ],
   try:[
    {id:"d1u4-l9-x1", after:1, type:"match", q:"Match each color to its most likely role in a palette.", pairs:[
      ["Very pale warm gray, covering most of the page","Background","Light neutrals usually cover the most area."],
      ["Near-black blue","Text","Very dark colors give strong contrast for text."],
      ["Small bright coral, only on the “Buy” button","Accent","A small strong color points to what matters."],
      ["Deep green, used for the top bar and headings","Main color","The main color is the one people remember, used for big shapes and headings."]
    ]},
    {id:"d1u4-l9-x2", after:2, type:"mcq", q:"An accent yellow has a 1.8 : 1 ratio on the off-white background. How should the palette use it?", fig:'<svg viewBox="0 0 340 100"><rect x="4" y="4" width="332" height="92" fill="#fbf6ee" stroke="#999999" stroke-width="1"/><text x="18" y="40" font-weight="bold" style="fill:#e8b04a">New this week</text><rect x="18" y="56" width="130" height="28" rx="14" fill="#e8b04a"/><text x="83" y="75" text-anchor="middle" font-weight="bold" style="fill:#2a2522">New this week</text></svg>', alt:"On an off-white background: the words New this week in yellow, hard to read; below, a yellow badge with the same words in dark brown, easy to read.", options:[
      {t:"For shapes and highlights, not text", ok:true, why:"It fails as text, but shapes don’t need 4.5 : 1."},
      {t:"For body text, because yellow stands out", why:"1.8 : 1 is far below 4.5 : 1."},
      {t:"For headings only, because headings are large", why:"Large text still needs 3 : 1."},
      {t:"Not at all, because every color in a palette must pass as text", why:"Accents can be used for shapes and highlights."}
    ]},
    {id:"d1u4-l9-x3", after:3, type:"mcq", q:"Why do palettes taken from photos often need adjusting?", options:[
      {t:"Photo colors are often muted and close in value, so text pairs may fail", ok:true, why:"Real light and shadow give soft, similar colors."},
      {t:"Photos never contain real colors", why:"They do, though cameras guess the light."},
      {t:"Photo palettes always have exactly the right number of colors for every design", why:"The number is a choice; values usually still need work."},
      {t:"Palette tools always change the colors to random ones", why:"The tool groups real pixels from the photo."}
    ]},
    {id:"d1u4-l9-x4", after:6, type:"mcq", q:"Which layout follows a rough 60–30–10 split?", fig:'<svg viewBox="0 0 340 130"><rect x="10" y="6" width="96" height="100" fill="#e8b04a"/><rect x="10" y="6" width="32" height="100" fill="#1f5f6b"/><rect x="74" y="6" width="32" height="100" fill="#fbf6ee" stroke="#999999" stroke-width="1"/><rect x="122" y="6" width="96" height="100" fill="#fbf6ee" stroke="#999999" stroke-width="1"/><rect x="122" y="6" width="96" height="28" fill="#1f5f6b"/><rect x="134" y="84" width="34" height="12" rx="6" fill="#e8b04a"/><rect x="234" y="6" width="96" height="100" fill="#1f5f6b"/><rect x="234" y="40" width="96" height="34" fill="#e8b04a"/><rect x="234" y="74" width="96" height="32" fill="#fbf6ee" stroke="#999999" stroke-width="1"/><text x="58" y="124" text-anchor="middle" font-weight="bold">A</text><text x="170" y="124" text-anchor="middle" font-weight="bold">B</text><text x="282" y="124" text-anchor="middle" font-weight="bold">C</text></svg>', alt:"A: three vertical stripes, teal, gold and off-white, each about a third. B: mostly off-white, a teal top band, and a small gold button. C: about equal bands of teal, gold and off-white.", options:[
      {t:"A", why:"The three colors take about equal areas."},
      {t:"B", ok:true, why:"It is mostly off-white, with a teal band and a small gold accent."},
      {t:"C", why:"The three colors take about equal areas, so none leads."}
    ]},
    {id:"d1u4-l9-x5", after:6, type:"mcq", q:"What is the 60–30–10 rule?", options:[
      {t:"A rule of thumb from interior design", ok:true, why:"It is a habit designers share, not a law. Use it as a starting point and adjust by eye."},
      {t:"A WCAG rule for color amounts", why:"WCAG has no rule about color amounts."},
      {t:"A scientific law of color harmony proven by many studies", why:"It is a habit designers share, not a research finding."},
      {t:"The minimum contrast ratio for large text", why:"Large text needs 3 : 1; 60–30–10 is about area."}
    ]},
    {id:"d1u4-l9-x6", after:7, type:"order", q:"Put these palette steps in a sensible order.", items:[
      {t:"Start from a harmony or a photo", why:"You need candidate colors first."},
      {t:"Give each color a role", why:"Roles decide how each color will be used."},
      {t:"Adjust values so every text pair passes contrast", why:"Fix readability once roles are clear."},
      {t:"Test in grayscale and the simulator, then with real people", why:"Testing comes last, and may send you back."}
    ]},
    {id:"d1u4-l9-x7", after:7, type:"sort", q:"Is each one part of testing a palette, or not?", buckets:["A real test","Not a real test"], items:[
      {t:"Checking every text pair in a contrast checker", b:0, why:"Contrast is the first check."},
      {t:"Looking at the design in grayscale", b:0, why:"It shows whether value carries the hierarchy."},
      {t:"Asking a few people from the audience", b:0, why:"Real people catch surprises."},
      {t:"Checking that the colors are popular this year", b:1, why:"Trends say nothing about whether the palette works."},
      {t:"Making sure every color in the palette is used in equal amounts", b:1, why:"Equal amounts usually make a design weaker, not stronger."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Palette for something real", how:["Choose something you will make soon: a birthday invitation, a club logo, a slide deck, a store sign.","Build a four-role palette for it and test the text pairs."]},
     {t:"Find the roles", how:["Look at an app or a website you use every day.","Which color is the background, the text, the main color and the accent? How much area does each take?"]},
     {t:"Reflect", how:["Which is harder for you: choosing colors you like, or giving them roles and testing them?"]}
   ], proof:"A saved palette from your own photo with roles, a photo of your object palette, and a saved business card with your palette notes."},
   sources:[
     {t:"W3C: Understanding WCAG 2.2, Success Criterion 1.4.3 Contrast (Minimum)", url:"https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum"},
     {t:"Graphic Design and Print Production Fundamentals, 4.2 Colour Science (BCcampus, CC BY 4.0)", url:"https://opentextbc.ca/graphicdesign/chapter/colour-science/"}
   ]
  },
  /* ===================== LESSON 10 · Practice: recolor a post three ways ===================== */
  {id:"d1u4-l10", title:"Practice: recolor a post three ways", minutes:80,
   hook:{q:"You have recolored a design in three quite different ways. What is the best way to choose one?", options:["Pick the one you like most","Test all three against the brief: contrast, grayscale, color vision and a few real viewers","Pick the most colorful one, because people notice it"], answer:1,
     reveal:"**Test them against the brief.** Your own taste matters, but it is only one view. A few quick checks show which version is readable for everyone and which one fits the audience. Then your choice has reasons you can explain. In this lesson you use everything from the unit: you recolor the Repair Café post three ways and test the three versions. In lesson 11 you make your final version and compare it with the one you made at the start."},
   goals:[
     "Recolor one design in three different directions, using harmonies, palettes and roles",
     "Test each version for contrast, grayscale and color vision deficiency",
     "Test the versions with a few real viewers",
     "Choose one version and explain the choice with evidence"
   ],
   learn:[
    {h:"Your color toolbox", body:[
      {lead:"This lesson is practice. You will use the whole unit on one small design."},
      {list:[
        "**1 Context:** do the colors look right next to each other, in real light?",
        "**2 Hue, value, saturation:** which dimension needs to change?",
        "**3 Harmonies:** which hues belong together?",
        "**4 Evidence:** what mood might people read, and how sure am I?",
        "**5 Audience:** what do these colors mean to these people?",
        "**6 Codes:** how do I record and share the colors?",
        "**7 Contrast:** can everyone read every line?",
        "**8 Color vision:** does any meaning depend on color alone?",
        "**9 Roles and proportion:** what job does each color do, and how much area?"
      ]},
      "You will work in three steps: recolor the post three ways, test the versions on your own, and test them with people. In lesson 11, you make a final version and compare it with your starting design from lesson 1."
    ]},
    {h:"Step 1: three directions", body:[
      "The Repair Café post has a picture, a title, a short line and a date. Recolor it three times, each in a clearly different direction. For example:",
      {list:[
        "**A: calm and tidy.** An analogous or monochrome palette with a neutral background and one small accent.",
        "**B: bold and confident.** A dark background with light text, and a complementary accent for the date.",
        "**C: led by your audience or a photo.** A palette from a photo of tools, a workshop or a repair you took yourself, or from what people told you in lesson 5."
      ]},
      {warn:"A social post is shown small on a phone. At 1080 pixels wide, the date line in 34-pixel type appears only about 11 pixels tall on many phones. Even though it counts as large text in the file, aim for 4.5 : 1 for every line."},
      {h:"Your turn 1"},
      {lab:"design", tool:"poster", task:"d1u4-l10-s1", start:"social-square", textLabel:"Your brief", t:"Your turn 1: one post, three palettes",
       prompt:"Recolor the Repair Café post three times, in three clearly different directions. Change only colors. Every line should reach 4.5 : 1. Save each version with a short name.",
       text:"**One post, three palettes.**\n\nThe lab opens the Repair Café post. Make three versions. Change only the colors: background, text and picture.\n\n**Version A: calm and tidy.** Analogous or monochrome, neutral background, one small accent.\n\n**Version B: bold and confident.** Dark background, light text, a complementary accent.\n\n**Version C: your audience or a photo.** A palette from your own photo, or from what people told you.\n\n**For each version:**\n· build the palette in the Color Studio first: start from a harmony or a photo, tap a color to change it, add neutrals with **＋ Add my own colors**, and **Remove** what you don’t need\n· tap **♥ Save this palette** and leave it on screen: the Poster Desk shows the palette that is on screen in the Color Studio under **My palette**\n· give each color a role: background, text, main, accent\n· recolor the picture with **Pattern colors**: **My palette**, **Grays only** or **Custom**\n· check every text line under **Color**, and aim for 4.5 : 1\n· tap **☆ Save** after each version, and type its name, **A**, **B** or **C**, in the name box. You will open your chosen one again in lesson 11\n\nWrite the codes and roles for each version in your notes.",
       rubric:["I saved three clearly different versions","Every text line in every version reaches 4.5 : 1","Each version has one leading color and a small accent","I wrote the codes and roles for each version","Only colors changed; words and layout stayed the same"]},
      "Models for the three versions are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"A, calm: background mint gray #F1F6F4. Title and line #1D3B3A (11.06 : 1). Date #1F6F5C (5.52 : 1). Picture: Custom, from #1F6F5C to #F1F6F4.\n\nB, bold: background dark teal #1D3B3A. Title #FBF7F0 (11.31 : 1). Line #E8DCC8 (8.91 : 1). Date in gold #F2B84B (6.75 : 1). Picture: My palette, oranges and teals.\n\nC, from a photo of my bicycle tools: background warm cream #FFF7EC. Title deep blue-gray #1B3A4B (11.27 : 1). Line #4A5A63 (6.74 : 1). Date rust #B8461B (5.03 : 1). Picture: My palette from the photo.", label:"Models for Your turn 1"},
      "Three quite different posts from one layout. Each version still has a leader and an accent, and every line passes. Your versions will look different; check yours against the rubric."
    ]},
    {h:"Step 2: test on your own", body:[
      "Now test like a designer. Start with three checks you can do alone. For each version, write the results in a small table:",
      {ol:[
        "**Contrast:** the lowest ratio of any text line. Tap each text block in the Poster Desk and read the line under **Color**.",
        "**Grayscale:** tap **⤓ Export PNG**, then make a black-and-white copy in your phone’s photo editor (lower the saturation all the way). Is the title still the first thing you see? Is the date easy to find?",
        "**Color vision:** in the Color Studio, tap **＋ Add my own colors** and add the version’s background, text and date colors by their codes. Tap each of the other colors and tap **Remove**. Then try **Deuteranopia** and **Protanopia**. Do the date and the background stay clearly different?"
      ]},
      {tip:"To see the whole post simulated, choose your exported PNG under **Palette from a photo**. The simulator then shows the post as well as its colors."},
      {h:"Your turn 2"},
      "Run the three checks on your three versions and fill in your table. An example is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"A calm: lowest ratio 5.52 : 1 (the date). Grayscale: clear but quiet; the date is a mid gray. Simulator: every color stays distinct.\n\nB bold: lowest ratio 6.75 : 1. Grayscale: very clear. Simulator: fine.\n\nC photo: lowest ratio 5.03 : 1. Grayscale: clear. Simulator: the rust date and the cream stay distinct.", label:"Example test results"},
      "All three versions pass these checks. That happens often when you plan roles and values from the start. The checks can’t tell you which version people will find first, or which one feels welcoming. For that, you need people."
    ]},
    {h:"Step 3: test with people, then choose", body:[
      "Two more checks need other people. Use the same short questions for every version, so the answers can be compared. Don’t collect names.",
      {ol:[
        "**Five-second test:** show each version to two or three people for five seconds. Ask: “What is it, and when is it?”",
        "**Mood:** ask the same people which version feels most welcoming for a free repair event, and why."
      ]},
      {h:"Your turn 3"},
      "Run both checks and add the results to your table. Then choose one version and write two or three sentences explaining why, using your results. If nobody is around now, do this part later in the week and come back.",
      "An example is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Five-second test (3 people): A: 2 of 3 found the date. B: 3 of 3. C: 3 of 3.\nMost welcoming: A 1 vote, B 0 votes, C 2 votes.", label:"Example results with people"},
      {ex:"I chose C. All three versions pass contrast, but B felt “like a hardware store ad” to two people, and A was a little too quiet: one person missed the date. C was clear in every test and felt the most welcoming. I will keep C’s palette for the final post.", label:"Example choice and reason"},
      "Your table will be different. What matters is that the choice rests on results as well as taste. If two versions tie, choose the one that fits the brief best: here, “friendly and welcoming”."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Choosing the final version by taste alone","Test, then choose with reasons"],["Testing only on your own screen","Check grayscale, the simulator and other people’s phones"],["Making three versions that differ only slightly","Make three clearly different directions"],["Changing the words or layout during a color study","Change only colors, so you learn what color does"]]}
    ]},
    {h:"Key words", body:[
      {terms:["color-harmony","color-roles","accent-color","contrast-ratio","color-vision-deficiency","color-association"]}
    ]}
   ],
   try:[
    {id:"d1u4-l10-x1", after:1, type:"mcq", q:"A 1080-pixel social post has a date line at 34 px. Why aim for 4.5 : 1, not just the 3 : 1 for large text?", options:[
      {t:"Because phones show the post much smaller", ok:true, why:"On many phones the post appears at about a third of its size, and small text needs more contrast."},
      {t:"Because 34 px is not large text under any rule", why:"In the file it counts as large; the problem is how small it appears on a phone."},
      {t:"Because social media apps change all colors", why:"Apps don’t recolor posts; the problem is size."},
      {t:"Because 3 : 1 is only for printed posters", why:"The 3 : 1 rule is for large text on screens too."}
    ]},
    {id:"d1u4-l10-x2", after:1, type:"mcq", q:"Which set of three versions is the best color study?", options:[
      {t:"Calm, bold, and one from a photo", ok:true, why:"Three clearly different directions teach you most."},
      {t:"Three blues that are only slightly different", why:"The versions are too similar to compare."},
      {t:"Three versions with different words and layouts as well as different colors", why:"Then you can’t tell what the color changed."},
      {t:"Three random harmonies without roles or checks", why:"Random palettes without roles often fail contrast."}
    ]},
    {id:"d1u4-l10-x9", after:4, type:"mcq", q:"This is one version’s palette, first as most people see it, then simulated for deuteranopia. Which two colors become hard to tell apart?", fig:'<svg viewBox="0 0 340 136"><text class="s" x="10" y="16">Typical</text><rect x="10" y="22" width="76" height="36" fill="#fff7ec" stroke="#999999" stroke-width="1"/><rect x="92" y="22" width="76" height="36" fill="#1d3b3a"/><rect x="174" y="22" width="76" height="36" fill="#c62828"/><rect x="256" y="22" width="76" height="36" fill="#2e7d32"/><text class="s" x="10" y="80">Deuteranopia</text><rect x="10" y="86" width="76" height="36" fill="#fcf9ec" stroke="#999999" stroke-width="1"/><rect x="92" y="86" width="76" height="36" fill="#33343a"/><rect x="174" y="86" width="76" height="36" fill="#817420"/><rect x="256" y="86" width="76" height="36" fill="#756b38"/></svg>', alt:"Two rows of four swatches. Top row, typical: cream, dark teal, red, green. Bottom row, deuteranopia: cream, dark gray, olive brown, and another olive brown that looks almost the same.", cap:"Cream, dark teal, red and green, simulated.", options:[
      {t:"The red and the green", ok:true, why:"Both become olive brown, and their values are close too."},
      {t:"The cream and the dark teal", why:"They differ hugely in value, so they stay distinct."},
      {t:"The dark teal and the green", why:"The teal becomes a dark gray, much darker than the green’s olive."},
      {t:"None of them", why:"The red and the green nearly match in the simulation."}
    ]},
    {id:"d1u4-l10-x10", after:4, type:"mcq", q:"Two versions of the post, turned to grayscale. In which one is the title still the first thing you see?", fig:'<svg viewBox="0 0 340 130"><rect x="10" y="6" width="150" height="100" fill="#efefef" stroke="#999999" stroke-width="1"/><rect x="22" y="22" width="110" height="14" fill="#b4b4b4"/><rect x="22" y="44" width="126" height="6" fill="#7a7a7a"/><rect x="22" y="80" width="120" height="10" fill="#3a3a3a"/><rect x="180" y="6" width="150" height="100" fill="#f4f4f4" stroke="#999999" stroke-width="1"/><rect x="192" y="22" width="110" height="14" fill="#2e2e2e"/><rect x="192" y="44" width="126" height="6" fill="#6a6a6a"/><rect x="192" y="80" width="120" height="10" fill="#5a5a5a"/><text x="85" y="124" text-anchor="middle" font-weight="bold">A</text><text x="255" y="124" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"Two gray thumbnails. In A, the title bar is a pale gray and the date bar at the bottom is the darkest thing. In B, the title bar is the darkest thing, and the line and date are mid grays.", options:[
      {t:"A", why:"In A the pale title is weaker than the dark date, so the eye goes to the date first."},
      {t:"B", ok:true, why:"The title is the darkest and largest, so it still leads without color."},
      {t:"Both equally", why:"In A the title is much paler than the date."}
    ]},
    {id:"d1u4-l10-x3", after:6, type:"order", q:"Put the testing and choosing steps in order.", items:[
      {t:"Check every text line’s contrast", why:"Readability first: a version that fails can be fixed or dropped early."},
      {t:"Look at each version in grayscale and in the simulator", why:"Then check value and color vision."},
      {t:"Show the versions to a few people for five seconds", why:"Real viewers come after the technical checks."},
      {t:"Choose one and write your reasons", why:"The choice comes last, based on the results."}
    ]},
    {id:"d1u4-l10-x4", after:6, type:"mcq", q:"Version A passes every check but one tester missed the date. Version C passes every check and all testers found the date. Which choice is best supported?", options:[
      {t:"C, because more testers found the date", ok:true, why:"The test shows a real difference in finding the key fact."},
      {t:"A, because it was made first", why:"The order of making doesn’t matter."},
      {t:"Neither, because one tester proves nothing", why:"Small tests can’t prove much, but they give useful evidence for a choice."},
      {t:"A, because calm colors are always better for events", why:"No color mood is always better; it depends on the brief."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Test something real with people", how:["Choose two versions of something you made: a slide, a notice, a post for a club or a friend.","Show each to two people for five seconds. Ask what it is and the key fact: when, where or how much.","Write what they found and which version they preferred."]},
     {t:"Reflection checklist", how:["I checked contrast, grayscale and color vision before asking people.","I asked the same short questions every time.","I chose with results and the brief, not taste alone.","I didn’t collect names or other personal details."]},
     {t:"Reflect", how:["Which test surprised you most, and why?"]}
   ], proof:"Three saved, named versions of the Repair Café post, your test table, and your choice with reasons."},
   sources:[
     {t:"W3C: Understanding WCAG 2.2, Success Criterion 1.4.3 Contrast (Minimum)", url:"https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum"},
     {t:"W3C: Understanding WCAG 2.2, Success Criterion 1.4.1 Use of Color", url:"https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html"}
   ]
  },
  /* ===================== LESSON 11 · Practice: the Repair Café post again ===================== */
  {id:"d1u4-l11", title:"Practice: the Repair Café post again", minutes:60,
   hook:{q:"In lesson 10 you chose one of three versions after testing them. Now you make the final post. What is the best way to start?", options:["Start again from the original post and choose new colors from memory","Open your chosen version and improve it, changing only colors","Start from a blank page, so nothing old gets in the way"], answer:1,
     reveal:"**Open your chosen version.** Your tests gave you reasons to choose it, so build on it. In the lab, **Start from a saved version…** opens any version you saved, so you don’t need to retype the codes. In this lesson you make your final post, compare it with the one you made at the very start of the unit, and practice giving feedback on someone else’s colors."},
   goals:[
     "Make a final version of a design, building on tested choices",
     "Compare your final design with your starting design and name what changed",
     "Give clear, kind feedback on another person’s colors: describe, analyze, judge",
     "Name the color habits you will keep using"
   ],
   learn:[
    {h:"Back to the start", body:[
      {lead:"At the start of this unit, you recolored the Repair Café post with what you already knew. Now you do it again, with everything you learned."},
      "You have a chosen version from lesson 10 and the results that support it. In this lesson you work in three steps: make the final post, compare it with your starting post, and give feedback on another learner’s recolor.",
      {key:"Change only the colors. Then any difference between the start and the end comes from color."}
    ]},
    {h:"Your final post", body:[
      "Return to the task from the very start of this unit. Use your chosen version and anything else you learned. The lab keeps your starting version, so you can compare them.",
      {h:"Your turn 1"},
      {lab:"design", tool:"poster", task:"d1u4-l1-s0-after", start:"social-square", textLabel:"Your brief", t:"Final task: recolor the Repair Café post",
       prompt:"Recolor the square Repair Café post again, using what you learned in this unit. Start from the version you chose in lesson 10. Change only the colors. Make it feel welcoming and make every line easy to read. Then save, and compare it with your starting version.",
       text:"**Final task: recolor the Repair Café post.**\n\nThis is the same task as in lesson 1. Keep the words, sizes and positions. Change only the **colors**: the background, the text, and the picture.\n\n**Start from your chosen version.** At the top of the task, under **Start from a saved version…**, choose the version you picked in lesson 10 (for example the one you named **C**). It opens here, so you don’t need to retype the codes. If you didn’t save one, start from the post that opens and type your codes under **Custom color**.\n\n**Aim:** the post should feel friendly and welcoming, and every line should be easy to read on a phone.\n\n**Ideas from this unit:** give each color a role. Let one color lead and keep the accent small. Every line at 4.5 : 1 or more. Check the colors in the Color-vision simulator. Look at the post in grayscale.\n\nTap **☆ Save** when you are happy with it.",
       rubric:["Every line of text is easy to read","The colors feel friendly and welcoming","One color leads and the others support it","The date and time are easy to find","I saved my design in the lab"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Started from my saved version C.\n\nBackground: warm cream #FFF7EC.\nTitle “Repair Café”: deep blue-gray #1B3A4B, 11.27 : 1.\nLine “Bring something broken…”: #4A5A63, 6.74 : 1.\nDate line: rust #B8461B, 5.03 : 1. Same size and weight as before.\nPicture: My palette from my tools photo: blue-grays, cream, a little rust and a soft gold.\n\nGrayscale: the title is darkest and biggest, the date is still clear. Deuteranopia: the rust date stays distinct from the cream.", label:"Model answer to Your turn 1"},
      "Compare this with the starting post: there, the date was orange on cream at 2.79 : 1, which fails even for large text. Many people’s starting designs have a problem like this, because the orange looks bright on a laptop. Your final version may look completely different from this model. Check it against the rubric."
    ]},
    {h:"Compare before and after", body:[
      {h:"Your turn 2"},
      "In the final task, tap **Compare with…** and choose your starting version. **Compare two versions** opens with a wipe slider: drag it across and look at each part of the post. Then use Unit 1’s [[design-critique|critique]] method for each version: describe, analyze, judge.",
      {ol:[
        "**Describe:** what are the background, text and accent colors? What is the lowest contrast ratio?",
        "**Analyze:** what do people see first? Which roles do the colors play? Does any meaning depend on color alone?",
        "**Judge:** which version does the job better, for people scrolling past on a phone? Why?"
      ]},
      "Then answer two more questions: **which idea from this unit made the biggest difference?** And **which one do you still find hard?** An example is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Start: cream background, dark teal title, orange date. It looked fine on my laptop, but the date was 2.79 : 1, and in grayscale it almost disappeared. The picture’s colors had nothing to do with the text.\nFinal: one palette from a real photo, with roles. Every line passes, the title leads, and the rust date is the accent.\nBiggest difference: giving every color a job and checking contrast.\nStill hard: choosing a mood without trusting my own taste too much. Asking people helped.", label:"Example comparison"},
      "Notice that the example names numbers and tests, not only feelings. “Better” means better at the job: people can read it and find the date."
    ]},
    {h:"Feedback on someone else’s colors", body:[
      {h:"Your turn 3"},
      "Dara, a learner in another group, recolored the same post and asks for feedback.",
      {fig:'<svg viewBox="0 0 340 212"><rect x="70" y="6" width="200" height="200" fill="#c62828"/><text x="86" y="52" font-weight="bold" style="fill:#ffffff;font-size:24px">Repair</text><text x="86" y="80" font-weight="bold" style="fill:#ffffff;font-size:24px">Café</text><path d="M206 30 H236 L250 72 H192 Z" fill="#7b1fa2"/><rect x="217" y="72" width="8" height="40" fill="#fdd835"/><rect x="199" y="112" width="44" height="8" fill="#fdd835"/><text x="86" y="146" style="fill:#f4a6a6;font-size:13px">Bring something broken.</text><text x="86" y="163" style="fill:#f4a6a6;font-size:13px">We fix it together.</text><text x="86" y="190" font-weight="bold" style="fill:#43a047;font-size:13px">Sun, June 7 · 1–4 p.m.</text></svg>', alt:"A square post on a strong red background. Top left: Repair Café in large white letters. Top right: a lamp with a purple shade and a yellow stand. Below: two lines in pale pink, Bring something broken. We fix it together. At the bottom: the date in bold green, which is hard to see on the red.", cap:"Dara’s recolor. Background #C62828, title #FFFFFF, line #F4A6A6, date #43A047."},
      {ol:[
        "Type Dara’s color pairs into the Color Studio’s **Contrast checker** and write the ratios.",
        "Add the background and the date color to a palette with **＋ Add my own colors**, and try **Deuteranopia**.",
        "Write a short critique: describe, analyze, judge.",
        "Suggest three changes, most important first, each with a reason. Say what already works, too. Talk about the design, not the person."
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Describe: red background #C62828. White title, 5.62 : 1. Pink line #F4A6A6, 2.91 : 1. Green date #43A047, 1.70 : 1. A lamp in purple and yellow.\n\nAnalyze: the title leads, which is right. But the date, the most important fact, is the weakest thing on the post. Green on red fails even for large text, and in deuteranopia the red and the green both turn olive brown. The pink line fails too. Red, green, purple and yellow all compete, and the lamp’s colors don’t come from the text colors, so no color has a clear job.\n\nJudge: people scrolling past won’t find when the event is, so the post doesn’t do its job yet.", label:"Model answer to Your turn 3"},
      "The critique starts with facts and ends with a verdict. Next come the fixes."
    ]},
    {h:"Three changes for Dara", body:[
      {ex:"1. Put the date in white (5.62 : 1). The change in value also helps people with CVD.\n2. Use the lab’s suggested pale pink #FBE1E1 for the line (4.54 : 1), or white.\n3. Recolor the lamp with Pattern colors, My palette, using the post’s own colors, and keep yellow as the one small accent.\n\nWhat works: the bold red is cheerful, and the white title is easy to read.", label:"Model changes for Your turn 3"},
      "Notice the order of the changes: readability first, then roles and harmony. Useful feedback names the problem, the evidence and a fix, and it says what already works."
    ]},
    {h:"Where color goes next", body:[
      "Color comes back in many later units. Unit 10 builds a brand identity with a color system and a brand guide. Unit 11 prepares color for print: CMYK, spot colors and deep blacks. Unit 12 designs app screens, where color marks buttons and messages. Unit 13 covers motion, slides and social media.",
      "Keep the habits you built here: give colors jobs, check contrast with a tool, never let color carry meaning alone, and ask real people."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Starting the final version from scratch and retyping codes from memory","Open your chosen version with Start from a saved version…"],["Fixing a weak color by making the text bigger or bolder","Change only the color, so the study stays fair"],["Judging before and after only by which looks nicer","Describe and analyze first, then judge against the job"],["Feedback like “I don’t like red”","Name the problem, the evidence and a fix"]]}
    ]},
    {h:"Key words", body:[
      {terms:["design-critique","contrast-ratio","color-roles","accent-color"]}
    ]}
   ],
   try:[
    {id:"d1u4-l11-x1", after:1, type:"mcq", q:"In your final post, you want the date to stand out more. Which change keeps it a fair color study?", options:[
      {t:"Use a darker date color", ok:true, why:"Only the color changes, so you still learn what color does."},
      {t:"Make the date bigger", why:"Size is a layout change; the brief keeps words, sizes and positions."},
      {t:"Make the date bold", why:"Weight changes the type, not the color."},
      {t:"Move the date to the top of the post", why:"That changes the layout."}
    ]},
    {id:"d1u4-l10-x5", after:2, type:"mcq", q:"Why did the date in the original Repair Café post fail?", fig:'<svg viewBox="0 0 340 120"><rect x="10" y="6" width="320" height="100" fill="#fbf7f0" stroke="#999999" stroke-width="1"/><text x="26" y="44" font-weight="bold" style="fill:#1d3b3a">Repair Café</text><text x="26" y="80" font-weight="bold" style="fill:#e07a4d">Sunday, June 7 · 1 to 4 p.m.</text></svg>', alt:"On a cream background, Repair Café in dark teal, and the date in orange.", options:[
      {t:"Its contrast is only 2.79 : 1", ok:true, why:"The orange is too close in value to the cream."},
      {t:"Orange is a bad color for dates", why:"Orange can work as a background or in a darker version; the problem is value contrast."},
      {t:"The date is too long", why:"Length isn’t the problem."},
      {t:"Cream backgrounds never work", why:"Cream works well with dark text."}
    ]},
    {id:"d1u4-l10-x8", after:2, type:"mcq", q:"These are the starting and final Repair Café posts turned to grayscale. In which one is the date easier to find?", fig:'<svg viewBox="0 0 340 130"><rect x="10" y="6" width="150" height="100" fill="#f7f7f7" stroke="#999999" stroke-width="1"/><rect x="22" y="22" width="110" height="14" fill="#363636"/><rect x="22" y="44" width="126" height="6" fill="#363636"/><rect x="22" y="80" width="120" height="10" fill="#969696"/><rect x="180" y="6" width="150" height="100" fill="#f8f8f8" stroke="#999999" stroke-width="1"/><rect x="192" y="22" width="110" height="14" fill="#373737"/><rect x="192" y="44" width="126" height="6" fill="#5c5c5c"/><rect x="192" y="80" width="120" height="10" fill="#6b6b6b"/><text x="85" y="124" text-anchor="middle" font-weight="bold">A</text><text x="255" y="124" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"Two gray thumbnails. In A, the date bar is pale gray on near-white. In B, the date bar is a darker gray.", options:[
      {t:"A", why:"The orange date became a pale gray: about 2.8 : 1."},
      {t:"B", ok:true, why:"The rust date stays a clear mid-dark gray: about 5 : 1."},
      {t:"No difference", why:"In A the date almost disappears."}
    ]},
    {id:"d1u4-l10-x6", after:4, type:"sort", q:"In the critique of your before and after, is each sentence describing, analyzing or judging?", buckets:["Describe","Analyze","Judge"], items:[
      {t:"“The date is rust orange on cream, 5.03 : 1.”", b:0, why:"It reports what is there, without opinion."},
      {t:"“The title is the darkest and largest, so people see it first.”", b:1, why:"It explains how the design works."},
      {t:"“The final version does the job better for people scrolling on a phone.”", b:2, why:"It gives a verdict against the job."},
      {t:"“Every color has a role, and the accent marks the date.”", b:1, why:"It explains how the parts work together."}
    ]},
    {id:"d1u4-l11-x2", after:7, type:"mcq", q:"Dara’s post again. Which change should come first?", fig:'<svg viewBox="0 0 340 212"><rect x="70" y="6" width="200" height="200" fill="#c62828"/><text x="86" y="52" font-weight="bold" style="fill:#ffffff;font-size:24px">Repair</text><text x="86" y="80" font-weight="bold" style="fill:#ffffff;font-size:24px">Café</text><path d="M206 30 H236 L250 72 H192 Z" fill="#7b1fa2"/><rect x="217" y="72" width="8" height="40" fill="#fdd835"/><rect x="199" y="112" width="44" height="8" fill="#fdd835"/><text x="86" y="146" style="fill:#f4a6a6;font-size:13px">Bring something broken.</text><text x="86" y="163" style="fill:#f4a6a6;font-size:13px">We fix it together.</text><text x="86" y="190" font-weight="bold" style="fill:#43a047;font-size:13px">Sun, June 7 · 1–4 p.m.</text></svg>', alt:"A square post on a strong red background. Top left: Repair Café in large white letters. Top right: a lamp with a purple shade and a yellow stand. Below: two lines in pale pink, Bring something broken. We fix it together. At the bottom: the date in bold green, which is hard to see on the red.", cap:"Dara’s recolor.", options:[
      {t:"Fix the date’s contrast", ok:true, why:"The date is the key fact, and at 1.70 : 1 it can’t be read. Readability comes first."},
      {t:"Recolor the lamp in the palette’s colors", why:"That helps harmony, but the date still can’t be read."},
      {t:"Swap the red background for blue", why:"Red can work; the problem is the date on it."},
      {t:"Make the title pink to match the line", why:"The pink is 2.91 : 1 on the red, so the title would fail too."}
    ]},
    {id:"d1u4-l10-x7", after:8, type:"mcq", q:"Which habit from this unit protects people with color vision deficiency most directly?", options:[
      {t:"Never letting color alone carry a meaning", ok:true, why:"Words, icons, shapes and value carry the meaning for everyone."},
      {t:"Using the 60–30–10 rule", why:"That helps proportion, not access."},
      {t:"Choosing a complementary harmony", why:"A harmony says nothing about access. On a painter’s wheel, complementary red and green are a classic problem pair."},
      {t:"Picking colors from a famous painting", why:"That doesn’t make information accessible."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Recolor something real", how:["Choose a real piece: a notice at work or school, a menu, a slide, a post for a club or a friend.","Recolor it with a palette with roles. Check every text line and look at it in grayscale.","Ask the person it is for which version they prefer."]},
     {t:"Reflection checklist", how:["Every text line reaches 4.5 : 1.","One color leads, and the accent is small.","Nothing depends on color alone.","The colors suit the audience: I asked at least one person.","I recorded the colors as HEX codes."]},
     {t:"Reflect", how:["What will you check first next time you choose colors?"]}
   ], proof:"Your final post saved in the lab, a written comparison with your starting design, and your feedback on Dara’s post."},
   read:[{book:"gdppf", where:"Chapter 4, Section 4.2 “Colour Science”", note:"Optional. A review of the science behind this unit."}],
   sources:[
     {t:"W3C: Understanding WCAG 2.2, Success Criterion 1.4.3 Contrast (Minimum)", url:"https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum"},
     {t:"W3C: Understanding WCAG 2.2, Success Criterion 1.4.1 Use of Color", url:"https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html"}
   ]
  }
  ],
  cpBank:[
   {id:"d1u4-cp01", lesson:"d1u4-l1", level:2, q:"A designer picks a mid-gray for text on a dark slide and on a white slide. On the dark slide the gray looks lighter. Why?", options:[
     {t:"Simultaneous contrast", ok:true, why:"The brain judges each color against its neighbors."},
     {t:"The projector changes the gray’s code on dark slides", why:"The code is the same; the surround changes how it looks."},
     {t:"Color constancy removes the gray", why:"Color constancy is about the light in a scene, not the surround."},
     {t:"Grays are not real colors, so they change at random", why:"Grays are colors with no saturation; the change has a clear cause."}
   ]},
   {id:"d1u4-cp02", lesson:"d1u4-l2", level:2, q:"Light green text on a white background is hard to read. Which change is most likely to fix it?", options:[
     {t:"Make the green much darker", ok:true, why:"Readability depends mostly on value contrast."},
     {t:"Change it to light blue", why:"A different hue with the same light value is just as hard to read."},
     {t:"Make the green more saturated but keep it light", why:"Saturation doesn’t fix a missing value difference."},
     {t:"Add a light green shadow behind the letters to make them stand out more", why:"A light shadow on white adds little contrast."}
   ]},
   {id:"d1u4-cp03", lesson:"d1u4-l3", level:2, q:"A poster uses a red and a green of the same value, in equal areas. What is the best first fix?", options:[
     {t:"Let one lead and change one value", ok:true, why:"Proportion and value are where harmonies usually go wrong."},
     {t:"Swap the red for an orange of the same value", why:"Same value still gives weak contrast."},
     {t:"Add a third equally bright color", why:"That adds more competition."},
     {t:"Nothing: complements always look good", why:"Same-value complements vibrate and blur."}
   ]},
   {id:"d1u4-cp04", lesson:"d1u4-l4", level:3, q:"A pitch says: “Our blue logo makes customers trust us 30% more.” No source is given. What is the best response?", options:[
     {t:"Ask for the study, and test with customers", ok:true, why:"Claims about behavior need evidence; associations can be tested."},
     {t:"Accept it, because blue is the color of trust", why:"That is a common association, not proof of a 30% effect."},
     {t:"Reject blue completely", why:"Blue may still be a good choice; the problem is the claim."},
     {t:"Change the logo to red, which is known to work better", why:"There is no evidence for that either."}
   ]},
   {id:"d1u4-cp05", lesson:"d1u4-l5", level:3, q:"An app shows price changes only as red or green numbers. It will be used in several countries. What is the best design?", options:[
     {t:"Add arrows and signs, and follow local colors", ok:true, why:"Conventions differ; signs work everywhere."},
     {t:"Use green for rising prices everywhere, because that is the rule", why:"In mainland China, red usually marks rising prices."},
     {t:"Remove color entirely", why:"Color helps when it follows the local convention."},
     {t:"Let each user guess", why:"Guessing causes costly mistakes."}
   ]},
   {id:"d1u4-cp06", lesson:"d1u4-l6", level:2, q:"What is #808080?", options:[
     {t:"A middle gray: red, green and blue are all 128", ok:true, why:"80 in HEX is 8 × 16 + 0 = 128, and equal values make gray."},
     {t:"Pure red", why:"Pure red is #FF0000."},
     {t:"Black", why:"Black is #000000."},
     {t:"A bright green at 80% strength", why:"All three pairs are equal, so it is a gray."}
   ]},
   {id:"d1u4-cp07", lesson:"d1u4-l7", level:2, q:"Body text at 16 px has a contrast ratio of 3.8 : 1. Does it meet WCAG 2.2 level AA?", options:[
     {t:"No, normal text needs 4.5 : 1", ok:true, why:"3.8 is below 4.5."},
     {t:"Yes, because 3 : 1 is enough for all text", why:"3 : 1 is only for large text."},
     {t:"Yes, if the font is bold", why:"Bold counts as large only from 18.66 px."},
     {t:"Only if the text is in a logo", why:"Logos are exempt, but this is body text."}
   ]},
   {id:"d1u4-cp08", lesson:"d1u4-l7", level:3, q:"Which button label passes AA for normal text?", fig:'<svg viewBox="0 0 340 100"><rect x="10" y="10" width="150" height="54" rx="27" fill="#2e7d32"/><text x="85" y="42" text-anchor="middle" font-weight="bold" style="fill:#ffffff">Send</text><rect x="180" y="10" width="150" height="54" rx="27" fill="#8bc34a"/><text x="255" y="42" text-anchor="middle" font-weight="bold" style="fill:#ffffff">Send</text><text x="85" y="88" text-anchor="middle" font-weight="bold">A</text><text x="255" y="88" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"A: white text on a dark green button. B: white text on a light lime green button.", options:[
     {t:"A", ok:true, why:"White on dark green is about 5.1 : 1."},
     {t:"B", why:"White on light lime green is about 2.1 : 1, which fails."},
     {t:"Both", why:"B fails: the lime is too light for white text."},
     {t:"Neither", why:"A passes at about 5.1 : 1."}
   ]},
   {id:"d1u4-cp09", lesson:"d1u4-l8", level:2, q:"A chart uses red and green lines with a color key and no other labels. What is the best fix?", options:[
     {t:"Label each line directly and make one dashed", ok:true, why:"Labels and line styles carry the meaning without color."},
     {t:"Make the red brighter", why:"The lines are still told apart by color alone."},
     {t:"Add a third line in brown", why:"Brown adds another hard pair for red–green CVD."},
     {t:"Move the key to the top", why:"The key still relies on color alone."}
   ]},
   {id:"d1u4-cp11", lesson:"d1u4-l9", level:2, q:"A palette has a light yellow accent that is 1.6 : 1 on the white background. Where should the palette say to use it?", options:[
     {t:"For shapes and highlights only, never as text on white", ok:true, why:"It fails as text but works as a small shape."},
     {t:"For body text", why:"1.6 : 1 is far too low."},
     {t:"For headings", why:"Even large text needs 3 : 1."},
     {t:"For the background of the whole page, with the same white text on it", why:"White on that yellow would also fail."}
   ]},
   {id:"d1u4-cp12", lesson:"d1u4-l10", level:3, q:"Three recolored versions of a poster all pass contrast. How should you choose one?", options:[
     {t:"Test further and choose by the brief", ok:true, why:"Evidence plus the brief gives a choice you can explain."},
     {t:"Choose the most colorful", why:"Colorful isn’t the same as right for the job."},
     {t:"Choose the one you made last", why:"Order doesn’t matter."},
     {t:"Choose at random, because they all pass", why:"Passing contrast is the minimum, not the whole job."}
   ]},
   {id:"d1u4-cp13", lesson:"d1u4-l11", level:3, q:"A classmate’s post has a green date on a red background. She says it is easy for her to read. What is the strongest feedback?", options:[
     {t:"Check the ratio and the simulator first", ok:true, why:"Red and green of similar value often fail contrast and collapse in red–green CVD, whatever one person sees."},
     {t:"It’s fine, because she can read it", why:"One person’s eyes and screen don’t show what others see."},
     {t:"Make the date bigger", why:"Size can’t fix a ratio far below 3 : 1, and it changes the layout."},
     {t:"Change the red to pink", why:"Without a check, pink and green may still be too close in value."}
   ]}
  ],
  codex:[
   {id:"how-we-see-color", title:"How we see color", aka:["color vision","trichromacy","opponent process","simultaneous contrast","color constancy"], tags:["color","perception"],
    summary:"Light, objects and the eye and brain together make color, and context changes what we see.",
    levels:{
     starter:[
      "Color needs three things: **light**, an **object** that sends some of that light back, and an **observer** whose eye and brain turn it into an experience. A red apple absorbs most wavelengths and sends back mostly long, red ones.",
      "At the back of the eye, **cone cells** work in good light. Most people have three types, most sensitive to short, medium and long waves. The brain compares their signals. That is why screens can make most colors from red, green and blue light.",
      {key:"The same color code can look different in different light and next to different colors."}
     ],
     builder:[
      "Visible light runs from about 400 to 700 nanometers. Isaac Newton split sunlight with a prism in the 1660s and showed that white light is a mix. Thomas Young proposed three receptors in 1802, and Hermann von Helmholtz developed the idea: this is **trichromacy**.",
      "The signals are then compared in **opponent channels**: red against green, blue against yellow, light against dark (Ewald Hering, 1870s). Stare at teal and then at white, and you see a pinkish **afterimage**.",
      "Two context effects matter for designers. **Simultaneous contrast**: a color looks different next to different colors. A gray looks lighter on black than on white. Michel-Eugène Chevreul described it in 1839, and Josef Albers taught it in *Interaction of Color* (1963). **Color constancy**: the brain partly removes the color of the light, so white paper looks white under a warm lamp. Cameras guess the light with white balance and sometimes get it wrong."
     ],
     pro:[
      "Practical consequences: choose colors at real size, next to their real neighbors; check printed work under the light where it will hang; check the white balance of photos before taking colors from them; and test on more than one screen.",
      "Cone sensitivities overlap a lot, so the brain works with differences between signals rather than three separate channels. That is also why changing one cone type, as in color vision deficiency, changes which colors look alike rather than removing a single color.",
      "Context effects are strong enough to undo a careful color choice. A brand color chosen on a white screen can look duller on a dark website or warmer under store lights. Professional workflows control this with standard viewing light for print, calibrated screens and proofs, but the simplest habit is to look at the real thing in the real setting."
     ]
    },
    related:["hue-value-saturation","color-models-rgb-cmyk","designing-for-cvd","value-and-texture"],
    read:[{book:"gdppf", where:"Chapter 4, Section 4.2 “Colour Science”"}],
    sources:[{t:"Graphic Design and Print Production Fundamentals, 4.2 Colour Science (BCcampus)", url:"https://opentextbc.ca/graphicdesign/chapter/colour-science/"},{t:"Britannica: Human eye, Colour vision", url:"https://www.britannica.com/science/human-eye/Colour-vision"}],
    checked:"2026-12"},
   {id:"hue-value-saturation", title:"Hue, value and saturation", aka:["HSL","tint tone shade","chroma","Munsell"], tags:["color","design basics"],
    summary:"The three dimensions of every color, and how to change one at a time.",
    levels:{
     starter:[
      "Every color has a **hue** (its family: red, blue, green), a **value** (how light or dark it is) and a **saturation** (how vivid or grayish it is).",
      "Mixing with white makes a **tint**, with gray a **tone**, and with black a **shade**. A palette of one hue in many tints and shades is called monochrome.",
      {key:"For readable text, change value first."}
     ],
     builder:[
      "Value does the most work: it decides readability, hierarchy and how a design survives a black-and-white copy. Each hue has a natural value at full strength: yellow is very light, blue and violet are dark. That is why yellow text on white fails and dark blue text works.",
      "Saturation pulls the eye. Large areas of strong saturation tire the eye and fight each other; a common pattern is muted large areas with one or two saturated accents.",
      "Albert Munsell’s system (1905) describes colors by hue, value and chroma, with value in equal-looking steps, and is still used, for example to record soil colors. Screen tools usually show **HSL**: hue as an angle (0–360°), saturation and lightness as percentages."
     ],
     pro:[
      "HSL lightness is a formula, not perception: pure yellow and pure blue both have L = 50%, but their relative luminance is about 0.93 and 0.07. Use a contrast checker or a grayscale view to judge value. Color spaces such as CIELAB and OKLCH try to make lightness match perception more closely.",
      "To make a darker or lighter version of a brand color for borders, hover states or backgrounds, keep the hue and move lightness; to calm a color, lower saturation and keep lightness. Check every new text pair against WCAG after each change.",
      "Even steps are hard to make by eye, because we don’t see lightness in a straight line. Build value scales and check them in grayscale."
     ]
    },
    related:["how-we-see-color","color-wheel-harmonies","value-and-texture","wcag-color-contrast"],
    read:[{book:"gdppf", where:"Chapter 4, Section 4.2 “Colour Science”"}],
    sources:[{t:"Graphic Design and Print Production Fundamentals, 4.2 Colour Science (BCcampus)", url:"https://opentextbc.ca/graphicdesign/chapter/colour-science/"},{t:"W3C: WCAG 2.2 definition of relative luminance", url:"https://www.w3.org/WAI/WCAG22/Understanding/relative-luminance.html"}],
    checked:"2026-12"},
   {id:"color-wheel-harmonies", title:"The color wheel and color harmonies", aka:["complementary","analogous","triadic","split complementary","tetradic","monochrome","RYB","Itten"], tags:["color","palettes"],
    summary:"Two kinds of color wheel, six classic harmonies, and what harmonies can’t decide for you.",
    levels:{
     starter:[
      "A **color wheel** puts hues in a circle so you can see neighbors and opposites. **Complementary** colors are opposites; **analogous** colors are neighbors; **triadic** colors are three evenly spaced hues.",
      "There is more than one wheel. A painter’s wheel uses red, yellow and blue, and puts red opposite green. Screen tools, like the Color Studio, use red, green and blue light, and put red opposite cyan.",
      {key:"Use a harmony to choose hues; then set values and amounts."}
     ],
     builder:[
      "Six common harmonies: complementary (opposites), analogous (neighbors), triadic (three evenly spaced), split complementary (one hue plus the two neighbors of its opposite), tetradic (two pairs of opposites) and monochrome (one hue in many values).",
      "Newton drew a color circle in *Opticks* (1704); Johannes Itten’s 12-part wheel, taught at the Bauhaus and published in *The Art of Color* (1961), made the red–yellow–blue wheel standard in design schools.",
      "Most strong palettes have a leader: one color for most of the colored area, others supporting, and an accent in small amounts. Itten called the effect of area the contrast of extension."
     ],
     pro:[
      "Harmonies are tradition, not law. Schloss and Palmer (2011) found that people rate pairs with similar hues as more harmonious (and like them a little more). But whether people like a pair depends even more on how much they like each color and on the lightness contrast between them. A perfect wheel pattern can still fail if the values are too close.",
      "Complements with the same value seem to vibrate along their edges and are unreadable as text. Red and green, which are complements on the painter’s wheel, are also the pair most often confused by people with red–green color vision deficiency.",
      "Check which wheel your tool uses before you follow a recipe: the opposite of a hue differs between RYB, RGB and perceptual color spaces."
     ]
    },
    related:["hue-value-saturation","building-a-palette","designing-for-cvd","contrast-and-emphasis"],
    sources:[{t:"Schloss and Palmer (2011), Aesthetic response to color combinations (open access)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC3037488"},{t:"Graphic Design and Print Production Fundamentals, 4.2 Colour Science (BCcampus)", url:"https://opentextbc.ca/graphicdesign/chapter/colour-science/"}],
    checked:"2026-12"},
   {id:"color-and-mood", title:"Color and mood: what the evidence says", aka:["color psychology","red and appetite","Baker-Miller pink","color associations","warm and cool colors"], tags:["color","evidence"],
    summary:"Color associations are well supported; most claims that colors change behavior are not.",
    levels:{
     starter:[
      "Many websites say that blue builds trust, red makes people hungry or pink calms angry people. Most give no sources. Research shows that people do link colors with feelings, but that colors changing what people **do** is much less certain.",
      "When you choose colors for a mood, start from common associations and the setting, then test with people from your audience.",
      {key:"Say “many people link this color with…”, not “this color makes people…”."}
     ],
     builder:[
      "Andrew Elliot’s 2015 review called color psychology “at a nascent stage of development”: many early studies were small and had weak methods.",
      "Three popular claims have been checked. **Red and hunger:** there are few studies, and the results are mixed. In a 2012 study, people ate fewer snacks from red plates; in a 2018 trial, people ate more from red and black plates than from white ones. **Pink and calm:** a 2015 randomized study of 59 prisoners in Switzerland found no difference between pink and white cells. **Red and test scores:** a 2020 meta-analysis of 67 results found no reliable effect after correcting for publication bias.",
      "Associations hold up better. Jonauskaite and colleagues (2020) surveyed 4,598 people in 30 countries: color–emotion patterns were very similar across countries (average similarity 0.88), with differences, for example for purple."
     ],
     pro:[
      "Judge claims with an evidence ladder: opinion, one study, independent replications, meta-analysis with a check for publication bias. Effects that survive tend to be small and context-dependent; Elliot and Maier’s color-in-context idea predicts that the same color can have different effects in different settings.",
      "A practical method: read the brief, pick candidate colors from associations and the setting, check readability, test with a few people from the audience, and describe your choice in honest words. Never use color to mislead, for example by hiding a cancel button.",
      "Warm and cool are useful words for describing palettes, but treat claims about heart rate, appetite or sales as unproven unless a source is given."
     ]
    },
    related:["color-across-cultures","building-a-palette","design-ethics-accessibility"],
    sources:[{t:"Elliot (2015), Color and psychological functioning (Frontiers in Psychology)", url:"https://www.frontiersin.org/articles/10.3389/fpsyg.2015.00368/full"},{t:"Gnambs (2020), Limited evidence for the effect of red color on cognitive performance (open access)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC7704521/"},{t:"Jonauskaite et al. (2020), Universal patterns in color-emotion associations (author copy)", url:"https://biopen.bi.no/bi-xmlui/bitstream/11250/2761614/1/Jonauskaite_etal_2020_PsychScience.pdf"}],
    checked:"2026-12"},
   {id:"color-across-cultures", title:"Color meanings across cultures", aka:["color symbolism","color conventions","basic color terms","red means up"], tags:["color","culture"],
    summary:"Why no color means one thing everywhere, and how to research what colors mean to a real audience.",
    levels:{
     starter:[
      "Charts that list “what each color means in each country” mislead. They treat whole countries as one culture, mix different kinds of meaning, and don’t keep up with change.",
      "Separate three kinds of meaning: **conventions** (rules people learn, like red for stop), **traditions** (colors at weddings, festivals and ceremonies) and **associations** (feelings, like blue with calm).",
      {key:"Ask your audience; back up meaning with words and symbols."}
     ],
     builder:[
      "Conventions can flip between places. Rising share prices are green in the United States and Hong Kong but red in mainland China (Jiang, Zhang and Lu). An arrow and a plus or minus sign work everywhere.",
      "Traditions vary and change. The Victoria and Albert Museum notes that red is a popular wedding color in India, and that the white wedding dress became fashionable in Europe after Queen Victoria’s wedding in 1840.",
      "Associations are mostly shared but not identical: in a 30-country study, Chinese participants also linked white with sadness, and participants in Nigeria also linked red with fear."
     ],
     pro:[
      "Languages divide colors differently. Berlin and Kay (1969) compared basic color terms across languages; Russian has two basic words for blue, and Winawer and colleagues (2007) found Russian speakers slightly faster at telling apart blues across that boundary. Color names don’t translate exactly, so share codes.",
      "Research method: ask a few people from the audience, look at local conventions and nearby organizations, check special occasions with the community, back up color with words and icons, and test the finished design.",
      "Avoid labels like “Asian colors” or “Western colors”. Name the specific community, place and occasion."
     ]
    },
    related:["color-and-mood","designing-for-cvd","respectful-borrowing"],
    sources:[{t:"Victoria and Albert Museum: Wedding colour", url:"https://www.vam.ac.uk/articles/wedding-colour"},{t:"BehavioralEconomics.com: When red means go", url:"https://behavioraleconomics.com/when-red-means-go"},{t:"Winawer et al. (2007), Russian blues reveal effects of language on color discrimination (author copy)", url:"https://langcog.stanford.edu/papers/winawer2007.pdf"}],
    checked:"2026-12"},
   {id:"color-models-rgb-cmyk", title:"RGB, CMYK, HEX and color profiles", aka:["additive","subtractive","hex codes","gamut","ICC profile","sRGB","spot color"], tags:["color","production"],
    summary:"How screens and printers make color, how to write color codes, and why colors change between devices.",
    levels:{
     starter:[
      "Screens make color with light: **RGB**, red, green and blue, each from 0 to 255. All three at full strength make white. Printers make color with ink: **CMYK**, cyan, magenta, yellow and black, as percentages.",
      "A **HEX code** writes RGB in short form: #RRGGBB. #FF0000 is pure red; #FFFFFF is white.",
      {key:"Use RGB and HEX for screens; ask the printer about CMYK for print."}
     ],
     builder:[
      "To read a HEX pair, multiply the first digit by 16 and add the second, with A = 10 up to F = 15. #E07A4D = 224, 122, 77: a warm orange.",
      "Each device can make a limited range of colors, its **gamut**. Many bright screen greens, blues and oranges are outside what CMYK inks can print, so they print duller. **Spot colors** are pre-mixed inks that can reach some of them.",
      "A **color profile** (ICC profile) describes how a device or file turns numbers into real colors. For screens and the web, use **sRGB** (IEC 61966-2-1, 1999). For print, ask the printer which profile they want."
     ],
     pro:[
      "RGB values are not absolute colors until a color space is named. sRGB is the default on the web; many newer phones and cameras capture or show Display P3, a wider gamut. An image without a profile is usually treated as sRGB, so wide-gamut images need their profile to look right.",
      "RGB-to-CMYK conversion depends on ink, paper and press, so there is no single formula; colors are converted with profiles. Check key colors on a printed proof, and prefer muted colors for designs that must look the same on screen and paper.",
      "Pass colors on as codes with roles (a spec sheet), and for brands list sRGB HEX, CMYK and any spot color."
     ]
    },
    related:["css-colors","building-a-palette","how-we-see-color"],
    read:[{book:"gdppf", where:"Chapter 5, Section 5.3 “Colour”"}],
    sources:[{t:"Graphic Design and Print Production Fundamentals, 4.2 Colour Science (BCcampus)", url:"https://opentextbc.ca/graphicdesign/chapter/colour-science/"},{t:"Graphic Design and Print Production Fundamentals, 5.3 Colour (BCcampus)", url:"https://opentextbc.ca/graphicdesign/chapter/5-3-colour/"},{t:"International Color Consortium: sRGB registry entry", url:"https://registry.color.org/rgb-registry/srgb"}],
    checked:"2026-12"},
   {id:"wcag-color-contrast", title:"Contrast and WCAG", aka:["contrast ratio","relative luminance","4.5:1","non-text contrast","AA","AAA"], tags:["color","accessibility"],
    summary:"How contrast ratios are calculated and what WCAG 2.2 asks for text, large text and graphics.",
    levels:{
     starter:[
      "WCAG, the Web Content Accessibility Guidelines, measures contrast as a ratio from 1 : 1 (same color) to 21 : 1 (black on white).",
      "At level AA, normal text needs **4.5 : 1** and large text (about 24 px, or 18.66 px bold) needs **3 : 1**. Parts of buttons, form fields, icons and charts that people need to see need **3 : 1**.",
      {key:"Check with a tool. Never round: 4.49 fails."}
     ],
     builder:[
      "The ratio uses **relative luminance**: each RGB value is adjusted with a curve, then weighted 0.2126 red + 0.7152 green + 0.0722 blue. Ratio = (lighter + 0.05) ÷ (darker + 0.05). #767676 on white is 4.54 : 1; #777777 is 4.48 : 1.",
      "The rules are 1.4.3 Contrast (Minimum) at level AA; 1.4.6 Contrast (Enhanced) at level AAA, which asks for 7 : 1 for normal text and 4.5 : 1 for large text; 1.4.11 Non-text Contrast at level AA, which asks for 3 : 1; and 1.4.1 Use of Color at level A. Logos, pure decoration and inactive controls have no contrast requirement.",
      "White text on mid-tone colors such as orange often fails while black passes: white on #E07A4D is 2.97 : 1, black is 7.06 : 1."
     ],
     pro:[
      "The 4.5 : 1 figure comes from adjusting the 3 : 1 baseline for people with about 20/40 vision, who typically need about 1.5 times more contrast. The threshold in the luminance formula changed from 0.03928 to 0.04045 in 2021 with no practical effect.",
      "The ratio is a floor: thin fonts, busy backgrounds and small sizes need more. Social posts are displayed scaled down, so their “large” text may appear small. Check text over images at its weakest spot.",
      "WCAG 3 is in draft and may change how contrast is measured; WCAG 2.2 (a W3C Recommendation since 2023) is the current standard."
     ]
    },
    related:["designing-for-cvd","css-colors","document-accessibility","value-and-texture"],
    sources:[{t:"W3C: Understanding SC 1.4.3 Contrast (Minimum)", url:"https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum"},{t:"W3C: Understanding SC 1.4.11 Non-text Contrast", url:"https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html"},{t:"W3C: relative luminance definition", url:"https://www.w3.org/WAI/WCAG22/Understanding/relative-luminance.html"}],
    checked:"2026-12"},
   {id:"designing-for-cvd", title:"Designing for color vision deficiency", aka:["color blindness","protanopia","deuteranopia","tritanopia","achromatopsia","use of color"], tags:["color","accessibility"],
    summary:"Who has color vision deficiency, which colors get confused, and how to design so nobody misses information.",
    levels:{
     starter:[
      "Most people with color vision deficiency see colors but confuse some pairs, most often reds, greens, browns and oranges.",
      "MedlinePlus gives about **1 in 12 men and 1 in 200 women** of Northern European ancestry for red–green CVD. Rates in many other populations are lower but not zero.",
      {key:"Never let color carry meaning alone: add words, icons, shapes or patterns."}
     ],
     builder:[
      "Types: **protan** (red cones), **deutan** (green cones, most common), **tritan** (blue cones, rare: fewer than 1 in 10,000), and **achromatopsia** (no color vision, very rare). Missing cones give -anopia; shifted cones give milder, more common -anomaly forms. Red–green CVD is X-linked, so far more common in men; CVD can also be acquired through eye disease, medicines or age.",
      "Birch (2012) reports about 8% of men and 0.4% of women of European ancestry, and 4% to 6.5% of men in large surveys in China and Japan.",
      "WCAG 1.4.1 Use of Color (level A): color must not be the only way to show information, ask for an action or tell elements apart."
     ],
     pro:[
      "Choose colors that differ in **value** as well as hue; check in grayscale. For charts, use palettes designed for CVD, such as Okabe–Ito, plus direct labels and line styles.",
      "Simulators (the Color Studio uses Machado, Oliveira and Fernandes, 2009) show the strongest form of each type. They find problems early but don’t prove accessibility: also check contrast and, where possible, ask people with CVD.",
      "Good fixes help everyone: people reading black-and-white copies, in sunlight or on poor screens."
     ]
    },
    related:["wcag-color-contrast","colour-in-charts","design-ethics-accessibility","color-wheel-harmonies"],
    sources:[{t:"MedlinePlus Genetics: Color vision deficiency", url:"https://medlineplus.gov/genetics/condition/color-vision-deficiency/"},{t:"Birch (2012), Worldwide prevalence of red-green color deficiency (PubMed)", url:"https://pubmed.ncbi.nlm.nih.gov/22472762/"},{t:"W3C: Understanding SC 1.4.1 Use of Color", url:"https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html"}],
    checked:"2026-12"},
   {id:"building-a-palette", title:"Building a palette", aka:["color roles","60-30-10","palette from a photo","accent color","neutrals"], tags:["color","palettes"],
    summary:"A practical method: candidate colors, roles, values, proportion and tests.",
    levels:{
     starter:[
      "A palette is a small set of colors with **jobs**: background, text, main color and accent, and sometimes a neutral for lines.",
      "Start from a harmony or from a photo you took. Give each color a role, make sure text pairs pass contrast, and let one color lead.",
      {key:"Every color needs a job."}
     ],
     builder:[
      "Plan values first: at least one very light and one very dark color. List every text pair with its ratio, and mark colors that are for shapes only, such as a light accent.",
      "Photo palettes (k-means picks the main color groups) are often muted and close in value; adjust them. Use photos you have the right to use.",
      "The **60–30–10** rule of thumb from interior design (dominant, secondary, accent) is a starting point, not a research finding."
     ],
     pro:[
      "Test: contrast for every text pair, grayscale for hierarchy, CVD simulation for pairs that carry meaning, the real setting (phone, print, store light) and a few people from the audience.",
      "Extend with tints and shades of the main color instead of new hues. Document the palette as a spec: name, HEX, RGB, role, and for print the CMYK or spot color agreed with the printer.",
      "Design systems for apps add state colors (error, warning, success) and dark-mode variants; each needs the same checks."
     ]
    },
    related:["color-wheel-harmonies","wcag-color-contrast","color-models-rgb-cmyk","colour-in-charts"],
    sources:[{t:"W3C: Understanding SC 1.4.3 Contrast (Minimum)", url:"https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum"}],
    checked:"2026-12"},
   {id:"recolor-practice", title:"Practice: recoloring a design", aka:["color study","three versions","before and after"], tags:["color","practice"],
    summary:"How to explore, test and choose colors for one design, and how to compare before and after.",
    levels:{
     starter:[
      "A **color study** recolors one design in several clearly different directions, changing only colors, so you can see what color does.",
      "Then test each version and choose with reasons.",
      {key:"Explore, test, choose, compare."}
     ],
     builder:[
      "Typical directions: calm (analogous or monochrome with a small accent), bold (dark background, light text, complementary accent), and audience-led (a palette from a photo or from what people told you).",
      "Useful tests are the lowest contrast ratio, a grayscale view, a CVD simulation, a five-second test with a few people, and a question about mood."
     ],
     pro:[
      "Record results in a small table so the choice rests on evidence. When versions tie, choose by the brief.",
      "Compare before and after with describe, analyze, judge. Name the idea that made the biggest difference and the one you still find hard; that tells you what to practice next."
     ]
    },
    related:["building-a-palette","wcag-color-contrast","design-critique-method"],
    sources:[{t:"W3C: Understanding SC 1.4.1 Use of Color", url:"https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html"}],
    checked:"2026-12"}
  ],
  terms:[
   {id:"visible-spectrum", term:"Visible light (visible spectrum)", def:"The light human eyes can see, with waves roughly 400 to 700 nanometers long, from violet to red. Books give slightly different limits.", codex:"how-we-see-color"},
   {id:"cone-cell", term:"Cone cell", def:"A light-sensitive cell in the retina that works in good light and gives us color vision. Most people have three types, most sensitive to short, medium and long waves.", codex:"how-we-see-color"},
   {id:"trichromacy", term:"Trichromacy", def:"Seeing color with three types of cone cells. The brain compares their signals. It is why screens can make most colors from red, green and blue light.", codex:"how-we-see-color"},
   {id:"opponent-process", term:"Opponent channels", def:"The way the eye and brain compare cone signals as pairs of opposites: red against green, blue against yellow, and light against dark. Ewald Hering described them in the 1870s.", codex:"how-we-see-color"},
   {id:"afterimage", term:"Afterimage", def:"An image you keep seeing after you look away from something, often in the opposite color. Staring at teal, for example, leaves a pinkish-red afterimage.", codex:"how-we-see-color"},
   {id:"simultaneous-contrast", term:"Simultaneous contrast", def:"The way a color looks different depending on the colors around it. A gray looks lighter on black than on white.", codex:"how-we-see-color"},
   {id:"color-constancy", term:"Color constancy", def:"The brain’s habit of seeing an object’s color as the same under different light. White paper looks white under a warm lamp and in daylight.", codex:"how-we-see-color"},
   {id:"hue", term:"Hue", def:"The color family: red, orange, yellow, green, blue, purple. Many tools give hue as an angle from 0° to 360° around the color wheel.", codex:"hue-value-saturation"},
   {id:"saturation", term:"Saturation", def:"How strong or pure a color is, from vivid to grayish. Some books call it chroma or intensity. A color with no saturation is a gray.", codex:"hue-value-saturation"},
   {id:"tint", term:"Tint", def:"A hue mixed with white: lighter and softer. Pastel colors are tints.", codex:"hue-value-saturation"},
   {id:"color-shade", term:"Shade (of a color)", def:"A hue mixed with black: darker and heavier.", codex:"hue-value-saturation"},
   {id:"color-tone", term:"Tone (of a color)", def:"A hue mixed with gray: less saturated, calmer and duller.", codex:"hue-value-saturation"},
   {id:"munsell-system", term:"Munsell system", def:"A way to describe colors by hue, value and chroma (saturation), with value in equal-looking steps. Albert Munsell published it in 1905.", codex:"hue-value-saturation"},
   {id:"hsl-color", term:"HSL", def:"A way to write a screen color as hue (0° to 360°), saturation (0% to 100%) and lightness (0% to 100%). Its lightness is a formula and doesn’t match what the eye sees exactly.", codex:"hue-value-saturation"},
   {id:"color-wheel", term:"Color wheel", def:"A circle of hues that shows which colors are neighbors and which are opposites. Painters’ wheels use red, yellow and blue; screen tools use red, green and blue light.", codex:"color-wheel-harmonies"},
   {id:"primary-colors", term:"Primary colors", def:"A small set of colors that are mixed to make the others. Light: red, green and blue. Printing inks: cyan, magenta and yellow. Traditional paint: red, yellow and blue.", codex:"color-wheel-harmonies"},
   {id:"color-harmony", term:"Color harmony", def:"A set of colors chosen by a pattern on the color wheel, such as opposites or neighbors. It is a starting point, not a guarantee of a good palette.", codex:"color-wheel-harmonies"},
   {id:"complementary-colors", term:"Complementary colors", def:"Two hues opposite each other on the color wheel. Together they give strong contrast and energy.", codex:"color-wheel-harmonies"},
   {id:"analogous-colors", term:"Analogous colors", def:"Three to five hues next to each other on the color wheel, such as yellow, yellow-orange and orange. They feel calm and unified.", codex:"color-wheel-harmonies"},
   {id:"triadic-colors", term:"Triadic colors", def:"Three hues evenly spaced around the color wheel. They feel lively and balanced, but busy unless one leads.", codex:"color-wheel-harmonies"},
   {id:"split-complementary", term:"Split complementary", def:"A harmony of one hue plus the two hues beside its opposite. It gives contrast that is gentler than a complementary pair.", codex:"color-wheel-harmonies"},
   {id:"tetradic-colors", term:"Tetradic colors", def:"Two pairs of opposite hues, forming a rectangle on the color wheel. They look rich, but they are hard to balance.", codex:"color-wheel-harmonies"},
   {id:"monochromatic-scheme", term:"Monochrome (monochromatic) palette", def:"A palette of one hue in different values and saturations: tints, tones and shades.", codex:"color-wheel-harmonies"},
   {id:"accent-color", term:"Accent color", def:"A color used in small amounts to draw the eye to what matters, such as a button or a date. Often strong and saturated.", codex:"building-a-palette"},
   {id:"color-psychology", term:"Color psychology", def:"The study of how colors affect what people feel, think and do. It is a young field. Associations are well supported, but many claims about behavior are not.", codex:"color-and-mood"},
   {id:"color-association", term:"Color association", def:"What people link a color with, such as red with love or black with sadness. Many associations are shared across countries; some differ.", codex:"color-and-mood"},
   {id:"warm-colors", term:"Warm colors", def:"Reds, oranges and yellows. Many people describe them as lively or close. This is an association, not a fixed effect.", codex:"color-and-mood"},
   {id:"cool-colors", term:"Cool colors", def:"Blues, blue-greens and violets. Many people describe them as calm or distant. This is an association, not a fixed effect.", codex:"color-and-mood"},
   {id:"color-convention", term:"Color convention", def:"A color rule that people learn in a setting, such as red for stop on traffic lights. Conventions can differ between places, as with rising share prices shown in red or green.", codex:"color-across-cultures"},
   {id:"color-symbolism", term:"Color symbolism", def:"What colors stand for in a culture, community or tradition, such as colors worn at weddings or festivals. It varies and changes over time.", codex:"color-across-cultures"},
   {id:"basic-color-terms", term:"Basic color terms", def:"A language’s short, common color words that aren’t part of another color, like “red” or “blue”. Languages differ in how many they have and where the boundaries fall.", codex:"color-across-cultures"},
   {id:"additive-color", term:"Additive color", def:"Making colors by adding light, starting from black. Red, green and blue light together make white. Screens work this way.", codex:"color-models-rgb-cmyk"},
   {id:"subtractive-color", term:"Subtractive color", def:"Making colors with inks or paints that absorb part of the light, starting from white paper. Cyan, magenta and yellow together make a dark color.", codex:"color-models-rgb-cmyk"},
   {id:"rgb-color", term:"RGB", def:"Red, green, blue: the color system for screens. Each light gets a number from 0 to 255, so #FF0000 or 255, 0, 0 is pure red.", codex:"color-models-rgb-cmyk"},
   {id:"cmyk", term:"CMYK", def:"Cyan, magenta, yellow and black (K): the four process inks used in most color printing, given as percentages.", codex:"color-models-rgb-cmyk"},
   {id:"color-gamut", term:"Gamut", def:"The full range of colors a device or process can make. Many bright screen colors are outside the gamut of printing inks, so they print duller.", codex:"color-models-rgb-cmyk"},
   {id:"spot-color", term:"Spot color", def:"An ink mixed in advance to an exact color, such as those in the Pantone system, and printed on its own instead of from CMYK dots.", codex:"color-models-rgb-cmyk"},
   {id:"color-profile", term:"Color profile (ICC profile)", def:"A small file that describes how a device or image turns color numbers into real colors, so software can keep colors as similar as possible between devices.", codex:"color-models-rgb-cmyk"},
   {id:"srgb", term:"sRGB", def:"The standard color space for most screens and the web, published in 1999 as IEC 61966-2-1. HEX codes in CSS are sRGB colors.", codex:"color-models-rgb-cmyk"},
   {id:"relative-luminance", term:"Relative luminance", def:"How much light a color sends out, from 0 (black) to 1 (white), calculated from its RGB values with green counting most. WCAG uses it to calculate contrast ratios.", codex:"wcag-color-contrast"},
   {id:"large-scale-text", term:"Large text (WCAG)", def:"Text at least 18 point, or 14 point bold: about 24 px, or 18.66 px bold. WCAG asks only 3 : 1 contrast for it at level AA.", codex:"wcag-color-contrast"},
   {id:"non-text-contrast", term:"Non-text contrast", def:"WCAG 2.2 rule 1.4.11: the parts of buttons, form fields, icons and charts that people need to see must have at least 3 : 1 contrast with their neighbors.", codex:"wcag-color-contrast"},
   {id:"protanopia", term:"Protanopia", def:"A color vision deficiency in which the red-sensitive cones are missing. Reds look darker and are confused with greens and browns.", codex:"designing-for-cvd"},
   {id:"deuteranopia", term:"Deuteranopia", def:"A color vision deficiency in which the green-sensitive cones are missing. Reds, greens, browns and oranges are confused. The deutan family is the most common.", codex:"designing-for-cvd"},
   {id:"tritanopia", term:"Tritanopia", def:"A rare color vision deficiency in which the blue-sensitive cones are missing. Blue and green, and yellow and pink, are confused.", codex:"designing-for-cvd"},
   {id:"anomalous-trichromacy", term:"Anomalous trichromacy", def:"A milder, more common form of color vision deficiency: all three cone types are present, but one responds differently, so some colors look alike.", codex:"designing-for-cvd"},
   {id:"achromatopsia", term:"Achromatopsia", def:"A very rare condition with no color vision: only lightness is seen. A grayscale view shows what it is like.", codex:"designing-for-cvd"},
   {id:"color-roles", term:"Color roles", def:"The jobs colors do in a palette: background, text, main color, accent, and sometimes lines or states such as error.", codex:"building-a-palette"},
   {id:"neutral-color", term:"Neutral color", def:"A color with little or no saturation, such as white, off-white, gray, beige or charcoal. Neutrals are often used for backgrounds and text.", codex:"building-a-palette"},
   {id:"sixty-thirty-ten", term:"60–30–10 rule", def:"A rule of thumb from interior design: about 60% of the area in a dominant color, 30% in a secondary one and 10% in an accent. It is a starting point, not a research finding.", codex:"building-a-palette"}
  ],
  bank:[
   /* ---- Lesson 1 ---- */
   {id:"d1u4-q01", lesson:"d1u4-l1", level:1, q:"What three things does a color event need?", options:[
     {t:"A light source, an object and an observer", ok:true, why:"Change any one of them and the color you see changes."},
     {t:"Paint, a brush and paper", why:"Those make pictures; the color event is about light, objects and viewers."},
     {t:"Red, green and blue paint mixed together on a white surface", why:"Those are primaries of light, and paint mixing is another topic."},
     {t:"A screen, a printer and a camera", why:"These are devices, not the parts of seeing color."}
   ]},
   {id:"d1u4-q02", lesson:"d1u4-l1", level:1, q:"What do cone cells do?", options:[
     {t:"Give us color vision in good light", ok:true, why:"Cone cells work in good light and give us color. Most people have three types."},
     {t:"Let us see in the dark", why:"Other cells, called rods, work in dim light."},
     {t:"Focus light like the lens of a camera", why:"The lens focuses; cones sense the light."},
     {t:"Store memories of colors", why:"Cones sense light; memory is in the brain."}
   ]},
   {id:"d1u4-q03", lesson:"d1u4-l1", level:2, q:"Mateo stares at a bright red poster for a minute, then looks at a white wall. Which afterimage color is most likely?", options:[
     {t:"Greenish blue", ok:true, why:"Red and green are opponent pairs, so a tired red signal lets green-blue win briefly."},
     {t:"Red", why:"An afterimage usually shows the opposite."},
     {t:"Yellow", why:"Yellow pairs with blue in the opponent channels."},
     {t:"Black, because the eye is tired of all light", why:"The afterimage is colored, in the opposite of what you stared at."}
   ]},
   {id:"d1u4-q04", lesson:"d1u4-l1", level:2, q:"A phone photo of a white wall taken under a warm lamp looks orange, but the wall looked white to Aiko. Why?", options:[
     {t:"Her brain corrected for the lamp; the camera didn’t fully", ok:true, why:"Color constancy is stronger in people than in cameras."},
     {t:"The wall really changed color", why:"The wall’s surface didn’t change; the light did."},
     {t:"Phone cameras can only see orange light", why:"Cameras capture all visible colors."},
     {t:"It is simultaneous contrast", why:"Simultaneous contrast is about neighboring colors, not the light in a scene."}
   ]},
   {id:"d1u4-q05", lesson:"d1u4-l1", level:3, q:"A store owner chose a soft green for signs by looking at a swatch on her laptop. The signs will hang on a bright red brick wall. What is the main risk?", options:[
     {t:"The red wall may change how the green looks", ok:true, why:"This is simultaneous contrast: neighboring colors change how a color looks."},
     {t:"Green signs are against the law", why:"There is no such rule."},
     {t:"Laptops show only gray", why:"Laptops show color; the issue is the real setting."},
     {t:"There is no risk, because a color looks the same everywhere", why:"Light and neighbors change how a color looks."}
   ]},
   {id:"d1u4-q06", lesson:"d1u4-l1", level:1, q:"Who wrote a book in 1839 about how neighboring colors change each other, after working with tapestry dyes?", options:[
     {t:"Michel-Eugène Chevreul", ok:true, why:"He ran the dye works at the Gobelins tapestry factory in Paris."},
     {t:"Isaac Newton", why:"Newton split sunlight with a prism in the 1660s."},
     {t:"Josef Albers", why:"Albers wrote Interaction of Color in 1963."},
     {t:"Albert Munsell", why:"Munsell published his color system in 1905."}
   ]},
   /* ---- Lesson 2 ---- */
   {id:"d1u4-q07", lesson:"d1u4-l2", level:1, q:"Which dimension of color describes how light or dark it is?", options:[
     {t:"Value", ok:true, why:"Value is lightness."},
     {t:"Hue", why:"Hue is the color family."},
     {t:"Saturation", why:"Saturation is how vivid or grayish a color is."},
     {t:"Temperature, which describes whether a color feels warm or cool", why:"Warm and cool are associations, not lightness."}
   ]},
   {id:"d1u4-q08", lesson:"d1u4-l2", level:2, q:"Which is a tone of red?", options:[
     {t:"Red mixed with gray: a dusty red", ok:true, why:"Adding gray makes a tone."},
     {t:"Red mixed with white: pink", why:"That is a tint."},
     {t:"Red mixed with black: maroon", why:"That is a shade."},
     {t:"Red mixed with yellow", why:"That changes the hue toward orange."}
   ]},
   {id:"d1u4-q09", lesson:"d1u4-l2", level:2, q:"In HSL, a color is 30°, 90%, 50%. You want a calmer version of the same hue and lightness. What do you change?", options:[
     {t:"Lower the saturation", ok:true, why:"Lower S makes it less vivid and keeps H and L."},
     {t:"Raise the lightness to 90%", why:"That makes a pale tint, not a calmer color of the same lightness."},
     {t:"Change the hue to 200°", why:"That changes orange to blue."},
     {t:"Raise the saturation to 100%", why:"That makes it louder."}
   ]},
   {id:"d1u4-q10", lesson:"d1u4-l2", level:3, q:"Chidi designs a poster with large areas of bright magenta, lime and electric blue. Testers say it is tiring to look at. What should he change first?", options:[
     {t:"Mute the large areas", ok:true, why:"Large areas of strong saturation tire the eye."},
     {t:"Add more bright colors for balance", why:"That makes it louder."},
     {t:"Make the text smaller", why:"Text size doesn’t fix the saturation problem."},
     {t:"Change all the hues but keep them fully saturated", why:"The problem is saturation and area, not which hues."}
   ]},
   {id:"d1u4-q11", lesson:"d1u4-l2", level:2, q:"Which full-strength hue is the lightest?", fig:'<svg viewBox="0 0 340 100"><rect x="10" y="8" width="100" height="56" fill="#0055ff"/><rect x="120" y="8" width="100" height="56" fill="#ffff00"/><rect x="230" y="8" width="100" height="56" fill="#8000ff"/><text x="60" y="88" text-anchor="middle" font-weight="bold">A</text><text x="170" y="88" text-anchor="middle" font-weight="bold">B</text><text x="280" y="88" text-anchor="middle" font-weight="bold">C</text></svg>', alt:"Three swatches: A pure blue, B pure yellow, C pure violet.", options:[
     {t:"A", why:"Blue at full strength is dark."},
     {t:"B", ok:true, why:"Yellow at full strength is almost as light as white."},
     {t:"C", why:"Violet at full strength is dark."},
     {t:"All three are equally light", why:"Hues have different natural values."}
   ]},
   {id:"d1u4-q12", lesson:"d1u4-l2", level:1, q:"What does the Munsell system describe each color by?", options:[
     {t:"Hue, value and chroma", ok:true, why:"These are Munsell’s three dimensions. Chroma is close to saturation."},
     {t:"Red, green and blue light", why:"That is RGB."},
     {t:"Cyan, magenta, yellow and black ink", why:"That is CMYK."},
     {t:"Its name in English and its price in paint stores", why:"Munsell uses numbers for three dimensions."}
   ]},
   /* ---- Lesson 3 ---- */
   {id:"d1u4-q13", lesson:"d1u4-l3", level:1, q:"Which pair is complementary on the light (RGB) wheel used by the Color Studio?", options:[
     {t:"Blue and yellow", ok:true, why:"On the light wheel, blue is opposite yellow."},
     {t:"Blue and green", why:"They are fairly close on the wheel."},
     {t:"Red and orange", why:"They are neighbors."},
     {t:"Yellow and orange", why:"They are neighbors."}
   ]},
   {id:"d1u4-q14", lesson:"d1u4-l3", level:2, q:"A tea shop wants a calm, natural feel. Which harmony is the most likely starting point?", options:[
     {t:"Analogous greens and yellow-greens with a neutral", ok:true, why:"Neighbors feel calm and natural."},
     {t:"Tetradic with four strong hues", why:"Four strong hues are rich and hard to balance, so they don’t feel calm."},
     {t:"Triadic red, blue and yellow at full strength", why:"It feels lively, not calm."},
     {t:"Complementary purple and yellow in equal areas, both at full strength", why:"It feels strong and energetic, not calm."}
   ]},
   {id:"d1u4-q15", lesson:"d1u4-l3", level:1, q:"Which harmony uses one hue plus the two hues beside its opposite?", options:[
     {t:"Split complementary", ok:true, why:"That is its definition."},
     {t:"Analogous", why:"Analogous uses neighbors of one hue."},
     {t:"Triadic", why:"Triadic uses three evenly spaced hues."},
     {t:"Monochrome", why:"Monochrome uses one hue."}
   ]},
   {id:"d1u4-q16", lesson:"d1u4-l3", level:3, q:"Selin’s triadic palette follows the wheel exactly, but her headline is unreadable. What is the most likely cause?", options:[
     {t:"The headline and background colors have similar values", ok:true, why:"A harmony picks hues; it doesn’t make values different."},
     {t:"Triadic palettes can never be used for text", why:"They can, with a value difference."},
     {t:"She used the wrong wheel", why:"Either wheel can give a readable palette if the values differ."},
     {t:"The palette has too few colors", why:"More colors won’t fix a value problem."}
   ]},
   {id:"d1u4-q17", lesson:"d1u4-l3", level:2, q:"Which version uses its accent best?", fig:'<svg viewBox="0 0 340 130"><rect x="10" y="6" width="150" height="100" fill="#1f3a5f"/><rect x="22" y="18" width="126" height="40" fill="#f28c28"/><rect x="22" y="64" width="126" height="34" fill="#f28c28"/><rect x="180" y="6" width="150" height="100" fill="#1f3a5f"/><rect x="192" y="18" width="100" height="10" fill="#ffffff"/><rect x="192" y="36" width="120" height="6" fill="#c9d6e3"/><rect x="192" y="48" width="110" height="6" fill="#c9d6e3"/><rect x="192" y="78" width="60" height="18" rx="9" fill="#f28c28"/><text x="85" y="124" text-anchor="middle" font-weight="bold">A</text><text x="255" y="124" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"A: a navy card where two large orange blocks cover most of the area. B: a navy card with white and pale blue text lines and one small orange button.", options:[
     {t:"A", why:"The orange covers most of the card, so it is no longer an accent."},
     {t:"B", ok:true, why:"A small orange button draws the eye to the action."},
     {t:"Both equally", why:"In A, the accent takes over."},
     {t:"Neither, because orange and navy clash", why:"Orange and navy are near-complements and can work well."}
   ]},
   {id:"d1u4-q18", lesson:"d1u4-l3", level:1, q:"Who taught a 12-part red–yellow–blue color wheel at the Bauhaus?", options:[
     {t:"Johannes Itten", ok:true, why:"His book The Art of Color (1961) made the wheel famous."},
     {t:"Thomas Young", why:"Young proposed three color receptors in 1802."},
     {t:"Ewald Hering", why:"Hering described opponent channels."},
     {t:"Brent Berlin", why:"Berlin studied color words across languages."}
   ]},
   /* ---- Lesson 4 ---- */
   {id:"d1u4-q19", lesson:"d1u4-l4", level:1, q:"Which kind of color finding is best supported by research?", options:[
     {t:"That people link colors with emotions", ok:true, why:"A 30-country study found very similar patterns."},
     {t:"That red makes people hungry", why:"The evidence is weak and mixed."},
     {t:"That pink calms aggressive people", why:"A careful 2015 study found no effect."},
     {t:"That blue increases sales", why:"No reliable evidence supports this."}
   ]},
   {id:"d1u4-q20", lesson:"d1u4-l4", level:2, q:"What did the 2020 meta-analysis on red and intellectual performance conclude?", options:[
     {t:"No reliable effect remained after correcting for publication bias", ok:true, why:"It cast doubt on a reliable effect."},
     {t:"Red always lowers test scores by a lot", why:"The meta-analysis didn’t support this."},
     {t:"Red raises test scores", why:"That wasn’t found either."},
     {t:"Only one study had ever been done, so nothing could be combined", why:"It combined 67 results."}
   ]},
   {id:"d1u4-q21", lesson:"d1u4-l4", level:1, q:"What is publication bias?", options:[
     {t:"Exciting results get published more often", ok:true, why:"This can make effects look bigger than they are."},
     {t:"Journals only publish studies about color", why:"It applies to all fields."},
     {t:"Researchers prefer certain colors", why:"It is about which results get published."},
     {t:"Every study is published exactly once, in the order it was done", why:"That would remove the bias, not describe it."}
   ]},
   {id:"d1u4-q22", lesson:"d1u4-l4", level:3, q:"Ravi’s client wants “the color that reduces stress” for a clinic waiting room. What is the most honest and useful plan?", options:[
     {t:"Test calm-looking colors with patients", ok:true, why:"It starts from common associations, tests them with real people and describes the result honestly."},
     {t:"Paint it pink, which is proven to calm people", why:"A careful study found no calming effect."},
     {t:"Use any color, since color has no meaning", why:"Colors carry associations worth using."},
     {t:"Copy the colors of a famous spa", why:"That ignores this audience and setting."}
   ]},
   {id:"d1u4-q23", lesson:"d1u4-l4", level:2, q:"What does the idea of “color-in-context” say?", options:[
     {t:"Meaning depends on the setting", ok:true, why:"The same red means stop, love or sale in different settings."},
     {t:"Each color has one fixed meaning", why:"That is what the idea rejects."},
     {t:"Context changes the color code", why:"The code stays the same."},
     {t:"Only background colors matter", why:"The idea is about settings and expectations."}
   ]},
   {id:"d1u4-q24", lesson:"d1u4-l4", level:2, q:"Which sentence describes warm and cool colors accurately?", options:[
     {t:"Many people link warm with lively and cool with calm", ok:true, why:"This is an association, not a fixed physical effect."},
     {t:"Warm colors raise the temperature of a room by several degrees", why:"There is no such reliable effect."},
     {t:"Cool colors always make people sad", why:"That overclaims."},
     {t:"Warm and cool are scientific measurements in nanometers", why:"They are descriptive words."}
   ]},
   /* ---- Lesson 5 ---- */
   {id:"d1u4-q25", lesson:"d1u4-l5", level:1, q:"Which is a color convention?", options:[
     {t:"Red for stop on traffic lights", ok:true, why:"It is a learned rule in a specific setting."},
     {t:"Feeling calm when you see blue", why:"That is an association."},
     {t:"Wearing red at a wedding", why:"That is a tradition."},
     {t:"Liking green more than yellow, as your favorite color since childhood", why:"That is a personal preference."}
   ]},
   {id:"d1u4-q26", lesson:"d1u4-l5", level:2, q:"In which place do share price apps usually show rising prices in red?", options:[
     {t:"Mainland China", ok:true, why:"Red marks rising prices there."},
     {t:"The United States", why:"Rising prices are usually green there."},
     {t:"Hong Kong", why:"Rising prices are usually green there too."},
     {t:"Everywhere in the world, because red is a universal color for gains", why:"The convention differs between markets."}
   ]},
   {id:"d1u4-q27", lesson:"d1u4-l5", level:2, q:"In the 30-country study, which finding shows that associations can differ?", options:[
     {t:"Chinese participants also linked white with sadness", ok:true, why:"Most others linked white mainly with relief."},
     {t:"Everyone linked black with sadness", why:"That shows a shared association."},
     {t:"All 30 countries gave the same answers for every color", why:"They didn’t; there were differences."},
     {t:"Nobody linked red with love", why:"Red with love was widely shared."}
   ]},
   {id:"d1u4-q28", lesson:"d1u4-l5", level:3, q:"Daniel’s team makes a poster for a festival run by a community none of them belong to. What should they do about colors?", options:[
     {t:"Ask people from that community first", ok:true, why:"Ceremonial colors belong to communities and vary."},
     {t:"Copy a chart of colors by continent", why:"Charts treat huge areas as one culture."},
     {t:"Use the team’s favorite colors", why:"That ignores the audience."},
     {t:"Use only black and white to be safe", why:"That avoids research instead of doing it, and may itself carry meaning."}
   ]},
   {id:"d1u4-q29", lesson:"d1u4-l5", level:1, q:"What did Berlin and Kay compare in 1969?", options:[
     {t:"Basic color terms in many languages", ok:true, why:"They found languages differ in how many basic color words they have."},
     {t:"Paint prices in many countries", why:"Their work was about words."},
     {t:"Cone cells in many animals", why:"They studied language, not eyes."},
     {t:"The colors of national flags in many countries", why:"They studied color words."}
   ]},
   {id:"d1u4-q30", lesson:"d1u4-l5", level:2, q:"Why should you send color codes, not just color names, to a printer in another country?", options:[
     {t:"Color names don’t translate exactly", ok:true, why:"A name can cover different colors in different languages, but a code is exact."},
     {t:"Printers can’t read color names", why:"They can; names are just not precise."},
     {t:"Codes are required by law in most countries", why:"There is no such law; codes are simply clearer."},
     {t:"Names are always spelled wrong", why:"The problem is meaning, not spelling."}
   ]},
   /* ---- Lesson 6 ---- */
   {id:"d1u4-q31", lesson:"d1u4-l6", level:1, q:"What do red, green and blue light make together at full strength?", options:[
     {t:"White", ok:true, why:"This is additive color: all three lights together make white."},
     {t:"Black", why:"Black is no light at all."},
     {t:"Brown", why:"That is closer to what inks make together."},
     {t:"Gray", why:"Full strength makes white; equal lower values make gray."}
   ]},
   {id:"d1u4-q32", lesson:"d1u4-l6", level:2, q:"What are the RGB numbers of #3366CC?", options:[
     {t:"51, 102, 204", ok:true, why:"33 = 3 × 16 + 3 = 51; 66 = 102; CC = 12 × 16 + 12 = 204."},
     {t:"33, 66, 204", why:"33 and 66 are HEX; they must be converted too."},
     {t:"51, 102, 1212", why:"Each pair goes only up to 255; CC is 204."},
     {t:"204, 102, 51", why:"The order is red, green, blue: 33 is red."}
   ]},
   {id:"d1u4-q33", lesson:"d1u4-l6", level:2, q:"Why do printers add black (K) ink to cyan, magenta and yellow?", options:[
     {t:"For sharp text and deep shadows with less ink", ok:true, why:"CMY together give a muddy dark brown."},
     {t:"Because screens need black ink", why:"Screens use light, not ink."},
     {t:"Because paper is black", why:"Paper is usually white."},
     {t:"Because the law requires black in all printing", why:"It is a practical choice."}
   ]},
   {id:"d1u4-q34", lesson:"d1u4-l6", level:3, q:"Juma designs a poster for print with a glowing screen green as the main color. What should he do first?", options:[
     {t:"Test-print the key colors early", ok:true, why:"Bright screen greens are often outside the CMYK gamut."},
     {t:"Nothing: printers can print any screen color", why:"Inks have a smaller gamut than screens."},
     {t:"Make the green brighter still", why:"That moves it further out of gamut."},
     {t:"Save the file as a phone screenshot", why:"That doesn’t solve the gamut problem."}
   ]},
   {id:"d1u4-q35", lesson:"d1u4-l6", level:1, q:"What is sRGB?", options:[
     {t:"The standard color space for most screens and the web", ok:true, why:"Published in 1999 as IEC 61966-2-1."},
     {t:"A printing ink", why:"It is a screen color space."},
     {t:"A kind of color blindness", why:"It is a color standard."},
     {t:"A file format for photos, like JPEG or PNG", why:"It is a color space that files can use."}
   ]},
   {id:"d1u4-q36", lesson:"d1u4-l6", level:2, q:"What does a color profile do?", options:[
     {t:"Tells software how numbers become colors", ok:true, why:"Software uses profiles to keep colors similar between devices."},
     {t:"Makes every screen show exactly the same color", why:"It helps, but screens still differ."},
     {t:"Stores a list of the designer’s favorite colors", why:"That would be a palette."},
     {t:"Changes CMYK into HEX automatically and perfectly", why:"Conversion depends on many factors and is never perfect."}
   ]},
   /* ---- Lesson 7 ---- */
   {id:"d1u4-q37", lesson:"d1u4-l7", level:1, q:"What contrast does WCAG 2.2 level AA ask for normal-size text?", options:[
     {t:"4.5 : 1", ok:true, why:"This is success criterion 1.4.3, Contrast (Minimum)."},
     {t:"3 : 1", why:"That is for large text and non-text elements."},
     {t:"7 : 1", why:"That is level AAA."},
     {t:"21 : 1, the contrast of black text on a white background", why:"That is the maximum, not the minimum."}
   ]},
   {id:"d1u4-q38", lesson:"d1u4-l7", level:2, q:"Which counts as large text under WCAG?", options:[
     {t:"Bold text at 19 px", ok:true, why:"14 point bold is 18.66 px, so 19 px bold counts as large."},
     {t:"Regular text at 18 px", why:"Regular text needs about 24 px to count as large."},
     {t:"Any heading", why:"It depends on size and weight, not on being a heading."},
     {t:"Italic text at 16 px", why:"Italic doesn’t make text large."}
   ]},
   {id:"d1u4-q39", lesson:"d1u4-l7", level:2, q:"In the relative luminance formula, which light counts most?", options:[
     {t:"Green", ok:true, why:"Its weight is 0.7152."},
     {t:"Red", why:"Red’s weight is 0.2126."},
     {t:"Blue", why:"Blue counts least: 0.0722."},
     {t:"All three count equally", why:"They have very different weights."}
   ]},
   {id:"d1u4-q40", lesson:"d1u4-l7", level:3, q:"Laila’s website uses white text on a mid-orange button. The ratio is 2.97 : 1. Which fix keeps the orange and passes AA?", options:[
     {t:"Use near-black text on the orange", ok:true, why:"Dark text on this orange is well above 4.5 : 1."},
     {t:"Make the white text bold", why:"Bold at this size doesn’t make it large text, and 2.97 fails 3 : 1 anyway."},
     {t:"Add a white outline to the button", why:"The text contrast doesn’t change."},
     {t:"Make the orange brighter and keep white text", why:"A lighter orange makes white text worse."}
   ]},
   {id:"d1u4-q41", lesson:"d1u4-l7", level:2, q:"Which needs at least 3 : 1 under the non-text contrast rule?", options:[
     {t:"The border of a text input box", ok:true, why:"People need it to find the field."},
     {t:"A company logo", why:"Logos are exempt."},
     {t:"A decorative background pattern", why:"Pure decoration is exempt."},
     {t:"A switched-off button", why:"Inactive controls are exempt."}
   ]},
   {id:"d1u4-q42", lesson:"d1u4-l7", level:2, q:"Two colors have luminance 0.20 and 0.05. What is their contrast ratio?", options:[
     {t:"2.5 : 1", ok:true, why:"(0.20 + 0.05) ÷ (0.05 + 0.05) = 0.25 ÷ 0.10 = 2.5."},
     {t:"4 : 1", why:"You divided 0.20 by 0.05 without adding 0.05 to each."},
     {t:"0.4 : 1", why:"The lighter color goes on top."},
     {t:"5 : 1", why:"Check the formula: (lighter + 0.05) ÷ (darker + 0.05)."}
   ]},
   /* ---- Lesson 8 ---- */
   {id:"d1u4-q43", lesson:"d1u4-l8", level:1, q:"Why is red–green color vision deficiency more common in men?", options:[
     {t:"It is inherited on the X chromosome", ok:true, why:"One changed copy is enough in men."},
     {t:"Men spend more time outdoors", why:"Inherited CVD is present from birth."},
     {t:"Men have fewer cone cells in total", why:"The cause is genetic, on the X chromosome."},
     {t:"It is caused by screens", why:"Inherited CVD isn’t caused by screens."}
   ]},
   {id:"d1u4-q44", lesson:"d1u4-l8", level:2, q:"Which status display works for people with any type of CVD?", fig:'<svg viewBox="0 0 340 120"><rect x="6" y="6" width="158" height="84" rx="6" fill="#ffffff" stroke="#bbbbbb" stroke-width="1"/><circle cx="30" cy="30" r="9" fill="#2e7d32"/><circle cx="30" cy="62" r="9" fill="#c62828"/><text x="48" y="35" style="fill:#222222">Printer 1</text><text x="48" y="67" style="fill:#222222">Printer 2</text><rect x="176" y="6" width="158" height="84" rx="6" fill="#ffffff" stroke="#bbbbbb" stroke-width="1"/><text x="192" y="35" font-weight="bold" style="fill:#2e7d32">✓ Printer 1: ready</text><text x="192" y="67" font-weight="bold" style="fill:#c62828">✗ Printer 2: jammed</text><text x="85" y="112" text-anchor="middle" font-weight="bold">A</text><text x="255" y="112" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"A: a green dot next to Printer 1 and a red dot next to Printer 2. B: a check mark with Printer 1: ready, and a cross with Printer 2: jammed.", options:[
     {t:"A", why:"Only the dot colors show the status."},
     {t:"B", ok:true, why:"Marks and words carry the status for everyone."},
     {t:"Both", why:"A relies on color alone."},
     {t:"Neither", why:"B works without color."}
   ]},
   {id:"d1u4-q45", lesson:"d1u4-l8", level:2, q:"Which pair is safest to tell apart for most types of CVD?", options:[
     {t:"Dark navy and pale yellow", ok:true, why:"They differ strongly in value, which CVD doesn’t affect."},
     {t:"Mid red and mid green", why:"This is the classic problem pair for red–green CVD."},
     {t:"Pink and light gray", why:"These are often confused in red–green CVD."},
     {t:"Blue and purple of the same lightness", why:"Often confused when the red signal is weak."}
   ]},
   {id:"d1u4-q46", lesson:"d1u4-l8", level:3, q:"Mei’s map passes all four simulations in the Color Studio. Her manager says it is now “fully accessible”. What is the most accurate reply?", options:[
     {t:"A good sign, but not proof", ok:true, why:"Simulations are approximate and don’t test readability or real use."},
     {t:"Yes, simulations prove accessibility", why:"They show the strongest forms only, and don’t check contrast."},
     {t:"No, maps can never be accessible", why:"They can, with good design."},
     {t:"Only if the map is printed", why:"Printing doesn’t decide accessibility."}
   ]},
   {id:"d1u4-q47", lesson:"d1u4-l8", level:1, q:"What does WCAG 1.4.1 “Use of Color” require?", options:[
     {t:"Color must not be the only way to show information", ok:true, why:"Back color up with words, shapes or patterns."},
     {t:"Every page must use at least three colors", why:"There is no such rule."},
     {t:"Red must never be used", why:"Red is fine with a backup."},
     {t:"All text must be black", why:"The rule is about not relying on color alone."}
   ]},
   {id:"d1u4-q48", lesson:"d1u4-l8", level:2, q:"Which is true about most men with red–green color vision deficiency?", options:[
     {t:"They have a milder, shifted-cone form", ok:true, why:"Only about 1% of men have a missing cone type."},
     {t:"They see no colors at all", why:"That is achromatopsia, which is very rare."},
     {t:"They see only red and green", why:"They see many colors but confuse some pairs."},
     {t:"They were all born in Northern Europe", why:"It occurs in all populations, at different rates."}
   ]},
   /* ---- Lesson 9 ---- */
   {id:"d1u4-q49", lesson:"d1u4-l9", level:1, q:"What is an accent color?", options:[
     {t:"A strong color used in small amounts to draw the eye", ok:true, why:"You might use it for a button, a date or a price."},
     {t:"The color that covers most of the page", why:"That is usually the background or dominant color."},
     {t:"The color of body text", why:"Text needs strong contrast, usually a very dark or light color."},
     {t:"Any color with a foreign name, like sienna or ochre", why:"Accent is a role, not a name."}
   ]},
   {id:"d1u4-q50", lesson:"d1u4-l9", level:2, q:"A palette has no very dark color. What problem is most likely?", options:[
     {t:"Text may not reach enough contrast", ok:true, why:"A working palette needs a very light and a very dark color."},
     {t:"It will have too much contrast", why:"Without a dark color, contrast is usually too low."},
     {t:"It can’t be printed", why:"Printing isn’t the problem."},
     {t:"It will fail the 60–30–10 rule", why:"That rule is about area, not value."}
   ]},
   {id:"d1u4-q51", lesson:"d1u4-l9", level:2, q:"Why do colors from a photo often need adjusting before use?", options:[
     {t:"They tend to be muted and close in value", ok:true, why:"Real light and shadow give soft, similar colors."},
     {t:"Photos never contain usable colors", why:"They do; they just need work."},
     {t:"The tool always makes them brighter", why:"The tool averages real pixels."},
     {t:"They are always too saturated to use for anything at all", why:"Usually the opposite: muted."}
   ]},
   {id:"d1u4-q52", lesson:"d1u4-l9", level:3, q:"Ines builds a palette for a bakery: cream, brown, rose and gold, each used in equal amounts on the flyer. It feels busy. What should she change?", options:[
     {t:"Let cream lead and keep accents small", ok:true, why:"When one color leads and the accents stay small, the flyer feels planned instead of busy."},
     {t:"Add a fifth color", why:"More colors add busyness."},
     {t:"Make all four colors brighter and more saturated", why:"That makes it louder."},
     {t:"Use only gold", why:"One color can’t give text contrast and roles."}
   ]},
   {id:"d1u4-q53", lesson:"d1u4-l9", level:1, q:"Where does the 60–30–10 rule come from?", options:[
     {t:"It is a rule of thumb from interior design", ok:true, why:"It is not a research finding. It is a starting point."},
     {t:"It is part of WCAG 2.2", why:"WCAG has no rule about color amounts."},
     {t:"It was proven in a large meta-analysis", why:"It is a habit, not a research finding."},
     {t:"It is the official standard for CMYK printing", why:"CMYK uses ink percentages for each color, not area shares."}
   ]},
   {id:"d1u4-q54", lesson:"d1u4-l9", level:2, q:"Which is NOT one of the five palette tests in this lesson?", options:[
     {t:"Checking whether the colors are this year’s trend", ok:true, why:"Trends say nothing about whether a palette works."},
     {t:"Checking every text pair’s contrast", why:"That is a key test."},
     {t:"Looking at the design in grayscale", why:"That is a key test."},
     {t:"Showing it to a few people from the audience", why:"That is a key test."}
   ]},
   /* ---- Lesson 10 ---- */
   {id:"d1u4-q55", lesson:"d1u4-l10", level:1, q:"In a color study, what should change between versions?", options:[
     {t:"Only the colors", ok:true, why:"Then you can see what color does."},
     {t:"Colors, words and layout", why:"Too many changes make it hard to learn from."},
     {t:"Only the words", why:"That would be a writing study."},
     {t:"The format of the page", why:"Keep the format the same to compare colors."}
   ]},
   {id:"d1u4-q56", lesson:"d1u4-l10", level:2, q:"Why should a 1080-pixel social post aim for 4.5 : 1 even on its large text?", options:[
     {t:"Phones show it scaled down", ok:true, why:"34 px text appears only about 11 px tall on many phones."},
     {t:"Social media requires 7 : 1", why:"There is no such rule."},
     {t:"Large text always needs 4.5 : 1", why:"WCAG asks 3 : 1 for large text; the reason here is scaling."},
     {t:"Square posts have no large text at all", why:"They can, but it appears smaller on phones."}
   ]},
   {id:"d1u4-q57", lesson:"d1u4-l10", level:2, q:"Which is the best order for a color study?", options:[
     {t:"Recolor, test, choose, compare", ok:true, why:"You explore first, then test, choose and compare."},
     {t:"Choose first, then make versions to support the choice", why:"That skips honest testing."},
     {t:"Test first, then recolor", why:"You need versions to test."},
     {t:"Compare with the start, then stop", why:"You need to explore and test too."}
   ]},
   {id:"d1u4-q58", lesson:"d1u4-l10", level:3, q:"Version A won the five-second test, but one line is 4.2 : 1. Version B passes everything but testers found it dull. What is the best next step?", options:[
     {t:"Fix A’s weak line so it passes, then check it again", ok:true, why:"Keep what works and fix what fails."},
     {t:"Choose A as it is, because people liked it", why:"A failing line excludes some readers."},
     {t:"Choose B, because passing is all that matters", why:"B also has to do the job; A may be fixable."},
     {t:"Start again with random colors", why:"You would lose what you learned."}
   ]},
   {id:"d1u4-q59", lesson:"d1u4-l11", level:2, q:"In the before-and-after critique, which sentence is a judgment?", options:[
     {t:"“The final version works better for people scrolling past on a phone.”", ok:true, why:"It gives a verdict against the job."},
     {t:"“The background is cream.”", why:"That sentence describes."},
     {t:"“The date is the accent, so it stands out after the title.”", why:"That sentence analyzes."},
     {t:"“The lowest ratio is 5.03 : 1.”", why:"That sentence describes."}
   ]},
   {id:"d1u4-q60", lesson:"d1u4-l11", level:1, q:"Which habit from this unit should you use every time you choose colors?", options:[
     {t:"Check text contrast with a tool", ok:true, why:"Judging by eye misses failures like 4.48 : 1."},
     {t:"Copy a color meaning chart", why:"Charts mislead; ask your audience."},
     {t:"Use as many colors as possible", why:"Fewer colors with roles work better."},
     {t:"Always use complementary colors", why:"Choose the harmony that fits the job."}
   ]},
   {id:"d1u4-q61", lesson:"d1u4-l10", level:2, q:"In the grayscale check of a recolored post, what are you looking for?", options:[
     {t:"Whether the title and the key fact still stand out", ok:true, why:"Grayscale shows value only, so it tests whether the order of importance survives without hue."},
     {t:"Whether the colors still look pretty", why:"Grayscale removes hue; the check is about what stands out."},
     {t:"Whether every color turned the same gray", why:"That would be a problem, not the goal."},
     {t:"Whether the file got smaller", why:"File size has nothing to do with this check."}
   ]},
   {id:"d1u4-q62", lesson:"d1u4-l10", level:3, q:"Version B has the highest contrast of your three versions, but two of three people missed the date in the five-second test. What does this tell you?", options:[
     {t:"Passing contrast doesn’t guarantee people find the key fact", ok:true, why:"Contrast is a minimum. Competing colors and roles also decide what people see."},
     {t:"The contrast checker must have made an error", why:"The ratio can be right and people can still miss the date."},
     {t:"Small tests mean nothing, so ignore the result", why:"Small tests can’t prove much, but they are useful evidence."},
     {t:"Version B needs more colors to be noticed", why:"More colors usually compete more, not less."}
   ]},
   {id:"d1u4-q63", lesson:"d1u4-l11", level:1, q:"You open the final task and want to continue from the version you chose in lesson 10. What is the quickest way?", options:[
     {t:"Choose it under Start from a saved version…", ok:true, why:"It opens your saved version in this task, with all its colors."},
     {t:"Retype every code from your notes", why:"That works, but the lab can open the saved version for you."},
     {t:"Tap ↺ Use the wheel again", why:"That button is in the Color Studio, and it goes back to the wheel."},
     {t:"Choose a screenshot under Palette from a photo", why:"That gives you colors, not your post."}
   ]},
   {id:"d1u4-q64", lesson:"d1u4-l11", level:2, q:"In a before-and-after comparison, which sentence describes rather than judges?", options:[
     {t:"“The date went from 2.79 : 1 to 5.03 : 1.”", ok:true, why:"It reports what is there, with numbers."},
     {t:"“The final post is much better.”", why:"That is a judgment."},
     {t:"“The new colors look much more professional now.”", why:"That is a judgment."},
     {t:"“The starting post was a mistake.”", why:"That is a judgment, and not a helpful one."}
   ]},
   {id:"d1u4-q65", lesson:"d1u4-l11", level:2, q:"You give feedback on a friend’s poster. Which comment is the most useful?", options:[
     {t:"“The date is 1.70 : 1 on the red, so it’s hard to read. White would give 5.62 : 1.”", ok:true, why:"It names the problem, the evidence and a fix."},
     {t:"“I don’t like red.”", why:"That is taste, with no reason or fix."},
     {t:"“It’s great, don’t change anything.”", why:"Kind, but it misses a real problem."},
     {t:"“Use blue, because blue is the color of trust.”", why:"That overclaims what research shows (lesson 4) and ignores the brief."}
   ]},
   {id:"d1u4-q66", lesson:"d1u4-l11", level:3, q:"Your final post passes every check, but to you it looks less exciting than your starting one. What is the best response?", options:[
     {t:"Check it against the brief and ask a few people", ok:true, why:"The brief asks for friendly, welcoming and readable; people can tell you if it feels that way."},
     {t:"Go back to the starting colors", why:"The starting date failed contrast."},
     {t:"Add more bright colors until it feels exciting", why:"More colors usually compete and weaken the roles."},
     {t:"Lower the contrast to make it softer", why:"Every line should stay at 4.5 : 1 or more."}
   ]}
  ]
});

/* Visual Design · Unit 12 · Design for screens */
ICA.addUnit({
  id:"d1u12", track:"d1", n:12, title:"Design for screens", icon:"📱",
  blurb:"Screens are different from paper: people tap, type, scroll and zoom, and the design has to answer back. You learn how buttons, forms and navigation work, Jakob Nielsen’s ten usability heuristics, layouts for thumbs and for mouse pointers, accessibility rules you can check yourself, design systems and components, cheap user tests, the deceptive patterns to refuse, and what a developer needs from your design. You start and finish the unit by redesigning the same cluttered booking screen, so you can see what changed.",
  goals:[
    "Explain how screens differ from paper: light, unknown sizes, CSS pixels, interaction and change",
    "Design buttons with clear labels, a clear primary action, visible states and tap targets of a safe size",
    "Design forms with visible labels and helpful errors, and navigation that shows where people are",
    "Review a screen with Nielsen’s ten usability heuristics and rate how serious each problem is",
    "Lay out screens for thumbs on phones and for pointers on desktops",
    "Check a screen against the main WCAG 2.2 rules and write accessibility notes for it",
    "Use design tokens, components and variants to keep many screens consistent",
    "Plan and run a small usability test, and turn what you see into fixes",
    "Recognize deceptive patterns and design honest choices instead",
    "Hand a design to a developer with sizes, spacing, states and real content"
  ],
  read:[
    {book:"mdn", where:"Core learning modules → Accessibility → “What is accessibility?”", note:"Free, from Mozilla. A clear start on who accessibility is for and why it matters on screens. Lesson 7 points to it."}
  ],
  sources:[
    {t:"Nielsen Norman Group: 10 Usability Heuristics for User Interface Design (Nielsen, 1994, updated 2020)", url:"https://nngroup.com/articles/ten-usability-heuristics/"},
    {t:"W3C: What’s new in WCAG 2.2", url:"https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/"},
    {t:"W3C: Understanding Success Criterion 2.5.8 Target Size (Minimum)", url:"https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html"},
    {t:"Nielsen Norman Group: Why You Only Need to Test with 5 Users (Nielsen, 2000)", url:"https://nngroup.com/articles/why-you-only-need-to-test-with-5-users/"},
    {t:"Penpot: open-source design tool (source code and README)", url:"https://github.com/penpot/penpot"}
  ],
  checkpoint:["d1u12-q02","d1u12-q08","d1u12-q14","d1u12-q18","d1u12-q20","d1u12-q26","d1u12-q32","d1u12-q38","d1u12-q44","d1u12-q45","d1u12-q50","d1u12-q56","d1u12-q62"],
  lessons:[
  /* ===================== LESSON 1 · How screens differ from paper ===================== */
  {id:"d1u12-l1", title:"How screens differ from paper", minutes:70,
   hook:{q:"A poster and a phone app both tell you about the same concert. What can the app do that the poster can’t?", options:["Change when you touch it, and fit many screen sizes","Use more colors than paper","Be read from farther away"], answer:0,
     reveal:"**It changes when you touch it.** A poster is finished when it is printed. A screen is used: people tap, type, scroll and zoom, and the design answers back. It also has to fit phones, tablets and wide monitors. This unit is about designing for that."},
   goals:[
     "Make a starting app screen in the Design Lab, to compare with at the end of the unit",
     "Name five ways screens differ from paper",
     "Explain user interface, user experience and usability in plain words",
     "Plan a dark version of a screen and check its contrast"
   ],
   learn:[
    {h:"From pages to screens", body:[
      {lead:"Everything you have learned about hierarchy, color, type and layout still counts on a screen. But a screen is also a tool that people use."},
      "Most people now read more on screens than on paper. Many designers spend most of their time on apps and websites. This unit shows what changes when the design can be touched.",
      {ol:["How screens differ from paper","Buttons and states","Forms","Navigation","Usability heuristics","Layout for phone and desktop","Accessibility in practice","Design systems and components","User testing: plan a small test","User testing: run it and use what you learn","Dark patterns and honest design","From design to code","Practice: redesign one app screen"]},
      "You can do almost everything on a phone, in the Design Lab and on paper. A few optional steps use Penpot, a free design tool in the browser that needs a computer."
    ]},
    {h:"Your starting screen", body:[
      "Before you learn anything new, redesign one screen. In lesson 13 you will do the same task again, and compare the two versions in the Design Lab by dragging a line across them. Don’t study first. Do what feels right to you today.",
      {lab:"design", tool:"poster", task:"d1u12-l1-s0", start:"screen-cluttered", textLabel:"Your brief", t:"Starting task: a booking screen",
       prompt:"Redesign the booking screen of Lantern Noodle Bar so that people can book a table quickly. Work quickly and don’t polish. Then save.",
       text:"**Starting task: a booking screen.**\n\nLantern Noodle Bar has a phone app. The owner, Mrs. Okafor, says: “People open this screen to book a table, but many tap the orange button, or give up.”\n\nThe lab opens the screen as it is now. It has a loud photo, a red “20% OFF” badge, three colored icons, a big orange “ORDER DELIVERY INSTEAD” button and a small gray **Reserve** button.\n\n**Keep:** the restaurant’s name, “Open today until 10 p.m. · 0.4 miles away”, the date, time and number of people, a **Reserve** button and a way to cancel.\n\n**You may** move, resize, recolor or delete anything else. A tap selects a shape; a second tap selects the words on it.\n\n**Your task:** make **Reserve** the part people notice and tap. Work quickly; you will redesign this screen again in lesson 13.",
       rubric:["Reserve is the clear focal point of the screen","The date, time and number of people are easy to find and read","Nothing else competes with Reserve: not the badge, the photo or another button","Reserve is at least 48 px tall and easy to reach with a thumb","All text shows ✓ for contrast in the lab","I saved my screen in the lab"]},
      "Keep your first version, even if you don’t like it. It shows where you started."
    ]},
    {h:"Five ways screens differ", body:[
      {fig:'<svg viewBox="0 0 340 236"><defs><marker id="m12a" viewBox="0 0 6 6" refX="3" refY="3" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L6 3 L0 6 Z"/></marker></defs><rect class="d-panel" x="20" y="16" width="120" height="166" stroke-width="2"/><rect class="d-inkf" x="34" y="32" width="92" height="16"/><rect class="d-soft" x="34" y="58" width="92" height="50" stroke-width="1.5"/><rect class="d-softf" x="34" y="118" width="92" height="6"/><rect class="d-softf" x="34" y="130" width="80" height="6"/><rect class="d-softf" x="34" y="142" width="88" height="6"/><rect class="d-softf" x="34" y="160" width="60" height="8"/><rect class="d-panel" x="196" y="10" width="100" height="180" rx="14" stroke-width="2"/><rect class="d-softf" x="206" y="26" width="80" height="12"/><rect class="d-soft" x="206" y="46" width="80" height="40" stroke-width="1.5"/><rect class="d-softf" x="206" y="94" width="70" height="6"/><rect class="d-softf" x="206" y="106" width="60" height="6"/><rect class="d-inkf" x="210" y="148" width="72" height="22" rx="11"/><circle class="d-gold" cx="262" cy="159" r="15" stroke-width="2" opacity="0.8"/><path class="d-ink" d="M314 64 V136" stroke-width="2" marker-start="url(#m12a)" marker-end="url(#m12a)"/><text x="80" y="208" text-anchor="middle" font-weight="bold">Paper</text><text x="80" y="226" text-anchor="middle" class="s">one size, finished</text><text x="246" y="208" text-anchor="middle" font-weight="bold">Screen</text><text x="246" y="226" text-anchor="middle" class="s">many sizes, tap, scroll</text></svg>', alt:"Left: a printed poster with a title, a picture and lines of text, labeled Paper, one size, finished. Right: a phone screen with a top bar, a picture, text and a dark button with a fingertip circle on it, and a two-headed arrow beside it for scrolling, labeled Screen, many sizes, tap, scroll.", cap:"A poster is finished when it is printed. A screen is used, and it changes."},
      "Screens differ from paper in five main ways. The first three are about the screen itself:",
      {list:[
        "**Light, not ink.** A screen sends out light in red, green and blue ({{color-models-rgb-cmyk|RGB}}, Unit 4). Colors glow, and they look different in bright sun, in a dark room and in **dark mode**.",
        "**The size is unknown.** The same screen may be seen on a small phone, a tablet or a wide monitor, and people zoom in. Unit 7 showed how layouts respond ({{responsive-layout-basics|responsive basics}}).",
        "**Pixels are not all the same.** Screen designs are measured in **[[css-pixel|CSS pixels]]**, a unit that stays about the same size to the eye on every device. A phone that is “390 px wide” may have 1,170 real dots across, three for each CSS pixel ([[pixel-density|pixel density]], Unit 6).",
      ]}
    ]},
    {h:"People act, and things change", body:[
      "The other two differences are about the people using the screen:",
      {list:[
        "**People act.** They tap, type, swipe, scroll and drag. Parts of the screen must show that they can be used.",
        "**Things change.** A button can be pressed, loading or turned off. A form can show an error. A list can be empty. Each of these moments needs a design."
      ]},
      {key:"A page is something you read. A screen is something you use, and every part of it may change."}
    ]},
    {h:"Interface words", body:[
      "Three words come up again and again in screen design. People mix them up, so here they are side by side.",
      {list:[
        "The **[[user-interface|user interface]] (UI)** is the part of a product that people see and touch: screens, buttons, menus, text and sounds.",
        "The **[[user-experience|user experience]] (UX)** is the whole experience of using a product, from finding it to getting help when something goes wrong. A beautiful interface can still give a bad experience if the booking fails.",
        "**[[usability|Usability]]** is how well specific people can reach their goals with a product. The international standard ISO 9241-11 describes it with three qualities: **effectiveness** (can they do it?), **efficiency** (how much time and effort does it take?) and **satisfaction** (how does it feel?)."
      ]},
      "Notice “specific people” and “their goals”. A screen is not usable in general. It is usable for someone, doing something, in a certain situation: a nurse on a night shift, a visitor in a noisy station, a grandparent with large text turned on.",
      {tip:"Every screen should answer one question at a glance: **what can I do here?** Usually there is one main action, like Reserve, Pay or Send. Unit 3’s {{visual-hierarchy-guide|hierarchy}} decides whether people see it."}
    ]},
    {h:"Scrolling and the fold", body:[
      "Newspapers are folded in half, so editors put the biggest story **above the fold**. Web designers borrowed the phrase: **[[above-the-fold|above the fold]]** is the part of a screen people see before they scroll.",
      "Two opposite mistakes are common:",
      {list:[
        "**“Nobody scrolls.”** This is a myth. Eye-tracking studies by the Nielsen Norman Group found that people do scroll when the top of the screen gives them a reason to.",
        "**“The top doesn’t matter.”** The same studies found that people still look most at what is at the top. The first screen decides whether they stay."
      ]},
      "So put the most important information and the main action where people find them without hunting. On a phone, a booking button may stay fixed at the bottom of the screen while the details scroll above it.",
      {warn:"There is no single fold. Its position changes with every screen size, every zoom level and every text-size setting."}
    ]},
    {h:"Paper and screen side by side", body:[
      {h:"Your turn 1"},
      "Find one thing that exists both on paper and on a screen. Examples: a restaurant menu and its ordering app, a bus timetable and the transport app, or a paper ticket and an e-ticket.",
      {ol:[
        "Look at both versions, or remember the paper one well.",
        "For each of the five differences in this lesson (light, size, pixels, people act, things change), write one sentence about what you see.",
        "Write one thing the paper version does better, and one thing the screen does better."
      ]},
      "An example answer is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Paper: the café’s printed menu. Screen: its ordering app.\nLight: the app’s photos glow; in the sun the gray prices were hard to read.\nSize: on my phone the menu is one long column; on the café’s tablet it is two columns.\nPixels: text that was small on the paper menu is bigger in the app.\nPeople act: I tap a dish to see allergens, and tap + to add it.\nThings change: the basket shows a number after I add a dish; a dish that has sold out turns gray.\nPaper is better: I can see the whole menu at once.\nThe screen is better: allergen details and sold-out dishes are always up to date.", label:"Example answer to Your turn 1"},
      "Your answers will be different. What matters is noticing that the screen version is used as well as read, and that it changes."
    ]},
    {h:"Dark mode and changing light", body:[
      "Most phones and computers now offer **[[dark-mode|dark mode]]**: light text on a dark background. Many people choose it at night or because bright screens tire their eyes. Some people with low vision find dark mode easier; others find light mode easier. That is why it is a choice.",
      "A good dark version is designed. Turning every color upside down is not enough:",
      {list:[
        "Use a very dark gray for the background rather than turning everything upside down. Photos and logos should stay as they are.",
        "Make surfaces such as bars and cards a little lighter than the background, so they still look separate.",
        "Make bright colors a little softer. A saturated blue that looks fine on white can glare on black.",
        "**Check contrast again.** A color that passes on white may fail on dark gray. Apple’s design guidelines, for example, ask designers to check minimum contrast in both light and dark appearances."
      ]},
      {ex:"Light: background #FFFFFF, text #222222, Reserve button #1F5F5B with white words (7.38 : 1).\nDark: background #121212, text #E8E8E8 (15.29 : 1), Reserve button #9AD1C9 with #121212 words (11.01 : 1).\nThe dark button is lighter, not darker: on a dark page, the light shape stands out.", label:"Worked example"}
    ]},
    {h:"Look at a real app", body:[
      {h:"Your turn 2"},
      "Take a screenshot of one screen in an app you use often: a shop, a bank, a map, a messaging app.",
      {ol:[
        "What is the **main action** on this screen? How do you know?",
        "Tap two or three things. What changes on the screen when you tap?",
        "Find your phone’s text size setting. It is usually under **Display** or **Accessibility**, called **Text size** or **Font size**. If your phone looks different, search the settings for “text size”. Make the text much bigger, open the app again and take a second screenshot.",
        "Compare the two screenshots. Did anything break, overlap or disappear? Then set the text size back."
      ]},
      "Common findings are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**What learners often find in Your turn 2.**",
      {list:[
        "The main action is usually the strongest color or the biggest shape on the screen, often at the bottom. On some screens there is no clear main action, and that makes the screen harder to use.",
        "Tapping often opens a new screen, shows a short message, or changes a color or an icon. Some taps show nothing at all, and that feels broken.",
        "With very large text, well-made apps let the text grow and move things down. Weaker apps cut words off with “…”, let text overlap, or keep the text small."
      ]},
      "If the app coped well with large text, someone designed it that way. Lesson 7 shows how."
    ]},
    {h:"Light and dark in the lab", body:[
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u12-l1-s3", start:"app-screen", textLabel:"Your brief", t:"Your turn 3: a light and a dark version",
       prompt:"Make a light and a dark version of the booking screen. Check the contrast of every text in both, save each one with a name, and compare them.",
       text:"**A light and a dark version.**\n\nThe lab opens Lantern Noodle Bar’s booking screen in its plain first form. You will save two versions and give each one a name. **Where the names go:** every version you save appears under **Saved versions**, below the page and the brief, with a small picture and a name box that says “Version 1”, “Version 2” and so on. Tap that box and type the name.\n\n1. **Light version first.** Select the **Reserve** pill and give it a dark **Fill**, such as #1F5F5B. Tap the pill again to select its word, and make the word white.\n2. Select the gray information line and make it darker, such as #555555. Do the same for the word **Cancel**: it is #9A9A9A, which shows ⚠. Make it #555555 too.\n3. Select each text block and check that it shows ✓ under **Color**. Tap **☆ Save**. Then scroll down to **Saved versions** and type **Light** in the new version’s name box.\n4. **Now the dark version.** Under **Page and grid**, set **Background** to a very dark gray, such as #121212. Make the top bar a little lighter than the page, such as #2A2A2A; its words stay white.\n5. Make the text light: #E8E8E8 for the name and details, #B0B0B0 for the information line and for Cancel.\n6. Make the Reserve pill a light color, such as #9AD1C9, with dark words (#121212).\n7. Select each text block and read the contrast line under **Color**. Every one should show ✓. The grid lines can tint a dark page; turn **Grid** off for a moment to judge the colors.\n8. Tap **☆ Save**, scroll down to **Saved versions**, and type **Dark** in the newest name box. Then, on one of the two versions, use **Compare with…** and choose the other.",
       rubric:["The light version’s Reserve button is dark with light words","The dark version’s background is a very dark gray, not pure black","The top bar is a little lighter than the dark page","Every text block shows ✓ for contrast in both versions","Reserve stands out most in both versions","I saved two versions named Light and Dark"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Light: page #FFFFFF. Top bar #3A3A3A with white words (11.37 : 1). Information line #555555 (7.46 : 1). Reserve pill #1F5F5B with white words (7.38 : 1). Cancel #555555.\nDark: page #121212. Top bar #2A2A2A. Name and details #E8E8E8 (15.29 : 1). Information line #B0B0B0 (8.64 : 1). Reserve pill #9AD1C9 with #121212 words (11.01 : 1). Cancel #B0B0B0.\nSquint test: in both versions, the Reserve pill is the strongest shape after the photo.", label:"Model answer to Your turn 3"},
      "Notice that the starting screen’s information line, #777777 on white, shows **4.48 (just under 4.5)**. It looks fine to many people, but it fails. The gray Reserve button fails too. Lesson 7 comes back to both."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Designing a screen like a printed poster","Show what people can do, and design what changes"],["Testing only on your own phone","Check a small phone, a wide screen and large text"],["Making dark mode by inverting every color","Choose dark grays, keep photos as they are, and recheck contrast"],["Hiding the main action far down a long screen","Put it where people find it without hunting"],["Believing that “nobody scrolls”","People scroll when the top shows there is more"]]}
    ]},
    {h:"Key words", body:[
      {terms:["user-interface","user-experience","usability","css-pixel","above-the-fold","dark-mode","pixel-density"]}
    ]}
   ],
   try:[
    {id:"d1u12-l1-x1", after:3, type:"sort", q:"Sort each feature: is it found only on screens, or on both paper and screens?", buckets:["Only on screens","On paper and screens"], items:[
      {t:"A button that looks pressed when you tap it", b:0, why:"Paper can’t react to a touch."},
      {t:"Text that the reader makes bigger in settings", b:0, why:"Screens let readers change the text size; paper doesn’t."},
      {t:"A layout that must fit many widths", b:0, why:"A printed page has one size."},
      {t:"A headline bigger than the body text", b:1, why:"Hierarchy by size works on both."},
      {t:"Text that needs enough contrast to read", b:1, why:"Contrast matters on paper and on screens."},
      {t:"A “Loading…” message", b:0, why:"Only something that changes over time can load."}
    ]},
    {id:"d1u12-l1-x2", after:2, type:"mcq", q:"A phone screen has 1,170 real dots across, but web pages treat it as 390 px wide. Why?", options:[
      {t:"Pages use CSS pixels; this phone has 3 dots for each", ok:true, why:"CSS pixels keep sizes about the same to the eye on every device."},
      {t:"The phone hides two-thirds of the page", why:"Nothing is hidden. Each CSS pixel is drawn with more dots."},
      {t:"390 is a mistake in the phone’s settings", why:"It is how screens are meant to work."},
      {t:"Web pages can only use one color for every three dots", why:"Each dot can show any color."}
    ]},
    {id:"d1u12-l1-x3", after:4, type:"match", q:"Match each word to what it means.", pairs:[["User interface (UI)","What people see and touch: screens, buttons, menus","The visible, touchable part."],["User experience (UX)","The whole experience, from finding the product to getting help","Much wider than the screens."],["Usability","How well specific people reach their goals with it","Measured for real people and real tasks."]]},
    {id:"d1u12-l1-x4", after:4, type:"mcq", q:"ISO 9241-11 describes usability with three qualities. Which list is it?", options:[
      {t:"Effectiveness, efficiency and satisfaction", ok:true, why:"Can people do it, with how much effort, and how does it feel?"},
      {t:"Color, type and layout", why:"These are design tools, not measures of usability."},
      {t:"Speed, price and size", why:"These are not the qualities in the standard."},
      {t:"Beauty, fashion and a strong, memorable brand", why:"A beautiful screen can still be hard to use."}
    ]},
    {id:"d1u12-l1-x5", after:5, type:"mcq", fig:'<svg viewBox="0 0 340 196"><text x="10" y="16" font-weight="bold">B</text><rect class="d-panel" x="30" y="24" width="110" height="150" rx="12" stroke-width="2"/><rect class="d-soft" x="40" y="36" width="90" height="56" stroke-width="1.5"/><rect class="d-softf" x="40" y="100" width="80" height="6"/><rect class="d-softf" x="40" y="112" width="90" height="6"/><rect class="d-softf" x="40" y="124" width="70" height="6"/><rect class="d-softf" x="40" y="136" width="86" height="6"/><rect class="d-softf" x="40" y="148" width="60" height="6"/><rect class="d-ink" x="40" y="184" width="90" height="10" rx="5" stroke-width="1.5" stroke-dasharray="4 3"/><text x="180" y="16" font-weight="bold">A</text><rect class="d-panel" x="200" y="24" width="110" height="150" rx="12" stroke-width="2"/><rect class="d-soft" x="210" y="36" width="90" height="40" stroke-width="1.5"/><rect class="d-softf" x="210" y="84" width="80" height="6"/><rect class="d-softf" x="210" y="96" width="90" height="6"/><rect class="d-softf" x="210" y="108" width="70" height="6"/><rect class="d-inkf" x="210" y="146" width="90" height="18" rx="9"/></svg>', alt:"Two phone screens. In B, a tall picture and many lines of text fill the screen, and the button is below the bottom edge, drawn as a dashed outline outside the phone. In A, the picture is smaller and a dark button is visible near the bottom of the screen.", q:"Both screens are for booking a table. Which one follows the advice in this lesson?", options:[
      {t:"A", ok:true, why:"The main action is on the first screen, where people find it without hunting."},
      {t:"B", why:"People do scroll, but here the main action is hidden below everything else."}
    ]},
    {id:"d1u12-l1-x6", after:8, type:"mcq", q:"An app adds a dark mode. Which step matters most before it is released?", options:[
      {t:"Check text contrast again on the dark colors", ok:true, why:"A color that passes on white may fail on dark gray."},
      {t:"Invert every color, including photos", why:"Inverted photos look wrong; a dark mode is designed, not inverted."},
      {t:"Make the dark mode the only mode", why:"Some people read light mode more easily. It should be a choice."},
      {t:"Use the brightest, most saturated colors you can find for buttons", why:"Very saturated colors can glare on a dark background."}
    ]},
    {id:"d1u12-l1-x7", after:4, type:"mcq", fig:'<svg viewBox="0 0 340 150"><text x="10" y="16" font-weight="bold">B</text><rect class="d-panel" x="30" y="24" width="110" height="120" rx="12" stroke-width="2"/><rect class="d-softf" x="40" y="38" width="80" height="8"/><rect class="d-gold" x="40" y="66" width="90" height="18" rx="9" stroke-width="1.5"/><rect class="d-rose" x="40" y="90" width="90" height="18" rx="9" stroke-width="1.5"/><rect class="d-sage" x="40" y="114" width="90" height="18" rx="9" stroke-width="1.5"/><text x="180" y="16" font-weight="bold">A</text><rect class="d-panel" x="200" y="24" width="110" height="120" rx="12" stroke-width="2"/><rect class="d-softf" x="210" y="38" width="80" height="8"/><rect class="d-inkf" x="210" y="92" width="90" height="20" rx="10"/><rect class="d-softf" x="230" y="122" width="50" height="5"/></svg>', alt:"Two phone screens. B has three buttons of equal size in three different colors. A has one dark button and, under it, a small plain text link.", q:"Which screen answers “what can I do here?” at a glance?", options:[
      {t:"A", ok:true, why:"One strong main action, with a quieter second choice under it."},
      {t:"B", why:"Three equal buttons compete, so people must read all three to choose."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Screens in your day", how:["For one day, notice three screens you use: an app, a ticket machine, a website.","For each one, write its main action and whether you found it at once."]},
     {t:"Text size test", how:["Turn up the text size on your phone for one hour.","Note which apps handle it well and which break. Then set it back if you like."]},
     {t:"Reflect", how:["Which of the five differences surprised you most?","Did you find any screen that still behaves like a printed page?"]}
   ], proof:"A saved starting screen, your paper-and-screen notes, two screenshots at different text sizes, and two saved versions named Light and Dark."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.4 “Organizational Principles”", note:"Optional. Its parts on hierarchy and grouping apply to screens too."}],
   sources:[
     {t:"Apple Human Interface Guidelines: Accessibility (contrast in light and dark appearances)", url:"https://developer.apple.com/design/human-interface-guidelines/accessibility"},
     {t:"W3C: Understanding Success Criterion 1.4.10 Reflow (CSS pixels)", url:"https://www.w3.org/WAI/WCAG22/Understanding/reflow.html"},
     {t:"Nielsen Norman Group: The Fold Manifesto (Schade, 2015)", url:"https://nngroup.com/articles/page-fold-manifesto"}
   ]
  },
  /* ===================== LESSON 2 · Buttons and states ===================== */
  {id:"d1u12-l2", title:"Buttons and states", minutes:75,
   hook:{q:"You tap a “Pay” button and nothing seems to happen for three seconds. What do most people do next?", options:["Tap it again, maybe several times","Wait calmly, because they trust the app","Close the app at once"], answer:0,
     reveal:"**They tap again.** With no sign that anything is happening, people assume the tap didn’t work. In a shop app that can mean paying twice. A button must show that it was pressed and that something is happening. This lesson is about buttons: how people know what to tap, what the words should say, and how a button changes."},
   goals:[
     "Explain affordances and signifiers, and make buttons look tappable",
     "Give a screen one primary button and quieter secondary buttons",
     "Write button labels that say what will happen",
     "Design the states of a button and size it for fingers"
   ],
   learn:[
    {h:"What looks tappable?", body:[
      {lead:"On paper, nothing can be pressed. On a screen, people must guess what can be pressed from how it looks."},
      "The psychologist James J. Gibson used the word **[[affordance|affordance]]** for what an object lets you do: a chair affords sitting, a handle affords pulling. The designer Don Norman brought the word into design in *The Design of Everyday Things* (first published in 1988). Later, in a 2008 essay and in the revised edition of the book (2013), he stressed a second word, **[[signifier|signifier]]**: the visible sign that tells people what they can do. A flat plate on a door is a signifier for “push”.",
      "On screens, almost everything could be tapped, so signifiers do all the work. Common signifiers for a button are:",
      {list:[
        "a **shape** around the words: a filled box or pill, or an outline;",
        "a **label** that is a verb: Reserve, Send, Pay;",
        "a **position** where buttons usually are, such as the bottom of a phone screen;",
        "**consistency**: buttons on every screen look alike, and nothing else looks like them."
      ]},
      "Unit 2 described **[[flat-design|flat design]]**. When it went too far, buttons became plain words with no shape, and people had to guess. Eye-tracking studies by the Nielsen Norman Group (2017) found that flat links and buttons with weak signifiers got less attention, and people took longer to find what they could click. A button doesn’t need shadows, but it needs a clear shape."
    ]},
    {h:"Primary, secondary and text buttons", body:[
      {fig:'<svg viewBox="0 0 340 196"><rect class="d-inkf" x="14" y="14" width="196" height="44" rx="22"/><text class="d-panel" stroke-width="0" x="112" y="41" text-anchor="middle" font-weight="bold">Reserve table</text><rect class="d-panel" x="14" y="76" width="196" height="44" rx="22" stroke-width="2.5"/><text x="112" y="103" text-anchor="middle" font-weight="bold">Change time</text><text x="112" y="158" text-anchor="middle" font-weight="bold">Back</text><path class="d-ink" d="M94 164 H130" stroke-width="1.5"/><text x="224" y="34" font-weight="bold">Primary</text><text x="224" y="50" class="s">the main action</text><text x="224" y="96" font-weight="bold">Secondary</text><text x="224" y="112" class="s">another choice</text><text x="224" y="154" font-weight="bold">Text button</text><text x="224" y="170" class="s">a small, quiet choice</text></svg>', alt:"Three buttons stacked. A dark filled pill with the words Reserve table, labeled Primary, the main action. An outlined pill with the words Change time, labeled Secondary, another choice. The word Back with a thin underline, labeled Text button, a small, quiet choice.", cap:"A button hierarchy: one strong primary button, quieter choices around it."},
      "Buttons need hierarchy, like text. Most design systems use three or four levels:",
      {list:[
        "A **[[primary-button|primary button]]** is filled with a strong color. It is the main action of the screen: Reserve, Pay, Send. Use **one** per screen or per area. Two primary buttons compete, and people slow down to choose.",
        "A **[[secondary-button|secondary button]]** is outlined or lightly tinted: Change time, Add a note. It is clearly a button, but quieter.",
        "A **text button** is a word or two, often in the link color: Back, Skip, Learn more. It is for small or rare choices.",
        "A **destructive** action, such as Delete account, often uses red and a clear label. It is rarely the primary button, and it usually asks people to confirm."
      ]},
      "Unit 3 called this {{contrast-and-emphasis|emphasis}}: one focal point, with everything else in its place."
    ]},
    {h:"Labels that say what happens", body:[
      "A button label is a promise. People should know what will happen **before** they tap.",
      {table:[["Weak label","Stronger label","Why"],["OK","Delete 3 photos","Says what OK will do"],["Submit","Send my application","Names the action and the thing"],["Continue","Pay $24.50","Warns that money will move"],["Click here","Download the timetable","Works for screen readers, which can list links alone"]]},
      {list:[
        "Start with a **verb**, then add the object if it helps: “Book table”, “Save address”.",
        "Keep it short: usually one to three words. On a phone, long labels wrap onto two lines.",
        "Use the same word on the button and on the screen that follows: if the button says “Reserve”, the next screen says “Reserved”, not “Order complete”."
      ]}
    ]},
    {h:"Rewrite six labels", body:[
      {h:"Your turn 1"},
      "Rewrite each button label so that it says what will happen. Write your answers on paper or in your notes.",
      {ol:[
        "A library-card form ends with a button: **Submit**.",
        "A message asks “Delete these 3 photos?” with two buttons: **OK** and **Cancel**.",
        "A bike-share app shows a bike on a map with a button: **Go**.",
        "The last step of a checkout, where the card is charged: **Continue**.",
        "A message on a page that people often leave half-filled: “You have unsaved changes.” Buttons: **Yes** and **No**.",
        "A news page with a link at the end of a paragraph: **Click here**."
      ]},
      "Model answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"1 Submit → Get my library card\n2 OK / Cancel → Delete photos / Keep photos\n3 Go → Unlock this bike\n4 Continue → Pay $18.00 (the real amount)\n5 Yes / No → Keep editing / Leave without saving\n6 Click here → Read the full report", label:"Model answers to Your turn 1"},
      "In number 2, both buttons now make sense without the question. A person who reads only the buttons, which many people do, can still choose safely. In number 4, the amount on the button prevents surprises."
    ]},
    {h:"Buttons change: states", body:[
      "A button is not one picture. It is a small set of pictures, one for each **[[interface-state|state]]**. The six most common are:",
      {fig:'<svg viewBox="0 0 340 208"><rect class="d-inkf" x="14" y="14" width="96" height="36" rx="18"/><text class="d-panel" stroke-width="0" x="62" y="37" text-anchor="middle" font-weight="bold">Reserve</text><text x="62" y="68" text-anchor="middle" class="s">default</text><rect class="d-inkf" x="122" y="14" width="96" height="36" rx="18" opacity="0.8"/><text class="d-panel" stroke-width="0" x="170" y="37" text-anchor="middle" font-weight="bold">Reserve</text><path class="d-ink" d="M198 40 l8 8 l-3 1 l2 5 l-2 1 l-2 -5 l-3 2 Z" stroke-width="1.2"/><text x="170" y="68" text-anchor="middle" class="s">hover (mouse)</text><rect class="d-inkf" x="234" y="18" width="88" height="30" rx="15"/><text class="d-panel" stroke-width="0" x="278" y="38" text-anchor="middle" font-weight="bold">Reserve</text><text x="278" y="68" text-anchor="middle" class="s">pressed</text><rect class="d-ink" x="8" y="96" width="108" height="48" rx="24" stroke-width="2.5"/><rect class="d-inkf" x="14" y="102" width="96" height="36" rx="18"/><text class="d-panel" stroke-width="0" x="62" y="125" text-anchor="middle" font-weight="bold">Reserve</text><text x="62" y="162" text-anchor="middle" class="s">focus (keyboard)</text><rect class="d-inkf" x="122" y="102" width="96" height="36" rx="18"/><circle class="d-panel" stroke-width="0" cx="156" cy="120" r="4"/><circle class="d-panel" stroke-width="0" cx="170" cy="120" r="4"/><circle class="d-panel" stroke-width="0" cx="184" cy="120" r="4"/><text x="170" y="162" text-anchor="middle" class="s">loading</text><rect class="d-softf" x="230" y="102" width="96" height="36" rx="18" opacity="0.35"/><text x="278" y="125" text-anchor="middle" class="s">Reserve</text><text x="278" y="162" text-anchor="middle" class="s">disabled</text><text x="170" y="196" text-anchor="middle" class="s">Each state needs its own design.</text></svg>', alt:"Six versions of a Reserve button. Default: a dark pill. Hover: slightly lighter, with a mouse pointer on it. Pressed: a little smaller. Focus: the pill with a ring around it. Loading: the pill with three dots instead of the word. Disabled: a faded pale pill with gray words.", cap:"One button, six states."},
      {list:[
        "**Default:** how it looks when nothing is happening.",
        "**[[hover-state|Hover]]:** a small change when a mouse pointer is over it. Phones and tablets have no hover, so never hide important information in a hover.",
        "**Pressed:** a quick change, such as darker or slightly smaller, the moment it is tapped.",
        "**Focus:** a clear ring when someone reaches it with the Tab key or a switch device. This **[[focus-indicator|focus indicator]]** is required by WCAG 2.2 (Success Criterion 2.4.7, level AA). Never remove it to make a design look cleaner.",
        "**Loading:** a spinner or dots, and the button can’t be pressed twice. This answers the hook’s problem.",
        "**[[disabled-state|Disabled]]:** faded, and nothing happens on a tap. Use it with care: people can’t tell **why** it is disabled. Often it is better to keep the button active and explain what is missing when they tap."
      ]}
    ]},
    {h:"Size and space for fingers", body:[
      "A mouse pointer is one pixel wide. A fingertip is much bigger, and it covers what it touches. So buttons on touch screens need room.",
      {table:[["Guideline","Minimum size"],["WCAG 2.2, 2.5.8 Target Size (Minimum), level AA","24 × 24 CSS px, or enough space around a smaller target"],["WCAG 2.2, 2.5.5 Target Size (Enhanced), level AAA","44 × 44 CSS px"],["Apple Human Interface Guidelines (iPhone)","44 × 44 pt by default"],["Android accessibility help (Material)","48 × 48 dp, with about 8 dp between targets"]]},
      "Points (pt) on Apple devices and dp on Android work like CSS pixels: they are about the same size to the eye on every screen. WCAG is the standard that many accessibility laws point to. The platform numbers are what most app designers aim for.",
      "The **[[target-size|target]]** can be bigger than what you see. A small icon can be inside an invisible 48 × 48 tap area. And space between targets matters as much as size: two small buttons with no gap invite wrong taps.",
      "There is also a law of movement behind this. In 1954 the psychologist Paul Fitts showed that the time to reach a target depends on its **distance** and its **size**: big, close targets are quicker to hit. This is called **[[fitts-law|Fitts’s law]]**. It is why the main button is large and near the thumb, and why a dangerous button should not be right next to it."
    ]},
    {h:"A clear Reserve button", body:[
      {h:"Your turn 2"},
      {lab:"design", tool:"poster", task:"d1u12-l2-s2", start:"app-screen", textLabel:"Your brief", t:"Your turn 2: a clear primary button",
       prompt:"Make Reserve a clear primary button with a label that says what happens, and turn Cancel into a quieter button that is still easy to tap. Then save.",
       text:"**A clear primary button.**\n\nThe lab opens Lantern Noodle Bar’s booking screen. Its gray Reserve button looks switched off, and Cancel is a small gray word.\n\n1. Make sure **Grid** is on. Select the **Reserve** pill. Give it a strong **Fill**, such as #1F5F5B, and a **Height** of 56.\n2. Tap the pill again to select its word. Change the words to **Reserve table**, make them white, and set **Weight** to 600 and **Size** to 18. Check that the contrast line shows ✓.\n3. **Make room.** Reserve is at Y 740, so a second button under it would run off the bottom of the screen. Drag the Reserve pill up until its **Y** is 680; its word moves with it. (Typing **Y** 680 for the pill works too: its word moves with it, to Y 696.)\n4. **A second button:** tap **＋ Shape**, choose **Pill**, and set X 20, Y 748, **Width** 350, **Height** 48, with a pale **Fill** such as #E7F2F1. That leaves 12 px between the two pills and 48 px free at the bottom of the screen.\n5. Select the word **Cancel** and change it to **Back**, because nothing has been booked yet. Make it #1F5F5B, **Weight** 600, **Size** 16, and type **Y** 762 so that it is centered on the pale pill. (New shapes go behind text, so the word stays on top.)\n6. Run the **Squint test**. Reserve table should be the strongest button. Save.",
       rubric:["There is one primary button, and it is filled with a strong color","The label says what will happen (Reserve table)","Reserve is at least 48 px tall","The second button is quieter but still clearly a button","The two buttons have at least 8 px between them","Both labels show ✓ for contrast"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Reserve: pill moved up to X 20, Y 680, 350 × 56, Fill #1F5F5B. Words “Reserve table”, Inter 600, 18 px, #FFFFFF, centered at Y 696 (7.38 : 1 ✓).\nBack: pill X 20, Y 748, 350 × 48, Fill #E7F2F1. Words “Back”, Inter 600, 16 px, #1F5F5B, centered at Y 762 (6.45 : 1 ✓).\nGap between the two pills: 12 px.\nThe bottom 48 px of the screen stay empty, so neither button is too close to the edge.\nSquint test: the dark Reserve pill is the strongest shape after the photo.", label:"Model answer to Your turn 2"},
      "The pale Back pill is clearly a button but much quieter than Reserve. Its color is only 1.14 : 1 against the white page; that is fine, because the word Back already shows that it is a button (lesson 7 explains the rule). Some designers would make Back a plain text button instead; that is fine too, as long as its tap area is still about 44 px tall."
    ]},
    {h:"Draw the states", body:[
      {h:"Your turn 3"},
      "On paper, draw your Reserve table button **five times**, one under another, about 6 cm wide. Draw it as it looks when it is:",
      {ol:[
        "**default**;",
        "**pressed**;",
        "**focused** with a keyboard;",
        "**loading** after the tap;",
        "**disabled**, because no time is chosen yet."
      ]},
      "Next to each drawing, write in a few words what changed and why. Then add one more line: what should the screen say when the booking is done? Photograph the page.",
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"1 Default: dark teal pill, white words “Reserve table”.\n2 Pressed: a slightly darker teal for a moment, so the tap feels real.\n3 Focus: the same pill with a 3-px dark ring 2 px outside it, visible on the white page.\n4 Loading: the words become “Reserving…” with three dots; a second tap does nothing.\n5 Disabled: pale gray pill, gray words. Under it, a line of text: “Choose a time to reserve.”\nAfter: a new screen with a check mark and “Table reserved for Friday, June 12 at 7:30 p.m.”", label:"Model answer to Your turn 3"},
      "The line under the disabled button explains **why** it can’t be pressed. Without it, people tap again and again. The last line closes the loop: people need to see that the action worked. Lesson 5 calls this visibility of system status."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Buttons that look like plain text","Give buttons a clear shape"],["Two or three primary buttons on one screen","One primary button; quieter buttons for other choices"],["Labels like OK, Submit or Click here","A verb that says what will happen"],["No pressed or loading state","Show at once that the tap worked"],["Removing the focus ring because it looks untidy","Design a focus ring that fits the style"],["Small icons placed edge to edge","Targets of 44–48 px, with space between them"]]}
    ]},
    {h:"Key words", body:[
      {terms:["affordance","signifier","primary-button","interface-state","focus-indicator","target-size","fitts-law"]},
      "Read more: [Understanding Success Criterion 2.5.8 Target Size (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) from W3C."
    ]}
   ],
   try:[
    {id:"d1u12-l2-x1", after:0, type:"mcq", q:"In Don Norman’s terms, what is a signifier?", options:[
      {t:"A visible sign that tells people what they can do", ok:true, why:"For example, a filled shape around a verb says “tap me”."},
      {t:"Everything an object lets you do, whether you can see it or not", why:"That is closer to an affordance."},
      {t:"The brand color of an app", why:"A color can be part of a signifier, but that is not the meaning."},
      {t:"A sound that plays after a tap", why:"That is feedback after the action, not a sign before it."}
    ]},
    {id:"d1u12-l2-x2", after:0, type:"mcq", fig:'<svg viewBox="0 0 340 110"><text x="10" y="18" font-weight="bold">A</text><rect class="d-panel" x="10" y="26" width="150" height="74" rx="8" stroke-width="1.5"/><text x="85" y="68" text-anchor="middle" class="s">Reserve</text><text x="180" y="18" font-weight="bold">B</text><rect class="d-panel" x="180" y="26" width="150" height="74" rx="8" stroke-width="1.5"/><rect class="d-inkf" x="196" y="46" width="118" height="34" rx="17"/><text class="d-panel" stroke-width="0" x="255" y="68" text-anchor="middle" font-weight="bold">Reserve</text></svg>', alt:"A: the word Reserve in small gray letters, with nothing around it. B: the word Reserve in bold light letters on a dark filled pill.", q:"Which one will more people recognize as a button?", options:[
      {t:"A", why:"A plain gray word looks like a caption or a label, not a button."},
      {t:"B", ok:true, why:"The filled shape is a signifier: it says “this can be pressed”."}
    ]},
    {id:"d1u12-l2-x3", after:1, type:"sort", q:"A payment screen has these actions. Which one should be the primary button?", buckets:["Primary button","Secondary or text button"], items:[
      {t:"Pay $24.50", b:0, why:"It is the main action of the screen."},
      {t:"Change payment card", b:1, why:"Useful, but a side choice."},
      {t:"Add a discount code", b:1, why:"Only some people need it."},
      {t:"Back to basket", b:1, why:"A way out; quieter, but easy to find."},
      {t:"Read the terms", b:1, why:"A small text link."}
    ]},
    {id:"d1u12-l2-x4", after:2, type:"mcq", q:"A message asks: “Remove Daniyar from the group?” Which pair of buttons is clearest?", options:[
      {t:"Remove Daniyar / Keep in group", ok:true, why:"Each button says what it does, even without reading the question."},
      {t:"OK / Cancel", why:"People must read the question to know what OK does."},
      {t:"Yes / No", why:"Yes and No only make sense together with the question."},
      {t:"Continue / Go back to the previous screen", why:"Neither label says what happens to Daniyar."}
    ]},
    {id:"d1u12-l2-x5", after:5, type:"match", q:"Match each button state to its job.", pairs:[["Pressed","Shows at once that the tap was felt","A quick change the moment it is tapped."],["Loading","Shows that something is happening and stops a second tap","The answer to the double-payment problem."],["Focus","Shows where the keyboard is","Required by WCAG 2.4.7."],["Disabled","Shows that the action is not available yet","Best with a note saying why."]]},
    {id:"d1u12-l2-x6", after:6, type:"mcq", q:"What is the minimum target size in WCAG 2.2 Success Criterion 2.5.8, level AA?", options:[
      {t:"24 × 24 CSS px, or enough spacing", ok:true, why:"44 × 44 is the stricter AAA rule, 2.5.5."},
      {t:"44 × 44 CSS px for every target on every page", why:"That is 2.5.5 Target Size (Enhanced), level AAA."},
      {t:"48 × 48 dp", why:"That is Android’s accessibility advice, not WCAG."},
      {t:"There is no size rule in WCAG", why:"WCAG 2.2 added 2.5.8 in 2023."}
    ]},
    {id:"d1u12-l2-x7", after:6, type:"mcq", fig:'<svg viewBox="0 0 340 120"><text x="10" y="18" font-weight="bold">B</text><rect class="d-panel" x="10" y="26" width="150" height="86" rx="8" stroke-width="1.5"/><rect class="d-inkf" x="40" y="58" width="20" height="20" rx="3"/><rect class="d-inkf" x="60" y="58" width="20" height="20" rx="3" opacity="0.6"/><rect class="d-inkf" x="80" y="58" width="20" height="20" rx="3"/><rect class="d-inkf" x="100" y="58" width="20" height="20" rx="3" opacity="0.6"/><text x="180" y="18" font-weight="bold">A</text><rect class="d-panel" x="180" y="26" width="150" height="86" rx="8" stroke-width="1.5"/><rect class="d-soft" x="190" y="46" width="40" height="40" rx="4" stroke-width="1" stroke-dasharray="3 3"/><rect class="d-soft" x="236" y="46" width="40" height="40" rx="4" stroke-width="1" stroke-dasharray="3 3"/><rect class="d-soft" x="282" y="46" width="40" height="40" rx="4" stroke-width="1" stroke-dasharray="3 3"/><rect class="d-inkf" x="200" y="56" width="20" height="20" rx="3"/><rect class="d-inkf" x="246" y="56" width="20" height="20" rx="3"/><rect class="d-inkf" x="292" y="56" width="20" height="20" rx="3"/></svg>', alt:"B: four small square icon buttons touching each other in a row. A: three small icons, each inside a larger dashed tap area, with gaps between the areas.", q:"Which row of icon buttons is easier to tap correctly?", options:[
      {t:"A", ok:true, why:"Each small icon has a bigger tap area, and the areas don’t touch."},
      {t:"B", why:"Small targets with no gaps invite wrong taps."}
    ]},
    {id:"d1u12-l2-x8", after:6, type:"mcq", q:"According to Fitts’s law, which change makes a button quicker to tap?", options:[
      {t:"Making it bigger and closer to the thumb", ok:true, why:"Time to reach a target depends on its distance and its size."},
      {t:"Giving it a brighter color", why:"Color helps people notice it, but Fitts’s law is about distance and size."},
      {t:"Making the label longer", why:"Longer words don’t make it quicker to reach."},
      {t:"Moving it up into a top corner of a big phone", why:"That is usually farther from the thumb."}
    ]}
   ],
   apply:{intro:"Use this lesson this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Button hunt", how:["In two apps you use, find a screen with more than one button.","Which is the primary button? Is there only one? Do the labels say what will happen?"]},
     {t:"States in the wild", how:["Tap a button that takes a moment, such as Send or Pay.","What did the button do while you waited? Was it clear that the tap worked?"]},
     {t:"Reflect", how:["Which weak label annoys you most in real life?","Write the label you would use instead."]}
   ], proof:"Six rewritten labels, a saved screen with a clear Reserve table button, and a photo of your five button states."},
   read:[{book:"mdn", where:"Structuring content with HTML → “Forms and buttons in HTML”", note:"Optional. Shows how buttons are built on the web, and why a real button element works with a keyboard."}],
   sources:[
     {t:"W3C: Understanding SC 2.5.8 Target Size (Minimum)", url:"https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html"},
     {t:"W3C: Understanding SC 2.5.5 Target Size (Enhanced)", url:"https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html"},
     {t:"Apple Human Interface Guidelines: Accessibility (control sizes)", url:"https://developer.apple.com/design/human-interface-guidelines/accessibility"},
     {t:"Android Accessibility Help: Touch target size", url:"https://support.google.com/accessibility/android/answer/7101858"}
   ]
  },
  /* ===================== LESSON 3 · Forms ===================== */
  {id:"d1u12-l3", title:"Forms", minutes:75,
   hook:{q:"A sign-up form has no labels. Each box only shows gray words inside it, like “Email” and “Phone”. What goes wrong once you start typing?", options:["The gray words disappear, so you can forget what the box wanted","Nothing: the gray words stay forever","The form fills itself in"], answer:0,
     reveal:"**The hint disappears.** The gray text, called a placeholder, vanishes as soon as you type. If you look away, or need to check your answers, nothing tells you what each box was for. Forms are where many screens fail. This lesson shows the parts that make them work."},
   goals:[
     "Design form fields with visible labels, hints and helpful error messages",
     "Choose the right control for a question: text field, radio buttons, checkboxes, a list or a switch",
     "Give every field an edge that people can see",
     "Check a real form against a short list"
   ],
   learn:[
    {h:"A form is a conversation", body:[
      {lead:"Every form asks people questions. A good form asks only what it needs, in an order that makes sense, and listens to the answers."},
      {list:[
        "**Ask less.** Every extra question costs time and makes some people give up. Ask for a phone number only if you will really call.",
        "**One column.** Put fields one under another. People read down the page and don’t miss a field hidden at the side.",
        "**Group** related questions under small headings, such as “Your details” and “Delivery”.",
        "**Never ask twice.** WCAG 2.2 added Success Criterion 3.3.7 Redundant Entry (level A): information people already gave in the same process should be filled in for them, or offered for them to select."
      ]},
      "Making with Code shows how forms are built in HTML ({{html-forms|forms}}). Here you design how they look and behave."
    ]},
    {h:"Labels, hints and placeholders", body:[
      {fig:'<svg viewBox="0 0 340 232"><text x="10" y="18" font-weight="bold">A</text><rect class="d-panel" x="10" y="28" width="150" height="34" rx="4" stroke-width="1.5"/><text x="20" y="50">ana@example.co</text><rect class="d-panel" x="10" y="74" width="150" height="34" rx="4" stroke-width="1.5"/><text x="20" y="96" class="s">Phone number</text><text x="10" y="132" class="s">The first label</text><text x="10" y="148" class="s">has gone.</text><text x="180" y="18" font-weight="bold">B</text><text x="180" y="40" font-weight="bold">Email</text><rect class="d-panel" x="180" y="48" width="150" height="34" rx="4" stroke-width="1.5"/><text x="190" y="70">ana@example.co</text><text x="180" y="106" font-weight="bold">Phone</text><text x="180" y="122" class="s">Only if we need to call</text><rect class="d-panel" x="180" y="130" width="150" height="34" rx="4" stroke-width="1.5"/><text x="180" y="194" class="s">Labels stay visible</text><text x="180" y="210" class="s">while you type.</text></svg>', alt:"Two forms. A: two boxes with no labels; the first box has an email address typed in it, the second shows the gray placeholder Phone number. A note says the first label has gone. B: bold labels Email and Phone above each box, a small hint under Phone saying Only if we need to call, and a note saying labels stay visible while you type.", cap:"A: placeholders as labels. B: labels above the fields, with a hint."},
      {list:[
        "A **label** names the field. Put it **above** the field, where it stays visible while people type. WCAG 2.2 Success Criterion 3.3.2 Labels or Instructions (level A) asks for labels or instructions where people enter information.",
        "A **[[hint-text|hint]]** is a short line that helps people answer: “Only if we need to call”, “As it appears on your card”. Put it between the label and the field, where people see it before they type. In code, it is linked to the field so that screen readers read it too.",
        "A **[[placeholder-text|placeholder]]** is gray text inside an empty field. It disappears when people type, it is often too pale to read, and an empty field with placeholder text can look already filled in. Use it, if at all, for a short example, never instead of a label."
      ]},
      {tip:"Tapping a label should put the cursor in its field. In HTML this comes from the [[label-element|label element]]. It also makes the target bigger."}
    ]},
    {h:"Choose the right control", body:[
      "Each kind of question has a control that fits it. A control is any part of a form people fill in or operate ([[form-control|form control]]).",
      {table:[["Question","Control"],["Free text: a name, an address, a note","Text field (a bigger box for longer text)"],["One answer from a few choices, all visible","**[[radio-button|Radio buttons]]**: round, only one can be chosen"],["Any number of answers from a few choices","**Checkboxes**: square, each one on or off"],["One answer from a long list, such as a country","A list that opens (drop-down), ideally with search"],["A setting that works at once, such as dark mode","A **[[toggle-switch|switch]]**: on or off, no Save button"],["A small number, such as people at a table","A field with − and + buttons"]]},
      "When there are only two to five choices, show them all as radio buttons. A drop-down hides them behind an extra tap. A single checkbox should say what happens when it is ticked: “Email me the receipt”, not “Email”."
    ]},
    {h:"Sketch a form", body:[
      {h:"Your turn 1"},
      "Sketch, on paper, a phone form for a **community library card**. It needs:",
      {list:[
        "the person’s full name and email address;",
        "the type of card: adult, child or student;",
        "the topics they want news about: events, new books, courses (any number, or none);",
        "whether they want reminders by text message;",
        "a button to finish."
      ]},
      {ol:[
        "Choose a control for each question and draw it, with a label above it.",
        "Add one hint where it helps.",
        "Write the button label.",
        "Photograph your sketch."
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Heading: Get a library card\nFull name: text field\nEmail: text field. Hint: “We send your card number here.”\nCard type: three radio buttons: Adult, Child (under 16), Student\nNews about (choose any): three checkboxes: Events, New books, Courses, all unticked\nText reminders: a switch, “Text me when books are due”, off at first. A phone number field appears only if it is turned on.\nButton: Get my library card", label:"Model answer to Your turn 1"},
      "Notice three choices in the model. The card type uses radio buttons, because there are only three choices and only one is allowed. The topics use checkboxes, unticked, because people choose freely. And the phone number is asked for only when it is needed."
    ]},
    {h:"Errors that help", body:[
      "People make mistakes in forms. Good forms help them fix the mistakes quickly.",
      {fig:'<svg viewBox="0 0 340 190"><text x="10" y="18" font-weight="bold">A</text><text x="10" y="38" class="s">Error: invalid input</text><rect class="d-rose" x="10" y="64" width="150" height="34" rx="4" stroke-width="2"/><text x="20" y="86">ana.example.com</text><text x="10" y="126" class="s">What is wrong?</text><text x="10" y="142" class="s">How do I fix it?</text><text x="180" y="18" font-weight="bold">B</text><text x="180" y="40" font-weight="bold">Email</text><rect class="d-rose" x="180" y="48" width="150" height="34" rx="4" stroke-width="2"/><text x="190" y="70">ana.example.com</text><path class="d-rose" d="M188 96 L196 110 H180 Z" stroke-width="1.5"/><text x="202" y="108">Add an @, like</text><text x="202" y="124">name@example.com</text><text x="180" y="160" class="s">Next to the field, says</text><text x="180" y="176" class="s">how to fix it, not only red.</text></svg>', alt:"Two forms with the same wrong email address. A: a red-outlined box and, at the top of the form, the words Error: invalid input. B: a label Email, the red-outlined box, and directly under it a small warning triangle and the words Add an @, like name@example.com.", cap:"A: the error says nothing useful. B: it is next to the field and says how to fix it."},
      {list:[
        "Put the **[[form-error-message|error message]]** next to the field it is about, and say how to fix it: “Add an @, like name@example.com”, not “Invalid input”. WCAG 2.2 asks for errors to be described in text (3.3.1, level A) and, where possible, for a suggestion (3.3.3, level AA).",
        "**Never use color alone.** A red outline is invisible to some people with color vision deficiency (Unit 4). Add words and an icon.",
        "**Keep what people typed.** Never empty the form because one field is wrong.",
        "**Check at the right time.** **[[inline-validation|Inline validation]]** checks a field when people leave it, so they can fix it at once. Don’t shout “Invalid!” while they are still typing.",
        "Write calmly, and don’t blame: “Enter a date after today”, not “You entered an illegal date”."
      ]}
    ]},
    {h:"Where to type: fields people can see", body:[
      "A label says what goes in a field. The field’s own edge says **where** to type.",
      {list:[
        "Give each field a visible edge: a full border, or a line along the bottom. When that edge is what shows that the field is there, WCAG 2.2 Success Criterion 1.4.11 Non-text Contrast (level AA) asks for at least **3 : 1** between it and the colors next to it.",
        "A very pale border, such as #DDDDDD on white (1.36 : 1), fails. A mid-gray such as #767676 (4.54 : 1) passes.",
        "A field shown only by a pale background, with no line, usually fails too: #F4F4F4 on white is about 1.1 : 1.",
        "Make fields tall enough to tap, about 44–48 px, like buttons (lesson 2)."
      ]}
    ]},
    {h:"A field in the lab", body:[
      {h:"Your turn 2"},
      {lab:"design", tool:"poster", task:"d1u12-l3-s1", start:"app-screen", textLabel:"Your brief", t:"Your turn 2: a field with a hint and an error",
       prompt:"Add a “Name for the booking” field to the booking screen, with a label, a hint, a clear edge and a helpful error message. Then save.",
       text:"**A field with a hint and an error.**\n\nLantern Noodle Bar needs a name for each booking. Add a field for it between the details and Reserve. There is already room there.\n\n1. Make sure **Grid** is on.\n2. **Label:** tap **＋ Text** and type **Name for the booking**. Set **X** 20, **Y** 516, **Width** 350, **Size** 15, **Weight** 600, color #222222.\n3. **Hint:** add another text: **So the staff can find your table**. X 20, Y 540, Width 350, Size 14, color #555555.\n4. **The field:** tap **＋ Shape** and choose **Box**: X 20, Y 568, Width 350, **Height** 48, **Fill** #F4F4F4. Then tap **＋ Shape** again and choose **Line** (↔ Across) for the field’s bottom edge: **Length** 350, **Thickness** 2, color #767676, at X 20, Y 614.\n5. **The error:** imagine that someone tapped Reserve with the field empty. Make the line #B3261E. Tap **＋ Symbol**, choose **Warning**, **Size** 20, color #B3261E, at X 20, Y 628. Next to it, add a text: **Add a name so the staff can find your table**, X 48, Y 628, Width 322, Size 14, color #B3261E.\n6. Select each text and check that it shows ✓ for contrast. Save.",
       rubric:["The label is above the field, where it stays visible","A short hint comes between the label and the field","The field has a clear bottom edge in a dark color, not a faint line","The field is at least 44 px tall","The error is next to the field, in words with an icon, and says how to fix it","Every text shows ✓ for contrast, and I saved a version"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Label: “Name for the booking”, Inter 600, 15 px, #222222, X 20, Y 516 (15.91 : 1 ✓).\nHint: “So the staff can find your table”, 14 px, #555555, Y 540 (7.46 : 1 ✓).\nField: Box X 20, Y 568, 350 × 48, #F4F4F4, with a 2-px #767676 Line along its bottom at Y 614.\nError: the Line turns #B3261E. A Warning symbol and the words “Add a name so the staff can find your table”, both #B3261E, at Y 628 (6.54 : 1 ✓).", label:"Model answer to Your turn 2"},
      "The pale box alone is only about 1.1 : 1 against the page, so the line is what shows where to type. The #767676 line is 4.13 : 1 against the box and 4.54 : 1 against the page, above the 3 : 1 that WCAG asks for. In the error, the words do the real work; the red line and the icon only support them, so the message still works for people who can’t see red."
    ]},
    {h:"Check a real form", body:[
      {h:"Your turn 3"},
      "Open a real sign-up or contact form on a website or in an app: a library, a gym, a delivery service. Don’t send anything. Check it against this list and write **yes** or **no** for each:",
      {ol:[
        "Every field has a label that stays visible while you type.",
        "It asks only for what it needs.",
        "The controls fit the questions: radio buttons for one choice, checkboxes for many.",
        "Leave one field empty or type something wrong, then move to the next field. The error appears next to the field and says how to fix it, not only in red.",
        "The button label says what will happen.",
        "You can see where each field is: it has a clear edge, not only a pale shape."
      ]},
      "Then write the one change that would help most. Common findings are at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**What learners often find in Your turn 3.**",
      {list:[
        "Placeholders used instead of labels, especially in short forms such as log-in boxes.",
        "Questions that the service doesn’t really need, such as a date of birth for a newsletter.",
        "Errors that appear only at the top of the form, or only after pressing the button, or only as a red outline.",
        "Buttons labeled Submit or Send, where “Create account” or “Send message” would be clearer.",
        "A good surprise: many large services now keep everything you typed after an error."
      ]},
      "Your most useful change is usually the first problem a person meets. Fixing it helps everyone who fills in the form."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Placeholders instead of labels","Labels above the fields, hints between"],["Asking for more than you need","Ask only what the service uses"],["A drop-down for three choices","Show them as radio buttons"],["“Invalid input” in red at the top","A message next to the field that says how to fix it"],["A field with a faint edge, or none","An edge at least 3 : 1 against what is next to it"]]}
    ]},
    {h:"Key words", body:[
      {terms:["hint-text","placeholder-text","radio-button","toggle-switch","form-error-message","inline-validation"]}
    ]}
   ],
   try:[
    {id:"d1u12-l3-x1", after:1, type:"mcq", q:"Why is gray placeholder text a poor replacement for a label?", options:[
      {t:"It disappears as people type, and it is often too pale", ok:true, why:"People forget what the field wanted, and many can’t read pale gray."},
      {t:"Placeholders are not allowed in HTML", why:"They are allowed. They just shouldn’t replace labels."},
      {t:"It makes the form load much more slowly on older phones", why:"Placeholders don’t affect speed."},
      {t:"It is always in the wrong language", why:"Language is not the problem."}
    ]},
    {id:"d1u12-l3-x2", after:1, type:"mcq", fig:'<svg viewBox="0 0 340 130"><text x="10" y="18" font-weight="bold">A</text><rect class="d-panel" x="10" y="28" width="150" height="32" rx="4" stroke-width="1.5"/><text x="20" y="49" class="s">ZIP code</text><rect class="d-panel" x="10" y="72" width="150" height="32" rx="4" stroke-width="1.5"/><text x="20" y="93" class="s">City</text><text x="180" y="18" font-weight="bold">B</text><text x="180" y="40" font-weight="bold">ZIP code</text><rect class="d-panel" x="180" y="46" width="150" height="28" rx="4" stroke-width="1.5"/><text x="180" y="96" font-weight="bold">City</text><rect class="d-panel" x="180" y="102" width="150" height="24" rx="4" stroke-width="1.5"/></svg>', alt:"A: two boxes with gray words ZIP code and City inside them. B: bold labels ZIP code and City above two empty boxes.", q:"Which form follows the advice in this lesson?", options:[
      {t:"A", why:"The gray words are placeholders. They vanish when people type."},
      {t:"B", ok:true, why:"The labels are above the fields and stay visible while people type."}
    ]},
    {id:"d1u12-l3-x3", after:2, type:"match", q:"Match each question to the control that fits it best.", pairs:[["Which size of coffee? Small, medium or large","Radio buttons","One answer from a few visible choices."],["Which toppings? (choose any)","Checkboxes","Any number of answers."],["Which country do you live in?","A drop-down list with search","One answer from a long list."],["Use dark mode","A switch","A setting that works at once."]]},
    {id:"d1u12-l3-x4", after:5, type:"mcq", q:"Bongani picks a delivery date that has already passed, and the form says “Error”. Which message would help him most?", options:[
      {t:"Next to the field: “Choose a date after today”", ok:true, why:"It is next to the field and says how to fix it."},
      {t:"At the top: “There was a problem with your form. Please try again.”", why:"It doesn’t say which field or how to fix it."},
      {t:"A red outline around the field, with no words", why:"Color alone doesn’t explain, and some people can’t see it."},
      {t:"The form empties every field so that he can start again", why:"Never throw away what people typed."}
    ]},
    {id:"d1u12-l3-x5", after:5, type:"spot", q:"Ana fills in a short sign-up form. Tap the parts that are design problems.", ask:"design problems", parts:[
      {t:"Label above each field", flag:false, why:"Good: labels stay visible."},
      " · ",
      {t:"“Send me offers” already ticked", flag:true, why:"A box ticked for people pushes a choice they didn’t make. Lesson 11 returns to this."},
      " · ",
      {t:"Date of birth required for a newsletter", flag:true, why:"The service doesn’t need it. Ask only what you need."},
      " · ",
      {t:"Error shown next to the field", flag:false, why:"Good: people see which field to fix."},
      " · ",
      {t:"Error shown only as a red outline", flag:true, why:"Color alone fails some people. Add words."},
      " · ",
      {t:"Button: “Create account”", flag:false, why:"Good: a clear verb and object."}
    ]},
    {id:"d1u12-l3-x9", after:6, type:"mcq", fig:'<svg viewBox="0 0 340 100"><text x="10" y="18" font-weight="bold">A</text><text x="10" y="40" font-weight="bold">Name</text><rect class="d-softf" x="10" y="48" width="150" height="36" rx="2" opacity="0.15"/><text x="180" y="18" font-weight="bold">B</text><text x="180" y="40" font-weight="bold">Name</text><rect class="d-softf" x="180" y="48" width="150" height="36" rx="2" opacity="0.15"/><path class="d-ink" d="M180 84 H330" stroke-width="2.5"/></svg>', alt:"Two empty fields, each with the label Name above it. In A, the field is only a very pale gray area with no edge. In B, the same pale area has a dark line along its bottom.", q:"Which field shows more clearly where to type?", options:[
      {t:"A", why:"A very pale area with no edge is easy to miss, especially in sunlight or with low vision."},
      {t:"B", ok:true, why:"The dark bottom line shows where the field is."}
    ]},
    {id:"d1u12-l3-x10", after:6, type:"mcq", q:"A form’s fields have a 1-px border in #DDDDDD on a white page (1.36 : 1). The labels are above the fields. What should change?", options:[
      {t:"Make the border darker, at least 3 : 1", ok:true, why:"The border shows where to type, so WCAG 1.4.11 asks for 3 : 1, for example #767676."},
      {t:"Nothing, because the labels are already there", why:"The labels say what to type, not where the field is."},
      {t:"Make the labels red so that people notice them", why:"The problem is the field’s edge, not the labels."},
      {t:"Remove the border and put a placeholder inside", why:"Placeholders vanish when people type, and are often too pale."}
    ]}
   ],
   apply:{intro:"Use this lesson this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Fix a form you own", how:["Think of a form you control: a sign-up sheet for a club, a booking form, a survey for a class.","Remove one question you don’t need, and change one label, hint or button."]},
     {t:"Field check", how:["Before you type anything into a form this week, look at its fields.","Can you see where each one is? Is its edge clear, or only a pale shape?"]},
     {t:"Reflect", how:["Which form problem do you meet most in daily life?","What one rule from this lesson would fix it?"]}
   ], proof:"A photo of your library-card form sketch, a saved field with a hint and an error, and your checklist for a real form."},
   read:[{book:"mdn", where:"Structuring content with HTML → “Forms and buttons in HTML”", note:"Optional. Shows labels, radio buttons and checkboxes as they are built on the web."}],
   sources:[
     {t:"W3C WAI: Forms tutorial", url:"https://www.w3.org/WAI/tutorials/forms/"},
     {t:"W3C: What’s new in WCAG 2.2 (3.3.7 Redundant Entry)", url:"https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/"},
     {t:"W3C: Understanding Success Criterion 1.4.11 Non-text Contrast (field borders)", url:"https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html"}
   ]
  },
  /* ===================== LESSON 12 (shown 4th) · Navigation ===================== */
  {id:"d1u12-l12", title:"Navigation: where am I?", minutes:75,
   hook:{q:"A link in a message opens an app three screens deep. What do you look for first?", options:["The screen’s title and a way back","The app’s logo","The privacy policy"], answer:0,
     reveal:"**The title and a way back.** People who land in the middle of an app need to know where they are and how to get out. Navigation answers three questions on every screen: where am I, where can I go, and how do I get back? This lesson shows the parts that answer them, and how to name sections so that people can guess what is inside."},
   goals:[
     "Answer three questions on every screen: where am I, where can I go, how do I get back",
     "Choose between a tab bar, a menu button and breadcrumbs",
     "Add a tab bar to a phone screen, with the current tab shown in more than color",
     "Group and name sections so that people can guess where things are"
   ],
   learn:[
    {h:"Where am I?", body:[
      "Navigation answers three questions people ask on every screen: **Where am I? Where can I go? How do I get back?**",
      {fig:'<svg viewBox="0 0 340 214"><rect class="d-panel" x="20" y="6" width="300" height="202" rx="16" stroke-width="2"/><rect class="d-softf" x="20" y="20" width="300" height="36" opacity="0.3"/><path class="d-ink" d="M46 30 L36 38 L46 46" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><text x="170" y="43" text-anchor="middle" font-weight="bold">My bookings</text><rect class="d-softf" x="40" y="70" width="240" height="10"/><rect class="d-softf" x="40" y="88" width="200" height="10"/><rect class="d-softf" x="40" y="106" width="220" height="10"/><path class="d-soft" d="M20 150 H320" stroke-width="1.5"/><rect class="d-inkf" x="118" y="150" width="30" height="3"/><rect class="d-soft" x="51" y="160" width="14" height="14" stroke-width="2"/><rect class="d-inkf" x="126" y="160" width="14" height="14"/><circle class="d-soft" cx="208" cy="167" r="7" stroke-width="2"/><circle class="d-soft" cx="283" cy="167" r="7" stroke-width="2"/><text x="58" y="194" text-anchor="middle" class="s">Home</text><text x="133" y="194" text-anchor="middle" font-weight="bold">Bookings</text><text x="208" y="194" text-anchor="middle" class="s">Messages</text><text x="283" y="194" text-anchor="middle" class="s">Profile</text></svg>', alt:"A phone screen. At the top, a back arrow and the title My bookings. At the bottom, a tab bar with four tabs: Home, Bookings, Messages and Profile. Bookings is shown with a filled icon, a bold label and a short bar above it; the other three are outlined and gray.", cap:"The title and the current tab say where you are; the tabs say where you can go; the arrow says how to get back."},
      {list:[
        "A **[[top-app-bar|top app bar]]** holds the screen’s **title**. The title says where people are, in the same words as the tab or button that led there. If the tab says “Bookings”, the screen is called “Bookings”, not “My reservations”.",
        "A **back** control, usually an arrow at the top left, returns people one step. Android phones also have a system Back gesture or button; an arrow on the screen helps the many people who don’t use it."
      ]}
    ]},
    {h:"Tab bars, menus and breadcrumbs", body:[
      {list:[
        "A **[[tab-bar|tab bar]]** at the bottom of a phone screen shows a few main sections, usually three to five, each with an icon and a label. Google’s Material Design suggests three to five; Apple’s guidelines advise few tabs and no hidden “More” tab. Show the current tab in **more than color**: a filled icon, a bold label, a bar.",
        "A **[[hamburger-menu|menu button]]**, often ☰, hides the sections behind a tap. It saves space, but a Nielsen Norman Group study (2016) found that people use hidden navigation less, and take longer to find things. Keep the most used sections visible.",
        "Deep websites also use **[[breadcrumb-trail|breadcrumbs]]**, such as “Home › Courses › Pottery”, to show the path."
      ]},
      {tip:"Most apps combine them: a title and a back arrow on every screen, a tab bar for the few main sections, and a menu or a list for everything else."}
    ]},
    {h:"Three questions on a real app", body:[
      {h:"Your turn 1"},
      "Choose an app you use less often, such as a transport, bank or shop app.",
      {ol:[
        "Go three screens deep: tap something, then something inside that, then once more.",
        "On the third screen, answer the three questions: Where am I? Where can I go? How do I get back? For each one, write what told you: a title, a marked tab, an arrow, or nothing.",
        "Go back to the start without closing the app. Count the taps, and note anything that surprised you."
      ]},
      "Common findings are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**What learners often find in Your turn 1.**",
      {list:[
        "Titles usually answer “Where am I?”, but some screens have no title, or a title that doesn’t match the button that led there.",
        "A tab bar answers “Where can I go?” at once, as long as the current tab is marked. Some deeper screens hide the tab bar, and people feel lost.",
        "The back arrow usually works. Some apps jump all the way back to the start instead of one step.",
        "Sections behind a ☰ menu were the hardest to remember."
      ]},
      "Each question you couldn’t answer is a place where someone could get lost."
    ]},
    {h:"Names people can guess", body:[
      "Navigation works only if people can guess what is behind each name.",
      {list:[
        "**Use people’s words.** “Bookings” beats “Reservations hub”; “Opening hours” beats “Info”.",
        "**Be specific.** Vague names such as “Hub”, “Stuff” or “More” make people open each section to see what is inside.",
        "**One name everywhere.** The tab, the screen’s title and every link to it use the same word.",
        "**Group by what people do**, not by how the company is organized. “Book a table” and “My bookings” belong together, even if two different teams run them."
      ]},
      "To check names cheaply, write each item on a small card and ask two or three people to sort the cards into groups and name the groups. Designers call this a **card sort**. Where people agree, your names work; where they hesitate, rename or regroup."
    ]},
    {h:"A tab bar in the lab", body:[
      {h:"Your turn 2"},
      {lab:"design", tool:"poster", task:"d1u12-l3-s2", start:"app-screen", textLabel:"Your brief", t:"Your turn 2: a tab bar",
       prompt:"Add a back arrow and a tab bar with four sections to the booking screen. Show the current tab in more than color, and keep the tabs above the bottom 34 px. Then save.",
       text:"**A tab bar.**\n\nLantern Noodle Bar’s app has four sections: **Home**, **Bookings**, **Messages** and **Profile**. People are now in **Bookings**.\n\n1. Make sure **Grid** is on. **Make room first:** drag the Reserve pill up to about **Y** 660; its word moves with it. (Typing **Y** 660 for the pill works too: its word moves with it, to Y 675.) Delete the word **Cancel**: the back arrow and the tabs are the ways out.\n2. **Back:** tap **＋ Symbol** and choose **Arrow left**. Make it white, **Size** 28, at X 16, Y 50 in the top bar. Move the words “Book a table” to X 56 and set their **Width** to 314, so the block ends at the screen’s right edge.\n3. **The bar:** tap **＋ Shape**, choose **Box**, and make it the full width and 90 px tall at the bottom: X 0, Y 754, **Width** 390, **Height** 90, with a pale **Fill** such as #F4F4F4. The bar’s color may run to the bottom edge, but its symbols and words must stay above the bottom 34 px (lesson 6 explains why).\n4. **Four tabs:** add four symbols, **House**, **Calendar**, **Speech bubble** and **Person**, **Size** 24, at Y 766 and X 37, 134, 232 and 329: one in the middle of each quarter of the bar. Under them, add four labels with **＋ Text**: Home, Bookings, Messages, Profile. Give each **Size** 12, **Line height** 1.2, **Width** 97 and **Alignment** Center, at Y 794 and X 0, 97, 195 and 292.\n5. **Current tab:** make the Calendar and the word Bookings #1F5F5B, and set Bookings to **Weight** 700. Make the other three symbols and labels #555555. Add a short **Box** above the Calendar: 48 × 4 px (4 px is the thinnest box the lab makes), #1F5F5B, at X 122, Y 754.\n6. Select each tab label and check that it shows ✓ for contrast. Save.",
       rubric:["There is a back arrow at the top left","The tab bar has four tabs, each with a symbol and a label","Each tab is at least 48 px tall and the tabs share the width evenly","The current tab is shown by weight and a bar, not only by color","Every tab label shows ✓ for contrast","The symbols and labels stay above the bottom 34 px, and Reserve is still visible above the bar"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Top bar: Arrow left, white, Size 28, X 16, Y 50. “Book a table” moved to X 56, Width 314.\nReserve: pill at Y 660, its word at Y 675. Cancel deleted.\nTab bar: Box X 0, Y 754, 390 × 90, #F4F4F4.\nTabs: each about 97 px wide. Symbols Size 24 at X 37, 134, 232 and 329, Y 766. Labels 12 px, line height 1.2, centered in four text blocks 97 px wide at X 0, 97, 195 and 292, Y 794. They end at about Y 808, just above the bottom 34 px.\nCurrent tab: Calendar and “Bookings” #1F5F5B (6.71 : 1 on #F4F4F4), Weight 700; a Box 48 × 4 at X 122, Y 754.\nOther tabs: #555555 (6.78 : 1 on #F4F4F4).", label:"Model answer to Your turn 2"},
      "The current tab differs in color, weight and the small bar, so people who can’t see the color difference still know where they are. Each tab is about 97 × 56 px above the safe area, bigger than the minimum target size. The Reserve button and the information line still fail contrast on this screen; lesson 7 fixes them."
    ]},
    {h:"Group and name sections", body:[
      {h:"Your turn 3"},
      "A community center is planning an app. People will use it to: book a room, cancel a booking, see this week’s classes, sign up for a class, pay for a class, read news, see opening hours, find the address, see my bookings and change my password.",
      {ol:[
        "Group these ten things into **four** tabs.",
        "Name each tab with one or two words that people would use.",
        "If you can, write the ten things on small pieces of paper and ask one person to sort them before you show your groups. Note where they agreed with you and where they didn’t."
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Home: news, opening hours, the address\nClasses: this week’s classes, sign up for a class, pay for a class\nRooms: book a room, my bookings, cancel a booking\nAccount: change my password\nCard sort with my neighbor: she looked for “pay for a class” under Account. I kept it in Classes, and added a link to my payments in Account too.", label:"Model answer to Your turn 3"},
      "There is no single right answer. Names such as “Classes” and “Rooms” are concrete, so people can guess what is inside; a tab called “Hub” or “More” would make them open it to find out. When one person looks somewhere else, that is useful too: a second link in that place may help."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Hiding all sections behind ☰","Show the main sections in a tab bar"],["The current tab shown only by color","Add weight, a filled icon or a bar"],["A screen title that differs from the tab name","Use the same word in both places"],["Vague names like “Hub” or “More”","Concrete names that people would use"],["No way back on deeper screens","A back arrow at the top left"]]}
    ]},
    {h:"Key words", body:[
      {terms:["tab-bar","hamburger-menu","breadcrumb-trail","top-app-bar"]}
    ]}
   ],
   try:[
    {id:"d1u12-l3-x7", after:0, type:"mcq", q:"Which three questions should navigation answer on every screen?", options:[
      {t:"Where am I, where can I go, how do I get back?", ok:true, why:"The title, the tabs and the back control answer them."},
      {t:"Who made this, when, and why?", why:"Useful elsewhere, but not the job of navigation."},
      {t:"How much does it cost, how long does it take, and is it safe?", why:"Those are questions about the service."},
      {t:"What color, what size, what font?", why:"Those are design choices, not what people ask."}
    ]},
    {id:"d1u12-l3-x6", after:1, type:"mcq", q:"An app has four main sections that people use every day. Where should they go on a phone?", options:[
      {t:"In a tab bar at the bottom, with icons and labels", ok:true, why:"Visible, within thumb reach, and always shows where you are."},
      {t:"Behind a ☰ menu button in a top corner of the screen", why:"Hidden navigation is used less; keep daily sections visible."},
      {t:"In a long list on the first screen only", why:"Then people must go back to the first screen to switch."},
      {t:"In the settings", why:"Settings are for preferences, not for main sections."}
    ]},
    {id:"d1u12-l3-x8", after:1, type:"mcq", fig:'<svg viewBox="0 0 340 120"><text x="10" y="16" font-weight="bold">A</text><rect class="d-panel" x="10" y="24" width="150" height="56" rx="4" stroke-width="1.5"/><circle class="d-ink" cx="40" cy="44" r="7" stroke-width="2"/><circle class="d-lup" cx="85" cy="44" r="7" stroke-width="2"/><circle class="d-ink" cx="130" cy="44" r="7" stroke-width="2"/><text x="40" y="70" text-anchor="middle" class="s">Home</text><text x="85" y="70" text-anchor="middle" class="s">Saved</text><text x="130" y="70" text-anchor="middle" class="s">Profile</text><text x="180" y="16" font-weight="bold">B</text><rect class="d-panel" x="180" y="24" width="150" height="56" rx="4" stroke-width="1.5"/><rect class="d-inkf" x="243" y="24" width="24" height="3"/><circle class="d-ink" cx="210" cy="44" r="7" stroke-width="2"/><circle class="d-inkf" cx="255" cy="44" r="7"/><circle class="d-ink" cx="300" cy="44" r="7" stroke-width="2"/><text x="210" y="70" text-anchor="middle" class="s">Home</text><text x="255" y="70" text-anchor="middle" font-weight="bold">Saved</text><text x="300" y="70" text-anchor="middle" class="s">Profile</text></svg>', alt:"Two tab bars with Home, Saved and Profile. In A, the Saved icon is only a different color. In B, the Saved icon is filled, its label is bold, and a short bar is above it.", q:"In which tab bar can more people tell which tab is open?", options:[
      {t:"A", why:"Only the color changes, and some people can’t see the difference."},
      {t:"B", ok:true, why:"Fill, weight and a bar all show it, not only color."}
    ]},
    {id:"d1u12-l12-x1", after:0, type:"mcq", fig:'<svg viewBox="0 0 340 110"><text x="10" y="18" font-weight="bold">A</text><rect class="d-panel" x="10" y="26" width="150" height="78" rx="8" stroke-width="1.5"/><rect class="d-softf" x="10" y="26" width="150" height="28" opacity="0.35"/><text x="85" y="45" text-anchor="middle">Details</text><rect class="d-softf" x="22" y="66" width="110" height="6"/><rect class="d-softf" x="22" y="80" width="90" height="6"/><text x="180" y="18" font-weight="bold">B</text><rect class="d-panel" x="180" y="26" width="150" height="78" rx="8" stroke-width="1.5"/><rect class="d-softf" x="180" y="26" width="150" height="28" opacity="0.35"/><path class="d-ink" d="M200 33 L192 40 L200 47" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><text x="262" y="45" text-anchor="middle" font-weight="bold">My bookings</text><rect class="d-softf" x="192" y="66" width="110" height="6"/><rect class="d-softf" x="192" y="80" width="90" height="6"/></svg>', alt:"Two phone screens. A has a top bar with only the word Details and no back arrow. B has a top bar with a back arrow and the title My bookings.", q:"Someone arrives on this screen from a link. Which top bar answers “Where am I?” and “How do I get back?”", options:[
      {t:"A", why:"“Details” doesn’t say details of what, and there is no way back."},
      {t:"B", ok:true, why:"A clear title and a back arrow answer both questions."}
    ]},
    {id:"d1u12-l12-x2", after:1, type:"mcq", q:"A recipe website has hundreds of pages in sections and subsections, such as Baking, then Bread, then Flatbreads. What helps people see where a page is in the site and jump back up a level?", options:[
      {t:"Breadcrumbs, such as “Home › Baking › Bread”", ok:true, why:"They show the path, and each step is a link."},
      {t:"A tab bar with one tab for every section", why:"A tab bar holds three to five main sections, not hundreds."},
      {t:"A ☰ menu and nothing else on the page", why:"It hides the sections and doesn’t show where the page is in the site."},
      {t:"A bigger logo at the top of every page", why:"A logo may lead home, but it doesn’t show the path."}
    ]},
    {id:"d1u12-l12-x3", after:4, type:"mcq", q:"In a gym app, the tab for class bookings is called “Hub”. In a test, three of five people can’t find their bookings. What is the best fix?", options:[
      {t:"Rename the tab with people’s words, such as “My classes”", ok:true, why:"A concrete name lets people guess what is inside."},
      {t:"Make the Hub icon bigger and brighter", why:"A bigger icon doesn’t explain a vague name."},
      {t:"Add a tutorial that explains Hub on first launch", why:"People skip tutorials and forget them; a clear name works every time."},
      {t:"Move Hub behind the ☰ menu", why:"That hides it even more."}
    ]},
    {id:"d1u12-l12-x4", after:4, type:"sort", q:"Sort these tab names for a library app: easy to guess, or vague?", buckets:["Easy to guess","Vague"], items:[
      {t:"My loans", b:0, why:"Says exactly what is inside."},
      {t:"Events", b:0, why:"A word people use."},
      {t:"Opening hours", b:0, why:"Concrete and familiar."},
      {t:"Hub", b:1, why:"It could mean anything."},
      {t:"Stuff", b:1, why:"People must open it to find out."},
      {t:"More things", b:1, why:"Says nothing about what is inside."}
    ]}
   ],
   apply:{intro:"Use this lesson this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Navigation check", how:["Open a website or app you rarely use and go three screens deep.","Can you say where you are and how to get back? What told you?"]},
     {t:"Rename one thing", how:["Find one name you control: a folder on a shared drive, a menu on a club website, a label on a shelf.","Rename it with a word that the people who use it would guess."]},
     {t:"Reflect", how:["In which app do you always find your way? Why?","Which name in an app has confused you?"]}
   ], proof:"Notes on the three questions in a real app, a saved screen with a tab bar, and your four named groups."},
   read:[{book:"mdn", where:"Structuring content with HTML → “Structuring documents”", note:"Optional. Shows how headers, navigation menus and main content are marked up on the web, so that screen readers can jump between them."}],
   sources:[
     {t:"Nielsen Norman Group: Hamburger Menus and Hidden Navigation Hurt UX Metrics (Pernice and Budiu, 2016)", url:"https://nngroup.com/articles/hamburger-menus/"},
     {t:"Material Design 3: Navigation bar", url:"https://m3.material.io/components/navigation-bar/overview"}
   ]
  },
  /* ===================== LESSON 4 · Usability heuristics ===================== */
  {id:"d1u12-l4", title:"Usability heuristics: ten rules of thumb", minutes:75,
   hook:{q:"You have finished a screen, but you can’t test it with users this week. What is a good way to find problems now?", options:["Check it against a list of well-tested rules of thumb","Ask a friend if they like the colors","Wait until users complain"], answer:0,
     reveal:"**Use rules of thumb.** In 1990 Jakob Nielsen and Rolf Molich wrote down rules for spotting usability problems by inspection, and Nielsen refined them into a list of ten in 1994. Designers around the world still use them. They don’t replace real users, but they find many problems in an hour."},
   goals:[
     "Name Nielsen’s ten usability heuristics and give a screen example of each",
     "Match a usability problem to the heuristic it breaks",
     "Run a short heuristic review and rate how serious each problem is",
     "Explain what heuristic reviews and Hick’s law can and can’t tell you"
   ],
   learn:[
    {h:"Rules of thumb", body:[
      {lead:"A heuristic is a rule of thumb: not a law, but a reliable guide."},
      "In 1990 the usability researchers **Jakob Nielsen** and **Rolf Molich** described a way to find problems in an interface by inspecting it against a short list of principles. In 1994 Nielsen refined the list to ten, after studying 249 real usability problems and grouping them. The Nielsen Norman Group still publishes these **[[usability-heuristics|usability heuristics]]**. In 2020 it added explanations and examples and slightly refined the wording, but the ten rules have not changed since 1994.",
      "Checking a design against them is called a **[[heuristic-evaluation|heuristic evaluation]]**, or heuristic review. It is quick and cheap, and you can do it alone."
    ]},
    {h:"Heuristics 1 to 5", body:[
      {ol:[
        "**[[system-status|Visibility of system status]].** Keep people informed about what is going on, with timely feedback. *Example:* “Uploading 2 of 5 photos”, with a progress bar.",
        "**Match between the system and the real world.** Use people’s words and familiar ideas, not the company’s internal terms. *Example:* “Opening times”, not “Service availability window”.",
        "**User control and freedom.** People make mistakes, so give them a clearly marked way out: Back, Cancel, Undo. *Example:* “Message deleted · Undo”.",
        "**Consistency and standards.** The same words and actions should mean the same thing everywhere, and follow what people know from other apps. *Example:* gray means disabled in most apps, so an active button should not be gray.",
        "**Error prevention.** Better than a good error message is a design that stops the error. *Example:* a date picker that shows only days with free tables."
      ]},
      {fig:'<svg viewBox="0 0 340 150"><text x="10" y="18" font-weight="bold">A</text><rect class="d-panel" x="10" y="26" width="150" height="116" rx="10" stroke-width="2"/><circle class="d-soft" cx="85" cy="84" r="16" stroke-width="3" stroke-dasharray="20 10"/><text x="85" y="128" text-anchor="middle" class="s">(no words)</text><text x="180" y="18" font-weight="bold">B</text><rect class="d-panel" x="180" y="26" width="150" height="116" rx="10" stroke-width="2"/><text x="255" y="62" text-anchor="middle">Uploading</text><text x="255" y="80" text-anchor="middle">2 of 5 photos</text><rect class="d-soft" x="196" y="94" width="118" height="10" rx="5" stroke-width="1.5"/><rect class="d-inkf" x="196" y="94" width="47" height="10" rx="5"/><text x="255" y="128" text-anchor="middle" class="s">Cancel</text></svg>', alt:"Two phone screens during an upload. A shows only a spinning circle with no words. B says Uploading 2 of 5 photos, shows a progress bar about 40 percent full, and has a Cancel link.", cap:"Heuristic 1 in action. B says what is happening, how far it has got, and offers a way out (heuristic 3)."}
    ]},
    {h:"Heuristics 6 to 10", body:[
      {ol:[
        "**[[recognition-over-recall|Recognition rather than recall]].** Show options so people can recognize them, instead of making them remember. *Example:* recent searches shown under the search box.",
        "**Flexibility and efficiency of use.** Offer shortcuts for frequent users without confusing new ones. *Example:* “Book again” on a past booking.",
        "**Aesthetic and minimalist design.** Every extra item competes with the important ones. Leave out what people rarely need. *Example:* the booking screen without three decorative icons.",
        "**Help users recognize, diagnose and recover from errors.** Error messages in plain words that say what went wrong and how to fix it. *Example:* “No tables at 7:30. Try 7:00 or 8:15.”",
        "**Help and documentation.** Ideally no help is needed, but if it is, make it easy to find, short and about the task. *Example:* a small “How do deposits work?” link next to the deposit."
      ]},
      {key:"Many heuristics are things you already know from this course: hierarchy (8), clear labels (2, 9), consistency (4). The list helps you check them one by one."}
    ]},
    {h:"Name the heuristic", body:[
      {h:"Your turn 1"},
      "A city bus-ticket app has these six problems. For each one, write the number and name of the heuristic it breaks most clearly.",
      {ol:[
        "After you tap Buy, the screen stays the same for ten seconds, with no message.",
        "The menu calls tickets “fare products”.",
        "There is no way to remove a ticket from the basket. You must start again.",
        "The Buy button is green on one screen and gray on the next.",
        "You must type the bus stop’s six-digit number from memory; there is no list or map.",
        "When a card is declined, the app shows “Error 402”."
      ]},
      "Answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"1 Visibility of system status (1): no feedback after Buy.\n2 Match between the system and the real world (2): people say “tickets”.\n3 User control and freedom (3): no way to undo a choice.\n4 Consistency and standards (4): the same button looks different, and gray looks disabled.\n5 Recognition rather than recall (6): people must remember a number instead of choosing from a list.\n6 Help users recognize, diagnose and recover from errors (9): “Error 402” says nothing useful.", label:"Answers to Your turn 1"},
      "Some problems break more than one heuristic. Number 5 is also a missed chance for error prevention (5): a list of stops prevents typing mistakes. That is normal. Choose the one that explains the problem best."
    ]},
    {h:"Run a heuristic review", body:[
      {ol:[
        "**Choose real tasks**, such as “book a table for two on Friday”.",
        "**Go through each task twice.** The first time, get a feel for it. The second time, look closely at each screen.",
        "**Write down each problem**: where it is, what it is, and which heuristic it breaks.",
        "**Rate how serious it is**, with a **[[severity-rating|severity rating]]**. Nielsen’s scale runs from 0 to 4: 0 = not a problem, 1 = cosmetic, 2 = minor, 3 = major, 4 = a catastrophe that must be fixed before release. Think about how often it happens, how much it hurts, and whether people can get around it.",
        "**Fix the worst first.**"
      ]},
      "Different reviewers notice different problems. So Nielsen advised using several reviewers, often three to five. Each one reviews alone, and then they combine their lists.",
      {warn:"A heuristic review finds problems that experts **expect**. It can miss problems real people have, and it can flag things that don’t bother anyone. Use it before testing with users (lessons 9 and 10), not instead of it."}
    ]},
    {h:"A law to use with care", body:[
      "You met Fitts’s law in lesson 2. Another law often appears in design articles: **[[hicks-law|Hick’s law]]** (sometimes called the Hick–Hyman law).",
      "In experiments in the early 1950s, the psychologists William Hick and Ray Hyman studied how long people take to choose between equally likely options. The time grew as the number of options grew, but more and more slowly. Going from 2 to 4 options added about as much time as going from 4 to 8.",
      "Designers often turn this into “fewer choices are always better”. That goes too far. The experiments measured quick reactions to signals, such as lights, not reading a menu. When people know what they are looking for, or the options are grouped and sorted, a longer list can be fast. A safer lesson is: **don’t make people compare many equal-looking options when one is the obvious next step, and group the rest.**"
    ]},
    {h:"Fix three problems in the lab", body:[
      {h:"Your turn 2"},
      "First, review Lantern Noodle Bar’s plain booking screen with the ten heuristics. Write down at least four problems, each with a heuristic and a severity from 0 to 4. Then fix three of them.",
      {lab:"design", tool:"poster", task:"d1u12-l4-s2", start:"app-screen", textLabel:"Your brief", t:"Your turn 2: fix three heuristic problems",
       prompt:"Review the booking screen with the ten heuristics, list at least four problems, then fix the three most serious ones in the lab. Save.",
       text:"**Fix three heuristic problems.**\n\nThe lab opens Lantern Noodle Bar’s plain booking screen.\n\n1. Look at it as someone who wants a table for Friday. Write down at least **four** problems, each with the heuristic it breaks and a severity from 0 to 4.\n2. Fix the **three** most serious ones in the lab.\n3. Make sure **Grid** is on and the screen still looks tidy. Save.\n\n**Ideas for fixes:**\n\n- A way back: tap **＋ Symbol**, choose **Arrow left**, and put it in the top bar.\n- A Reserve button that doesn’t look disabled.\n- Date, time and people that look changeable: three rows, each with a label on the left, the value on the right and an **Arrow right** symbol, with a thin **Line** between the rows.\n- A clearer word than Cancel.",
       rubric:["I listed at least four problems, each with a heuristic and a severity","I fixed the three most serious problems","There is a clear way back","Reserve no longer looks disabled","The date, time and people look like things I can change","I saved a version"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Problems found:\n• Reserve is gray and looks disabled: consistency and standards (4), severity 3.\n• No way back, only “Cancel” at the bottom: user control and freedom (3), severity 3.\n• Date, time and people look like plain text, so people don’t see they can change them: recognition rather than recall (6), severity 3.\n• “Cancel” is unclear when nothing is booked yet: match with the real world (2), severity 2.\n• The information line is pale gray: not one of the ten, but a contrast problem (lesson 7), severity 2.\nFixed: Reserve filled #1F5F5B with white words; Arrow left at X 16 in the top bar; three rows (Date / Fri, June 12, Time / 7:30 p.m., People / 2), each with an Arrow right symbol at the end, and thin #DDDDDD lines between them (turn Grid off for a moment to see such thin lines clearly). Cancel deleted, because the back arrow does its job.", label:"Model answer to Your turn 2"},
      "Notice that the most serious problems are the ones that stop people from booking at all. The pale information line matters too, but people can still book, so it comes later."
    ]},
    {h:"Review a real app", body:[
      {h:"Your turn 3"},
      "Choose one task in an app or website you use: “find opening hours”, “change my delivery address”, “renew a library book”. Do the task twice.",
      {ol:[
        "Write down **three problems**. For each, write the screen, the problem, the heuristic and a severity from 0 to 4.",
        "Write down **one thing done well**, and the heuristic it follows.",
        "Write the **one fix** that would help most."
      ]},
      "An example is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Task: renew a library book in the library’s app.\n1 Home screen: the renew option is inside “Account › Loans › Details”: recognition rather than recall (6), severity 2.\n2 After tapping Renew, nothing changes for several seconds: visibility of system status (1), severity 3. I tapped twice.\n3 The new due date is shown as 2026-12-22 on one screen and 22/12 on another: consistency and standards (4), severity 1.\nDone well: a clear message, “Renewed until December 22”: visibility of system status (1).\nBest fix: a Renew button on each loan in the Loans list, with a loading state.", label:"Example answer to Your turn 3"},
      "Your review doesn’t need to be perfect. The habit of naming the problem, the rule and the severity makes your feedback clear and easy to act on."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Listing problems without saying why","Name the heuristic each one breaks"],["Treating every problem the same","Rate severity and fix the worst first"],["Reviewing without a task","Review while doing real tasks"],["Using a heuristic review instead of users","Use it first, then test with people"],["Quoting Hick’s law to remove useful choices","Group and order choices; make the next step obvious"]]}
    ]},
    {h:"Key words", body:[
      {terms:["usability-heuristics","heuristic-evaluation","system-status","recognition-over-recall","severity-rating","hicks-law","fitts-law"]},
      "Read more: [10 Usability Heuristics for User Interface Design](https://nngroup.com/articles/ten-usability-heuristics/) by Jakob Nielsen, with examples for each one."
    ]}
   ],
   try:[
    {id:"d1u12-l4-x1", after:0, type:"mcq", q:"Which statement about Nielsen’s ten heuristics is accurate?", options:[
      {t:"Nielsen and Molich began them in 1990; the ten date from 1994", ok:true, why:"The 2020 update added explanations and refined the wording."},
      {t:"They were written for printed posters in the 1960s", why:"They were written for computer interfaces."},
      {t:"WCAG 2.2 requires every website to pass all ten of them by law", why:"They are rules of thumb, not a legal standard."},
      {t:"They were replaced in 2020 by a new, longer list of twenty rules", why:"The ten rules haven’t changed since 1994."}
    ]},
    {id:"d1u12-l4-x2", after:2, type:"match", q:"Match each problem to the heuristic it breaks.", pairs:[["A file uploads with no progress shown","Visibility of system status","People can’t tell if anything is happening."],["A delete has no Undo","User control and freedom","People need a way out of mistakes."],["The app says “SKU” instead of “item”","Match between the system and the real world","Use people’s words."],["You must remember a code from the last screen","Recognition rather than recall","Show it instead."]]},
    {id:"d1u12-l4-x3", after:2, type:"match", q:"Match each fix to the heuristic it follows.", pairs:[["A calendar that grays out full days","Error prevention","Stops the mistake before it happens."],["“Book again” on past bookings","Flexibility and efficiency of use","A shortcut for frequent users."],["Removing three decorative icons","Aesthetic and minimalist design","Fewer things compete with the main action."],["“No tables at 7:30. Try 7:00 or 8:15.”","Help users recognize, diagnose and recover from errors","Says what went wrong and how to fix it."]]},
    {id:"d1u12-l4-x4", after:1, type:"mcq", fig:'<svg viewBox="0 0 340 110"><text x="10" y="18" font-weight="bold">A</text><rect class="d-panel" x="10" y="26" width="150" height="76" rx="8" stroke-width="1.5"/><text x="85" y="62" text-anchor="middle">Sending…</text><text x="180" y="18" font-weight="bold">B</text><rect class="d-panel" x="180" y="26" width="150" height="76" rx="8" stroke-width="1.5"/><text x="255" y="54" text-anchor="middle">Sending 3 of 12</text><rect class="d-soft" x="196" y="66" width="118" height="10" rx="5" stroke-width="1.5"/><rect class="d-inkf" x="196" y="66" width="30" height="10" rx="5"/><text x="255" y="94" text-anchor="middle" class="s">Cancel</text></svg>', alt:"A: a box with only the word Sending followed by dots. B: Sending 3 of 12, a progress bar about a quarter full, and a Cancel link.", q:"Kwame is sending 12 large videos. Which screen follows heuristics 1 and 3 better?", options:[
      {t:"A", why:"It says something is happening, but not how far it has got, and offers no way out."},
      {t:"B", ok:true, why:"It shows progress (heuristic 1) and offers a way out (heuristic 3)."}
    ]},
    {id:"d1u12-l4-x5", after:5, type:"mcq", q:"In a review, you find that the Pay button doesn’t work on small phones, so nobody on those phones can pay. Which severity fits?", options:[
      {t:"4: a catastrophe", ok:true, why:"It stops a core task completely for many people."},
      {t:"1: cosmetic, a small visual flaw", why:"Cosmetic problems don’t stop anyone."},
      {t:"2: minor, fix when there is time", why:"It blocks paying; that is far from minor."},
      {t:"0: not a usability problem at all", why:"It is a serious problem."}
    ]},
    {id:"d1u12-l4-x6", after:5, type:"mcq", q:"What is a real limit of a heuristic review?", options:[
      {t:"It finds what experts expect, and can miss real users’ problems", ok:true, why:"That is why you also test with people."},
      {t:"It can only be done by Jakob Nielsen", why:"Anyone can do one."},
      {t:"It needs expensive equipment, such as eye-trackers and a special room", why:"It needs only the design and the list."},
      {t:"It takes several months for one screen", why:"A review of a few screens can take an hour."}
    ]},
    {id:"d1u12-l4-x7", after:6, type:"mcq", q:"Which use of Hick’s law is the most accurate?", options:[
      {t:"Make the next step obvious, and group the other choices", ok:true, why:"Choice time grows with the number of equal options, but grouping and familiarity help."},
      {t:"A menu must never have more than three items", why:"The law sets no such limit."},
      {t:"Each extra option adds the same fixed amount of time", why:"Time grows more and more slowly as options are added."},
      {t:"Hick’s law is about how big buttons should be on a phone", why:"That is closer to Fitts’s law."}
    ]},
    {id:"d1u12-l4-x9", after:2, type:"mcq", fig:'<svg viewBox="0 0 340 150"><text x="10" y="16" font-weight="bold">B</text><rect class="d-panel" x="30" y="24" width="110" height="120" rx="12" stroke-width="2"/><rect class="d-softf" x="40" y="36" width="70" height="8"/><circle class="d-rose" cx="120" cy="44" r="12" stroke-width="1.5"/><circle class="d-gold" cx="50" cy="66" r="7" stroke-width="1.5"/><circle class="d-lup" cx="70" cy="66" r="7" stroke-width="1.5"/><circle class="d-sage" cx="90" cy="66" r="7" stroke-width="1.5"/><rect class="d-gold" x="40" y="82" width="90" height="16" rx="8" stroke-width="1.5"/><rect class="d-softf" x="40" y="106" width="80" height="5"/><rect class="d-softf" x="40" y="116" width="60" height="5"/><rect class="d-softf" x="55" y="128" width="60" height="10" rx="5" opacity="0.5"/><text x="180" y="16" font-weight="bold">A</text><rect class="d-panel" x="200" y="24" width="110" height="120" rx="12" stroke-width="2"/><rect class="d-softf" x="210" y="36" width="70" height="8"/><rect class="d-softf" x="210" y="56" width="80" height="5"/><rect class="d-softf" x="210" y="66" width="60" height="5"/><rect class="d-softf" x="210" y="84" width="90" height="5"/><rect class="d-softf" x="210" y="94" width="90" height="5"/><rect class="d-inkf" x="210" y="118" width="90" height="18" rx="9"/></svg>', alt:"Two phone screens for the same booking. B has a red badge, three colored dots, a bright yellow bar and a pale, faded button at the bottom. A has only the title, short lines of details and one dark button.", q:"Which screen follows heuristic 8, aesthetic and minimalist design?", options:[
      {t:"A", ok:true, why:"Nothing competes with the details and the main button."},
      {t:"B", why:"The badge, dots and bright bar all compete with the faded main button."}
    ]},
    {id:"d1u12-l4-x8", after:5, type:"order", q:"Put the steps of a heuristic review in order.", items:[
      {t:"Choose real tasks", why:"Review while doing something real."},
      {t:"Go through each task twice", why:"Once for a feel, once in detail."},
      {t:"Note each problem with its heuristic", why:"Say where, what and why."},
      {t:"Rate the severity of each problem", why:"From 0 to 4."},
      {t:"Fix the worst problems first", why:"Severity sets the order."}
    ]}
   ],
   apply:{intro:"Use this lesson this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"One-page cheat sheet", how:["Write the ten heuristics on one card or note in your own words, with one example each from apps you use.","Keep it near you when you design."]},
     {t:"Review for someone", how:["Offer a ten-minute review of a friend’s or a small group’s website or form.","Give three problems with heuristics and severities, and one thing done well."]},
     {t:"Reflect", how:["Which heuristic do the apps you use break most often?","Which do they follow best?"]}
   ], proof:"Your answers for the bus-ticket app, a saved screen with three fixes, and a short review of a real app."},
   read:[{book:"gdppf", where:"Chapter 2 “Design Process”", note:"Background reading. The whole design process; a heuristic review is one way to check work before testing it."}],
   sources:[
     {t:"Nielsen Norman Group: 10 Usability Heuristics for User Interface Design", url:"https://nngroup.com/articles/ten-usability-heuristics/"}
   ]
  },
  /* ===================== LESSON 5 · Layout for phone and desktop ===================== */
  {id:"d1u12-l5", title:"Layout for phone and desktop", minutes:70,
   hook:{q:"Lucía holds a large phone in one hand and uses her thumb. Where on the screen is the hardest place for her to tap?", options:["The top corner on the far side from her thumb","The middle of the screen","Just above the bottom edge, in the middle"], answer:0,
     reveal:"**The far top corner.** A thumb moves in an arc from the bottom of the phone. The middle is easy; the top corners, especially the far one, are a stretch. Unit 7 showed how layouts respond to different widths. This lesson adds the hands: thumbs on phones, pointers and keyboards on computers."},
   goals:[
     "Place the main actions of a phone screen where thumbs reach them",
     "Explain how touch, mouse and keyboard change a design",
     "Choose navigation patterns for phones and for desktops",
     "Keep buttons clear of system bars, screen edges and the on-screen keyboard"
   ],
   learn:[
    {h:"Same content, different hands", body:[
      {lead:"A layout depends on width, and also on how people hold and point."},
      "Unit 7 covered the layout side of {{responsive-layout-basics|responsive design}}: fluid grids, breakpoints, stacking columns and the order of content on a phone. Making with Code shows how to build it ({{responsive-design|responsive design in CSS}}). This lesson is about the **people** in front of the screens:",
      {table:[["","Phone","Desktop"],["Pointing","A fingertip, which covers what it touches","A mouse pointer, exact to one pixel"],["Hover","None","Pointer can rest over things"],["Typing","An on-screen keyboard that covers part of the screen","A full keyboard, with shortcuts"],["Space","One narrow column","Room for side panels and several columns"],["Situation","Often on the move, in one hand, in sunlight","Often seated, with two hands"]]}
    ]},
    {h:"Thumbs and reach", body:[
      "Many people use a phone with one thumb, at least some of the time. The designer and researcher Steven Hoober and his team made 1,333 observations of people using phones in public places, such as bus stops, airports and cafés (published in 2013). He found that people hold phones in several ways, change their grip often, and very often tap with a thumb.",
      {fig:'<svg viewBox="0 0 340 244"><rect class="d-panel" x="100" y="6" width="140" height="232" rx="18" stroke-width="2"/><path class="d-rose" d="M104 22 Q104 10 116 10 H224 Q236 10 236 22 V82 H104 Z" stroke-width="0" opacity="0.9"/><path class="d-gold" d="M104 82 H236 V140 Q170 120 104 150 Z" stroke-width="0" opacity="0.9"/><path class="d-sage" d="M104 150 Q170 120 236 140 V220 Q236 234 222 234 H118 Q104 234 104 220 Z" stroke-width="0" opacity="0.9"/><text x="170" y="50" text-anchor="middle" font-weight="bold">hard</text><text x="170" y="112" text-anchor="middle" font-weight="bold">stretch</text><text x="170" y="190" text-anchor="middle" font-weight="bold">easy</text><path class="d-ink" d="M250 232 C262 190 240 160 214 168" stroke-width="2" stroke-dasharray="4 3"/><text x="258" y="160" class="s">thumb</text><text x="10" y="60" class="s">Top corners:</text><text x="10" y="76" class="s">titles, rare</text><text x="10" y="92" class="s">actions</text><text x="10" y="186" class="s">Lower middle:</text><text x="10" y="202" class="s">main action,</text><text x="10" y="218" class="s">tabs</text></svg>', alt:"A phone outline divided into three bands. The top band is marked hard, the middle band stretch, and the lower band easy. A dashed curve from the lower right shows a thumb reaching up. Notes say top corners are for titles and rare actions, and the lower middle is for the main action and tabs.", cap:"A rough guide to thumb reach on a large phone held in one hand. Real hands vary."},
      {list:[
        "Put the **main action** and the most used navigation in the **lower part** of the screen, where thumbs reach easily.",
        "Put titles, and actions people rarely need, near the top.",
        "Keep **dangerous actions**, such as Delete, away from the main button, so a slip doesn’t cause harm.",
        "Don’t trust one map of the [[thumb-zone|thumb zone]] too much. Hands, phones and grips differ, and left-handed people reach the other side. The safe idea is simple: important things in the lower middle, nothing important in a far top corner only."
      ]}
    ]},
    {h:"Touch, mouse and keyboard", body:[
      "A mouse pointer is exact, so desktop designs can use smaller targets and denser lists. A finger is not, so phone targets need 44–48 px (lesson 2). Many laptops have touch screens too, so desktop targets shouldn’t be tiny either.",
      {list:[
        "**Hover is a bonus, not a rule.** On a desktop, a hint can appear when the pointer rests on something. Phones have no hover. Never hide anything people need, such as a price or a delete button, inside a hover.",
        "**Gestures are hidden.** Swiping, long-pressing and pinching are invisible until someone tells you. Always offer a visible button for the same action too. WCAG asks for this: swipes and pinches need a simple tap or click alternative (Success Criterion 2.5.1 Pointer Gestures, level A), and so does dragging (2.5.7 Dragging Movements, level AA, new in WCAG 2.2).",
        "**Keyboards count.** Many people use a computer only with the keyboard. Every button and link must be reachable with Tab and show a focus ring (lesson 2)."
      ]}
    ]},
    {h:"Watch how people hold phones", body:[
      {h:"Your turn 1"},
      "Ask two or three people, of different ages if you can, to show you how they hold their phone to **send a message** and to **scroll a long page**. You don’t need photos; quick drawings are enough.",
      {ol:[
        "For each person, sketch the phone and the hand: one hand or two? Thumb or finger?",
        "Ask each person to reach the top corner on the far side with one hand. Is it easy?",
        "Write one design rule you learned from watching them."
      ]},
      "Common findings are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**What learners often see in Your turn 1.**",
      {list:[
        "Most people scroll with one thumb, but type with two thumbs or hold the phone in one hand and type with a finger of the other.",
        "Many people change grip in the middle of a task, for example when they reach for the top of the screen.",
        "People with small hands, or with big phones, often can’t reach the far top corner with one hand at all; they shift the phone or use the other hand.",
        "Some people, especially older people or people with tremors, put the phone on a table and tap with one finger."
      ]},
      "A good rule from this: put what people use most where they can reach it in any of these grips: the lower middle."
    ]},
    {h:"Navigation on each screen", body:[
      {fig:'<svg viewBox="0 0 340 176"><rect class="d-panel" x="10" y="10" width="86" height="160" rx="12" stroke-width="2"/><rect class="d-softf" x="10" y="22" width="86" height="20" opacity="0.4"/><text x="53" y="36" text-anchor="middle" class="s">Title</text><rect class="d-softf" x="20" y="52" width="66" height="6"/><rect class="d-softf" x="20" y="64" width="56" height="6"/><rect class="d-softf" x="20" y="76" width="62" height="6"/><path class="d-soft" d="M10 140 H96" stroke-width="1.5"/><circle class="d-inkf" cx="26" cy="152" r="5"/><circle class="d-soft" cx="46" cy="152" r="5" stroke-width="1.5"/><circle class="d-soft" cx="66" cy="152" r="5" stroke-width="1.5"/><circle class="d-soft" cx="86" cy="152" r="5" stroke-width="1.5"/><rect class="d-panel" x="112" y="10" width="218" height="160" rx="6" stroke-width="2"/><rect class="d-softf" x="112" y="10" width="62" height="160" opacity="0.25"/><rect class="d-inkf" x="122" y="26" width="42" height="7"/><rect class="d-softf" x="122" y="44" width="36" height="6"/><rect class="d-softf" x="122" y="58" width="40" height="6"/><rect class="d-softf" x="122" y="72" width="30" height="6"/><rect class="d-softf" x="186" y="26" width="90" height="10"/><rect class="d-softf" x="186" y="46" width="130" height="6"/><rect class="d-softf" x="186" y="58" width="120" height="6"/><rect class="d-softf" x="186" y="70" width="126" height="6"/><rect class="d-inkf" x="186" y="90" width="70" height="16" rx="8"/></svg>', alt:"Left: a phone screen with a title bar at the top and a row of four tab icons at the bottom, the first one filled. Right: a desktop window with a side panel of links on the left, the first one bold, and the content and a normal-sized button on the right.", cap:"The same sections: a tab bar on the phone, a side panel on the desktop."},
      {list:[
        "**Phone:** a **[[top-app-bar|top app bar]]** with the screen’s title and a back arrow, and a tab bar at the bottom for the main sections (lesson 4).",
        "**Desktop:** a row of links across the top, or **[[side-navigation|side navigation]]**: a panel of links down the left. There is room to show every main section and the current one.",
        "**Use the same names** on both. If the phone tab says “Bookings”, the desktop link says “Bookings” too.",
        "**Limit the width of text** on wide screens, as Unit 6 showed ({{measure-line-length|line length}}). A desktop button doesn’t need to fill the width the way a phone button often does."
      ]}
    ]},
    {h:"System bars, edges and the keyboard", body:[
      "The screen is not all yours. Phones draw their own things on top of apps:",
      {list:[
        "the **status bar** at the top, with the time and battery, often around a camera cutout;",
        "a **home indicator** or navigation buttons at the bottom;",
        "rounded corners that cut off anything placed right in them."
      ]},
      "The part of the screen where nothing is covered is called the **[[safe-area|safe area]]**. Keep buttons, links and important text inside it. On many iPhones, that means about 50 px free at the top and 34 px at the bottom in portrait; Android phones vary. Backgrounds and photos may run to the edges.",
      "When people type, the **[[on-screen-keyboard|on-screen keyboard]]** covers a large part of the screen, often close to half. Check that the field being filled in and its button are still visible, or that the screen scrolls to show them."
    ]},
    {h:"Within thumb reach", body:[
      {h:"Your turn 2"},
      {lab:"design", tool:"poster", task:"d1u12-l5-s2", start:"app-screen", textLabel:"Your brief", t:"Your turn 2: within thumb reach",
       prompt:"Rearrange the booking screen for one-handed use: the details and Reserve in the lower half, within thumb reach, and nothing important in the top corners or at the very bottom edge. Save.",
       text:"**Within thumb reach.**\n\nThe lab opens Lantern Noodle Bar’s booking screen, 390 × 844 px. Imagine someone booking with one thumb on a crowded bus.\n\n1. Make sure **Grid** is on. Keep the top 50 px free of anything people must tap: that is where the phone’s status bar is.\n2. Make the photo shorter, about 150 px, so more of the details move up.\n3. Put the date, time and people in the lower middle of the screen.\n4. Make Reserve a strong pill, at least 48 px tall, and place it so that its bottom edge is at least 34 px above the bottom of the screen.\n5. Put Cancel as a quieter button or text **above** Reserve or beside the title, not under it, so that a slip of the thumb doesn’t cancel.\n6. Run the **Squint test**, then save.",
       rubric:["Nothing people must tap is in the top 50 px","The date, time and people are in the lower middle","Reserve is at least 48 px tall, with at least 34 px below it","Cancel is not right under Reserve","In the Squint test, Reserve is the strongest shape after the photo","I saved a version"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Top bar: 0–96 px, with “Book a table” at Y 56 and a white Arrow left at X 16, Y 54 (below the status bar).\nPhoto: X 20, Y 112, 350 × 150.\nName: Y 278. Information line: Y 308, #555555.\nCancel: moved up under the information line as a quiet text link, renamed “Not now” because nothing is booked yet, Y 352, #1F5F5B. In the lab it is just words; the handoff note asks for a tap area about 44 px tall around them (lesson 12).\nDetails: three rows from Y 560 to 680.\nReserve: pill X 20, Y 744, 350 × 56, #1F5F5B, white words. Its bottom edge is at 800, leaving 44 px below it.", label:"Model answer to Your turn 2"},
      "The model moves Cancel well away from Reserve. In lesson 2, Back was under Reserve with a 12-px gap, which is common for a harmless choice; a thumb that slips while reaching for the bottom of the screen is the reason to keep Cancel elsewhere. Some designers would leave only the back arrow at the top and remove Cancel; that is fine too. The point is that the most used action is the easiest to reach, and the risky one is the hardest to hit by accident."
    ]},
    {h:"Plan navigation for both", body:[
      {h:"Your turn 3"},
      "A town library wants an app and a website with the same six sections: **Home, Search, My loans, Events, Opening hours, Account**.",
      {ol:[
        "Sketch the **phone** version. A tab bar can hold four or five tabs. Which sections get a tab? Where do the others go?",
        "Sketch the **desktop** version, with all six sections visible.",
        "Mark the current section in both sketches in more than color.",
        "Photograph your sketches."
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Phone: a tab bar with Home, Search, My loans, Events and Account. Opening hours goes on the Home screen as a card near the top (“Open today 9–6”), and inside Account › Help as well.\nDesktop: the library name at the top left, a search box in the top bar, and a row of links: Home, My loans, Events, Opening hours, Account.\nCurrent section: a bold label and a short bar under it on both.", label:"Model answer to Your turn 3"},
      "On the phone, Search becomes a tab because people use it all the time; on the desktop it is a box that is always visible. Opening hours is checked often but quickly, so it works well as a card on Home rather than a tab. Your choices may differ, as long as the most used sections are the easiest to reach."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["The main action in a top corner","Put it in the lower middle on phones"],["Delete right next to Save","Keep risky actions apart from the main one"],["Information only in a hover","Show it, or put it behind a visible button"],["Actions only by swiping","Offer a visible button too"],["Buttons under the home indicator or the keyboard","Keep them inside the safe area and visible while typing"],["Different names for the same section","Use the same words on phone and desktop"]]}
    ]},
    {h:"Key words", body:[
      {terms:["thumb-zone","top-app-bar","side-navigation","safe-area","on-screen-keyboard","hover-state","responsive"]}
    ]}
   ],
   try:[
    {id:"d1u12-l5-x1", after:1, type:"mcq", q:"Where should the most used action go on a phone screen?", options:[
      {t:"In the lower middle, within thumb reach", ok:true, why:"Thumbs reach the lower middle in most grips."},
      {t:"In the top corner on the far side from the thumb", why:"That is the hardest place to reach with one hand."},
      {t:"Hidden behind a swipe", why:"Gestures are invisible; the main action must be visible."},
      {t:"In the status bar", why:"The status bar belongs to the phone, not the app."}
    ]},
    {id:"d1u12-l5-x2", after:1, type:"mcq", fig:'<svg viewBox="0 0 340 196"><text x="10" y="16" font-weight="bold">B</text><rect class="d-panel" x="30" y="24" width="110" height="166" rx="14" stroke-width="2"/><rect class="d-inkf" x="40" y="40" width="90" height="20" rx="10"/><rect class="d-softf" x="40" y="80" width="80" height="6"/><rect class="d-softf" x="40" y="92" width="90" height="6"/><rect class="d-softf" x="40" y="104" width="70" height="6"/><text x="180" y="16" font-weight="bold">A</text><rect class="d-panel" x="200" y="24" width="110" height="166" rx="14" stroke-width="2"/><rect class="d-softf" x="210" y="40" width="80" height="6"/><rect class="d-softf" x="210" y="52" width="90" height="6"/><rect class="d-softf" x="210" y="64" width="70" height="6"/><rect class="d-inkf" x="210" y="150" width="90" height="20" rx="10"/></svg>', alt:"Two phone screens with the same text and the same dark button. In B, the button is at the top of the screen. In A, it is near the bottom, above a small gap.", q:"Which layout is easier for one-handed booking?", options:[
      {t:"A", ok:true, why:"The button is in the lower part, within thumb reach, and not on the very edge."},
      {t:"B", why:"A button at the top is a stretch for a thumb on a large phone."}
    ]},
    {id:"d1u12-l5-x3", after:2, type:"mcq", q:"A shop’s website shows the delivery price only when the pointer rests over the basket. What is the problem?", options:[
      {t:"Phones have no hover, so many never see it", ok:true, why:"Hover is a bonus on desktops; important information must be visible."},
      {t:"Hover effects are banned by WCAG 2.2", why:"They are allowed; they just can’t be the only way."},
      {t:"Delivery prices should never be shown before payment", why:"People need the price before they decide."},
      {t:"Hover makes the page load slowly", why:"Speed is not the problem."}
    ]},
    {id:"d1u12-l5-x4", after:5, type:"sort", q:"Sort each pattern: is it more typical of phones or of desktops?", buckets:["Phone","Desktop"], items:[
      {t:"A tab bar at the bottom", b:0, why:"Within thumb reach on a narrow screen."},
      {t:"A side panel of links", b:1, why:"Wide screens have room for it."},
      {t:"A full-width button at the bottom", b:0, why:"Easy for a thumb; too big on a wide screen."},
      {t:"Several columns side by side", b:1, why:"Phones usually show one column."},
      {t:"A hint that appears on hover", b:1, why:"Only pointers can hover."}
    ]},
    {id:"d1u12-l5-x5", after:6, type:"mcq", q:"What is the safe area of a phone screen?", options:[
      {t:"The part no system bar or cutout covers", ok:true, why:"Keep buttons and important text inside it."},
      {t:"The part of the screen protected by a password", why:"That is about security, not layout."},
      {t:"The top half of the screen", why:"The safe area is almost the whole screen, minus the system parts."},
      {t:"The bottom 34 px of the screen, near the home indicator", why:"That strip is often covered by the home indicator."}
    ]},
    {id:"d1u12-l5-x6", after:6, type:"mcq", q:"Mateus types his email in a form on his phone. The Send button is at the bottom of the screen. What should the designer check?", options:[
      {t:"That the keyboard doesn’t hide the field and the button", ok:true, why:"The on-screen keyboard can cover close to half the screen."},
      {t:"That the button turns red while he types", why:"A color change doesn’t solve a hidden button."},
      {t:"That the keyboard is in a pleasant color that matches the brand", why:"The app doesn’t control that, and it isn’t the problem."},
      {t:"That the form has no button at all", why:"People need a clear way to send."}
    ]},
    {id:"d1u12-l5-x8", after:6, type:"match", q:"Match each problem to a better design.", pairs:[["A price shown only on hover","Show the price on the page","Phones have no hover."],["Delete only by swiping left","Add a visible Delete button","Gestures are hidden; WCAG 2.5.1 asks for a single-tap way too."],["The Send button hidden by the keyboard","Let the screen scroll so the button shows","People must see the button while typing."],["Delete right next to Save","Move Delete away from Save","A slip of the thumb shouldn’t cause harm."]]},
    {id:"d1u12-l5-x7", after:5, type:"mcq", fig:'<svg viewBox="0 0 340 186"><text x="10" y="16" font-weight="bold">B</text><rect class="d-panel" x="10" y="24" width="320" height="64" rx="4" stroke-width="1.5"/><rect class="d-softf" x="20" y="36" width="300" height="5"/><rect class="d-softf" x="20" y="46" width="296" height="5"/><rect class="d-softf" x="20" y="56" width="300" height="5"/><rect class="d-inkf" x="20" y="68" width="300" height="12" rx="6"/><text x="10" y="108" font-weight="bold">A</text><rect class="d-panel" x="10" y="116" width="320" height="64" rx="4" stroke-width="1.5"/><rect class="d-softf" x="10" y="116" width="60" height="64" opacity="0.3"/><rect class="d-softf" x="84" y="128" width="170" height="5"/><rect class="d-softf" x="84" y="138" width="166" height="5"/><rect class="d-softf" x="84" y="148" width="160" height="5"/><rect class="d-inkf" x="84" y="160" width="80" height="12" rx="6"/></svg>', alt:"Two desktop pages. In B, the text and a button stretch across the whole width. In A, there is a side panel of links on the left, the text is narrower, and the button is a normal size.", q:"Which desktop layout uses the wide screen better?", options:[
      {t:"A", ok:true, why:"Navigation is visible, lines are a comfortable length, and the button is a normal size."},
      {t:"B", why:"It is the phone layout stretched: long lines and a huge button."}
    ]}
   ],
   apply:{intro:"Use this lesson this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"One-hand test", how:["Use your favorite app with one hand for five minutes.","Which actions were hard to reach? Where would you move them?"]},
     {t:"Phone and computer", how:["Open one service you use on both a phone and a computer.","Compare the navigation. Are the names the same? What moved?"]},
     {t:"Reflect", how:["Which gesture did you learn by accident, because nothing showed it?","How would you make it visible?"]}
   ], proof:"Sketches of how people hold their phones, a saved one-handed booking screen, and phone and desktop sketches for the library."},
   read:[{book:"mdn", where:"Core learning modules → Accessibility → “Mobile accessibility”", note:"Optional. Touch, gestures and small screens from the builder’s side."}],
   sources:[
     {t:"W3C: What’s new in WCAG 2.2 (2.5.7 Dragging Movements)", url:"https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/"},
     {t:"Apple Human Interface Guidelines: Accessibility (spacing between controls)", url:"https://developer.apple.com/design/human-interface-guidelines/accessibility"}
   ]
  },
  /* ===================== LESSON 6 · Accessibility in practice ===================== */
  {id:"d1u12-l6", title:"Accessibility in practice: WCAG on screens", minutes:80,
   hook:{q:"Who benefits from big buttons, captions and clear labels?", options:["Nearly everyone, at some time","Only blind people","Only people over 80"], answer:0,
     reveal:"**Nearly everyone.** A person with one arm, a person with a broken wrist and a parent holding a baby all need to use a phone with one hand. Captions help deaf people, and also everyone on a noisy train. Accessibility is part of good design, not an extra. This lesson turns WCAG, the web’s accessibility standard, into checks you can do on any screen."},
   goals:[
     "Explain WCAG’s four principles and its levels A, AA and AAA",
     "Check a screen against ten common WCAG 2.2 success criteria",
     "Describe how people use screen readers, zoom, keyboards and voice control",
     "Write accessibility notes that travel with a design"
   ],
   learn:[
    {h:"Accessibility is for everyone", body:[
      {lead:"The World Health Organization estimates that about 1.3 billion people, around one in six, live with a significant disability. Many more have a temporary injury, or are in a difficult situation."},
      "Microsoft’s inclusive design guide shows this as a spectrum. The same need can be **permanent** (one arm), **temporary** (a broken wrist) or **situational** (holding a baby). A design that works for the first person also works for the other two. This is why accessibility is part of {{design-ethics-accessibility|design ethics}} from the start (Unit 1), and why it belongs to [[inclusive-design|inclusive design]]."
    ]},
    {h:"WCAG in four words", body:[
      "The main standard is **[[wcag|WCAG]]**, the Web Content Accessibility Guidelines from the W3C. Version 2.2 became a W3C Recommendation on October 5, 2023. Apps use it too. Its rules, called **success criteria**, are grouped under four principles, often remembered as **[[pour-principles|POUR]]**:",
      {list:[
        "**Perceivable:** people can see or hear the content, for example through text alternatives and contrast.",
        "**Operable:** people can use every control, by touch, mouse, keyboard or voice.",
        "**Understandable:** the content and the controls make sense and behave predictably.",
        "**Robust:** the content works with today’s and tomorrow’s browsers and assistive technology."
      ]},
      "Each criterion has a **[[conformance-level|level]]**: **A** (the basics), **AA** (the usual target) or **AAA** (the strictest). Many laws and public-sector rules point to level AA, often of version 2.1."
    ]},
    {h:"A screen checklist", body:[
      "You met some of these rules in earlier units. Here are ten that matter on almost every screen.",
      {table:[["Check","WCAG 2.2"],["Text contrast at least 4.5 : 1 (3 : 1 for large text)","1.4.3, AA"],["The parts that show a control, such as a field’s edge or an icon, at least 3 : 1","1.4.11, AA"],["Color is never the only signal","1.4.1, A"],["Text can grow to 200% and the layout reflows at 320 CSS px","1.4.4 and 1.4.10, AA"],["Images and icon buttons have text alternatives","1.1.1, A"],["Every control works with a keyboard","2.1.1, A"],["The keyboard focus is always visible","2.4.7, AA"],["Targets at least 24 × 24 CSS px, or well spaced","2.5.8, AA"],["Fields have labels or instructions","3.3.2, A"],["A control’s name includes its visible words","2.5.3, A"]]},
      "Unit 4 explained contrast ({{wcag-color-contrast|WCAG contrast}}), Unit 6 text size and reflow ({{accessible-typography|accessible type}}), and Unit 9 text alternatives ({{accessible-graphics|accessible graphics}}). This lesson puts them together on one screen."
    ]},
    {h:"Contrast for controls: what 1.4.11 asks", body:[
      "Success Criterion 1.4.11 Non-text Contrast asks for **3 : 1** for the “visual information required to identify” a control. Read those words carefully: the rule is about whatever shows that something is a control.",
      {list:[
        "**A field** is often shown only by its border or bottom line. That edge must be 3 : 1 against the page (lesson 3).",
        "**A button with words**, such as a pale pill that says “Cancel”, is already shown by its words. W3C’s guidance says that such a button doesn’t need a 3 : 1 border or background. Its words still need 4.5 : 1.",
        "**An icon button** with no words, such as a gear, is shown by its icon, so the icon needs 3 : 1.",
        "**Focus rings and states**, such as the tick in a checkbox, need 3 : 1 too."
      ]},
      "So the pale #E7F2F1 pills in this unit’s models pass. They are only 1.14 : 1 against the white page, but their words, at 6.45 : 1, show that they are buttons. W3C still encourages designers to show the edge of every control, because a clear edge makes buttons easier for some people to find."
    ]},
    {h:"How people use screens differently", body:[
      "People use **[[assistive-technology|assistive technology]]**: software or devices that help them use a screen.",
      {list:[
        "A **[[screen-reader|screen reader]]** reads the screen aloud: VoiceOver on Apple devices, TalkBack on Android, NVDA or Narrator on Windows. It reads each part in order and announces what it is: “Reserve table, button.”",
        "**Zoom and large text** make everything bigger. The layout must reflow instead of cutting words off.",
        "**[[keyboard-access|Keyboard access]]**: some people use only a keyboard, or a switch device that acts like one, moving from control to control with Tab.",
        "**Voice control**, such as Voice Control on Apple devices and Voice Access on Android, lets people say “Tap Reserve table.” This works only if the button’s name includes the words people see. That is rule 2.5.3, Label in Name."
      ]},
      "Two design decisions matter a lot for all of these:",
      {list:[
        "Every control needs an **[[accessible-name|accessible name]]**. A back arrow with no name is read as just “button”. Give it the name “Back”.",
        "The **[[screen-reading-order|reading order]]** must follow the visual order: title, details, then the main button. If the code puts the button first, a screen-reader user hears “Reserve table” before knowing what is being reserved."
      ]}
    ]},
    {h:"Try a different way of using your phone", body:[
      {h:"Your turn 1"},
      "Spend ten minutes using your phone or computer in a different way.",
      {ol:[
        "**On a phone:** set the text size to the largest setting (under **Display** or **Accessibility**; if your phone looks different, search the settings for “text size”). Use two apps you know: send a message, look something up. Write what broke and what worked.",
        "**On a computer (optional):** open a shop or a news website. Without the mouse, press **Tab** to move from link to link, and **Enter** to follow one. Can you always see where you are? Can you reach the main button?",
        "**If you want to try a screen reader**, first look up how to turn it off on your device. VoiceOver and TalkBack change how taps work while they are on.",
        "Write three things you noticed."
      ]},
      "Common findings are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**What learners often find in Your turn 1.**",
      {list:[
        "With the largest text, some apps grow neatly and others cut words off with “…” or let text overlap. Buttons with fixed heights often break first.",
        "With the keyboard, many websites show a clear focus ring. Some show nothing, so you lose your place at once.",
        "On some pages, Tab first goes through dozens of menu links before the main content. Good sites offer a “Skip to main content” link.",
        "Icon buttons without names are read as “button” by screen readers, so people can’t tell what they do."
      ]},
      "Every problem you met is a design decision someone could have made differently."
    ]},
    {h:"Notes that travel with the design", body:[
      "A picture of a screen can’t show reading order, names or behavior. Designers add **[[accessibility-annotation|accessibility notes]]** (annotations) beside the design, so developers build it correctly.",
      {fig:'<svg viewBox="0 0 340 250"><rect class="d-panel" x="10" y="6" width="150" height="238" rx="14" stroke-width="2"/><rect class="d-softf" x="10" y="20" width="150" height="30" opacity="0.4"/><path class="d-ink" d="M30 28 L22 35 L30 42" stroke-width="2.5" stroke-linecap="round"/><rect class="d-softf" x="44" y="31" width="70" height="8"/><rect class="d-soft" x="20" y="62" width="130" height="52" stroke-width="1.5"/><rect class="d-softf" x="20" y="124" width="90" height="9"/><rect class="d-softf" x="20" y="140" width="120" height="6"/><rect class="d-softf" x="20" y="160" width="110" height="6"/><rect class="d-softf" x="20" y="172" width="110" height="6"/><rect class="d-inkf" x="20" y="208" width="130" height="24" rx="12"/><g class="d-gold" stroke-width="1.5"><circle cx="26" cy="54" r="8"/><circle cx="124" cy="56" r="8"/><circle cx="118" cy="128" r="8"/><circle cx="148" cy="152" r="8"/><circle cx="140" cy="176" r="8"/><circle cx="150" cy="200" r="8"/></g><g font-weight="bold"><text x="26" y="58" text-anchor="middle" class="s">1</text><text x="124" y="60" text-anchor="middle" class="s">2</text><text x="118" y="132" text-anchor="middle" class="s">3</text><text x="148" y="156" text-anchor="middle" class="s">4</text><text x="140" y="180" text-anchor="middle" class="s">5</text><text x="150" y="204" text-anchor="middle" class="s">6</text></g><text x="176" y="30" class="s">1 Back button:</text><text x="176" y="46" class="s">name “Back”</text><text x="176" y="68" class="s">2 Heading 1:</text><text x="176" y="84" class="s">“Book a table”</text><text x="176" y="106" class="s">Photo: decorative,</text><text x="176" y="122" class="s">no alt text</text><text x="176" y="144" class="s">3 Heading 2: name</text><text x="176" y="166" class="s">4, 5 Details, each</text><text x="176" y="182" class="s">a button to change</text><text x="176" y="204" class="s">6 Button:</text><text x="176" y="220" class="s">“Reserve table”</text></svg>', alt:"A phone screen with numbered gold circles 1 to 6 on its parts, and notes beside it: 1 Back button, name Back. 2 Heading 1, Book a table. Photo: decorative, no alt text. 3 Heading 2, the restaurant name. 4 and 5 Details, each a button to change. 6 Button, Reserve table.", cap:"Accessibility notes: reading order, names, headings and what to skip."},
      {list:[
        "**Reading order**: number the parts in the order a screen reader should read them.",
        "**Names** for every control, especially icon-only buttons.",
        "**Headings**: which text is a heading, and its level.",
        "**Images**: alt text, or “decorative” if it adds nothing.",
        "**Behavior**: what happens on error, at 200% text, and while loading."
      ]}
    ]},
    {h:"Fix the screen for access", body:[
      {h:"Your turn 2"},
      {lab:"design", tool:"poster", task:"d1u12-l6-s2", start:"app-screen", textLabel:"Your brief", t:"Your turn 2: fix the screen for access",
       prompt:"Find and fix the contrast and target-size problems on the booking screen, so that every text shows ✓ and every control is easy to tap. Save.",
       text:"**Fix the screen for access.**\n\nThe lab opens Lantern Noodle Bar’s plain booking screen. It has at least four accessibility problems.\n\n1. Select each text block in turn and read the contrast line under **Color**. Write down every one that shows ⚠ or says “just under”.\n2. **Information line:** make it darker, such as #555555.\n3. **Reserve:** give the pill a dark **Fill**, such as #1F5F5B, and make its word white. The pill should also stand out clearly from the white page. Leave it where it is, at Y 740.\n4. **Make room for Cancel.** Cancel needs a tap area at least 44 px tall, but there are only 52 px under Reserve, and lesson 6 keeps Cancel away from under Reserve and out of the bottom 34 px. Put it **above** Reserve instead. Tap **＋ Shape**, choose **Pill**, and set X 20, Y 676, **Width** 350, **Height** 48, **Fill** #E7F2F1. Then select the word Cancel, make it #1F5F5B, **Size** 16, **Weight** 600, and type **Y** 690, so that it is centered on the pale pill.\n5. Check that nothing people must tap is smaller than 24 × 24 px.\n6. Select every text block again. All of them should show ✓. Save.",
       rubric:["Every text block shows ✓ for contrast","The Reserve pill is dark and stands out from the page","Cancel has a tap area at least 44 px tall","Nothing people must tap is smaller than 24 × 24 px","Reserve is still the main action","I saved a version"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Problems found: the information line #777777 on white, 4.48 (just under 4.5) ⚠; Reserve’s words #F0F0F0 on #9A9A9A, 2.47 ⚠; Cancel #9A9A9A on white, 2.81 ⚠; Cancel’s tap area only about 18 px tall.\nFixes: information line #555555 (7.46 : 1 ✓). Reserve pill #1F5F5B with white words (7.38 : 1 ✓); the pill against the white page is 7.38 : 1 too. Reserve stays at Y 740, with 52 px free below it.\nCancel: moved above Reserve, #1F5F5B, 16 px, Weight 600, Y 690 (7.38 : 1 ✓), on a pale #E7F2F1 pill X 20, Y 676, 350 × 48 (6.45 : 1 ✓). 16 px between the two pills.\nAll targets are at least 48 px tall.", label:"Model answer to Your turn 2"},
      "Notice the information line. At 4.48, it misses the rule by only a little and looks fine to many people. But rules need a line somewhere, and the people it protects are the ones for whom “a little” matters. The pale Cancel pill, at 1.14 : 1 against the page, is fine: its word shows that it is a button."
    ]},
    {h:"Write the notes", body:[
      {h:"Your turn 3"},
      "Write accessibility notes for your fixed booking screen, on paper or in your notes. Use the model figure in this lesson as a guide.",
      {ol:[
        "Number the parts in reading order.",
        "Give each control a name, including any icon-only button.",
        "Say which text is a heading, and which level.",
        "Write alt text for the photo, or say it is decorative.",
        "Write what should happen when the text is set to 200%."
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"1 Heading 1: “Book a table”\nPhoto: decorative (it shows a pattern, not the food), no alt text\n2 Heading 2: “Lantern Noodle Bar”\n3 Text: “Open today until 10 p.m. · 0.4 miles away · Noodles, dumplings, vegetarian dishes”\n4 Button: “Date: Friday, June 12”\n5 Button: “Time: 7:30 p.m.”\n6 Button: “People: 2”\n7 Button: “Reserve table”\n8 Button: “Cancel”\nAt 200% text: the information line wraps onto more lines, the details move down, the screen scrolls, and Reserve stays at the bottom of the scrolled content. No text is cut off.", label:"Model answer to Your turn 3"},
      "If your screen had a back arrow, its name would be “Back”. If the photo showed real dishes, it would need short alt text, such as “Bowls of noodles and dumplings on a wooden table.”"
    ]},
    {h:"No shortcuts", body:[
      {list:[
        "**Automatic checkers help, but find only part of the problems.** A tool can measure contrast. It can’t judge whether alt text is useful or whether an error message makes sense.",
        "**Accessibility overlays** are add-on widgets that promise to make a website accessible with one line of code. Many accessibility experts and disabled users have criticized them. They don’t replace accessible design.",
        "**Test with disabled people.** Lessons 9 and 10 show how to run small tests. Including people who use assistive technology finds problems no checklist will."
      ]},
      {key:"Accessible design is good design checked carefully: clear structure, strong contrast, big targets, visible focus, and words that say what things do."}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Treating accessibility as a last step","Plan it from the first sketch"],["Text that is “nearly” 4.5 : 1","Check the number; 4.48 fails"],["Icon buttons with no names","Give every control a name"],["Reading order that differs from the visual order","Number the order in your notes"],["Relying on an overlay or one checker","Design accessibly, check by hand, test with people"]]}
    ]},
    {h:"Key words", body:[
      {terms:["wcag","pour-principles","conformance-level","assistive-technology","accessible-name","screen-reading-order","accessibility-annotation"]},
      "Read more: [What’s new in WCAG 2.2](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/) from W3C."
    ]}
   ],
   try:[
    {id:"d1u12-l6-x1", after:1, type:"match", q:"Match each WCAG principle to an example.", pairs:[["Perceivable","Alt text for an image, and enough contrast","People can see or hear it."],["Operable","Every button works with a keyboard","People can use it."],["Understandable","An error message that says how to fix it","People can make sense of it."],["Robust","Code that works with screen readers","It works with assistive technology."]]},
    {id:"d1u12-l6-x2", after:1, type:"mcq", q:"Which WCAG level do many laws and public-sector rules point to?", options:[
      {t:"AA", ok:true, why:"Level AA is the usual target."},
      {t:"A only", why:"A is the minimum; most rules ask for AA."},
      {t:"AAA for every page", why:"AAA is the strictest level; W3C doesn’t expect whole sites to meet it."},
      {t:"WCAG has no levels", why:"It has three: A, AA and AAA."}
    ]},
    {id:"d1u12-l6-x3", after:2, type:"mcq", q:"The lab shows “4.48 (just under 4.5)” for 14-px text. Does it pass WCAG level AA?", options:[
      {t:"No, 4.5 : 1 is the minimum", ok:true, why:"The rule uses the exact value, and 4.48 is below 4.5."},
      {t:"Yes: 4.48 rounds up to 4.5", why:"Pass or fail uses the exact value, not a rounded one."},
      {t:"Yes: 14 px counts as large text", why:"Large text starts at 24 px, or about 18.66 px bold."},
      {t:"It depends on the brand colors the company chose", why:"The rule is a number, not a matter of taste."}
    ]},
    {id:"d1u12-l6-x4", after:4, type:"mcq", fig:'<svg viewBox="0 0 340 100"><rect class="d-panel" x="10" y="10" width="320" height="80" rx="8" stroke-width="1.5"/><circle class="d-ink" cx="60" cy="50" r="12" stroke-width="3"/><circle class="d-ink" cx="60" cy="50" r="4" stroke-width="2"/><path class="d-ink" d="M60 30 V36 M60 64 V70 M40 50 H46 M74 50 H80 M46 36 L50 40 M70 60 L74 64 M74 36 L70 40 M50 60 L46 64" stroke-width="3" stroke-linecap="round"/><path class="d-soft" d="M100 50 H130" stroke-width="1.5" stroke-dasharray="4 3"/><rect class="d-gold" x="140" y="32" width="170" height="36" rx="18" stroke-width="1.5"/><text x="225" y="55" text-anchor="middle">“button”</text></svg>', alt:"A gear icon with no label. A dashed line leads to a speech bubble with the single word button, which is all a screen reader says.", q:"An icon button shows only a gear. What does it need so that a screen-reader user knows what it does?", options:[
      {t:"An accessible name, such as “Settings”", ok:true, why:"Without a name, it is read as just “button”."},
      {t:"A brighter color that stands out from the page", why:"Color doesn’t help someone who can’t see the screen."},
      {t:"A bigger gear", why:"Size helps tapping, not knowing what it does."},
      {t:"A sound when it is tapped", why:"The person needs to know before tapping."}
    ]},
    {id:"d1u12-l6-x5", after:4, type:"mcq", q:"A button shows the words “Reserve table”, but its name in the code is “Submit form”. Lerato uses voice control and says “Tap Reserve table”. What happens?", options:[
      {t:"It may fail, because the name lacks the visible words", ok:true, why:"WCAG 2.5.3 Label in Name asks the name to include the visible words."},
      {t:"It always works, because voice control reads the screen", why:"Voice control uses the control’s name."},
      {t:"The phone books two tables, one for each of the two names", why:"Names don’t create extra actions."},
      {t:"Nothing is wrong, because names never matter", why:"Names are how assistive technology finds controls."}
    ]},
    {id:"d1u12-l6-x6", after:0, type:"match", q:"Microsoft’s inclusive design guide shows the same need as permanent, temporary or situational. Match each person to the type.", pairs:[["Ahmad has one arm","Permanent","A lasting condition."],["Ji-woo broke her wrist last week","Temporary","It will heal."],["Rafael is holding a sleeping baby","Situational","The situation limits him for now."]]},
    {id:"d1u12-l6-x7", after:12, type:"mcq", q:"A company adds a one-line “accessibility overlay” widget to its website. Is the site now accessible?", options:[
      {t:"No: overlays can’t replace accessible design", ok:true, why:"Many experts and disabled users have criticized them."},
      {t:"Yes, the widget finds and fixes every problem automatically", why:"No tool can judge every problem, such as poor alt text or unclear errors."},
      {t:"Yes, if the widget has a blue icon", why:"The icon changes nothing."},
      {t:"Only on desktop computers", why:"The problem is the same on every device."}
    ]},
    {id:"d1u12-l6-x9", after:12, type:"sort", q:"Sort each check: can an automatic checker measure it, or does it need a person to judge?", buckets:["A tool can measure it","A person must judge it"], items:[
      {t:"The contrast ratio of a text color", b:0, why:"It is a calculation from two colors."},
      {t:"Whether an image has any alt text at all", b:0, why:"A tool can see if the text is missing."},
      {t:"Whether the alt text is useful", b:1, why:"Only a person can judge what the image means here."},
      {t:"Whether an error message makes sense", b:1, why:"Meaning needs human judgment."},
      {t:"Whether the reading order makes sense", b:1, why:"A tool can list the order, but a person judges it."},
      {t:"The size of a tap target in pixels", b:0, why:"It is a measurement."}
    ]},
    {id:"d1u12-l6-x8", after:2, type:"mcq", fig:'<svg viewBox="0 0 340 120"><text x="10" y="18" font-weight="bold">A</text><text x="10" y="42" class="s">Email</text><rect class="d-panel" x="10" y="50" width="150" height="34" rx="4" stroke-width="0.6" opacity="0.5"/><text x="180" y="18" font-weight="bold">B</text><text x="180" y="42" class="s">Email</text><rect class="d-ink" x="180" y="50" width="150" height="34" rx="4" stroke-width="2"/></svg>', alt:"Two email fields with the label Email above them. In A, the box outline is very faint, almost invisible. In B, the box outline is dark and clear.", q:"Which field meets WCAG 1.4.11 Non-text Contrast more clearly?", options:[
      {t:"A", why:"A very faint outline makes the field hard to find."},
      {t:"B", ok:true, why:"People need to see where the field is; its edge needs at least 3 : 1."}
    ]},
    {id:"d1u12-l6-x10", after:3, type:"mcq", fig:'<svg viewBox="0 0 340 110"><text x="10" y="18" font-weight="bold">A</text><rect class="d-panel" x="10" y="26" width="150" height="78" rx="8" stroke-width="1.5"/><rect class="d-softf" x="22" y="48" width="126" height="34" rx="17" opacity="0.15"/><text x="85" y="70" text-anchor="middle" font-weight="bold">Cancel</text><text x="180" y="18" font-weight="bold">B</text><rect class="d-panel" x="180" y="26" width="150" height="78" rx="8" stroke-width="1.5"/><text x="192" y="48" font-weight="bold">Email</text><rect class="d-soft" x="192" y="56" width="126" height="32" rx="3" stroke-width="1" opacity="0.35"/></svg>', alt:"A: a very pale pill with the bold word Cancel on it. B: the label Email above an empty field whose border is a faint light gray line.", q:"One of these fails WCAG 1.4.11 Non-text Contrast. Which one?", options:[
      {t:"A", why:"The word Cancel already shows that it is a button, so the pale pill doesn’t need 3 : 1."},
      {t:"B", ok:true, why:"The faint border is the only thing that shows where the field is, so it needs 3 : 1."}
    ]}
   ],
   apply:{intro:"Use this lesson this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Check one real screen", how:["Choose a screen you made or use often, such as a club website or a shared form.","Go through the ten checks in this lesson. Fix, or report, the first problem you find."]},
     {t:"Learn one assistive feature", how:["Find one accessibility feature on your own phone that you didn’t know, such as a magnifier, captions or voice control.","Use it for a few minutes and note who it might help."]},
     {t:"Reflect", how:["Which problem from Your turn 1 surprised you?","Which check will you do every time from now on?"]}
   ], proof:"Notes from using a phone in a different way, a saved booking screen where every text shows ✓, and accessibility notes for it."},
   read:[{book:"mdn", where:"Core learning modules → Accessibility → “What is accessibility?”", note:"Free. Who accessibility is for, the kinds of disability, and how the web supports them."}],
   sources:[
     {t:"W3C: What’s new in WCAG 2.2", url:"https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/"},
     {t:"W3C: WCAG 2 Overview", url:"https://www.w3.org/WAI/standards-guidelines/wcag/"},
     {t:"W3C: Understanding Success Criterion 1.4.11 Non-text Contrast (buttons with text, field borders)", url:"https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html"},
     {t:"Apple Human Interface Guidelines: Accessibility", url:"https://developer.apple.com/design/human-interface-guidelines/accessibility"}
   ]
  },
  /* ===================== LESSON 7 · Design systems and components ===================== */
  {id:"d1u12-l7", title:"Design systems and components", minutes:75,
   hook:{q:"Forty people work on one app. Why might every screen end up with slightly different buttons?", options:["Each person makes their own version unless they share ready-made parts","Phones change the buttons by themselves","Buttons are always random"], answer:0,
     reveal:"**Unless they share parts, each person makes their own.** One designer rounds the corners a little more, another picks a slightly different green. After a year, the app looks like ten apps. A design system stops this: shared rules and ready-made parts that everyone uses. Unit 2 introduced the idea; this lesson shows how it works."},
   goals:[
     "Explain what a design system contains: tokens, components, patterns and guidance",
     "Name design tokens by their purpose and use them consistently",
     "Build a small family of buttons from shared tokens",
     "Describe how components, variants and instances work in a design tool such as Penpot"
   ],
   learn:[
    {h:"One product, many hands", body:[
      {lead:"A **[[design-system|design system]]** is a shared set of rules and ready-made parts that many people use to build consistent products."},
      {fig:'<svg viewBox="0 0 340 214"><rect class="d-lup" x="20" y="166" width="300" height="40" rx="6" stroke-width="2"/><rect class="d-gold" x="50" y="118" width="240" height="40" rx="6" stroke-width="2"/><rect class="d-sage" x="80" y="70" width="180" height="40" rx="6" stroke-width="2"/><rect class="d-rose" x="110" y="22" width="120" height="40" rx="6" stroke-width="2"/><text x="170" y="47" text-anchor="middle" font-weight="bold">Screens</text><text x="170" y="95" text-anchor="middle" font-weight="bold">Patterns</text><text x="170" y="143" text-anchor="middle" font-weight="bold">Components</text><text x="170" y="191" text-anchor="middle" font-weight="bold">Tokens</text><text x="22" y="16" class="s">built from what is below</text></svg>', alt:"A pyramid of four layers. At the bottom, Tokens. Above it, Components. Above that, Patterns. At the top, Screens. A note says each layer is built from what is below.", cap:"Tokens build components; components build patterns; patterns build screens."},
      {list:[
        "**Tokens**: named values, such as colors, sizes and spacing.",
        "**Components**: reusable parts, such as buttons, fields and tab bars.",
        "**Patterns**: ways of combining components for common tasks, such as “ask for a date” or “confirm a deletion”.",
        "**Guidance**: when to use each part, when not to, and how to make it accessible. Often there is matching code too."
      ]},
      "Well-known public examples include Google’s **Material Design** (2014), IBM’s **Carbon**, the UK government’s **GOV.UK Design System** and the **U.S. Web Design System**. Apple’s **Human Interface Guidelines** are mostly guidance for its platforms. You can read all of them free online."
    ]},
    {h:"Design tokens", body:[
      "A **[[design-token|design token]]** is a named value that the whole team uses instead of typing the value each time.",
      {table:[["Token","Value","Used for"],["color-primary","#1F5F5B","Primary buttons, links, current tab"],["color-on-primary","#FFFFFF","Words on primary buttons"],["color-text","#222222","Body text"],["color-text-muted","#555555","Secondary text"],["space-8 / space-16 / space-24","8 / 16 / 24 px","Gaps and padding"],["radius-button","26 px","Corners of buttons"]]}
    ]},
    {h:"Using tokens well", body:[
      {list:[
        "**Name by purpose, not by look.** “color-primary” still makes sense if the brand changes from teal to purple; “teal-dark” doesn’t.",
        "**Use a small scale.** A few spacing steps, such as 8, 16, 24 and 32, keep layouts calm. Unit 7 called this a [[spacing-scale|spacing scale]].",
        "**Check pairs once.** If color-on-primary on color-primary passes contrast, every primary button passes."
      ]},
      "In code, tokens often become CSS variables ([[custom-property|custom properties]]), so one change updates every screen. In October 2025, the W3C Design Tokens Community Group published the first stable version of a shared file format for tokens, so that design tools and code can exchange them."
    ]},
    {h:"Components, variants and instances", body:[
      "A **[[ui-component|component]]** is a reusable part of an interface, such as a button, a text field or a tab bar. It is built once, from tokens, and then used everywhere.",
      {list:[
        "A component can have **[[component-variant|variants]]**: versions of the same part for different jobs. A button might come in primary, secondary and text variants, in two sizes, and in each state from lesson 2.",
        "In a design tool, you draw the **main component** once. Each copy you place on a screen is an **[[component-instance|instance]]**. When you change the main component, every instance updates. One change fixes two hundred screens.",
        "An instance can change its words, such as “Reserve table” or “Pay $24.50”, but it keeps its shape, colors and spacing."
      ]},
      {fig:'<svg viewBox="0 0 340 176"><rect class="d-inkf" x="14" y="18" width="150" height="40" rx="20"/><text class="d-panel" stroke-width="0" x="89" y="43" text-anchor="middle" font-weight="bold">Button</text><text x="14" y="78" class="s">main component</text><path class="d-soft" d="M170 38 C200 38 200 30 214 30 M170 38 C200 38 200 88 214 88 M170 38 C200 38 200 146 214 146" stroke-width="1.5" stroke-dasharray="4 3"/><rect class="d-inkf" x="218" y="12" width="110" height="34" rx="17"/><text class="d-panel" stroke-width="0" x="273" y="34" text-anchor="middle" font-weight="bold">Reserve</text><rect class="d-inkf" x="218" y="70" width="110" height="34" rx="17"/><text class="d-panel" stroke-width="0" x="273" y="92" text-anchor="middle" font-weight="bold">Pay $24.50</text><rect class="d-inkf" x="218" y="128" width="110" height="34" rx="17"/><text class="d-panel" stroke-width="0" x="273" y="150" text-anchor="middle" font-weight="bold">Send</text><text x="14" y="120" class="s">Change the main</text><text x="14" y="136" class="s">component, and every</text><text x="14" y="152" class="s">instance updates.</text></svg>', alt:"A main button component on the left, with dashed lines to three instances on the right: Reserve, Pay $24.50 and Send. All three have the same shape and color but different words.", cap:"One main component, three instances with their own words."}
    ]},
    {h:"Take an inventory", body:[
      {h:"Your turn 1"},
      "Take screenshots of **three different screens** in one app you use. Then look only at the buttons.",
      {ol:[
        "Count how many **different kinds** of buttons you see: different shapes, colors, sizes or corner styles.",
        "Group them: which ones are clearly the same component? Which look almost the same but not quite?",
        "Write down any button that doesn’t fit with the others."
      ]},
      "This is a small **[[interface-inventory|interface inventory]]**, a list of every version of a part that exists. Teams often start a design system this way. Common findings are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**What learners often find in Your turn 1.**",
      {list:[
        "Big apps usually have three or four kinds of button that repeat. Typically: a filled primary, an outlined or pale secondary, a text button, and sometimes a red one for deleting.",
        "Smaller apps often have near-duplicates: two greens, two corner styles, or a button that is 2 px taller on one screen.",
        "Older screens inside an app may still use an older style, because nobody has updated them yet."
      ]},
      "Near-duplicates are the most common sign of a missing design system. Each one is small, but together they make an app feel less trustworthy."
    ]},
    {h:"Patterns and guidance", body:[
      "A **[[ui-pattern|pattern]]** is a proven way to solve a task that comes up again and again, built from components. For example, a “confirm deletion” pattern might say: show what will be deleted, use a red destructive button with a clear label, put a quieter Keep button next to it, and offer Undo afterwards.",
      "Good systems write **guidance** for each component and pattern:",
      {list:[
        "what it is for, and when **not** to use it;",
        "its variants, sizes and states;",
        "do and don’t examples;",
        "content rules, such as “labels start with a verb”;",
        "accessibility notes: name, focus, target size, contrast."
      ]},
      {tip:"A design system is never finished. Teams add components when real screens need them, and remove ones nobody uses."}
    ]},
    {h:"A small button family", body:[
      {h:"Your turn 2"},
      {lab:"design", tool:"poster", task:"d1u12-l7-s2", start:"app-screen", textLabel:"Your brief", t:"Your turn 2: a button family from tokens",
       prompt:"Make three button variants for the booking screen (primary, secondary and text) using only the tokens in the brief. Then save.",
       text:"**A button family from tokens.**\n\nLantern Noodle Bar is starting a small design system. Use **only** these tokens:\n\n- color-primary **#1F5F5B** · color-on-primary **#FFFFFF** · color-secondary-bg **#E7F2F1**\n- color-text **#222222** · color-text-muted **#555555**\n- spacing: **8, 16, 24, 32** px · button height **52** (large) or **44** (small)\n\nThe screen needs three buttons. Make sure **Grid** is on.\n\n1. **Make room first.** Reserve is near the bottom, so there is no room under it for a second button. Drag the Reserve pill up until its **Y** is 600; its word moves with it. (Typing **Y** 600 for the pill works too: its word moves with it, to Y 615.)\n2. **Primary:** “Reserve table”. Select the Reserve pill: **Fill** #1F5F5B, **Height** 52. Its words: white, **Weight** 600, **Size** 17.\n3. **Secondary:** “Add a note”. Select the Reserve pill and tap **⧉ Duplicate in place**, so that the shape, width and corners match. Type **Y** 668 for the copy (16 px below Reserve) and give it **Fill** #E7F2F1. The copy has no words: tap **＋ Text**, type “Add a note”, and set X 20, **Width** 350, **Alignment** Center, Y 683, #1F5F5B, Weight 600, Size 17.\n4. **Text button:** select the word Cancel. Make it #1F5F5B, Weight 600, Size 16, and type Y 755. The empty space around it, from Y 744 to 788, is its tap area.\n5. Use only 8, 16, 24 or 32 px for the gaps between the buttons.\n6. Make the information line color-text-muted. Check that every label shows ✓. Save.",
       rubric:["There are three clearly different button levels","The primary and secondary buttons have the same width and corners","Every color on the buttons is one of the tokens","The gaps between buttons are 8, 16, 24 or 32 px","Every label shows ✓ for contrast","I saved a version"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Primary: pill moved up to X 20, Y 600, 350 × 52, #1F5F5B; “Reserve table”, Inter 600, 17 px, #FFFFFF (7.38 : 1 ✓).\nSecondary: pill duplicated in place and moved to X 20, Y 668 (16 px below), 350 × 52, #E7F2F1; “Add a note”, Inter 600, 17 px, #1F5F5B, Y 683 (6.45 : 1 ✓).\nText button: “Cancel”, Inter 600, 16 px, #1F5F5B, centered, Y 755, in an empty tap area from Y 744 to 788, which stays clear of the bottom 34 px.\nInformation line: #555555 (7.46 : 1 ✓).\nGaps: 16 px between the pills; 24 px from the secondary pill to Cancel’s tap area.", label:"Model answer to Your turn 2"},
      "Because the secondary button is a duplicate, its corners and height match exactly. Its pale fill is only 1.14 : 1 against the page, which WCAG accepts because its words show that it is a button (lesson 7). In a real design tool, all three would be variants of one button component."
    ]},
    {h:"Components in Penpot (needs a computer)", body:[
      "**Penpot** is a free, open-source design tool that runs in a web browser. It is made by the company Kaleidos and its community. You can use the hosted version, which has a free plan for small teams, or an organization can install it on its own server. It works best on a computer with a mouse or a pen.",
      "Penpot supports the ideas in this lesson: **components** and **variants**, **design tokens**, flexible layouts that behave like CSS flexbox and grid, and an **Inspect** tab that shows code for a selected part. It saves designs in open formats such as SVG.",
      "General steps (menus can change between versions; if yours looks different, look for the same words):",
      {ol:[
        "Create a new file and add a **board** the size of a phone screen.",
        "Draw a button: a rectangle with rounded corners and a text layer on it. Select both and create a **component** from them.",
        "Place several copies on your board. Change the words in each copy.",
        "Open the main component and change its color. Watch every copy change."
      ]}
    ]},
    {h:"Document one component", body:[
      {h:"Your turn 3"},
      "Write a short guidance page for Lantern Noodle Bar’s **button** component, on paper or in your notes. If you have a computer, you can also build it in Penpot, but the writing is the main task.",
      {ol:[
        "**Purpose:** what the button is for, in one sentence.",
        "**Variants:** primary, secondary and text, and when to use each.",
        "**States:** the six from lesson 2.",
        "**Tokens:** colors, height, corners, spacing.",
        "**Content:** rules for the label.",
        "**Do / Don’t:** one of each.",
        "**Accessibility:** name, focus, target size, contrast."
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Button\nPurpose: lets people take an action on a screen.\nVariants: Primary for the main action (one per screen). Secondary for other useful actions. Text for small or rare choices, such as Cancel.\nStates: default, hover (mouse only), pressed, focus, loading, disabled (with a note saying why).\nTokens: color-primary / color-on-primary; color-secondary-bg; height 52 (large) or 44 (small); radius-button 26; 16 px between stacked buttons.\nContent: start with a verb; one to three words; say what will happen (“Reserve table”, not “OK”).\nDo: one primary button per screen. Don’t: two primary buttons side by side.\nAccessibility: the name includes the visible words; focus ring 3 px, 2 px outside; at least 44 × 44 px; label at least 4.5 : 1.", label:"Model answer to Your turn 3"},
      "A page like this saves arguments. When someone asks “Can we have two green buttons here?”, the team can point to the guidance."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Copying and adjusting buttons by hand","Use one component and its instances"],["Naming tokens by color, such as “teal-dark”","Name by purpose, such as “color-primary”"],["Too many spacing values","A small scale: 8, 16, 24, 32"],["A system with parts but no guidance","Write when and how to use each part"],["Building parts nobody needs yet","Add components when real screens need them"]]}
    ]},
    {h:"Key words", body:[
      {terms:["design-system","design-token","ui-component","component-variant","component-instance","ui-pattern","interface-inventory","spacing-scale"]}
    ]}
   ],
   try:[
    {id:"d1u12-l7-x1", after:0, type:"mcq", q:"Which description fits a design system best?", options:[
      {t:"Shared rules and ready-made parts", ok:true, why:"Tokens, components, patterns and guidance."},
      {t:"A folder of nice photos and logos that the company likes", why:"That is an asset library, at most one small part."},
      {t:"The computer that runs an app", why:"That is hardware, not design."},
      {t:"One designer’s personal style", why:"A system is shared by many people."}
    ]},
    {id:"d1u12-l7-x2", after:1, type:"match", q:"Match each token to what it is used for.", pairs:[["color-primary","Primary buttons and the current tab","The main action color."],["color-on-primary","Words on primary buttons","Paired with color-primary for contrast."],["space-16","The gap between stacked buttons","A step on the spacing scale."],["radius-button","The corners of buttons","The same corners everywhere."]]},
    {id:"d1u12-l7-x3", after:2, type:"mcq", q:"Why name a token “color-primary” instead of “teal-dark”?", options:[
      {t:"The name still fits if the brand color changes", ok:true, why:"Names by purpose survive a redesign."},
      {t:"Short names load faster", why:"Both names are short; speed isn’t the reason."},
      {t:"Color names are not allowed in code", why:"They are allowed, but they stop making sense when the value changes."},
      {t:"It makes the teal color look darker and stronger on every screen", why:"A name doesn’t change how a color looks."}
    ]},
    {id:"d1u12-l7-x4", after:3, type:"mcq", q:"In a design tool, Sina changes the main button component from teal to purple. What happens to the 200 buttons already placed on screens?", options:[
      {t:"Every instance turns purple; the words stay", ok:true, why:"Instances follow the main component but keep their own words."},
      {t:"Nothing; each must be changed by hand", why:"That is what happens without components."},
      {t:"They all change their words to match the main one", why:"Instances keep their own words."},
      {t:"They are deleted", why:"Changing the main component doesn’t delete instances."}
    ]},
    {id:"d1u12-l7-x5", after:6, type:"sort", q:"Sort each item into the layer of a design system it belongs to.", buckets:["Token","Component","Pattern"], items:[
      {t:"space-24 = 24 px", b:0, why:"A named value."},
      {t:"color-text = #222222", b:0, why:"A named value."},
      {t:"A text field with a label", b:1, why:"A reusable part."},
      {t:"A tab bar", b:1, why:"A reusable part."},
      {t:"How to confirm a deletion", b:2, why:"A way of combining parts for a common task."},
      {t:"How to ask for a date", b:2, why:"A recurring task with a proven solution."}
    ]},
    {id:"d1u12-l7-x6", after:3, type:"mcq", fig:'<svg viewBox="0 0 340 150"><text x="10" y="16" font-weight="bold">A</text><rect class="d-inkf" x="10" y="24" width="150" height="30" rx="15"/><rect class="d-lup" x="10" y="62" width="150" height="30" rx="15" stroke-width="1.5"/><text x="85" y="118" text-anchor="middle" font-weight="bold">Cancel</text><text x="180" y="16" font-weight="bold">B</text><rect class="d-inkf" x="180" y="24" width="150" height="30" rx="15"/><rect class="d-lup" x="190" y="62" width="130" height="36" rx="3" stroke-width="1.5"/><text x="255" y="126" text-anchor="middle" font-weight="bold">Cancel</text></svg>', alt:"Two sets of three buttons. In A, a dark pill and a pale pill with exactly the same width and corners, and the word Cancel. In B, a dark pill, a pale square-cornered box of a different width and height, and the word Cancel.", q:"Which set looks like one button component with variants?", options:[
      {t:"A", ok:true, why:"The same width, height and corners; only the emphasis changes."},
      {t:"B", why:"Different corners, sizes and styles look like parts from different apps."}
    ]},
    {id:"d1u12-l7-x8", after:2, type:"mcq", fig:'<svg viewBox="0 0 340 170"><text x="10" y="16" font-weight="bold">A</text><rect class="d-panel" x="10" y="24" width="150" height="140" rx="8" stroke-width="1.5"/><rect class="d-softf" x="22" y="36" width="100" height="20" rx="4"/><rect class="d-softf" x="22" y="72" width="100" height="20" rx="4"/><rect class="d-softf" x="22" y="108" width="100" height="20" rx="4"/><text x="152" y="68" class="s" text-anchor="end">16</text><text x="152" y="104" class="s" text-anchor="end">16</text><text x="180" y="16" font-weight="bold">B</text><rect class="d-panel" x="180" y="24" width="150" height="140" rx="8" stroke-width="1.5"/><rect class="d-softf" x="192" y="36" width="100" height="20" rx="4"/><rect class="d-softf" x="192" y="63" width="100" height="20" rx="4"/><rect class="d-softf" x="192" y="112" width="100" height="20" rx="4"/><text x="322" y="64" class="s" text-anchor="end">7</text><text x="322" y="102" class="s" text-anchor="end">29</text></svg>', alt:"Two columns of three fields. In A, the gaps between the fields are both 16. In B, the gaps are 7 and 29.", q:"Which column follows a spacing scale of 8, 16, 24 and 32?", options:[
      {t:"A", ok:true, why:"Both gaps are 16, a step on the scale, so the column looks calm."},
      {t:"B", why:"7 and 29 are not on the scale, and the uneven gaps look accidental."}
    ]},
    {id:"d1u12-l7-x7", after:9, type:"mcq", q:"Which statement about Penpot is accurate?", options:[
      {t:"It is open-source, runs in a browser, and has components", ok:true, why:"It also supports design tokens and shows code in its Inspect tab."},
      {t:"It works only on iPhones", why:"It runs in a web browser and works best on a computer."},
      {t:"It can only make printed posters", why:"It is built for screens and interfaces."},
      {t:"It requires an expensive yearly license for every single person who uses it", why:"It is free and open-source; there is a free hosted plan for small teams."}
    ]}
   ],
   apply:{intro:"Use this lesson this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"A mini system for something you make", how:["Think of something you make often: slides for a class, posts for a club, notices at work.","Write five tokens for it: two colors, one typeface and size, one spacing step, one corner style. Use them next time."]},
     {t:"Read a real system", how:["Open one public design system, such as GOV.UK Design System or Material Design.","Read its page about buttons. Note one rule that surprised you."]},
     {t:"Reflect", how:["Where in your life would shared parts save time?","What would go wrong without guidance?"]}
   ], proof:"An inventory of buttons from three screens, a saved button family, and a guidance page for the button component."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.3 “Compositional Principles — Strategies for Arranging Things Better”", note:"Background reading. The principles that a design system turns into shared rules."}],
   sources:[
     {t:"W3C Design Tokens Community Group: first stable version of the specification (October 2025)", url:"https://www.w3.org/community/design-tokens/2025/10/28/design-tokens-specification-reaches-first-stable-version/"},
     {t:"Penpot: source code and README", url:"https://github.com/penpot/penpot"},
     {t:"Penpot community: pricing explained", url:"https://community.penpot.app/t/penpots-pricing-all-you-need-to-know/8131"}
   ]
  },
  /* ===================== LESSON 8 · User testing: plan ===================== */
  {id:"d1u12-l8", title:"User testing on a small budget", minutes:70,
   hook:{q:"You show your screen to five people and watch them try to book a table. Is that enough to learn anything useful?", options:["Yes: it usually shows many of the biggest problems, if they are the right people","No: you need at least a thousand people","No: only experts can find problems"], answer:0,
     reveal:"**Yes, often.** In 2000 Jakob Nielsen argued that small tests with about five people find most of the biggest problems, and that several small rounds beat one big one. The claim has limits, which this lesson explains. But the main message holds: watching a few real people use your design teaches more than any amount of guessing."},
   goals:[
     "Explain what a usability test is, and why watching beats asking",
     "Describe Nielsen’s five-user argument and its limits",
     "Plan a small test: people, tasks, a prototype and consent",
     "Prepare a simple prototype of the booking screen"
   ],
   learn:[
    {h:"Watch what people do", body:[
      {lead:"People are not good at predicting what they will do. They are very good at doing it while you watch."},
      "In a **[[usability-test|usability test]]**, a person tries real tasks with your design while you watch and take notes. You learn where they hesitate, what they misread and where they give up.",
      "Asking “Do you like it?” gives polite answers. Watching shows behavior. A person may say a screen is “clear” and then tap the photo three times looking for the button.",
      "Unit 1 showed the design loop of make, test and revise ({{design-process-loop|the design process}}) and the quick [[five-second-test|five-second test]]. A usability test is the deeper version: people **use** the design instead of only looking at it."
    ]},
    {h:"How many people?", body:[
      "In 2000 Jakob Nielsen published an article called “Why You Only Need to Test with 5 Users”. It used a simple model. If each person finds about 31% of the problems, then:",
      {fig:'<svg viewBox="0 0 340 226"><path class="d-ink" d="M40 20 V180 H320" stroke-width="1.5"/><path class="d-soft" d="M40 100 H320 M40 20 H320" stroke-width="1" stroke-dasharray="3 3"/><path class="d-ink" d="M40 180 L58.7 130.4 L77.3 96.2 L96 72.6 L114.7 56.3 L133.3 45 L152 37.3 L189.3 28.2 L226.7 23.8 L320 20.6" stroke-width="2.5" stroke-linejoin="round"/><circle class="d-gold" cx="133.3" cy="45" r="6" stroke-width="2"/><text x="142" y="62">5 people: about 85%</text><text x="34" y="24" text-anchor="end" class="s">100%</text><text x="34" y="104" text-anchor="end" class="s">50%</text><text x="34" y="184" text-anchor="end" class="s">0</text><text x="40" y="198" text-anchor="middle" class="s">0</text><text x="133" y="198" text-anchor="middle" class="s">5</text><text x="227" y="198" text-anchor="middle" class="s">10</text><text x="320" y="198" text-anchor="middle" class="s">15</text><text x="180" y="218" text-anchor="middle" class="s">people tested</text></svg>', alt:"A curve rising steeply from 0 and then flattening. The vertical axis is the share of problems found, from 0 to 100 percent; the horizontal axis is people tested, from 0 to 15. A marked point at 5 people reads about 85 percent. After 10 people the curve is almost flat near 100 percent.", cap:"Nielsen’s model, not measured data: each extra person finds fewer new problems."},
      {list:[
        "one person finds about 31%, three about 67%, five about **85%**;",
        "after that, each new person mostly sees problems you have already seen.",
        "So Nielsen advised spending a budget of 15 people on **three rounds of five**: test, fix, test again. The second round checks the fixes and finds the problems the first round hid."
      ]}
    ]},
    {h:"Five is a start, not a guarantee", body:[
      "Nielsen himself said the model holds only for people who are similar and use the design in similar ways. For two very different groups, such as students and teachers, he suggested three or four people from each. Studies that measure numbers, such as how long a task takes, need far more people; his follow-up advice was about 20.",
      "In 2003 the researcher Laura Faulkner put the five-user idea to a test. A large group of people used the same software, and she then looked at many random groups of five from them. On average, a group of five found **85%** of the problems, just as Nielsen’s model predicts. But single groups found anywhere from **55%** to almost **100%**, depending on who happened to be in the group.",
      {key:"Five people are a good small start, not a guarantee. Several small rounds, with different people, find more."}
    ]},
    {h:"Plan a small test", body:[
      {ol:[
        "**Goal.** What do you want to learn? “Can people book a table for a given day and time?”",
        "**People.** Find people like your real users, not other designers. Include different ages and backgrounds, and people who use assistive technology if you can. Friends of friends, neighbors and colleagues from other teams all work.",
        "**Tasks.** Write two to four **[[task-scenario|task scenarios]]**: short real situations with a goal, not instructions. Avoid words that appear on the buttons, or you give the answer away.",
        "**Prototype.** You don’t need a finished app. A **[[paper-prototype|paper prototype]]** (screens drawn on paper, changed by hand), pictures on a phone, or a clickable prototype in a tool such as Penpot all work.",
        "**Consent and privacy.** Explain what you are doing. Ask before you take notes or record anything, and never record without a clear yes. Don’t collect personal details you don’t need. Say they can stop at any time."
      ]},
      {ex:"Leading: “Tap Reserve to book the table.”\nBetter: “You want to have dinner here with a friend on Friday at 7:30. Show me how you would arrange that.”", label:"Worked example"}
    ]},
    {h:"Write three tasks", body:[
      {h:"Your turn 1"},
      "You will test Lantern Noodle Bar’s booking screens. Write **three task scenarios**, on paper or in your notes.",
      {ol:[
        "One for making a booking.",
        "One for changing the time or the number of people.",
        "One for canceling or going back."
      ]},
      "For each, check: Is it a real situation? Does it say the goal, not the steps? Does it avoid the words on the buttons, such as Reserve? A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"1 “Your cousin is visiting on Friday, June 12. You’d like to take her to dinner here at 7:30. Arrange it.”\n2 “You have arranged the dinner, but your cousin’s train is late. Make it 8:15 instead.”\n3 “You opened this screen by mistake. Get back to where you were.”", label:"Model answers to Your turn 1"},
      "None of the three uses the word Reserve, Time or Cancel. If people find the right button anyway, the design works. If they can’t, you have learned something important."
    ]},
    {h:"The screen you will test", body:[
      {h:"Your turn 2"},
      "Your test needs a booking screen for people to try. Make a clean version in the lab, then export it as a picture.",
      {lab:"design", tool:"poster", task:"d1u12-l8-s1", start:"app-screen", textLabel:"Your brief", t:"Your turn 2: the screen you will test",
       prompt:"Make a clean booking screen to test: a clear Reserve button, readable text and a way back. Save it, and export it as a picture.",
       text:"**The screen you will test.**\n\nIn the next lesson you will show this screen to one to three people. Fix only the most important things; the test will show you the rest.\n\n1. Make sure **Grid** is on.\n2. **Reserve:** select the pill. Set **Fill** #1F5F5B and **Height** 56. Tap the pill again to select its word. Change it to **Reserve table**: white, **Weight** 600, **Size** 18, and **Y** 756, so that it is centered on the pill.\n3. **Information line:** make it #555555, so that it shows ✓.\n4. **A way back:** delete the word **Cancel**. Tap **＋ Symbol**, choose **Arrow left**, make it white, **Size** 28, at X 16, Y 50 in the top bar. Move “Book a table” to X 56, with **Width** 314.\n5. Check that every text shows ✓. Tap **☆ Save**.\n6. Tap **⤓ Export PNG** (on a phone the button shows **⤓ PNG**). The picture goes to your downloads.",
       rubric:["Reserve is a strong primary button, 56 px tall, with the words Reserve table","Reserve’s bottom edge is at least 34 px above the bottom of the screen","The information line and every other text show ✓","There is a back arrow at the top left","I saved a version","I exported the screen as a picture"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Reserve: pill X 20, Y 740, 350 × 56, #1F5F5B. “Reserve table”, Inter 600, 18 px, white, centered, Y 756 (7.38 : 1 ✓). Its bottom edge is at 796, 48 px above the bottom.\nInformation line: #555555 (7.46 : 1 ✓).\nBack: Arrow left, white, Size 28, X 16, Y 50; “Book a table” at X 56, Width 314.\nCancel: deleted, because the back arrow does its job.\nDate, time and people: left as plain text on purpose. The test will show whether people find out how to change them.", label:"Model answer to Your turn 2"},
      "A test screen doesn’t need to be finished. It needs to be good enough for people to try the real task, so that you learn from what they do."
    ]},
    {h:"Write the test plan", body:[
      {h:"Your turn 3"},
      "Write a one-page plan for a test with one to three people, on paper or in your notes. Don’t write anyone’s real name; “a neighbor” is enough.",
      {ol:[
        "**Goal:** what do you want to learn, in one sentence?",
        "**People:** who could you ask, and why are they like the restaurant’s real customers?",
        "**Tasks:** your three scenarios from Your turn 1, in order.",
        "**Prototype:** which pictures, on which phone.",
        "**What you will say** at the start, including how you ask for consent to take notes.",
        "**Notes:** how you will write down what you see."
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Goal: can people book a table for a given day and time, and get back if they opened the screen by mistake?\nPeople: a neighbor in her sixties who usually books by phone, a colleague who orders food in apps, and my nephew, 17. All of them eat out sometimes.\nTasks: 1 book for Friday at 7:30; 2 change the time to 8:15; 3 get back to where you were.\nPrototype: my exported booking screen, then the confirmation screen I will make in the next lesson, in order in the photo app on my phone.\nAt the start: “Thanks for helping. We’re testing the screen, not you. Please say what you’re looking at and thinking. May I take notes? You can stop at any time.”\nNotes: one page per person, with the task, what they did and what they said.", label:"Model plan"},
      "The plan takes ten minutes to write and keeps the session calm. Notice the mix of people: different ages and habits, but all of them could be customers."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Asking “Do you like it?”","Give real tasks and watch"],["Tasks that name the buttons","Scenarios with a goal, in everyday words"],["Testing only with designer friends","Find people like your real users"],["Believing that five people find everything","Five is a start; test again after fixes"],["Recording without asking","Explain, get a clear yes, collect only what you need"]]}
    ]},
    {h:"Key words", body:[
      {terms:["usability-test","task-scenario","paper-prototype","five-second-test","iteration"]},
      "Read more: [Why You Only Need to Test with 5 Users](https://nngroup.com/articles/why-you-only-need-to-test-with-5-users/) by Jakob Nielsen (2000)."
    ]}
   ],
   try:[
    {id:"d1u12-l8-x1", after:0, type:"mcq", q:"Why do usability tests watch people instead of only asking for opinions?", options:[
      {t:"What people do often differs from what they say", ok:true, why:"People are polite and poor at predicting their own behavior."},
      {t:"People are not allowed to speak during tests", why:"They are encouraged to think aloud."},
      {t:"Opinions take too long to write down", why:"Time isn’t the reason."},
      {t:"Watching is cheaper than asking, because it needs no notes or people at all", why:"Both need people; watching shows behavior."}
    ]},
    {id:"d1u12-l8-x2", after:2, type:"mcq", q:"Which statement about Nielsen’s five-user advice is accurate?", options:[
      {t:"It assumes similar users, and suggests several small rounds", ok:true, why:"He advised three rounds of five, and more people for different groups."},
      {t:"It proves that five people will always find every single problem", why:"His model says about 85%, and later studies found wide variation."},
      {t:"It applies to studies that measure exact times", why:"Studies of numbers need far more people; he suggested about 20."},
      {t:"It says one person is enough for any test", why:"One person finds only about 31% in his model."}
    ]},
    {id:"d1u12-l8-x3", after:1, type:"mcq", fig:'<svg viewBox="0 0 340 150"><path class="d-ink" d="M40 14 V124 H320" stroke-width="1.5"/><path class="d-ink" d="M40 124 L58.7 90 L77.3 66.4 L96 50.2 L114.7 39 L133.3 31.2 L152 25.9 L189.3 19.6 L226.7 16.6 L320 14.4" stroke-width="2.5" stroke-linejoin="round"/><text x="34" y="18" text-anchor="end" class="s">100%</text><text x="34" y="128" text-anchor="end" class="s">0</text><text x="133" y="140" text-anchor="middle" class="s">5</text><text x="227" y="140" text-anchor="middle" class="s">10</text><text x="320" y="140" text-anchor="middle" class="s">15</text></svg>', alt:"The same rising curve as in the lesson: steep at first, then almost flat after about 10 people.", q:"What does the shape of this curve say?", options:[
      {t:"Each extra person finds fewer new problems", ok:true, why:"The curve flattens: later people mostly repeat earlier findings."},
      {t:"Testing more people always doubles what you find", why:"The curve flattens instead of rising steadily."},
      {t:"Testing with five people finds nothing", why:"At five, the model shows about 85%."},
      {t:"After 15 people the design is perfect", why:"It shows found problems, not a perfect design."}
    ]},
    {id:"d1u12-l8-x4", after:1, type:"mcq", q:"Wanjiru can test with 15 people this month. Following Nielsen’s advice, what should she do?", options:[
      {t:"Three rounds of five, fixing the design between rounds", ok:true, why:"Each round checks the fixes and finds what the first round hid."},
      {t:"One round of 15 at the very end", why:"Later people mostly repeat what earlier people found, and nothing gets checked."},
      {t:"Fifteen rounds of one", why:"One person gives too little to see patterns."},
      {t:"Skip testing, and ask all 15 people to rate the colors instead", why:"Ratings of colors don’t show usability problems."}
    ]},
    {id:"d1u12-l8-x5", after:3, type:"mcq", q:"Which task scenario is best for testing a booking screen?", options:[
      {t:"“You want dinner here on Friday at 7. Arrange it.”", ok:true, why:"A real goal, in everyday words, without naming the button."},
      {t:"“Tap the Reserve button.”", why:"It gives the answer away."},
      {t:"“Do you like the booking screen?”", why:"That asks for an opinion, not behavior."},
      {t:"“Find the teal pill shape near the bottom of the screen and press it.”", why:"It describes the design and gives the answer away."}
    ]},
    {id:"d1u12-l8-x10", after:2, type:"mcq", q:"Laura Faulkner (2003) looked at many random groups of five people testing the same software. What did she find?", options:[
      {t:"85% of the problems on average, but 55% to almost 100% in single groups", ok:true, why:"The average matched Nielsen’s model; single groups varied a lot."},
      {t:"Every random group of five found all of the problems", why:"Some groups found only about half."},
      {t:"Groups of five found about a third of the problems on average", why:"The average was 85%."},
      {t:"Each group of five found exactly 85% of the problems", why:"85% was the average; single groups ranged from 55% to almost 100%."}
    ]},
    {id:"d1u12-l8-x11", after:3, type:"match", q:"Match each part of a test plan to an example from the booking test.", pairs:[["Goal","Can people book a table for a given day and time?","What you want to learn."],["People","Customers of different ages who sometimes eat out","People like the real users."],["Task scenario","“You’d like dinner here on Friday at 7:30. Arrange it.”","A real situation that doesn’t name the button."],["Consent","“May I take notes? You can stop at any time.”","Asked before the session starts."]]}
   ],
   apply:{intro:"Use this lesson this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"One task for something you run", how:["Think of something people use that you can change: a club sign-up form, a shared spreadsheet, a notice.","Write one task scenario for it, in everyday words that don’t name its buttons."]},
     {t:"Notice a test", how:["Next time an app or website asks you to try a new design or join a study, notice what it asks you to do.","Is it a real task, or a question about what you like?"]},
     {t:"Reflect", how:["Have you ever said you liked something, then not used it?","Why does watching work better than asking?"]}
   ], proof:"Three task scenarios, a saved and exported booking screen, and a one-page test plan."},
   read:[{book:"gdppf", where:"Chapter 2, Section 2.2 “Design Research and Concept Generation”", note:"Optional. How designers research a problem before they settle on a solution."}],
   sources:[
     {t:"Nielsen Norman Group: Why You Only Need to Test with 5 Users (Nielsen, 2000)", url:"https://nngroup.com/articles/why-you-only-need-to-test-with-5-users/"},
     {t:"Faulkner, L. (2003). Beyond the five-user assumption: benefits of increased sample sizes in usability testing. Behavior Research Methods, Instruments, & Computers 35(3)", url:"https://pubmed.ncbi.nlm.nih.gov/14587545/"},
     {t:"Human Factors International: “Enough is enough” (newsletter on Faulkner’s study)", url:"https://www.humanfactors.com/newsletters/enough_is_enough.asp"}
   ]
  },
  /* ===================== LESSON 13 (shown 10th) · User testing: run ===================== */
  {id:"d1u12-l13", title:"Running a test and using what you learn", minutes:75,
   hook:{q:"During a test, a participant stops and says, “Sorry, I’m being slow.” What is the most helpful thing to say?", options:["“You’re helping. We’re testing the screen, not you.”","“Don’t worry, the button is at the bottom.”","“Yes, most people are faster.”"], answer:0,
     reveal:"**Remind them that the design is being tested.** People often blame themselves when a screen is hard to use. A calm reminder keeps them talking, while a hint would hide the very problem you came to find. This lesson is about the session itself: what to say, what to write down, and how to turn what you saw into fixes."},
   goals:[
     "Run a session without leading: think-aloud, neutral questions, no help",
     "Make a confirmation screen to complete the prototype",
     "Test two screens with one to three people, and note what they do",
     "Turn notes into a ranked list of fixes"
   ],
   learn:[
    {h:"During the session", body:[
      {list:[
        "**Start kindly.** “We are testing the design, not you. If something is hard, that is the design’s fault, and it helps us.”",
        "**Ask people to think aloud.** In a **[[think-aloud-test|think-aloud test]]**, people say what they are looking at, expecting and trying, while they work.",
        "**Don’t help, and don’t explain.** When someone is stuck, wait. Then ask a neutral question: “What are you looking for?” or “What do you expect to happen?” Avoid [[leading-question|leading questions]] such as “Did you see the green button?”",
        "**Write what you see, not what you think.** “Tapped the photo twice, then scrolled down” is more useful than “confused”.",
        "**At the end**, ask one or two open questions: “What was the hardest part?” Then thank them."
      ]},
      {tip:"If you can, work in pairs: one person talks with the participant, the other takes notes."}
    ]},
    {h:"The screen after Reserve", body:[
      {h:"Your turn 1"},
      "Before you test, you need the screen people see **after** they tap Reserve. Make it in the lab.",
      {lab:"design", tool:"poster", task:"d1u12-l8-s2", start:"app-screen", textLabel:"Your brief", t:"Your turn 1: a confirmation screen",
       prompt:"Turn the booking screen into the confirmation screen that appears after Reserve: say clearly what happened, repeat the details, and offer a way to change or cancel. Save.",
       text:"**A confirmation screen.**\n\nThe lab opens the booking screen. Change it into the screen people see after a booking works. It becomes the second picture of your prototype.\n\n1. Make sure **Grid** is on. Change the top bar’s words to **Booking confirmed**. Delete the photo.\n2. Tap **＋ Symbol**, choose **Check mark**, make it #1F5F5B and **Size** 64, centered near the top (X 163, Y 140).\n3. Under it, add a heading: **Table reserved** (about 24 px, **Weight** 700).\n4. Repeat the details: restaurant, date, time and number of people.\n5. **Buttons.** Make room first: drag the Reserve pill up to about **Y** 684; its word moves with it. (Typing **Y** 684 for the pill works too: its word moves with it, to Y 699.) Give the pill **Fill** #1F5F5B and change its word to **Done**, white. Then add a pale pill for **Add to calendar**: **＋ Shape**, **Pill**, X 20, Y 752, **Width** 350, **Height** 52, **Fill** #E7F2F1. Its words: **＋ Text**, “Add to calendar”, #1F5F5B, **Weight** 600, **Size** 16, X 20, **Width** 350, **Alignment** Center, Y 768. Last, turn the word Cancel into a text button under the details: **Change or cancel booking**, #1F5F5B, Size 16.\n6. Check that every text shows ✓ for contrast. Tap **☆ Save**, then **⤓ Export PNG** (on a phone the button shows **⤓ PNG**).",
       rubric:["The words say clearly that the booking worked, not only the check mark","The restaurant, date, time and number of people are repeated","There is one primary button","There is a clear way to change or cancel","Every text shows ✓ for contrast","I saved and exported the screen"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Top bar: #3A3A3A, “Booking confirmed”, white.\nCheck mark: #1F5F5B, Size 64, centered at Y 140.\n“Table reserved”: Inter 700, 24 px, #222222, centered, Y 224.\nDetails, 18 px, #222222, centered: “Lantern Noodle Bar”, “Friday, June 12 · 7:30 p.m.”, “2 people”.\nDone: pill X 20, Y 684, 350 × 52, #1F5F5B, white words (7.38 : 1 ✓).\nAdd to calendar: pill X 20, Y 752, 350 × 52, #E7F2F1, words #1F5F5B (6.45 : 1 ✓). Its bottom edge is at 804, 40 px above the bottom.\nChange or cancel booking: text button, #1F5F5B, 16 px, Y 380, under the details.", label:"Model answer to Your turn 1"},
      "This screen follows lesson 5’s first heuristic, visibility of system status, and the third, user control and freedom. A check mark alone is not enough: the words “Table reserved” remove all doubt. The pale Add to calendar pill is only 1.14 : 1 against the page; that is fine, because its words show that it is a button (lesson 7)."
    ]},
    {h:"Run a tiny test", body:[
      {h:"Your turn 2"},
      "Test your two screens with **one to three people**: the booking screen you exported in lesson 9 and the confirmation screen from Your turn 1. Put the two pictures on your phone, in order, in your photo app. That is your prototype: when the person taps where they would book, swipe to the next picture. Use your plan from lesson 9.",
      {ol:[
        "Explain the test and ask for consent to take notes. Say they can stop at any time.",
        "Read task 1 from Your turn 1. Ask them to think aloud.",
        "Watch. Don’t help. Note where they look, where they tap and what they say.",
        "Ask: “What was the hardest part?” Thank them.",
        "Write the problems you saw, with how many people met each one, and the one change you will make first."
      ]},
      "An example is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Tested with 3 people (my neighbor, a colleague, my uncle), on my phone.\n• 3 of 3 found Reserve table at once.\n• 2 of 3 tried to tap the date to change it; on my screen it is plain text. Severity 3.\n• 1 of 3 (my uncle, who uses large text) read the information line with difficulty. Severity 2.\n• On the confirmation screen, 2 of 3 said “Good, it’s done.” 1 asked whether a message would be sent too.\nFirst change: make the date, time and people look like rows you can tap, with an arrow.", label:"Example notes from a learner"},
      "Notice that the most useful finding, people trying to tap the date, was something nobody would say if asked “Do you like it?”. It only appears when you watch."
    ]},
    {h:"After: from notes to fixes", body:[
      {ol:[
        "**List every problem** you saw, with how many people met it: “3 of 5 didn’t notice the time could be changed.”",
        "**Rate the severity** (lesson 5) and put the list in order.",
        "**Fix the top problems** first, especially those that stopped people from finishing.",
        "**Test again** with new people. Check that the fixes worked and didn’t cause new problems."
      ]},
      "One person’s problem can matter. If one person out of five couldn’t book at all, find out why: it may affect many real users.",
      {key:"Small, cheap tests, repeated, beat one big test at the end."}
    ]},
    {h:"Rank and fix", body:[
      {h:"Your turn 3"},
      "Turn your notes from Your turn 2 into a short list of fixes. If you couldn’t test with anyone yet, use the example notes in Check Your turn 2.",
      {ol:[
        "List every problem you saw, with how many people met it.",
        "Give each one a severity from 0 to 4 (lesson 5).",
        "Put the list in order: the most serious and most common first.",
        "For the top problem, describe the fix in one or two sentences, and say how you will check it in the next round."
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"1 Date, time and people look like plain text; 2 of 3 tried to tap them. Severity 3.\n2 The information line was hard to read with large text; 1 of 3. Severity 2.\n3 Someone wondered whether a message would be sent after booking; 1 of 3. Severity 1.\nFirst fix: make the date, time and people three rows, each with its value on the right, an Arrow right and a thin line between the rows.\nCheck: in the next round, give the task “Make it 8:15 instead” and watch whether people tap the time row at once.", label:"Model fix list"},
      "The list is ordered by what stopped people, not by what is easiest to fix. The next round checks the fix with new people."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Helping when people get stuck","Wait, then ask a neutral question"],["Writing “confused” instead of what happened","Write what they did and said"],["Fixing the easiest problem first","Fix what stopped people first"],["One big test at the end","Small rounds: test, fix, test again"],["Ignoring a problem only one person had","Find out why; it may affect many people"]]}
    ]},
    {h:"Key words", body:[
      {terms:["think-aloud-test","leading-question","usability-test","severity-rating","iteration"]}
    ]}
   ],
   try:[
    {id:"d1u12-l8-x6", after:0, type:"mcq", q:"During a test, Hamid stops and stares at the screen for ten seconds. What should you do first?", options:[
      {t:"Wait, then ask “What are you looking for?”", ok:true, why:"A neutral question keeps him talking without giving hints."},
      {t:"Point to the right button", why:"Helping hides the problem you came to find."},
      {t:"Say “It’s easy, just look at the bottom of the screen.”", why:"That is a hint, and it can make him feel judged."},
      {t:"End the test at once", why:"Moments of hesitation are often the most useful."}
    ]},
    {id:"d1u12-l8-x8", after:0, type:"sort", q:"Which notes describe behavior, and which are opinions or guesses?", buckets:["Behavior you saw","Opinion or guess"], items:[
      {t:"Tapped the photo twice, then scrolled down", b:0, why:"What she did."},
      {t:"Said “I’m looking for the time”", b:0, why:"What he said while working."},
      {t:"Finished the booking in about 40 seconds", b:0, why:"An observation."},
      {t:"“She was confused”", b:1, why:"A guess about her feelings; note what she did instead."},
      {t:"“He liked the green”", b:1, why:"An opinion, not about whether he could book."}
    ]},
    {id:"d1u12-l13-x1", after:0, type:"mcq", q:"Which opening sentence puts a participant at ease without leading?", options:[
      {t:"“We’re testing the design, not you. If something is hard, that helps us.”", ok:true, why:"It is calm and honest, and it gives no hints."},
      {t:"“This is very easy; you’ll be done in a minute.”", why:"If they struggle, they will feel slow and may hide it."},
      {t:"“When you’re ready, please tap Reserve.”", why:"It names the button and gives the task away."},
      {t:"“I designed this myself, so please be kind.”", why:"It invites polite praise instead of honest behavior."}
    ]},
    {id:"d1u12-l8-x7", after:5, type:"order", q:"Put the steps of a small test in order.", items:[
      {t:"Decide the goal and write task scenarios", why:"Know what you want to learn."},
      {t:"Find people like your users and get consent", why:"Before the session starts."},
      {t:"Watch them do the tasks while thinking aloud", why:"The session itself."},
      {t:"List problems with counts and severity", why:"Turn notes into a ranked list."},
      {t:"Fix the worst problems and test again", why:"Close the loop with a new round."}
    ]},
    {id:"d1u12-l8-x9", after:5, type:"mcq", fig:'<svg viewBox="0 0 340 150"><text x="10" y="22" font-weight="bold">A</text><text x="30" y="22">Couldn’t change the time</text><rect class="d-rose" x="30" y="30" width="180" height="16" stroke-width="1.5"/><text x="220" y="43" class="s">3 of 5, severity 3</text><text x="10" y="74" font-weight="bold">B</text><text x="30" y="74">Wished the green were darker</text><rect class="d-gold" x="30" y="82" width="60" height="16" stroke-width="1.5"/><text x="100" y="95" class="s">1 of 5, severity 1</text><text x="10" y="126" font-weight="bold">C</text><text x="30" y="126">Read the price twice</text><rect class="d-gold" x="30" y="134" width="120" height="12" stroke-width="1.5"/><text x="160" y="145" class="s">2 of 5, severity 1</text></svg>', alt:"Three findings with bars. A: couldn’t change the time, 3 of 5 people, severity 3, the longest bar. B: wished the green were darker, 1 of 5, severity 1. C: read the price twice, 2 of 5, severity 1.", q:"After a round of five, which finding should be fixed first?", options:[
      {t:"A", ok:true, why:"It is the most common and the most serious: it stops people from finishing."},
      {t:"B", why:"One person’s opinion about a color, with low severity."},
      {t:"C", why:"Worth watching, but it didn’t stop anyone."}
    ]},
    {id:"d1u12-l13-x2", after:5, type:"mcq", q:"In a round of five, one person couldn’t book at all; the other four could. What should you do?", options:[
      {t:"Find out why, because it may affect many real users", ok:true, why:"One person’s problem can stand for many people like them."},
      {t:"Ignore it, because four out of five succeeded", why:"A problem that stops someone completely is serious, even if it is rare in your test."},
      {t:"Ask that person not to take part again", why:"Their problem is the most useful thing you learned."},
      {t:"Add a note to the screen telling people to try harder", why:"That blames people instead of fixing the design."}
    ]}
   ],
   apply:{intro:"Use this lesson this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Test something real", how:["Choose something people use that you can change: a sign-up form for a club, a shared spreadsheet, a notice.","Watch one person use it with a real task. Don’t help. Change one thing they struggled with."]},
     {t:"Be a participant", how:["Next time an app asks for feedback, try thinking aloud while you use it.","Notice what you would have said only if someone asked."]},
     {t:"Reflect", how:["What surprised you most in your tiny test?","What will you change in how you ask people for feedback?"]}
   ], proof:"A saved and exported confirmation screen, notes from a test with one to three people, and a ranked list of fixes."},
   read:[{book:"gdppf", where:"Chapter 2, Section 2.4 “Research”", note:"Optional. Ways designers gather and use what they learn from people."}],
   sources:[
     {t:"Nielsen Norman Group: Thinking Aloud: The #1 Usability Tool (Nielsen, 2012)", url:"https://nngroup.com/articles/thinking-aloud-the-1-usability-tool/"},
     {t:"Nielsen Norman Group: Why You Only Need to Test with 5 Users (Nielsen, 2000)", url:"https://nngroup.com/articles/why-you-only-need-to-test-with-5-users/"}
   ]
  },
  /* ===================== LESSON 9 · Dark patterns and honest design ===================== */
  {id:"d1u12-l9", title:"Dark patterns and honest design", minutes:70,
   hook:{q:"Under a sign-up box, the link to say no reads: “No thanks, I don’t like saving money.” What is it trying to do?", options:["Make you feel bad for saying no","Explain the offer more clearly","Help people who use screen readers"], answer:0,
     reveal:"**Make you feel bad for saying no.** This trick is called confirmshaming. It is one of many designs that push people into choices they wouldn’t otherwise make. Earlier units showed them from the user’s side. This lesson is from the designer’s side: how visual design is used to deceive, and how to design honest choices instead."},
   goals:[
     "Explain what dark patterns, or deceptive patterns, are, and where the name comes from",
     "Recognize common types: confirmshaming, preselection, sneaking, hard to cancel, false urgency, disguised ads, trick wording and visual interference",
     "Tell fair emphasis from deceptive emphasis",
     "Design honest choices and argue for them at work"
   ],
   learn:[
    {h:"Design that works against people", body:[
      {lead:"Every tool in this course can help people, or push them. Hierarchy, contrast and color decide what people notice first."},
      "A **[[dark-pattern|dark pattern]]** is a design that tricks or pressures people into choices they wouldn’t otherwise make. The UK user-experience designer **Harry Brignull** coined the term in 2010 and began collecting examples. Today many people, including Brignull, call them **deceptive patterns** or **deceptive design**, which says more plainly what they do.",
      "Digital Foundations explained how they affect you and the laws starting to limit them ({{attention-design|attention design and dark patterns}}), and Articulation looked at pressure tactics such as [[false-urgency|false urgency]] ({{pressure-tactics|pressure tactics}}). Here you are the designer. Someone may one day ask you to build one."
    ]},
    {h:"Common deceptive patterns", body:[
      {table:[["Pattern","Example"],["**[[confirmshaming|Confirmshaming]]**","“No thanks, I don’t like saving money.”"],["**[[preselection|Preselection]]**","“Send me offers” is already ticked."],["**[[basket-sneaking|Sneaking]]**","A “protection plan” appears in the basket without being chosen."],["**[[hard-to-cancel|Hard to cancel]]**","Sign up in one tap; cancel only by phone, in office hours."],["**False urgency**","“Only 2 minutes left!” The timer restarts when you reload."],["**[[disguised-ad|Disguised ads]]**","An ad styled like a “Download” button."],["**[[trick-wording|Trick wording]]**","“Untick this box if you don’t want to not receive emails.”"],["**[[visual-interference|Visual interference]]**","The option the company prefers is bright; the other is pale gray and tiny."]]},
      "Many of these are about words. But **visual interference** is pure visual design, and it appears inside most of the others: the choice the business wants is big and bright, the person’s other choice is hidden by size, color or position."
    ]},
    {h:"Fair emphasis or deceptive emphasis?", body:[
      {fig:'<svg viewBox="0 0 340 232"><text x="10" y="18" font-weight="bold">A</text><rect class="d-panel" x="10" y="26" width="150" height="196" rx="10" stroke-width="2"/><text x="85" y="52" text-anchor="middle" class="s">We use cookies</text><rect class="d-softf" x="22" y="62" width="126" height="6"/><rect class="d-softf" x="22" y="74" width="110" height="6"/><rect class="d-inkf" x="22" y="132" width="126" height="36" rx="18"/><text class="d-panel" stroke-width="0" x="85" y="155" text-anchor="middle" font-weight="bold">Accept all</text><text x="85" y="200" text-anchor="middle" class="s" opacity="0.6">settings</text><text x="180" y="18" font-weight="bold">B</text><rect class="d-panel" x="180" y="26" width="150" height="196" rx="10" stroke-width="2"/><text x="255" y="52" text-anchor="middle" class="s">We use cookies</text><rect class="d-softf" x="192" y="62" width="126" height="6"/><rect class="d-softf" x="192" y="74" width="110" height="6"/><rect class="d-lup" x="192" y="104" width="126" height="32" rx="16" stroke-width="2"/><text x="255" y="125" text-anchor="middle" font-weight="bold">Accept all</text><rect class="d-lup" x="192" y="144" width="126" height="32" rx="16" stroke-width="2"/><text x="255" y="165" text-anchor="middle" font-weight="bold">Reject all</text><text x="255" y="202" text-anchor="middle" class="s">Choose settings</text></svg>', alt:"Two cookie notices. A has one big dark Accept all button and, far below, the word settings in tiny faded gray. B has two buttons of the same size and style, Accept all and Reject all, and a Choose settings link under them.", cap:"A pushes one answer. B makes the choices equal."},
      "Emphasis itself is not deceptive. Lesson 2 asked for one primary button on every screen. The difference is **whose goal** the emphasis serves.",
      {list:[
        "**Fair:** the primary button is what the person came to do. On a booking screen, people came to book, so Reserve is primary.",
        "**Deceptive:** emphasis pushes a choice the person **didn’t** come to make, or hides an option they have a right to. A cookie notice asks a question, so Accept and Reject deserve equal weight.",
        "**Equal choices look equal**, and nothing people need to decide is hidden: the price, the renewal date, the way out."
      ]},
      {key:"Ask: if the person saw exactly what was happening, would they still choose this? If not, the design is deceiving them."}
    ]},
    {h:"Find two examples", body:[
      {h:"Your turn 1"},
      "Over the next few days, collect **two** examples of deceptive patterns from apps, websites or emails you use. Take screenshots, but cover any personal details. For each one, write:",
      {ol:[
        "the pattern’s name from this lesson;",
        "who benefits and who loses;",
        "what an honest version would look like, in one sentence."
      ]},
      "Common examples are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**What learners often find in Your turn 1.**",
      {list:[
        "**Visual interference** in cookie notices: a big Accept button and a small gray link for settings. Honest: Accept and Reject as equal buttons.",
        "**Preselection** at checkout: newsletter or insurance boxes already ticked. Honest: all boxes unticked.",
        "**Hard to cancel** with subscriptions: easy online sign-up, cancel only by phone or through many screens. Honest: cancel in the same place, in a similar number of steps.",
        "**False urgency** in travel and shopping apps: “3 people are looking at this!” Honest: show only real, checkable limits."
      ]},
      "If you found none, look at an email with an “unsubscribe” link and see how hard it is to find."
    ]},
    {h:"Honest alternatives", body:[
      {table:[["Deceptive","Honest"],["Confirmshaming: “No, I prefer paying more”","Neutral: “No thanks”"],["A box ticked for the person","Unticked, with the benefit explained"],["Extra items added without asking","Offer them; add only if chosen"],["Cancel by phone only","Cancel where you signed up, in about as many steps"],["A countdown that restarts","A real deadline, or none"],["“Accept” bright, “Reject” hidden","Equal buttons for equal choices"],["Double negatives","One plain question: “Email me news?”"]]},
      "Honest design is not boring design. It still uses hierarchy to make the next step easy. It only refuses to use hierarchy against the person."
    ]},
    {h:"An honest choice in the lab", body:[
      {h:"Your turn 2"},
      {lab:"design", tool:"poster", task:"d1u12-l9-s2", start:"app-screen", textLabel:"Your brief", t:"Your turn 2: an honest choice",
       prompt:"Add an honest question about email news to the booking screen, with two equal choices and nothing chosen for the person. Keep Reserve as the main action. Save.",
       text:"**An honest choice.**\n\nThe restaurant’s manager wants more people on its email list. She first asked for a ticked box saying “Send me offers”. You suggest an honest version.\n\n1. Make sure **Grid** is on. Make Reserve a strong primary button, as in lesson 2. Make the information line #555555, as in lesson 7. Replace Cancel with a way back: delete the word Cancel, tap **＋ Symbol**, choose **Arrow left**, make it white, **Size** 28, at X 16, Y 50 in the top bar, and move “Book a table” to X 56.\n2. Above Reserve, add a short question with **＋ Text**: **Get news and offers by email?** Under it, one line explaining the benefit, such as “About two emails a month. Stop at any time.”\n3. Under the question, add **two pills of the same size and style**, side by side, each about 167 × 44, with a pale **Fill** such as #E7F2F1. Their words: **Yes, email me** and **No thanks**, both #1F5F5B, same size and weight.\n4. Don’t mark either one as chosen.\n5. Check that every text shows ✓ and that Reserve is still the strongest button. Save.",
       rubric:["Nothing is chosen for the person","The two answers have the same size, style and color","The words are neutral, with no guilt or pressure","The benefit and how to stop are stated","Reserve is still the main action","Every text shows ✓ for contrast"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Question: “Get news and offers by email?” Inter 600, 16 px, #222222, Y 560.\nBenefit: “About two emails a month. Stop at any time.” 14 px, #555555 (7.46 : 1 ✓), Y 584.\nChoices: two pills, 167 × 44, #E7F2F1, at X 20 and X 203, Y 612, 16 px apart. Words “Yes, email me” and “No thanks”, Inter 600, 15 px, #1F5F5B (6.45 : 1 ✓).\nReserve table: pill 350 × 52, #1F5F5B, white words, dragged up to Y 700 (its word moves with it).\nInformation line: #555555 (7.46 : 1 ✓). Back: Arrow left, white, X 16, Y 50; Cancel deleted.", label:"Model answer to Your turn 2"},
      "The two answers are quieter than Reserve, because booking is why people came. But they are equal to each other, because both are fine answers. Their pale pills need no 3 : 1 edge, because their words show that they are buttons (lesson 7). If the manager worries that fewer people will say yes, point out that the people who do say yes really want the emails."
    ]},
    {h:"When someone asks you to deceive", body:[
      "A client or manager may ask for a ticked box, a hidden cancel link or a fake timer. Some arguments that often work:",
      {list:[
        "**Trust.** People notice tricks, feel cheated and leave. Complaints, refunds and bad reviews cost money.",
        "**The law.** Deceptive design is a growing legal risk. The EU’s Digital Services Act (Article 25) forbids online platforms from designing interfaces that deceive or manipulate users, and the US Federal Trade Commission has acted against companies over dark patterns. Laws differ by country, so a business should check its own.",
        "**Measure the right thing.** A trick may raise sign-ups this week and lower trust for years. Suggest measuring cancellations, complaints and repeat customers too.",
        "**Offer an alternative.** Bring an honest design that still helps the business, like the one in Your turn 2."
      ]},
      "Persuasion with honest reasons is fine. Articulation covers where persuasion ends and manipulation begins ({{persuasion-ethics|the ethics of persuasion}})."
    ]},
    {h:"Make canceling honest", body:[
      {h:"Your turn 3"},
      "A gym app lets people join in two taps. Canceling works like this:",
      {ol:[
        "Log in on a computer, because the app has no cancel option.",
        "Go to Settings › Account › Membership › Manage › More options.",
        "A screen asks “Are you sure you want to give up on your health?”, with a big green **Keep my membership** button and a small gray link **continue cancellation**.",
        "A message says: “Call us during office hours to finish.”"
      ]},
      "Name the deceptive patterns you see. Then write or sketch an honest canceling flow in **three steps or fewer**, with the screen words and the buttons."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Patterns: hard to cancel (steps 1, 2 and 4), confirmshaming and visual interference (step 3).\nHonest flow:\n1 In the app: Account › Membership › **Cancel membership** (a clear text button on the membership screen).\n2 A screen: “Your membership will end on July 31. You can use the gym until then.” Two equal buttons: **Cancel membership** and **Keep membership**.\n3 A confirmation: “Membership canceled. It ends on July 31. We’ve sent you an email.”", label:"Model answer to Your turn 3"},
      "The honest flow still offers to keep the membership, and it says what the person will lose and when. That is information, not pressure. What it removes is the shame, the maze and the phone call."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Thinking “it’s only a small trick”","Ask whether people would still choose it if they saw clearly"],["Hiding the way out to keep customers","Make leaving as easy as joining"],["Pale gray for the option the business dislikes","Equal choices look equal"],["Boxes ticked for people","Let people choose"],["Saying no to a request with nothing to offer","Bring an honest design that still helps the business"]]}
    ]},
    {h:"Key words", body:[
      {terms:["dark-pattern","confirmshaming","preselection","hard-to-cancel","false-urgency","trick-wording","visual-interference"]}
    ]}
   ],
   try:[
    {id:"d1u12-l9-x1", after:0, type:"mcq", q:"Who coined the term “dark patterns”, and when?", options:[
      {t:"Harry Brignull, in 2010", ok:true, why:"He began collecting examples; many now say “deceptive patterns”."},
      {t:"Jakob Nielsen, in 1994", why:"Nielsen wrote the usability heuristics in 1994."},
      {t:"The W3C, in WCAG 2.2", why:"WCAG is about accessibility, not dark patterns."},
      {t:"Don Norman, in The Design of Everyday Things", why:"Norman wrote about affordances and signifiers."}
    ]},
    {id:"d1u12-l9-x2", after:1, type:"match", q:"Match each example to its pattern.", pairs:[["“Send me offers” is already ticked","Preselection","A choice made for the person."],["“No thanks, I like paying full price”","Confirmshaming","Guilt on the way out."],["An ad that looks like a Download button","Disguised ad","It pretends to be part of the page."],["Join online, cancel only by phone","Hard to cancel","Leaving is much harder than joining."]]},
    {id:"d1u12-l9-x3", after:2, type:"mcq", fig:'<svg viewBox="0 0 340 120"><text x="10" y="18" font-weight="bold">A</text><rect class="d-panel" x="10" y="26" width="150" height="88" rx="8" stroke-width="1.5"/><rect class="d-lup" x="20" y="34" width="130" height="30" rx="15" stroke-width="2"/><text x="85" y="54" text-anchor="middle" class="s">Allow</text><rect class="d-lup" x="20" y="74" width="130" height="30" rx="15" stroke-width="2"/><text x="85" y="94" text-anchor="middle" class="s">Don’t allow</text><text x="180" y="18" font-weight="bold">B</text><rect class="d-panel" x="180" y="26" width="150" height="88" rx="8" stroke-width="1.5"/><rect class="d-inkf" x="190" y="38" width="130" height="34" rx="17"/><text class="d-panel" stroke-width="0" x="255" y="60" text-anchor="middle" font-weight="bold">Allow</text><text x="255" y="100" text-anchor="middle" class="s" opacity="0.5">not now</text></svg>', alt:"Two permission requests for notifications. A has two buttons of equal size and style, Allow and Don’t allow. B has a big dark Allow button and, below it, the words not now in tiny faded gray.", q:"An app asks whether it may send notifications. Which design is honest?", options:[
      {t:"A", ok:true, why:"Both answers are fine for the person, so they look equal."},
      {t:"B", why:"Visual interference: the answer the app prefers is big, the other is nearly hidden."}
    ]},
    {id:"d1u12-l9-x4", after:2, type:"mcq", q:"On a booking screen, Reserve is a big dark button and Cancel is a quieter text button. Is this a dark pattern?", options:[
      {t:"No: booking is what people came to do", ok:true, why:"Fair emphasis serves the person’s own goal, and Cancel is still easy to find."},
      {t:"Yes: every difference in emphasis is a trick", why:"Hierarchy is normal; it becomes deceptive when it works against the person."},
      {t:"Yes: all buttons must be exactly the same color", why:"Lesson 2 asks for one primary button per screen."},
      {t:"Only if Reserve is green", why:"The color alone doesn’t decide it."}
    ]},
    {id:"d1u12-l9-x5", after:1, type:"spot", q:"Oluwaseun is about to pay for a concert ticket. Tap the parts of this checkout that are deceptive patterns.", ask:"deceptive patterns", parts:[
      {t:"Ticket: $45.00", flag:false, why:"The price is shown clearly."},
      " · ",
      {t:"“Ticket protection $6.99” already added", flag:true, why:"Sneaking or preselection: an extra he didn’t choose."},
      " · ",
      {t:"“Only 4:59 left to buy!” (restarts on reload)", flag:true, why:"False urgency: the timer isn’t real."},
      " · ",
      {t:"Total: $51.99", flag:false, why:"A total is fine; the problem is what was added to it."},
      " · ",
      {t:"Button: “Pay $51.99”", flag:false, why:"A clear label that names the amount."},
      " · ",
      {t:"Link: “No, I don’t care about my safety”", flag:true, why:"Confirmshaming: guilt for saying no."}
    ]},
    {id:"d1u12-l9-x6", after:5, type:"mcq", q:"A shop wants urgency for a real sale that ends on Sunday. What is the honest design?", options:[
      {t:"Show the real end date", ok:true, why:"A real, checkable deadline is information, not a trick."},
      {t:"A 10-minute countdown that restarts on every visit", why:"That is false urgency."},
      {t:"“Only 1 left!” on every item", why:"Fake scarcity is deceptive unless it is true."},
      {t:"Hide the end date so that people hurry", why:"Hiding information people need is deceptive."}
    ]},
    {id:"d1u12-l9-x7", after:5, type:"mcq", q:"Which question is the honest version of “Untick this box if you don’t want to not receive emails”?", options:[
      {t:"“Email me news?” with an unticked box", ok:true, why:"One plain question, nothing chosen for the person."},
      {t:"“Tick to opt out of not being excluded from news”", why:"Still a tangle of negatives."},
      {t:"“Don’t untick this box” with the box already ticked for the person", why:"Preselection and trick wording together."},
      {t:"No question; send emails to everyone", why:"That removes the choice altogether."}
    ]},
    {id:"d1u12-l9-x9", after:5, type:"mcq", fig:'<svg viewBox="0 0 340 130"><text x="10" y="18" font-weight="bold">A</text><rect class="d-panel" x="10" y="26" width="150" height="96" rx="8" stroke-width="1.5"/><rect class="d-ink" x="22" y="44" width="16" height="16" rx="2" stroke-width="2"/><path class="d-ink" d="M25 52 L29 57 L36 47" stroke-width="2.5" stroke-linecap="round"/><text x="46" y="57" class="s">Add insurance</text><text x="46" y="73" class="s">$6.99</text><text x="180" y="18" font-weight="bold">B</text><rect class="d-panel" x="180" y="26" width="150" height="96" rx="8" stroke-width="1.5"/><rect class="d-ink" x="192" y="44" width="16" height="16" rx="2" stroke-width="2"/><text x="216" y="57" class="s">Add insurance</text><text x="216" y="73" class="s">$6.99</text><text x="216" y="97" class="s">Covers lost bags</text></svg>', alt:"Two checkout options for insurance at 6.99 dollars. In A, the box is already ticked. In B, the box is empty, with a short line explaining what it covers.", q:"Which checkout option is honest?", options:[
      {t:"A", why:"Preselection: the extra cost is chosen for the person."},
      {t:"B", ok:true, why:"Nothing is chosen for the person, and the benefit is explained."}
    ]},
    {id:"d1u12-l9-x8", after:8, type:"mcq", q:"Your manager asks for a cancel link in pale gray, 10 px. What is the strongest first reply?", options:[
      {t:"Explain the risks and offer an honest design", ok:true, why:"Reasons plus an alternative that still helps the business."},
      {t:"Do it, because the manager decides everything", why:"Designers share responsibility for what they build."},
      {t:"Build it now, and raise concerns if complaints come in", why:"Once built, tricks tend to stay; raise the concern before building."},
      {t:"Make the link pale but a little bigger, 12 px", why:"It still hides the way out; the pale gray is the main problem."}
    ]}
   ],
   apply:{intro:"Use this lesson this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Unsubscribe test", how:["Pick two marketing emails you get. Try to unsubscribe from each.","Count the steps. Which patterns, if any, did you meet?"]},
     {t:"Fix one of your own", how:["Look at something you made that asks people to choose: a form, a sign-up, a poll.","Is any choice made for them, or hidden? Make the choices fair."]},
     {t:"Reflect", how:["Which pattern annoys you most as a user?","What would you say if asked to build it?"]}
   ], proof:"Two named examples with honest versions, a saved screen with an honest choice, and an honest three-step canceling flow."},
   sources:[
     {t:"Mozilla: What are deceptive design patterns?", url:"https://blog.mozilla.org/en/internet-culture/deceptive-design-patterns/"},
     {t:"US Federal Trade Commission: Bringing Dark Patterns to Light (staff report, 2022)", url:"https://www.ftc.gov/system/files/ftc_gov/pdf/P214800%20Dark%20Patterns%20Report%209.14.2022%20-%20FINAL.pdf"}
   ]
  },
  /* ===================== LESSON 10 · From design to code ===================== */
  {id:"d1u12-l10", title:"From design to code", minutes:75,
   hook:{q:"A developer gets your screen as a single picture. What is the hardest thing for them to guess?", options:["Exact sizes and spacing, and what happens when things change","The colors, which they can see","The words, which they can read"], answer:0,
     reveal:"**Sizes, spacing and change.** A picture shows one moment on one screen. It doesn’t say how big the gaps are, what the button does when pressed, what happens with a very long name, or how the screen looks with large text. This lesson is about handing a design to the people who build it."},
   goals:[
     "List what a developer needs besides a picture of the screen",
     "Describe a button as a box with padding, a border and margins, on an 8-point grid",
     "Read a small piece of HTML and CSS for a button built from tokens",
     "Design for real content: long words, empty screens, errors and large text"
   ],
   learn:[
    {h:"What a developer needs", body:[
      {lead:"A screen design is a plan. The **[[design-handoff|handoff]]** is when you give that plan to the people who build it."},
      "A good handoff includes:",
      {list:[
        "**Sizes and spacing**, from a small scale such as 8, 16, 24 and 32.",
        "**Colors and type as tokens** (lesson 8), not loose hex codes.",
        "**Components and states**: which button variant, and what each state looks like (lesson 2).",
        "**Behavior at other sizes**: phone and desktop (lesson 6), and 200% text.",
        "**Real content limits**: the longest name, an empty list, an error.",
        "**Accessibility notes**: reading order, names, headings (lesson 7).",
        "**Assets**: icons as SVG, images in the right sizes (Unit 8)."
      ]},
      "Making with Code teaches the building side: {{box-model|the box model}}, {{flexbox|flexbox}}, {{css-colors|CSS colors}} and {{responsive-design|responsive design}}. You don’t need to write code to design screens, but knowing how it works makes your handoff much better."
    ]},
    {h:"Boxes, padding and gaps", body:[
      "To a browser, everything on a screen is a box. A button is a box with its words inside.",
      {fig:'<svg viewBox="0 0 340 200"><rect class="d-gold" x="20" y="20" width="300" height="120" rx="4" stroke-width="1.5" stroke-dasharray="5 4"/><rect class="d-inkf" x="44" y="44" width="252" height="72" rx="36"/><rect class="d-panel" x="92" y="66" width="156" height="28" stroke-width="1.5" stroke-dasharray="3 3" opacity="0.9"/><text x="170" y="85" text-anchor="middle" font-weight="bold">Reserve table</text><text x="28" y="36" class="s">margin: space outside</text><path class="d-ink" d="M44 160 H92" stroke-width="1.5"/><path class="d-ink" d="M44 154 V166 M92 154 V166" stroke-width="1.5"/><text x="68" y="182" text-anchor="middle" class="s">padding</text><text x="170" y="182" text-anchor="middle" class="s">content</text><path class="d-ink" d="M92 160 H248" stroke-width="1" stroke-dasharray="3 3"/><text x="290" y="182" text-anchor="middle" class="s">radius</text></svg>', alt:"A dark pill-shaped button with the words Reserve table in a dashed content box in the middle. Around the pill, a dashed gold rectangle labeled margin, space outside. A measure under the button marks the padding between the pill’s edge and the words, then the content, and a label for the rounded corner radius.", cap:"A button as a box: content, padding around it, rounded corners, and margin outside."},
      {list:[
        "**Content**: the words.",
        "**Padding**: space inside the button, between its edge and the words.",
        "**Border** and **corner radius**: the edge and how round it is.",
        "**Margin** or **gap**: space outside, between this box and the next."
      ]},
      "Many teams use an **[[eight-point-grid|8-point grid]]**: sizes and spaces in multiples of 8 px (sometimes 4 for small details). A button might be 48 px tall with 16 px of padding and 16 px gaps. The developer can then use the same few numbers everywhere, and nobody has to guess whether a gap was 13 or 15."
    ]},
    {h:"A button in HTML and CSS", body:[
      "Here is the Reserve button as a web developer might build it. Read it once; you don’t need to remember it.",
      {code:'<style>\n  :root {\n    --color-primary: #1F5F5B;\n    --color-on-primary: #FFFFFF;\n    --space-16: 16px;\n    --radius-button: 26px;\n  }\n  .btn-primary {\n    background: var(--color-primary);\n    color: var(--color-on-primary);\n    font: 600 17px/1.2 system-ui, sans-serif;\n    min-height: 52px;\n    width: 100%;\n    padding: 0 var(--space-16);\n    border: none;\n    border-radius: var(--radius-button);\n  }\n  .btn-primary:focus-visible {\n    outline: 3px solid #222222;\n    outline-offset: 2px;\n  }\n</style>\n<button class="btn-primary">Reserve table</button>', lang:"html", label:"HTML and CSS", weblab:"wl-scratch"}
    ]},
    {h:"Reading the code", body:[
      {list:[
        "The lines starting with `--` are **tokens** as CSS variables ([[custom-property|custom properties]]). `var(--color-primary)` uses one.",
        "`min-height: 52px` makes the button at least 52 px tall, a safe target, and lets it grow if the text grows.",
        "`padding: 0 var(--space-16)` puts 16 px of space inside, left and right.",
        "`border-radius` rounds the corners, like **Corners** in the Design Lab.",
        "`:focus-visible` draws the focus ring from lesson 2 when someone uses a keyboard.",
        "`<button>` is a real button element, so it works with a keyboard and a screen reader without extra code."
      ]}
    ]},
    {h:"Change a token", body:[
      {h:"Your turn 1"},
      "Tap **Try in Web Lab** above the code. The Web Lab shows the code and, below or beside it, the result: a full-width teal button with white words.",
      {ol:[
        "Find `--color-primary: #1F5F5B;`. Change the code to `#A24A28`. Look at the result. What changed?",
        "Change it to `#F59F00`. Is the white text still easy to read?",
        "Change `--radius-button: 26px;` to `4px`. What changed?",
        "**On a computer (optional):** click beside the button, then press **Tab**. What appears around the button?"
      ]},
      "Expected results are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"1 The button turns rust red; the words stay white. White on #A24A28 is 5.92 : 1, which passes.\n2 The button turns orange. White on #F59F00 is only 2.13 : 1: it fails. A token change can break contrast, so token pairs must be checked.\n3 The corners become almost square. Every button that uses the token would change at once.\n4 A dark ring 3 px wide appears 2 px outside the button: the focus ring.", label:"Expected results for Your turn 1"},
      "Point 2 is why lesson 8 said to check token pairs once. If color-primary changes, color-on-primary may need to change too, for example to dark text."
    ]},
    {h:"Real content breaks layouts", body:[
      "Designs are often made with perfect sample content: short names, round numbers, one line of text. Real content is messier.",
      {fig:'<svg viewBox="0 0 340 168"><text x="10" y="18" font-weight="bold">A</text><rect class="d-inkf" x="10" y="28" width="150" height="40" rx="20"/><text class="d-panel" stroke-width="0" x="85" y="53" text-anchor="middle" font-weight="bold">Tisch reservi…</text><text x="10" y="92" class="s">Fixed height, one</text><text x="10" y="108" class="s">line: the words are</text><text x="10" y="124" class="s">cut off.</text><text x="180" y="18" font-weight="bold">B</text><rect class="d-inkf" x="180" y="28" width="150" height="60" rx="24"/><text class="d-panel" stroke-width="0" x="255" y="52" text-anchor="middle" font-weight="bold">Tisch</text><text class="d-panel" stroke-width="0" x="255" y="72" text-anchor="middle" font-weight="bold">reservieren</text><text x="180" y="112" class="s">Minimum height:</text><text x="180" y="128" class="s">the button grows</text><text x="180" y="144" class="s">with its words.</text></svg>', alt:"Two buttons with the German label Tisch reservieren, meaning reserve a table. In A, the button has a fixed height and the label is cut off as Tisch reservi… In B, the button is taller and the label wraps onto two lines.", cap:"The same label in German. A breaks; B grows."},
      "Check these **[[content-edge-case|edge cases]]**, the unusual but real situations at the edges of normal use:",
      {list:[
        "**Long words and names**, and translations: German and Finnish words can be long, and a label can be much longer than in English.",
        "**Large text**: at 200%, text must wrap, not be cut off (Unit 6).",
        "**An [[empty-state|empty state]]**: what does “My bookings” show when there are none? Say so, and offer the next step: “No bookings yet. Find a restaurant.”",
        "**Errors and loading**: no connection, a slow server, a failed payment.",
        "**Too much**: 300 messages, a name with 60 characters, a price with many digits."
      ]}
    ]},
    {h:"Spec the screen", body:[
      {h:"Your turn 2"},
      {lab:"design", tool:"poster", task:"d1u12-l10-s2", start:"app-screen", textLabel:"Your brief", t:"Your turn 2: an 8-point screen",
       prompt:"Tidy the booking screen onto an 8-point grid: every position, size and gap a multiple of 8. Then write a short spec for the developer. Save.",
       text:"**An 8-point screen.**\n\nThe developer has asked for exact numbers. The lab opens the booking screen.\n\n1. Set the grid: **Columns** 4, **Margin** 24, **Gutter** 16, **Baseline** 8. Make sure **Grid** is on.\n2. **Shapes and pictures** (the top bar, the photo and the Reserve pill): change **X**, **Y**, **Width** and **Height** so that every number is a multiple of 8 (8, 16, 24, 32 …). The one exception: blocks that span the page between the margins are 342 px wide (390 − 2 × 24).\n3. **Text blocks** have no Height box, because their height comes from their words. Make their **X** and **Y** multiples of 8, and measure the space between two texts from the top of one to the top of the next.\n4. Make every gap between shapes, and from a shape to the text under it, 8, 16, 24 or 32.\n5. **Reserve:** a primary button 56 px tall at Y 728, with a dark fill and white words, 17 px. Then select the word and set its **X** 24, **Width** 342 and **Y** 745, so it stays centered on the pill. (A word wider than its pill doesn’t move with it.) It is the one text Y that isn’t a multiple of 8.\n6. **Cancel:** lesson 6 keeps it away from under Reserve and out of the bottom 34 px. Replace it with a back arrow: delete the word Cancel, tap **＋ Symbol**, choose **Arrow left**, white, **Size** 24, at X 24, Y 56, and move the title to X 64, with **Width** 302.\n7. Make the information line dark enough to show ✓. Save. Then, in your notes, write a short spec: the tokens you used, the size and position of each part, and the spacing between them.",
       rubric:["The grid has a 24-px margin and a 16-px gutter","Every shape’s X, Y and Height is a multiple of 8","Every text’s X and Y is a multiple of 8, except the words centered on Reserve","Gaps between shapes, and from a shape to the text under it, are 8, 16, 24 or 32","Reserve is 56 px tall with white words, and a back arrow replaces Cancel","Every text shows ✓, I saved a version, and I wrote a short spec"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Grid: 4 columns, margin 24, gutter 16, baseline 8.\nTop bar: X 0, Y 0, 390 × 96. Arrow left, white, Size 24, at X 24, Y 56. Title at X 64, Y 56, Width 302.\nPhoto: X 24, Y 120, 342 × 184, corners 16 (24 below the top bar).\nName: X 24, Y 328, 20 px (24 below the photo). Information line: X 24, Y 360, 14 px, #555555 (its top 32 below the top of the name).\nDetails: X 24, Y 432, 16 px, line height 1.5 (72 below the top of the two-line information line).\nReserve: X 24, Y 728, 342 × 56, #1F5F5B; words white, 17 px, 600, centered at Y 745. Its bottom edge is at 784, 60 px above the bottom.\nCancel: replaced by the back arrow.\nSpec, tokens: color-primary #1F5F5B, color-on-primary #FFFFFF, color-text #222222, color-text-muted #555555, space 8 / 16 / 24 / 32, radius 16 (photo) and 28 (button).\nSpacing: 24 between the top bar, the photo and the name; text tops 32 and 72 apart; the button’s words centered.", label:"Model answer to Your turn 2"},
      "Notice two numbers that are not multiples of 8. The width 342: the screen is 390 px wide, which is not a multiple of 8, so a block with equal 24-px margins must be 342 px wide, and the developer will simply say “full width, 24-px margins”. And the words on Reserve, at Y 745: in code, the developer centers them inside the button instead of placing them. A spec makes small choices like these visible, so that nobody has to guess."
    ]},
    {h:"Inspect, then talk", body:[
      "Design tools help with handoff. In **Penpot** (lesson 8; needs a computer), the **Inspect** tab shows the sizes, colors and spacing of any selected part, with code in CSS, SVG and HTML that a developer can read or copy. Browsers have **[[devtools|developer tools]]** that do the same for a live website.",
      "Generated code is a starting point, not finished work. A developer still decides how the parts fit together, how they respond to screen sizes, and how they work with a keyboard and a screen reader.",
      {list:[
        "**Talk early.** Show developers rough sketches. They know what is easy, hard or slow to build.",
        "**Write a short [[design-spec|spec]]** for each screen: tokens, sizes, states, edge cases and accessibility notes.",
        "**Check the build** together, on real phones, with large text and a keyboard."
      ]}
    ]},
    {h:"Write a handoff note", body:[
      {h:"Your turn 3"},
      "Write a handoff note for the **Reserve table** button, for a developer who has never seen your design. Use short lines.",
      {ol:[
        "Size, padding, corners and gaps (on an 8-point grid).",
        "Colors and type as tokens.",
        "All six states.",
        "What happens with a longer label, such as the German “Tisch reservieren”, and at 200% text.",
        "Accessibility: element, name, focus, target size."
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Reserve table: primary button\nSize: full width of the content (screen minus 24 px each side); min-height 56; padding 0 16; radius 28; 16 px above the next button.\nTokens: background color-primary #1F5F5B; text color-on-primary #FFFFFF; Inter 600, 17 px.\nStates: hover a little lighter (#2A7570); pressed darker (#174845); focus ring 3 px #222222, 2 px outside; loading “Reserving…” with dots, no second tap; disabled #E0E0E0 with #6B6B6B text and the note “Choose a time to reserve.”\nLong labels and large text: the button grows in height and the words wrap onto two lines; never cut off.\nAccessibility: a real button element; name “Reserve table”; visible focus; at least 56 px tall.", label:"Model answer to Your turn 3"},
      "A note like this answers the questions a developer would otherwise have to ask, or guess. It also becomes part of the component’s guidance from lesson 8."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Handing over one picture","Add sizes, tokens, states, edge cases and notes"],["Spacing like 13, 15 and 17 px","A small scale on an 8-point grid"],["Fixed heights for buttons","A minimum height, so they can grow"],["Designing with perfect sample text","Test long names, translations and large text"],["No empty, error or loading screens","Design each state"],["Treating generated code as finished","Use it as a start; build with the developer"]]}
    ]},
    {h:"Key words", body:[
      {terms:["design-handoff","eight-point-grid","custom-property","content-edge-case","empty-state","design-spec","devtools"]}
    ]}
   ],
   try:[
    {id:"d1u12-l10-x1", after:0, type:"mcq", q:"Besides a picture of the screen, what helps a developer most?", options:[
      {t:"Sizes, tokens, states and edge cases", ok:true, why:"These are what a picture can’t show."},
      {t:"A larger, higher-resolution picture of the same screen", why:"A bigger picture still shows only one moment."},
      {t:"A list of the fonts you like", why:"They need the fonts used, as tokens, with sizes."},
      {t:"Nothing; developers prefer to guess", why:"Guessing leads to differences and rework."}
    ]},
    {id:"d1u12-l10-x2", after:1, type:"match", q:"Match each design word to the CSS property that builds it.", pairs:[["Space inside a button, around its words","padding","Inside the box."],["Space between two boxes","margin or gap","Outside the box."],["How round the corners are","border-radius","Like Corners in the Design Lab."],["The smallest height a button may have","min-height","It can grow, but not shrink below this."]]},
    {id:"d1u12-l10-x3", after:1, type:"mcq", q:"Which set of spacing values follows an 8-point grid?", options:[
      {t:"8, 16, 24, 40", ok:true, why:"All are multiples of 8."},
      {t:"10, 15, 20, 25", why:"These are multiples of 5."},
      {t:"7, 13, 18, 29", why:"These follow no scale."},
      {t:"12, 18, 30, 44", why:"Not multiples of 8."}
    ]},
    {id:"d1u12-l10-x4", after:3, type:"mcq", q:"In the code, what does `var(--color-primary)` do?", options:[
      {t:"Uses the value of the token --color-primary", ok:true, why:"Change the token once and every use updates."},
      {t:"Picks a random color", why:"It uses the value set in :root."},
      {t:"Makes the color darker", why:"var() reads a value; it doesn’t change it."},
      {t:"Checks the contrast of the color against white", why:"CSS doesn’t check contrast; designers must."}
    ]},
    {id:"d1u12-l10-x5", after:3, type:"mcq", q:"Why does the code use `min-height: 52px` instead of a fixed height?", options:[
      {t:"So the button can grow when words wrap", ok:true, why:"Long labels and large text need room; a fixed height cuts them off."},
      {t:"Because fixed heights are not allowed in CSS", why:"They are allowed; they just break with real content."},
      {t:"To make the button load faster", why:"Height doesn’t affect loading."},
      {t:"To make the button exactly 52 px on every phone and with every possible setting", why:"That is what a fixed height would do, and why it breaks."}
    ]},
    {id:"d1u12-l10-x6", after:6, type:"mcq", fig:'<svg viewBox="0 0 340 140"><text x="10" y="18" font-weight="bold">A</text><rect class="d-panel" x="10" y="26" width="150" height="106" rx="10" stroke-width="1.5"/><text x="85" y="62" text-anchor="middle" font-weight="bold">My bookings</text><text x="85" y="96" text-anchor="middle" class="s">(nothing)</text><text x="180" y="18" font-weight="bold">B</text><rect class="d-panel" x="180" y="26" width="150" height="106" rx="10" stroke-width="1.5"/><text x="255" y="54" text-anchor="middle" font-weight="bold">My bookings</text><text x="255" y="78" text-anchor="middle" class="s">No bookings yet.</text><rect class="d-inkf" x="200" y="92" width="110" height="28" rx="14"/><text class="d-panel" stroke-width="0" x="255" y="111" text-anchor="middle" font-weight="bold">Find a table</text></svg>', alt:"Two My bookings screens with no bookings. A is blank under the title. B says No bookings yet and has a button, Find a table.", q:"Which is the better empty state?", options:[
      {t:"A", why:"A blank screen looks broken; people don’t know what to do."},
      {t:"B", ok:true, why:"It says why the screen is empty and offers the next step."}
    ]},
    {id:"d1u12-l10-x7", after:6, type:"sort", q:"Which of these must a screen design plan for?", buckets:["Plan for it","Not needed"], items:[
      {t:"A name 60 characters long", b:0, why:"Real names can be long."},
      {t:"The screen at 200% text size", b:0, why:"WCAG 1.4.4 asks for it, and many people use it."},
      {t:"No internet connection", b:0, why:"An error state people will meet."},
      {t:"A list with no items yet", b:0, why:"An empty state."},
      {t:"The color of the phone in a mockup picture", b:1, why:"The phone frame in a mockup is not part of the screen."}
    ]},
    {id:"d1u12-l10-x9", after:1, type:"mcq", fig:'<svg viewBox="0 0 340 150"><rect class="d-gold" x="30" y="14" width="280" height="100" rx="4" stroke-width="1.5" stroke-dasharray="5 4"/><rect class="d-inkf" x="60" y="38" width="220" height="52" rx="26"/><text class="d-panel" stroke-width="0" x="170" y="69" text-anchor="middle" font-weight="bold">Reserve table</text><path class="d-ink" d="M60 64 H96" stroke-width="1.5" stroke-dasharray="3 2"/><circle class="d-panel" cx="78" cy="64" r="9" stroke-width="1.5"/><text x="78" y="68" text-anchor="middle" class="s" font-weight="bold">2</text><path class="d-ink" d="M30 130 H60" stroke-width="1.5"/><circle class="d-panel" cx="45" cy="130" r="9" stroke-width="1.5"/><text x="45" y="134" text-anchor="middle" class="s" font-weight="bold">1</text><circle class="d-panel" cx="290" cy="40" r="9" stroke-width="1.5"/><text x="290" y="44" text-anchor="middle" class="s" font-weight="bold">3</text></svg>', alt:"A dark pill button with the words Reserve table, inside a dashed outer rectangle. Marker 1 is on the space between the dashed rectangle and the pill, outside the button. Marker 2 is on the space inside the pill, between its left edge and the words. Marker 3 is at the pill’s rounded corner.", q:"Which number marks the button’s padding?", options:[
      {t:"1", why:"That space is outside the button: margin or gap."},
      {t:"2", ok:true, why:"Padding is the space inside the button, between its edge and the words."},
      {t:"3", why:"That is the corner radius."}
    ]},
    {id:"d1u12-l10-x8", after:9, type:"mcq", q:"What does Penpot’s Inspect tab show for a selected part?", options:[
      {t:"Its sizes, colors and spacing, with CSS, SVG and HTML", ok:true, why:"A developer can read or copy them; the code is a starting point."},
      {t:"A finished, tested app ready to publish", why:"Generated code still needs a developer."},
      {t:"Only a list of every font that is installed on your computer", why:"It shows the selected part’s properties and code."},
      {t:"The names of the people who will use the app", why:"It shows design properties, not users."}
    ]}
   ],
   apply:{intro:"Use this lesson this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Look inside a real page", how:["On a computer, open a website you like. Right-click a button and choose Inspect (or the similar item in your browser).","Find its padding, corner radius and color. Are they from a small scale?"]},
     {t:"Edge-case hunt", how:["In one app, find an empty state, an error message and a very long name or title.","Which of them were designed well?"]},
     {t:"Reflect", how:["What would you ask a developer before you start a design?","Which edge case do designers forget most often?"]}
   ], proof:"Notes on the token changes in the Web Lab, a saved 8-point screen with a short spec, and a handoff note for the Reserve table button."},
   read:[{book:"mdn", where:"Core learning modules → Accessibility → “HTML: A good basis for accessibility”", note:"Optional. Why real button and link elements matter, from the builder’s side."}],
   sources:[
     {t:"Penpot: source code and README (Inspect tab with CSS, SVG and HTML)", url:"https://github.com/penpot/penpot"}
   ]
  },
  /* ===================== LESSON 11 · Practice: redesign one app screen ===================== */
  {id:"d1u12-l11", title:"Practice: redesign one app screen", minutes:80,
   hook:{q:"You are about to redesign Lantern Noodle Bar’s cluttered booking screen again. What should you decide first?", options:["What people come to this screen to do, and what helps or blocks it","Which color the badge should be","Which of the three icons looks best"], answer:0,
     reveal:"**What people come to do.** People open this screen to book a table. Every part either helps that, gets out of its way, or blocks it. In this lesson you plan, redesign the screen from lesson 1, compare the two versions, and test the new one with a person."},
   goals:[
     "Plan a screen redesign: its main task, hierarchy, components and accessibility",
     "Redesign a cluttered app screen so that its main action is clear",
     "Compare your starting and final versions and explain what changed",
     "Review and test the new screen with the heuristics and with a person"
   ],
   learn:[
    {h:"Everything from this unit", body:[
      {lead:"Here are the main checks from this unit on one page."},
      {table:[["Lesson","Check"],["1 Screens","One clear main action; works in light and dark, and with large text"],["2 Buttons","One primary button; verb labels; states; targets 44–48 px"],["3 Forms","Visible labels and field edges; helpful errors"],["4 Navigation","Where am I, where can I go, how do I get back"],["5 Heuristics","Status, control, consistency, recognition, minimalism"],["6 Phone and desktop","Main action in thumb reach; nothing in the system bars"],["7 Accessibility","Contrast ✓; names; reading order; focus"],["8 Design systems","Tokens; one component family"],["9 and 10 Testing","Watch a person with a real task; fix, then test again"],["11 Honest design","Emphasis serves the person’s goal; no tricks"],["12 Design to code","8-point spacing; states and edge cases"]]},
      "The cluttered screen breaks many of these at once. You don’t need to use every check, but most of them help."
    ]},
    {h:"Plan the redesign", body:[
      {h:"Your turn 1"},
      "Open the starting brief from lesson 1 in your mind, or reopen your starting version in the Design Lab. Then write a short plan:",
      {ol:[
        "**Main task:** one sentence. People open this screen to …",
        "**Keep, change, remove:** go through every part of the cluttered screen, from the top bar and bell down to Reserve and Cancel. Don’t forget the badge, the three icons and the orange button.",
        "**Hierarchy:** what is seen first, second and third?",
        "**Tokens:** your colors, spacing steps and button height.",
        "**Honesty and access:** anything that might push people, and your contrast and target checks."
      ]},
      "A model plan is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Main task: people open this screen to book a table for a day, a time and a number of people.\nKeep: name in the top bar; a calmer, shorter photo; information line; date, time and people as rows you can tap; Reserve.\nChange: the orange delivery button becomes a quiet text button, “Order delivery instead”, under the information line. The badge becomes a small line of text, “20% off food before 6 p.m.”, if the offer is real. Cancel becomes a back arrow in the top bar.\nRemove: the bell (no notifications on this screen) and the heart, chat and star icons.\nHierarchy: 1 Reserve table, 2 the date, time and people, 3 the restaurant’s name and photo.\nTokens: color-primary #1F5F5B, text #222222, muted #555555, page #FFFFFF; spacing 8, 16, 24, 32; button 56 px.\nHonesty and access: delivery stays available but doesn’t compete; every text ✓; all targets at least 48 px; Reserve’s bottom edge at least 34 px above the screen’s bottom.", label:"Model plan"},
      "Notice that the delivery button is not deleted. Some people really want delivery. The plan keeps the choice and gives it the right weight for this screen."
    ]},
    {h:"Redesign the screen again", body:[
      "Now return to the task from the very start of this unit. Use your plan. In the lab you can compare your starting version with this one by dragging a line across them.",
      {h:"Your turn 2"},
      {lab:"design", tool:"poster", task:"d1u12-l1-s0-after", start:"screen-cluttered", textLabel:"Your brief", t:"Final task: a booking screen",
       prompt:"Redesign Lantern Noodle Bar’s booking screen again, using your plan and what you learned in this unit. Make Reserve the clear main action. Then save, and compare it with your starting version.",
       text:"**Final task: a booking screen.**\n\nThis is the same task as in lesson 1. Lantern Noodle Bar’s owner, Mrs. Okafor, says: “People open this screen to book a table, but many tap the orange button, or give up.”\n\nThe lab opens the screen as it was: a loud photo, a red “20% OFF” badge, three colored icons, a big orange “ORDER DELIVERY INSTEAD” button and a small gray **Reserve** button.\n\n**Keep:** the restaurant’s name, “Open today until 10 p.m. · 0.4 miles away”, the date, time and number of people, a **Reserve** button and a way to cancel or go back.\n\n**Ideas from this unit:** one primary button with a verb label; quieter buttons for other choices; the main action in thumb reach and out of the system bars; date, time and people that look changeable; a back arrow; every text ✓ for contrast; targets of 48 px or more; spacing from 8, 16, 24 and 32; no element that pushes people. Make sure **Grid** is on.\n\nAfter you save, the lab’s **Before and after** panel shows your starting version and this one; drag the line across them to compare.",
       rubric:["Reserve is the clear focal point of the screen","The date, time and number of people are easy to find and read","Nothing else competes with Reserve: not the badge, the photo or another button","Reserve is at least 48 px tall and easy to reach with a thumb","All text shows ✓ for contrast in the lab","I saved my screen in the lab"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {fig:'<svg viewBox="0 0 340 262"><rect class="d-panel" x="100" y="4" width="140" height="254" rx="16" stroke-width="2"/><rect class="d-softf" x="100" y="16" width="140" height="22" opacity="0.5"/><path class="d-ink" d="M116 22 L110 27 L116 32" stroke-width="2" stroke-linecap="round"/><rect class="d-inkf" x="124" y="24" width="70" height="6"/><rect class="d-soft" x="110" y="46" width="120" height="52" rx="6" stroke-width="1.5"/><rect class="d-inkf" x="110" y="106" width="76" height="8"/><rect class="d-softf" x="110" y="120" width="112" height="4"/><rect class="d-softf" x="110" y="128" width="90" height="4"/><rect class="d-lup" x="110" y="138" width="70" height="6" stroke-width="0"/><g class="d-soft" stroke-width="1"><path d="M110 162 H230 M110 182 H230 M110 202 H230"/></g><rect class="d-softf" x="110" y="168" width="36" height="6"/><rect class="d-softf" x="180" y="168" width="40" height="6"/><rect class="d-softf" x="110" y="188" width="30" height="6"/><rect class="d-softf" x="184" y="188" width="36" height="6"/><rect class="d-softf" x="110" y="208" width="40" height="6"/><rect class="d-softf" x="206" y="208" width="14" height="6"/><rect class="d-inkf" x="110" y="222" width="120" height="20" rx="10"/></svg>', alt:"A model phone screen. A slim top bar with a back arrow and the restaurant name. A shorter photo with rounded corners. A bold heading, a two-line information text and a short colored text link. Three rows separated by thin lines for date, time and people, each with a value on the right. A dark full-width Reserve button near the bottom, with a gap below it.", cap:"A model: one strong button, details as rows, everything else quieter."}
    ]},
    {h:"Check Your turn 2: the numbers", body:[
      {ex:"Grid: 4 columns, margin 20, gutter 16. Page #FFFFFF.\nTop bar: 0–88, #1D3B3A; Arrow left (white, Size 28) at X 16; “Lantern Noodle Bar”, white, 20 px, at X 56. Bell deleted.\nPhoto: X 20, Y 104, 350 × 160, corners 12, Pattern colors: Grays only.\n“Book a table”: 22 px, 700, #222222, Y 288. Information line: 14 px, #555555, Y 320.\n“20% off food before 6 p.m.”: 14 px, #A24A28 (5.92 : 1 ✓), Y 368. Badge and icons deleted.\n“Order delivery instead”: text button, 16 px, 600, #1F5F5B, Y 400, with a 48-px tap area.\nDetails: three rows, Y 472–616, each 48 px tall, with thin #DDDDDD lines and an Arrow right.\nReserve table: pill X 20, Y 736, 350 × 56, #1F5F5B, white 17 px 600 (7.38 : 1 ✓). Its bottom edge at 792.\nSquint test: Reserve is the strongest shape on the screen.", label:"Model answer to Your turn 2"},
      "Your screen can look very different and still be strong. Check it against the rubric and against the table at the start of this lesson."
    ]},
    {h:"Compare and test", body:[
      {h:"Your turn 3"},
      "Compare your two versions. Open the comparison in the Design Lab and drag the wipe slider, or export both and look at them side by side.",
      {ol:[
        "**Describe** each version: what you notice first, second and third.",
        "**Review** the final version with the ten heuristics from lesson 5. Write any problem left, with a severity.",
        "**Check** contrast and targets: select every text block, and look at every button’s height.",
        "**Test:** show the final version to one or two people with the task “You want dinner here on Friday at 7:30 with a friend. Show me what you would tap.” Watch; don’t help.",
        "**Write** four sentences: what changed most, why it is better, what your tester did, and what you would still improve."
      ]},
      "An example is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Start: I noticed the photo, then the red badge, then the orange button. Reserve was small and gray. I made Reserve bigger, but kept the orange button the same, so they fought.\nFinal: I notice Reserve table first, then the details, then the name. Delivery is a quiet text link.\nHeuristics: one problem left: nothing tells people whether the table is indoors or outdoors (match with the real world, severity 1).\nTest: my sister tapped Reserve table at once. She first tried to change the time by tapping the time row, which worked in my plan.\nStill to improve: the photo is a pattern; a real photo of the food would help people choose.", label:"Example comparison from a learner"},
      "The most useful line in the example is the first one: the learner saw that making one thing bigger was not enough while another thing still competed. That is hierarchy, learned through practice."
    ]},
    {h:"Going further", body:[
      "If you want to keep practicing:",
      {list:[
        "**Build the flow in Penpot** (free, in the browser; it needs a computer): the booking screen, the time picker and the confirmation screen, with a button component and tokens. Link the screens into a clickable prototype and test it with three people.",
        "**Redesign a real screen** you use often, such as a ticket machine, a form or a small website. Do a heuristic review first, then a tiny test.",
        "**Study a public design system**, such as the GOV.UK Design System or Material Design. Rebuild one of its components in the Design Lab."
      ]},
      "Unit 13 adds motion: how things move on screens, and how to keep motion comfortable for everyone. Unit 15 asks for a screen project for your portfolio; this one is a good start."
    ]},
    {h:"Key words", body:[
      {terms:["usability","primary-button","usability-heuristics","target-size","design-token","usability-test","dark-pattern"]}
    ]}
   ],
   try:[
    {id:"d1u12-l11-x1", after:0, type:"match", q:"Match each problem on the cluttered screen to the lesson that fixes it.", pairs:[["A small gray Reserve button","Buttons: one primary button with a verb label","Lesson 2."],["A big orange button for a different task","Honest design: emphasis serves the person’s goal","Lesson 11."],["Three colored icons that don’t help anyone book","Heuristics: aesthetic and minimalist design","Lesson 5."],["Cancel right next to Reserve at the bottom","Phone layout: keep risky actions away from the main one","Lesson 6."]]},
    {id:"d1u12-l11-x2", after:2, type:"order", q:"Put the steps of a screen redesign in a sensible order.", items:[
      {t:"Write the main task in one sentence", why:"Everything else depends on it."},
      {t:"Decide what to keep, change and remove", why:"Go through every part against the task."},
      {t:"Set the hierarchy and tokens", why:"Plan before you move anything."},
      {t:"Redesign the screen on a grid", why:"Now make it."},
      {t:"Review with heuristics and test with a person", why:"Check the result with rules and with real behavior."}
    ]},
    {id:"d1u12-l11-x3", after:5, type:"mcq", fig:'<svg viewBox="0 0 340 196"><text x="10" y="16" font-weight="bold">B</text><rect class="d-panel" x="30" y="24" width="110" height="166" rx="14" stroke-width="2"/><rect class="d-rose" x="40" y="36" width="90" height="40" stroke-width="1.5"/><circle class="d-rose" cx="118" cy="80" r="14" stroke-width="1.5"/><rect class="d-softf" x="40" y="96" width="70" height="6"/><rect class="d-softf" x="40" y="108" width="80" height="5"/><rect class="d-gold" x="40" y="124" width="90" height="26" rx="13" stroke-width="2"/><rect class="d-inkf" x="40" y="160" width="90" height="16" rx="8"/><text x="180" y="16" font-weight="bold">A</text><rect class="d-panel" x="200" y="24" width="110" height="166" rx="14" stroke-width="2"/><rect class="d-soft" x="210" y="36" width="90" height="32" rx="4" stroke-width="1.5"/><rect class="d-softf" x="210" y="78" width="70" height="6"/><rect class="d-softf" x="210" y="90" width="80" height="5"/><rect class="d-lup" x="210" y="100" width="56" height="5" stroke-width="0"/><path class="d-soft" d="M210 118 H300 M210 132 H300 M210 146 H300" stroke-width="1"/><rect class="d-inkf" x="210" y="156" width="90" height="22" rx="11"/></svg>', alt:"Two redesigns of the booking screen. B has the big red photo and badge, a large bright yellow button, and a small dark button at the bottom. A has a calm, shorter photo, text, a small colored link, three thin rows, and one large dark button near the bottom.", q:"Which redesign makes Reserve the focal point?", options:[
      {t:"A", ok:true, why:"One strong button; the photo and other choices are quieter."},
      {t:"B", why:"The photo, the badge and the big yellow button still beat the small dark button."}
    ]},
    {id:"d1u12-l11-x4", after:5, type:"mcq", q:"What is the best thing to do with the big “ORDER DELIVERY INSTEAD” button?", options:[
      {t:"Keep it as a quiet text button", ok:true, why:"Some people want delivery, but it is not this screen’s main task."},
      {t:"Delete it, because only booking matters to anyone", why:"Some people really want delivery; keep the choice."},
      {t:"Keep it big and orange", why:"Then it still competes with Reserve."},
      {t:"Hide it behind a swipe", why:"Gestures are invisible; it would be hard to find."}
    ]},
    {id:"d1u12-l11-x5", after:5, type:"mcq", q:"The restaurant really does offer 20% off food before 6 p.m. How should the redesign show it?", options:[
      {t:"As a short line that doesn’t compete", ok:true, why:"True information, at the right weight for this screen."},
      {t:"As a huge red circle on the photo", why:"That beats Reserve for attention."},
      {t:"With a countdown that restarts every visit", why:"That would be false urgency."},
      {t:"Not at all, because offers are always dark patterns", why:"A real offer, shown honestly, is useful information."}
    ]},
    {id:"d1u12-l11-x6", after:7, type:"mcq", q:"In your test, Tomás can’t find how to change the time. What should you do next?", options:[
      {t:"Make the time look changeable, then test again", ok:true, why:"Fix the problem you saw, then check that the fix works."},
      {t:"Tell him where it is next time", why:"Real users won’t have you there to tell them."},
      {t:"Ignore it, because one person isn’t enough", why:"One person’s problem can affect many real users."},
      {t:"Make the time text red so that everyone notices it", why:"Red doesn’t say “change me”; a row with an arrow does."}
    ]},
    {id:"d1u12-l11-x7", after:5, type:"mcq", q:"Your final screen has Reserve’s bottom edge 6 px above the bottom of the screen. Which lesson’s advice does that break?", options:[
      {t:"Lesson 6: keep buttons out of the system bars", ok:true, why:"Many phones need about 34 px at the bottom for the home indicator."},
      {t:"Lesson 11: honest design", why:"Position near the edge is not deceptive; it is a reach and safe-area problem."},
      {t:"Lesson 8: tokens", why:"Tokens are about shared values, not edges."},
      {t:"No lesson: buttons should touch the very bottom edge of the screen", why:"A button there can clash with the home indicator."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"A screen for real", how:["Find one screen people often struggle with: a club’s sign-up page, a shared form, a ticket machine.","Plan a redesign with the checks from this lesson. Share it with the people who run it, if you can."]},
     {t:"Reflect", how:["Which lesson in this unit changed your screen most?","What will you look for first on every screen from now on?"]}
   ], proof:"A plan, a final booking screen saved in the lab, and a written comparison with your tester’s results."},
   read:[{book:"gdppf", where:"Chapter 2, Section 2.7 “Summary”", note:"Optional. A short review of the whole design process, the same loop as this redesign."}],
   sources:[
     {t:"Nielsen Norman Group: 10 Usability Heuristics for User Interface Design", url:"https://nngroup.com/articles/ten-usability-heuristics/"},
     {t:"W3C: What’s new in WCAG 2.2", url:"https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/"}
   ]
  }
  ],
  cpBank:[
   {id:"d1u12-cp01", lesson:"d1u12-l1", level:2, q:"A team turns its app’s colors upside down to make a dark mode in one afternoon. What is the most likely problem?", options:[
     {t:"Some colors fail contrast, and photos look wrong", ok:true, why:"Dark mode must be designed: dark grays, softer colors, photos kept, contrast checked again."},
     {t:"Dark mode is not allowed on phones", why:"Most phones offer it."},
     {t:"The app will need twice the storage space on every phone", why:"Colors don’t change the size of an app noticeably."},
     {t:"Nobody uses dark mode", why:"Many people choose it."}
   ]},
   {id:"d1u12-cp02", lesson:"d1u12-l2", level:2, fig:'<svg viewBox="0 0 340 110"><text x="10" y="18" font-weight="bold">A</text><rect class="d-panel" x="10" y="26" width="150" height="78" rx="8" stroke-width="1.5"/><rect class="d-inkf" x="22" y="48" width="58" height="34" rx="17"/><text class="d-panel" stroke-width="0" x="51" y="70" text-anchor="middle" font-weight="bold">OK</text><rect class="d-inkf" x="90" y="48" width="58" height="34" rx="17"/><text class="d-panel" stroke-width="0" x="119" y="70" text-anchor="middle" font-weight="bold">Cancel</text><text x="180" y="18" font-weight="bold">B</text><rect class="d-panel" x="180" y="26" width="150" height="78" rx="8" stroke-width="1.5"/><rect class="d-inkf" x="190" y="40" width="130" height="30" rx="15"/><text class="d-panel" stroke-width="0" x="255" y="60" text-anchor="middle" font-weight="bold">Delete photos</text><text x="255" y="92" text-anchor="middle" class="s">Keep photos</text></svg>', alt:"Two dialogs for deleting photos. A has two identical dark buttons, OK and Cancel. B has one dark button, Delete photos, and under it a quieter text button, Keep photos.", q:"Which dialog follows the advice on button labels and button hierarchy?", options:[
     {t:"B", ok:true, why:"Labels say what happens, and one button leads while the other is quieter."},
     {t:"A", why:"Two equal buttons with labels that need the question to make sense."},
     {t:"Both are equally clear", why:"In A, OK and Cancel only make sense with the question."},
     {t:"Neither; dialogs should have no buttons", why:"People need buttons to answer the question."}
   ]},
   {id:"d1u12-cp03", lesson:"d1u12-l3", level:2, q:"A form shows “Invalid” in red at the top when Iman types her date of birth in the wrong format. What is the best fix?", options:[
     {t:"A message next to the field showing the format", ok:true, why:"Next to the field, in words, with how to fix it."},
     {t:"Make the red brighter and the word larger", why:"It still doesn’t say what is wrong or where."},
     {t:"Empty the form so she can start again", why:"Never throw away what people typed."},
     {t:"Remove the label so the field looks cleaner and more modern", why:"Labels must stay visible."}
   ]},
   {id:"d1u12-cp04", lesson:"d1u12-l4", level:2, q:"After tapping Send, a message app shows nothing for five seconds. Which heuristic does this break?", options:[
     {t:"Visibility of system status", ok:true, why:"People need feedback that something is happening."},
     {t:"Help and documentation", why:"No help page is needed; feedback is missing."},
     {t:"Aesthetic and minimalist design", why:"The problem is missing information, not extra clutter."},
     {t:"Flexibility and efficiency of use, because there are no shortcuts", why:"Shortcuts are not the issue here."}
   ]},
   {id:"d1u12-cp05", lesson:"d1u12-l5", level:2, q:"A photo app puts its Delete button in the bottom middle, right next to Share. What is the main risk?", options:[
     {t:"A slip of the thumb deletes a photo", ok:true, why:"Keep risky actions away from the main one."},
     {t:"Delete is too easy to see", why:"Being visible is fine; being next to Share is the risk."},
     {t:"The bottom middle is the hardest place to reach", why:"It is one of the easiest places to reach."},
     {t:"Phones don’t allow buttons at the bottom of the screen at all", why:"They do, inside the safe area."}
   ]},
   {id:"d1u12-cp06", lesson:"d1u12-l6", level:2, q:"Which set of changes fixes the most WCAG problems on a typical screen?", options:[
     {t:"Contrast, names for icon buttons, and visible focus", ok:true, why:"Three common failures, from 1.4.3, 1.1.1 and 2.4.7."},
     {t:"A new logo, a new font and a new photo", why:"These don’t fix accessibility problems."},
     {t:"An overlay widget and nothing else", why:"Overlays don’t replace accessible design."},
     {t:"Thinner text so that more words fit on the screen at once", why:"Thin text is harder to read."}
   ]},
   {id:"d1u12-cp07", lesson:"d1u12-l7", level:2, q:"An app has five slightly different greens on its buttons. What fixes this for good?", options:[
     {t:"One color token and one button component", ok:true, why:"Every button uses the same value; one change updates all."},
     {t:"Asking designers to be more careful", why:"Without shared parts, differences come back."},
     {t:"Removing all buttons", why:"People need buttons."},
     {t:"Choosing a sixth, brighter green for all the new screens", why:"That adds another variant."}
   ]},
   {id:"d1u12-cp08", lesson:"d1u12-l8", level:2, q:"Which is the best first usability test for a small club’s new booking page?", options:[
     {t:"Five members try a real booking while you watch", ok:true, why:"Real people, a real task, and watching without helping."},
     {t:"Ask everyone whether they like the colors", why:"Opinions about colors don’t show usability problems."},
     {t:"Wait one year and read the complaints", why:"Testing early is cheaper and kinder."},
     {t:"Ask the designer to try it", why:"The designer already knows how it works."}
   ]},
   {id:"d1u12-cp09", lesson:"d1u12-l9", level:2, q:"A subscription can be started in one tap but canceled only by phone during office hours. What is this, and what is the honest version?", options:[
     {t:"Hard to cancel; cancel where you signed up", ok:true, why:"Leaving should be as easy as joining."},
     {t:"Confirmshaming; make the wording polite", why:"The problem is the obstacle, not the wording."},
     {t:"Fair emphasis; nothing needs changing", why:"It works against the person’s goal."},
     {t:"Visual interference; make the phone number bigger and bolder", why:"The obstacle stays."}
   ]},
   {id:"d1u12-cp10", lesson:"d1u12-l10", level:2, q:"A button has a fixed height of 40 px. With large text, its words are cut off. What should the spec say instead?", options:[
     {t:"A minimum height, so the button can grow", ok:true, why:"min-height keeps a safe size and lets long words wrap."},
     {t:"A smaller font size for all buttons", why:"That breaks large-text settings and readability."},
     {t:"Hide words that don’t fit", why:"Cut-off words fail people."},
     {t:"Nothing; large text is rare and can be ignored by most designers", why:"Many people use it, and WCAG 1.4.4 asks for it."}
   ]},
   {id:"d1u12-cp11", lesson:"d1u12-l11", level:2, q:"Your final booking screen has Reserve as a big dark button, but a large red badge is still on the photo. What should you check first?", options:[
     {t:"The squint test: does Reserve still stand out most?", ok:true, why:"The badge may still compete with the main action."},
     {t:"Whether the badge could be even bigger", why:"That makes the competition worse."},
     {t:"Whether the photo uses enough colors", why:"More color adds noise."},
     {t:"Nothing; a big button always wins over everything else on a screen", why:"Size alone doesn’t decide what people notice."}
   ]},
   {id:"d1u12-cp12", lesson:"d1u12-l3", level:2, fig:'<svg viewBox="0 0 340 120"><text x="10" y="18" font-weight="bold">A</text><rect class="d-panel" x="10" y="26" width="150" height="88" rx="8" stroke-width="1.5"/><text x="20" y="48" class="s">Name</text><rect class="d-panel" x="20" y="54" width="130" height="22" rx="3" stroke-width="1.5"/><text x="20" y="96" class="s">Size: S M L (one only)</text><text x="180" y="18" font-weight="bold">B</text><rect class="d-panel" x="180" y="26" width="150" height="88" rx="8" stroke-width="1.5"/><text x="190" y="48" class="s">Size (choose one)</text><circle class="d-ink" cx="198" cy="68" r="6" stroke-width="1.5"/><circle class="d-inkf" cx="198" cy="68" r="2.5"/><text x="210" y="72" class="s">Small</text><circle class="d-ink" cx="198" cy="86" r="6" stroke-width="1.5"/><text x="210" y="90" class="s">Medium</text><circle class="d-ink" cx="198" cy="104" r="6" stroke-width="1.5"/><text x="210" y="108" class="s">Large</text></svg>', alt:"A: a form with a Name field and, under it, plain text Size: S M L (one only) with nothing to tap. B: a label Size (choose one) above three round radio buttons, Small, Medium and Large, with Small chosen.", q:"Which form makes choosing one size easier?", options:[
     {t:"B", ok:true, why:"Radio buttons show every choice and allow only one."},
     {t:"A", why:"Plain text gives nothing to tap and no clear way to choose."},
     {t:"Both are equally easy", why:"A has no control to tap at all."},
     {t:"Neither; size should be a free text field", why:"Free text invites spelling mistakes and different answers."}
   ]},
   {id:"d1u12-cp13", lesson:"d1u12-l12", level:2, q:"A person taps a notification and lands on a screen deep inside an app. It has no title and no back arrow. What should the design add first?", options:[
     {t:"A title that says where they are, and a back arrow", ok:true, why:"They answer “Where am I?” and “How do I get back?”."},
     {t:"A bigger logo at the top", why:"A logo doesn’t say which screen this is."},
     {t:"A ☰ menu that lists every section", why:"It may show where they can go, but not where they are."},
     {t:"A sound when the screen opens", why:"People need to see where they are."}
   ]},
   {id:"d1u12-cp14", lesson:"d1u12-l13", level:2, q:"After testing with three people, you have a list of eight problems. What should you do next?", options:[
     {t:"Rate and order them, fix the worst, then test again", ok:true, why:"Fix what stopped people first, and check the fixes with new people."},
     {t:"Fix all eight at once, in any order", why:"Order matters; the worst problems come first, and fixes need checking."},
     {t:"Ignore every problem only one person met", why:"One person’s problem can affect many real users."},
     {t:"Ask the three people to vote on which to fix", why:"Their votes are opinions; severity comes from what you saw."}
   ]}
  ],
  codex:[
   {id:"screens-vs-paper", title:"How screens differ from paper", aka:["UI","UX","user interface","user experience","usability","CSS pixel","dark mode","the fold"], tags:["screens","interface design"],
    summary:"Why designing for screens differs from print: light, unknown sizes, CSS pixels, interaction and change, plus UI, UX and usability.",
    levels:{
     starter:[
      "A poster is finished when it is printed. A screen is used: people tap, type, scroll and zoom, and the design answers back. Screens also glow with light, come in many sizes, and can switch to dark mode.",
      "Three words help. The **user interface (UI)** is what people see and touch. The **user experience (UX)** is the whole experience of using a product. **Usability** is how well specific people reach their goals with it.",
      {key:"A page is read. A screen is used, and every part of it may change."}
     ],
     builder:[
      "Five differences matter most. **Light:** screens mix red, green and blue light, so colors glow and change with surroundings. **Size:** the same screen appears on phones, tablets and monitors, and people zoom. **Pixels:** designs use CSS pixels, which look about the same size on every device; a phone 390 px wide may have three real dots per CSS pixel. **Action:** parts must show they can be used. **Change:** buttons, forms and lists have states such as loading, error and empty.",
      "**Above the fold** is what people see before scrolling. Nielsen Norman Group research found that people do scroll when the top gives them a reason, but still look most at the top. Put the main information and action where people find them without hunting.",
      "**Dark mode** needs its own design: very dark grays, slightly lighter surfaces, softer bright colors, photos unchanged, and contrast checked again."
     ],
     pro:[
      "The international standard ISO 9241-11 defines usability in terms of effectiveness, efficiency and satisfaction for specified users, with specified goals, in a specified context of use. That wording matters: a screen is never usable in general, only for someone doing something somewhere.",
      "In CSS, the pixel is a reference unit, not a hardware dot. Devices map CSS pixels to device pixels with a device-pixel ratio, often 2 or 3 on phones. WCAG’s reflow rule (1.4.10) is written in CSS pixels: content should work at 320 CSS px wide.",
      "The fold moves with every device, window, zoom level and text setting, so designers check several sizes rather than designing to one fold. Platform guidelines, such as Apple’s, ask designers to meet contrast minimums in both light and dark appearances."
     ]
    },
    related:["buttons-and-states","phone-desktop-layout","responsive-layout-basics","type-on-screens","color-models-rgb-cmyk"],
    sources:[{t:"Nielsen Norman Group: The Fold Manifesto", url:"https://nngroup.com/articles/page-fold-manifesto"},{t:"Apple Human Interface Guidelines: Accessibility", url:"https://developer.apple.com/design/human-interface-guidelines/accessibility"}],
    checked:"2026-12"},
   {id:"buttons-and-states", title:"Buttons, states and target sizes", aka:["affordance","signifier","primary button","button states","focus ring","touch target","Fitts’s law"], tags:["screens","interface design","accessibility"],
    summary:"How people recognize buttons, button hierarchy, labels that say what happens, the six common states, and safe sizes for fingers.",
    levels:{
     starter:[
      "People must guess what can be tapped from how it looks. A filled shape around a verb, such as **Reserve table**, says “tap me”. Give each screen **one primary button** for the main action, and make other buttons quieter.",
      "A button changes: pressed, loading, disabled, and with a focus ring for keyboard users. And fingers are big, so buttons need room: about 44 to 48 px.",
      {key:"One clear main button, a label that says what happens, and room for a finger."}
     ],
     builder:[
      "Don Norman brought the word **affordance** (from the psychologist James J. Gibson) into design, and later added **signifier**: the visible sign of what you can do. On screens, signifiers are shapes, verb labels, familiar positions and consistency.",
      "**Hierarchy:** primary (filled), secondary (outlined or tinted), text buttons, and destructive actions that usually ask for confirmation. **Labels:** verbs plus objects, such as “Delete 3 photos” rather than “OK”.",
      "**States:** default, hover (mouse only), pressed, focus, loading and disabled. WCAG 2.4.7 (AA) requires a visible focus indicator. A disabled button should come with a note saying why.",
      "**Size:** WCAG 2.2 Success Criterion 2.5.8 (AA) asks for targets of at least 24 × 24 CSS px or enough spacing; 2.5.5 (AAA) asks for 44 × 44. Apple’s default control size on iPhone is 44 × 44 pt; Android’s accessibility help recommends 48 × 48 dp with about 8 dp between targets."
     ],
     pro:[
      "Fitts’s law (Paul Fitts, 1954) says the time to reach a target depends on its distance and size. It supports large primary buttons near the thumb and keeping destructive actions away from common ones.",
      "The tap area can be larger than the visible shape: a 24-px icon inside a 48-px target. The WCAG 2.5.8 spacing exception works by drawing a 24-px circle on each small target; the circles must not overlap other targets.",
      "Loading states prevent double submission, a real risk in payments. Avoid removing focus outlines in CSS; design a focus style that fits the brand and has enough contrast instead. Inactive (disabled) components are exempt from WCAG contrast rules, which is one reason disabled buttons are hard to read and should be used sparingly."
     ]
    },
    related:["screens-vs-paper","forms-and-navigation","accessibility-in-practice","design-systems-components","contrast-and-emphasis"],
    sources:[{t:"W3C: Understanding SC 2.5.8 Target Size (Minimum)", url:"https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html"},{t:"Android Accessibility Help: Touch target size", url:"https://support.google.com/accessibility/android/answer/7101858"}],
    checked:"2026-12"},
   {id:"forms-and-navigation", title:"Forms and navigation", aka:["form design","labels","placeholders","error messages","tab bar","hamburger menu","breadcrumbs"], tags:["screens","interface design","forms"],
    summary:"Visible labels, hints, the right controls, helpful errors, and navigation that shows where people are, where they can go and how to get back.",
    levels:{
     starter:[
      "A form is a conversation: ask only what you need, one question under another. Put a **label** above every field, and don’t use gray placeholder text instead; it disappears when people type.",
      "Navigation answers three questions: **Where am I? Where can I go? How do I get back?** On phones, a tab bar at the bottom shows the main sections.",
      {key:"Labels stay visible; errors say how to fix; navigation shows where you are."}
     ],
     builder:[
      "**Controls:** text fields for free text; radio buttons for one choice from a few; checkboxes for any number; a list with search for long lists; a switch for settings that work at once.",
      "**Errors:** next to the field, in words, saying how to fix it (WCAG 3.3.1 and 3.3.3), never by color alone (1.4.1). Keep what people typed. Validate when people leave a field, not while they type. WCAG 2.2 added 3.3.7 Redundant Entry: don’t make people type the same information twice in one process.",
      "**Navigation:** a tab bar with three to five sections, each with an icon and a label, the current one shown in more than color. A menu button (☰) hides sections; Nielsen Norman Group studies found hidden navigation is used less. A title on every screen, a back control, and breadcrumbs on deep websites."
     ],
     pro:[
      "Placeholders fail several groups: people with memory difficulties lose the instruction, low-contrast gray fails many readers, and screen readers handle placeholders inconsistently. A hint between the label and the field, connected in code, works better.",
      "Single-column forms reduce missed fields and keep reading order simple. Ask for optional information later, or only when it is needed (progressive disclosure), as with a phone number that appears only when text reminders are switched on.",
      "Navigation labels should match screen titles exactly, so that people recognize where a tap took them. Keep the same sections, in the same order, across screens: WCAG 3.2.3 Consistent Navigation (AA) asks for this on websites."
     ]
    },
    related:["buttons-and-states","usability-heuristics-guide","html-forms","accessibility-in-practice"],
    sources:[{t:"W3C WAI: Forms tutorial", url:"https://www.w3.org/WAI/tutorials/forms/"},{t:"W3C: What’s new in WCAG 2.2", url:"https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/"}],
    checked:"2026-12"},
   {id:"usability-heuristics-guide", title:"Nielsen’s ten usability heuristics", aka:["usability heuristics","heuristic evaluation","heuristic review","severity rating","Hick’s law"], tags:["screens","usability","evaluation"],
    summary:"Ten rules of thumb for interface design (Nielsen, 1994), how to run a heuristic review, severity ratings, and the limits of rules such as Hick’s law.",
    levels:{
     starter:[
      "A heuristic is a rule of thumb. Jakob Nielsen’s ten usability heuristics help you find problems in a screen without users: keep people informed, use their words, give a way out, stay consistent, prevent errors, show options, offer shortcuts, cut clutter, write helpful errors, and make help easy to find.",
      {key:"Name the problem, the heuristic it breaks, and how serious it is."}
     ],
     builder:[
      "Nielsen and Rolf Molich described heuristic evaluation in 1990; Nielsen refined the list to ten in 1994 after analyzing 249 usability problems. The Nielsen Norman Group updated the explanations in 2020; the ten have not changed since 1994:",
      {ol:["Visibility of system status","Match between the system and the real world","User control and freedom","Consistency and standards","Error prevention","Recognition rather than recall","Flexibility and efficiency of use","Aesthetic and minimalist design","Help users recognize, diagnose, and recover from errors","Help and documentation"]},
      "**A review:** choose real tasks, go through each twice, note each problem with its heuristic, rate severity (Nielsen’s 0–4 scale: not a problem, cosmetic, minor, major, catastrophe), and fix the worst first."
     ],
     pro:[
      "Several independent reviewers find more problems than one; Nielsen advised combining the lists of a few reviewers. Severity combines how often a problem occurs, how much it hurts, and whether people can work around it.",
      "Heuristic reviews predict problems; they don’t observe them. They can miss problems real users have and flag issues that bother nobody, so they are best used before usability testing.",
      "Hick’s law (Hick, 1952; Hyman, 1953) found that choice reaction time grows roughly with the logarithm of the number of equally likely options. It came from simple reaction experiments, so it is a weak guide for menus that people read or know well. A safer design lesson: make the next step obvious and group the rest."
     ]
    },
    related:["buttons-and-states","small-budget-testing","forms-and-navigation","design-critique-method"],
    sources:[{t:"Nielsen Norman Group: 10 Usability Heuristics for User Interface Design", url:"https://nngroup.com/articles/ten-usability-heuristics/"}],
    checked:"2026-12"},
   {id:"phone-desktop-layout", title:"Layout for phone and desktop", aka:["thumb zone","one-handed use","safe area","side navigation","hover","on-screen keyboard"], tags:["screens","layout"],
    summary:"How thumbs, pointers, keyboards and system bars shape screen layouts, and which navigation patterns suit phones and desktops.",
    levels:{
     starter:[
      "On a phone, many people use one thumb. The lower middle of the screen is easy to reach; the top corners are hard. Put the main action low, and risky actions away from it.",
      "On a desktop, a mouse is exact and there is more space, so navigation can go in a side panel and show every section.",
      {key:"Main actions where thumbs reach; nothing important only in a hover or a gesture."}
     ],
     builder:[
      "Steven Hoober’s observations of people using phones in public found many grips, frequent changes of grip and a lot of one-thumb use. Maps of a “thumb zone” are rough guides: hands, phones and handedness differ.",
      "**Touch vs pointer:** phones have no hover, so information in a hover is lost there. Gestures are invisible: offer a visible button too. WCAG 2.2 Success Criterion 2.5.7 (AA) asks that dragging actions can also be done with a single pointer action.",
      "**Navigation:** phones use a top app bar (title and back) and a bottom tab bar; desktops use a top row of links or side navigation. Use the same names on both.",
      "**Safe area:** keep controls clear of the status bar, camera cutouts, rounded corners and the home indicator. When the on-screen keyboard opens, the active field and its button must stay visible."
     ],
     pro:[
      "Responsive layout (Unit 7) handles width; this lesson adds input. CSS media features such as `hover` and `pointer` let developers adapt to coarse or fine pointers, but many devices have both a touch screen and a trackpad, so designs should work with either.",
      "Platform guidance changes, so check the current Apple Human Interface Guidelines and Android documentation for safe-area and navigation patterns. Apple also advises spacing between controls (roughly 12 pt around bezeled elements, 24 pt for borderless ones) so that taps don’t hit the wrong one.",
      "Desktop layouts should limit text width, size buttons for content rather than the window, and keep full keyboard access."
     ]
    },
    related:["responsive-layout-basics","buttons-and-states","forms-and-navigation","measure-line-length"],
    sources:[{t:"Apple Human Interface Guidelines: Accessibility", url:"https://developer.apple.com/design/human-interface-guidelines/accessibility"},{t:"W3C: What’s new in WCAG 2.2", url:"https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/"}],
    checked:"2026-12"},
   {id:"accessibility-in-practice", title:"Accessibility in practice: WCAG on screens", aka:["WCAG 2.2","POUR","conformance levels","assistive technology","accessibility annotations","reading order"], tags:["screens","accessibility"],
    summary:"WCAG’s four principles and levels, ten checks for every screen, how people use assistive technology, and accessibility notes for handoff.",
    levels:{
     starter:[
      "Accessibility means everyone can use a screen, including people who are blind, have low vision, can’t use a mouse or have a temporary injury. WCAG, from the W3C, is the main standard. Most rules aim for level **AA**.",
      "Check contrast, give every control a name, keep the keyboard focus visible, make targets big enough, and never use color as the only signal.",
      {key:"Accessible design is good design checked carefully."}
     ],
     builder:[
      "WCAG 2.2 became a W3C Recommendation on October 5, 2023. Its success criteria are grouped under four principles, **POUR**: perceivable, operable, understandable, robust. Each has a level: A, AA or AAA.",
      "**Ten screen checks:** text contrast 4.5 : 1 (1.4.3); controls and icons 3 : 1 (1.4.11); not color alone (1.4.1); resize and reflow (1.4.4, 1.4.10); text alternatives (1.1.1); keyboard (2.1.1); focus visible (2.4.7); target size (2.5.8); labels (3.3.2); label in name (2.5.3).",
      "**Assistive technology:** screen readers (VoiceOver, TalkBack, NVDA, Narrator), zoom and large text, keyboards and switches, and voice control. Each needs names, a sensible reading order and controls that work without a mouse."
     ],
     pro:[
      "Accessibility annotations record what a picture can’t: reading order, accessible names, heading levels, alt text or “decorative”, and behavior at 200% text and on error. They reduce guesswork in development and make reviews faster.",
      "Automatic checkers find only part of the problems; judgments such as useful alt text or clear error messages need people. One-line “overlay” widgets have been widely criticized by accessibility experts and disabled users, and don’t replace accessible design.",
      "Microsoft’s inclusive design guidance describes needs as permanent, temporary or situational, which helps teams see that accessible choices help many more people than they first expect. Testing with disabled people finds problems no checklist will."
     ]
    },
    related:["wcag-color-contrast","accessible-typography","accessible-graphics","buttons-and-states","design-ethics-accessibility"],
    sources:[{t:"W3C: What’s new in WCAG 2.2", url:"https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/"},{t:"W3C: WCAG 2 Overview", url:"https://www.w3.org/WAI/standards-guidelines/wcag/"}],
    read:[{book:"mdn", where:"Core learning modules → Accessibility → “What is accessibility?”"}],
    checked:"2026-12"},
   {id:"design-systems-components", title:"Design systems, tokens and components", aka:["design tokens","components","variants","instances","patterns","interface inventory","Penpot"], tags:["screens","design systems"],
    summary:"How teams keep many screens consistent with tokens, components, variants, patterns and written guidance, and how tools such as Penpot support them.",
    levels:{
     starter:[
      "A design system is a shared set of rules and ready-made parts. **Tokens** are named values, such as color-primary. **Components** are reusable parts, such as buttons. **Patterns** combine components for common tasks. **Guidance** says when and how to use each.",
      {key:"Build a part once, use it everywhere, change it in one place."}
     ],
     builder:[
      "**Tokens** are named by purpose (color-primary), not by look (teal-dark), so they survive a rebrand. A small spacing scale, such as 8, 16, 24 and 32, keeps layouts calm. Check token pairs for contrast once. In code they often become CSS custom properties. In October 2025 the W3C Design Tokens Community Group published the first stable version of a shared format for exchanging tokens between tools.",
      "**Components** have **variants** (primary, secondary, text; sizes; states). In design tools, the main component is drawn once and each placed copy is an **instance** that follows it but keeps its own words.",
      "Public examples: Google’s Material Design (2014), IBM’s Carbon, the GOV.UK Design System and the U.S. Web Design System. Apple’s Human Interface Guidelines are mostly platform guidance."
     ],
     pro:[
      "An **interface inventory**, a collection of every version of a part, often starts a system and shows near-duplicates. Systems grow from real needs; components nobody uses should be removed.",
      "Guidance for each component covers purpose, when not to use it, variants, states, content rules, do and don’t examples, and accessibility notes. Matching coded components keep design and product in step.",
      "**Penpot** is a free, open-source (MPL-2.0) design tool that runs in a browser and can be self-hosted. It supports components and variants, design tokens, flex and grid layouts, and an Inspect tab with CSS, SVG and HTML. The hosted version has a free plan for small teams; check penpot.app for current plans."
     ]
    },
    related:["buttons-and-states","design-to-code-handoff","repetition-rhythm-unity","digital-design-history"],
    sources:[{t:"W3C Design Tokens Community Group: first stable version", url:"https://www.w3.org/community/design-tokens/2025/10/28/design-tokens-specification-reaches-first-stable-version/"},{t:"Penpot: source code and README", url:"https://github.com/penpot/penpot"}],
    checked:"2026-12"},
   {id:"small-budget-testing", title:"Usability testing on a small budget", aka:["usability test","five users","think-aloud","task scenarios","paper prototype"], tags:["screens","usability","research"],
    summary:"How to plan and run small usability tests, what Nielsen’s five-user argument says and doesn’t say, and how to turn notes into fixes.",
    levels:{
     starter:[
      "In a usability test, a person tries real tasks with your design while you watch. You learn where they hesitate and where they give up. Watching beats asking “Do you like it?”",
      "A few people are enough to find many big problems. Test, fix, then test again.",
      {key:"Small tests, repeated, beat one big test at the end."}
     ],
     builder:[
      "**Plan:** a goal; people like your users; two to four task scenarios that state a goal without naming buttons; a prototype (paper, pictures on a phone, or a clickable prototype); consent, with no recording without a clear yes and no unneeded personal data.",
      "**Run:** reassure people that the design is being tested, not them; ask them to think aloud; don’t help; ask neutral questions such as “What are you looking for?”; write what you see.",
      "**After:** list problems with how many people met each, rate severity, fix the worst, test again with new people."
     ],
     pro:[
      "Jakob Nielsen’s 2000 article argued from a model in which one user finds about 31% of problems: five users find about 85%, and later users mostly repeat earlier findings. He advised three rounds of five rather than one round of fifteen.",
      "The model assumes comparable users using the design in similar ways. For distinct groups, he suggested three or four people per group; for studies that measure numbers, about 20. Later researchers, such as Laura Faulkner (2003), found large variation in what different groups of five discover, so five is a good small start, not a guarantee.",
      "Include people who use assistive technology where possible; their problems are often invisible to everyone else."
     ]
    },
    related:["usability-heuristics-guide","design-process-loop","accessibility-in-practice"],
    sources:[{t:"Nielsen Norman Group: Why You Only Need to Test with 5 Users", url:"https://nngroup.com/articles/why-you-only-need-to-test-with-5-users/"}],
    checked:"2026-12"},
   {id:"deceptive-design", title:"Deceptive patterns and honest design", aka:["dark patterns","deceptive patterns","confirmshaming","preselection","hard to cancel","visual interference"], tags:["screens","ethics"],
    summary:"Designs that trick or pressure people, the common types, how visual design is used in them, and honest alternatives.",
    levels:{
     starter:[
      "A dark pattern, also called a deceptive pattern, is a design that tricks or pressures people into choices they wouldn’t otherwise make: a box ticked for you, a guilt-trip “No thanks”, a cancel button that is almost impossible to find.",
      {key:"If people saw exactly what was happening, would they still choose this?"}
     ],
     builder:[
      "Harry Brignull coined the term “dark patterns” in 2010. Common types include **confirmshaming**, **preselection**, **sneaking** extra items into a basket, **hard to cancel**, **false urgency**, **disguised ads**, **trick wording** and **visual interference**, where styling hides the option the business doesn’t want people to choose.",
      "Emphasis is fair when it serves the person’s own goal, such as Reserve on a booking screen. Equal choices, such as Accept and Reject on a cookie notice, deserve equal weight. Information needed to decide, such as the price or the end date, must be visible.",
      "Honest alternatives: neutral “No thanks”; unticked boxes with the benefit explained; extras added only if chosen; canceling where you signed up; real deadlines; one plain question."
     ],
     pro:[
      "Regulators increasingly act on deceptive design. The US Federal Trade Commission’s 2022 staff report *Bringing Dark Patterns to Light* described the practices and its enforcement; the EU’s Digital Services Act (Article 25) forbids online platforms from designing interfaces that deceive or manipulate users. Laws differ by country.",
      "Designers can argue for honest design with trust, legal risk and better measures: cancellations, complaints and repeat customers as well as sign-ups. Bringing an honest alternative that still meets the business goal often changes the decision."
     ]
    },
    related:["attention-design","pressure-tactics","persuasion-ethics","design-ethics-accessibility"],
    sources:[{t:"Mozilla: What are deceptive design patterns?", url:"https://blog.mozilla.org/en/internet-culture/deceptive-design-patterns/"},{t:"US FTC: Bringing Dark Patterns to Light (2022)", url:"https://www.ftc.gov/system/files/ftc_gov/pdf/P214800%20Dark%20Patterns%20Report%209.14.2022%20-%20FINAL.pdf"}],
    checked:"2026-12"},
   {id:"design-to-code-handoff", title:"From design to code: the handoff", aka:["design handoff","spec","8-point grid","edge cases","empty states","Inspect"], tags:["screens","development"],
    summary:"What developers need besides a picture: sizes on a spacing scale, tokens, states, behavior at other sizes, real content, accessibility notes and assets.",
    levels:{
     starter:[
      "A picture of a screen shows one moment. Developers also need sizes and spacing, colors and type as tokens, every state, what happens on other screens and with large text, and what happens with long names, errors and empty lists.",
      {key:"Spec what the picture can’t show."}
     ],
     builder:[
      "To a browser, every part is a box: content, padding, border and corner radius, and margin or gap outside. Many teams use an **8-point grid**, so sizes and spaces are multiples of 8 px.",
      "Buttons should have a **minimum height**, not a fixed one, so they grow when words wrap. A real `<button>` element works with keyboards and screen readers. `:focus-visible` styles the keyboard focus ring.",
      "Design **edge cases**: long words and translations, 200% text, empty states that say what to do next, errors, loading and very large amounts."
     ],
     pro:[
      "Tools such as Penpot’s Inspect tab and browser developer tools show sizes, colors and generated code. Generated code is a starting point; developers still decide structure, responsiveness and accessibility.",
      "Good handoffs are conversations: share sketches early, write a short spec per screen (tokens, sizes, states, edge cases, accessibility notes), and review the build together on real devices with large text and a keyboard.",
      "When a token changes, its pairs may need to change too: a new primary color can break contrast with the text on it."
     ]
    },
    related:["design-systems-components","box-model","flexbox","css-colors","responsive-design"],
    sources:[{t:"Penpot: source code and README", url:"https://github.com/penpot/penpot"}],
    read:[{book:"mdn", where:"Core learning modules → Accessibility → “HTML: A good basis for accessibility”"}],
    checked:"2026-12"},
   {id:"app-screen-practice", title:"Practice: redesigning an app screen", aka:["screen redesign","before and after"], tags:["screens","practice"],
    summary:"A step-by-step way to redesign a cluttered app screen: main task, keep/change/remove, hierarchy, tokens, honesty and access, then review and test.",
    levels:{
     starter:[
      "Start with one sentence: what do people come to this screen to do? Then go through every part: keep it, change it, or remove it. Make the main action the clear focal point.",
      {key:"Every part helps the main task, gets out of its way, or goes."}
     ],
     builder:[
      "A working order: write the main task; list keep, change and remove; set the hierarchy (first, second, third); choose tokens; redesign on a grid; check contrast, targets and the safe area; review with the ten heuristics; test with one or two people.",
      "Don’t delete real choices that some people need, such as delivery on a booking screen. Give them the right weight instead: a quiet text button. Show real offers as plain information, never as pressure."
     ],
     pro:[
      "Compare before and after with the same task and rubric, ideally with a wipe or side-by-side view. Note what you see first in each version, and why.",
      "A redesign is never finished: the first test usually finds one or two new problems. Fix, test again, and keep the before and after for a portfolio case study."
     ]
    },
    related:["buttons-and-states","usability-heuristics-guide","accessibility-in-practice","deceptive-design"],
    sources:[{t:"Nielsen Norman Group: 10 Usability Heuristics for User Interface Design", url:"https://nngroup.com/articles/ten-usability-heuristics/"}],
    checked:"2026-12"}
  ],
  terms:[
   {id:"user-interface", term:"User interface (UI)", def:"The part of a product that people see and touch: screens, buttons, menus, text and sounds.", codex:"screens-vs-paper"},
   {id:"user-experience", term:"User experience (UX)", def:"The whole experience of using a product, from finding it to getting help when something goes wrong.", codex:"screens-vs-paper"},
   {id:"usability", term:"Usability", def:"How well specific people can reach their goals with a product: can they do it, with how much effort, and how does it feel?", codex:"screens-vs-paper"},
   {id:"css-pixel", term:"CSS pixel", def:"The unit screen designs are measured in. It looks about the same size on every device, so a phone may use two or three real dots for each CSS pixel.", codex:"screens-vs-paper"},
   {id:"above-the-fold", term:"Above the fold", def:"The part of a screen people see before they scroll. Its position changes with every device and text size.", codex:"screens-vs-paper"},
   {id:"dark-mode", term:"Dark mode", def:"A setting that shows light text on a dark background. A good dark version uses dark grays, keeps photos as they are, and is checked for contrast again.", codex:"screens-vs-paper"},
   {id:"affordance", term:"Affordance", def:"What an object lets you do, such as a handle that lets you pull. Don Norman brought the word into design.", codex:"buttons-and-states"},
   {id:"signifier", term:"Signifier", def:"A visible sign that tells people what they can do, such as a filled shape around a verb that says “tap me”.", codex:"buttons-and-states"},
   {id:"primary-button", term:"Primary button", def:"The strongest button on a screen, usually filled with color, for the main action. Most screens have only one.", codex:"buttons-and-states"},
   {id:"secondary-button", term:"Secondary button", def:"A quieter button, often outlined or lightly tinted, for useful actions that are not the main one.", codex:"buttons-and-states"},
   {id:"interface-state", term:"State (of a control)", def:"One of the ways a button or other control can look and behave, such as default, pressed, focused, loading or disabled.", codex:"buttons-and-states"},
   {id:"hover-state", term:"Hover", def:"A small change when a mouse pointer rests over something. Touch screens have no hover, so nothing important should depend on it.", codex:"buttons-and-states"},
   {id:"focus-indicator", term:"Focus indicator (focus ring)", def:"A visible outline that shows which control the keyboard will use. WCAG 2.4.7 (level AA) requires it.", codex:"buttons-and-states"},
   {id:"disabled-state", term:"Disabled state", def:"A faded look that shows a control can’t be used yet. It is best with a short note saying why.", codex:"buttons-and-states"},
   {id:"fitts-law", term:"Fitts’s law", def:"Paul Fitts’s finding (1954) that the time to reach a target depends on its distance and size: big, close targets are quicker to hit.", codex:"buttons-and-states"},
   {id:"hint-text", term:"Hint (form)", def:"A short line between a field’s label and the field that helps people answer, such as “As it appears on your card”.", codex:"forms-and-navigation"},
   {id:"placeholder-text", term:"Placeholder", def:"Gray text inside an empty field that disappears when people type. It should never replace a label.", codex:"forms-and-navigation"},
   {id:"radio-button", term:"Radio buttons", def:"Round form controls for choosing exactly one answer from a few visible choices.", codex:"forms-and-navigation"},
   {id:"toggle-switch", term:"Switch (toggle)", def:"An on-off control for a setting that takes effect at once, with no Save button.", codex:"forms-and-navigation"},
   {id:"form-error-message", term:"Error message (in a form)", def:"Words next to a field that say what is wrong and how to fix it, such as “Add an @, like name@example.com”.", codex:"forms-and-navigation"},
   {id:"inline-validation", term:"Inline validation", def:"Checking a form field when people leave it, so they can fix a mistake at once instead of after sending the whole form.", codex:"forms-and-navigation"},
   {id:"tab-bar", term:"Tab bar", def:"A bar at the bottom of a phone screen with three to five main sections, each with an icon and a label.", codex:"forms-and-navigation"},
   {id:"hamburger-menu", term:"Menu button (☰)", def:"A button, often three lines, that opens hidden navigation. It saves space, but hidden sections are used less.", codex:"forms-and-navigation"},
   {id:"breadcrumb-trail", term:"Breadcrumbs", def:"A line such as “Home › Courses › Pottery” that shows where a page is in a website and lets people jump back.", codex:"forms-and-navigation"},
   {id:"usability-heuristics", term:"Usability heuristics", def:"Rules of thumb for interface design. Jakob Nielsen’s list of ten (1994) is the best known.", codex:"usability-heuristics-guide"},
   {id:"heuristic-evaluation", term:"Heuristic evaluation", def:"Checking a design against a list of heuristics to find usability problems, without users.", codex:"usability-heuristics-guide"},
   {id:"system-status", term:"Visibility of system status", def:"Nielsen’s first heuristic: keep people informed about what is happening, with timely feedback.", codex:"usability-heuristics-guide"},
   {id:"recognition-over-recall", term:"Recognition rather than recall", def:"Nielsen’s sixth heuristic: show options so people can recognize them, instead of making them remember.", codex:"usability-heuristics-guide"},
   {id:"severity-rating", term:"Severity rating", def:"A score for how serious a usability problem is. Nielsen’s scale runs from 0 (not a problem) to 4 (a catastrophe).", codex:"usability-heuristics-guide"},
   {id:"hicks-law", term:"Hick’s law", def:"The finding that the time to choose grows as the number of equally likely options grows, but more and more slowly. It is often over-applied to menus.", codex:"usability-heuristics-guide"},
   {id:"thumb-zone", term:"Thumb zone", def:"The part of a phone screen that a thumb reaches easily in one-handed use, usually the lower middle. Hands and grips vary.", codex:"phone-desktop-layout"},
   {id:"top-app-bar", term:"Top app bar", def:"A bar at the top of a phone screen with the screen’s title and, often, a back arrow.", codex:"phone-desktop-layout"},
   {id:"side-navigation", term:"Side navigation", def:"A panel of links down one side of a wide screen that shows every main section and the current one.", codex:"phone-desktop-layout"},
   {id:"safe-area", term:"Safe area", def:"The part of a phone screen not covered by the status bar, camera cutouts, rounded corners or the home indicator.", codex:"phone-desktop-layout"},
   {id:"on-screen-keyboard", term:"On-screen keyboard", def:"The keyboard a phone shows while people type. It can cover close to half the screen.", codex:"phone-desktop-layout"},
   {id:"pour-principles", term:"POUR", def:"WCAG’s four principles: content must be perceivable, operable, understandable and robust.", codex:"accessibility-in-practice"},
   {id:"conformance-level", term:"Conformance level (WCAG)", def:"How strict a WCAG rule is: A (the basics), AA (the usual target) or AAA (the strictest).", codex:"accessibility-in-practice"},
   {id:"assistive-technology", term:"Assistive technology", def:"Software or devices that help disabled people use computers and phones, such as screen readers, magnifiers, switches and voice control.", codex:"accessibility-in-practice"},
   {id:"keyboard-access", term:"Keyboard access", def:"Being able to reach and use every control with a keyboard alone, usually with Tab and Enter. WCAG 2.1.1 (level A).", codex:"accessibility-in-practice"},
   {id:"screen-reading-order", term:"Reading order (screens)", def:"The order in which a screen reader reads the parts of a screen. It should match the visual order.", codex:"accessibility-in-practice"},
   {id:"accessibility-annotation", term:"Accessibility notes (annotations)", def:"Notes beside a design that give reading order, names, headings, alt text and behavior, so it is built accessibly.", codex:"accessibility-in-practice"},
   {id:"design-token", term:"Design token", def:"A named value that a whole team uses, such as color-primary = #1F5F5B or space-16 = 16 px.", codex:"design-systems-components"},
   {id:"ui-component", term:"Component (interface)", def:"A reusable part of an interface, such as a button, a text field or a tab bar, built once and used everywhere.", codex:"design-systems-components"},
   {id:"component-variant", term:"Variant", def:"A version of a component for a different job, such as a primary, secondary or text button.", codex:"design-systems-components"},
   {id:"component-instance", term:"Instance", def:"A copy of a main component placed on a screen. It follows changes to the main component but keeps its own words.", codex:"design-systems-components"},
   {id:"ui-pattern", term:"Pattern (interface)", def:"A proven way to solve a common task with components, such as asking for a date or confirming a deletion.", codex:"design-systems-components"},
   {id:"interface-inventory", term:"Interface inventory", def:"A collection of every version of a part in a product, such as every kind of button. It shows near-duplicates.", codex:"design-systems-components"},
   {id:"usability-test", term:"Usability test", def:"A session in which a person tries real tasks with a design while someone watches and takes notes.", codex:"small-budget-testing"},
   {id:"task-scenario", term:"Task scenario", def:"A short real situation with a goal, given to a test participant, that doesn’t name the buttons to press.", codex:"small-budget-testing"},
   {id:"paper-prototype", term:"Paper prototype", def:"Screens drawn on paper and changed by hand during a test, so ideas can be tested before anything is built.", codex:"small-budget-testing"},
   {id:"think-aloud-test", term:"Think-aloud (testing)", def:"A test method in which people say what they look at, expect and try while they use a design.", codex:"small-budget-testing"},
   {id:"confirmshaming", term:"Confirmshaming", def:"A deceptive pattern that makes people feel bad for saying no, such as “No thanks, I don’t like saving money.”", codex:"deceptive-design"},
   {id:"preselection", term:"Preselection", def:"A deceptive pattern in which a choice is already made for people, such as a ticked box for offers or insurance.", codex:"deceptive-design"},
   {id:"basket-sneaking", term:"Sneaking", def:"A deceptive pattern in which extra items or costs are added without people choosing them.", codex:"deceptive-design"},
   {id:"hard-to-cancel", term:"Hard to cancel", def:"A deceptive pattern in which joining is easy but leaving is slow and difficult, such as canceling only by phone.", codex:"deceptive-design"},
   {id:"disguised-ad", term:"Disguised ad", def:"An advertisement made to look like part of the page, such as a fake Download button.", codex:"deceptive-design"},
   {id:"trick-wording", term:"Trick wording", def:"Confusing words, such as double negatives, that lead people to choose something they didn’t mean.", codex:"deceptive-design"},
   {id:"visual-interference", term:"Visual interference", def:"A deceptive pattern in which styling hides an option, such as a big bright Accept and a tiny pale Reject.", codex:"deceptive-design"},
   {id:"design-handoff", term:"Handoff (design)", def:"Giving a design to the people who build it, with sizes, tokens, states, edge cases and accessibility notes.", codex:"design-to-code-handoff"},
   {id:"eight-point-grid", term:"8-point grid", def:"A habit of using multiples of 8 px for sizes and spacing, so designers and developers share a few simple numbers.", codex:"design-to-code-handoff"},
   {id:"content-edge-case", term:"Edge case (content)", def:"An unusual but real situation at the edge of normal use, such as a very long name, a translation or 200% text.", codex:"design-to-code-handoff"},
   {id:"empty-state", term:"Empty state", def:"What a screen shows when there is nothing in it yet. A good one says why and offers the next step.", codex:"design-to-code-handoff"},
   {id:"design-spec", term:"Spec (design specification)", def:"A short written description of a screen for developers: tokens, sizes, states, edge cases and accessibility notes.", codex:"design-to-code-handoff"}
  ],
  bank:[
   /* ---- Lesson 1 ---- */
   {id:"d1u12-q01", lesson:"d1u12-l1", level:1, q:"What is the user interface (UI) of an app?", options:[
     {t:"What people see and touch", ok:true, why:"Screens, buttons, menus, text and sounds."},
     {t:"The whole experience of using it, from download to support", why:"That is the user experience (UX)."},
     {t:"The code on the company’s servers", why:"That is the back end."},
     {t:"The app’s price", why:"Price is part of the experience, not the interface."}
   ]},
   {id:"d1u12-q02", lesson:"d1u12-l1", level:2, q:"Chidi’s booking app looks beautiful, but bookings often fail without a message. Which is weak?", options:[
     {t:"The user experience", ok:true, why:"A good-looking interface can still give a bad experience."},
     {t:"Only the colors", why:"The colors are fine; the experience fails."},
     {t:"The CSS pixels", why:"Pixel units don’t cause failed bookings."},
     {t:"Nothing, because the interface itself looks beautiful and modern", why:"Looks don’t make it usable."}
   ]},
   {id:"d1u12-q03", lesson:"d1u12-l1", level:1, q:"Why are screen designs measured in CSS pixels rather than real dots?", options:[
     {t:"They stay about the same size on every device", ok:true, why:"A phone may use two or three real dots for each CSS pixel."},
     {t:"Real dots are too big to count", why:"Real dots are tiny; there are many per CSS pixel on most phones."},
     {t:"CSS pixels are cheaper to print", why:"Screens aren’t printed."},
     {t:"Only computers use CSS pixels", why:"Phones use them too."}
   ]},
   {id:"d1u12-q04", lesson:"d1u12-l1", level:2, q:"A designer says: “Nobody scrolls, so everything must fit on the first screen.” What does the research say?", options:[
     {t:"People scroll when the top gives a reason", ok:true, why:"But they still look most at the top, so put the key things there."},
     {t:"The designer is right: nobody ever scrolls", why:"Eye-tracking research shows that people do scroll."},
     {t:"People only look at the bottom of screens", why:"They look most at the top."},
     {t:"Scrolling is not possible on phones", why:"It is the main way people move through phone screens."}
   ]},
   {id:"d1u12-q05", lesson:"d1u12-l1", level:3, q:"In dark mode, a bright blue link that passed contrast on white is hard to read on dark gray. What should the designer do?", options:[
     {t:"Choose a lighter, softer blue and check its contrast", ok:true, why:"Colors need their own values in dark mode."},
     {t:"Keep it; it passed on white", why:"Passing on white says nothing about dark gray."},
     {t:"Make the background pure white again", why:"That removes dark mode instead of fixing it."},
     {t:"Underline it twice and make it blink so people notice", why:"Blinking is distracting and doesn’t fix contrast."}
   ]},
   {id:"d1u12-q06", lesson:"d1u12-l1", level:1, q:"Which three qualities does ISO 9241-11 use to describe usability?", options:[
     {t:"Effectiveness, efficiency, satisfaction", ok:true, why:"For specified users, goals and context."},
     {t:"Speed, color, size", why:"Not the standard’s qualities."},
     {t:"Style, brand, trend", why:"These are about looks, not use."},
     {t:"Price, profit and the total number of downloads in the store", why:"Business numbers, not usability."}
   ]},
   /* ---- Lesson 2 ---- */
   {id:"d1u12-q07", lesson:"d1u12-l2", level:1, q:"Which label is best for the last button of a checkout?", options:[
     {t:"Pay $32.00", ok:true, why:"It says what happens and how much."},
     {t:"Continue", why:"It doesn’t warn that money will move."},
     {t:"OK", why:"It doesn’t say what happens."},
     {t:"Click here to go on to the next step", why:"Long and still unclear."}
   ]},
   {id:"d1u12-q08", lesson:"d1u12-l2", level:2, q:"A sign-up screen has three filled buttons of the same size: Sign up, Log in and Learn more. What is the problem?", options:[
     {t:"No primary action; they compete", ok:true, why:"One should lead; the others should be quieter."},
     {t:"There should be more buttons", why:"More equal buttons make it worse."},
     {t:"Buttons should never be filled", why:"Filled is right for a primary button."},
     {t:"The labels are verbs, which makes them too strong and too pushy", why:"Verbs are good labels."}
   ]},
   {id:"d1u12-q09", lesson:"d1u12-l2", level:2, q:"Elif presses Tab on a website and can’t see where she is. Which state is missing?", options:[
     {t:"Focus", ok:true, why:"A visible focus indicator is required by WCAG 2.4.7."},
     {t:"Hover", why:"Hover is for mouse pointers, not the keyboard."},
     {t:"Loading", why:"Loading shows something is happening after a tap."},
     {t:"Disabled", why:"Disabled shows a control can’t be used."}
   ]},
   {id:"d1u12-q10", lesson:"d1u12-l2", level:1, q:"What does Android’s accessibility help recommend as a minimum touch target?", options:[
     {t:"48 × 48 dp", ok:true, why:"With about 8 dp between targets."},
     {t:"24 × 24 dp", why:"24 × 24 CSS px is WCAG’s level AA minimum, not Android’s advice."},
     {t:"10 × 10 dp", why:"Far too small for a finger."},
     {t:"There is no recommendation", why:"There is: 48 × 48 dp."}
   ]},
   {id:"d1u12-q11", lesson:"d1u12-l2", level:3, q:"A Pay button stays gray until every field is filled, with no message. People keep tapping it. What is the best change?", options:[
     {t:"Keep it active and, on tap, say what is missing", ok:true, why:"People learn what to do instead of guessing why nothing happens."},
     {t:"Make the gray even paler", why:"That makes it harder to see and still unexplained."},
     {t:"Remove the button until the form is complete", why:"Then people can’t find how to finish."},
     {t:"Add a sound when it is tapped", why:"A sound doesn’t explain what is missing."}
   ]},
   {id:"d1u12-q12", lesson:"d1u12-l2", level:2, q:"Two small icon buttons, Delete and Edit, touch edge to edge, each 20 × 20 px. What helps most?", options:[
     {t:"Bigger tap areas with space between them", ok:true, why:"Size and spacing both prevent wrong taps."},
     {t:"Different colors for the two icons", why:"Color doesn’t make them easier to hit."},
     {t:"Smaller icons, so that more of them fit in the same row", why:"Smaller targets cause more wrong taps."},
     {t:"Removing their names", why:"Names help everyone."}
   ]},
   /* ---- Lesson 3 ---- */
   {id:"d1u12-q13", lesson:"d1u12-l3", level:1, q:"Where should a field’s label go?", options:[
     {t:"Above the field, visible while typing", ok:true, why:"It stays visible; WCAG 3.3.2 asks for labels."},
     {t:"Inside the field as gray text", why:"That is a placeholder; it disappears."},
     {t:"Only in a help page", why:"People shouldn’t need a help page to fill in a field."},
     {t:"Nowhere; good fields don’t need labels", why:"Every field needs a label."}
   ]},
   {id:"d1u12-q14", lesson:"d1u12-l3", level:2, q:"A form asks “How did you hear about us?” with five choices, and only one answer allowed. Which control fits best?", options:[
     {t:"Five radio buttons", ok:true, why:"All five choices are visible, and only one can be chosen."},
     {t:"Five checkboxes", why:"Checkboxes allow several answers."},
     {t:"A free text field", why:"Harder to answer and to count."},
     {t:"A switch", why:"A switch is on or off, for one setting."}
   ]},
   {id:"d1u12-q15", lesson:"d1u12-l3", level:2, q:"After an error, a form clears every field. What does this break?", options:[
     {t:"Keep what people typed", ok:true, why:"People must retype everything and may give up."},
     {t:"Use inline validation", why:"Inline validation is about timing, not clearing."},
     {t:"Ask less", why:"The number of questions isn’t the issue here."},
     {t:"Use radio buttons for one choice", why:"Not related to clearing fields."}
   ]},
   {id:"d1u12-q67", lesson:"d1u12-l3", level:2, q:"A form’s fields are shown only by a very pale gray background, #F4F4F4 on white, with no edge. What is the problem?", options:[
     {t:"People can hardly see where to type", ok:true, why:"At about 1.1 : 1 the field almost disappears; an edge of at least 3 : 1 fixes it."},
     {t:"Nothing; pale fields always look clean", why:"Looking clean doesn’t help people find the field."},
     {t:"The labels should go inside the fields", why:"Labels belong above the fields."},
     {t:"The background should be red", why:"Red usually signals an error."}
   ]},
   {id:"d1u12-q68", lesson:"d1u12-l3", level:1, q:"What is a hint in a form?", options:[
     {t:"A short line between the label and the field", ok:true, why:"For example, “As it appears on your card”."},
     {t:"Gray text inside the field that vanishes when you type", why:"That is a placeholder."},
     {t:"A message that appears after a mistake", why:"That is an error message."},
     {t:"A button that fills in the form for you", why:"That is not a hint."}
   ]},
   {id:"d1u12-q69", lesson:"d1u12-l3", level:2, q:"When should a form check an email address and show an error?", options:[
     {t:"When the person leaves the field", ok:true, why:"Inline validation at that moment lets people fix it at once."},
     {t:"After every letter they type", why:"Shouting “Invalid!” while people are still typing is annoying."},
     {t:"Only at the top of the page after they press the last button", why:"The message is far from the field and comes late."},
     {t:"Never; people will notice their own mistakes", why:"People need help to find and fix mistakes."}
   ]},
   /* ---- Lesson 12 (navigation, shown 4th) ---- */
   {id:"d1u12-q16", lesson:"d1u12-l12", level:3, q:"An app hides its five main sections behind a ☰ button. Usage of four sections drops after a redesign. What does research suggest?", options:[
     {t:"Hidden navigation is used less; show main sections", ok:true, why:"A tab bar keeps them visible."},
     {t:"People don’t like any navigation", why:"They use visible navigation more."},
     {t:"The ☰ button should be smaller and paler", why:"That hides it even more."},
     {t:"Move the button to the far top corner of the screen", why:"That is also the hardest place to reach."}
   ]},
   {id:"d1u12-q17", lesson:"d1u12-l12", level:1, q:"What are breadcrumbs on a website?", options:[
     {t:"A path like “Home › Courses › Pottery”", ok:true, why:"They show where you are and let you jump back."},
     {t:"A row of tabs at the bottom of a phone screen", why:"That is a tab bar."},
     {t:"Cookies that track visitors", why:"Breadcrumbs are navigation, not tracking."},
     {t:"Tiny error messages", why:"They show location, not errors."}
   ]},
   {id:"d1u12-q18", lesson:"d1u12-l12", level:2, q:"In a tab bar, the current tab is shown only by turning its icon red. What should be added?", options:[
     {t:"A second signal, like bold text or a bar", ok:true, why:"Color alone fails some people (WCAG 1.4.1)."},
     {t:"A brighter red", why:"Still only color."},
     {t:"A sound", why:"People need to see where they are."},
     {t:"Nothing; red is always clear to everyone who looks at the screen", why:"Some people can’t tell red from other colors."}
   ]},
   {id:"d1u12-q70", lesson:"d1u12-l12", level:1, q:"What should a screen’s title match?", options:[
     {t:"The words on the tab or button that led there", ok:true, why:"The same word tells people they arrived where they meant to go."},
     {t:"The app’s name, on every screen", why:"Then every screen has the same title, and nobody knows where they are."},
     {t:"A longer, more exciting version of the tab’s name", why:"Different words make people wonder if they are in the right place."},
     {t:"Nothing; titles are only for desktop websites", why:"Phone screens need titles too."}
   ]},
   {id:"d1u12-q71", lesson:"d1u12-l12", level:2, q:"A shop app has 40 product categories. Where should they go on a phone?", options:[
     {t:"In a list or a search inside a Shop tab", ok:true, why:"A tab bar holds a few main sections; long lists go inside one of them."},
     {t:"In a tab bar with 40 tabs", why:"A tab bar fits three to five tabs."},
     {t:"Only on the first screen, in tiny text", why:"People would have to go back to the start, and tiny text is hard to read."},
     {t:"Behind a swipe that people have to discover", why:"Gestures are hidden; people may never find it."}
   ]},
   {id:"d1u12-q72", lesson:"d1u12-l12", level:2, q:"In a quick card sort, three people put “Contact the staff” with the address, not under Account. What does this suggest?", options:[
     {t:"Put it where people expect it, or link it from both places", ok:true, why:"A card sort shows where people look; follow them."},
     {t:"The three people sorted it wrongly", why:"There is no wrong answer in a card sort; it shows people’s expectations."},
     {t:"Remove “Contact the staff” from the app", why:"People need it; the question is where."},
     {t:"Rename the address “Contact”", why:"That would confuse two different things."}
   ]},
   /* ---- Lesson 4 ---- */
   {id:"d1u12-q19", lesson:"d1u12-l4", level:1, q:"What is a heuristic?", options:[
     {t:"A rule of thumb", ok:true, why:"Not a law, but a reliable guide."},
     {t:"A law that all websites must follow", why:"Heuristics are guides, not laws."},
     {t:"A kind of font", why:"Not related to type."},
     {t:"A test with a thousand users", why:"A heuristic review needs no users."}
   ]},
   {id:"d1u12-q20", lesson:"d1u12-l4", level:2, q:"A shopping app calls the basket “Order staging area”. Which heuristic does this break?", options:[
     {t:"Match between the system and the real world", ok:true, why:"People say basket or cart."},
     {t:"Error prevention", why:"No error is being prevented or caused here."},
     {t:"Flexibility and efficiency of use", why:"It is about words, not shortcuts."},
     {t:"Help and documentation", why:"The problem is the label itself."}
   ]},
   {id:"d1u12-q21", lesson:"d1u12-l4", level:2, q:"Esi deleted a message by accident and there is no Undo. Which heuristic does the app break?", options:[
     {t:"User control and freedom", ok:true, why:"People need a clearly marked way out of mistakes."},
     {t:"Aesthetic and minimalist design", why:"The problem is the missing way out."},
     {t:"Recognition rather than recall", why:"Not about remembering."},
     {t:"Consistency and standards", why:"Undo is the issue, not consistency."}
   ]},
   {id:"d1u12-q22", lesson:"d1u12-l4", level:1, q:"On Nielsen’s severity scale, what does 1 mean?", options:[
     {t:"Cosmetic", ok:true, why:"Fix only if there is time."},
     {t:"A catastrophe", why:"A catastrophe is 4, the most serious level."},
     {t:"Not a problem", why:"Not a problem is 0, the lowest level."},
     {t:"Major", why:"Major is 3, one step below a catastrophe."}
   ]},
   {id:"d1u12-q23", lesson:"d1u12-l4", level:3, q:"Three reviewers each find 12 problems, but their lists overlap only partly. What does this show?", options:[
     {t:"Several reviewers find more than one", ok:true, why:"That is why combined lists are used."},
     {t:"Two of the reviewers are wrong", why:"Different people notice different problems."},
     {t:"Heuristic reviews never work", why:"Overlap is normal; combining helps."},
     {t:"The design has exactly 12 problems in total and no more than that", why:"Together they found more than 12."}
   ]},
   {id:"d1u12-q24", lesson:"d1u12-l4", level:2, q:"A blog post says: “Hick’s law proves menus must have at most five items.” What is the problem?", options:[
     {t:"The law sets no such limit", ok:true, why:"It came from simple reaction tasks; grouping and familiarity matter in menus."},
     {t:"Hick’s law says menus need at least 20 items", why:"It says nothing like that either."},
     {t:"Hick’s law is about button size", why:"That is closer to Fitts’s law."},
     {t:"Nothing; the blog post is right about every menu in every app", why:"It overstates the law."}
   ]},
   /* ---- Lesson 5 ---- */
   {id:"d1u12-q25", lesson:"d1u12-l5", level:1, q:"On a large phone held in one hand, which area is easiest to reach?", options:[
     {t:"The lower middle", ok:true, why:"A thumb moves in an arc from the bottom."},
     {t:"The top corner on the far side", why:"The hardest place to reach."},
     {t:"The status bar", why:"It belongs to the phone, and it is at the top."},
     {t:"All areas are equally easy", why:"Reach depends on the thumb’s arc."}
   ]},
   {id:"d1u12-q26", lesson:"d1u12-l5", level:2, q:"A map app lets people delete a saved place only by swiping left. What does WCAG 2.2 suggest?", options:[
     {t:"Also offer a visible Delete button", ok:true, why:"Swipes and other gestures need a single-tap way too (2.5.1)."},
     {t:"Make the swipe faster", why:"Speed doesn’t make a hidden gesture visible."},
     {t:"Remove the ability to delete", why:"People need to delete."},
     {t:"Add a long tutorial video that explains how swiping works", why:"A visible button is simpler and works for more people."}
   ]},
   {id:"d1u12-q27", lesson:"d1u12-l5", level:1, q:"Which navigation pattern suits a wide desktop screen?", options:[
     {t:"Side navigation", ok:true, why:"Room for every section and the current one."},
     {t:"A tab bar at the very bottom of the monitor", why:"That suits phones."},
     {t:"Only a back arrow", why:"Desktop users need to see the sections."},
     {t:"No navigation", why:"People need to know where they can go."}
   ]},
   {id:"d1u12-q28", lesson:"d1u12-l5", level:2, q:"A button is right on the bottom edge of an iPhone screen, under the home indicator. What is the problem?", options:[
     {t:"It is outside the safe area", ok:true, why:"The home indicator covers that strip; keep controls above it."},
     {t:"It is too easy to reach", why:"The problem is the system bar, not reach."},
     {t:"Buttons can’t be dark", why:"Color is not the issue."},
     {t:"Nothing; the home indicator always moves out of the way for buttons", why:"It doesn’t; it overlaps the app."}
   ]},
   {id:"d1u12-q29", lesson:"d1u12-l5", level:3, q:"On a laptop with a touch screen, a website uses very small links because “it’s a desktop”. Who has trouble?", options:[
     {t:"Anyone using touch on that laptop", ok:true, why:"Many devices have both touch and a trackpad."},
     {t:"Nobody, because laptops only ever use a mouse", why:"Many laptops have touch screens."},
     {t:"Only phone users", why:"The problem is on the laptop too."},
     {t:"Only people using dark mode", why:"Dark mode doesn’t affect target size."}
   ]},
   {id:"d1u12-q30", lesson:"d1u12-l5", level:2, q:"A desktop version stretches a phone’s full-width button across 1,300 px. What is better?", options:[
     {t:"A button sized for its content", ok:true, why:"Full-width buttons suit phones, not wide screens."},
     {t:"An even wider button", why:"It is already too wide."},
     {t:"Hide the button on desktops", why:"People still need to act."},
     {t:"Make the button text tiny so it looks more balanced on the wide screen", why:"Tiny text hurts reading."}
   ]},
   /* ---- Lesson 6 ---- */
   {id:"d1u12-q31", lesson:"d1u12-l6", level:1, q:"What do the letters POUR stand for in WCAG?", options:[
     {t:"Perceivable, operable, understandable, robust", ok:true, why:"The four principles of WCAG."},
     {t:"Public, open, usable, readable", why:"Not WCAG’s principles."},
     {t:"Polite, orderly, useful, reliable", why:"Not WCAG’s principles."},
     {t:"Pixels, outlines, units, ratios", why:"Not WCAG’s principles."}
   ]},
   {id:"d1u12-q32", lesson:"d1u12-l6", level:2, q:"A website’s menu button has a visible label “Menu”, but its name in the code is “nav-toggle-3”. Who has trouble?", options:[
     {t:"Screen-reader and voice-control users", ok:true, why:"They hear or must say the name, which doesn’t match “Menu” (2.5.3)."},
     {t:"Only mouse users", why:"Mouse users see the visible label."},
     {t:"Nobody", why:"Names are how assistive technology finds controls."},
     {t:"Only people who use dark mode", why:"Dark mode doesn’t change a control’s name."}
   ]},
   {id:"d1u12-q33", lesson:"d1u12-l6", level:1, q:"Which is a screen reader?", options:[
     {t:"TalkBack", ok:true, why:"The screen reader on Android. VoiceOver, NVDA and Narrator are others."},
     {t:"A magnifying glass app", why:"That is a magnifier."},
     {t:"A spell checker", why:"Not assistive technology for reading the screen."},
     {t:"A password manager", why:"It stores passwords; it doesn’t read the screen aloud."}
   ]},
   {id:"d1u12-q34", lesson:"d1u12-l6", level:2, q:"A screen reader reads “Reserve table” before the restaurant’s name and the date. What needs fixing?", options:[
     {t:"The reading order", ok:true, why:"It should follow the visual order: details, then the button."},
     {t:"The button’s color", why:"Color doesn’t change the order."},
     {t:"The font size", why:"Size doesn’t change the order."},
     {t:"The photo’s alt text, which should be much longer and more detailed", why:"The order is the problem."}
   ]},
   {id:"d1u12-q35", lesson:"d1u12-l6", level:3, q:"Ricardo has a broken wrist for six weeks. Which design choice helps him, and also helps a parent holding a baby?", options:[
     {t:"Main actions that work with one hand", ok:true, why:"A temporary and a situational need are met by the same design."},
     {t:"Thinner, lighter text that looks more elegant on the screen", why:"Thin text helps nobody here."},
     {t:"Gestures that need two fingers", why:"Both people have only one free hand."},
     {t:"A longer sign-up form", why:"That adds work for everyone."}
   ]},
   {id:"d1u12-q36", lesson:"d1u12-l6", level:2, q:"Which item belongs in accessibility notes for a screen?", options:[
     {t:"The name of each icon-only button", ok:true, why:"Developers need it so assistive technology can announce it."},
     {t:"The logo files in every size", why:"Useful in a handoff, but not an accessibility note."},
     {t:"The price of the app", why:"Not about access."},
     {t:"A list of all the competitors’ apps and their store ratings", why:"Not about access."}
   ]},
   /* ---- Lesson 7 ---- */
   {id:"d1u12-q37", lesson:"d1u12-l7", level:1, q:"What is a design token?", options:[
     {t:"A named value, such as color-primary", ok:true, why:"The team uses the name instead of typing the value."},
     {t:"A small icon used as a button", why:"That is part of a component, not a named value."},
     {t:"A password for the design tool", why:"Not a design token."},
     {t:"A finished screen", why:"Tokens are the smallest layer."}
   ]},
   {id:"d1u12-q38", lesson:"d1u12-l7", level:2, q:"Haruto’s team changes its brand color. Its tokens are named “teal-dark” and “teal-light”. What problem appears?", options:[
     {t:"The names no longer fit the colors", ok:true, why:"Names by purpose, such as color-primary, avoid this."},
     {t:"Tokens can’t be changed", why:"They can; that is their point."},
     {t:"Every screen breaks", why:"The values can change; the names become misleading."},
     {t:"Only the logo needs to change", why:"The token names are the problem: they now describe the wrong color."}
   ]},
   {id:"d1u12-q39", lesson:"d1u12-l7", level:1, q:"Which of these is a component?", options:[
     {t:"A text field with its label", ok:true, why:"A reusable part of an interface."},
     {t:"#1F5F5B", why:"That is a value, used by a token."},
     {t:"“How to confirm a deletion”", why:"That is a pattern."},
     {t:"The whole booking flow", why:"That is several screens."}
   ]},
   {id:"d1u12-q40", lesson:"d1u12-l7", level:2, q:"A design system has 40 components but no written guidance. What is most likely to happen?", options:[
     {t:"People use parts in the wrong places", ok:true, why:"Guidance says when and how to use each part."},
     {t:"Every screen will be perfect", why:"Parts without rules get misused."},
     {t:"The tokens disappear", why:"Tokens stay; usage drifts."},
     {t:"The components stop working completely on all phones", why:"They still work; they are just misused."}
   ]},
   {id:"d1u12-q41", lesson:"d1u12-l7", level:3, q:"An inventory finds eleven button styles in one app. What is a sensible first step?", options:[
     {t:"Agree on a few variants and replace the rest", ok:true, why:"Build a small family from tokens, then swap old buttons."},
     {t:"Add a twelfth style that combines them", why:"That adds to the problem."},
     {t:"Keep all eleven, since each was made for a reason", why:"Near-duplicates confuse people."},
     {t:"Remove every button", why:"People need buttons."}
   ]},
   {id:"d1u12-q42", lesson:"d1u12-l7", level:1, q:"Which is true of Penpot?", options:[
     {t:"It is open-source and runs in a browser", ok:true, why:"It can also be self-hosted; it works best on a computer."},
     {t:"It is a drawing app made only for iPad", why:"It runs in a web browser and works best on a computer."},
     {t:"It only works offline on one brand of computer", why:"It runs in a web browser."},
     {t:"It can’t make components", why:"Components and variants are core features."}
   ]},
   /* ---- Lesson 8 ---- */
   {id:"d1u12-q43", lesson:"d1u12-l13", level:1, q:"In a think-aloud test, what do participants do?", options:[
     {t:"Say what they look at and try while working", ok:true, why:"It shows their thinking as it happens."},
     {t:"Read the design’s code aloud", why:"They use the design; they don’t read code."},
     {t:"Stay completely silent", why:"Talking is the point of this method."},
     {t:"Vote on their favorite colors", why:"That is an opinion survey."}
   ]},
   {id:"d1u12-q44", lesson:"d1u12-l8", level:2, q:"Ioana wants to test a sign-up page for both students and teachers. Following Nielsen, how many people?", options:[
     {t:"About three or four from each group", ok:true, why:"Distinct groups each need their own small sample."},
     {t:"Five in total, mixed", why:"The five-user model assumes similar users."},
     {t:"One from each group", why:"One person can mislead."},
     {t:"At least 500 from each group before starting any testing", why:"Far more than a small qualitative test needs."}
   ]},
   {id:"d1u12-q45", lesson:"d1u12-l13", level:2, q:"Which question during a test is neutral?", options:[
     {t:"“What do you expect to happen?”", ok:true, why:"It asks without hinting."},
     {t:"“Did you see the green button?”", why:"It points to the answer."},
     {t:"“This is easy, isn’t it?”", why:"It pushes for a yes."},
     {t:"“Why didn’t you tap Reserve?”", why:"It names the button and can feel like blame."}
   ]},
   {id:"d1u12-q46", lesson:"d1u12-l8", level:1, q:"What is a paper prototype?", options:[
     {t:"Screens drawn on paper for testing", ok:true, why:"They are changed by hand during a test."},
     {t:"A printed user manual", why:"A manual explains; a prototype is used."},
     {t:"The final app printed out for a poster", why:"Prototypes come before the final product."},
     {t:"A paper survey people fill in after using an app", why:"A survey asks for opinions; a prototype is something people try to use."}
   ]},
   {id:"d1u12-q47", lesson:"d1u12-l13", level:3, q:"After round one, you fix the top three problems. Why test again with new people?", options:[
     {t:"To check the fixes worked and find hidden problems", ok:true, why:"Fixes can fail or create new problems."},
     {t:"To prove the first participants were wrong", why:"The goal is learning, not proving."},
     {t:"Because the same people would find it boring and leave early", why:"The reason is new eyes and checking fixes."},
     {t:"It isn’t needed after fixes", why:"Nielsen recommended several rounds."}
   ]},
   {id:"d1u12-q48", lesson:"d1u12-l8", level:2, q:"Before a test, what is the right way to handle notes and recordings?", options:[
     {t:"Ask first, and record only with a clear yes", ok:true, why:"Consent and privacy come first; collect only what you need."},
     {t:"Record secretly so people act naturally", why:"Recording without consent is wrong."},
     {t:"Ask for their home address", why:"Don’t collect personal details you don’t need."},
     {t:"Never take notes", why:"Notes are how you learn; just ask first."}
   ]},
   {id:"d1u12-q73", lesson:"d1u12-l8", level:1, q:"In Nielsen’s model, about what share of the problems does a single person find?", options:[
     {t:"About 31%", ok:true, why:"Each extra person adds fewer new problems."},
     {t:"About 85%", why:"That is his figure for five people."},
     {t:"All of them", why:"One person sees only part of the problems."},
     {t:"None worth fixing", why:"One person already shows some real problems."}
   ]},
   {id:"d1u12-q74", lesson:"d1u12-l8", level:2, q:"Why should a task scenario avoid the words that are on the buttons?", options:[
     {t:"So that it doesn’t give the answer away", ok:true, why:"If the task says “Reserve”, people only look for that word."},
     {t:"Because button words are kept secret from testers", why:"Nothing is secret; the task just shouldn’t point to the answer."},
     {t:"Because people read only short tasks", why:"Length is not the reason."},
     {t:"To make the test last longer", why:"The goal is honest behavior, not a longer test."}
   ]},
   {id:"d1u12-q75", lesson:"d1u12-l8", level:3, q:"Faulkner (2003) found that single groups of five found from 55% to almost 100% of the problems. What is the best lesson for a small team?", options:[
     {t:"Test in several small rounds, with different people", ok:true, why:"One group of five can be unlucky; more rounds find more."},
     {t:"Never test with as few as five people", why:"Five is a good start; it just isn’t a guarantee."},
     {t:"Test once with exactly five people and stop", why:"One group may miss almost half of the problems."},
     {t:"Five people always find 85% of the problems", why:"85% was the average; single groups varied a lot."}
   ]},
   {id:"d1u12-q76", lesson:"d1u12-l13", level:1, q:"During a test session, what should your notes describe?", options:[
     {t:"What the person did and said", ok:true, why:"Behavior is what you can fix the design from."},
     {t:"Whether the person seemed clever", why:"You are testing the design, not the person."},
     {t:"Your own opinion of the design", why:"Write that later, apart from what you saw."},
     {t:"Nothing; you will remember it later", why:"Details fade fast; write as you watch."}
   ]},
   {id:"d1u12-q77", lesson:"d1u12-l13", level:2, q:"After a round of tests, which problem goes to the top of the fix list?", options:[
     {t:"One that stopped several people finishing the task", ok:true, why:"Serious and common problems come first."},
     {t:"The one that is quickest to fix", why:"Quick fixes can wait if they don’t stop anyone."},
     {t:"A color that one person disliked", why:"An opinion with low severity."},
     {t:"The last problem you noticed", why:"Order by severity and how many people met it."}
   ]},
   {id:"d1u12-q78", lesson:"d1u12-l13", level:2, q:"In the middle of a task, a participant asks, “Is this the right button?” What should you say?", options:[
     {t:"“What do you think it will do?”", ok:true, why:"A neutral question keeps them thinking aloud without a hint."},
     {t:"“Yes, tap it.”", why:"That helps, and hides the problem."},
     {t:"“No, try the other one.”", why:"That also gives the answer away."},
     {t:"“I designed it, so it must be right.”", why:"That pushes them to agree instead of acting naturally."}
   ]},
   /* ---- Lesson 9 ---- */
   {id:"d1u12-q49", lesson:"d1u12-l9", level:1, q:"What is preselection?", options:[
     {t:"A choice already made for the person", ok:true, why:"Such as a ticked box for offers or insurance."},
     {t:"Choosing a typeface before designing", why:"Not this meaning."},
     {t:"A fair default for a safety setting", why:"The term names a deceptive pattern."},
     {t:"A list of items in a menu", why:"Not this meaning."}
   ]},
   {id:"d1u12-q50", lesson:"d1u12-l9", level:2, q:"A cookie notice has a big “Accept all” and a tiny gray “Manage”. Which pattern is this?", options:[
     {t:"Visual interference", ok:true, why:"Styling hides the other choice."},
     {t:"Confirmshaming", why:"There is no guilt-trip wording."},
     {t:"Disguised ad", why:"Nothing is pretending to be page content."},
     {t:"Sneaking, because extra items are added to a basket without asking", why:"No items are added."}
   ]},
   {id:"d1u12-q51", lesson:"d1u12-l9", level:2, q:"On a booking screen, Reserve is the primary button. Is that deceptive emphasis?", options:[
     {t:"No: it serves what people came to do", ok:true, why:"Fair emphasis follows the person’s goal."},
     {t:"Yes: every primary button is a trick", why:"Hierarchy is normal; it becomes deceptive when it works against people."},
     {t:"Yes, unless every button looks the same", why:"Equal buttons make the main task harder."},
     {t:"Yes, if Reserve uses the brand color", why:"The color doesn’t decide it; whose goal the emphasis serves does."}
   ]},
   {id:"d1u12-q52", lesson:"d1u12-l9", level:3, q:"A manager says: “The ticked box doubles newsletter sign-ups.” What is the strongest reply?", options:[
     {t:"Trust and law risks, plus an honest test", ok:true, why:"Measure complaints and unsubscribes too, and offer an honest design."},
     {t:"Agree; numbers are numbers", why:"Sign-ups from people who didn’t choose are not real interest."},
     {t:"Make the ticked box smaller so fewer people notice it", why:"That is even more deceptive."},
     {t:"Remove the newsletter completely", why:"An honest opt-in is better."}
   ]},
   {id:"d1u12-q53", lesson:"d1u12-l9", level:1, q:"What is confirmshaming?", options:[
     {t:"Guilt on the “no” option", ok:true, why:"Such as “No thanks, I don’t like saving money.”"},
     {t:"Confirming an email address", why:"That is normal verification."},
     {t:"Showing a check mark after booking", why:"That is good feedback."},
     {t:"Asking people to confirm before deleting their account", why:"That is reasonable error prevention."}
   ]},
   {id:"d1u12-q54", lesson:"d1u12-l9", level:2, q:"Which canceling flow is honest?", options:[
     {t:"Cancel in the app, one confirm, an end date", ok:true, why:"About as easy as joining, with the facts people need."},
     {t:"Cancel only by phone in office hours", why:"Hard to cancel."},
     {t:"Five screens of offers before the cancel button", why:"Obstruction."},
     {t:"A big “Keep my membership” and a tiny gray “continue”", why:"Visual interference."}
   ]},
   /* ---- Lesson 10 ---- */
   {id:"d1u12-q55", lesson:"d1u12-l10", level:1, q:"In CSS, what is padding?", options:[
     {t:"Space inside a box, around its content", ok:true, why:"Between the box’s edge and its words."},
     {t:"Space outside a box", why:"That is margin or gap."},
     {t:"The color of a box", why:"That is background."},
     {t:"The roundness of corners", why:"That is border-radius."}
   ]},
   {id:"d1u12-q56", lesson:"d1u12-l10", level:2, q:"A design uses gaps of 13, 15 and 17 px. What would a developer prefer?", options:[
     {t:"A small scale, such as 8, 16, 24", ok:true, why:"An 8-point grid gives a few shared numbers."},
     {t:"Even more exact numbers, like 13.5", why:"More numbers mean more guessing."},
     {t:"No numbers; “about right”", why:"Developers need exact values."},
     {t:"Random gaps, so that the layout looks more natural and lively", why:"Random gaps look accidental."}
   ]},
   {id:"d1u12-q57", lesson:"d1u12-l10", level:2, q:"Kofi’s “Saved items” screen is blank when nothing is saved. What is a good empty state?", options:[
     {t:"“Nothing saved yet. Tap ♡ to save.”", ok:true, why:"It explains and offers the next step."},
     {t:"A blank screen", why:"It looks broken."},
     {t:"“Error 404”", why:"Nothing is wrong; it is just empty."},
     {t:"A spinning wheel that never stops", why:"It suggests loading forever."}
   ]},
   {id:"d1u12-q58", lesson:"d1u12-l10", level:1, q:"Why use a real `<button>` element for a button?", options:[
     {t:"It works with keyboards and screen readers", ok:true, why:"Without extra code."},
     {t:"It looks the same in every browser without CSS", why:"Browsers style buttons differently; the reason is keyboard and screen-reader support."},
     {t:"It loads faster than text", why:"Speed is not the reason."},
     {t:"It can’t be styled", why:"It can be styled freely."}
   ]},
   {id:"d1u12-q59", lesson:"d1u12-l10", level:3, q:"The team changes color-primary to a light yellow. White button words now fail contrast. What should the system do?", options:[
     {t:"Also change color-on-primary, e.g. to dark", ok:true, why:"Token pairs must be checked together."},
     {t:"Nothing; tokens update automatically", why:"They update, but contrast isn’t checked automatically."},
     {t:"Make the words smaller", why:"Smaller text needs more contrast, not less."},
     {t:"Remove the words from every button and use colored shapes only", why:"Buttons need labels."}
   ]},
   {id:"d1u12-q60", lesson:"d1u12-l10", level:2, q:"Penpot’s Inspect tab gives CSS for a button. What is the right way to treat that code?", options:[
     {t:"As a starting point for the developer", ok:true, why:"Structure, responsiveness and accessibility still need decisions."},
     {t:"As finished code to publish unchanged", why:"Generated code is not a finished product."},
     {t:"As a secret the developer must not see", why:"It is meant for developers."},
     {t:"As proof that the design passes WCAG at every level", why:"It proves nothing about accessibility."}
   ]},
   /* ---- Lesson 11 ---- */
   {id:"d1u12-q61", lesson:"d1u12-l11", level:1, q:"What should a screen redesign start with?", options:[
     {t:"What people come to the screen to do", ok:true, why:"Every other decision depends on the main task."},
     {t:"Picking colors", why:"Colors come after the task and hierarchy."},
     {t:"Choosing a photo", why:"The photo serves the task."},
     {t:"Adding more buttons", why:"More buttons usually add clutter."}
   ]},
   {id:"d1u12-q62", lesson:"d1u12-l11", level:2, q:"In the cluttered screen, which part most likely pulled taps away from Reserve?", options:[
     {t:"The big orange delivery button", ok:true, why:"It was larger and brighter than Reserve."},
     {t:"The restaurant’s name", why:"The name helps people know where they are."},
     {t:"The date line", why:"The date is part of booking."},
     {t:"The thin top bar at the very top of the screen", why:"It doesn’t compete for taps."}
   ]},
   {id:"d1u12-q63", lesson:"d1u12-l11", level:2, q:"Which change makes the date, time and people look changeable?", options:[
     {t:"Rows with a value and an arrow", ok:true, why:"Rows with arrows are a familiar signifier for “tap to change”."},
     {t:"Making them bold", why:"Bold text still looks like plain text."},
     {t:"Making them red", why:"Color doesn’t say “tap me”."},
     {t:"Hiding them under the photo", why:"Then nobody can find them."}
   ]},
   {id:"d1u12-q64", lesson:"d1u12-l11", level:3, q:"Your final screen passes every rubric line, but your tester tapped the photo first. What should you do?", options:[
     {t:"Note it, and make the photo less dominant", ok:true, why:"Behavior is evidence; the rubric is only a guide."},
     {t:"Ignore it; the rubric passed", why:"Real behavior matters more than a checklist."},
     {t:"Tell the tester they were wrong", why:"The design is being tested, not the person."},
     {t:"Make the photo bigger so it is clearly not a button", why:"Bigger draws even more attention."}
   ]},
   {id:"d1u12-q65", lesson:"d1u12-l11", level:1, q:"Why keep the starting version of the screen?", options:[
     {t:"To compare and see what you learned", ok:true, why:"Before and after show your progress, and help a portfolio."},
     {t:"Because the lab won’t delete it", why:"The purpose is learning."},
     {t:"To use it again for real users", why:"The final version is the one to use."},
     {t:"Because the first try is always the best", why:"Not usually."}
   ]},
   {id:"d1u12-q66", lesson:"d1u12-l11", level:2, q:"The “20% OFF” badge is a real offer. What is the honest, well-designed way to show it?", options:[
     {t:"A short line of text near the details", ok:true, why:"True information at the right weight for this screen."},
     {t:"A big red circle over the photo", why:"It competes with Reserve."},
     {t:"A flashing banner", why:"Flashing distracts and can harm some people."},
     {t:"A countdown that starts again on every visit", why:"That is false urgency."}
   ]}
  ]
});

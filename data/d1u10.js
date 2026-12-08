/* Visual Design · Unit 10 · Identity and branding */
ICA.addUnit({
  id:"d1u10", track:"d1", n:10, title:"Identity and branding", icon:"🏷️",
  blurb:"How a small business gets a look that people recognize and remember. You learn the difference between a brand, a visual identity and a logo, and the six common kinds of logo. You go from a brief to many sketches, and test a logo tiny, in one color and on dark backgrounds. You choose brand colors and type, grow a logo into a system with a simple brand guide, and show it honestly in mockups. Last, you learn the basics of trademarks, originality and accidental look-alikes. You start and finish the unit by making the same logo and business card, so you can see what changed.",
  goals:[
    "Tell a brand, a visual identity and a logo apart, and find where people meet a business",
    "Name and recognize the six common kinds of logo, and choose one that fits a business",
    "Turn a brief into brand words, a mind map and many thumbnail sketches",
    "Test a logo at small sizes, in one color and reversed, and simplify it until it works",
    "Choose brand colors and typefaces with clear roles, good contrast and the right licenses",
    "Grow a logo into an identity system with versions, a graphic device and a voice",
    "Write a one-page brand guide with clear space, minimum size, colors, type and misuse examples",
    "Apply an identity to real touchpoints and present it in honest mockups",
    "Explain what a trademark is, why registration is by class and country, and what likelihood of confusion means",
    "Check a design for originality and accidental look-alikes, including with a reverse image search"
  ],
  read:[
    {book:"gdppf", where:"Chapter 2 “Design Process”, Section 2.5 “Develop Concepts”", note:"Free online textbook. This section explains thumbnails, roughs and concept mapping. Lesson 3 points to it."}
  ],
  sources:[
    {t:"OpenStax: Principles of Marketing, Section 9.5 “Branding and Brand Development”", url:"https://openstax.org/books/principles-marketing/pages/9-5-branding-and-brand-development"},
    {t:"WIPO: Trademarks", url:"https://www.wipo.int/en/web/trademarks"},
    {t:"WIPO: Making a Mark, an introduction to trademarks for small and medium-sized enterprises (free)", url:"https://tind.wipo.int/record/29006"},
    {t:"WIPO: Nice Classification, frequently asked questions", url:"https://www.wipo.int/en/web/classification-nice/faq"},
    {t:"Inkscape: free and open-source vector graphics editor", url:"https://inkscape.org/"}
  ],
  checkpoint:["d1u10-q02","d1u10-q09","d1u10-q14","d1u10-q20","d1u10-q26","d1u10-q32","d1u10-q38","d1u10-q62","d1u10-q44","d1u10-q51","d1u10-q56","d1u10-q68"],
  lessons:[
  /* ===================== LESSON 1 · What an identity is ===================== */
  {id:"d1u10-l1", title:"What an identity is", minutes:80,
   hook:{q:"A small bakery has a pretty logo. But its sign, its paper bags, its menu and its social posts all use different colors and different lettering. What is missing?", options:["One look that is the same wherever people meet the bakery","A more expensive logo","More colors on each item"], answer:0,
     reveal:"**One consistent look.** A logo is only one part. People recognize a business when the same colors, letters and pictures appear on the sign, the bag, the menu and the phone screen. Designers call that whole look a **visual identity**. This lesson shows what it includes, and where people meet it."},
   goals:[
     "Make a starting logo and business card for a small bike repair shop, to compare with at the end of the unit",
     "Tell a brand, a visual identity and a logo apart",
     "Find the touchpoints where people meet a small business",
     "Explain what an identity can do for a business, and what it can’t do"
   ],
   learn:[
    {h:"Looks that people recognize", body:[
      {lead:"A corner shop, a market stall, a yoga studio and a repair café all need the same thing: people must recognize them and remember them."},
      "In this unit you design for small businesses like these. You will make logos, choose colors and type, build them into a system, write a short guide, and show the result on cards, signs and phone screens. You will also learn the basic rules about trademarks and copying.",
      {table:[["Lesson","Question"],["1 What an identity is","What is a brand, an identity and a logo?"],["2 Logo types","What kinds of logo are there?"],["3 Brief to sketches","How do I find ideas?"],["4 Simple and small","Does my logo work at every size?"],["5 Color and type","Which colors and letters fit this business?"],["6 The system","How does a logo become a whole look?"],["7 A brand guide","How do others use it correctly?"],["8 Finishing the guide","How do I show colors, type and don’ts?"],["9 Mockups","How does it look in real life?"],["10 Trademarks","Is it original, and is it safe to use?"],["11 Practice: the card","Can I redo my first card better?"],["12 Practice: the system","Can I grow it into a system and check it?"]]},
      "You don’t need to draw well. Most good small logos are built from a few shapes and well-chosen letters."
    ]},
    {h:"Your starting logo and card", body:[
      "Before you learn anything new, make a first version. In lesson 11 you will do the same task again, and the Design Lab will show the two versions side by side. Don’t study first. Do what feels right to you today.",
      {lab:"design", tool:"poster", task:"d1u10-l1-s0", start:"card-business", textLabel:"Your brief", t:"Starting task: a logo and a business card",
       prompt:"Make a simple logo for Spoke & Chain, a small bike repair shop, and put it on the owner’s business card. Work quickly and don’t polish. Then save.",
       text:"**Starting task: a logo and a business card.**\n\nRosa Delgado has opened a small bike repair workshop called **Spoke & Chain**. She fixes everyday bikes and restores old ones. Her customers are people who ride to work, students, families and older riders. She wants a simple logo and a business card.\n\n**On the card:**\n- Rosa Delgado\n- Bicycle repair and restoration\n- Spoke & Chain, 18 Harbor Street\n- +1 555 0142 · rosa@example.com\n\n**Your task:** the lab opens Rosa’s plain card (3.5 × 2 inches). Make a small logo for Spoke & Chain with **＋ Symbol**, **＋ Shape** and **＋ Text**. A new symbol is a star: select it, then choose another picture under **Symbol** in its settings, for example **Bicycle** or **Wrench**. Put the logo on the card and arrange the text. Make sure **Grid** is on. Work quickly; you will make this card again in lesson 11.",
       rubric:["My card has a logo for Spoke & Chain","The business name is easy to read","Rosa’s name, address, phone and email are all on the card","Nothing touches the edges of the card","The logo and the text look like they belong together","I saved my card in the lab"]},
      "Keep this first version, even if you don’t like it. It shows where you started."
    ]},
    {h:"Brand, identity and logo", body:[
      "People often use these three words as if they meant the same thing. Designers keep them apart.",
      {fig:'<svg viewBox="0 0 340 220"><rect class="d-panel" x="6" y="6" width="328" height="208" rx="14" stroke-width="2"/><text x="20" y="30" font-weight="bold">Brand</text><text x="20" y="48" class="s">what people think and feel</text><rect class="d-lup" x="40" y="62" width="260" height="140" rx="12" stroke-width="2"/><text x="54" y="84" font-weight="bold">Visual identity</text><text x="54" y="102" class="s">everything people see</text><rect class="d-gold" x="100" y="118" width="140" height="70" rx="10" stroke-width="2"/><text x="170" y="150" text-anchor="middle" font-weight="bold">Logo</text><text x="170" y="170" text-anchor="middle" class="s">one mark</text></svg>', alt:"Three nested boxes. The outer box is the brand, what people think and feel. Inside it is the visual identity, everything people see. Inside that is the logo, one mark.", cap:"The logo is part of the identity, and the identity is part of the brand."},
      {list:[
        "A **[[brand|brand]]** is what people think and feel about a business: its reputation. Everything builds it: the service, the prices, the staff, the words, the look. The OpenStax marketing textbook calls a brand “an intangible asset with tangible value”: you can’t touch it, but it is worth real money.",
        "A **[[brand-identity|visual identity]]** is the part of the brand that people can see and that the business controls. It includes the logo, the colors, the typefaces, the style of pictures, and how they are used together.",
        "A **[[logo|logo]]** is one mark that stands for the business, like a signature. It is the most visible part of the identity, but only one part."
      ]},
      {ex:"Logo: a small round loaf with a star, and the word HOSHI in rounded capitals.\nVisual identity: the logo, plus cream and plum colors, one rounded typeface, photos of hands shaping dough, and paper bags with a band of plum.\nBrand: “the warm place on the corner where the bread is ready at 7 a.m. and the staff remember your name.”", label:"Example: Hoshi Bakery (an invented business run by Aiko Mori)"},
      {key:"A designer can make an identity. Only the business, over time, makes the brand."}
    ]},
    {h:"Where people meet a business", body:[
      "Every place where someone meets a business is a **[[brand-touchpoint|touchpoint]]**: the sign, the door, the bag, the receipt, the menu, the website, the profile picture on a map app, a sticker, an email.",
      {fig:'<svg viewBox="0 0 340 250"><g class="d-soft" stroke-width="1.5"><path d="M170 125 L62 40"/><path d="M170 125 L278 40"/><path d="M170 125 L36 125"/><path d="M170 125 L304 125"/><path d="M170 125 L62 210"/><path d="M170 125 L278 210"/></g><circle class="d-panel" cx="170" cy="125" r="44" stroke-width="2"/><circle class="d-rose" cx="170" cy="128" r="24" stroke-width="2.5"/><path class="d-rose" d="M160 106 L164 96 L170 104 L176 96 L180 106 Z" stroke-width="2"/><g class="d-panel" stroke-width="1.5"><rect x="12" y="24" width="100" height="32" rx="6"/><rect x="228" y="24" width="100" height="32" rx="6"/><rect x="6" y="109" width="96" height="32" rx="6"/><rect x="238" y="109" width="96" height="32" rx="6"/><rect x="12" y="194" width="100" height="32" rx="6"/><rect x="228" y="194" width="100" height="32" rx="6"/></g><text x="62" y="45" text-anchor="middle" class="s">Shop sign</text><text x="278" y="45" text-anchor="middle" class="s">Cups</text><text x="54" y="130" text-anchor="middle" class="s">Menu</text><text x="286" y="130" text-anchor="middle" class="s">Profile photo</text><text x="62" y="215" text-anchor="middle" class="s">Loyalty card</text><text x="278" y="215" text-anchor="middle" class="s">Receipt</text></svg>', alt:"A round pomegranate mark in the center, joined by lines to six boxes: shop sign, cups, menu, profile photo, loyalty card and receipt.", cap:"Anar Juice Bar (invented): one mark, six touchpoints. “Anar” means pomegranate in Persian."},
      "Shirin Rahimi runs Anar Juice Bar. Her customers see the sign from the street, hold the cup in their hand, read the menu on the wall, and find her shop on a map app, where her logo appears as a tiny circle.",
      "When the same mark, colors and letters appear at each touchpoint, people connect them without thinking. This is the principle of [[design-repetition|repetition]] from Unit 3, used across many objects instead of one page. When each touchpoint looks different, every one of them feels like a new business.",
      {tip:"Small businesses have few touchpoints, so each one matters. A sticker, a receipt or a profile picture is often seen more often than the sign."}
    ]},
    {h:"A touchpoint walk", body:[
      {h:"Your turn 1"},
      "Choose one small business that you use: a café, a shop, a pharmacy, a hairdresser, a club. Then:",
      {ol:[
        "List every place where you met it in the last month: the sign, a bag, a receipt, the website, a social profile, a map listing, a flyer.",
        "Photograph or screenshot three of these touchpoints. Photograph only the business’s things, not people.",
        "For each touchpoint, write **same** or **different**: does it look like the same business as the others? Look at the logo, the colors and the lettering.",
        "Write one sentence: which touchpoint looks least like the others?"
      ]},
      "An example from another learner is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Business: the pharmacy near my home.\nTouchpoints: the sign (green cross and the name in white capitals), the paper bag (plain white, the name stamped in blue), the receipt (no logo, name in the printer’s font), the map listing (a photo of the shop front as the profile picture), the website (blue and gray, a different typeface).\nSame: the sign and the bag show the name. Different: the colors (green on the sign, blue on the bag and the website) and the lettering.\nLeast like the others: the website. It looks like a different company.", label:"Example from a learner"},
      "This is typical. Most small businesses have one or two touchpoints that were designed, and many that just happened: a receipt from the till, a photo someone chose quickly, a website template. Those accidental touchpoints are where a clear identity helps most."
    ]},
    {h:"What an identity can and can’t do", body:[
      "An identity is a tool. Here is what it does well, and what it can’t do.",
      {table:[["Can","Can’t"],["Help people recognize the business at a glance","Fix slow service or poor products"],["Help people remember it next time","Make people like a business they had a bad time at"],["Show what kind of business it is: playful, careful, traditional, modern","Change sales on its own overnight"],["Make the business look the same on every touchpoint","Replace honest words and fair prices"]]},
      "Be honest with clients about this. A new logo is not a cure. A clear identity makes good work easier to find and to remember.",
    ]},
    {h:"Marks are old", body:[
      "People marked their work long before the word “logo” existed. Potters stamped their pots, stonemasons cut marks into the stones they shaped, and in many countries silversmiths stamped their silver. In China, a bronze printing plate from the Song dynasty, for a needle shop of the Liu family in Jinan, shows a white rabbit and asks buyers to look for the white rabbit at the door. It is often called one of the oldest known printed advertisements. In Japan, family crests called **kamon** were used on clothing and, by merchants, on the curtains that hang in a shop’s doorway.",
      "The first mark in the UK’s trade mark register, opened in 1876, was a brewery’s red triangle. It is still registered today. Lesson 10 explains what that registration means."
    ]},
    {h:"Rosa’s touchpoints", body:[
      {h:"Your turn 2"},
      "Rosa from your starting task asks: “Where will people see my logo?” Help her decide where to start.",
      {ol:[
        "On paper, list **six touchpoints** that Spoke & Chain will need in its first year.",
        "Number them from 1 (most important) to 6.",
        "Next to each one, write its shape and its rough size in a few words, for example “sign: long and thin, about 2 m wide” or “profile picture: a circle, about 1 cm on a phone”."
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"1. Shop sign above the door. Long and thin, about 2 m × 50 cm.\n2. Profile picture on map and social apps. A circle, about 1 cm on a phone.\n3. Business card. 3.5 × 2 inches.\n4. Sticker on every repaired bike. A circle, about 4 cm.\n5. Receipt or invoice. The top of an A4 page, or a narrow till roll.\n6. Social posts. Squares, 1080 × 1080 pixels.", label:"Model answer to Your turn 2"},
      "Look at the shapes and sizes. The same logo must work on a 2-meter sign and in a 1-centimeter circle, on a wide strip and in a square. That is why designers test logos at many sizes and shapes before they decide. Lesson 4 is about this.",
      "The sticker is a smart idea for a repair shop: every fixed bike becomes a small moving advertisement."
    ]},
    {h:"One look, three touchpoints", body:[
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u10-l1-s3", start:"poster-blank", textLabel:"Your brief", t:"Your turn 3: one look, three touchpoints",
       prompt:"Make three small touchpoints for Hoshi Bakery that look like one business: a shop sign, a round profile picture and a bag label.",
       text:"**One look, three touchpoints.**\n\nHoshi Bakery (an invented bakery run by Aiko Mori) needs a shop sign, a round profile picture and a label for its paper bags. Make all three on one A4 page, so you can see them together.\n\n1. Make sure **Grid** is on. Add three **＋ Shape** blocks: a wide **Box** for the sign near the top, a **Circle** for the profile picture, and a tall **Box** for the bag label.\n2. Choose **two colors** for Hoshi Bakery, for example a warm cream and a deep plum. Use only these two colors, plus white if you need it, on all three.\n3. Put the same symbol (**Bread** or **Star**) on all three with **＋ Symbol**.\n4. Add the name **Hoshi Bakery** with **＋ Text** in one typeface. Keep it on **one line** inside the sign: if it breaks onto a second line, make the Size smaller or the text box wider. In the small circle you may use only the symbol, or the symbol and the word HOSHI.\n5. Zoom out with **Zoom −** until the page is small. Can you still tell the three belong together? Save.",
       rubric:["All three touchpoints use the same symbol","All three use the same two colors","The name uses one typeface everywhere","The name or symbol is readable on each touchpoint","The profile picture is still clear when the page is small","I saved my page in the lab"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {fig:'<svg viewBox="0 0 340 230"><rect class="d-rose" x="10" y="10" width="320" height="64" rx="6" stroke-width="2"/><rect class="d-panel" x="24" y="24" width="36" height="36" rx="18" stroke-width="2"/><path class="d-ink" d="M32 46 C32 34 52 34 52 46 Z" stroke-width="2.5" stroke-linejoin="round"/><text x="74" y="48" font-weight="bold" letter-spacing="3">HOSHI BAKERY</text><circle class="d-rose" cx="70" cy="160" r="52" stroke-width="2"/><circle class="d-panel" cx="70" cy="160" r="30" stroke-width="2"/><path class="d-ink" d="M54 168 C54 146 86 146 86 168 Z" stroke-width="3" stroke-linejoin="round"/><rect class="d-panel" x="190" y="94" width="120" height="128" rx="4" stroke-width="2"/><rect class="d-rose" x="190" y="94" width="120" height="30" stroke-width="2"/><circle class="d-panel" cx="250" cy="160" r="20" stroke-width="2"/><path class="d-ink" d="M240 166 C240 150 260 150 260 166 Z" stroke-width="2.5" stroke-linejoin="round"/><text x="250" y="204" text-anchor="middle" font-weight="bold" letter-spacing="2">HOSHI</text></svg>', alt:"A model with three touchpoints in the same rose and cream look. A wide sign with a loaf symbol in a cream circle and the words HOSHI BAKERY in spaced capitals. A round profile picture: a rose circle with a cream circle and the loaf symbol inside, no words. A tall bag label with a rose band at the top, the loaf in a cream circle and the word HOSHI below.", cap:"A model: the same loaf in a cream circle, the same main color, the same spaced capitals. The figure uses the course’s diagram colors; the model below uses a deeper plum."},
      "The exact settings for this model are in the next part, so you can rebuild it in the lab.",
      "Notice the choice in the profile picture: the words were dropped, and the symbol does the work. A good identity plans for that. Lesson 4 calls these smaller versions [[responsive-logo|responsive logos]]."
    ]},
    {h:"Rebuild the model", body:[
      {ex:"Colors: plum #5B2A4A and cream #F6EBDD on the white page. Type the numbers into the X, Y, Width and Height boxes at the bottom of each block’s settings (A4 sizes are in points).\nSign: a plum Box at X 36, Y 60, Width 523, Height 120. On it, a cream Circle at X 60, Y 80, Width 80, Height 80, and the Bread symbol, Size 56, plum, at X 72, Y 92. Then “HOSHI BAKERY” in Jost, Weight 600, Size 30, Tracking 150, cream, at X 164, Y 100, Width 380. It stays on one line, in the middle of the sign’s height.\nProfile picture: a plum Circle at X 36, Y 240, Width 220, Height 220; a cream Circle at X 81, Y 285, Width 130, Height 130; the Bread symbol, Size 90, plum, at X 101, Y 305. No words: the circle is too small for them.\nBag label: a cream Box at X 330, Y 240, Width 229, Height 400, and a plum Box as a band at X 330, Y 240, Width 229, Height 60. A plum Circle at X 384, Y 350, Width 120, Height 120, with the Bread symbol, Size 80, cream, at X 404, Y 370. Then “HOSHI” in Jost 600, Size 40, Tracking 200, plum, Center, at X 330, Y 500, Width 229.\nTest: at the smallest zoom, the three still looked like one bakery.", label:"Model answer to Your turn 3"}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Thinking the logo is the whole identity","Plan the colors, type and pictures too"],["Designing only for the sign or the card","List the touchpoints first, from huge to tiny"],["Using different colors and letters at each touchpoint","Repeat the same few choices everywhere"],["Promising that a logo will fix a business","Explain what an identity can and can’t do"],["Forgetting accidental touchpoints like receipts and profile pictures","Design these too; people see them often"]]}
    ]},
    {h:"Key words", body:[
      {terms:["brand","brand-identity","logo","brand-touchpoint","design-repetition"]},
      "Read more: OpenStax [Principles of Marketing, Section 9.5 “Branding and Brand Development”](https://openstax.org/books/principles-marketing/pages/9-5-branding-and-brand-development), a free textbook section about brands from the business side."
    ]}
   ],
   try:[
    {id:"d1u10-l1-x1", after:3, type:"match", q:"Match each word to what it means.", pairs:[["Brand","What people think and feel about a business","It is built by everything the business does."],["Visual identity","Everything people see: logo, colors, type, pictures","The visible part that the business controls."],["Logo","One mark that stands for the business","Like a signature: the most visible part of the identity."],["Touchpoint","A place where someone meets the business","A sign, a bag, a receipt, a profile picture."]]},
    {id:"d1u10-l1-x2", after:2, type:"sort", q:"Hoshi Bakery: sort each thing into the visual identity or the wider brand.", buckets:["Visual identity (what people see)","Wider brand only"], items:[
      {t:"Cream and plum colors", b:0, why:"Colors are part of the look the bakery controls."},
      {t:"The rounded typeface on the menu", b:0, why:"Typefaces are part of the visual identity."},
      {t:"The loaf-and-star symbol", b:0, why:"The logo is part of the identity."},
      {t:"Staff who remember your name", b:1, why:"This builds the brand, but it is service, not something you see on a sign."},
      {t:"Online reviews", b:1, why:"Reviews shape what people think, but the bakery doesn’t design them."},
      {t:"Bread ready at 7 a.m.", b:1, why:"This is part of the experience, so it builds the brand."}
    ]},
    {id:"d1u10-l1-x3", after:3, type:"mcq", fig:'<svg viewBox="0 0 340 150"><text x="10" y="18" font-weight="bold">A</text><g class="d-lup" stroke-width="2"><rect x="28" y="6" width="90" height="40" rx="4"/><circle cx="168" cy="26" r="20"/><rect x="218" y="6" width="44" height="58" rx="3"/></g><g class="d-panel" stroke-width="1.5"><circle cx="48" cy="26" r="9"/><circle cx="168" cy="26" r="9"/><circle cx="240" cy="30" r="9"/></g><text x="10" y="98" font-weight="bold">B</text><rect class="d-gold" x="28" y="86" width="90" height="40" rx="4" stroke-width="2"/><path class="d-ink" d="M40 114 L50 96 L60 114 Z" stroke-width="2"/><circle class="d-rose" cx="168" cy="106" r="20" stroke-width="2"/><rect class="d-inkf" x="160" y="100" width="16" height="12"/><rect class="d-sage" x="218" y="86" width="44" height="58" rx="3" stroke-width="2"/><path class="d-ink" d="M228 116 H252 M240 104 V128" stroke-width="3"/></svg>', alt:"Two rows of three touchpoints: a sign, a circle and a bag label. In row A all three are the same blue-green color with the same round mark. In row B each one has a different color and a different mark: a triangle, a square and a plus sign.", q:"Which bakery will customers recognize more easily from one touchpoint to the next?", options:[
      {t:"A", ok:true, why:"The same color and the same mark repeat on every touchpoint, so people connect them."},
      {t:"B", why:"Each touchpoint has a new color and a new mark, so each one looks like a different business."}
    ]},
    {id:"d1u10-l1-x4", after:3, type:"mcq", q:"Which of these is a touchpoint for a small café?", options:[
      {t:"The paper cup customers carry out", ok:true, why:"People meet the café through the cup, and so do the people who see it."},
      {t:"The café’s rent contract", why:"Customers never see it, so it is not a touchpoint."},
      {t:"The brand of coffee machine in the kitchen", why:"Customers may never see it; it is equipment, not part of the café’s look."},
      {t:"The owner’s private phone wallpaper", why:"It is not where customers meet the café."}
    ]},
    {id:"d1u10-l1-x5", after:6, type:"mcq", q:"Tomás has a small shop. His service is slow and his prices are unclear. He asks for a new logo “to bring customers back”. What is the most honest advice?", options:[
      {t:"A logo helps people recognize him; it won’t fix the slow service", ok:true, why:"An identity helps people find and remember a business. The experience builds the brand."},
      {t:"A new logo will bring customers back within a month, because people judge by looks", why:"No logo can make up for a bad experience."},
      {t:"He should change his colors every season to look fresh", why:"Changing all the time makes a business harder to recognize."},
      {t:"He doesn’t need any logo at all, because only service counts", why:"Service matters most, but a clear identity still helps people find and remember him."}
    ]},
    {id:"d1u10-l1-x6", after:7, type:"mcq", q:"Why did potters, masons and shops mark their work long before modern logos?", options:[
      {t:"So people could tell who made it", ok:true, why:"A mark connects a product with its maker. That is still the main job of a logo."},
      {t:"Because the law in every country required it", why:"Some marks were required in some places, such as on silver, but many were simply useful."},
      {t:"To decorate the object with a pretty picture", why:"Some marks are pretty, but their job was to identify the maker."},
      {t:"To show the price of the object", why:"A maker’s mark shows who made it, not what it costs."}
    ]},
    {id:"d1u10-l1-x7", after:9, type:"mcq", fig:'<svg viewBox="0 0 340 130"><circle class="d-panel" cx="85" cy="65" r="46" stroke-width="2"/><g class="d-softf"><rect x="50" y="50" width="70" height="4"/><rect x="56" y="60" width="58" height="4"/><rect x="48" y="70" width="74" height="4"/><rect x="60" y="80" width="50" height="4"/></g><circle class="d-panel" cx="255" cy="65" r="46" stroke-width="2"/><circle class="d-ink" cx="236" cy="76" r="12" stroke-width="4"/><circle class="d-ink" cx="274" cy="76" r="12" stroke-width="4"/><path class="d-ink" d="M236 76 L252 52 L274 76 M252 52 H266" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><text x="20" y="20" font-weight="bold">A</text><text x="190" y="20" font-weight="bold">B</text></svg>', alt:"Two round profile pictures. A is filled with four lines of tiny text. B shows one bold bicycle made of two thick circles and a few thick lines.", q:"Which works better as a profile picture about 1 cm across on a phone?", options:[
      {t:"A", why:"Four lines of text in a 1 cm circle are too small to read."},
      {t:"B", ok:true, why:"One bold symbol survives at a tiny size. Small text turns into gray lines."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Touchpoints for someone you know", how:["Think of a small business, club or project that a friend or relative runs. (If you don’t know one, use your own hobby or a group you belong to.)","List its touchpoints and mark which ones look the same and which look different.","Tell them one small change that would make two touchpoints match, such as using the same color on the sign and the profile picture."]},
     {t:"Notice one identity", how:["For one day, notice how often you see the same small business: on the street, on a bag, on your phone.","Write down which part you recognized first: the colors, the symbol or the name."]},
     {t:"Reflect", how:["What surprised you about the touchpoints?","Which part of your starting card would you change first?"]}
   ], proof:"A saved starting card, your touchpoint notes and photos, Rosa’s ranked touchpoint list, and a saved page with three Hoshi Bakery touchpoints."},
   sources:[
     {t:"OpenStax: Principles of Marketing, Section 9.5 “Branding and Brand Development”", url:"https://openstax.org/books/principles-marketing/pages/9-5-branding-and-brand-development"},
     {t:"UK Intellectual Property Office blog: the red triangle that made history (UK trade mark No. 1)", url:"https://ipo.blog.gov.uk/2026/01/08/the-red-triangle-that-made-history-celebrating-150-years-of-uk-trade-mark-no-1/"},
     {t:"University of Washington: an early Chinese shop ad (the Jinan needle shop)", url:"https://depts.washington.edu/chinaciv/graph/9commain.htm"}
   ]
  },
  /* ===================== LESSON 2 · Logo types ===================== */
  {id:"d1u10-l2", title:"Logo types", minutes:80,
   hook:{q:"Some famous logos are only letters. Some are only a picture, with no name at all. Which kind is usually safer for a brand-new local business?", options:["One that shows the name","A picture with no name","Any kind works the same"], answer:0,
     reveal:"**One that shows the name.** A picture with no name works only after people have seen it many times with the name beside it. Big companies spent years and a lot of money teaching people their symbols. A new café needs people to read its name today. This lesson shows the six common kinds of logo, and when each one fits."},
   goals:[
     "Name the six common kinds of logo: wordmark, lettermark, pictorial mark, abstract mark, combination mark and emblem",
     "Recognize each kind in real life",
     "Explain the strengths and risks of each kind for a small business",
     "Make one business name in three kinds of logo"
   ],
   learn:[
    {h:"Six kinds of logo", body:[
      {lead:"Designers often sort logos into six kinds. Books and websites name and count them a little differently (some list five kinds, some seven), but these six groups are widely used."},
      {fig:'<svg viewBox="0 0 340 262"><g class="d-panel" stroke-width="1.5"><rect x="6" y="6" width="104" height="100" rx="8"/><rect x="118" y="6" width="104" height="100" rx="8"/><rect x="230" y="6" width="104" height="100" rx="8"/><rect x="6" y="134" width="104" height="100" rx="8"/><rect x="118" y="134" width="104" height="100" rx="8"/><rect x="230" y="134" width="104" height="100" rx="8"/></g><text transform="translate(58 62) scale(2.2)" text-anchor="middle" font-weight="bold">tala</text><text x="58" y="86" text-anchor="middle" class="s" letter-spacing="3">PRINT</text><text transform="translate(170 70) scale(2.6)" text-anchor="middle" font-weight="bold">AB</text><path class="d-ink" d="M146 82 H194" stroke-width="2"/><circle class="d-rose" cx="282" cy="62" r="26" stroke-width="3"/><path class="d-rose" d="M272 38 L276 28 L282 36 L288 28 L292 38 Z" stroke-width="2.5" stroke-linejoin="round"/><g class="d-lup" stroke-width="3"><circle cx="46" cy="194" r="17"/><circle cx="70" cy="194" r="17"/><circle cx="58" cy="174" r="17"/></g><path class="d-sage" d="M128 200 C128 172 150 160 162 160 C162 184 148 200 128 200 Z" stroke-width="2.5"/><path class="d-ink" d="M132 196 L156 168" stroke-width="1.5"/><text x="166" y="190" font-weight="bold">baraka</text><circle class="d-gold" cx="282" cy="184" r="44" stroke-width="2.5"/><path class="d-ink" d="M282 168 V158 M270 160 C276 150 288 150 294 160" stroke-width="2.5" stroke-linecap="round"/><rect class="d-panel" x="242" y="172" width="80" height="22" stroke-width="1.5"/><text x="282" y="188" text-anchor="middle" font-weight="bold">LA CEIBA</text><text x="282" y="212" text-anchor="middle" class="s" letter-spacing="2">BOOKS</text><text x="58" y="124" text-anchor="middle" class="s">Wordmark</text><text x="170" y="124" text-anchor="middle" class="s">Lettermark</text><text x="282" y="124" text-anchor="middle" class="s">Pictorial mark</text><text x="58" y="252" text-anchor="middle" class="s">Abstract mark</text><text x="170" y="252" text-anchor="middle" class="s">Combination mark</text><text x="282" y="252" text-anchor="middle" class="s">Emblem</text></svg>', alt:"Six invented logos. Wordmark: the word tala in bold lowercase with PRINT below. Lettermark: the letters AB with a line under them. Pictorial mark: a round pomegranate with a small crown. Abstract mark: three overlapping circles. Combination mark: a leaf next to the word baraka. Emblem: a circle with a small tree, a band with LA CEIBA across the middle, and BOOKS below.", cap:"The six kinds, drawn for invented businesses."},
      {table:[["Kind","What it is"],["[[wordmark|Wordmark]]","The full name in letters"],["[[lettermark|Lettermark]]","Initials or a short form of the name"],["[[pictorial-mark|Pictorial mark]]","A picture of a real thing"],["[[abstract-mark|Abstract mark]]","A shape that isn’t a picture of anything"],["[[combination-mark|Combination mark]]","A symbol and the name, used together"],["[[emblem-logo|Emblem]]","The name inside a shape, like a badge"]]},
      "The rest of this lesson looks at each kind: what it does well, and where it can go wrong."
    ]},
    {h:"Wordmarks and lettermarks", body:[
      "A **wordmark** (also called a logotype) is the name of the business written in a special way. Famous examples include the flowing red script of a large soft-drink company and the many-colored letters of a well-known search engine. There is no picture: the letters are the logo.",
      {list:[
        "**Strengths:** people read the name at once. It suits new businesses and short, clear names.",
        "**Risks:** a long name gets small and hard to read on a tiny screen. A wordmark set in an ordinary font can look like plain text, not like a logo."
      ]},
      "For this reason many wordmarks use **[[custom-lettering|custom lettering]]**: letters drawn or changed for this one logo. The change can be small: a joined pair of letters, a cut in one stroke, or a shape in place of the dot on an i. If you start from a font, check that its [[font-license|license]] allows use in a logo. Fonts under the [[sil-ofl|SIL Open Font License]] do; some other licenses need an extra purchase.",
      "A **lettermark** (also called a monogram) uses initials or a short form. IBM’s three letters, cut by horizontal stripes, were drawn by the American designer Paul Rand. Lettermarks help when a name is long, such as “International Sewing Collective”, which could become **ISC**.",
      {list:[
        "**Strengths:** short and compact, so it fits small spaces.",
        "**Risks:** initials mean nothing to new customers. Many businesses share the same letters, so lettermarks are easy to confuse."
      ]}
    ]},
    {h:"Pictorial and abstract marks", body:[
      "A **pictorial mark** is a simple picture of a real thing: an apple with a bite taken out of it, a crocodile, a bird. The picture may link to the name (a pomegranate for a juice bar called Anar) or to the work (a needle for a tailor).",
      "An **abstract mark** is a shape that isn’t a picture of anything: a swoosh, five linked rings, three overlapping circles. The athletic-shoe company’s swoosh was drawn in 1971 by Carolyn Davidson, then a design student. The five Olympic rings were designed by Pierre de Coubertin in 1913.",
      {list:[
        "**Strengths:** a picture or shape is small and fast to recognize, and it works across languages.",
        "**Risks:** without the name next to it, a symbol means nothing until people have learned it. Famous symbols that stand alone were used with the name for many years first. A pictorial mark can also be too obvious: many plumbers use a tap, many cafés use a cup."
      ]},
      {tip:"An abstract mark gives you something no one else has, but it needs a story or a lot of repetition. For a small local business, use it with the name."}
    ]},
    {h:"Combination marks and emblems", body:[
      "A **combination mark** puts a symbol and the name together. This is the most common kind for small businesses. The symbol and the name can also be used apart: the symbol alone on a profile picture, the name alone on a narrow receipt.",
      "An **emblem** puts the name inside a shape: a badge, a crest, a seal, a stamp. University crests, sports-club badges and many breweries use emblems. They look traditional and official.",
      {fig:'<svg viewBox="0 0 340 150"><text x="10" y="18" font-weight="bold">Combination: can come apart</text><path class="d-sage" d="M20 66 C20 40 40 30 52 30 C52 52 40 66 20 66 Z" stroke-width="2.5"/><text x="60" y="56" font-weight="bold">baraka plants</text><path class="d-soft" d="M178 48 H198" stroke-width="2" stroke-dasharray="4 3"/><path class="d-sage" d="M214 66 C214 40 234 30 246 30 C246 52 234 66 214 66 Z" stroke-width="2.5"/><text x="262" y="56" class="s">symbol alone</text><text x="10" y="98" font-weight="bold">Emblem: one piece</text><circle class="d-gold" cx="60" cy="124" r="22" stroke-width="2"/><rect class="d-panel" x="38" y="118" width="44" height="12" stroke-width="1"/><text x="110" y="122" class="s">At small sizes, the words</text><text x="110" y="140" class="s">inside turn into a smudge.</text></svg>', alt:"Top: a leaf next to the words baraka plants, and an arrow to the leaf used alone, labeled symbol alone. Bottom: a small circular emblem with a band across it, and the note: at small sizes, the words inside turn into a smudge.", cap:"A combination mark can drop its name. An emblem is one piece."},
      {list:[
        "**Strengths:** a combination mark is flexible and clear. An emblem has a strong, classic shape that looks good on signs, stamps and stickers.",
        "**Risks:** an emblem’s small words become unreadable at small sizes, and you can’t take the name out of the badge. Emblems also need more detail, which makes them harder to print and embroider small."
      ]},
      "Some lists add a seventh kind, the **[[mascot-logo|mascot]]**: a character, such as a smiling animal or a cartoon cook. A mascot is a pictorial mark with a personality. It can be friendly and fun, but it is also the hardest kind to draw well and to keep consistent."
    ]},
    {h:"Which kind fits?", body:[
      "There is no best kind. The right one depends on the name, the business and the touchpoints.",
      {table:[["If…","Consider"],["The name is short and new","A wordmark or a combination mark"],["The name is long","A lettermark, or a combination mark with a strong symbol"],["People must read it in many languages","A combination mark with a clear symbol"],["The business wants a traditional, official look","An emblem, with a simpler version for small sizes"],["The tiny profile picture matters most","A combination mark whose symbol works alone"]]},
      {ex:"Name: Anar Juice Bar (short, but “Anar” is unknown to many customers).\nTouchpoints: a sign, cups, a map app.\nChoice: a combination mark. The pomegranate symbol explains the name and works alone on the map app; the word ANAR next to it teaches people the name.", label:"Worked example: Shirin’s choice"},
      {key:"For a new local business, a combination mark is often the safest start: people can read the name, and the symbol can work alone later."}
    ]},
    {h:"A logo safari", body:[
      {h:"Your turn 1"},
      "Go for a short walk, or look around your kitchen and your phone. Find **five logos**, as different as you can.",
      {ol:[
        "Photograph them or write them down. Choose some small local businesses too, not only global companies.",
        "For each one, write which of the six kinds it is.",
        "Mark any that were hard to sort, and say why.",
        "Which kind did you find most often?"
      ]},
      "Answers will differ. Notes on the hard cases are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "Most learners find many combination marks and wordmarks, a few emblems, and very few abstract marks among small businesses. Some logos are hard to sort:",
      {list:[
        "**A symbol made from a letter**, such as a big “M” shaped like a mountain: a lettermark and a pictorial mark at once. Sort it by what people notice first.",
        "**A name inside a simple circle:** if the circle is only a background, it is a wordmark; if the name and the circle work as one badge, it is an emblem.",
        "**A logo used in two ways:** many companies use a combination mark on signs and only the symbol on apps. Both versions belong to one logo system (lesson 6)."
      ]},
      "If two kinds both seem right, that is fine. The categories are a tool for thinking, not strict boxes."
    ]},
    {h:"One name, three kinds", body:[
      {h:"Your turn 2"},
      {lab:"design", tool:"poster", task:"d1u10-l2-s2", start:"poster-blank", textLabel:"Your brief", t:"Your turn 2: one name, three kinds of logo",
       prompt:"Make three logos for Nami Swim School: a wordmark, a pictorial mark and a combination mark. Then decide which fits best.",
       text:"**One name, three kinds of logo.**\n\nKenji Hara runs **Nami Swim School**, a small swimming school for children and adults. “Nami” means wave in Japanese. He wants a logo for the pool entrance, swim caps and his social profile.\n\nMake three logos on one A4 page, one above the other. Make sure **Grid** is on.\n\n1. **Wordmark:** the name with **＋ Text**, plus one change that makes it a logo, not plain text. For example, give the i a **Water drop** for its dot. The lab can’t remove a letter’s dot, so type only “nam” and build the i yourself: a thin **Box** for its stem and a small **Water drop** symbol above it. Or try “NAMI” in capitals with wide **Tracking**.\n2. **Pictorial mark:** a picture only, made with **＋ Shape** and **＋ Symbol**, for example a wave or a **Water drop**. One wave takes two **Arc** shapes: a hump, and a second Arc turned to 180° (**Angle °** box) that hangs from the hump’s right end. Give both the same Width, Height and **Thickness**. Then set the second Arc’s **X** to the first one’s X + Width − Thickness, and its **Y** to the first one’s Y + Height.\n3. **Combination mark:** your picture next to or above the name.\n\nUse one or two colors in all three. Save. Then write one sentence: which one would you choose for Kenji, and why?",
       rubric:["I made a wordmark, a pictorial mark and a combination mark","The wordmark has at least one change that makes it more than plain text","The pictorial mark shows something linked to the name or the work","The three logos use the same one or two colors","I chose one and wrote why it fits Kenji’s touchpoints","I saved my page in the lab"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {fig:'<svg viewBox="0 0 340 230"><rect class="d-panel" x="10" y="6" width="320" height="64" rx="6" stroke-width="1.5"/><text transform="translate(150 50) scale(2.2)" text-anchor="middle" font-weight="bold">nam</text><path class="d-lup" d="M187 48 V31" stroke-width="6" stroke-linecap="round"/><path class="d-lup" d="M187 11 C182 18 181 20 181 22 A6 6 0 0 0 193 22 C193 20 192 18 187 11 Z" stroke-width="1.5"/><rect class="d-panel" x="10" y="80" width="320" height="64" rx="6" stroke-width="1.5"/><g class="d-lup" stroke-width="5" stroke-linecap="round" fill="none"><path d="M136 104 C146 94 156 94 166 104 C176 114 186 114 196 104"/><path d="M136 122 C146 112 156 112 166 122 C176 132 186 132 196 122"/></g><rect class="d-panel" x="10" y="154" width="320" height="70" rx="6" stroke-width="1.5"/><g class="d-lup" stroke-width="5" stroke-linecap="round" fill="none"><path d="M34 182 C44 172 54 172 64 182 C74 192 84 192 94 182"/><path d="M34 200 C44 190 54 190 64 200 C74 210 84 210 94 200"/></g><text transform="translate(112 196) scale(1.8)" font-weight="bold">nami</text><text x="200" y="194" class="s" letter-spacing="2">SWIM SCHOOL</text></svg>', alt:"A model with three logos stacked. Top: the wordmark nami, in bold lowercase, with a water drop as the dot on the i. Middle: two wavy lines as a pictorial mark. Bottom: the two waves next to the word nami, with SWIM SCHOOL in small spaced capitals.", cap:"A model: a wordmark with a drop for the dot, a wave mark, and the two together."},
      "The exact settings for this model are in the next part, so you can rebuild it in the lab.",
      "The drop is not inside the text box, so the lab shows no overlap warning. If you see red dashes, make the text box narrower until it ends just after the m.",
      "If you chose the wordmark, that can work too: “nami” is short and readable. The pictorial mark alone is the weakest choice for a new school, because nobody knows yet that two waves mean Kenji’s school."
    ]},
    {h:"Rebuild the model", body:[
      {ex:"Color: one deep blue, #1D4E89, on the white A4 page. Every part uses it.\nWordmark: “nam” in Jost, Weight 700, Size 96, Line height 1.00, at X 72, Y 80, Width 186 (just wide enough for the three letters). The i: a Box at X 262, Y 116, Width 16, Height 46, sitting on the same baseline as the letters, and a Water drop symbol, Size 24, at X 258, Y 87, as its dot.\nPictorial mark: two waves, four Arcs, each Width 80, Height 24, Thickness 12. Top wave: an Arc at X 72, Y 300, and an Arc at X 140, Y 324 with Angle 180°. Lower wave: the same two Arcs 48 lower (Y 348 and Y 372). Select an Arc, tap ⧉ Duplicate in place, and type the new Y.\nCombination mark: the four Arcs again at Y 560, 584, 608 and 632; “nami” in Jost 700, Size 64, Line height 1.00, at X 244, Y 556, Width 160; “SWIM SCHOOL” in Jost 500, Size 16, Tracking 200, at X 246, Y 624, Width 200.\nChoice: the combination mark. The waves alone can be the profile picture and fit on a swim cap; the name next to them teaches people the word “nami”.", label:"Model answer to Your turn 2"}
    ]},
    {h:"A lettermark and an emblem on paper", body:[
      {h:"Your turn 3"},
      "Oluwaseun Ade runs a tailoring shop called **Ade & Daughters Tailoring**. The name is long. On paper, with a thick pen:",
      {ol:[
        "Sketch **three lettermarks** from the initials, such as **A&D** or **AD**. Try one where the letters touch or share a stroke, and one inside a simple shape.",
        "Sketch **one emblem**: the full name inside a badge or a circle, with a small picture such as a needle or a spool of thread.",
        "Now draw your emblem again, very small: about 1.5 cm across. What can you still read?",
        "Photograph the page."
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Lettermark 1: “AD” in heavy capitals, the right side of the A shared with the left side of the D.\nLettermark 2: “A&D” with a small ampersand, the three letters close together.\nLettermark 3: “AD” inside a circle drawn like a loop of thread.\nEmblem: a round badge. Around the top, ADE & DAUGHTERS; around the bottom, TAILORING; in the middle, a needle crossing a spool.\nSmall test at 1.5 cm: the needle and spool were still visible; the words around the edge were not readable at all.", label:"Model answer to Your turn 3"},
      "The small test shows the emblem’s main risk. A real identity would keep the emblem for the shop sign and the clothing labels, and use the lettermark or the needle alone at small sizes. That is a logo system, the subject of lesson 6."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Using a symbol alone for a new business","Show the name until people know the symbol"],["Typing the name in a default font and calling it a wordmark","Change something: spacing, a letter, a joined pair"],["Using a font whose license doesn’t allow logos","Check the license, or use an open font such as an OFL font"],["Putting small words in an emblem that must work tiny","Plan a simpler version for small sizes"],["Choosing an obvious picture that every rival uses","Look for a less expected link to the name or the work"]]}
    ]},
    {h:"Key words", body:[
      {terms:["wordmark","lettermark","pictorial-mark","abstract-mark","combination-mark","emblem-logo","mascot-logo","custom-lettering"]}
    ]}
   ],
   try:[
    {id:"d1u10-l2-x1", after:0, type:"match", q:"Match each kind of logo to its description.", pairs:[["Wordmark","The full name, specially lettered","The letters are the logo."],["Lettermark","Initials or a short form","Useful when the name is long."],["Pictorial mark","A simple picture of a real thing","An apple, a bird, a pomegranate."],["Abstract mark","A shape that isn’t a picture of anything","A swoosh, rings, overlapping circles."],["Emblem","The name inside a badge or seal","The words and the shape are one piece."]]},
    {id:"d1u10-l2-x2", after:2, type:"mcq", fig:'<svg viewBox="0 0 340 110"><rect class="d-panel" x="110" y="6" width="120" height="98" rx="8" stroke-width="1.5"/><g class="d-lup" stroke-width="3"><path d="M146 80 L170 30 L194 80 Z"/><path d="M158 80 L170 56 L182 80 Z"/></g></svg>', alt:"A logo made of a large outlined triangle with a smaller triangle inside it at the bottom. There are no words.", q:"A physiotherapy clinic uses this mark, with no name. It isn’t meant to look like any object. What kind of logo is it?", options:[
      {t:"An abstract mark", ok:true, why:"It is a shape that doesn’t picture a real thing."},
      {t:"A pictorial mark of a mountain", why:"The clinic doesn’t mean it as a mountain; it is a geometric shape."},
      {t:"An emblem, because the inner shape is inside a bigger one", why:"An emblem puts the name inside a shape. There is no name here."},
      {t:"A lettermark for the letter A", why:"There is no crossbar and no letter is intended."}
    ]},
    {id:"d1u10-l2-x3", after:3, type:"sort", q:"Sort these invented logos by whether the symbol and the name can be used apart.", buckets:["Combination mark (can come apart)","Emblem (one piece)"], items:[
      {t:"A cup next to the words Lantern Café", b:0, why:"The cup can appear alone on the app, the words alone on a receipt."},
      {t:"A shield with the club’s name across its middle", b:1, why:"The name is part of the shield; taking it out breaks the badge."},
      {t:"A paw print above the words Happy Tails Vet", b:0, why:"The paw print can work alone."},
      {t:"A round stamp with BAKED IN OAXACA around the edge and a loaf in the center", b:1, why:"The words form the ring of the stamp."},
      {t:"A leaf to the left of baraka plants", b:0, why:"Leaf and words sit side by side and can be separated."}
    ]},
    {id:"d1u10-l2-x4", after:4, type:"mcq", q:"Ingrid is opening a small yoga studio called Nordlys Yoga. She plans to use only an abstract swirl, with no name, on the sign and online. What is the main risk?", options:[
      {t:"Nobody knows yet that the swirl means her studio", ok:true, why:"A symbol alone works only after people have learned it, usually through years of seeing it with the name."},
      {t:"Abstract marks are not allowed for small businesses", why:"Any business may use one; the problem is that new customers can’t read it."},
      {t:"A swirl is too hard to print", why:"A simple swirl prints easily. The problem is meaning."},
      {t:"She must register it before she can use it", why:"Registration is a choice, covered in lesson 10; it doesn’t solve the meaning problem."}
    ]},
    {id:"d1u10-l2-x5", after:2, type:"mcq", q:"When is a lettermark most useful?", options:[
      {t:"When the full name is long", ok:true, why:"Initials such as ISC fit small spaces better than “International Sewing Collective”."},
      {t:"When the business is brand-new and nobody knows its name yet", why:"New customers don’t know what the initials stand for, so the name is usually needed."},
      {t:"When the name is one short word", why:"A short name can be a wordmark; initials add nothing."},
      {t:"When many rivals use the same initials", why:"Shared initials make confusion more likely."}
    ]},
    {id:"d1u10-l2-x6", after:3, type:"mcq", fig:'<svg viewBox="0 0 340 120"><text x="10" y="18" font-weight="bold">A</text><circle class="d-gold" cx="80" cy="66" r="44" stroke-width="2"/><g class="d-softf"><rect x="54" y="34" width="52" height="3"/><rect x="48" y="94" width="64" height="3"/><rect x="62" y="62" width="36" height="3"/><rect x="58" y="70" width="44" height="3"/></g><text x="180" y="18" font-weight="bold">B</text><circle class="d-gold" cx="250" cy="66" r="44" stroke-width="2"/><path class="d-ink" d="M250 34 V98 M236 48 L250 34 L264 48" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>', alt:"Two round badges at the same small size. A has four lines of tiny text inside the circle. B has one bold arrow pointing up and no text.", q:"These are two versions of a climbing gym’s badge, shown as small as a stamp on a ticket. Which version will people read at this size?", options:[
      {t:"A", why:"Lines of small words in an emblem turn into gray stripes at this size."},
      {t:"B", ok:true, why:"One bold symbol survives at a small size."}
    ]},
    {id:"d1u10-l2-x7", after:2, type:"mcq", q:"Amara uses a free font for her bakery’s wordmark. What should she check first?", options:[
      {t:"That the font’s license allows use in a logo", ok:true, why:"Licenses differ. OFL fonts allow it; some “free” fonts allow only personal use."},
      {t:"That the font is the most popular one on the website", why:"Popularity doesn’t matter; the license and the fit do."},
      {t:"That the font has more than ten weights", why:"A wordmark needs one good weight."},
      {t:"Nothing; free fonts may be used for anything", why:"“Free to download” is not the same as “free for every use”."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Sort the logos in one street", how:["Walk along one shopping street, in person or on a map app with street photos.","Count how many logos of each kind you see. Which kind is most common for small shops there?"]},
     {t:"Help a friend choose", how:["If a friend has a club, a stall or a small business, show them the six kinds.","Ask which kind fits their name and their touchpoints, and why."]},
     {t:"Reflect", how:["Which kind of logo do you like most as a viewer?","Which kind would you choose for a business you might run one day?"]}
   ], proof:"Your logo safari notes, three logos for Nami Swim School saved in the lab, and your lettermark and emblem sketches."},
   sources:[
     {t:"SIL Open Font License: FAQ (use of OFL fonts in logos)", url:"https://openfontlicense.org/ofl-faq/"}
   ]
  },
  /* ===================== LESSON 3 · From brief to sketches ===================== */
  {id:"d1u10-l3", title:"From brief to sketches", minutes:80,
   hook:{q:"A designer draws one logo idea, likes it, and polishes it for two days. What is the biggest risk?", options:["The first idea is often the most obvious one, the one rivals had too","Polishing takes too long","There is no risk if the designer likes it"], answer:0,
     reveal:"**The first idea is often the most obvious one.** If you draw a cup for a café, so did the café across the street. Designers fight this by writing a clear brief, collecting words and links, and then drawing many small sketches fast. The good ideas usually come after the obvious ones are out of the way. This lesson shows the steps."},
   goals:[
     "Write an identity brief from a conversation with a client",
     "Choose three brand attributes that guide every decision",
     "Look at rivals to find what everyone does, and what you could do differently",
     "Use a word list and a mind map to find ideas, then draw many thumbnails and develop the best"
   ],
   learn:[
    {h:"The identity brief", body:[
      {lead:"Unit 1 introduced the [[design-brief|design brief]]: a short document that says what a design must do. An [[identity-brief|identity brief]] is a brief for a logo and its whole look."},
      "Before you draw, talk with the client. Ask open questions and write down their words. Then turn your notes into a one-page brief that you both agree on.",
      {table:[["Brief part","Question to ask"],["The business","What do you do? What makes you different?"],["The people","Who are your customers? Who do you want more of?"],["The feeling","Which three words should people think of?"],["Rivals","Who else nearby does this? What do they look like?"],["Touchpoints","Where will people see the logo first?"],["Must-haves and limits","Anything that must or must not appear? Any budget or deadline?"]]},
      "A brief protects both sides. When the client later says “can it be more fun?”, you can both look at the brief and ask: did we agree on fun?",
      {tip:"Write down the client’s exact words. “My customers are mostly older people who are nervous about plants” tells you more than “target: adults”."}
    ]},
    {h:"Three words for the feeling", body:[
      "The most useful line in the brief is usually three adjectives: the **[[brand-attributes|brand attributes]]**: how the business should feel to customers. Every later choice is tested against them.",
      {table:[["Weak words","Why they are weak","Stronger"],["Quality, professional","Every business says this","Expert, careful"],["Modern","Too wide: modern can mean many looks","Simple, bright"],["Fun","Fun for whom?","Playful, not childish"]]},
      "Good attributes are specific, and they could be wrong for a rival. “Calm, careful, traditional” fits one tailor; “bold, fast, colorful” fits another. Adding what you **don’t** mean helps too: “friendly, but not childish”.",
      {ex:"Amina Juma runs **Baraka Plants**, a small plant shop and nursery. “Baraka” means blessing in Swahili.\nCustomers: people in apartments who want plants but are afraid of killing them; local gardeners.\nThree words: **welcoming, knowledgeable, rooted** (part of the neighborhood).\nNot: luxury, or a garden center chain.", label:"Example: Baraka Plants (invented)"}
    ]},
    {h:"Look at the rivals", body:[
      "Collect the logos of four to eight businesses that do the same work nearby or online. Put them side by side on one page. You will quickly see what everyone does.",
      {fig:'<svg viewBox="0 0 340 150"><g class="d-sage" stroke-width="1.5"><rect x="8" y="10" width="74" height="60" rx="6"/><rect x="90" y="10" width="74" height="60" rx="6"/><rect x="172" y="10" width="74" height="60" rx="6"/><rect x="254" y="10" width="74" height="60" rx="6"/></g><g class="d-ink" stroke-width="2.5" stroke-linejoin="round"><path d="M45 58 C45 38 60 28 66 28 C66 46 58 58 45 58 Z"/><path d="M127 58 C127 38 142 28 148 28 C148 46 140 58 127 58 Z"/><path d="M200 58 C200 38 215 28 221 28 C221 46 213 58 200 58 Z M200 58 C200 42 190 34 186 34 C186 48 192 58 200 58 Z"/><path d="M291 58 C291 38 306 28 312 28 C312 46 304 58 291 58 Z"/></g><text x="170" y="96" text-anchor="middle" class="s">Four rival plant shops: green, and a leaf.</text><rect class="d-gold" x="120" y="106" width="100" height="38" rx="6" stroke-width="2"/><path class="d-ink" d="M140 136 H200 M150 136 C150 124 160 116 170 116 C180 116 190 124 190 136" stroke-width="2.5"/><text x="170" y="129" text-anchor="middle" class="s">?</text></svg>', alt:"Four green boxes, each with a leaf: four rival plant shops that look alike. Below them, one gold box with a different shape, a rising arc over a line, and a question mark.", cap:"When every rival uses green and a leaf, a leaf won’t help people tell you apart."},
      "Some habits help people understand: in many countries a green cross means pharmacy, and customers look for it. Keep habits like that. Others are only habits: every plant shop uses a green leaf. There, a different choice helps you stand out, while the name still says what you do.",
      {warn:"Collect rival logos to understand the market, not to copy them. Lesson 10 explains why a logo that looks like a rival’s can cause real trouble."}
    ]},
    {h:"Words and links", body:[
      "Now collect ideas in words before you draw. Write the name in the middle of a page and branch out in a [[mind-map|mind map]]: what the name means, what the business does, the tools and materials, the place, the people, the feeling.",
      {fig:'<svg viewBox="0 0 340 232"><g class="d-soft" stroke-width="1.5"><path d="M170 116 L60 30 M170 116 L280 30 M170 116 L40 116 M170 116 L300 116 M170 116 L60 202 M170 116 L280 202 M170 116 L170 24 M170 116 L170 208"/></g><rect class="d-gold" x="118" y="98" width="104" height="36" rx="18" stroke-width="2"/><text x="170" y="121" text-anchor="middle" font-weight="bold">Baraka</text><g class="d-panel" stroke-width="1.5"><rect x="22" y="14" width="76" height="30" rx="6"/><rect x="242" y="14" width="76" height="30" rx="6"/><rect x="4" y="101" width="72" height="30" rx="6"/><rect x="264" y="101" width="72" height="30" rx="6"/><rect x="22" y="188" width="76" height="30" rx="6"/><rect x="242" y="188" width="76" height="30" rx="6"/><rect x="132" y="4" width="76" height="30" rx="6"/><rect x="132" y="198" width="76" height="30" rx="6"/></g><text x="60" y="34" text-anchor="middle" class="s">blessing</text><text x="280" y="34" text-anchor="middle" class="s">roots</text><text x="40" y="121" text-anchor="middle" class="s">hands</text><text x="300" y="121" text-anchor="middle" class="s">seedling</text><text x="60" y="208" text-anchor="middle" class="s">our street</text><text x="280" y="208" text-anchor="middle" class="s">clay pot</text><text x="170" y="24" text-anchor="middle" class="s">sunlight</text><text x="170" y="218" text-anchor="middle" class="s">advice</text></svg>', alt:"A mind map with Baraka in the center and eight branches: blessing, roots, sunlight, seedling, clay pot, advice, our street and hands.", cap:"A quick mind map for Baraka Plants. The best ideas often join two branches."},
      "The best ideas often come from joining two branches. For Baraka Plants: **hands** + **seedling** gives two hands holding a small plant (welcoming, careful). **Roots** + **our street** gives a plant whose roots spread under a line like a street (rooted). Each of these is a [[logo-concept|concept]]: the idea behind a mark, which you can say in one sentence before you draw it.",
      {key:"A concept is an idea you can say in words. “Two hands holding a seedling” is a concept. “Something green and nice” is not."}
    ]},
    {h:"Many small sketches", body:[
      "Now draw. Make [[thumbnail-sketch|thumbnails]]: tiny, fast sketches, about 3 cm across, with a thick pen so you can’t add detail. Draw **at least 20**. Don’t erase; just draw the next one.",
      {fig:'<svg viewBox="0 0 340 236"><g class="d-panel" stroke-width="1.2"><rect x="10" y="8" width="100" height="70"/><rect x="120" y="8" width="100" height="70"/><rect x="230" y="8" width="100" height="70"/><rect x="10" y="86" width="100" height="70"/><rect x="120" y="86" width="100" height="70"/><rect x="230" y="86" width="100" height="70"/><rect x="10" y="164" width="100" height="70"/><rect x="120" y="164" width="100" height="70"/><rect x="230" y="164" width="100" height="70"/></g><g class="d-ink" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M60 66 C60 40 76 28 84 28 C84 50 74 66 60 66 Z"/><path d="M146 54 C150 66 190 66 194 54 M170 56 V30 M170 40 C162 34 160 28 160 26 M170 36 C178 30 182 26 184 26"/><path d="M252 48 H308 M280 48 V24 M280 48 C272 58 268 66 262 70 M280 48 C288 58 292 66 298 70"/><circle cx="60" cy="122" r="22"/><path d="M60 140 V112 C52 106 50 100 50 98 M60 116 C68 110 72 104 72 102"/><path d="M150 140 L156 106 H184 L190 140 Z M164 106 V96 C158 92 156 88 156 86 M164 98 C170 92 174 90 176 90"/><path d="M256 140 C256 110 304 110 304 140 M262 140 H298 M280 112 V100"/><path d="M40 222 C40 196 52 182 66 182 C80 182 84 196 76 206 C90 210 88 224 74 224 Z"/><path d="M150 212 C150 190 190 190 190 212 M146 212 H194 M170 190 V178"/><path d="M262 222 L280 180 L298 222 Z M268 208 H292"/></g></svg>', alt:"Nine small sketch boxes with rough plant ideas. Top row: a leaf, two hands holding a seedling, and roots spreading under a line. Middle row: a seedling in a circle, a pot with a sprout, and a sun rising over a line. Bottom row: a letter B shaped like a leaf, a sprout over a half circle, and a triangle with a bar.", cap:"Nine of Amina’s designer’s thumbnails. Rough is fine: these are for thinking, not for showing."},
      "The Graphic Design and Print Production Fundamentals textbook (Section 2.5) describes the stages. **Thumbnails** are small, quick sketches for the designer’s own use. **Roughs** are larger, cleaner versions of the best thumbnails. Only after that does the designer make a polished version on a computer.",
      {list:[
        "The first five sketches are usually the obvious ones. Keep going.",
        "Vary one thing at a time: a different picture, a different link, letters instead of a picture, a frame or no frame.",
        "Draw small on purpose. A logo must work small, so ideas that need detail fail early, which saves time."
      ]}
    ]},
    {h:"Choosing the best ideas", body:[
      "Choose with the brief, not with your taste. Put a dot next to the thumbnails that pass these tests, and develop the three with the most dots.",
      {ol:[
        "**Attributes:** does it feel like the three words?",
        "**Different:** does it look different from the rivals?",
        "**Small:** can you still tell what it is at 1 cm?",
        "**Concept:** can you say its idea in one sentence?",
        "**Name:** does it work next to the name?"
      ]},
      {ex:"Baraka Plants, the three with the most dots:\n1 Two hands holding a seedling: welcoming and careful. Risk: hands are hard to draw simply.\n2 Roots spreading under a line: rooted, and less common than a leaf. Risk: it could look like a tooth.\n3 A sprout over a half circle, like a sunrise: hopeful. Risk: close to many rivals’ sun logos.\nNext step: draw each one as a rough, larger and cleaner, and test them at small size.", label:"Worked example"},
      "You will show the client two or three of these as roughs, not twenty. But you can only show three good ideas if you drew twenty first."
    ]},
    {h:"Write a brief", body:[
      {h:"Your turn 1"},
      "Marisol Reyes runs a small print shop. Here are your notes from a short conversation with her. Turn them into a one-page identity brief using the six parts in the first section of this lesson.",
      {ex:"“We’re called Tala Print Shop. Tala means star in Tagalog. My grandmother used to say it.\nWe print posters, invitations for weddings and birthdays, T-shirts, stickers. Small orders, fast. I help people who have never designed anything.\nCustomers: students, small businesses, families planning parties. Lots of people come because a friend told them.\nThe two big chains near us have blue logos and feel like offices. I don’t want that. I want people to feel they can walk in and ask anything.\nI need a sign, a website, stickers for packages, and something for our T-shirts.\nPlease no clip art stars. Budget is small. I want it before the spring wedding season.”", label:"Your notes"},
      "Write your brief in your notes. A model brief is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"The business: Tala Print Shop, a small print shop. Posters, invitations, T-shirts, stickers. Small orders, fast. Helps people who have never designed anything. Tala means star in Tagalog; it came from the owner’s grandmother.\nThe people: students, small businesses, families planning parties. Many come through friends.\nThe feeling: welcoming, helpful, crafted. Not: an office, cold or corporate.\nRivals: two big print chains nearby, both with blue logos that feel formal.\nTouchpoints: shop sign, website, package stickers, T-shirts.\nMust-haves and limits: no clip-art stars; avoid looking like the blue chains. Small budget. Ready before spring wedding season.", label:"Model brief"},
      "Notice two things. First, the brief keeps Marisol’s words where they matter: “walk in and ask anything” became **welcoming** and **helpful**. Second, the “no clip-art stars” limit is important: the name invites a star, so the challenge is to find a star idea that doesn’t look like clip art, or a different idea that still connects to the name."
    ]},
    {h:"Twelve fast thumbnails", body:[
      {h:"Your turn 2"},
      "Use your brief for Tala Print Shop. Set a timer for 20 minutes and work fast: speed keeps you from polishing. On a real job you would draw 20 or more; here, 12 is enough to get past the obvious ideas.",
      {ol:[
        "**Mind map (5 minutes):** write TALA in the middle of a page. Add six branches: what the name means, printing tools and marks (ink, paper, a press, a registration mark, a fold), the people, the feeling.",
        "**Thumbnails (15 minutes):** draw at least **12** small sketches, about 3 cm each, with a thick pen. Include some with letters only, some with a picture, and some combinations.",
        "Put a dot next to each sketch that passes the five tests in the section on choosing. Circle the three with the most dots.",
        "Photograph the page."
      ]},
      "Examples of strong directions are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "Learners’ thumbnails for Tala usually include many five-pointed stars. Those are the obvious first ideas, and they risk the clip-art look. Stronger directions often join a star with printing:",
      {list:[
        "**A star made of four overlapping printing colors**, like the overlap you see on a print that is slightly out of line.",
        "**A star made of a simple fold**: a square of paper with one corner folded, so the shape suggests a star.",
        "**The letter T as a star**, or a small star in the counter of the a.",
        "**A printer’s registration mark** (the circle with a cross that printers use to line up colors) with one arm longer, so it twinkles like a star."
      ]},
      "If most of your sketches were stars, that is normal. The exercise shows you the obvious ideas so you can move past them. Next time, push for more sketches that start from other branches of your mind map."
    ]},
    {h:"Three roughs in the lab", body:[
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u10-l3-s3", start:"icon-grid", textLabel:"Your brief", t:"Your turn 3: three roughs on the icon grid",
       prompt:"Turn your three best Tala Print Shop thumbnails into cleaner roughs on the icon grid, one at a time, and save each as a named version.",
       text:"**Three roughs on the icon grid.**\n\nThe lab opens an icon grid: a square of 24 × 24 small units, with a safe area and guide shapes. Blocks snap to whole units. Make sure **Grid** is on.\n\n1. Build your **first** idea from **＋ Shape** blocks (Box, Circle, Triangle, Diamond, Star, Arc, Line) and, if useful, **＋ Symbol**. Use one dark color. Turn shapes with the **Rotate** slider if you need to.\n2. Keep it inside the safe area.\n3. Tap **☆ Save**. Under **Saved versions**, type the name “Idea 1” in the new version’s name box. (On a phone, Saved versions is far down: scroll past the page, its settings and the help.)\n4. Delete the blocks, or select them and change them, and build your **second** idea. Save it and name it “Idea 2”. Do the same for “Idea 3”.\n5. Look at each saved version’s thumbnail. That small picture is a quick test: which idea is still clear when tiny?",
       rubric:["I made three different ideas, not three versions of one","Each idea uses one color and simple shapes","Each idea stays inside the safe area","I saved each idea as a named version","I can say each idea’s concept in one sentence","I checked which idea is clearest as a small thumbnail"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {fig:'<svg viewBox="0 0 340 140"><g class="d-panel" stroke-width="1.5"><rect x="8" y="8" width="100" height="100" rx="6"/><rect x="120" y="8" width="100" height="100" rx="6"/><rect x="232" y="8" width="100" height="100" rx="6"/></g><g class="d-ink" stroke-width="4"><circle cx="48" cy="48" r="20"/><circle cx="70" cy="48" r="20"/><circle cx="59" cy="68" r="20"/></g><path class="d-inkf" d="M144 22 H170 L196 48 V96 H144 Z"/><path class="d-panel" d="M166 18 L200 52 H166 Z" stroke-width="0"/><path class="d-inkf" d="M170 22 L196 48 H170 Z"/><g class="d-ink" stroke-width="5" stroke-linecap="round"><circle cx="282" cy="58" r="20" stroke-width="4"/><path d="M282 22 V94 M252 58 H312"/></g><text x="58" y="126" text-anchor="middle" class="s">Idea 1</text><text x="170" y="126" text-anchor="middle" class="s">Idea 2</text><text x="282" y="126" text-anchor="middle" class="s">Idea 3</text></svg>', alt:"Three roughs in small squares, all in one dark color. Idea 1: three overlapping rings. Idea 2: a dark sheet of paper with its top right corner folded down, the fold separated by a thin white gap. Idea 3: a ring with a cross through it, the vertical arm longer than the horizontal one, like a registration mark.", cap:"Three roughs, saved as named versions."},
      "The exact settings for this model are in the next part, so you can rebuild it in the lab.",
      "Notice that the model also writes the risks. A rough is for learning what works. Lesson 4 tests ideas like these at tiny sizes and in one color."
    ]},
    {h:"Rebuild the model", body:[
      {ex:"All three use ink #2B2B2B. The grid is 480 px, 20 px to a unit.\nIdea 1: three Circles, each Width 200, Height 200, set to Fill: none (outline only) with Thickness 20, at X 80, Y 80; X 200, Y 80; and X 140, Y 180. Where the rings cross, a small star-like shape appears. Concept: “a star from overlapping ink”. Drawn as outlines, it passes the one-color test.\nIdea 2: a sheet with a folded corner, from one Box and three Triangles. The sheet: a Box at X 100, Y 60, Width 280, Height 360. To cut the corner, add a white Triangle (Width 170, Height 85) at X 265, Y 48, Angle 45°. For a thin white gap around the fold, add a white Triangle (Width 200, Height 100) at X 185, Y 105, Angle −135°. For the folded flap, add an ink Triangle (Width 170, Height 85) at X 205, Y 108, Angle −135°. Concept: “a folded sheet”. Clear and simple, but it doesn’t say star.\nIdea 3: a registration mark. A Circle at X 140, Y 140, Width 200, Height 200, Fill: none, Thickness 30; a Line, ↕ Up and down, at X 225, Y 40, Width 30, Height 400; a Line, ↔ Across, at X 100, Y 225, Width 280, Height 30. The upright arm is longer. Concept: “the printer’s mark that twinkles”. Clear at small size, and it joins printing and star.\nBest as a thumbnail: Idea 3, then Idea 2.", label:"Model answer to Your turn 3"}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Drawing before writing a brief","Agree a one-page brief first"],["Choosing words like “quality” and “professional”","Choose three specific words, and say what you don’t mean"],["Stopping after the first good idea","Draw many thumbnails: at least 12, and 20 or more on a real job"],["Drawing detailed sketches too early","Draw small and fast with a thick pen"],["Choosing the idea you like best","Choose with the brief’s attributes, the rivals and the small-size test"]]}
    ]},
    {h:"Key words", body:[
      {terms:["identity-brief","brand-attributes","logo-concept","design-brief","mind-map","thumbnail-sketch"]}
    ]}
   ],
   try:[
    {id:"d1u10-l3-x1", after:1, type:"mcq", q:"Which set of brand attributes will help a designer most?", options:[
      {t:"Calm, careful, traditional", ok:true, why:"These are specific, and they would be wrong for some rivals, so they guide choices."},
      {t:"Quality, professional, the best", why:"Every business says these, so they don’t help you choose anything."},
      {t:"Modern, nice, good", why:"Too wide to guide a decision."},
      {t:"Blue, round, big", why:"These are design choices, not feelings; the attributes should come first."}
    ]},
    {id:"d1u10-l3-x2", after:0, type:"sort", q:"Which of these belong in an identity brief?", buckets:["Belongs in the brief","Doesn’t belong yet"], items:[
      {t:"Who the customers are", b:0, why:"The look must suit them."},
      {t:"Three words for the feeling", b:0, why:"These are the brand attributes that guide every choice."},
      {t:"Where people will see the logo first", b:0, why:"Touchpoints decide sizes and shapes."},
      {t:"What nearby rivals look like", b:0, why:"You need to know what to be different from."},
      {t:"The finished logo, drawn by the designer", b:1, why:"The brief comes before the design."},
      {t:"The designer’s favorite color", b:1, why:"The brief is about the business and its customers, not the designer’s taste."}
    ]},
    {id:"d1u10-l3-x3", after:2, type:"mcq", fig:'<svg viewBox="0 0 340 90"><g class="d-gold" stroke-width="1.5"><rect x="8" y="10" width="74" height="70" rx="6"/><rect x="90" y="10" width="74" height="70" rx="6"/><rect x="172" y="10" width="74" height="70" rx="6"/><rect x="254" y="10" width="74" height="70" rx="6"/></g><g class="d-ink" stroke-width="2.5" stroke-linecap="round"><path d="M45 70 V24 M45 34 L37 28 M45 34 L53 28 M45 46 L37 40 M45 46 L53 40 M45 58 L37 52 M45 58 L53 52"/><path d="M127 70 V24 M127 34 L119 28 M127 34 L135 28 M127 46 L119 40 M127 46 L135 40 M127 58 L119 52 M127 58 L135 52"/><path d="M209 70 V24 M209 34 L201 28 M209 34 L217 28 M209 46 L201 40 M209 46 L217 40 M209 58 L201 52 M209 58 L217 52"/><path d="M291 70 V24 M291 34 L283 28 M291 34 L299 28 M291 46 L283 40 M291 46 L299 40 M291 58 L283 52 M291 58 L299 52"/></g></svg>', alt:"Four rival bakery logos side by side. All four are a brown-gold box with the same stalk of wheat.", q:"Every rival bakery on Hoshi Bakery’s street uses brown and a stalk of wheat. Which direction gives Hoshi the best chance to be recognized?", options:[
      {t:"Show clearly it’s a bakery, in another color and symbol", ok:true, why:"The name and words still say bakery, while a different color and mark make Hoshi easy to tell apart."},
      {t:"Use brown and wheat too, but bigger and in more detail than the others", why:"A bigger version of the same idea still blends in with the rivals."},
      {t:"Copy the most successful rival’s logo closely", why:"That confuses customers and can break trademark law (lesson 9)."},
      {t:"Use no logo at all, so it stands out", why:"No logo makes Hoshi harder to recognize, not easier."}
    ]},
    {id:"d1u10-l3-x4", after:3, type:"mcq", q:"Which of these is a logo concept?", options:[
      {t:"Two hands holding a sprout", ok:true, why:"It is an idea you can say in one sentence before you draw it."},
      {t:"Something green and friendly", why:"This is a feeling, not an idea you could draw."},
      {t:"A font with rounded letters", why:"This is a design choice; it doesn’t say what the mark shows or means."},
      {t:"Better than the rivals", why:"This is a goal, not an idea for a mark."}
    ]},
    {id:"d1u10-l3-x5", after:5, type:"order", q:"Put the steps from brief to chosen idea in order.", items:[
      {t:"Talk with the client and write the brief", why:"Everything later is tested against the brief."},
      {t:"Look at the rivals’ logos side by side", why:"You learn what everyone does before you draw."},
      {t:"Make a word list and a mind map", why:"Words give you links to draw from."},
      {t:"Draw at least 20 thumbnails", why:"Many small sketches get you past the obvious ideas."},
      {t:"Choose three and draw them as roughs", why:"Develop only the strongest ideas."},
      {t:"Test the roughs against the brief and at small size", why:"The test decides, not your taste."}
    ]},
    {id:"d1u10-l3-x6", after:4, type:"mcq", fig:'<svg viewBox="0 0 340 130"><text x="10" y="18" font-weight="bold">A</text><g class="d-panel" stroke-width="1"><rect x="10" y="26" width="34" height="26"/><rect x="50" y="26" width="34" height="26"/><rect x="90" y="26" width="34" height="26"/><rect x="130" y="26" width="34" height="26"/><rect x="10" y="58" width="34" height="26"/><rect x="50" y="58" width="34" height="26"/><rect x="90" y="58" width="34" height="26"/><rect x="130" y="58" width="34" height="26"/><rect x="10" y="90" width="34" height="26"/><rect x="50" y="90" width="34" height="26"/><rect x="90" y="90" width="34" height="26"/><rect x="130" y="90" width="34" height="26"/></g><g class="d-ink" stroke-width="2" fill="none"><circle cx="27" cy="39" r="7"/><path d="M60 48 L67 32 L74 48 Z"/><path d="M98 46 C102 32 116 32 116 46"/><path d="M140 34 H156 V48 H140 Z"/><path d="M20 78 L34 64"/><circle cx="67" cy="71" r="8"/><path d="M98 78 H116 M107 64 V78"/><path d="M140 66 L156 78 M156 66 L140 78"/><path d="M20 110 C20 96 34 96 34 110"/><path d="M60 110 L74 96"/><circle cx="107" cy="103" r="6"/><path d="M140 96 L148 110 L156 96"/></g><text x="190" y="18" font-weight="bold">B</text><rect class="d-panel" x="190" y="26" width="140" height="90" stroke-width="1"/><g class="d-ink" stroke-width="1"><circle cx="260" cy="70" r="30"/><circle cx="260" cy="70" r="24"/><path d="M244 82 C248 60 272 60 276 82 M250 66 L256 60 M262 58 L266 52 M270 64 L276 58 M252 76 H268 M246 70 H274"/></g></svg>', alt:"Two pages. A has twelve tiny boxes, each with a rough, simple shape. B has one large box with a detailed drawing made of many thin lines.", q:"Which page shows the thumbnail stage?", options:[
      {t:"A", ok:true, why:"Many small, fast, rough sketches: that is what thumbnails are."},
      {t:"B", why:"One detailed drawing comes later, if at all. Starting this way skips the search for ideas."}
    ]},
    {id:"d1u10-l3-x7", after:4, type:"mcq", q:"Why should thumbnails be drawn small, with a thick pen?", options:[
      {t:"So ideas that need fine detail fail early", ok:true, why:"A logo must work small; a thick pen shows quickly which ideas survive."},
      {t:"Because small paper is cheaper", why:"Cost is not the reason; the small size is a test."},
      {t:"So the client can see the final logo sooner", why:"Thumbnails are for the designer’s thinking, not for showing the client."},
      {t:"Because thin pens are not allowed in design work", why:"There is no such rule; the thick pen is a useful habit."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Interview someone", how:["Ask a friend or relative about a club, a stall, a side project or an imagined business. Use the six questions from the brief table.","Write a one-page brief with three brand attributes."]},
     {t:"Twenty more", how:["Choose any name, real or invented, and draw 20 thumbnails as fast as you can.","Count how many of the first five were obvious ideas."]},
     {t:"Reflect", how:["Which step did you find hardest: the brief, the words, or the sketches?","Which of your Tala ideas surprised you most?"]}
   ], proof:"A brief for Tala Print Shop, a page with a mind map and at least 12 thumbnails, and three named versions saved on the icon grid."},
   read:[{book:"gdppf", where:"Chapter 2 “Design Process”, Section 2.5 “Develop Concepts”", note:"Optional. It describes thumbnails, roughs and concept mapping, the steps in this lesson."}],
   sources:[
     {t:"Graphic Design and Print Production Fundamentals, Section 2.5 “Develop Concepts”", url:"https://opentextbc.ca/graphicdesign/chapter/2-5-concept-development/"}
   ]
  },
  /* ===================== LESSON 4 · Simplicity, scale, memorability ===================== */
  {id:"d1u10-l4", title:"Simplicity, scale and memorability", minutes:80,
   hook:{q:"In a 2015 study, 85 students tried to draw a very famous fruit-shaped computer logo from memory. Most of them saw it every day. How many drew it correctly?", options:["One","About half","Almost all"], answer:0,
     reveal:"**One.** Psychologists at the University of California, Los Angeles found that only one of 85 students drew it correctly, and fewer than half could pick the real logo from a set of similar ones. People remember the general shape of a logo, not its details. So the general shape must be strong and different. This lesson shows how to test that."},
   goals:[
     "Test a logo at the smallest sizes it will be used",
     "Find and fix the details that fail when small: thin lines, small gaps, small text",
     "Make a logo work in one color and reversed on a dark background",
     "Plan a responsive set of versions, from the full logo to a tiny icon"
   ],
   learn:[
    {h:"One logo, many sizes", body:[
      {lead:"In lesson 1 you saw that one logo must work on a 2-meter sign and in a 1-centimeter circle. This lesson tests that."},
      "The smallest uses are often the most common: the icon in a browser tab, called a [[favicon|favicon]], can be just 16 × 16 pixels. Profile pictures on map and social apps are tiny circles. A logo printed on a pen, stitched on a cap or stamped on a paper bag loses fine detail too.",
      {fig:'<svg viewBox="0 0 340 150"><g class="d-sage" stroke-width="5"><path d="M20 120 C20 60 62 30 92 30 C92 90 56 120 20 120 Z"/></g><path class="d-ink" d="M28 112 L84 40 M44 92 L36 70 M56 76 L52 54 M60 86 L76 80 M44 98 L62 96" stroke-width="1.5"/><g class="d-sage" stroke-width="3"><path d="M128 110 C128 80 150 64 166 64 C166 96 146 110 128 110 Z"/></g><path class="d-ink" d="M132 106 L162 68 M141 95 L137 83 M147 87 L145 76 M149 92 L158 89" stroke-width="1"/><g class="d-sage" stroke-width="2"><path d="M206 104 C206 88 218 80 226 80 C226 96 216 104 206 104 Z"/></g><path class="d-ink" d="M208 102 L224 82" stroke-width="0.7"/><g class="d-sage" stroke-width="1.2"><path d="M272 100 C272 92 278 88 282 88 C282 96 277 100 272 100 Z"/></g><text x="56" y="142" text-anchor="middle" class="s">sign</text><text x="148" y="142" text-anchor="middle" class="s">card</text><text x="216" y="142" text-anchor="middle" class="s">app</text><text x="278" y="142" text-anchor="middle" class="s">tab</text></svg>', alt:"The same leaf mark at four sizes: large for a sign, medium for a card, small for an app and tiny for a browser tab. The fine veins inside the leaf are clear at the large size, faint at the card size, and gone at the two smallest sizes.", cap:"The veins look good on the sign. On the card they are faint, and in the app and the tab they are gone."},
      "Fine details don’t only disappear. Sometimes they turn into noise: a gray blur that makes the whole mark look dirty. A logo that needs its details to make sense fails at small sizes."
    ]},
    {h:"Simple, but not empty", body:[
      "“Make it simple” is the most common advice about logos. It is good advice, but simple doesn’t mean empty.",
      "In 1998 Pamela Henderson and Joseph Cote studied 195 logos and how people responded to them. They reported that the logos people recognized best were very **natural** (they look like something, or use familiar shapes), very **harmonious** (balanced, with parts that fit together), and **moderately elaborate**: not too plain, not too complex. A plain circle is simple, but nobody remembers it as yours.",
      "The memory study in the hook points the same way. People keep the general shape, the color and maybe one special feature, not the details. In design terms, they remember the [[silhouette|silhouette]]: the outline filled with one color.",
      {key:"Aim for one strong idea with a clear silhouette and one feature people can remember. Remove everything else."},
      {warn:"These studies show patterns, not rules. A good logo for a small business also needs time: people learn it by seeing it again and again."}
    ]},
    {h:"The reduction test", body:[
      "The **[[logo-reduction|reduction test]]** is simple: look at your logo at the smallest size it will ever be used, and see what is lost. On a phone, put the logo in a photo and zoom out until it is about 1 cm wide. Or tape it to a wall and step back several meters. The [[squint-test|squint test]] from Unit 3 helps too.",
      {fig:'<svg viewBox="0 0 340 200"><text x="10" y="18" font-weight="bold">Before</text><circle class="d-ink" cx="60" cy="74" r="28" stroke-width="1"/><circle class="d-ink" cx="140" cy="74" r="28" stroke-width="1"/><path class="d-ink" d="M60 74 L60 46 M60 74 L84 60 M60 74 L84 88 M60 74 L60 102 M60 74 L36 88 M60 74 L36 60 M140 74 L140 46 M140 74 L164 60 M140 74 L164 88 M140 74 L140 102 M140 74 L116 88 M140 74 L116 60 M60 74 L88 40 L140 74 M88 40 H122 L140 74 M122 40 L116 30" stroke-width="1"/><text x="200" y="64" class="s">thin lines,</text><text x="200" y="82" class="s">12 spokes</text><text x="10" y="126" font-weight="bold">After</text><circle class="d-ink" cx="60" cy="170" r="20" stroke-width="7"/><circle class="d-ink" cx="140" cy="170" r="20" stroke-width="7"/><path class="d-ink" d="M60 170 L86 138 L140 170 M86 138 H120 L140 170" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/><text x="200" y="160" class="s">thick lines,</text><text x="200" y="178" class="s">no spokes</text></svg>', alt:"Before: a bicycle drawn with thin lines and twelve spokes in each wheel. After: the same bicycle with thick lines, no spokes and fewer parts.", cap:"Simplify for small sizes: thicker lines, fewer parts, wider gaps."},
      {table:[["What fails when small","How to fix it"],["Thin lines","Make lines thicker, or use filled shapes"],["Small gaps between parts","Open the gaps, or join the parts"],["Small words, taglines, dates","Remove them from the small versions"],["Many parts","Keep the one or two that carry the idea"],["Meaning that needs color or a gradient","Make the shape carry the meaning"]]},
      "The smallest size a logo may be used at is called its **[[logo-minimum-size|minimum size]]**. Designers find it with the reduction test and write it in the brand guide (lesson 7), for example “never smaller than 15 mm wide in print, or 24 pixels on screen”."
    ]},
    {h:"One color, and reversed", body:[
      "A logo also meets limits of color. A rubber stamp, an engraving, a newspaper ad, embroidery and many cheap print jobs allow only one color. So a strong logo has a **[[one-color-logo|one-color version]]**, usually in black, that still works.",
      "It also needs a **[[reversed-logo|reversed version]]**: the logo in white or a light color on a dark background, such as on a dark photo, a black T-shirt or a night-mode app.",
      {fig:'<svg viewBox="0 0 340 196"><text x="10" y="18" font-weight="bold">A</text><g stroke-width="2"><circle class="d-rose" cx="50" cy="62" r="20"/><circle class="d-lup" cx="72" cy="62" r="20"/><circle class="d-gold" cx="61" cy="80" r="20"/></g><g class="d-ink" stroke-width="2.5"><circle cx="148" cy="62" r="20"/><circle cx="170" cy="62" r="20"/><circle cx="159" cy="80" r="20"/></g><rect class="d-inkf" x="216" y="30" width="110" height="74" rx="6"/><g class="d-panel" stroke-width="0" ><circle cx="260" cy="62" r="20"/><circle cx="282" cy="62" r="20"/><circle cx="271" cy="80" r="20"/></g><text x="10" y="126" font-weight="bold">B</text><path class="d-inkf" d="M40 180 L62 136 L84 180 Z M50 180 L62 156 L74 180 Z" fill-rule="evenodd"/><path class="d-inkf" d="M138 180 L160 136 L182 180 Z M148 180 L160 156 L172 180 Z" fill-rule="evenodd"/><rect class="d-inkf" x="216" y="126" width="110" height="64" rx="6"/><path class="d-panel" d="M249 182 L271 138 L293 182 Z M259 182 L271 158 L283 182 Z" fill-rule="evenodd" stroke-width="0"/><text x="62" y="118" text-anchor="middle" class="s">color</text><text x="160" y="118" text-anchor="middle" class="s">one color</text><text x="271" y="118" text-anchor="middle" class="s">reversed</text></svg>', alt:"Two logos, each shown in color, in one color and reversed in white on a dark box. Logo A is three overlapping colored circles; in one color they become three outlines, and reversed they merge into one white blob. Logo B is a triangle with a triangle cut out of its base; it looks the same in all three versions.", cap:"A depends on its colors. B depends on its shape, so it survives one color and reversing."},
      "Check the reversed version carefully. A shape with a hole or a cut-out can look different when the colors swap, and thin lines often look thinner in white on black. Some designers make the reversed version slightly bolder."
    ]},
    {h:"A set of sizes", body:[
      "Many identities solve the size problem with a family of versions, called a **[[responsive-logo|responsive logo]]**. The same idea appears in simpler forms as the space gets smaller.",
      {fig:'<svg viewBox="0 0 340 160"><g class="d-panel" stroke-width="1.5"><rect x="6" y="10" width="168" height="70" rx="6"/><rect x="184" y="10" width="76" height="110" rx="6"/><rect x="270" y="10" width="64" height="64" rx="6"/><rect x="286" y="102" width="32" height="32" rx="4"/></g><circle class="d-rose" cx="40" cy="48" r="20" stroke-width="3"/><path class="d-rose" d="M31 28 L35 19 L40 26 L45 19 L49 28 Z" stroke-width="2"/><text x="70" y="46" font-weight="bold" letter-spacing="2">ANAR</text><text x="70" y="64" class="s">juice bar</text><circle class="d-rose" cx="222" cy="52" r="20" stroke-width="3"/><path class="d-rose" d="M213 32 L217 23 L222 30 L227 23 L231 32 Z" stroke-width="2"/><text x="222" y="98" text-anchor="middle" font-weight="bold" letter-spacing="1">ANAR</text><circle class="d-rose" cx="302" cy="46" r="18" stroke-width="3"/><path class="d-rose" d="M294 28 L298 20 L302 26 L306 20 L310 28 Z" stroke-width="2"/><circle class="d-rose" cx="302" cy="118" r="10" stroke-width="2.5"/><text x="90" y="100" text-anchor="middle" class="s">1 full</text><text x="222" y="140" text-anchor="middle" class="s">2 stacked</text><text x="302" y="92" text-anchor="middle" class="s">3 symbol</text><text x="302" y="152" text-anchor="middle" class="s">4 tiny</text></svg>', alt:"Four versions of the Anar Juice Bar logo. The full version has a pomegranate with ANAR and juice bar beside it. The stacked version has the pomegranate above ANAR. The third is the pomegranate alone. The tiny version is a plain circle without the crown.", cap:"A responsive set: each version is simpler than the one before."},
      "The tiniest version may even drop a part of the symbol, like the crown in version 4. That is fine as long as it comes from the same idea and is used only where space is very small. You will turn a set like this into a system in lesson 6."
    ]},
    {h:"Shrink it", body:[
      {h:"Your turn 1"},
      "Use your best Tala Print Shop rough from lesson 3, or any logo you drew in this unit.",
      {ol:[
        "Draw it large on paper with a thick pen, about 10 cm wide. Photograph it.",
        "Open the photo and zoom out until the logo is about **1 cm** wide on the screen. Then hold the phone at arm’s length.",
        "Write what you lose: lines, gaps, small parts, words.",
        "Draw a **simplified version** next to the first one that fixes the problems. Photograph both again and repeat the test."
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Logo: the registration mark with a longer vertical arm (Tala Print Shop, idea 3).\nAt 1 cm: the circle and the cross are clear. The small difference in arm length disappears, so it looks like an ordinary target.\nSimplified version: the vertical arm now goes much further above the circle than below it, and the circle is thicker. At 1 cm, it still looks like a star twinkling, not like a target.", label:"Model answer to Your turn 1"},
      "This is common: the special feature of a logo is often small, and small features vanish first. The fix is to make the special feature **bigger**, not to add more."
    ]},
    {h:"One color and reversed in the lab", body:[
      {h:"Your turn 2"},
      {lab:"design", tool:"poster", task:"d1u10-l4-s2", start:"icon-grid", textLabel:"Your brief", t:"Your turn 2: one color and reversed",
       prompt:"Build a mark for Nordlys Yoga on the icon grid, then save a one-color version and a reversed version, and test both at a small size.",
       text:"**One color and reversed.**\n\nIngrid Dahl runs **Nordlys Yoga**, a small yoga studio. “Nordlys” means northern lights in Norwegian. Her brand words are **calm, open, bright**. She needs a mark for the door, the website, mats and a dark-colored T-shirt.\n\nThe lab opens an icon grid of 24 × 24 units. Make sure **Grid** is on.\n\n1. Build a simple mark from **＋ Shape** blocks, such as a few **Arc** shapes like waves of light over a **Line** like the horizon, or a **Circle** with arcs. Keep it inside the safe area. Make the parts about **2 units (40 px)** thick, and leave gaps of at least 2 units between them: thicker parts fill the gaps and turn into a blob. (Thickness stops at 64 px.)\n2. Make every part **one dark color**. Tap **☆ Save** and name it “One color”.\n3. Now make a **reversed** version: add a **Box** that covers the whole square, use **↓ Send backward** until it is behind everything, and make it dark. Change the mark’s parts to white. If a line looks thin in white, make it thicker. Save and name it “Reversed”.\n4. Use **Zoom −** until the square is about 1 cm on your screen, and try the **Squint test**. Does the idea survive in both versions?",
       rubric:["My mark is built from a few simple shapes","The one-color version works without any other color","The reversed version is white on a dark background","No line or gap disappears at about 1 cm","I saved both versions with names","I can say my mark’s idea in one sentence"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {fig:'<svg viewBox="0 0 340 150"><rect class="d-panel" x="20" y="10" width="130" height="130" rx="8" stroke-width="1.5"/><g class="d-ink" stroke-width="7" stroke-linecap="round" fill="none"><path d="M44 108 H126"/><path d="M52 96 A33 33 0 0 1 118 96"/><path d="M68 96 A17 17 0 0 1 102 96"/></g><rect class="d-inkf" x="190" y="10" width="130" height="130" rx="8"/><g class="d-panel" stroke-width="8" stroke-linecap="round" fill="none"><path d="M214 108 H296"/><path d="M222 96 A33 33 0 0 1 288 96"/><path d="M238 96 A17 17 0 0 1 272 96"/></g></svg>', alt:"Two versions of a mark: a horizon line with two curved arcs of light above it, one inside the other. Left: dark lines on a light square. Right: the same mark in light lines on a dark square, with slightly thicker lines.", cap:"A model: one color, and reversed with slightly thicker lines."},
      {ex:"One color, all #1C2A3A, every part 40 px (2 units) thick:\n• the horizon: a Line, ↔ Across, at X 60, Y 340, Width 360, Height 40;\n• the outer arc: an Arc at X 80, Y 100, Width 320, Height 180, Thickness 40;\n• the inner arc: an Arc at X 160, Y 180, Width 160, Height 100, Thickness 40.\nThe gaps between the parts are 2 units, so they stay open when small.\nReversed: a Box at X 0, Y 0, Width 480, Height 480 in #1C2A3A, sent behind everything with ↓ Send backward; the three parts in white, with Thickness 48 (2.4 units) so they don’t look thinner than in the dark version. The gaps shrink a little but stay open.\nAt 1 cm: both still read as light over a horizon.\nConcept: “northern lights rising over the horizon”.", label:"Model answer to Your turn 2"},
      "In the reversed version, the model made the lines a little thicker. White shapes on dark often look thinner than dark shapes on white, so this small change keeps the two versions looking equal."
    ]},
    {h:"What would fail?", body:[
      {h:"Your turn 3"},
      "Look at four invented logos. For each, write the **problem** at small size or in one color, and **one fix**.",
      {fig:'<svg viewBox="0 0 340 210"><g class="d-panel" stroke-width="1.5"><rect x="8" y="8" width="156" height="90" rx="6"/><rect x="176" y="8" width="156" height="90" rx="6"/><rect x="8" y="112" width="156" height="90" rx="6"/><rect x="176" y="112" width="156" height="90" rx="6"/></g><text x="20" y="28" font-weight="bold">1</text><path class="d-ink" d="M66 80 C66 50 86 34 106 34 C106 64 90 80 66 80 Z M72 74 L100 40 M80 64 L74 54 M88 56 L84 44 M90 62 L100 60 M80 70 L92 70" stroke-width="0.8"/><text x="188" y="28" font-weight="bold">2</text><circle class="d-gold" cx="254" cy="54" r="30" stroke-width="2"/><g class="d-softf"><rect x="236" y="44" width="36" height="3"/><rect x="232" y="52" width="44" height="3"/><rect x="238" y="60" width="32" height="3"/></g><text x="20" y="132" font-weight="bold">3</text><g stroke-width="2"><rect class="d-lup" x="50" y="130" width="40" height="40"/><rect class="d-rose" x="76" y="146" width="40" height="40"/></g><text x="188" y="132" font-weight="bold">4</text><g class="d-ink" stroke-width="2.5"><circle cx="230" cy="160" r="8"/><path d="M244 150 h10 v20 h-10 Z"/><path d="M262 170 L270 150 L278 170 Z"/><circle cx="294" cy="160" r="6"/><path d="M226 182 H300 M240 140 L250 136 M286 138 L300 142"/></g></svg>', alt:"Four logos. Logo 1 is a leaf drawn with very thin outlines and veins. Logo 2 is a gold circle with three lines of tiny text inside. Logo 3 is two overlapping squares, one purple and one pink. Their overlap carries the idea. Logo 4 is a cluster of many small parts: a circle, a box, a triangle, a dot and a few short lines.", cap:"Four logos with problems. What would fail, and how would you fix it?"},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ol:[
        "**Thin leaf:** the hairline outline and veins vanish at small size. Fix: a filled leaf shape with one thick vein, or no veins.",
        "**Circle with tiny text:** the words become gray stripes. Fix: remove the text from the circle; put the name next to the mark, and use only the circle with a bold symbol when small.",
        "**Two overlapping squares:** the idea depends on two colors and their overlap. In one color, the overlap disappears. Fix: show the overlap with a gap or a cut line, so the shape carries the idea.",
        "**Many small parts:** at small size it becomes a cluster of dots. Fix: choose the one or two parts that carry the concept and drop the rest."
      ]},
      "If you found these problems, you can now test your own logos the same way before anyone else sees them."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Testing a logo only at full size on a big screen","Test it at its smallest real size"],["Keeping a small special feature","Make the special feature bigger, or choose another"],["Needing color or a gradient for the meaning","Let the shape carry the meaning"],["Using the same line weight for the reversed version without checking","Check it; thicken white lines slightly if needed"],["Squeezing the full logo into a tiny space","Use a simpler version from a responsive set"]]}
    ]},
    {h:"Key words", body:[
      {terms:["logo-reduction","logo-minimum-size","one-color-logo","reversed-logo","responsive-logo","favicon","silhouette"]}
    ]}
   ],
   try:[
    {id:"d1u10-l4-x1", after:0, type:"mcq", q:"Which of these is usually the smallest place a logo appears?", options:[
      {t:"The favicon in a browser tab", ok:true, why:"A favicon can be just 16 × 16 pixels."},
      {t:"A business card handed to a customer", why:"A card is small, but much bigger than a favicon."},
      {t:"A shop sign seen from across the road", why:"Signs are among the largest uses."},
      {t:"A poster", why:"Posters give the logo plenty of space."}
    ]},
    {id:"d1u10-l4-x2", after:1, type:"mcq", q:"Henderson and Cote’s 1998 study of 195 logos found that the best-recognized logos were…", options:[
      {t:"Natural, harmonious and moderately elaborate", ok:true, why:"Not too plain and not too complex, with familiar shapes and parts that fit together."},
      {t:"As plain as possible, such as a single circle", why:"Very plain logos are simple but hard to remember as yours."},
      {t:"Very detailed, so that people can find something new in them each time", why:"Too much detail is hard to recognize and remember."},
      {t:"Always red, because that color is noticed first", why:"The study looked at design characteristics such as naturalness and harmony, not one magic color."}
    ]},
    {id:"d1u10-l4-x3", after:1, type:"mcq", q:"In the 2015 memory study, only 1 of 85 students drew a famous logo correctly. What does this mean for designers?", options:[
      {t:"Make the general shape strong", ok:true, why:"People keep the silhouette and maybe one feature, not the details."},
      {t:"Logos don’t matter, because nobody remembers them", why:"The students knew which logo they were drawing; they forgot its details. So the general shape has to carry the logo."},
      {t:"Logos should have more details to be remembered", why:"The study suggests details are what people forget."},
      {t:"Only famous companies need logos", why:"The study says nothing like this."}
    ]},
    {id:"d1u10-l4-x4", after:2, type:"spot", q:"A designer describes her logo for a bakery. Tap the parts that will fail when the logo is tiny.", ask:"will fail when tiny", parts:[
      "The logo is ",
      {t:"one bold loaf shape", flag:false, why:"A bold, simple shape survives small sizes."},
      " with ",
      {t:"hairline wheat stalks around it", flag:true, why:"Hairlines vanish at small sizes."},
      ", ",
      {t:"the name in heavy capitals", flag:true, why:"At favicon size even heavy capitals are too small to read. That is why the tiny version of a responsive set drops the name."},
      " underneath, and ",
      {t:"the opening year in tiny letters", flag:true, why:"Tiny dates and taglines turn into gray stripes."},
      " inside the loaf. The loaf is ",
      {t:"a dark brown", flag:false, why:"One dark color is fine; it will also work in black."},
      " with ",
      {t:"a soft gradient that shows it is crusty", flag:true, why:"Gradients disappear in one-color printing and blur when small."},
      "."
    ]},
    {id:"d1u10-l4-x5", after:3, type:"mcq", fig:'<svg viewBox="0 0 340 120"><text x="10" y="18" font-weight="bold">A</text><g class="d-ink" stroke-width="2"><circle cx="70" cy="62" r="24"/><circle cx="96" cy="62" r="24"/></g><text x="190" y="18" font-weight="bold">B</text><path class="d-inkf" d="M244 38 A24 24 0 0 0 244 86 Z"/><path class="d-inkf" d="M258 38 A24 24 0 0 1 258 86 Z"/></svg>', alt:"Two logos shown in black only. A is two outlined circles that overlap; the overlap is not marked. B is two solid half circles whose flat sides face each other, with a clear gap between them.", q:"Both logos started as two overlapping colored circles. Here they are printed in black only. Which one still shows its idea, two parts meeting?", options:[
      {t:"A", why:"Without the two colors, the overlap is just two lines crossing."},
      {t:"B", ok:true, why:"Its idea is in the shapes and the gap, so it survives one color."}
    ]},
    {id:"d1u10-l4-x6", after:3, type:"mcq", q:"What is a reversed logo?", options:[
      {t:"The logo in a light color on a dark background", ok:true, why:"For dark photos, dark T-shirts and night-mode screens."},
      {t:"The logo flipped left to right, as in a mirror", why:"Reversed means light on dark, not mirrored."},
      {t:"The logo with the letters in the opposite order", why:"Reversed means light on dark."},
      {t:"An older version of the logo", why:"That would be a previous logo, not a reversed one."}
    ]},
    {id:"d1u10-l4-x7", after:4, type:"order", q:"Put the versions of a responsive logo in order, from the most space to the least.", items:[
      {t:"Full logo: symbol, name and tagline", why:"For signs and large print, where there is room."},
      {t:"Symbol and name, without the tagline", why:"For cards and website headers."},
      {t:"Symbol alone", why:"For profile pictures and stickers."},
      {t:"Simplified symbol", why:"For favicons and other tiny spaces."}
    ]},
    {id:"d1u10-l4-x8", after:2, type:"mcq", fig:'<svg viewBox="0 0 340 100"><text x="10" y="18" font-weight="bold">A</text><g class="d-ink" stroke-width="0.8"><circle cx="60" cy="60" r="14"/><circle cx="100" cy="60" r="14"/><path d="M60 46 V74 M46 60 H74 M50 50 L70 70 M70 50 L50 70 M100 46 V74 M86 60 H114 M90 50 L110 70 M110 50 L90 70 M60 60 L74 38 L100 60 M74 38 H94"/></g><text x="190" y="18" font-weight="bold">B</text><g class="d-ink" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><circle cx="238" cy="62" r="12"/><circle cx="282" cy="62" r="12"/><path d="M238 62 L254 38 L282 62 M254 38 H270"/></g></svg>', alt:"Two small bicycles. A is drawn with very thin lines and many spokes. B is drawn with thick lines, two wheels without spokes and a simple frame.", q:"Which bicycle will still be clear as a 16-pixel favicon?", options:[
      {t:"A", why:"The thin spokes merge into gray blobs at 16 pixels."},
      {t:"B", ok:true, why:"Thick lines and few parts survive the tiny size."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Tab test", how:["Open several websites of small businesses or clubs you know. Look at the tiny icons in the browser tabs.","Which can you recognize? Which are blurry, or just the browser’s default icon?"]},
     {t:"Stamp test", how:["Find a logo printed in one color on a paper bag, a receipt or a stamp.","Does it still work? What did the designer change compared with the full-color version?"]},
     {t:"Reflect", how:["Which detail of your own logos disappeared first when small?","What would you change in your starting Spoke & Chain logo now?"]}
   ], proof:"Your shrink-test photos and a simplified sketch, a one-color and a reversed Nordlys Yoga mark saved in the lab, and your notes on the four logos."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.2 “Visual Elements — Basic Things That Can be Seen”", note:"Optional background. Its parts on shape and form help with simplifying a mark."}],
   sources:[
     {t:"Henderson & Cote (1998), Guidelines for Selecting or Modifying Logos, Journal of Marketing 62(2) (PDF)", url:"https://newion.uwinnipeg.ca/~ssingh5/Lm/logo-guide.pdf"},
     {t:"UCLA: 85 college students tried to draw the Apple logo from memory (Blake, Nazarian & Castel, 2015)", url:"https://www.uclahealth.org/news/release/85-college-students-tried-to-draw-the-apple-logo-from-memory-84-failed"}
   ]
  },
  /* ===================== LESSON 5 · Color and type for a brand ===================== */
  {id:"d1u10-l5", title:"Color and type for a brand", minutes:80,
   hook:{q:"A website says: “Blue means trust, so banks use blue. Choose blue if you want customers to trust you.” How reliable is this advice?", options:["Weak: color meanings are learned and depend on context","Strong: blue always builds trust","Strong, but only for banks"], answer:0,
     reveal:"**Weak.** Unit 4 showed that links between colors and feelings are real but modest, learned, and different between places and situations. Many banks use blue, so a new bank in blue looks like every other bank. A better question is: which color fits the brand words, looks different from the rivals, and works for everyone who must read it? This lesson builds a small brand palette and chooses brand typefaces."},
   goals:[
     "Build a brand palette with clear roles: a main color, accents and neutrals",
     "Choose colors that fit the brand words, differ from rivals and pass contrast checks",
     "Write color codes for screen and print",
     "Choose one or two brand typefaces that fit the brand, cover the needed languages and have the right license"
   ],
   learn:[
    {h:"A small set of colors with jobs", body:[
      {lead:"Unit 4 taught you to build a palette and to give each color a role. A brand palette uses the same skills, for every touchpoint at once."},
      "A **[[brand-palette|brand palette]]** is the short list of colors a business uses everywhere, each with a job. Most small brands need only four to six colors:",
      {table:[["Role","Job","Example (La Ceiba Books)"],["Main color","The color people remember","Deep green"],["Accent","Highlights, buttons, small details","Terracotta"],["Light neutral","Backgrounds, paper","Warm paper"],["Dark neutral","Body text","Near-black ink"]]},
      "These are the [[color-roles|color roles]] from Unit 4. The [[sixty-thirty-ten|60–30–10 idea]] helps here too: lots of neutral, a good amount of the main color, a little accent. A brand that uses its accent everywhere has no accent.",
      {key:"Few colors, used the same way every time, are easier to recognize than many colors used freely."}
    ]},
    {h:"Choosing the main color", body:[
      "Choose the main color with four questions, in this order:",
      {ol:[
        "**The brand words.** Which colors feel calm, playful, traditional or bold to *these* customers? Unit 4 showed that such links are learned and vary between cultures ({{color-across-cultures|color across cultures}}), so ask people from the audience, not a chart on the internet.",
        "**The rivals.** If every rival uses green, green won’t help people tell you apart. Color is one of the fastest ways to recognize a business, so a color that is yours is valuable.",
        "**Readability.** Text in the brand colors must be easy to read. Check contrast (next section).",
        "**Production.** Will the color print well, stitch well, and look similar on screens and paper? Very bright screen colors often look duller in print."
      ]},
      {warn:"Claims such as “red makes people hungry” or “blue builds trust” overstate the evidence ({{color-and-mood|color and mood}}). Use color meanings as one input, and test with real people."},
      "Some businesses become so closely linked to one color that they protect it. In some countries a single color can even be registered as a trademark for certain goods, under strict conditions. Lesson 9 says more about trademarks."
    ]},
    {h:"Contrast and accessibility", body:[
      "Brand colors appear on menus, websites, signs and forms. People must read them, including people with low vision and [[color-vision-deficiency|color vision deficiency]]. Use the rules from {{wcag-color-contrast|Unit 4}}:",
      {list:[
        "Normal text needs a contrast ratio of at least **4.5 : 1** with its background (WCAG level AA).",
        "Large text needs at least **3 : 1**.",
        "Never use color alone to carry a message; add a word or a shape."
      ]},
      "WCAG makes one exception: text that is part of a logo or brand name has no contrast requirement. But a logo that is hard to see is still a weak logo. And the brand’s other text, such as the menu and the website, must pass.",
      {ex:"Deep green #1F4D3A on warm paper #F4EAD5: 8.06 : 1 ✓. Good for body text and headings.\nTerracotta #B5523B on warm paper: 4.15 : 1. ✗ for normal text, ✓ for large text only.\nDarker terracotta #A8432A on warm paper: 5.02 : 1 ✓. Now it works for small text too.\nWarm paper on deep green (reversed): 8.06 : 1 ✓.", label:"Worked example: checking La Ceiba Books’ colors"},
      "A small change in darkness can turn a fail into a pass and still feel like the same color. Save the passing version as the official one."
    ]},
    {h:"Writing the colors down", body:[
      "A brand color must look the same everywhere, so write it down in every system a printer or developer may need:",
      {table:[["Code","Used for"],["HEX, such as #1F4D3A","Websites, apps, the Design Lab"],["RGB, such as 31 77 58","Screens and office software"],["CMYK","Printing on paper"],["A spot color from a color-matching system","Printing one exact ink, such as on signs, bags and stamps"]]},
      "Unit 4 explained [[rgb-color|RGB]], [[cmyk|CMYK]] and [[spot-color|spot colors]]. You don’t need to calculate CMYK values yourself: a printer can match your HEX color, and print-ready values are a topic of Unit 11. What you must do is **choose once and write it down**, so nobody guesses from a photo of a sign.",
      {tip:"Screens and paper never match exactly. Ask for a printed sample before printing many bags or signs."}
    ]},
    {h:"Brand typefaces", body:[
      "A brand also needs one or two **[[brand-typeface|brand typefaces]]**: one for headings and short display text, and often a second one for longer text. You learned to choose and pair typefaces in Unit 5 ({{choosing-typefaces|choosing typefaces}}, [[type-pairing|pairing]]). For a brand, four more checks matter:",
      {ol:[
        "**Personality:** does it fit the brand words? An old-style serif feels bookish and calm; a geometric sans feels clean and modern ({{typeface-personality-guide|type with personality}}).",
        "**Range:** does it have the weights you need, and is the text face readable at small sizes on receipts and phones?",
        "**Languages:** does it cover every [[writing-system|writing system]] the business uses? A bakery whose customers read both English and Arabic needs a type family, or a pair, that covers both scripts well.",
        "**License:** does the [[font-license|license]] allow every use: the logo, print, the website, an app? [[sil-ofl|OFL]] fonts allow all of these. Some commercial licenses charge separately for web, app or logo use."
      ]},
      {ex:"La Ceiba Books (invented, run by Mateo Ríos): brand words curious, warm, unhurried.\nHeadings and logo: EB Garamond, an old-style serif. It feels bookish and calm, and it has a real italic for book titles.\nText, signs and receipts: Open Sans, a humanist sans that stays readable at small sizes.\nBoth are under the SIL Open Font License, so the logo, print and website are all covered.", label:"Worked example"},
      "The logo’s letters may be custom-drawn or changed (lesson 2). The brand typefaces are for everything else, so they must look good next to the logo."
    ]},
    {h:"A palette that isn’t green", body:[
      {h:"Your turn 1"},
      {lab:"design", tool:"color", task:"d1u10-l5-s1", textLabel:"Your brief", t:"Your turn 1: a palette for Baraka Plants",
       prompt:"Build a brand palette for Baraka Plants that fits its brand words but doesn’t look like the green rival plant shops. Check contrast and color vision, then save.",
       text:"**A palette for Baraka Plants.**\n\nAmina Juma’s plant shop, **Baraka Plants**, has the brand words **welcoming, knowledgeable, rooted**. Four rival plant shops nearby all use bright green.\n\n1. Choose a harmony, for example **Analogous** or **Complementary**, and drag the big dot on the wheel to find a **main color** that is not bright green. Think of soil, clay pots, deep water, warm light.\n2. You need 4 to 6 colors: a main color, one accent, a light neutral and a dark neutral. The wheel gives you five. To change one of them to an exact color, tap its swatch and type the code in the code box under **Change color N**; that replaces just that color. **🔓 Lock** the ones you like so they stay when you change the others. (**＋ Add my own colors** doesn’t replace anything: it adds a new swatch next to the five. If you add colors, tap the ones you don’t need and tap **Remove**.)\n3. In the **Contrast checker**, test your dark neutral on your light neutral, and your main color on your light neutral. Aim for 4.5 : 1 or more for text.\n4. Try the **Color-vision simulator**. Can you still tell the main color and the accent apart?\n5. Tap **♥ Save this palette**. Then write down each color’s HEX code and its role.",
       rubric:["My palette has a main color, an accent, a light neutral and a dark neutral","The main color is not the bright green that the rivals use","My dark text color on my light background is at least 4.5 : 1","I checked my colors in the color-vision simulator","I wrote down each color’s HEX code and its role","I saved the palette"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {fig:'<svg viewBox="0 0 340 120"><g stroke-width="1.5"><rect class="d-sage" x="10" y="10" width="120" height="70" rx="6"/><rect class="d-gold" x="140" y="10" width="60" height="70" rx="6"/><rect class="d-rose" x="210" y="10" width="54" height="70" rx="6"/><rect class="d-panel" x="274" y="10" width="56" height="70" rx="6"/></g><text x="70" y="100" text-anchor="middle" class="s">main 60%</text><text x="170" y="100" text-anchor="middle" class="s">accent</text><text x="237" y="100" text-anchor="middle" class="s">clay</text><text x="302" y="100" text-anchor="middle" class="s">paper</text></svg>', alt:"Four color swatches of different widths: a wide main color, a narrower accent, a narrow clay color and a narrow paper color, labeled main 60%, accent, clay and paper.", cap:"Wider swatches show which colors are used most."},
      {ex:"Main color: deep teal #1E5B5B (water, calm). Not the rivals’ bright green, but still natural.\nAccent: marigold #F2C14E (warm light, welcoming), for small highlights only.\nSecond accent: clay #A8432A (pots, soil, rooted).\nLight neutral: warm white #FBF6EE. Dark neutral: ink #2B2B2B.\nContrast: ink on warm white 13.16 : 1 ✓; teal on warm white 7.22 : 1 ✓; marigold text on teal 4.63 : 1 ✓; clay on warm white 5.57 : 1 ✓.\nColor vision: in the simulator, teal and marigold stay clearly different in lightness, so they never depend on hue alone.", label:"Model answer to Your turn 1"},
      "The swatches in the figure are drawn in the course’s own diagram colors, so they look different from the model’s HEX codes. Your own palette can be quite different and still be strong. Check it against the rubric: roles, difference from rivals, and passing contrast."
    ]},
    {h:"Pair the brand type", body:[
      {h:"Your turn 2"},
      {lab:"design", tool:"type", task:"d1u10-l5-s2", textLabel:"Your brief", t:"Your turn 2: brand typefaces for Baraka Plants",
       prompt:"Choose a heading typeface and a text typeface for Baraka Plants in the Pairing bench, and write why they fit.",
       text:"**Brand typefaces for Baraka Plants.**\n\nBrand words: **welcoming, knowledgeable, rooted**. The typefaces will be used on the sign, plant labels, care cards with small text, and the website.\n\n1. Open the **Pairing bench**. Choose a **Heading typeface** and a **Body typeface**. You may tap **🎲 Try a good pair** for ideas, then change one. Read the lab’s comment on your pair.\n2. The Pairing bench has no box for your own words, so test them in the **Type tester**. Choose your heading typeface and type “Plants that stay alive” in the text box. Then choose your body typeface and type a care tip: “Water once a week. Keep out of strong afternoon sun.”\n3. Still in the Type tester, make the body typeface small, about the size of a care card. Is it still easy to read?\n4. Write two sentences: why the heading face fits the brand words, and why the body face works for small care cards.",
       rubric:["I chose a heading typeface and a body typeface","The heading face fits at least two of the brand words","The body face is easy to read at a small size","The two faces look different enough to work as a pair","I wrote why my choice fits"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Heading: Zilla Slab 700. Its sturdy slab serifs feel grounded (rooted) and friendly, not luxury.\nBody: Open Sans 400. A humanist sans with open shapes, easy to read at small sizes on care cards and phones.\nWhy it works as a pair: the slab and the sans are clearly different, but both are plain and warm. Both fonts are under the SIL Open Font License.", label:"Model answer to Your turn 2"},
      "Other good answers include Jost for headings (clean and modern) or Atkinson Hyperlegible for small text (designed for legibility). Choices like Pacifico for care cards would fail: a script face is hard to read small."
    ]},
    {h:"Fix the messy card", body:[
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u10-l5-s3", start:"card-messy", textLabel:"Your brief", t:"Your turn 3: fix the messy card with brand color and type",
       prompt:"Rosa’s business card uses five typefaces and mixed alignments. Fix it with one or two brand typefaces, a small palette and one alignment.",
       text:"**Fix the messy card.**\n\nThis is Spoke & Chain’s card again, made by someone in a hurry. It has five typefaces, three alignments, uneven gaps, and text jammed against the edges.\n\nBrand words for Spoke & Chain: **reliable, friendly, practical**.\n\n1. Make sure **Grid** is on. Choose **one alignment** (left is easiest) and line every block up on the same grid edge.\n2. Use **one or two typefaces** only. Make “Rosa Delgado” or the business name the clear first thing to read.\n3. Choose **two brand colors** with **Custom color**: a dark main color for text and one accent. Check that the text color shows ✓ under **Color** in its settings.\n4. Keep every block inside the margins, and make the gaps between groups equal.\n5. Save.",
       rubric:["The card uses one or two typefaces","Every block lines up with one alignment","Nothing touches the edges of the card","The gaps between groups are even","The most important line is clearly the first thing to read","The text colors pass contrast"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {fig:'<svg viewBox="0 0 340 196"><rect class="d-panel" x="20" y="8" width="300" height="172" rx="4" stroke-width="2"/><path class="d-soft" d="M40 8 V180" stroke-width="1" stroke-dasharray="3 3"/><rect class="d-gold" x="40" y="30" width="34" height="6" stroke-width="0"/><text x="40" y="62" font-weight="bold">Rosa Delgado</text><text x="40" y="82" class="s">Bicycle repair and restoration</text><text x="40" y="130" class="s">Spoke &amp; Chain, 18 Harbor Street</text><text x="40" y="148" class="s">+1 555 0142</text><text x="40" y="166" class="s">rosa@example.com</text></svg>', alt:"A tidy business card. A short accent bar at the top left. Below it, Rosa Delgado in bold, then Bicycle repair and restoration. Lower down, the address, the phone number and the email, each on its own line. Everything lines up on one left edge, shown by a dashed line.", cap:"A model: one left edge, two groups, one accent."},
      {ex:"Typefaces: Inter only, in two weights (700 for the name, 400 for the rest).\nColors: navy #1F3A5F for all text (11.48 : 1 on white ✓); signal yellow #F4B942 for a short accent bar only, never for text, because yellow on white is only 1.77 : 1.\nAlignment: everything flush left on the grid’s first column, 14 pt from the edge.\nGroups: name and job at the top; address, phone and email at the bottom, each on its own line, with the same gap between lines.", label:"Model answer to Your turn 3"},
      "The yellow shows a useful habit: an accent color that fails contrast can still be used for shapes and lines, as long as no text depends on it."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Choosing a color because a chart says it means trust","Start from the brand words, the rivals and real readers"],["Using the same color as every rival","Find a color that is yours"],["Accent color everywhere","Mostly neutrals, some main color, a little accent"],["Light text colors that fail contrast","Check 4.5 : 1 and darken until it passes"],["No written color codes","Write HEX and RGB in one place, and ask the printer for print values"],["A typeface that lacks a needed script or a needed license","Check languages and the license before you commit"]]}
    ]},
    {h:"Key words", body:[
      {terms:["brand-palette","brand-typeface","color-roles","sixty-thirty-ten","spot-color","font-license"]}
    ]}
   ],
   try:[
    {id:"d1u10-l5-x1", after:0, type:"match", q:"Match each color role to its job in a brand palette.", pairs:[["Main color","The color people remember","It appears often, at a good size."],["Accent","Small highlights and buttons","A little goes a long way."],["Light neutral","Backgrounds and paper","Most of the area is often neutral."],["Dark neutral","Body text","It must contrast strongly with the background."]]},
    {id:"d1u10-l5-x2", after:1, type:"mcq", q:"Five cafés on one street all use brown and cream. A new café wants to be recognized. Which choice of main color is strongest?", options:[
      {t:"A color no rival uses, if it fits the brand words", ok:true, why:"Color is a fast way to recognize a business, so a color that is yours helps."},
      {t:"Brown, because coffee is brown and customers expect it", why:"Brown would make the café look like the other five."},
      {t:"Red, because red always makes people hungry", why:"That claim overstates the evidence, and red may not fit the brand words."},
      {t:"A different color on each touchpoint, so it looks exciting", why:"Changing colors makes it harder to recognize."}
    ]},
    {id:"d1u10-l5-x3", after:2, type:"mcq", fig:'<svg viewBox="0 0 340 120"><rect class="d-panel" x="10" y="10" width="150" height="100" rx="6" stroke-width="1.5"/><text x="26" y="50" font-weight="bold">Open daily</text><text x="26" y="74" class="s">8 a.m. to 6 p.m.</text><text x="26" y="96" class="s">4.15 : 1</text><rect class="d-panel" x="180" y="10" width="150" height="100" rx="6" stroke-width="1.5"/><text x="196" y="50" font-weight="bold">Open daily</text><text x="196" y="74" class="s">8 a.m. to 6 p.m.</text><text x="196" y="96" class="s">5.02 : 1</text><text x="85" y="30" text-anchor="middle" font-weight="bold">A</text><text x="255" y="30" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"Two versions of a small sign with the words Open daily, 8 a.m. to 6 p.m. in normal-size text. Version A’s text color has a contrast ratio of 4.15 to 1 with the background. Version B’s has 5.02 to 1.", q:"Both signs use the brand’s terracotta for normal-size text. Which version meets WCAG level AA?", options:[
      {t:"A", why:"4.15 : 1 is below 4.5 : 1, so it passes only for large text."},
      {t:"B", ok:true, why:"5.02 : 1 is above the 4.5 : 1 needed for normal text."}
    ]},
    {id:"d1u10-l5-x4", after:2, type:"mcq", q:"What does WCAG say about the contrast of text inside a logo?", options:[
      {t:"Logo text has no contrast requirement", ok:true, why:"It is an exception, but the brand’s other text, such as menus and websites, must still pass."},
      {t:"Logo text needs at least 7 : 1, the strictest level", why:"WCAG makes logo text an exception; 7 : 1 is the AAA level for normal text."},
      {t:"Logos must always be black on white", why:"There is no such rule."},
      {t:"Logos must use the accent color", why:"WCAG says nothing about brand color roles."}
    ]},
    {id:"d1u10-l5-x5", after:3, type:"mcq", q:"Why should a brand write its colors down as codes?", options:[
      {t:"So nobody has to guess the color", ok:true, why:"Printers, developers and sign makers need exact codes, or each will match a photo differently."},
      {t:"Because colors only exist on screens", why:"Brand colors are used in print too; that is why CMYK and spot values matter."},
      {t:"So the colors can be changed a little every month", why:"Codes keep the colors the same."},
      {t:"Because the law requires color codes", why:"No law requires them; they are a practical tool."}
    ]},
    {id:"d1u10-l5-x6", after:4, type:"sort", q:"A shop’s customers read English and Arabic. Which checks matter when choosing its brand typefaces?", buckets:["Important check","Not a real concern"], items:[
      {t:"The family covers Arabic as well as Latin letters", b:0, why:"Both scripts appear on signs and menus."},
      {t:"The license allows use on the website and in the logo", b:0, why:"Some licenses charge extra for web or logo use."},
      {t:"The text face is readable at small sizes", b:0, why:"Receipts, labels and phones use small text."},
      {t:"The typeface has the most decorative capitals", b:1, why:"Decoration is not a requirement; fit and readability are."},
      {t:"The typeface is the newest one released this year", b:1, why:"Newness says nothing about fit, coverage or license."}
    ]},
    {id:"d1u10-l5-x7", after:4, type:"mcq", q:"A bookshop’s brand words are “curious, warm, unhurried”. Which pair fits best?", options:[
      {t:"An old-style serif for headings, a humanist sans for small text", ok:true, why:"The serif feels bookish and calm; the sans stays readable when small."},
      {t:"A tall display face for everything", why:"A display face is hard to read in long or small text."},
      {t:"A script face for both the headings and the body text", why:"Script is hard to read at small sizes."},
      {t:"A monospace face for the headings and a geometric sans for all the text", why:"Monospace feels technical, not warm or unhurried."}
    ]},
    {id:"d1u10-l5-x8", after:0, type:"mcq", fig:'<svg viewBox="0 0 340 120"><text x="10" y="22" font-weight="bold">A</text><g stroke-width="1.5"><rect class="d-panel" x="34" y="8" width="174" height="34"/><rect class="d-lup" x="208" y="8" width="87" height="34"/><rect class="d-rose" x="295" y="8" width="29" height="34"/></g><text x="10" y="86" font-weight="bold">B</text><g stroke-width="1.5"><rect class="d-panel" x="34" y="72" width="58" height="34"/><rect class="d-lup" x="92" y="72" width="58" height="34"/><rect class="d-rose" x="150" y="72" width="174" height="34"/></g></svg>', alt:"Two bars showing how much of each color a brand uses. Bar A: mostly a light neutral, about a third main color, and a small accent at the end. Bar B: small parts of neutral and main color, and more than half accent.", q:"Each bar shows how much of the page each brand color covers. Which brand uses its accent as an accent?", options:[
      {t:"A", ok:true, why:"A little accent stands out because the rest is neutral and main color, close to 60–30–10."},
      {t:"B", why:"When the accent covers more than half, it is no longer an accent; nothing stands out."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Color survey", how:["Pick one kind of business, such as dentists, cafés or gyms, and look at five near you or online.","Write down each one’s main color. Is one color used by most of them? Which color would stand out?"]},
     {t:"Check a real menu", how:["Find a printed or online menu from a small place you like.","Are its colors readable? Does it use the same typefaces as its sign and website?"]},
     {t:"Reflect", how:["Which part of your starting Spoke & Chain card would change after this lesson?","Did any color you liked fail the contrast check?"]}
   ], proof:"A saved palette for Baraka Plants with codes and roles, a heading and body pair with your reasons, and a fixed Spoke & Chain card saved in the lab."},
   read:[{book:"gdppf", where:"Chapter 4, Section 4.2 “Colour Science”", note:"Optional background on how color works on screens and in print."}],
   sources:[
     {t:"W3C: Understanding Success Criterion 1.4.3 Contrast (Minimum), including the logotype exception", url:"https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html"},
     {t:"SIL Open Font License: FAQ", url:"https://openfontlicense.org/ofl-faq/"}
   ]
  },
  /* ===================== LESSON 6 · The identity system ===================== */
  {id:"d1u10-l6", title:"The identity system", minutes:80,
   hook:{q:"A juice bar’s logo is used on a wide sign, a round cup, a tall banner and a tiny app icon. Should it look exactly the same in all four places?", options:["No: it needs a few planned versions that come from one idea","Yes: any change weakens the brand","No: each place should get a new design"], answer:0,
     reveal:"**A few planned versions from one idea.** A wide sign needs the symbol beside the name; a tall banner needs them stacked; an app icon needs the symbol alone. These versions, together with the colors, type, patterns, pictures and words, form an **identity system**: a kit of parts with rules. This lesson builds one."},
   goals:[
     "Describe the parts of an identity system",
     "Make horizontal and stacked lockups and a submark",
     "Create a graphic device or pattern from a logo",
     "Describe a brand’s picture style and voice, and spot things that break the system"
   ],
   learn:[
    {h:"A kit of parts", body:[
      {lead:"A logo alone can’t fill a menu, a website or a shop window. The rest comes from the system around it."},
      "An **[[identity-system|identity system]]** is a set of parts that work together, with rules for using them. A small business needs only a few parts, but each one should be decided once and then repeated.",
      {fig:'<svg viewBox="0 0 340 246"><g class="d-panel" stroke-width="1.5"><rect x="6" y="6" width="160" height="72" rx="6"/><rect x="174" y="6" width="160" height="72" rx="6"/><rect x="6" y="86" width="160" height="72" rx="6"/><rect x="174" y="86" width="160" height="72" rx="6"/><rect x="6" y="166" width="160" height="72" rx="6"/><rect x="174" y="166" width="160" height="72" rx="6"/></g><text x="16" y="24" class="s">Logo versions</text><circle class="d-rose" cx="34" cy="52" r="12" stroke-width="2.5"/><text x="52" y="57" font-weight="bold" letter-spacing="1">ANAR</text><circle class="d-rose" cx="140" cy="52" r="12" stroke-width="2.5"/><text x="184" y="24" class="s">Colors</text><g stroke-width="1.5"><rect class="d-rose" x="186" y="34" width="44" height="32"/><rect class="d-gold" x="234" y="34" width="30" height="32"/><rect class="d-sage" x="268" y="34" width="22" height="32"/><rect class="d-panel" x="294" y="34" width="30" height="32"/></g><text x="16" y="104" class="s">Typefaces</text><text transform="translate(18 140) scale(1.8)" font-weight="bold">Aa</text><text x="84" y="138" class="s">Aa text</text><text x="184" y="104" class="s">Graphic device</text><g class="d-rose" stroke-width="1"><circle cx="200" cy="126" r="5"/><circle cx="218" cy="126" r="5"/><circle cx="236" cy="126" r="5"/><circle cx="254" cy="126" r="5"/><circle cx="209" cy="142" r="5"/><circle cx="227" cy="142" r="5"/><circle cx="245" cy="142" r="5"/><circle cx="263" cy="142" r="5"/></g><text x="16" y="184" class="s">Picture style</text><rect class="d-gold" x="18" y="192" width="60" height="38" rx="3" stroke-width="1.5"/><circle class="d-rose" cx="48" cy="212" r="10" stroke-width="2"/><rect class="d-gold" x="88" y="192" width="60" height="38" rx="3" stroke-width="1.5"/><circle class="d-rose" cx="118" cy="212" r="10" stroke-width="2"/><text x="184" y="184" class="s">Voice</text><path class="d-panel" d="M188 194 H320 V222 H214 L204 232 V222 H188 Z" stroke-width="1.5"/><text x="196" y="213" class="s">Fresh, fast, kind.</text></svg>', alt:"Six tiles of one identity system for Anar Juice Bar. Logo versions: the pomegranate with ANAR, and the pomegranate alone. Colors: four swatches. Typefaces: a large Aa and a small Aa text. Graphic device: rows of small seed circles. Picture style: two photos with the same warm background and a round fruit. Voice: a speech bubble that says Fresh, fast, kind.", cap:"One identity system, six parts. Each is decided once and reused."},
      {table:[["Part","What it includes"],["Logo versions","Full logo, other lockups, the symbol alone, one-color and reversed versions"],["Colors","The brand palette with roles and codes (lesson 5)"],["Typefaces","One or two families, with sizes for headings and text"],["Graphic device","A shape or pattern taken from the logo"],["Pictures","How photos, illustrations and icons look"],["Voice","How the business writes and speaks"]]},
      "In the early 1960s, a team led by the designer Otl Aicher at the Ulm School of Design built a famous system for the German airline Lufthansa around its existing crane symbol: the crane in a circle, yellow and dark blue, one typeface and strict layout rules for everything from planes to tickets. Your system can be much smaller. The idea is the same: decide, then repeat."
    ]},
    {h:"Lockups and submarks", body:[
      "A **[[logo-lockup|lockup]]** is a fixed arrangement of the symbol and the name, with set sizes and spaces between them. Most identities have at least two:",
      {fig:'<svg viewBox="0 0 340 214"><g class="d-panel" stroke-width="1.5"><rect x="6" y="6" width="200" height="74" rx="6"/><rect x="216" y="6" width="118" height="128" rx="6"/><rect x="6" y="92" width="96" height="96" rx="6"/><rect x="116" y="112" width="56" height="56" rx="28"/></g><path class="d-sage" d="M22 66 C22 38 42 24 56 24 C56 50 42 66 22 66 Z" stroke-width="2.5"/><path class="d-ink" d="M26 62 L52 30" stroke-width="1.5"/><text x="66" y="44" font-weight="bold">baraka</text><text x="66" y="64" class="s" letter-spacing="2">PLANTS</text><path class="d-sage" d="M254 74 C254 44 276 28 292 28 C292 58 276 74 254 74 Z" stroke-width="2.5"/><path class="d-ink" d="M258 70 L288 32" stroke-width="1.5"/><text x="275" y="100" text-anchor="middle" font-weight="bold">baraka</text><text x="275" y="120" text-anchor="middle" class="s" letter-spacing="2">PLANTS</text><path class="d-sage" d="M30 172 C30 130 60 110 80 110 C80 150 60 172 30 172 Z" stroke-width="3"/><path class="d-ink" d="M36 166 L74 116" stroke-width="2"/><path class="d-sage" d="M130 156 C130 136 144 126 156 126 C156 146 144 156 130 156 Z" stroke-width="2.5"/><text x="106" y="208" text-anchor="middle" class="s">Horizontal · stacked · submark · tiny</text></svg>', alt:"Four versions of the Baraka Plants logo. Horizontal: a leaf to the left of baraka, with PLANTS below the word. Stacked: the leaf above the words. Submark: the leaf alone in a square. Tiny: a simpler leaf without the vein, in a circle.", cap:"The same leaf and name in four planned versions."},
      {list:[
        "**Horizontal lockup:** symbol beside the name, for wide spaces such as signs, website headers and receipts.",
        "**Stacked lockup:** symbol above the name, for tall or square spaces such as cups, banners and social posts.",
        "**[[submark|Submark]]:** the symbol alone, or a short form such as initials, for profile pictures, stickers and stamps.",
        "**Tiny version:** an even simpler symbol for favicons, from the [[responsive-logo|responsive set]] in lesson 4."
      ]},
      "Every lockup is drawn once, carefully, and saved as a file. Nobody rebuilds it from parts each time. That is how the space between the symbol and the name stays the same everywhere."
    ]},
    {h:"A graphic device", body:[
      "A **[[graphic-device|graphic device]]** is a shape, line or pattern taken from the logo and used on its own across the materials: a band of color, a frame, a repeated motif. It lets the brand be recognized even where the logo is not shown, for example on the inside of a bag or the back of a menu.",
      {fig:'<svg viewBox="0 0 340 170"><rect class="d-panel" x="6" y="6" width="150" height="158" rx="6" stroke-width="1.5"/><g class="d-rose" stroke-width="1"><circle cx="26" cy="26" r="6"/><circle cx="50" cy="26" r="6"/><circle cx="74" cy="26" r="6"/><circle cx="98" cy="26" r="6"/><circle cx="122" cy="26" r="6"/><circle cx="38" cy="46" r="6"/><circle cx="62" cy="46" r="6"/><circle cx="86" cy="46" r="6"/><circle cx="110" cy="46" r="6"/><circle cx="134" cy="46" r="6"/></g><text x="81" y="100" text-anchor="middle" font-weight="bold" letter-spacing="2">MENU</text><text x="81" y="124" text-anchor="middle" class="s">Seed band at the top</text><rect class="d-panel" x="184" y="6" width="150" height="158" rx="6" stroke-width="1.5"/><path class="d-rose" d="M200 30 L206 18 L214 28 L222 18 L228 30" stroke-width="2.5" stroke-linejoin="round"/><path class="d-rose" d="M290 140 L296 152 L304 142 L312 152 L318 140" stroke-width="2.5" stroke-linejoin="round"/><text x="259" y="92" text-anchor="middle" font-weight="bold">Gift card</text><text x="259" y="114" text-anchor="middle" class="s">Crown corners</text></svg>', alt:"Two items for Anar Juice Bar. A menu with a band of small seed circles across the top. A gift card with the small crown shape from the logo in two opposite corners.", cap:"Two graphic devices from one logo: the pomegranate’s seeds, and its crown."},
      "Good devices are simple, flexible and clearly from **this** logo. Don’t use them everywhere: one device on a menu is a signature; ten are wallpaper."
    ]},
    {h:"Pictures that match", body:[
      "Photos, illustrations and icons are part of the system too. Decide a few rules so that pictures from different people still look like one brand:",
      {list:[
        "**Photos:** the same kind of light, similar colors, a consistent angle, and real people and real products. Unit 8 covered composition and {{representing-people|fair representation of people}}.",
        "**Illustrations:** one style: line or solid, one line weight, the brand colors.",
        "**Icons:** one family, drawn with the rules from Unit 9 ({{consistent-icon-sets|consistent icon sets}})."
      ]},
      {ex:"Photo rules for Anar Juice Bar.\n• Daylight, warm, never dark or moody.\n• Fruit and drinks close up, on the shop’s clay-colored counter.\n• Hands and real customers, of many ages and backgrounds, with permission.\n• No stock photos of models drinking juice.", label:"Example of picture rules"}
    ]},
    {h:"How the brand sounds", body:[
      "A **[[brand-voice|brand voice]]** is how a business writes and speaks: its words, its tone, how formal it is. The same message can sound very different.",
      {table:[["Message","Formal voice","Anar’s voice: fresh, fast, kind"],["Order ready","Your order is now available for collection.","Your juice is ready. Enjoy!"],["Closed","The premises will be closed on public holidays.","We’re closed on holidays. See you the next day!"],["Sorry","We apologize for any inconvenience caused.","Sorry, we ran out of mango today."]]},
      "Write down three or four voice rules, with examples, such as: “short sentences”, “talk to one person”, “say sorry plainly”, “no exclamation marks in serious messages”. Voice matters for accessibility too: plain words help everyone."
    ]},
    {h:"Systems that move", body:[
      "Some identities change on purpose. A **[[flexible-identity|flexible identity]]** keeps some parts fixed and lets others vary inside rules. A festival might keep its logo shape and typeface but change the color every year. A search engine changes its homepage logo for special days but keeps its name and colors recognizable.",
      {ex:"Fixed: the Nami waves, the wordmark, the deep blue, the typeface.\nFlexible: the color of the second wave changes with the season: green in spring, yellow in summer, orange in autumn, light blue in winter, always from a set list.\nRule: only the second wave changes, and only to the four set colors.", label:"Example: a flexible rule for Nami Swim School"},
      {key:"Flexible doesn’t mean free. A flexible identity needs more rules, not fewer."}
    ]},
    {h:"What breaks the system?", body:[
      {h:"Your turn 1"},
      "Here are six things Anar Juice Bar made last month. Its system: the pomegranate logo, rose and gold colors, one rounded sans typeface, warm daylight photos, a seed-dot pattern, and a fresh, fast, kind voice.",
      {ol:[
        "A cup with the stacked lockup and a band of seed dots.",
        "A price list on the wall in a tall, narrow display typeface that the shop doesn’t use anywhere else.",
        "A social post with a dark, moody stock photo of a model holding a green smoothie.",
        "A loyalty card with the submark and the words “Ten juices, the eleventh is on us.”",
        "A sign on the door: “Customers are advised that the premises will close at 18:00.”",
        "A sticker with the pomegranate stretched wider so it fits a long label."
      ]},
      "For each, write **fits** or **breaks**, and say which part of the system it breaks. Answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ol:[
        "**Fits.** The stacked lockup suits a cup, and the seed dots are the graphic device.",
        "**Breaks: type.** A display face that appears nowhere else looks like another shop. Use the brand typeface.",
        "**Breaks: pictures.** Dark, moody and stock photography go against the picture rules: warm daylight, real fruit and real customers.",
        "**Fits.** The submark suits a small card, and the words are in the brand voice.",
        "**Breaks: voice.** It is stiff and formal. In the brand voice: “We close at 6 p.m. See you tomorrow!”",
        "**Breaks: logo.** A logo must never be stretched. For a long label, use the horizontal lockup instead."
      ]},
      "Notice that three of the four breaks are not about the logo at all. Most systems break in the type, the pictures and the words. That is why lesson 7 writes the rules down."
    ]},
    {h:"Lockups in the lab", body:[
      {h:"Your turn 2"},
      {lab:"design", tool:"poster", task:"d1u10-l6-s2", start:"poster-blank", textLabel:"Your brief", t:"Your turn 2: lockups and a submark for Baraka Plants",
       prompt:"Build a horizontal lockup, a stacked lockup and a submark for Baraka Plants on one A4 page, using the same symbol, colors and typeface.",
       text:"**Lockups and a submark for Baraka Plants.**\n\nUse your palette and typefaces for Baraka Plants from lesson 5 (or deep teal #1E5B5B, clay #A8432A and Zilla Slab). Make sure **Grid** is on.\n\n1. **Horizontal lockup** near the top: a symbol, such as the **Leaf** symbol or a leaf built from shapes, with the words “baraka” and “PLANTS” to its right.\n2. **Stacked lockup** in the middle: the same symbol above the same words, centered.\n3. **Submark** at the bottom: the symbol alone, inside a **Circle** if you like.\n4. Keep the **same gap** between symbol and words in both lockups. Measure it in grid units or with the **Position X** and **Position Y** boxes.\n5. Select the symbol in one lockup and use **⧉ Duplicate** to make the others, so they are exactly the same. Save.",
       rubric:["I made a horizontal lockup, a stacked lockup and a submark","All three use the same symbol, colors and typeface","The gap between symbol and words is the same in both lockups","The words are easy to read in both lockups","The submark is clear on its own","I saved my page in the lab"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Colors: deep teal #1E5B5B and clay #A8432A on the white A4 page. Sizes are in points. Set **Line height** to 1.10 on every text block: at the usual 1.45, a 40 pt line is 58 pt tall and runs into the line below.\nHorizontal lockup: the Leaf symbol, Size 64, teal, at X 72, Y 80. “baraka” in Zilla Slab 700, Size 40, teal, at X 148, Y 76, Width 200. “PLANTS” in Zilla Slab 400, Size 14, Tracking 300, clay, at X 150, Y 126, Width 200. The gap between the leaf and the words is 12 pt, one grid gutter.\nStacked lockup: the leaf (⧉ Duplicate the first one, then type its position) at X 266, Y 260. “baraka” with Center alignment at X 198, Y 336, Width 200; “PLANTS”, Center, at X 198, Y 386, Width 200. Again a 12 pt gap, now between the leaf and “baraka”.\nSubmark: a teal Circle at X 234, Y 500, Width 128, Height 128, and a white Leaf, Size 64, at X 266, Y 532 (reversed). Clear even at the smallest zoom.\nCheck: no red dashed outlines, and each word stays on one line.", label:"Model answer to Your turn 2"},
      "The **⧉ Duplicate** step matters. A symbol rebuilt by hand always ends up a little different, and small differences make a system look careless."
    ]},
    {h:"A pattern from the mark", body:[
      {h:"Your turn 3"},
      "Make a graphic device for Baraka Plants: a simple pattern built from your symbol. Use **ibisPaint X** or paper.",
      {list:[
        "**In ibisPaint X:** make a new square canvas. On one layer, draw your leaf (or one part of it, such as the vein) as a simple filled shape in your main color. In the layer window, duplicate the layer several times. To move or turn a copy, select its layer and use the **Transform** tool (in the tools menu): drag inside the box to move it, and drag the round handle to turn it. Put the copies in neat rows, and turn every second one. If your version of the app looks different, look for the duplicate option in the layer menu and for Transform in the tools menu.",
        "**On paper:** draw a grid of light pencil squares and repeat one small shape from your mark in every square, turning every second one.",
        "Then sketch a tote bag or a paper bag, and use the pattern as a band across it. Photograph or export the result."
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {fig:'<svg viewBox="0 0 340 170"><rect class="d-panel" x="100" y="20" width="140" height="144" rx="4" stroke-width="2"/><path class="d-ink" d="M140 20 C140 2 200 2 200 20" stroke-width="3"/><rect class="d-sage" x="100" y="40" width="140" height="34" stroke-width="1.5"/><g class="d-ink" stroke-width="2" stroke-linecap="round"><path d="M112 68 L124 46"/><path d="M134 46 L146 68"/><path d="M156 68 L168 46"/><path d="M178 46 L190 68"/><path d="M200 68 L212 46"/><path d="M222 46 L234 68"/></g><path class="d-sage" d="M150 140 C150 116 168 104 180 104 C180 128 168 140 150 140 Z" stroke-width="2.5"/><text x="170" y="156" text-anchor="middle" class="s">baraka</text></svg>', alt:"A paper bag with a band near the top made of short slanted lines that lean left and right in turn, like leaf veins. Lower down, a small leaf and the word baraka.", cap:"A model: the leaf’s vein repeated as a band, turning every second one."},
      {ex:"Device: the straight vein from the leaf symbol, as a short thick line, repeated in a row and turned every second time, so it looks like leaves along a stem.\nUse: a band across the top of paper bags and plant labels, and as a thin border on the website.\nRule: always in the main color or in white on the main color; never behind text.", label:"Model answer to Your turn 3"},
      "A simple part of the mark makes the best device. The full leaf repeated would look busy; one vein is quiet but still clearly from Baraka."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["One logo version forced into every space","Plan horizontal, stacked and submark versions"],["Rebuilding lockups by hand each time","Draw them once and reuse the files"],["Stretching a logo to fit","Choose the lockup that fits the space"],["Using any photo or any font “just this once”","Follow the picture and type rules every time"],["No rules for the words","Write three or four voice rules with examples"]]}
    ]},
    {h:"Key words", body:[
      {terms:["identity-system","logo-lockup","submark","graphic-device","brand-voice","flexible-identity"]}
    ]}
   ],
   try:[
    {id:"d1u10-l6-x1", after:0, type:"match", q:"Match each part of an identity system to an example.", pairs:[["Logo versions","A horizontal lockup and a submark","Planned versions for different spaces."],["Graphic device","A band of seed dots on a menu","A shape from the logo used on its own."],["Picture style","Warm daylight photos of real fruit","Rules that make photos look like one brand."],["Voice","“Your juice is ready. Enjoy!”","How the brand writes."]]},
    {id:"d1u10-l6-x2", after:1, type:"mcq", fig:'<svg viewBox="0 0 340 130"><rect class="d-panel" x="150" y="6" width="40" height="118" rx="3" stroke-width="2"/><text x="210" y="60" class="s">a tall, narrow</text><text x="210" y="78" class="s">banner</text></svg>', alt:"A tall, narrow empty banner shape.", q:"Which version of the logo fits this tall, narrow banner best?", options:[
      {t:"The stacked lockup", ok:true, why:"Symbol above the name suits tall spaces."},
      {t:"The horizontal lockup, made very small", why:"It would have to shrink until the name is hard to read."},
      {t:"The horizontal lockup, stretched taller to fill the banner", why:"Logos must never be stretched."},
      {t:"No logo, only the brand color", why:"The banner should show who it is from."}
    ]},
    {id:"d1u10-l6-x3", after:1, type:"mcq", q:"What is a submark?", options:[
      {t:"A short version, such as the symbol alone", ok:true, why:"It is used where the full lockup won’t fit: profile pictures, stickers, stamps."},
      {t:"An old logo that the business no longer uses", why:"That is a previous logo."},
      {t:"A mark that only staff may see", why:"Submarks are public; they are just smaller versions."},
      {t:"The logo printed under the main text of a page as a watermark", why:"A submark is a short version of the logo, used where space is small."}
    ]},
    {id:"d1u10-l6-x4", after:2, type:"mcq", q:"Which is the best graphic device for Hoshi Bakery, whose logo is a round loaf with a small star?", options:[
      {t:"The small star, repeated as a pattern", ok:true, why:"It comes from the logo, it is simple, and it can be used without the full logo."},
      {t:"A photo of wheat fields", why:"That is a picture, not a shape from the logo, and every bakery uses wheat."},
      {t:"A new symbol of a rolling pin", why:"A device should come from the existing logo, not add a new symbol."},
      {t:"The full logo, very large, on every surface", why:"That is the logo, not a device, and repeating it everywhere becomes wallpaper."}
    ]},
    {id:"d1u10-l6-x5", after:4, type:"mcq", q:"Anar’s voice is “fresh, fast, kind”. Which message fits it?", options:[
      {t:"“Sorry, we’re out of mango today. Try the peach?”", ok:true, why:"Short, friendly, and it offers help."},
      {t:"“Mango is currently unavailable due to supply issues.”", why:"Correct, but formal and cold."},
      {t:"“NO MANGO!!!”", why:"Fast, but not kind, and capitals sound like shouting."},
      {t:"“We regret to inform customers that mango cannot be supplied.”", why:"Much too formal for this brand."}
    ]},
    {id:"d1u10-l6-x6", after:5, type:"mcq", q:"A festival changes the color of its logo every year. What makes this a flexible identity rather than a messy one?", options:[
      {t:"Rules say what changes and what stays fixed", ok:true, why:"Shape and typeface stay fixed; color changes inside set rules."},
      {t:"The designer chooses a new logo shape each year", why:"If the shape changes freely, there is no system to recognize."},
      {t:"The colors are chosen at random by volunteers", why:"Random choices without rules break the system."},
      {t:"Nothing stays the same from year to year", why:"Then people can’t recognize it."}
    ]},
    {id:"d1u10-l6-x7", after:3, type:"spot", q:"Here are Baraka Plants’ notes for new photos. Tap the notes that break its picture rules: real plants and people, daylight, warm and natural.", ask:"break the picture rules", parts:[
      {t:"Plants on the shop’s wooden table, in daylight", flag:false, why:"Real products, daylight, natural setting."},
      " · ",
      {t:"Amina’s hands repotting a plant", flag:false, why:"Real people at work fit the rules."},
      " · ",
      {t:"A stock photo of a jungle at night", flag:true, why:"Stock, dark, and not the shop’s own plants."},
      " · ",
      {t:"A customer (with permission) holding her first plant", flag:false, why:"Real customers, with permission, fit the rules."},
      " · ",
      {t:"Plants under purple neon light with heavy filters", flag:true, why:"Heavy filters and neon go against warm and natural."}
    ]},
    {id:"d1u10-l6-x8", after:2, type:"mcq", fig:'<svg viewBox="0 0 340 150"><text x="10" y="18" font-weight="bold">A</text><rect class="d-panel" x="20" y="26" width="120" height="118" rx="4" stroke-width="1.5"/><g class="d-rose" stroke-width="1"><circle cx="36" cy="40" r="5"/><circle cx="54" cy="40" r="5"/><circle cx="72" cy="40" r="5"/><circle cx="90" cy="40" r="5"/><circle cx="108" cy="40" r="5"/><circle cx="126" cy="40" r="5"/></g><g class="d-softf"><rect x="34" y="68" width="80" height="6"/><rect x="34" y="84" width="92" height="6"/><rect x="34" y="100" width="70" height="6"/><rect x="34" y="116" width="86" height="6"/></g><text x="190" y="18" font-weight="bold">B</text><rect class="d-panel" x="200" y="26" width="120" height="118" rx="4" stroke-width="1.5"/><g class="d-rose" stroke-width="1"><circle cx="216" cy="40" r="5"/><circle cx="240" cy="52" r="5"/><circle cx="264" cy="40" r="5"/><circle cx="288" cy="56" r="5"/><circle cx="306" cy="76" r="5"/><circle cx="222" cy="88" r="5"/><circle cx="252" cy="96" r="5"/><circle cx="282" cy="104" r="5"/><circle cx="230" cy="124" r="5"/><circle cx="270" cy="130" r="5"/><circle cx="300" cy="120" r="5"/></g><g class="d-softf"><rect x="214" y="68" width="80" height="6"/><rect x="214" y="84" width="92" height="6"/><rect x="214" y="100" width="70" height="6"/><rect x="214" y="116" width="86" height="6"/></g></svg>', alt:"Two menus. In A, a neat row of seed dots runs across the top and the lines of text below are clear. In B, seed dots are scattered all over the menu, behind and between the lines of text.", q:"Which menu uses Anar’s seed-dot device well?", options:[
      {t:"A", ok:true, why:"One band of dots works as a signature and leaves the text easy to read."},
      {t:"B", why:"Dots everywhere become wallpaper, and the ones behind the text make it harder to read."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Find a system", how:["Choose a business you see often, such as a transport company, a supermarket or a library.","Find its logo versions, its colors, a graphic device and its voice. Which part do you recognize even without the logo?"]},
     {t:"Voice swap", how:["Take one formal notice at home, work or school, such as “Please be advised…”.","Rewrite it in a friendly, plain voice. Which version would people read?"]},
     {t:"Reflect", how:["Which part of a system did you never notice before?","Which lockup would Spoke & Chain need most?"]}
   ], proof:"Your notes on Anar’s six items, three Baraka Plants versions saved in the lab, and a pattern on a bag sketch."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.4 “Organizational Principles”", note:"Optional background on grids and consistent structure, which identity systems rely on."}],
   sources:[
     {t:"Lars Müller Publishers: Lufthansa and Graphic Design (Otl Aicher and Gruppe E5, Ulm, 1962–63)", url:"https://www.lars-mueller-publishers.com/a505lufthansa-und-graphic-design"}
   ]
  },
  /* ===================== LESSON 7 · A simple brand guide ===================== */
  {id:"d1u10-l7", title:"A simple brand guide", minutes:70,
   hook:{q:"Amina’s nephew makes a flyer for Baraka Plants. He stretches the logo to fit, picks a bright green from a photo, and uses a font he likes. Whose fault is it?", options:["Mostly the missing rules: nobody told him how","Only the nephew’s","Nobody’s: flyers don’t matter"], answer:0,
     reveal:"**Mostly the missing rules.** People use a logo the way they think is right. If there is no short guide that shows the right versions, colors and fonts, each person guesses, and the identity slowly falls apart. This lesson writes that guide, on one page."},
   goals:[
     "List what a brand guide usually contains",
     "Set a clear space and a minimum size for a logo",
     "Show common logo misuse with clear do and don’t examples",
     "Make the first half of a one-page brand guide: logo versions, clear space and minimum size"
   ],
   learn:[
    {h:"Rules that travel", body:[
      {lead:"An identity is used by many hands: printers, sign makers, staff, friends, volunteers. A guide lets the rules travel without you."},
      "A **[[brand-guidelines|brand guide]]** (also called brand guidelines, a style guide or a brand book) is a document that explains how to use an identity. Large organizations publish guides of a hundred pages. A small business can start with one page.",
      "Some guides became famous design documents. The **New York City Transit Authority Graphics Standards Manual** of 1970, by Massimo Vignelli and Bob Noorda of the firm Unimark International, set the rules for the subway’s signs: one typeface, a color for each line, and exact layouts. **NASA’s Graphics Standards Manual** of 1976 explained how to use its red, curving “worm” logotype, designed by the firm of Richard Danne and Bruce Blackburn and introduced in 1975, on everything from letterheads to spacecraft. Both were reprinted as books in the 2010s, because designers still study them.",
      "Your guide doesn’t need to be beautiful. It needs to be clear enough that someone who has never met you uses the logo correctly."
    ]},
    {h:"What goes in a guide", body:[
      "Most brand guides contain the same parts, in roughly this order. A one-page guide keeps the first six and a short version of the rest.",
      {table:[["Part","What it says"],["Logo versions","Which lockups exist and where to use each one"],["Clear space","How much empty space to keep around the logo"],["Minimum size","The smallest size for print and for screens"],["Colors","Each color’s role, with HEX, RGB and print values"],["Typefaces","Which fonts, for headings and text, and where to get them"],["Misuse","What never to do, with pictures"],["Graphic device and pictures","How to use the pattern; photo and icon rules"],["Voice","A few rules with examples"],["Templates and contact","Ready-made files, and who to ask"]]},
      {tip:"Show, don’t only tell. A small picture of each rule is faster to understand than a sentence, and it works for readers of any language."}
    ]},
    {h:"Clear space and minimum size", body:[
      "**[[clear-space|Clear space]]** (also called the exclusion zone) is the empty area that must stay around the logo. No text, edge or picture may enter it. It keeps the logo easy to see.",
      {fig:'<svg viewBox="0 0 340 170"><rect class="d-soft" x="60" y="20" width="220" height="110" stroke-width="1.5" stroke-dasharray="5 4"/><rect class="d-panel" x="96" y="50" width="148" height="50" stroke-width="1"/><path class="d-sage" d="M100 96 C100 70 118 54 132 54 C132 80 118 96 100 96 Z" stroke-width="2.5"/><text x="140" y="76" font-weight="bold">baraka</text><text x="140" y="94" class="s" letter-spacing="2">PLANTS</text><path class="d-ink" d="M96 36 H132 M96 32 V40 M132 32 V40" stroke-width="1.5"/><text x="114" y="30" text-anchor="middle" class="s">x</text><path class="d-ink" d="M66 75 H96 M66 71 V79" stroke-width="1.5"/><text x="74" y="70" class="s">x</text><text x="170" y="156" text-anchor="middle" class="s">x = the width of the leaf</text></svg>', alt:"The Baraka Plants horizontal lockup inside a dashed rectangle. Arrows show that the space between the logo and the dashed line, on every side, equals x, the width of the leaf.", cap:"Clear space measured with a part of the logo itself."},
      "Guides usually measure clear space with **a part of the logo**, such as the width of the symbol or the height of one letter. That way the rule works at every size: a big sign gets a big clear space, a small card a small one.",
      "The **[[logo-minimum-size|minimum size]]** comes from the reduction test in lesson 4. Give two numbers: one for print (in millimeters or inches) and one for screens (in pixels). Below that size, use the submark or the tiny version instead.",
      {ex:"Clear space: keep space equal to the width of the leaf (x) on all sides.\nMinimum size, horizontal lockup: 30 mm wide in print, 120 px on screen.\nMinimum size, submark: 8 mm in print, 24 px on screen. Smaller than this, use the favicon version.", label:"Worked example: Baraka Plants"}
    ]},
    {h:"Don’ts, with pictures", body:[
      "The **misuse** part shows the mistakes people make most. **[[logo-misuse|Logo misuse]]** means any change to the logo that the guide doesn’t allow. Show each one crossed out, next to the correct version.",
      {fig:'<svg viewBox="0 0 340 220"><g class="d-panel" stroke-width="1.5"><rect x="6" y="6" width="104" height="90" rx="6"/><rect x="118" y="6" width="104" height="90" rx="6"/><rect x="230" y="6" width="104" height="90" rx="6"/><rect x="6" y="118" width="104" height="90" rx="6"/><rect x="118" y="118" width="104" height="90" rx="6"/><rect x="230" y="118" width="104" height="90" rx="6"/></g><path class="d-sage" d="M34 76 C34 48 52 34 66 34 C66 62 52 76 34 76 Z" stroke-width="2.5"/><text x="58" y="90" text-anchor="middle" class="s">✓ correct</text><path class="d-sage" d="M130 70 C130 50 172 40 206 40 C206 60 172 70 130 70 Z" stroke-width="2.5"/><text x="170" y="90" text-anchor="middle" class="s">✗ stretched</text><path class="d-rose" d="M258 76 C258 48 276 34 290 34 C290 62 276 76 258 76 Z" stroke-width="2.5"/><text x="282" y="90" text-anchor="middle" class="s">✗ recolored</text><path class="d-softf" d="M40 192 C40 164 58 150 72 150 C72 178 58 192 40 192 Z"/><path class="d-sage" d="M34 186 C34 158 52 144 66 144 C66 172 52 186 34 186 Z" stroke-width="2.5"/><text x="58" y="202" text-anchor="middle" class="s">✗ shadow</text><g transform="rotate(-30 170 160)"><path class="d-sage" d="M146 182 C146 154 164 140 178 140 C178 168 164 182 146 182 Z" stroke-width="2.5"/></g><text x="170" y="202" text-anchor="middle" class="s">✗ turned</text><g class="d-softf"><rect x="236" y="124" width="22" height="22"/><rect x="280" y="130" width="30" height="16"/><rect x="246" y="160" width="40" height="12"/><rect x="300" y="154" width="26" height="30"/></g><path class="d-sage" d="M258 186 C258 158 276 144 290 144 C290 172 276 186 258 186 Z" stroke-width="2.5"/><text x="282" y="202" text-anchor="middle" class="s">✗ busy</text></svg>', alt:"Six panels. The correct leaf logo. Then five wrong versions: stretched wide, in the wrong color, with a drop shadow, turned at an angle, and on a busy background of gray blocks.", cap:"A misuse sheet: one correct version and five common don’ts."},
      {list:[
        "Don’t stretch, squash or tilt the logo.",
        "Don’t change its colors, except to the one-color and reversed versions.",
        "Don’t add shadows, outlines, glows or other effects.",
        "Don’t rearrange the parts or change the typeface of the name.",
        "Don’t put it on busy photos or backgrounds with low contrast; use the reversed version or a plain area."
      ]}
    ]},
    {h:"Templates and keeping it usable", body:[
      "A guide tells people the rules. A **[[brand-template|template]]** does the work for them: a ready-made file with the logo, colors and type already in place, where people only change the words. For a small business, three templates cover most needs: a business card, a social post and a simple flyer or notice.",
      "In the Design Lab, a saved version can work as a simple template: when a task opens, **Start from a saved version…** lets you begin from it.",
      {list:[
        "**Keep it short.** One page that people read beats forty pages that nobody opens.",
        "**Plain words.** Write for a printer, a volunteer and a new staff member, not for designers.",
        "**Say where the files are** and who to ask.",
        "**Put a date on it.** When something changes, update the guide and the date."
      ]},
      {key:"A good guide answers the questions people would otherwise guess about."}
    ]},
    {h:"What’s missing?", body:[
      {h:"Your turn 1"},
      "This is a first draft of a one-page guide for Hoshi Bakery. Read it and list **four important things that are missing or unclear**.",
      {ex:"HOSHI BAKERY BRAND GUIDE\n\nOur logo: the loaf and star with HOSHI below it. Please use it nicely.\n\nOur colors: plum and cream.\n\nOur fonts: a rounded sans for headings.\n\nOur photos: warm and friendly.\n\nQuestions? Ask Aiko.", label:"Draft guide"},
      "Answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ol:[
        "**Color codes are missing.** “Plum and cream” will be matched by eye, differently each time. Add HEX, RGB and print values.",
        "**The fonts are not named.** “A rounded sans” could be any of dozens. Name the typefaces, the text face too, and where to get them.",
        "**No clear space or minimum size.** Add both, with a small picture.",
        "**No misuse examples.** “Use it nicely” means nothing to a printer. Show the don’ts.",
        "Also useful: which lockups exist and where to use each, photo rules with examples, how to contact Aiko, and a date."
      ]},
      "The draft does contain the right **headings**. A guide fails when its rules are too vague to follow."
    ]},
    {h:"Measure your own rules", body:[
      {h:"Your turn 2"},
      "Use one of your own marks from this unit: the Nordlys Yoga mark from lesson 4, or a Tala Print Shop rough from lesson 3.",
      {ol:[
        "**Clear space:** choose a part of the mark as the unit x, such as the height of the symbol or half its width. On paper, draw the mark and a dashed box around it with x on every side.",
        "**Minimum size:** do the reduction test from lesson 4 on your phone. Find the smallest width where the idea still works. Measure it on the screen with a ruler, or count pixels in an export.",
        "Write both rules as sentences that a printer could follow.",
        "Photograph your page."
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Mark: Nordlys Yoga, a horizon line with two arcs.\nClear space: x = the height of the outer arc. Keep x empty on all sides.\nMinimum size: the two arcs blur together below about 9 mm on screen at arm’s length. Rule: “Never smaller than 10 mm wide in print or 32 px on screen. Below this, use the simpler version with one thick arc.”", label:"Model answer to Your turn 2"},
      "Your numbers will differ. What matters is that they come from a test, not a guess, and that they are written so anyone can follow them."
    ]},
    {h:"The guide, part 1: logo and rules", body:[
      {h:"Your turn 3"},
      "A one-page guide is a big job, so you make it in two parts. Today: the top half, with the logo versions and the rules. In the next lesson you add the colors, the type and the don’ts.",
      {lab:"design", tool:"poster", task:"d1u10-l7-s2", start:"poster-blank", textLabel:"Your brief", t:"Your turn 3: brand guide, part 1",
       prompt:"Make the top half of a one-page brand guide for Baraka Plants on A4: a title and date, the three logo versions with where to use each, and the clear space and minimum size rules.",
       text:"**Brand guide, part 1: logo and rules.**\n\nUse your lockups from lesson 6. When the task opens, the lab offers **Start from a saved version…**: choose your saved lockups page from lesson 6, then make the blocks smaller and move them up by typing new **X** and **Y** values. Or build small new ones: deep teal #1E5B5B, clay #A8432A, the **Leaf** symbol, Zilla Slab for the name, Open Sans for the notes.\n\nMake sure **Grid** is on. Use only the **top half** of the page; part 2 fills the bottom half.\n\n1. A title, “Baraka Plants · Brand guide”, and a version or date.\n2. **Logo:** the horizontal lockup, the stacked lockup and the submark side by side, with one short line under each saying where to use it.\n3. **Clear space and minimum size:** a sentence for each, such as “Keep space equal to the width of the leaf on all sides.” Use the rules you wrote in Your turn 2 as a pattern.\n4. Keep every text block on its lines: no red dashed outlines.\n5. Save, and name the version “Guide part 1”.",
       rubric:["My page has a title and a date or version","It shows the horizontal lockup, the stacked lockup and the submark","Each version has a line saying where to use it","It states a clear space rule and a minimum size","Everything sits in the top half, on the grid, with no overlaps","I saved and named the version"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "A model: the title and version across the top; the horizontal lockup, the stacked lockup and the submark in a row, each with a short “where to use” line under it; then the clear space and minimum size rules, one per line. The exact settings are in the next part, so you can rebuild it in the lab.",
      "Notice that the “where to use” lines do as much work as the logos. A printer who has never met Amina can now choose the right version."
    ]},
    {h:"Rebuild the model", body:[
      {ex:"Page: white A4, sizes in points. Teal #1E5B5B, clay #A8432A, ink #2B2B2B.\nTitle: “Baraka Plants · Brand guide” in Zilla Slab 700, Size 24, Line height 1.20, teal, at X 36, Y 36, Width 360. “Version 1 · April” in Open Sans 400, Size 10, ink, Right alignment, at X 409, Y 44, Width 150.\nHeading “Logo” in Open Sans 700, Size 11, at X 36, Y 84, Width 200.\nHorizontal lockup: Leaf, Size 32, teal, at X 36, Y 110; “baraka” in Zilla Slab 700, Size 20, Line height 1.10, at X 74, Y 106, Width 100; “PLANTS” in Zilla Slab 400, Size 8, Tracking 300, Line height 1.10, clay, at X 75, Y 131, Width 100.\nStacked lockup: Leaf, Size 32, at X 271, Y 104; “baraka” (Center) at X 231, Y 142, Width 112; “PLANTS” (Center) at X 231, Y 167, Width 112.\nSubmark: a teal Circle at X 467, Y 110, Width 56, Height 56, with a white Leaf, Size 28, at X 481, Y 124.\nWhere to use, in Open Sans 400, Size 9, all at Y 196: “Signs, website, receipts” at X 36, Width 160; “Bags, social posts” (Center) at X 211, Width 152; “Profile pictures, stickers” (Center) at X 420, Width 150.", label:"Model answer to Your turn 3, part 1"}
    ]},
    {h:"Rebuild the model, continued", body:[
      {ex:"Heading “Clear space and minimum size” (Open Sans 700, 11) at X 36, Y 236, Width 300. Below it, one text block in Open Sans 400, Size 10, Line height 1.40, at X 36, Y 256, Width 523, with a line break (Enter) after each rule:\n“Clear space: keep space equal to the width of the leaf on all sides.\nMinimum size: horizontal lockup 30 mm wide in print or 120 px on screen.\nSubmark: 8 mm or 24 px. Smaller than that, use the tiny version.”\nThe three lines end at about Y 300. Everything below is left for part 2.", label:"Model answer to Your turn 3, part 2"}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Vague rules: “use it nicely”, “warm colors”","Exact names, codes and sizes"],["Only words, no pictures","Show each rule with a small example"],["A long guide nobody reads","Start with one page; add more only when needed"],["Clear space in fixed millimeters only","Measure clear space with a part of the logo"],["No date, no contact","Date the guide and say who to ask"]]}
    ]},
    {h:"Key words", body:[
      {terms:["brand-guidelines","clear-space","logo-minimum-size","logo-misuse","brand-template"]}
    ]}
   ],
   try:[
    {id:"d1u10-l7-x1", after:1, type:"sort", q:"Which of these belong in a one-page brand guide for a small café?", buckets:["Belongs","Doesn’t belong"], items:[
      {t:"The color codes in HEX and for print", b:0, why:"Without codes, everyone matches colors by eye."},
      {t:"The minimum size of the logo", b:0, why:"It stops the logo being used too small to read."},
      {t:"Pictures of logo misuse", b:0, why:"Showing don’ts prevents the most common mistakes."},
      {t:"The names of the typefaces", b:0, why:"A vague description like “a rounded font” leads to guesses."},
      {t:"The café’s monthly sales numbers", b:1, why:"A brand guide is about the identity, not the business’s finances."},
      {t:"The designer’s first 20 thumbnail sketches", b:1, why:"They were useful for finding ideas, not for using the finished identity."}
    ]},
    {id:"d1u10-l7-x2", after:2, type:"mcq", fig:'<svg viewBox="0 0 340 130"><text x="10" y="18" font-weight="bold">A</text><rect class="d-panel" x="10" y="26" width="150" height="96" rx="4" stroke-width="1.5"/><path class="d-sage" d="M11 58 C11 40 22 28 32 28 C32 46 22 58 11 58 Z" stroke-width="2"/><text x="35" y="48" font-weight="bold">baraka</text><text x="13" y="72" class="s">Spring sale on</text><text x="13" y="88" class="s">now: 20% off</text><text x="180" y="18" font-weight="bold">B</text><rect class="d-panel" x="180" y="26" width="150" height="96" rx="4" stroke-width="1.5"/><path class="d-sage" d="M200 64 C200 48 210 40 218 40 C218 56 210 64 200 64 Z" stroke-width="2"/><text x="224" y="58" font-weight="bold">baraka</text><text x="200" y="96" class="s">Spring sale on</text><text x="200" y="112" class="s">now: 20% off</text></svg>', alt:"Two small flyers. In A, the logo is pressed against the left edge and the sale text starts right under it with almost no space. In B, the logo has space around it, and the sale text starts lower down.", q:"Which flyer respects the logo’s clear space?", options:[
      {t:"A", why:"The logo touches the edge and the text crowds it."},
      {t:"B", ok:true, why:"There is empty space around the logo, so it stands out."}
    ]},
    {id:"d1u10-l7-x3", after:2, type:"mcq", q:"Why do guides often measure clear space with a part of the logo, such as the width of the symbol?", options:[
      {t:"So the rule works at every size", ok:true, why:"A big sign gets a big clear space and a small card a small one, with one rule."},
      {t:"Because millimeters are not allowed in guides", why:"Millimeters are allowed; a fixed number just doesn’t scale."},
      {t:"So the logo can be stretched to fit the space", why:"Logos must never be stretched."},
      {t:"Because printers can’t measure in millimeters or inches", why:"They can; the reason is scaling."}
    ]},
    {id:"d1u10-l7-x4", after:3, type:"mcq", fig:'<svg viewBox="0 0 340 110"><text x="10" y="18" font-weight="bold">A</text><path class="d-sage" d="M40 92 C40 62 62 46 78 46 C78 76 62 92 40 92 Z" stroke-width="2.5"/><text x="180" y="18" font-weight="bold">B</text><path class="d-sage" d="M196 84 C196 66 248 56 300 56 C300 74 248 84 196 84 Z" stroke-width="2.5"/></svg>', alt:"Two leaf logos. A has normal proportions. B is the same leaf pulled very wide and flat.", q:"The guide shows the leaf logo as A. Which version is misuse?", options:[
      {t:"A", why:"A has the correct proportions."},
      {t:"B", ok:true, why:"It is stretched. Logos must keep their proportions."}
    ]},
    {id:"d1u10-l7-x5", after:3, type:"spot", q:"A volunteer describes a poster for Hoshi Bakery. Tap each thing that breaks a typical brand guide.", ask:"breaks the guide", parts:[
      "I used ",
      {t:"the stacked lockup", flag:false, why:"A planned version, fine for a tall poster."},
      " in ",
      {t:"the plum from the guide", flag:false, why:"Using the official color is correct."},
      ", and I ",
      {t:"added a glowing outline", flag:true, why:"Effects such as glows and outlines are typical don’ts."},
      " so it stands out. I ",
      {t:"squashed it a little", flag:true, why:"Logos must keep their proportions."},
      " to fit above the photo, and put it ",
      {t:"on a busy photo of the shelves", flag:true, why:"Busy backgrounds hide the logo; use a plain area or the reversed version."},
      ". The text is in ",
      {t:"the brand’s text typeface", flag:false, why:"That follows the guide."},
      "."
    ]},
    {id:"d1u10-l7-x6", after:4, type:"mcq", q:"What is the main advantage of giving staff a business card template instead of only a brand guide?", options:[
      {t:"They change only the words; the design stays right", ok:true, why:"A template does the design work, so there is less to get wrong."},
      {t:"Templates make a brand guide unnecessary", why:"Templates help, but people still need the rules for new situations."},
      {t:"Templates let everyone choose their own colors and typefaces", why:"The point is that colors and type are already fixed."},
      {t:"Templates are required by law for every business", why:"No law requires them."}
    ]},
    {id:"d1u10-l7-x7", after:0, type:"mcq", q:"What was the 1970 New York City Transit Authority Graphics Standards Manual?", options:[
      {t:"Rules for the subway’s signs and graphics", ok:true, why:"Massimo Vignelli and Bob Noorda of Unimark set one typeface, line colors and exact layouts."},
      {t:"A detailed map of every street in New York City", why:"It was a set of rules for signs and graphics."},
      {t:"A law about advertising on subway trains", why:"It was a design manual, not a law."},
      {t:"The first book about logos ever printed", why:"It was neither the first nor about logos in general."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Read a real guide", how:["Many organizations, such as universities, cities and charities, publish their brand guides online. Search for one with the words “brand guidelines” and the organization’s name.","Find its clear space rule, its minimum size and one misuse example. Was anything missing?"]},
     {t:"A mini guide for a group", how:["If you belong to a club, a class or a team that uses a logo, write five rules for it on one page: versions, colors, fonts, clear space, and two don’ts.","Ask one member if they could follow it."]},
     {t:"Reflect", how:["Which rule would have prevented the most mistakes you have seen?","Which part of a guide was hardest to write?"]}
   ], proof:"Your notes on Hoshi’s draft guide, your clear space and minimum size rules for one mark, and part 1 of the Baraka Plants guide saved in the lab."},
   sources:[
     {t:"MoMA: New York City Transit Authority Graphics Standards Manual (Vignelli, Noorda, Unimark, 1970)", url:"https://www.moma.org/collection/works/89303"},
     {t:"NASA: Graphics Standards Manual (1976)", url:"https://www.nasa.gov/image-article/nasa-graphics-standards-manual/"},
     {t:"NASA: The worm is back (Danne & Blackburn logotype, introduced 1975)", url:"https://www.nasa.gov/general/the-worm-is-back"}
   ]
  },
  /* ===================== LESSON 8 (id l11) · Finishing the brand guide ===================== */
  {id:"d1u10-l11", title:"Finishing the brand guide: colors, type and don’ts", minutes:65,
   hook:{q:"Baraka Plants’ guide lists its colors: “teal #1E5B5B, marigold #F2C14E”. A volunteer prints the opening hours in marigold on a white poster, and nobody can read them. Did she break the guide?", options:["No: the guide gave codes but never said how each color may be used","Yes: she should have known that yellow is hard to read","No: any brand color may be used for anything"], answer:0,
     reveal:"**No.** She followed the guide; the guide was incomplete. Codes say **which** colors, but not **how** to use them. Marigold on white is only 1.68 : 1, far below the 4.5 : 1 that small text needs. A good guide adds a short job for each color, and says which ones may carry text. This lesson finishes the guide you started: colors with jobs, type, and a sheet of don’ts."},
   goals:[
     "Write a color section that gives each color a job and says which colors may carry text",
     "Write a type section that names the fonts, their uses and where to get them",
     "Build a misuse sheet with a correct version and clear don’ts",
     "Finish a one-page brand guide and test it with someone who didn’t make it"
   ],
   learn:[
    {h:"Colors: codes and jobs", body:[
      {lead:"In lesson 7 you wrote the logo rules. Now the colors. A color section needs three things for each color: its name, its codes and its job."},
      {table:[["Color","Codes","Job"],["Deep teal","#1E5B5B · RGB 30 91 91","Main color: logo, headings, bands"],["Marigold","#F2C14E · RGB 242 193 78","Accent: small shapes and highlights; never text on white"],["Clay","#A8432A · RGB 168 67 42","Second accent: short labels, details"],["Warm white","#FBF6EE · RGB 251 246 238","Backgrounds and paper"],["Ink","#2B2B2B · RGB 43 43 43","Body text"]]},
      "The job is the part people forget. Without it, every color looks equally allowed for everything, and someone will set small text in the accent.",
      {h:"Which color on which"},
      "The clearest way to show text rules is a short list of **color pairs**: text color on background color, with the contrast ratio and ✓ or ✗. You learned in lesson 5 that small text needs at least 4.5 : 1.",
      {fig:'<svg viewBox="0 0 340 200"><g stroke-width="1.5"><rect class="d-panel" x="8" y="8" width="104" height="54" rx="6"/><rect class="d-sage" x="118" y="8" width="104" height="54" rx="6"/><rect class="d-panel" x="228" y="8" width="104" height="54" rx="6"/><rect class="d-gold" x="8" y="104" width="104" height="54" rx="6"/><rect class="d-sage" x="118" y="104" width="104" height="54" rx="6"/><rect class="d-panel" x="228" y="104" width="104" height="54" rx="6"/></g><text x="60" y="40" text-anchor="middle" font-weight="bold">Ink</text><text x="170" y="40" text-anchor="middle" font-weight="bold">Warm white</text><text x="280" y="40" text-anchor="middle" font-weight="bold">Teal</text><text x="60" y="136" text-anchor="middle" font-weight="bold">Ink</text><text x="170" y="136" text-anchor="middle" font-weight="bold">Clay</text><text x="280" y="136" text-anchor="middle" font-weight="bold">Marigold</text><text x="60" y="82" text-anchor="middle" class="s">✓ 13.16 : 1</text><text x="170" y="82" text-anchor="middle" class="s">✓ 7.22 : 1</text><text x="280" y="82" text-anchor="middle" class="s">✓ 7.22 : 1</text><text x="60" y="178" text-anchor="middle" class="s">✓ 8.44 : 1</text><text x="170" y="178" text-anchor="middle" class="s">✗ 1.30 : 1</text><text x="280" y="178" text-anchor="middle" class="s">✗ 1.56 : 1</text></svg>', alt:"Six small panels, each a word on a background, with its contrast ratio. Ink on warm white, 13.16 to 1, pass. Warm white on teal, 7.22 to 1, pass. Teal on warm white, 7.22 to 1, pass. Ink on marigold, 8.44 to 1, pass. Clay on teal, 1.30 to 1, fail. Marigold on warm white, 1.56 to 1, fail.", cap:"Color pairs for Baraka Plants. The panels use the course’s diagram colors; the numbers are for the real brand colors."},
      {key:"Codes tell people which color. Jobs and pairs tell them how to use it."}
    ]},
    {h:"Type in a guide", body:[
      "The type section answers four questions: **which fonts**, **for what**, **at which weights and sizes**, and **where to get them**.",
      {ex:"Headings: Zilla Slab 700. Signs and posters: as large as the space allows.\nText: Open Sans 400; 600 for labels. At least 9 pt in print, 16 px on screens.\nWhere to get them: both are free under the SIL Open Font License, from Google Fonts or the type designers’ own pages.\nIf a program doesn’t have them (an office program, an email): use Georgia for headings and Arial for text, and never a third style.", label:"Example: Baraka Plants’ type section"},
      "The last line is a **fallback**: what to use when the brand fonts are missing. Without it, people pick whatever font is nearest, and the look drifts. Show each font as a short sample, set in that font, so people can recognize it. A sample like this is called a [[type-specimen|type specimen]]."
    ]},
    {h:"A misuse sheet you can build", body:[
      "In lesson 7 you saw the common don’ts. In the guide, show two or three of them as pictures, next to one correct version. Choose the mistakes people are most likely to make with **this** logo.",
      {list:[
        "**Stretched:** in the Design Lab, select a **Symbol** and untick **Keep proportions**. Then type a different **Width** and **Height**. Use this only to show the mistake.",
        "**Wrong color:** the same symbol in a color that is not in the palette, such as a bright green.",
        "**Turned:** the symbol with **Rotate** at 30°. (Rotate turns one block, so for a lockup, show only the symbol turned.)",
        "**On a busy background:** the logo on top of an **＋ Image** pattern."
      ]},
      {fig:'<svg viewBox="0 0 340 130"><g class="d-panel" stroke-width="1.5"><rect x="6" y="6" width="104" height="92" rx="6"/><rect x="118" y="6" width="104" height="92" rx="6"/><rect x="230" y="6" width="104" height="92" rx="6"/></g><path class="d-sage" d="M36 82 C36 52 54 34 80 30 C80 62 62 82 36 82 Z" stroke-width="2.5"/><path class="d-sage" d="M128 74 C128 60 170 44 212 42 C212 58 170 74 128 74 Z" stroke-width="2.5"/><path class="d-gold" d="M260 82 C260 52 278 34 304 30 C304 62 286 82 260 82 Z" stroke-width="2.5"/><text x="58" y="120" text-anchor="middle" class="s">✓ Correct</text><text x="170" y="120" text-anchor="middle" class="s">✗ Stretched</text><text x="282" y="120" text-anchor="middle" class="s">✗ Wrong color</text></svg>', alt:"Three panels in a row. The first shows the leaf logo with normal proportions, labeled Correct. The second shows the same leaf pulled wide and flat, labeled Stretched. The third shows the leaf in a different color, labeled Wrong color.", cap:"A small misuse sheet: one correct version first, then the don’ts, each clearly labeled."},
      "Label every panel with ✓ or ✗ and a word or two, and put the correct one first. Someone who only glances at the page should never copy a wrong version by mistake."
    ]},
    {h:"Write the color jobs", body:[
      {h:"Your turn 1"},
      "Here are Hoshi Bakery’s colors and the contrast of some pairs. On paper or in your notes, write the color section of Hoshi’s guide: each color’s **job**, and which colors may carry **small text** on which backgrounds.",
      {ex:"Plum #5B2A4A · cream #F6EBDD · honey #E0A33A · white #FFFFFF · charcoal #333333\nPlum on cream: 9.52 : 1\nCharcoal on white: 12.63 : 1\nHoney on white: 2.22 : 1\nHoney on plum: 5.05 : 1\nCream on plum: 9.52 : 1", label:"Hoshi Bakery’s colors"},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Plum #5B2A4A: main color. The logo, headings, the band on bags. Text on cream or white.\nCream #F6EBDD: background for signs, menus and labels.\nHoney #E0A33A: accent. Stars, small shapes and highlights. Text only on plum, and only short words (5.05 : 1). Never text on white or cream.\nWhite: paper and screens.\nCharcoal #333333: body text on white or cream.\nPairs for small text: ✓ plum on cream, ✓ cream on plum, ✓ charcoal on white, ✓ honey on plum; ✗ honey on white.", label:"Model answer to Your turn 1"},
      "The most useful line is the one about honey. It is the color people will want to use for “Fresh today!”, and the one that fails on white."
    ]},
    {h:"The guide, part 2: colors, type and don’ts", body:[
      {h:"Your turn 2"},
      {lab:"design", tool:"poster", task:"d1u10-l11-s2", start:"poster-blank", textLabel:"Your brief", t:"Your turn 2: brand guide, part 2",
       prompt:"Finish the Baraka Plants brand guide: add the colors with roles and codes, the typefaces, and a correct version with two don’ts in the bottom half of the page.",
       text:"**Brand guide, part 2: colors, type and don’ts.**\n\nWhen the task opens, choose **Start from a saved version…** and pick your “Guide part 1” from lesson 7. (If you didn’t save it, start on the blank page and leave the top half empty.)\n\nColors: deep teal #1E5B5B, marigold #F2C14E, clay #A8432A, warm white #FBF6EE, ink #2B2B2B. Type: Zilla Slab for headings, Open Sans for text. Make sure **Grid** is on, and use only the **bottom half** of the page.\n\n1. **Colors:** a **Box** for each color in a row, with its role and HEX code under it. A warm white Box almost disappears on a white page, so put a slightly larger ink Box behind it as a thin frame.\n2. One line about the color most likely to be misused: “Marigold is for shapes and highlights only: never text on white.”\n3. **Typefaces:** a sample line set in each font, with its name and use.\n4. **Do and don’t:** three light panels side by side. In the first, the leaf, correct, labeled “✓ Correct”. In the second, a stretched leaf: select the symbol, untick **Keep proportions**, and type a Width and Height that don’t match. In the third, the leaf in a color outside the palette. Label each don’t with ✗.\n5. A last line: who to ask.\n6. Save, and name the version “Guide complete”. Then **Zoom −** until the page fits your screen: could a stranger follow it?",
       rubric:["Each color has a Box, its role and its HEX code","The page says which color must never carry small text","Each typeface is shown in a sample with its name and use","There is a correct version and at least two labeled don’ts","Nothing overlaps, and the bottom half lines up with the top half","I saved and named the finished guide"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {fig:'<svg viewBox="0 0 340 250"><rect class="d-panel" x="70" y="4" width="200" height="242" stroke-width="2"/><rect class="d-inkf" x="84" y="14" width="110" height="9"/><rect class="d-softf" x="222" y="16" width="36" height="5"/><path class="d-sage" d="M86 46 C86 36 92 30 98 30 C98 40 92 46 86 46 Z" stroke-width="1.5"/><rect class="d-softf" x="102" y="34" width="28" height="6"/><path class="d-sage" d="M166 40 C166 32 171 28 176 28 C176 36 171 40 166 40 Z" stroke-width="1.5"/><rect class="d-softf" x="158" y="44" width="26" height="5"/><circle class="d-sage" cx="240" cy="40" r="10" stroke-width="1.5"/><rect class="d-softf" x="84" y="66" width="170" height="4"/><rect class="d-softf" x="84" y="74" width="150" height="4"/><rect class="d-softf" x="84" y="82" width="140" height="4"/><g stroke-width="1"><rect class="d-sage" x="84" y="112" width="30" height="20"/><rect class="d-gold" x="119" y="112" width="30" height="20"/><rect class="d-rose" x="154" y="112" width="30" height="20"/><rect class="d-panel" x="189" y="112" width="30" height="20"/><rect class="d-inkf" x="224" y="112" width="30" height="20"/></g><rect class="d-softf" x="84" y="140" width="160" height="4"/><rect class="d-inkf" x="84" y="158" width="100" height="8"/><rect class="d-softf" x="84" y="172" width="160" height="4"/><g class="d-panel" stroke-width="1"><rect x="84" y="188" width="52" height="36"/><rect x="142" y="188" width="52" height="36"/><rect x="200" y="188" width="54" height="36"/></g><path class="d-sage" d="M100 218 C100 204 108 196 118 194 C118 208 110 218 100 218 Z" stroke-width="1.5"/><path class="d-sage" d="M146 214 C146 206 168 200 190 198 C190 206 168 214 146 214 Z" stroke-width="1.5"/><path class="d-gold" d="M218 218 C218 204 226 196 236 194 C236 208 228 218 218 218 Z" stroke-width="1.5"/><text x="170" y="242" text-anchor="middle" class="s">part 1 above, part 2 below</text></svg>', alt:"A sketch of the finished one-page guide. Top half: a title bar, three small logo versions and three lines of rules. Bottom half: five color swatches in a row, a line of notes, a large type sample and a smaller one, and three panels with a correct leaf, a stretched leaf and a leaf in the wrong color.", cap:"The finished guide: part 1 on top, part 2 below."},
      "The exact settings for this model are in the next part, so you can rebuild it in the lab.",
      "The bright green leaf gets a ⚠ contrast warning from the lab. That is right: it is a don’t. Notice too that each don’t shows only one mistake, so it is easy to see what is wrong."
    ]},
    {h:"Rebuild the model", body:[
      {ex:"Page: the “Guide part 1” page from lesson 7, sizes in points. Part 2 starts at Y 330.\nHeading “Colors” in Open Sans 700, Size 11, at X 36, Y 330, Width 200.\nSwatches: five Boxes, Width 80, Height 48, at Y 350 and X 36, 143, 250, 357 and 464, in teal, marigold, clay, warm white and ink. Behind the warm white one, an ink Box at X 356, Y 349, Width 82, Height 50, as a frame.\nUnder each swatch, Open Sans 400, Size 8, at Y 406, Width 100, the same X as its swatch, two lines: “Teal · main” and “#1E5B5B”, and so on.\nNote: “Marigold is for shapes and highlights only: never text on white (1.68 : 1).” Open Sans 400, Size 9, at X 36, Y 436, Width 523.\nHeading “Typefaces” at X 36, Y 470. “Zilla Slab 700 for headings” in Zilla Slab 700, Size 20, Line height 1.20, teal, at X 36, Y 490, Width 523. “Open Sans 400 for text, labels and the website. Both are free (SIL Open Font License).” in Open Sans 400, Size 10, at X 36, Y 520, Width 523.", label:"Model answer to Your turn 2, part 1"}
    ]},
    {h:"Rebuild the model, continued", body:[
      {ex:"Heading “Do and don’t” at X 36, Y 560. Three warm white Boxes, Width 160, Height 120, at Y 580 and X 36, 218 and 399. Correct: Leaf, Size 64, teal, at X 84, Y 608. Stretched: Leaf, teal, Keep proportions off, at X 238, Y 615, Width 120, Height 50. Wrong color: Leaf, Size 64, #3CD070, at X 447, Y 608. Labels in Open Sans 600, Size 10, Center, at Y 708, Width 160, the same X as their panels: “✓ Correct”, “✗ Stretched”, “✗ Bright green”.\nLast line: “Questions? Ask Amina Juma at Baraka Plants.” Open Sans 400, Size 9, at X 36, Y 760, Width 523.", label:"Model answer to Your turn 2, part 2"}
    ]},
    {h:"Test it on someone", body:[
      {h:"Your turn 3"},
      "A guide works only if someone else can use it. Test yours.",
      {ol:[
        "Export your finished guide with **⤓ Export PNG**, or show it on your screen.",
        "Give it to someone who didn’t make it: a friend, a family member, a colleague. Give them two minutes.",
        "Ask four questions, and don’t help: “Which logo would you put on a round sticker?” “What is the code for the main color?” “May you write the opening hours in yellow on white?” “How small may the logo be on a website?”",
        "Write down each answer, and where they hesitated or searched. Fix the one thing that caused the most trouble, and save again.",
        "If nobody is around, wait a day, then answer the questions yourself with a one-minute timer."
      ]},
      "An example from another learner is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Tester: my neighbor, who has never designed anything.\nSticker: “the leaf in the circle”, found in five seconds. ✓\nMain color code: found, but she read the clay code first because the labels were very small. ✗\nYellow on white: “No, it says never.” ✓\nMinimum size: she found “120 px”, but asked whether that is the whole logo or only the leaf. ✗\nFix: I made the swatch labels bigger (Size 9) and changed the rule to “The horizontal lockup, measured across the leaf and the words: at least 120 px.”", label:"Example from a learner"},
      "Two hesitations out of four questions is a normal first result. Every question a tester can’t answer is a question a printer would have guessed."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Color codes with no jobs","Give each color a job, and say which may carry text"],["Naming fonts without samples","Show a short sample set in each font"],["No fallback fonts","Name what to use when the brand fonts are missing"],["Don’ts with no correct version","Show the correct one first, then the don’ts"],["Several mistakes in one don’t","One mistake per panel, each labeled"],["Never testing the guide","Ask someone who didn’t make it to use it"]]}
    ]},
    {h:"Key words", body:[
      {terms:["brand-guidelines","color-roles","contrast-ratio","type-specimen","logo-misuse"]}
    ]}
   ],
   try:[
    {id:"d1u10-l11-x1", after:0, type:"mcq", q:"Which line in a color section will prevent the most mistakes?", options:[
      {t:"“Marigold #F2C14E: small shapes only, never text on white”", ok:true, why:"It gives a code and a job, and it names the misuse people are likely to make."},
      {t:"“Marigold #F2C14E”", why:"The code says which color, but not how to use it."},
      {t:"“Our colors are warm and natural”", why:"A feeling, not a rule anyone can check."},
      {t:"“Use the brand colors in a balanced way”", why:"Too vague: everyone will balance them differently."}
    ]},
    {id:"d1u10-l11-x2", after:0, type:"mcq", fig:'<svg viewBox="0 0 340 110"><g stroke-width="1.5"><rect class="d-panel" x="10" y="10" width="100" height="60" rx="6"/><rect class="d-sage" x="120" y="10" width="100" height="60" rx="6"/><rect class="d-panel" x="230" y="10" width="100" height="60" rx="6"/></g><text x="60" y="45" text-anchor="middle" font-weight="bold">A</text><text x="170" y="45" text-anchor="middle" font-weight="bold">B</text><text x="280" y="45" text-anchor="middle" font-weight="bold">C</text><text x="60" y="92" text-anchor="middle" class="s">1.56 : 1</text><text x="170" y="92" text-anchor="middle" class="s">1.30 : 1</text><text x="280" y="92" text-anchor="middle" class="s">5.57 : 1</text></svg>', alt:"Three color pairs, A, B and C, with contrast ratios 1.56 to 1, 1.30 to 1 and 5.57 to 1.", q:"A guide lists these three color pairs. Which one may be used for small text?", options:[
      {t:"A", why:"1.56 : 1 is far too low for any text."},
      {t:"B", why:"1.30 : 1 is far too low for any text."},
      {t:"C", ok:true, why:"5.57 : 1 is above the 4.5 : 1 that small text needs."}
    ]},
    {id:"d1u10-l11-x3", after:1, type:"sort", q:"Sort these lines from a type section.", buckets:["Clear enough to follow","Too vague"], items:[
      {t:"Headings: Zilla Slab 700", b:0, why:"A named font and weight."},
      {t:"Text: Open Sans 400, at least 9 pt in print", b:0, why:"Name, weight and a minimum size."},
      {t:"If the fonts are missing, use Georgia and Arial", b:0, why:"A named fallback."},
      {t:"Use a friendly font for headings", b:1, why:"Hundreds of fonts could be called friendly."},
      {t:"Keep text a readable size", b:1, why:"No number, so everyone guesses."}
    ]},
    {id:"d1u10-l11-x4", after:1, type:"mcq", q:"Why does a brand guide name a fallback font?", options:[
      {t:"So people know what to use when the brand fonts are missing", ok:true, why:"Office programs and emails often lack the brand fonts; a named fallback stops random choices."},
      {t:"Because brand fonts are not allowed in emails", why:"They may be missing, not forbidden."},
      {t:"So the business can change its fonts every year", why:"A fallback is for missing fonts, not for change."},
      {t:"Because every font needs a second font to work", why:"A font works alone; the fallback is a backup."}
    ]},
    {id:"d1u10-l11-x5", after:2, type:"mcq", fig:'<svg viewBox="0 0 340 120"><g class="d-panel" stroke-width="1.5"><rect x="6" y="6" width="104" height="90" rx="6"/><rect x="118" y="6" width="104" height="90" rx="6"/><rect x="230" y="6" width="104" height="90" rx="6"/></g><path class="d-sage" d="M36 84 C36 56 54 40 78 36 C78 66 60 84 36 84 Z" stroke-width="2.5"/><g transform="rotate(30 170 60)"><path class="d-sage" d="M148 84 C148 56 166 40 190 36 C190 66 172 84 148 84 Z" stroke-width="2.5"/></g><path class="d-gold" d="M240 70 C240 56 282 42 324 40 C324 56 282 70 240 70 Z" stroke-width="2.5"/><text x="58" y="114" text-anchor="middle" class="s">A</text><text x="170" y="114" text-anchor="middle" class="s">B</text><text x="282" y="114" text-anchor="middle" class="s">C</text></svg>', alt:"Three leaf logos in panels. A has normal proportions and the brand color. B is the same leaf turned at an angle. C is pulled wide and flat and in a different color.", q:"A volunteer’s misuse sheet shows these three panels. Which one should be labeled “✓ Correct”?", options:[
      {t:"A", ok:true, why:"Normal proportions, no turning, the brand color."},
      {t:"B", why:"It is turned: a don’t."},
      {t:"C", why:"It shows two mistakes at once, stretched and recolored. A good don’t shows only one."}
    ]},
    {id:"d1u10-l11-x6", after:2, type:"mcq", q:"How should don’ts be shown, so nobody copies a wrong version by mistake?", options:[
      {t:"Small, each with ✗ and a label, after the correct version", ok:true, why:"The correct version comes first, and every don’t is clearly marked."},
      {t:"Large and in the middle of the page, so people notice them", why:"Big don’ts can be mistaken for the real logo."},
      {t:"Without labels, so readers work out the mistake", why:"A guide should be quick to read, not a puzzle."},
      {t:"On a separate page that is sent only to printers", why:"Everyone who uses the logo needs the don’ts."}
    ]},
    {id:"d1u10-l11-x7", after:9, type:"mcq", q:"A tester can’t find the minimum size on your guide. What does that tell you?", options:[
      {t:"The rule needs to be easier to find or clearer", ok:true, why:"If a tester can’t find it, a printer won’t either."},
      {t:"The tester didn’t try hard enough", why:"A guide is for people who are not designers."},
      {t:"Minimum sizes don’t belong in a guide", why:"They do; they stop the logo being used too small."},
      {t:"Nothing, because only designers read guides", why:"Printers, staff and volunteers read them too."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Color jobs at home", how:["Look at the colors of a club, a school or a team you know, on its website or a flyer.","Write a job for each color, and check one text pair with the contrast badge in the Poster Desk."]},
     {t:"Test a real guide", how:["Find a brand guide online, as in lesson 7.","Answer the four test questions from Your turn 3 with it. Which answer was hardest to find?"]},
     {t:"Reflect", how:["Which part of your guide did your tester find hardest?","What would you add if the guide could have a second page?"]}
   ], proof:"Hoshi’s color jobs, the finished Baraka Plants guide saved in the lab, and your notes from the guide test."},
   sources:[
     {t:"W3C: Understanding Success Criterion 1.4.3 Contrast (Minimum)", url:"https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html"},
     {t:"SIL Open Font License: FAQ", url:"https://openfontlicense.org/ofl-faq/"}
   ]
  },
  /* ===================== LESSON 9 (id l8) · Mockups and applying the identity ===================== */
  {id:"d1u10-l8", title:"Mockups and applying the identity", minutes:80,
   hook:{q:"A designer shows a client a beautiful picture of the new logo pressed in gold foil on thick black card. The client’s budget allows only one-color printing on plain card. What is wrong with the picture?", options:["It shows something the client can’t have, so it misleads","Nothing: clients like nice pictures","Gold is the wrong color"], answer:0,
     reveal:"**It misleads.** A picture that shows a design in a real setting is called a **mockup**. Mockups help clients imagine and help designers test, but only when they show what will really be made. This lesson applies an identity to real touchpoints and shows it honestly."},
   goals:[
     "Apply an identity to common touchpoints, each with its own limits",
     "Make a social post that uses the identity system",
     "Explain what a mockup is for, and make one that is honest about size, material and print",
     "Test a design in its real setting before it is produced"
   ],
   learn:[
    {h:"Each touchpoint is a design job", body:[
      {lead:"In lesson 1 you listed touchpoints. Now each one becomes a small design job, using the system from lessons 5 to 8."},
      "Putting the identity on a real object is called a **[[brand-application|brand application]]**. Every application has its own limits: its shape, its size, its material, how far away people stand, and how it will be printed or shown.",
      {table:[["Touchpoint","Main limits","What usually works"],["Shop sign","Seen from far away, often at an angle","Horizontal lockup, large name, strong contrast"],["Business card","Small; read in the hand","Name first; clear groups; enough margin"],["Profile picture","A tiny circle that cuts off the corners","Submark centered, no small text"],["Social post","A square; the app covers parts of the edges","Big words, the graphic device, safe margins"]]}
    ]},
    {h:"Print, stitching and receipts", body:[
      "Some touchpoints limit color and detail even more:",
      {table:[["Touchpoint","Main limits","What usually works"],["Paper bag, sticker, stamp","Often one color, cheap print","One-color version, simple shapes"],["Embroidery on a cap or apron","No fine lines or small text","Submark, bold and simple"],["Receipt","Black only, low quality","One-color wordmark, simple"]]},
      "Start with the most important touchpoints from your list, not with the most fun ones."
    ]},
    {h:"Shapes, crops and safe margins", body:[
      "Two limits catch many beginners.",
      {fig:'<svg viewBox="0 0 340 170"><text x="10" y="18" font-weight="bold">Round crop</text><circle class="d-panel" cx="70" cy="90" r="50" stroke-width="2"/><path class="d-sage" d="M28 104 C28 84 40 74 50 74 C50 94 40 104 28 104 Z" stroke-width="2"/><text x="56" y="96" font-weight="bold">baraka</text><circle class="d-panel" cx="200" cy="90" r="50" stroke-width="2"/><path class="d-sage" d="M180 112 C180 82 200 66 220 66 C220 96 200 112 180 112 Z" stroke-width="3"/><path class="d-ink" d="M186 106 L214 72" stroke-width="2"/><text x="70" y="160" text-anchor="middle" class="s">✗ cut off</text><text x="200" y="160" text-anchor="middle" class="s">✓ submark</text><text x="262" y="70" class="s">Apps crop</text><text x="262" y="88" class="s">square</text><text x="262" y="106" class="s">pictures</text><text x="262" y="124" class="s">to circles.</text></svg>', alt:"Two round profile pictures. In the first, the horizontal lockup with a leaf and the word baraka is cut off at both sides by the circle. In the second, the leaf submark sits centered and whole. A note says apps crop square pictures to circles.", cap:"Profile pictures are usually shown as circles. Plan for it."},
      {list:[
        "**Round crops.** Many apps show profile pictures as circles, so anything near the corners is cut off. Use the submark, centered, with space around it.",
        "**Safe margins on social posts.** Apps cover parts of a post with buttons, names and captions, and sometimes show it cropped in a grid. Keep important words and the logo away from the edges. Unit 13 looks at social formats and safe zones in detail.",
        "**App icons.** On many phones, the system rounds the corners of an app icon or puts it in a shape. Keep the important part in the middle. A [[favicon|favicon]] is even smaller: use the tiny version."
      ]}
    ]},
    {h:"What a mockup is for", body:[
      "A **[[mockup|mockup]]** is a picture of a design in a realistic setting: a card on a table, a sign on a shop front, a post on a phone screen, a logo on a bag. Mockups do two jobs:",
      {list:[
        "**For the client:** most people find it hard to imagine a flat logo on a real object. A mockup helps them judge it.",
        "**For you:** putting the design in its setting shows problems early: a sign too small for the wall, a color that disappears on brown paper, a name too thin to read on a cap."
      ]},
      {h:"Honest mockups"},
      "A mockup is a promise about what will be made. Keep it honest:",
      {list:[
        "**Real sizes.** Show the sign at its real size on the real wall, not filling the whole photo.",
        "**Real materials and printing.** If the budget allows one-color print on brown paper, show that, not gold foil on black card.",
        "**Real conditions.** Show the profile picture at its real tiny size, the sign from across the street, the screen in daylight.",
        "**Label it.** Write “mockup” or “example” when you share it, so nobody thinks the sign already exists."
      ]},
      {warn:"Many websites offer free mockup files and photos. Read their licenses as you learned in {{reuse-in-design|Unit 1}}: some allow only personal use, and some ask for credit. If a mockup photo shows people, the photographer needs their permission, often a [[model-release|model release]]."}
    ]},
    {h:"Test it where it will be", body:[
      "A mockup is a picture. The real test is the real place. Before anything is produced in numbers:",
      {ol:[
        "**Print it at real size** on ordinary paper, cut it out, and tape it where it will go: the door, the bag, the counter.",
        "**Step back** to where customers will stand. Walk past at normal speed. Can you read the name?",
        "**Look at the screen versions on a phone**, outside in daylight, at arm’s length.",
        "**Ask two or three people** from the audience what they notice first and what kind of business they think it is."
      ]},
      {ex:"Kenji taped a paper print of the Nami sign above the pool door. From the parking lot, about 20 meters away, “SWIM SCHOOL” in small spaced capitals was unreadable. He made those words larger and removed the wide tracking. The test cost one sheet of paper; a new metal sign would have cost much more.", label:"Worked example"},
      {key:"Test on paper before you pay for metal, fabric or a thousand stickers."}
    ]},
    {h:"Plan the applications", body:[
      {h:"Your turn 1"},
      "Kenji at Nami Swim School needs his identity on five touchpoints. They are the sign above the pool door, swim caps, the profile picture on a messaging app, a printed timetable for the notice board, and stickers for children who pass a level.",
      "For each touchpoint, write: **which logo version** (horizontal, stacked, submark or tiny), **which colors**, and **one limit** to watch. Use the Nami logo from lesson 2 (waves and the word nami) and the flexible rule from lesson 6 if you like.",
      "Answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {table:[["Touchpoint","Version and colors","Limit to watch"],["Door sign","Horizontal lockup; deep blue on white","Read from the parking lot: big, no thin tracking"],["Swim caps","Submark (waves); white on blue caps","Printed on a curved, stretchy surface: bold and simple"],["Profile picture","Submark centered","Round crop; tiny size"],["Timetable","Horizontal lockup, small, at the top; blue and black","Often photocopied in black: needs the one-color version"],["Level stickers","Stacked lockup; seasonal wave color","Small and round; children should enjoy it"]]},
      "Notice how often the **submark** and the **one-color version** appear. These are the versions people forget to design, and the ones real life uses most."
    ]},
    {h:"A launch post", body:[
      {h:"Your turn 2"},
      {lab:"design", tool:"poster", task:"d1u10-l8-s2", start:"social-square", textLabel:"Your brief", t:"Your turn 2: a launch post for Baraka Plants",
       prompt:"Rework the square post into an opening-day post for Baraka Plants, using its identity system: logo version, palette, typefaces and graphic device, with safe margins.",
       text:"**A launch post for Baraka Plants.**\n\nThe lab opens a square post made for a repair café. Turn it into an opening-day post for Baraka Plants.\n\n**Words:**\n- Baraka Plants is open\n- Plants that stay alive, and advice to keep them that way\n- Saturday, April 18 · 9 a.m. to 5 p.m. · 12 Market Lane\n\n1. Make sure **Grid** is on. Replace the text, and use the brand typefaces (for example Zilla Slab for the heading, Open Sans for the rest).\n2. Change the colors to the Baraka palette from lesson 5, with **Custom color** or **My palette**. For the picture, change its **Pattern colors** to **My palette**, or replace it with a plain color area.\n3. Add the **stacked lockup** or the **submark** with **＋ Symbol** (Leaf) and **＋ Text**.\n4. Add the graphic device from lesson 6, if you made one, as a band, but keep it away from the words.\n5. Keep the words and the logo away from the edges. Tap **Safe zones** in the bar above the page to see the areas that apps may cover.\n6. Check that every text block shows ✓ under **Color**. Save.",
       rubric:["The post uses the Baraka typefaces and palette","A logo version from the system is on the post","The heading is the first thing I notice","Words and the logo stay away from the edges","All text passes contrast","I saved the post in the lab"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {fig:'<svg viewBox="0 0 340 250"><rect class="d-panel" x="50" y="4" width="240" height="240" stroke-width="2"/><rect class="d-sage" x="50" y="4" width="240" height="96" stroke-width="1.5"/><g class="d-ink" stroke-width="2" stroke-linecap="round"><path d="M66 90 L74 76 M84 76 L92 90 M102 90 L110 76 M120 76 L128 90 M138 90 L146 76 M156 76 L164 90 M174 90 L182 76 M192 76 L200 90 M210 90 L218 76 M228 76 L236 90 M246 90 L254 76 M264 76 L272 90"/></g><path class="d-panel" d="M152 64 C152 40 168 26 186 26 C186 50 170 64 152 64 Z" stroke-width="2"/><text transform="translate(70 138) scale(1.4)" font-weight="bold">Baraka Plants</text><text transform="translate(70 162) scale(1.4)" font-weight="bold">is open</text><text x="70" y="188" class="s">Plants that stay alive, and advice</text><text x="70" y="204" class="s">to keep them that way</text><text x="70" y="230" class="s">Sat, April 18 · 9–5 · 12 Market Lane</text></svg>', alt:"A square post. The top part is a teal band with a white leaf and a row of short slanted lines along its bottom edge. Below, in large bold type, Baraka Plants is open, then a smaller line about advice, and the date, time and address at the bottom, all lined up on one left edge with a margin.", cap:"A model: the device and submark in the top band, the words on one left edge, well inside the margins."},
      "The exact settings for this model are in the next part, so you can rebuild it in the lab.",
      "Compare your post with the system rules: does a stranger know at once that it is the same business as the sign and the bag? If yes, the system works."
    ]},
    {h:"Rebuild the model", body:[
      {ex:"Start: select the picture and tap 🗑 Delete. Keep the three text blocks and change them. Page and grid → Background → Custom color #FBF6EE (warm white). Sizes are in pixels.\nTop band: a deep teal #1E5B5B Box at X 0, Y 0, Width 1080, Height 432, sent behind everything with ↓ Send backward.\nSubmark: the Leaf symbol, Size 200, white, at X 72, Y 96.\nVein device: eight white Lines, ↔ Across, Width 70, Height 14, at Y 340 and X 340, 420, 500, 580, 660, 740, 820 and 900. Give them Angle 60° and −60° in turn. Make one, then use ⧉ Duplicate in place and type the next X.\nHeading: “Baraka Plants” Enter “is open”, in Zilla Slab 700, Size 100, Line height 1.05, teal, at X 72, Y 480, Width 936. With the line break it is two lines, 210 px tall; without it, the words wrap where the lab decides.\nSubheading: “Plants that stay alive,” Enter “and advice to keep them that way”, in Open Sans 400, Size 44, Line height 1.30, ink #2B2B2B, at X 72, Y 720, Width 936.\nDetails: “Saturday, April 18 · 9 a.m. to 5 p.m.” Enter “12 Market Lane”, in Open Sans 600, Size 34, Line height 1.30, clay #A8432A (5.57 : 1 ✓), at X 72, Y 876, Width 936. It ends at about Y 964.\nNothing within 72 px of the edges, and no red dashed outlines.", label:"Model answer to Your turn 2"}
    ]},
    {h:"An honest mockup", body:[
      {h:"Your turn 3"},
      "Make a mockup of one Baraka Plants or Nami application in a real setting, honestly. First take the photo: choose a real place, such as a door, a wall, a window, a paper bag, a cap or a T-shirt you own. Photograph it straight on, in daylight, with no people in it.",
      {lab:"design", tool:"poster", task:"d1u10-l8-s3", start:"poster-blank", textLabel:"Your brief", t:"Your turn 3: an honest mockup",
       prompt:"Put one Baraka Plants or Nami design on your own photo of a real place, at its real size, and label it “Mockup”.",
       text:"**An honest mockup.**\n\nYou need a photo of a real place, taken straight on in daylight, with no people in it.\n\n1. **Add the photo:** tap **📷 Your photo** in the row of buttons under the page and choose your photo. (Or tap **＋ Image**, then **📷 Use your photo** in its settings.)\n2. **Make it fill the page:** with the photo selected, type **X** 0, **Y** 0, **Width** 595 and **Height** 842, and choose **Fill the frame**. Use **Zoom photo** and **Position X** and **Y** to keep the part that matters.\n3. **Find the real size:** pick something in the photo whose size you know. A door is about 80–90 cm wide; a sheet of A4 paper is 21 cm wide. Add a **Box** with **＋ Shape**, lay it over that thing and read its **Width**, then delete the Box. If a 90 cm door is 270 pt wide in the lab, then 3 pt is 1 cm: a 60 cm sign is 180 pt wide, and a 4 cm sticker is 12 pt.\n4. **Add the design** at that size with **＋ Symbol**, **＋ Shape** and **＋ Text**: the Baraka leaf and name, or the Nami waves. Use the colors you would really print.\n5. Add a small text block that says **Mockup** in a corner.\n6. Save. Then, in your notes, write one sentence: what did the mockup show you that the flat design didn’t?",
       rubric:["My mockup uses my own photo of a real place, with no people","The design is at its real size, worked out from something in the photo","It uses the colors and materials that would really be printed","It is labeled “Mockup”","I wrote what the mockup showed me","I saved it in the lab"]},
      "**In ibisPaint X instead:** import the photo, add a layer, draw or paste the design, and use the **Transform** tool to move and size it. Work out the real size the same way, from a door or a sheet of paper in the photo. (If your version looks different, look for Transform in the tools menu.)",
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Setting: a brown paper bag on a kitchen table, photographed from above in daylight.\nDesign: the Baraka submark in deep teal, 4 cm wide, near the top of the bag, with the word baraka under it.\nWhat it showed: on brown paper, the teal looked almost black and the clay color disappeared. For bags, the one-color version in deep teal is better, or white on a teal sticker.\nLabel: “Mockup” in small type in the bottom corner.", label:"Model answer to Your turn 3"},
      "This is exactly what an honest mockup is for. A perfect digital mockup with a white bag would have hidden the problem until a thousand brown bags were printed."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Designing only the sign and the card","Design the submark, one-color and tiny versions too"],["Putting the wide lockup in a round profile picture","Use the centered submark"],["Mockups with impossible materials or sizes","Show the real size, material and print"],["Using free mockup files without reading the license","Check the license; credit when asked"],["Producing in numbers without a test","Print at real size and test in place first"]]}
    ]},
    {h:"Key words", body:[
      {terms:["brand-application","mockup","submark","favicon","model-release"]}
    ]}
   ],
   try:[
    {id:"d1u10-l8-x1", after:1, type:"match", q:"Match each touchpoint to its main limit.", pairs:[["Receipt","Black only, low print quality","Use the one-color version."],["Embroidered cap","No fine lines or small text","Use a bold submark."],["Profile picture","A tiny circle that cuts off corners","Center the submark."],["Shop sign","Seen from far away","Make the name large, with strong contrast."]]},
    {id:"d1u10-l8-x2", after:2, type:"mcq", fig:'<svg viewBox="0 0 340 130"><text x="10" y="18" font-weight="bold">A</text><circle class="d-panel" cx="85" cy="70" r="50" stroke-width="2"/><circle class="d-rose" cx="85" cy="74" r="24" stroke-width="3"/><path class="d-rose" d="M75 52 L79 42 L85 50 L91 42 L95 52 Z" stroke-width="2"/><text x="180" y="18" font-weight="bold">B</text><circle class="d-panel" cx="255" cy="70" r="50" stroke-width="2"/><circle class="d-rose" cx="215" cy="70" r="14" stroke-width="2.5"/><rect class="d-inkf" x="234" y="64" width="84" height="12"/></svg>', alt:"Two round profile pictures. A shows the pomegranate symbol alone, centered with space around it. B shows the symbol with a wide block of words beside it; the words run off the right edge of the circle.", q:"Which profile picture follows this lesson’s advice?", options:[
      {t:"A", ok:true, why:"The submark is centered and whole inside the round crop."},
      {t:"B", why:"The wide lockup is cut off by the circle, and the words are too small."}
    ]},
    {id:"d1u10-l8-x3", after:3, type:"mcq", q:"What is a mockup?", options:[
      {t:"A design shown in a realistic setting", ok:true, why:"Such as a card on a table or a sign on a shop front."},
      {t:"A joke version of a rival’s logo", why:"That would be a parody, not a mockup."},
      {t:"The first thumbnail sketch of a logo", why:"Thumbnails come at the start; mockups show a developed design in place."},
      {t:"A list of all the touchpoints that a business needs", why:"That is a plan; a mockup is a picture of the design in use."}
    ]},
    {id:"d1u10-l8-x4", after:3, type:"mcq", q:"A client can afford one-color printing on brown paper bags. Which mockup is honest?", options:[
      {t:"The one-color logo on a brown bag", ok:true, why:"It shows what will really be made."},
      {t:"The full-color logo with a shiny gold outline on a white bag", why:"Neither the colors, the gold nor the white bag are in the budget."},
      {t:"The logo floating in space with a glow, so it looks exciting", why:"It hides how the logo will really look on the bag."},
      {t:"No mockup, only the logo file", why:"That is not dishonest, but it misses the chance to test the bag."}
    ]},
    {id:"d1u10-l8-x5", after:3, type:"mcq", q:"Fatima downloads a free mockup photo of a shop window to show her client’s sign. What should she check before using it in a presentation?", options:[
      {t:"The license, and whether it asks for credit", ok:true, why:"“Free” files often have conditions, such as personal use only or credit."},
      {t:"Nothing: anything free online may be used for work", why:"Free to download doesn’t mean free for every use."},
      {t:"Only that the photo is high resolution", why:"Resolution matters, but the license comes first."},
      {t:"Whether the window is the same color as the logo", why:"The license is the first thing to check."}
    ]},
    {id:"d1u10-l8-x6", after:4, type:"mcq", q:"What is the best way to check that a new shop sign will be readable?", options:[
      {t:"Tape up a real-size print and look from the street", ok:true, why:"A real-size test in the real place shows distance and angle problems before the sign is made."},
      {t:"Look at the design at 400% zoom on a big monitor", why:"That shows details nobody will see from the street."},
      {t:"Ask the designer if it looks good", why:"Test with the real distance and real people, not opinions alone."},
      {t:"Order the metal sign now and change it later if anything is wrong", why:"That is the most expensive way to find a problem."}
    ]},
    {id:"d1u10-l8-x7", after:2, type:"mcq", fig:'<svg viewBox="0 0 340 150"><text x="10" y="18" font-weight="bold">A</text><rect class="d-panel" x="20" y="26" width="120" height="120" stroke-width="2"/><text x="24" y="40" font-weight="bold">Open today!</text><text x="24" y="142" class="s">12 Market Lane</text><text x="190" y="18" font-weight="bold">B</text><rect class="d-panel" x="200" y="26" width="120" height="120" stroke-width="2"/><text x="214" y="76" font-weight="bold">Open today!</text><text x="214" y="122" class="s">12 Market Lane</text></svg>', alt:"Two square posts. In A, the words Open today! touch the top edge and the address touches the bottom edge. In B, the same words sit well inside the square with wide margins.", q:"An app shows buttons over the edges of posts. Which post keeps its words safe?", options:[
      {t:"A", why:"Words at the very edges may be covered or cut off."},
      {t:"B", ok:true, why:"The words are well inside the edges, away from app buttons and crops."}
    ]},
    {id:"d1u10-l8-x8", after:3, type:"sort", q:"Sort these mockups for a small café with a one-color print budget.", buckets:["Honest","Misleading"], items:[
      {t:"The one-color logo on a plain paper cup", b:0, why:"It shows what the budget really allows."},
      {t:"The sign shown at its real size on a photo of the real shop front", b:0, why:"Real size in the real place."},
      {t:"The profile picture shown at its tiny real size on a phone", b:0, why:"Real conditions show real problems."},
      {t:"The logo pressed in gold foil on black card", b:1, why:"Gold foil is not in the budget."},
      {t:"The sign filling a whole photo of the street, much bigger than the real wall", b:1, why:"It hides how small the real sign will look."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Spot the applications", how:["Choose one small business you visit. Find three places its identity appears: a sign, a bag, a receipt, a cup, a screen.","Which version of the logo does each use? Did any look squeezed, cut off or hard to read?"]},
     {t:"A paper test at home", how:["Print or draw a name sign for your door, your desk or a family event at real size.","Tape it up and read it from the farthest place someone would stand. Change it until it works."]},
     {t:"Reflect", how:["What did your honest mockup show you?","Which application of the Spoke & Chain identity will you design first in lessons 11 and 12?"]}
   ], proof:"Your touchpoint plan for Nami, a Baraka Plants launch post saved in the lab, and an honest mockup with one sentence about what it showed."},
   sources:[
     {t:"Creative Commons: About CC licenses", url:"https://creativecommons.org/share-your-work/cclicenses/"}
   ]
  },
  /* ===================== LESSON 9 · Trademarks, originality, look-alikes ===================== */
  {id:"d1u10-l9", title:"Trademarks, originality and look-alikes", minutes:80,
   hook:{q:"You draw a leaf inside a circle for a plant shop. You have never seen another logo like it. Could it still look like someone else’s logo?", options:["Yes: simple shapes are often similar by accident","No: if you didn’t copy, it can’t look like another logo","Only if you used a computer"], answer:0,
     reveal:"**Yes.** There are only so many ways to draw a leaf in a circle. Many designers reach the same simple idea on their own. Even an accidental look-alike can cause trouble if it confuses customers. This lesson explains the basics of trademarks, and how to check a design before a business spends money on it."},
   goals:[
     "Explain what a trademark is and how it differs from copyright",
     "Explain why trademark registration is by country and by class of goods and services",
     "Describe the idea of likelihood of confusion",
     "Check a design for accidental look-alikes with searches, including a reverse image search, and fix a look-alike"
   ],
   learn:[
    {h:"What a trademark is", body:[
      {warn:"This lesson explains general ideas that apply in many countries. It is not legal advice. Laws and procedures differ between countries. For a real business, check your country’s trademark office or ask a trademark lawyer or attorney."},
      "Unit 1 compared copyright and trademarks ({{reuse-in-design|reuse in design}}). Here is the trademark side in more detail.",
      "The World Intellectual Property Organization (WIPO) puts it simply: “A trademark is a sign capable of distinguishing the goods or services of one enterprise from those of other enterprises.” A **[[trademark|trademark]]** can be a name, a logo, a slogan, and in some countries a color, a shape or even a sound. Its job is to tell customers **who** a product or service comes from.",
      {table:[["","Copyright","Trademark"],["Protects","A creative work: a drawing, a photo, a text","A sign that shows which business goods or services come from"],["Starts","Automatically, when the work is made","Mainly by registration; in some countries also by use"],["Main question","Was the work copied?","Could customers be confused about who it comes from?"],["Lasts","For a long, fixed time","Usually 10 years per registration, renewable again and again"]]},
      "A logo can be protected in both ways. But in some countries a logo made only of plain letters or very simple shapes is too simple for [[copyright|copyright]], while it can still be a trademark."
    ]},
    {h:"By country and by class", body:[
      "Trademark rights are **territorial**. WIPO explains that protection is national or regional: you get it by registering with the trademark office of each country or region where you want it. A **[[trademark-registration|registration]]** in Japan protects a mark in Japan, not in Brazil or Kenya. Some offices cover several countries at once, such as the European Union’s office and two regional offices in Africa. WIPO’s **Madrid System** lets a business file one international application that names many member countries, but protection is still decided country by country.",
      "Registration also covers **specific goods and services**. Applicants list them in **[[trademark-class|classes]]**, using an international system called the **Nice Classification**. It has **45 classes**: 34 for goods and 11 for services. WIPO says about 150 trademark offices use it.",
      {ex:"Class 30 includes bread and pastry, so a bakery’s goods go there.\nClass 43 covers services for providing food and drink, such as cafés.\nClass 12 includes vehicles, such as bicycles.\nSo “Hoshi” registered for bread in class 30 doesn’t automatically block a bicycle brand called Hoshi in class 12, unless customers would connect them.", label:"Example: classes (checked against the Nice Classification)"},
      "That is why two unrelated businesses can share a name. In the United States, for example, an airline and a maker of kitchen taps both use the name Delta. Customers don’t think one makes the other.",
      {list:[
        "**First to file, or first to use?** In many countries, rights go mainly to whoever registers first. In some countries, such as the United States and the United Kingdom, using a mark in trade also gives some rights, but registration gives much stronger ones.",
        "**How long?** WIPO says registration usually lasts ten years and can be renewed again and again for a fee. The brewery triangle from lesson 1 has been on the UK register since 1876."
      ]}
    ]},
    {h:"™ and ®", body:[
      "You often see two small symbols next to logos. They are the **[[trademark-symbols|trademark symbols]]**.",
      {table:[["Symbol","Usually means","Who may use it"],["™","“We claim this as our trademark”","In most countries anyone, with no registration needed"],["®","“This mark is registered”","Only for a mark registered in that country; in many countries false use is an offense"]]},
      "Neither symbol is required. Many small businesses use none. For a client’s new logo, don’t add ® unless the client tells you the mark is registered in the countries where the design will be used."
    ]},
    {h:"Likelihood of confusion", body:[
      "The central idea of trademark disputes in many countries is **[[likelihood-of-confusion|likelihood of confusion]]**: would ordinary customers be likely to think that two products come from the same business, or from connected businesses? Offices and courts look at the marks **as a whole**, and at the goods and services, usually with questions like these:",
      {fig:'<svg viewBox="0 0 340 236"><text x="190" y="16" text-anchor="middle" class="s">Goods and services</text><text x="130" y="36" text-anchor="middle" class="s">unrelated</text><text x="250" y="36" text-anchor="middle" class="s">same or related</text><text x="36" y="96" text-anchor="middle" class="s">Marks</text><text x="36" y="112" text-anchor="middle" class="s">similar</text><text x="36" y="182" text-anchor="middle" class="s">Marks</text><text x="36" y="198" text-anchor="middle" class="s">different</text><rect class="d-gold" x="72" y="46" width="116" height="86" rx="6" stroke-width="2"/><rect class="d-rose" x="192" y="46" width="116" height="86" rx="6" stroke-width="2"/><rect class="d-sage" x="72" y="138" width="116" height="86" rx="6" stroke-width="2"/><rect class="d-gold" x="192" y="138" width="116" height="86" rx="6" stroke-width="2"/><text x="130" y="86" text-anchor="middle" font-weight="bold">Lower risk</text><text x="130" y="106" text-anchor="middle" class="s">unless famous</text><text x="250" y="86" text-anchor="middle" font-weight="bold">High risk</text><text x="250" y="106" text-anchor="middle" class="s">change it</text><text x="130" y="186" text-anchor="middle" font-weight="bold">Low risk</text><text x="250" y="178" text-anchor="middle" font-weight="bold">Check</text><text x="250" y="198" text-anchor="middle" class="s">details matter</text></svg>', alt:"A grid of four boxes. Columns: unrelated goods and services, and same or related goods and services. Rows: similar marks, and different marks. Similar marks with related goods: high risk, change it. Similar marks with unrelated goods: lower risk, unless the earlier mark is famous. Different marks with related goods: check, details matter. Different marks with unrelated goods: low risk.", cap:"A rough guide, not a legal test: the risk is highest where similar marks meet related goods."},
      {list:[
        "**How similar are the marks?** In how they look, how they sound and what they mean. “Kwik Print” and “Quick Print” sound the same. A logo with a different color but the same shape is still similar.",
        "**How related are the goods or services?** Two juice bars are closely related; a juice bar and a tire shop are not.",
        "**How strong or well known is the earlier mark?** Famous marks often get wider protection, even against unrelated goods."
      ]},
      "Offices also refuse marks that only **describe** the goods. “Fresh Bread” for a bakery tells customers nothing about **who** made it, so it is weak or not registrable. Invented or unexpected words, such as “Hoshi” for a bakery, are **[[distinctive-mark|distinctive]]** and much easier to protect.",
      {warn:"Some symbols are protected by special laws. A red cross on a white background is protected by the Geneva Conventions, and many countries forbid using it, or the red crescent, as a logo for a clinic, a pharmacy or a first-aid product. National flags and the emblems of international organizations are also protected in many countries."}
    ]},
    {h:"Originality and accidental look-alikes", body:[
      "Most look-alike problems are not theft. Simple logos come from simple ideas, and many designers reach the same idea on their own. A **[[look-alike-logo|look-alike]]** is a logo that looks confusingly like an existing one, whether it was copied or not.",
      {ex:"In 2015 the organizers of the Tokyo 2020 Olympic Games chose an emblem by the designer Kenjiro Sano. A Belgian designer then said it looked like his logo for the Théâtre de Liège, and a court case followed. Sano said he had not copied it. On September 1, 2015, the organizing committee withdrew the emblem at his request, after the dispute had damaged trust in it. A new emblem, a checked pattern of rectangles by Asao Tokolo, was chosen through another public competition.", label:"A case in words: the Tokyo 2020 emblem"},
      "The case shows that even a disputed or accidental likeness can be very expensive once a design is public. It is much cheaper to find a look-alike in the sketch stage.",
      "Originality is also a matter of respect. Don’t take another culture’s sacred or traditional symbols as decoration for a logo; Unit 2 discussed this ({{respectful-borrowing|respectful borrowing}})."
    ]},
    {h:"How to check a design", body:[
      "No search can promise that a design is safe, but a few checks find most problems. Do them before the client pays for signs or printing.",
      {ol:[
        "**Search the name.** Search the name with the kind of business and the area, in a search engine, on map apps and in local business registers. Check the main social networks and whether a web address is free.",
        "**Search trademark databases.** Use your country’s trademark office. WIPO’s free **Global Brand Database** searches records from many offices, by words and also by image similarity.",
        "**Do a [[reverse-image-search|reverse image search]].** Upload a picture of your logo or sketch to a tool such as Google Lens, Bing Visual Search or TinEye. Look for logos with the same idea, especially in the same kind of business.",
        "**Ask people.** Show it to a few people from the audience and ask: “Does this remind you of anything?”",
        "**Keep your records.** Keep your dated sketches and notes. They show how your design developed.",
        "**For an important business decision**, ask a trademark lawyer or attorney to run a proper search."
      ]},
      {tip:"Before you upload an unreleased client design to an online search tool, check the tool’s terms and ask the client. Some services keep uploaded images."},
      "If you find something close: when the marks look alike **and** the businesses are related, change the design clearly. Changing only the color or moving one part is not enough, because the marks are compared as a whole."
    ]},
    {h:"Confusing or not?", body:[
      {h:"Your turn 1"},
      "For each invented case, write **high risk**, **lower risk** or **check carefully**, and give one reason. Use the grid from the likelihood of confusion section.",
      {ol:[
        "A new juice bar in Shirin’s city wants to call itself **Anaar Juice**, with a red pomegranate logo.",
        "A tire repair shop in the same city is called **Anar Tyres**, with a wheel logo.",
        "A bakery in another country, where Hoshi Bakery has no registration and no customers, uses the name **Hoshi**.",
        "A café calls itself **Spokes & Chains Coffee** and uses a bicycle logo, three streets from Spoke & Chain.",
        "A print shop uses a five-pointed star logo next to the name **Polaris Print**."
      ]},
      "Answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ol:[
        "**High risk.** The name sounds the same, the logo idea is the same, and both are juice bars in one city. Customers could easily think they are connected.",
        "**Lower risk.** The names are close, but the goods and the logos are very different. Customers are unlikely to think a juice bar fixes tires.",
        "**Lower risk, but check.** Rights are territorial. If Hoshi Bakery has no registration or trade there, its rights may not reach that country. A bakery that plans to expand should check before choosing a name.",
        "**Check carefully.** The names are very similar and the logos share an idea. A café and a bike repair shop are different, but a “bike café” could seem connected to a bike shop nearby. A small change is not enough; this needs advice or a new name.",
        "**Lower risk, but not a strong mark.** A plain five-pointed star is common in many fields. It is hard to stop others using similar stars, so it is a weak choice for Tala Print Shop too."
      ]},
      "These answers are about risk, not final legal results. Notice which facts changed the answer: the field of business, the place, and how similar the marks are **as a whole**."
    ]},
    {h:"Search your own mark", body:[
      {h:"Your turn 2"},
      "Choose one mark you made in this unit: the Tala, Nordlys, Nami or Baraka mark. It is your own practice work, so you may upload it.",
      {ol:[
        "Export it from the lab (**⤓ Export PNG**) or take a clear photo of the sketch.",
        "Upload it to **one** reverse image search tool, for example Google Lens or TinEye. (On a phone, Google Lens is in the Google app or the camera of many Android phones; TinEye works in any browser.)",
        "Search the name with the kind of business in a search engine. If you have time, also search the name in WIPO’s Global Brand Database.",
        "Write down: the three most similar results, whether they are in the same kind of business, and whether you would change your mark."
      ]},
      "An example from another learner is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Mark: Nordlys Yoga, a horizon line with two arcs.\nReverse image search: many “sunrise” logos with half circles over a line, mostly for real estate, solar energy and a few yoga studios. Two were very close in shape: a yoga studio in another country and a solar company.\nName search: “Nordlys” is used by several businesses, including a few wellness businesses in Norway. The Global Brand Database showed registrations for the word in some classes.\nDecision: the arcs-over-a-line idea is common, and yoga studios use it. I would keep the name only after a proper check in Ingrid’s country, and change the mark: for example, wavy, uneven arcs like real northern lights instead of perfect half circles.", label:"Example from a learner"},
      "This result is common, and it is useful. A sunrise over a line is one of the most common logo ideas in the world. The search turned a vague worry into a clear next step."
    ]},
    {h:"Fix a look-alike", body:[
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u10-l9-s3", start:"icon-grid", textLabel:"Your brief", t:"Your turn 3: fix a look-alike",
       prompt:"Anar Juice Bar’s pomegranate mark looks very like a juice chain’s logo. Build the old idea, save it as “Before”, then change the mark clearly while keeping the pomegranate concept, and save it as “After”.",
       text:"**Fix a look-alike.**\n\nShirin has found an invented juice chain, **Granada Juice**, in her region. Its logo is a red circle with a small crown on top, very like Anar’s pomegranate. Both sell juice. That is high risk.\n\nThe lab opens an icon grid. Make sure **Grid** is on.\n\n1. Build the **old** mark quickly: a **Circle** and a small crown made from three **Triangle** shapes. Tap **☆ Save** and name the version “Before”.\n2. Now change the mark **as a whole**, not just its color. Keep the concept, a pomegranate, but show it differently. Ideas: a pomegranate cut in half, with seeds shown as small **Drop** shapes in rows (an **Arc** set to **Fill: solid** and turned to 180° makes a bowl shape); a single seed shape; or the fruit as a ring of seeds with no outline.\n3. Keep it simple enough to work small (lesson 4).\n4. Save and name it “After”. Use **Compare with…** to compare the two versions.",
       rubric:["I saved the old mark as “Before”","My new mark still shows a pomegranate idea","The new mark differs in its overall shape, not only in color","It would not be mistaken for a red circle with a crown","It still works at a small size","I saved it as “After” and compared the two"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {fig:'<svg viewBox="0 0 340 150"><rect class="d-panel" x="20" y="10" width="120" height="120" rx="8" stroke-width="1.5"/><circle class="d-rose" cx="80" cy="76" r="34" stroke-width="3"/><path class="d-rose" d="M66 44 L71 30 L80 40 L89 30 L94 44 Z" stroke-width="2.5"/><text x="80" y="146" text-anchor="middle" class="s">Before</text><rect class="d-panel" x="200" y="10" width="120" height="120" rx="8" stroke-width="1.5"/><path class="d-rose" d="M222 66 H298 A38 38 0 0 1 222 66 Z" stroke-width="3"/><g class="d-inkf"><circle cx="242" cy="75" r="3.5"/><circle cx="256" cy="75" r="3.5"/><circle cx="270" cy="75" r="3.5"/><circle cx="284" cy="75" r="3.5"/><circle cx="249" cy="85" r="3.5"/><circle cx="263" cy="85" r="3.5"/><circle cx="277" cy="85" r="3.5"/><circle cx="256" cy="95" r="3.5"/><circle cx="270" cy="95" r="3.5"/></g><text x="260" y="146" text-anchor="middle" class="s">After</text></svg>', alt:"Before: a circle with a small crown on top. After: a half circle, flat side up, like a pomegranate cut open, with rows of small round seeds inside.", cap:"A model: from a whole fruit with a crown to a cut fruit full of seeds."},
      "The exact settings for this model are in the next part, so you can rebuild it in the lab.",
      "The fix kept the **concept** and changed the **drawing**. This is usually the best way out of a look-alike: return to your thumbnails and develop a different version of the same idea."
    ]},
    {h:"Rebuild the model", body:[
      {ex:"Before: a Circle and a crown of three Triangles.\nAfter: a half pomegranate seen from the side, cut open. The fruit: an Arc with **Fill: solid** (a filled half-oval) in deep red #9E1B32, at X 60, Y 200, Width 360, Height 200, with Angle 180°, so the flat side is on top. The seeds: fourteen Drop shapes, Width 28, Height 36, pale pink #F6D7DC, packed in three rows: six at Y 232 (X 110, 160, 210, 260, 310, 360), five at Y 282 (X 135, 185, 235, 285, 335) and three at Y 332 (X 185, 235, 285). No crown.\nIf yours looks like a watermelon slice, that usually comes from a pinkish red, a green edge or a few dark seeds. A pomegranate is deep red and packed with many pale, juicy seeds, so keep the seeds close together and drop-shaped.\nWhy it is clearly different: the outline, the main feature (seeds instead of a crown) and the overall silhouette all changed. It still says pomegranate, and the seeds also link to Anar’s seed-dot pattern from lesson 6.\nSmall test: at 1 cm the seeds merge into a texture, so the tiny version uses five larger seeds.", label:"Model answer to Your turn 3"}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Thinking “I didn’t copy it, so it’s fine”","Check for accidental look-alikes anyway"],["Changing only the color of a look-alike","Change the mark as a whole"],["Assuming a registration protects everywhere","Rights are by country, or region, and by class"],["Adding ® to an unregistered mark","Use ® only for registered marks; ™ is a claim"],["Choosing a name that only describes the goods","Choose a distinctive name"],["Treating this lesson as legal advice","Ask a trademark professional for real decisions"]]}
    ]},
    {h:"Key words: trademarks", body:[
      {terms:["trademark","trademark-registration","trademark-class","trademark-symbols","likelihood-of-confusion"]}
    ]},
    {h:"Key words: originality and checks", body:[
      {terms:["distinctive-mark","look-alike-logo","trademark-search","reverse-image-search"]},
      "Read more: WIPO’s free guide [Making a Mark: An Introduction to Trademarks for Small and Medium-sized Enterprises](https://tind.wipo.int/record/29006), and WIPO’s page on [trademarks](https://www.wipo.int/en/web/trademarks)."
    ]}
   ],
   try:[
    {id:"d1u10-l9-x1", after:0, type:"mcq", q:"According to WIPO, what is a trademark?", options:[
      {t:"A sign that tells one business’s goods or services apart", ok:true, why:"WIPO: “a sign capable of distinguishing the goods or services of one enterprise from those of other enterprises.”"},
      {t:"Any creative drawing, protected automatically when it is made", why:"That describes copyright."},
      {t:"A certificate that a product is of high quality", why:"A trademark shows who a product comes from, not its quality."},
      {t:"A business’s registered company name, which must also be its logo", why:"A company name and a trademark are different things, and logos are separate."}
    ]},
    {id:"d1u10-l9-x2", after:1, type:"sort", q:"Sort each statement: copyright or trademark?", buckets:["Copyright","Trademark"], items:[
      {t:"Starts automatically when a work is made", b:0, why:"In most countries, copyright needs no registration."},
      {t:"Asks whether customers could be confused", b:1, why:"Confusion about who goods come from is the trademark question."},
      {t:"Registered for particular goods and services", b:1, why:"Trademarks are registered in classes."},
      {t:"Asks whether a creative work was copied", b:0, why:"Copying of expression is the copyright question."},
      {t:"Can be renewed again and again", b:1, why:"Registrations usually last ten years and can be renewed."}
    ]},
    {id:"d1u10-l9-x3", after:1, type:"mcq", q:"Mei registers her café’s name and logo as a trademark in Canada. Is the mark registered in Australia too?", options:[
      {t:"No: rights are territorial, so she must apply there too", ok:true, why:"Protection is national or regional. The Madrid System can help her apply in many countries."},
      {t:"Yes: a registration covers every country", why:"There is no single worldwide registration."},
      {t:"Yes, but only for English-speaking countries", why:"Language doesn’t decide it; each country’s office does."},
      {t:"Yes: the logo is copyrighted, so it is registered everywhere", why:"Copyright and trademark registration are different systems."}
    ]},
    {id:"d1u10-l9-x4", after:1, type:"mcq", q:"What is the Nice Classification used for?", options:[
      {t:"Sorting goods and services into classes", ok:true, why:"It has 45 classes: 34 for goods and 11 for services."},
      {t:"Ranking logos from the nicest to the least nice", why:"Nice is the city in France where the agreement was made."},
      {t:"Choosing colors for a brand", why:"It is about goods and services, not design."},
      {t:"Deciding which of two designers owns a disputed logo", why:"It classifies goods and services for trademark applications."}
    ]},
    {id:"d1u10-l9-x5", after:3, type:"mcq", fig:'<svg viewBox="0 0 340 170"><g class="d-panel" stroke-width="1.5"><rect x="8" y="8" width="156" height="72" rx="6"/><rect x="176" y="8" width="156" height="72" rx="6"/><rect x="8" y="90" width="156" height="72" rx="6"/><rect x="176" y="90" width="156" height="72" rx="6"/></g><text x="20" y="28" font-weight="bold">A</text><circle class="d-sage" cx="60" cy="52" r="16" stroke-width="2"/><text x="84" y="50" class="s">plant shop</text><text x="84" y="66" class="s">vs plant shop</text><text x="188" y="28" font-weight="bold">B</text><circle class="d-sage" cx="228" cy="52" r="16" stroke-width="2"/><text x="252" y="50" class="s">plant shop</text><text x="252" y="66" class="s">vs tire shop</text><text x="20" y="110" font-weight="bold">C</text><path class="d-gold" d="M46 150 L60 116 L74 150 Z" stroke-width="2"/><text x="84" y="132" class="s">plant shop</text><text x="84" y="148" class="s">vs tire shop</text><text x="188" y="110" font-weight="bold">D</text><rect class="d-lup" x="214" y="118" width="28" height="28" stroke-width="2"/><text x="252" y="132" class="s">plant shop</text><text x="252" y="148" class="s">vs bakery</text></svg>', alt:"Four cases. A: a green leaf circle logo, a plant shop against another plant shop with a very similar logo. B: the same similar logos, a plant shop against a tire shop. C: a triangle logo, a plant shop against a tire shop. D: a square logo, a plant shop against a bakery.", q:"In each case, the first business has a green circle logo, and the second uses the logo shown. Which case has the highest risk of confusion?", options:[
      {t:"A", ok:true, why:"Similar marks and the same kind of business: the highest risk."},
      {t:"B", why:"The marks are similar, but plant shops and tire shops are unrelated."},
      {t:"C", why:"Different marks and unrelated businesses: low risk."},
      {t:"D", why:"Different marks and fairly unrelated businesses."}
    ]},
    {id:"d1u10-l9-x6", after:2, type:"mcq", q:"Your client’s logo is new and not registered anywhere. May you put ® next to it?", options:[
      {t:"No: ® is only for registered marks", ok:true, why:"In many countries false use of ® is an offense. ™ can show a claim without registration."},
      {t:"Yes: ® just means “this is a logo”", why:"® means registered."},
      {t:"Yes, if the logo is original and drawn by you", why:"Originality doesn’t make a mark registered."},
      {t:"Yes, but only on the website", why:"The rule doesn’t depend on the medium."}
    ]},
    {id:"d1u10-l9-x7", after:3, type:"mcq", q:"Which name for a bakery will be easiest to protect as a trademark?", options:[
      {t:"Hoshi Bakery", ok:true, why:"“Hoshi” is unexpected for bread, so it is distinctive."},
      {t:"Fresh Bread Bakery", why:"It only describes the goods, so it is weak or not registrable."},
      {t:"Good Bakery", why:"Praise words like “good” describe, so they are weak."},
      {t:"The Bakery", why:"A generic word can’t point to one business."}
    ]},
    {id:"d1u10-l9-x8", after:5, type:"mcq", q:"Ravi has searched the name, the trademark database and a reverse image search tool for his new logo, and asked a few people about it. One result is close, in the same kind of business. When should he decide what to do about it?", options:[
      {t:"Now, before money is spent on signs or printing", ok:true, why:"Changing a design or getting advice is cheap before production and expensive after."},
      {t:"After the signs are made, if the other business complains", why:"A late change costs much more, and the confusion may already have happened."},
      {t:"Only if the other business has registered its mark in every country", why:"Rights are by country; a registration in his own country is enough to matter."},
      {t:"Never: a search result can’t be a problem if he didn’t copy it", why:"Accidental look-alikes can still confuse customers."}
    ]},
    {id:"d1u10-l9-x9", after:4, type:"mcq", fig:'<svg viewBox="0 0 340 130"><rect class="d-panel" x="20" y="10" width="120" height="100" rx="8" stroke-width="1.5"/><circle class="d-sage" cx="80" cy="60" r="36" stroke-width="2.5"/><path class="d-ink" d="M62 82 C62 58 80 44 96 42 C96 66 80 82 62 82 Z" stroke-width="2.5"/><text x="80" y="126" text-anchor="middle" class="s">Ana’s logo</text><rect class="d-panel" x="200" y="10" width="120" height="100" rx="8" stroke-width="1.5"/><circle class="d-sage" cx="260" cy="60" r="36" stroke-width="2.5"/><path class="d-ink" d="M244 80 C244 58 260 46 276 44 C276 66 262 80 244 80 Z" stroke-width="2.5"/><text x="260" y="126" text-anchor="middle" class="s">Garden center</text></svg>', alt:"Two logos side by side, both a leaf inside a green circle. They differ only slightly in the leaf’s size and angle. The left one is Ana’s; the right one belongs to a garden center.", q:"Ana finds that her simple leaf-in-a-circle logo looks very like a garden center’s logo in her town. She never saw it before. What should she do?", options:[
      {t:"Change the design clearly, since the fields are related", ok:true, why:"Similar marks and related businesses mean high risk, copied or not."},
      {t:"Nothing: she didn’t copy it, so there is no problem", why:"Confusion can happen even with an accidental look-alike."},
      {t:"Change the green to a slightly different green and keep the rest", why:"Marks are compared as a whole; a small color change is not enough."},
      {t:"Add ® so that people know hers is the real one", why:"® is only for registered marks, and it doesn’t remove confusion."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Look at a trademark office", how:["Find your country’s trademark office website. Look for its free search page.","Search for one well-known local brand. What classes is it registered in?"]},
     {t:"Look-alike walk", how:["Notice logos in one shopping street that look similar to each other.","Are the businesses related? Would you ever confuse them?"]},
     {t:"Reflect", how:["Which check surprised you most?","Would you change the name or the mark of any business in this unit after this lesson?"]}
   ], proof:"Your notes on five confusion cases, your search results for one of your marks, and a “Before” and “After” mark saved in the lab."},
   sources:[
     {t:"WIPO: Trademarks", url:"https://www.wipo.int/en/web/trademarks"},
     {t:"USPTO: Likelihood of confusion (similar marks, related goods; the Delta example)", url:"https://www.uspto.gov/trademarks/search/likelihood-confusion"},
     {t:"WIPO: Nice Classification FAQ", url:"https://www.wipo.int/en/web/classification-nice/faq"},
     {t:"WIPO: Global Brand Database", url:"https://www.wipo.int/en/web/global-brand-database/index"},
     {t:"Tobunken: The Olympic emblem withdrawn (2015)", url:"https://www.tobunken.go.jp/materials/nenshi-en/919236.html"},
     {t:"UK IPO: trade marks earlier rights fact sheet", url:"https://www.gov.uk/government/publications/trade-marks-earlier-rights/earlier-rights-fact-sheet--2"}
   ]
  },
  /* ===================== LESSON 11 (id l10) · Practice: the card ===================== */
  {id:"d1u10-l10", title:"Practice: an identity for a local business", minutes:75,
   hook:{q:"You are about to design Spoke & Chain’s logo and card again. What should you decide first?", options:["The brand words and the concept","The color of the name","Which symbol looks coolest"], answer:0,
     reveal:"**The brand words and the concept.** In lesson 1 you probably started with a symbol and some colors. Now you start with a short plan: who Rosa’s customers are, three brand words, the rivals, the kind of logo and one idea you can say in a sentence. Then you make the card again and compare it with your first version. In lesson 12 you grow it into a small system."},
   goals:[
     "Plan a small identity: brand words, logo kind, concept, colors, type and versions",
     "Make a logo and business card for Spoke & Chain, and compare it with your starting version",
     "Test the new card small and with another person, and say what changed"
   ],
   learn:[
    {h:"Everything from this unit", body:[
      {lead:"You now have the main tools of identity design. Here they are as a checklist."},
      {table:[["Lesson","Check"],["1 Identity","I know the touchpoints, from huge to tiny"],["2 Logo types","The kind of logo fits the name and the touchpoints"],["3 Brief to sketches","Three brand words; many thumbnails; a concept in one sentence"],["4 Simple and small","Works at 1 cm, in one color and reversed"],["5 Color and type","A small palette with roles; text passes 4.5 : 1; one or two typefaces"],["6 The system","Horizontal and stacked lockups, a submark, a device, a voice"],["7 and 8 Brand guide","Clear space, minimum size, codes with jobs, type, don’ts"],["9 Mockups","Tested at real size, shown honestly"],["10 Trademarks","Searched for look-alikes; no ® unless registered"]]},
      "This lesson and the next use all of them, in a small way, for one business."
    ]},
    {h:"Plan the identity", body:[
      {h:"Your turn 1"},
      "Here is Rosa’s brief again, with a few more facts from a conversation.",
      {ex:"Spoke & Chain, 18 Harbor Street. Owner: Rosa Delgado.\nWork: repairs everyday bikes fast; restores old bikes with care; sells used bikes she has fixed.\nCustomers: people who ride to work, students, families, older riders. Many are nervous about repairs and prices.\nRosa’s words: “I want people to trust me with their bike. No jargon, fair prices, and I explain what I fix.”\nRivals: a big sports chain store (red and black, aggressive racing look) and a hardware store that also fixes bikes (plain, no logo).\nTouchpoints: the sign, business cards, a round sticker on every repaired bike, a social profile and posts, receipts.", label:"Rosa’s brief"},
      "On paper, write a short plan:",
      {ol:[
        "**Three brand words**, and one thing Rosa’s brand is **not**.",
        "**Kind of logo** and why.",
        "**Concept:** one sentence. Then draw at least **ten thumbnails** and circle the best.",
        "**Palette:** a main color, an accent and neutrals, with roles. Note which colors may be used for text.",
        "**Type:** one or two typefaces.",
        "**Versions:** which lockups and a submark, and where each is used."
      ]},
      "A model plan is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Brand words: reliable, friendly, practical. Not: racing or aggressive.\nKind: a combination mark. The name must be read (new business), and the symbol must work alone on the round sticker and the profile picture.\nConcept: “a chain link that also reads as S and C”. Other thumbnails: a wrench as a wheel spoke, a wheel with a heart for a hub, a bike bell. The chain-link idea was the most distinctive; wheels and wrenches are everywhere.\nPalette: navy #1F3A5F main (text and logo, 11.48 : 1 on white); signal yellow #F4B942 accent for shapes and stickers, never text on white (1.77 : 1); warm white #FBF6EE; light gray for lines.\nType: Jost 600 for the name, Inter 400 for small text.\nVersions: horizontal lockup (sign, card, receipts); stacked lockup (social posts); submark: the chain link alone in a yellow circle (sticker, profile picture).", label:"Model plan"},
      "Notice how the plan avoids the rivals: not red and black, not a racing look. The yellow is practical too: it is the color of safety gear, and it stands out on a bike frame."
    ]},
    {h:"Make the card again", body:[
      "Now return to the task from the very start of this unit. Use your plan. The lab will show your starting version and this one together.",
      {h:"Your turn 2"},
      {lab:"design", tool:"poster", task:"d1u10-l1-s0-after", start:"card-business", textLabel:"Your brief", t:"Final task: a logo and a business card",
       prompt:"Make Spoke & Chain’s logo and business card again, using your plan and what you learned in this unit. Then save, and compare it with your starting version.",
       text:"**Final task: a logo and a business card.**\n\nThis is the same task as in lesson 1. Rosa Delgado runs **Spoke & Chain**, a small bike repair workshop. She fixes everyday bikes and restores old ones. Her customers are people who ride to work, students, families and older riders.\n\n**On the card:**\n- Rosa Delgado\n- Bicycle repair and restoration\n- Spoke & Chain, 18 Harbor Street\n- +1 555 0142 · rosa@example.com\n\n**Ideas from this unit:** a combination mark whose symbol also works alone; one concept you can say in a sentence; simple shapes that work at 1 cm; one main color and one accent, with text at 4.5 : 1 or more; one or two typefaces; one alignment and clear groups; nothing near the edges. Make sure **Grid** is on. Build the symbol from **＋ Shape** blocks or use **＋ Symbol** (for example **Bicycle** or **Wrench**), and keep it simple. For a chain link, add two **Pill** shapes, set both to **Fill: none (outline only)** with the same **Thickness**, and let them overlap; filled Pills would merge into one blob.\n\nThe lab shows your starting version and this one together, so you can compare them.",
       rubric:["My card has a logo for Spoke & Chain","The business name is easy to read","Rosa’s name, address, phone and email are all on the card","Nothing touches the edges of the card","The logo and the text look like they belong together","I saved my card in the lab"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {fig:'<svg viewBox="0 0 340 210"><rect class="d-panel" x="20" y="10" width="300" height="172" rx="4" stroke-width="2"/><g class="d-ink" stroke-width="6" fill="none"><rect x="42" y="30" width="34" height="20" rx="10"/><rect x="62" y="40" width="34" height="20" rx="10"/></g><text x="108" y="44" font-weight="bold">Spoke &amp; Chain</text><text x="108" y="62" class="s">Bicycle repair and restoration</text><rect class="d-gold" x="42" y="86" width="40" height="5" stroke-width="0"/><text x="42" y="120" font-weight="bold">Rosa Delgado</text><text x="42" y="146" class="s">18 Harbor Street</text><text x="42" y="164" class="s">+1 555 0142 · rosa@example.com</text><circle class="d-gold" cx="278" cy="138" r="26" stroke-width="2"/><g class="d-ink" stroke-width="4" fill="none"><rect x="260" y="128" width="22" height="13" rx="6.5"/><rect x="274" y="135" width="22" height="13" rx="6.5"/></g><text x="170" y="202" text-anchor="middle" class="s">Front of the card, with the submark at the lower right</text></svg>', alt:"A model business card. At the top left, a symbol of two linked rounded rectangles like a chain link, with Spoke and Chain in bold beside it and Bicycle repair and restoration below. A short yellow bar. Then Rosa Delgado in bold, the address, and the phone and email. At the lower right, the chain-link submark inside a yellow circle.", cap:"A model: the horizontal lockup at the top, one left edge, the submark as a small signature."},
      "The exact settings for this model are in the next part, so you can rebuild it in the lab.",
      "Your card can look very different and be just as strong. Check it against the rubric and the checklist at the start of this lesson."
    ]},
    {h:"Rebuild the model", body:[
      {ex:"Colors: navy #1F3A5F and signal yellow #F4B942 on the white card. Sizes in points; delete the card’s three text blocks or retype them.\nSymbol: two Pills, navy, Fill: none (outline only), Thickness 4, Width 32, Height 18, at X 14, Y 14 and X 32, Y 24. They overlap like a chain link that also suggests an S and a C, with lines thick enough to survive at 1 cm.\nTop: “Spoke & Chain” in Jost 600, Size 13, Line height 1.20, navy, at X 72, Y 14, Width 166; “Bicycle repair and restoration” in Inter 400, Size 8, at X 72, Y 32, Width 166.\nAccent: a yellow Box at X 14, Y 58, Width 28, Height 4.\nContact: “Rosa Delgado” in Inter 700, Size 10, Line height 1.20, at X 14, Y 74, Width 150; then “18 Harbor Street” Enter “+1 555 0142 · rosa@example.com” in Inter 400, Size 8, Line height 1.40, at X 14, Y 92, Width 160. All navy, on one left edge 14 pt from the card’s edge.\nSubmark: a yellow Circle at X 196, Y 88, Width 42, Height 42, with two smaller navy Pills inside (Fill: none, Thickness 2.5, Width 18, Height 11) at X 203, Y 100 and X 213, Y 107. Navy on yellow is 6.49 : 1.\nSquint test: the name and the chain link first, then Rosa, then the details.", label:"Model answer to Your turn 2"}
    ]},
    {h:"Compare your two cards", body:[
      {h:"Your turn 3"},
      "Open the comparison in the Design Lab and drag the wipe slider, or export both versions with **⤓ Export PNG** and look at them side by side.",
      {ol:[
        "**Describe** each version: the logo, the colors, the type, the layout.",
        "**Analyze** each version with the checklist at the start of this lesson. Which checks does each pass?",
        "**Test small:** zoom out until the card is about 3 cm wide on your screen. Which logo still works?",
        "**Test with a person:** show the final card to someone for five seconds. Ask what the business does and what it feels like.",
        "**Write** four sentences: what changed most, why it is better, what your tester said, and what you would still improve."
      ]},
      "An example comparison is at the start of the next part."
    ]},
    {h:"An example comparison", body:[
      {ex:"Start: a bicycle symbol in red, a wrench in gray and a star in yellow; the name in a script font; the text centered, with Rosa’s phone number jammed into the corner. At 3 cm, the bicycle’s spokes turned into a gray blur.\nFinal: one chain-link symbol in navy, one accent, two typefaces, everything on one left edge. At 3 cm, the chain link and the name still read clearly.\nTester: “A bike repair place. It looks friendly and like they know what they’re doing.”\nBiggest change: starting from three brand words and one concept, instead of from symbols.\nStill to improve: the chain link could look like a paper clip. I would test it with more people and maybe add a small gap so it looks more like a chain.", label:"Example comparison from a learner"},
      "The last line of the example shows real progress: seeing a possible problem, and knowing how to test it."
    ]},
    {h:"Key words", body:[
      {terms:["combination-mark","logo-concept","brand-palette","logo-lockup","submark","look-alike-logo"]}
    ]}
   ],
   try:[
    {id:"d1u10-l10-x1", after:0, type:"match", q:"Match each problem with the lesson idea that fixes it.", pairs:[["The logo turns into a blur at 1 cm","The reduction test: simplify","Lesson 4: thicker lines, fewer parts."],["The yellow text is hard to read","Check contrast: 4.5 : 1 for text","Lesson 5: use the accent for shapes."],["The wide logo is cut off in the profile circle","Use the submark","Lesson 6: plan versions for each space."],["The logo looks like a rival’s logo","Change the design as a whole","Lesson 10: similar marks and related goods."]]},
    {id:"d1u10-l10-x2", after:2, type:"mcq", q:"Why is a combination mark a good choice for Spoke & Chain?", options:[
      {t:"People must read the name, and the symbol must work alone", ok:true, why:"New customers need the name; the sticker and profile picture need the symbol alone."},
      {t:"Combination marks are always the most beautiful kind", why:"No kind is always best; it is chosen for the name and the touchpoints."},
      {t:"It is the only kind that can be registered as a trademark", why:"Every kind of logo can be a trademark."},
      {t:"Emblems and wordmarks are not allowed for bike shops", why:"There is no such rule."}
    ]},
    {id:"d1u10-l10-x3", after:2, type:"mcq", fig:'<svg viewBox="0 0 340 120"><text x="10" y="18" font-weight="bold">A</text><g class="d-ink" stroke-width="1"><circle cx="58" cy="66" r="18"/><circle cx="110" cy="66" r="18"/><path d="M58 48 V84 M40 66 H76 M45 53 L71 79 M71 53 L45 79 M110 48 V84 M92 66 H128 M97 53 L123 79 M123 53 L97 79 M58 66 L80 40 L110 66 M80 40 H100"/></g><text x="190" y="18" font-weight="bold">B</text><g class="d-ink" stroke-width="7" fill="none"><rect x="222" y="48" width="48" height="26" rx="13"/><rect x="250" y="62" width="48" height="26" rx="13"/></g></svg>', alt:"Two marks for Spoke & Chain. A is a thin-line bicycle with many spokes. B is a chain link made of two thick, overlapping rounded rectangles.", q:"Which mark will work better on a 4 cm round sticker and a tiny profile picture?", options:[
      {t:"A", why:"The thin spokes blur together when small."},
      {t:"B", ok:true, why:"Thick lines and one simple idea survive small sizes."}
    ]},
    {id:"d1u10-l10-x4", after:4, type:"spot", q:"A learner describes their final card. Tap the choices that break this unit’s checklist.", ask:"break the checklist", parts:[
      "My card has ",
      {t:"the horizontal lockup at the top", flag:false, why:"A planned version that suits a wide card."},
      ", ",
      {t:"the phone number in yellow on white", flag:true, why:"Yellow on white is only about 1.8 : 1; text needs 4.5 : 1."},
      ", ",
      {t:"two typefaces", flag:false, why:"One or two typefaces is the goal."},
      ", ",
      {t:"the email touching the bottom edge", flag:true, why:"Text needs a margin; nothing should touch the edges."},
      " and ",
      {t:"the logo stretched to fill the width", flag:true, why:"Logos must keep their proportions."},
      ". Everything is ",
      {t:"lined up on one left edge", flag:false, why:"One alignment keeps the card calm and clear."},
      "."
    ]},
    {id:"d1u10-l10-x5", after:4, type:"mcq", fig:'<svg viewBox="0 0 340 120"><text x="10" y="16" font-weight="bold">A</text><rect class="d-panel" x="10" y="22" width="150" height="90" rx="3" stroke-width="1.5"/><rect class="d-inkf" x="22" y="34" width="70" height="8"/><rect class="d-softf" x="22" y="48" width="96" height="5"/><rect class="d-softf" x="22" y="84" width="80" height="5"/><rect class="d-softf" x="22" y="94" width="104" height="5"/><text x="180" y="16" font-weight="bold">B</text><rect class="d-panel" x="180" y="22" width="150" height="90" rx="3" stroke-width="1.5"/><rect class="d-inkf" x="220" y="30" width="70" height="8"/><rect class="d-softf" x="234" y="46" width="90" height="5"/><rect class="d-softf" x="182" y="78" width="80" height="5"/><rect class="d-softf" x="200" y="104" width="104" height="5"/></svg>', alt:"Two business cards drawn as bars. In A, every line starts at the same left edge with a margin, in two groups. In B, the lines start at different places, one touches the left edge and one is near the bottom edge.", q:"Which card follows the layout checks from this unit?", options:[
      {t:"A", ok:true, why:"One left edge, clear groups and a margin all around."},
      {t:"B", why:"Mixed starting points, uneven gaps and text near the edges."}
    ]},
    {id:"d1u10-l10-x6", after:2, type:"sort", q:"Rosa’s plan has many parts. Which go in the brief, and which in the brand guide?", buckets:["Brief (before designing)","Brand guide (after designing)"], items:[
      {t:"Who the customers are", b:0, why:"The brief describes the people the design is for."},
      {t:"Three brand words", b:0, why:"They guide the design, so they come first."},
      {t:"The rivals and their colors", b:0, why:"You study rivals before you design."},
      {t:"The minimum size of the chain-link logo", b:1, why:"It comes from testing the finished logo."},
      {t:"The HEX code of the navy", b:1, why:"Exact codes are decided during design and recorded in the guide."},
      {t:"Don’t stretch the logo", b:1, why:"Misuse rules belong in the guide."}
    ]},
    {id:"d1u10-l10-x7", after:7, type:"order", q:"Put the main steps of this unit’s identity process in order.", items:[
      {t:"Write the brief and choose three brand words", why:"Every later choice is tested against them."},
      {t:"Draw many thumbnails and choose a concept", why:"Get past the obvious ideas first."},
      {t:"Build the mark and test it small, in one color and reversed", why:"A concept is only useful once it survives these tests."},
      {t:"Build the lockups and the submark", why:"The versions come from the tested mark."},
      {t:"Write the brand guide", why:"The guide records the versions, colors and type that were decided."},
      {t:"Test in place and check for look-alikes", why:"Do this before money is spent on production."}
    ]},
    {id:"d1u10-l10-x8", after:0, type:"mcq", q:"Rosa is ready to print 500 cards and order a metal sign. Which last checks are most important?", options:[
      {t:"A real-size test and a look-alike search", ok:true, why:"These catch the costly problems: an unreadable sign and a confusing mark."},
      {t:"Adding ® to the logo so that it is protected", why:"® is only for registered marks."},
      {t:"Making the logo more detailed so that it looks expensive", why:"More detail makes it weaker at small sizes."},
      {t:"Changing the colors once more so that they feel fresh", why:"Changing now would break the plan and the guide."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Your own before and after", how:["Find something you made before this unit: a flyer, a sign for an event, a profile picture.","Write three things you would change now, and which lesson each change comes from."]},
     {t:"Share and test", how:["Show your final Spoke & Chain card to two people who didn’t see the first one.","Ask what kind of business it is and how it feels. Write down their words."]},
     {t:"Reflect", how:["What changed most between your two cards?","Which check from the list at the start of this lesson was hardest to pass?"]}
   ], proof:"A written plan with thumbnails, a final card saved in the lab, and a written comparison with your tester’s words."}
  },
  /* ===================== LESSON 12 (id l12) · Practice: grow it into a system ===================== */
  {id:"d1u10-l12", title:"Practice: grow the identity into a system", minutes:70,
   hook:{q:"Rosa loves her new card. Tomorrow she wants to order 500 cards, a metal sign and 200 bike stickers. What should she do first?", options:["Tape up a real-size print and search for look-alikes","Order everything now, while the design feels fresh","Add ® to the logo so nobody can copy it"], answer:0,
     reveal:"**Test first.** A paper print taped where the sign will go costs almost nothing; a metal sign that nobody can read from the street costs a lot. A look-alike search takes twenty minutes; a new name after 500 cards takes much longer. And ® is only for registered marks (lesson 10). In this lesson you grow the card into a small system, write its rules, and run the last checks."},
   goals:[
     "Apply the Spoke & Chain identity to a second touchpoint, a social post",
     "Write five rules that someone else could follow",
     "Run the last checks before production: a real-size test and a look-alike search"
   ],
   learn:[
    {h:"From one card to a system", body:[
      {lead:"One good card is a start. An identity is the same look on every touchpoint, with rules that others can follow."},
      "In lesson 11 you made Spoke & Chain’s card. Now take the same symbol, colors and typefaces to a different shape, a square post. Then write the rules down, and test the identity in the real world before Rosa spends money.",
      {table:[["Step","From lesson"],["A second touchpoint, with a planned logo version","6 and 9"],["Five rules: versions, colors, type, clear space, one don’t","7 and 8"],["A real-size test","9"],["A look-alike search","10"]]},
      {key:"Test on paper and search online before anyone pays for metal, fabric or a thousand stickers."}
    ]},
    {h:"A second touchpoint", body:[
      {h:"Your turn 1"},
      {lab:"design", tool:"poster", task:"d1u10-l10-s3", start:"social-square", textLabel:"Your brief", t:"Your turn 1: a second touchpoint",
       prompt:"Use your Spoke & Chain identity on a square social post for a free safety check.",
       text:"**A second touchpoint.**\n\nRosa wants a square post for her social profile.\n\n**Words:**\n- Free bike safety check\n- Brakes, tires and lights checked in 10 minutes\n- Every Saturday in May · 10 a.m. to noon · Spoke & Chain, 18 Harbor Street\n\n1. Make sure **Grid** is on. Replace the repair café text with these words. Press Enter where you want a line to break, so the lab doesn’t break it for you.\n2. Use the same colors, typefaces and symbol as your final card. Use the **stacked lockup** or the **submark**. For the chain link, use two **Pill** shapes with **Fill: none (outline only)**, as on the card.\n3. Delete the picture and use a plain color band, or change its **Pattern colors** to **My palette**.\n4. Tap **Safe zones** and keep the words and logo inside them. Check that every text block shows ✓ under **Color**, and that nothing has a red dashed outline.\n5. Save.",
       rubric:["The post uses the same symbol, colors and typefaces as my card","A planned logo version is on the post","The main message is the first thing I notice","Words and logo stay inside the safe zones","All text passes contrast, and nothing overlaps","I saved the post in the lab"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Start: delete all four blocks of the repair café post. Page and grid → Background → Custom color #FBF6EE. Sizes in pixels.\nBand: a navy #1F3A5F Box at X 0, Y 0, Width 1080, Height 360.\nSubmark: a yellow #F4B942 Circle at X 72, Y 72, Width 216, Height 216. On it, two navy Pills, Fill: none, Thickness 14, Width 96, Height 54, at X 104, Y 138 and X 160, Y 168.\nHeading: “Free bike” Enter “safety check”, in Jost 600, Size 96, Line height 1.05, navy, at X 72, Y 420, Width 936.\nDetail: “Brakes, tires and lights checked” Enter “in 10 minutes”, in Inter 400, Size 40, Line height 1.30, navy, at X 72, Y 660, Width 936.\nWhen and where: “Every Saturday in May · 10 a.m. to noon” Enter “Spoke & Chain, 18 Harbor Street”, in Inter 600, Size 34, Line height 1.30, navy, at X 72, Y 820, Width 936. It ends at about Y 908.\nNo yellow text: navy on warm white passes easily, and yellow is for shapes only.", label:"Model answer to Your turn 1"},
      "Put your card and your post side by side. Would a stranger know at once that they come from the same shop? If yes, the system works."
    ]},
    {h:"Five rules", body:[
      {h:"Your turn 2"},
      "Rosa’s nephew will make her next posts. In your notes, write **five rules** for Spoke & Chain that he could follow without asking you:",
      {ol:[
        "**Logo versions:** which version goes where.",
        "**Colors:** each color with its code and its job, and which colors may carry text.",
        "**Typefaces:** which fonts, for what.",
        "**Clear space:** measured with a part of the logo.",
        "**One don’t:** the mistake he is most likely to make."
      ]},
      "Keep each rule to one or two sentences. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"1 Logo: horizontal lockup for the sign, cards and receipts; stacked for posts; the chain link in a yellow circle for stickers and the profile picture.\n2 Colors: navy #1F3A5F for text and the logo; signal yellow #F4B942 for shapes only, never text on white (1.77 : 1); warm white #FBF6EE for backgrounds.\n3 Type: Jost 600 for names and headings, Inter for everything else.\n4 Clear space: keep the height of the chain link empty around the logo.\n5 Don’t: stretch the logo, or put it on busy photos.", label:"Model answer to Your turn 2"},
      "Rule 2 does the most work. “Never text on white” stops the mistake that a volunteer with a yellow brand color makes first."
    ]},
    {h:"The last checks", body:[
      {h:"Your turn 3"},
      "Before Rosa orders anything, run the two cheapest checks from this unit.",
      {ol:[
        "**Real size (lesson 9):** export your card with **⤓ Export PNG** and print it at real size, 3.5 × 2 inches, or draw it at that size with a thick pen. Draw the round bike sticker too: a circle 4 cm across with the submark. Look at both at arm’s length, then from 2 meters. Can you still read the name and see the chain link?",
        "**Look-alikes (lesson 10):** run one reverse image search of your chain link, and search “Spoke & Chain” with “bike” in a search engine. Note the closest result, and whether it is in the same kind of business.",
        "Write a short verdict: **ready**, or **change first**, and why."
      ]},
      "An example is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Real size: on the printed card, the name and the chain link read clearly at arm’s length. The address at 8 pt was fine in the hand. On the 4 cm sticker, the chain link read from 2 meters, but the two links almost merged; I opened the overlap a little.\nLook-alikes: the reverse image search found many chain-link icons, mostly in hardware and jewelry; one bike shop in another country used two links in a circle. The name search found no bike shop called Spoke & Chain nearby.\nVerdict: ready after the small change to the sticker. Rosa should still check the name with her country’s trademark office before she orders the metal sign.", label:"Example from a learner"},
      "Notice the last line. Your search lowers the risk; it doesn’t replace an official check for a sign that will hang for years."
    ]},
    {h:"Going further", body:[
      "If you want to keep practicing:",
      {list:[
        "**Draw the logo as a clean vector** in **Inkscape** (free; it needs a computer) and save it as SVG, so it stays sharp at any size. Unit 9 explained paths and nodes ({{vector-paths-basics|vector basics}}).",
        "**Long drawing sessions:** ibisPaint X’s free mode on Windows and Mac is limited to one hour a day. For longer desktop sessions, **Krita** is free with no time limit.",
        "**Design for someone real:** offer a small identity to a friend’s club, stall or project. Start with the brief and the three words.",
        "**Keep it for your portfolio:** Unit 15 asks for a small identity project. Your plan, thumbnails, final card, post and rules are a good start."
      ]},
      "Unit 11 prepares designs like these for print: paper sizes, color for printing, bleed and proofs."
    ]},
    {h:"Key words", body:[
      {terms:["brand-application","clear-space","brand-palette","reverse-image-search","trademark-search"]}
    ]}
   ],
   try:[
    {id:"d1u10-l12-x1", after:0, type:"mcq", q:"Why does Rosa need a second touchpoint before she calls her identity finished?", options:[
      {t:"To check that the look still works in a different shape", ok:true, why:"A card is wide and small; a post is square and seen on a screen. The system must work in both."},
      {t:"Because one card can’t have a logo", why:"The card has a logo; the question is whether the look travels."},
      {t:"So she can use different colors on the post", why:"The point is to keep the same colors."},
      {t:"Because social posts are more important than cards", why:"Neither is more important; both must look like one business."}
    ]},
    {id:"d1u10-l12-x2", after:1, type:"mcq", fig:'<svg viewBox="0 0 340 150"><text x="10" y="18" font-weight="bold">A</text><rect class="d-panel" x="20" y="24" width="120" height="120" stroke-width="2"/><rect class="d-lup" x="20" y="24" width="120" height="40" stroke-width="1.5"/><circle class="d-gold" cx="44" cy="44" r="13" stroke-width="1.5"/><rect class="d-inkf" x="32" y="78" width="80" height="10"/><rect class="d-softf" x="32" y="96" width="90" height="5"/><rect class="d-softf" x="32" y="120" width="70" height="5"/><text x="190" y="18" font-weight="bold">B</text><rect class="d-panel" x="200" y="24" width="120" height="120" stroke-width="2"/><rect class="d-rose" x="200" y="24" width="120" height="40" stroke-width="1.5"/><path class="d-ink" d="M214 52 L224 34 L234 52 Z" stroke-width="2"/><rect class="d-inkf" x="250" y="78" width="66" height="10"/><rect class="d-softf" x="204" y="100" width="90" height="5"/><rect class="d-softf" x="230" y="138" width="88" height="5"/></svg>', alt:"Two square posts. A has a blue band with a gold circle, like the card’s submark, and the text on one left edge with margins. B has a pink band with a new triangle symbol, text starting in different places and a line of text at the very bottom edge.", q:"Rosa’s card uses navy, a yellow circle submark and one left edge. Which post belongs to the same system?", options:[
      {t:"A", ok:true, why:"The same band color, the same submark and one left edge with margins."},
      {t:"B", why:"A new color and a new symbol, and text near the edge: it looks like another business."}
    ]},
    {id:"d1u10-l12-x3", after:1, type:"mcq", q:"Rosa’s heading wraps onto a second line in a place she doesn’t like. What is the simplest fix in the Design Lab?", options:[
      {t:"Press Enter where the line should break", ok:true, why:"A line break you choose keeps related words together."},
      {t:"Make the heading tiny so it fits on one line", why:"A tiny heading loses its job as the first thing to read."},
      {t:"Stretch the text box past the edge of the post", why:"Then words fall into the unsafe area or off the post."},
      {t:"Add spaces until the words move", why:"Spaces are unreliable and break when anything changes."}
    ]},
    {id:"d1u10-l12-x4", after:4, type:"sort", q:"Sort these rules from Rosa’s nephew’s notes.", buckets:["Clear enough to follow","Too vague"], items:[
      {t:"Yellow #F4B942 is for shapes only, never text on white", b:0, why:"A code, a job and a clear don’t."},
      {t:"Keep the height of the chain link empty around the logo", b:0, why:"Measured with a part of the logo, so it works at any size."},
      {t:"Stacked lockup for posts, submark for stickers", b:0, why:"Names the version and the place."},
      {t:"Use the colors nicely", b:1, why:"Everyone will read “nicely” differently."},
      {t:"Leave some room around the logo", b:1, why:"How much is “some”?"}
    ]},
    {id:"d1u10-l12-x5", after:5, type:"mcq", q:"What is the cheapest way to check that Spoke & Chain’s sign will be readable from the street?", options:[
      {t:"Tape a real-size paper print above the door and look from the street", ok:true, why:"One sheet of paper shows distance problems before the sign is made."},
      {t:"Order the metal sign and replace it if needed", why:"That is the most expensive way to find a problem."},
      {t:"Zoom in on the design on a big screen", why:"A screen up close shows nothing about reading from the street."},
      {t:"Ask the sign maker whether it looks good", why:"Test with the real distance, not an opinion."}
    ]},
    {id:"d1u10-l12-x6", after:6, type:"mcq", q:"Rosa’s reverse image search finds a chain-link logo for a jewelry shop in another country. What does this most likely mean?", options:[
      {t:"Lower risk: different goods, different place, but note it", ok:true, why:"Similar marks matter most when the goods are related and the place overlaps."},
      {t:"High risk: she must change the logo at once", why:"Jewelry and bike repair are unrelated, and the shop is in another country."},
      {t:"No risk at all, ever, so she can stop checking", why:"She still needs to check her own country and her own kind of business."},
      {t:"She should add ® so that her logo is protected", why:"® is only for registered marks."}
    ]},
    {id:"d1u10-l12-x7", after:5, type:"order", q:"Put Rosa’s last steps before production in order.", items:[
      {t:"Make the post and write the five rules", why:"The system is decided first."},
      {t:"Print the card and sticker at real size and look at them", why:"Find size problems on paper."},
      {t:"Fix anything the tests show", why:"Change the design while it is still cheap."},
      {t:"Order the cards, stickers and sign", why:"Production comes last."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"A small identity for someone real", how:["Find a friend, relative or group with a small business, stall, club or project. Ask the brief questions from lesson 3.","Make a plan, thumbnails, a logo, a card or post, and five rules. Ask them to try the rules and tell you what was unclear."]},
     {t:"Share and test", how:["Show your card and your post to two people who didn’t see your first card.","Ask what kind of business it is and how it feels. Write down their words."]},
     {t:"Reflect", how:["Which lesson in this unit changed your work most?","What would you like to design next?"]}
   ], proof:"A square post saved in the lab, five written rules, and your real-size and look-alike notes with a verdict."},
   sources:[
     {t:"Inkscape: free and open-source vector graphics editor", url:"https://inkscape.org/"},
     {t:"Krita: free and open-source painting program", url:"https://krita.org/"},
     {t:"WIPO: Global Brand Database", url:"https://www.wipo.int/en/web/global-brand-database/index"}
   ]
  }
  ],
  cpBank:[
   {id:"d1u10-cp01", lesson:"d1u10-l1", level:2, q:"A family restaurant has a logo on its sign, but its menus, website and delivery bags all look different. What would help customers most?", options:[
     {t:"Use the same logo, colors and type everywhere", ok:true, why:"Repetition across touchpoints builds recognition."},
     {t:"Design a new logo for each touchpoint, to keep things interesting", why:"New looks at every touchpoint make it harder to recognize."},
     {t:"Remove the logo from everything except the sign", why:"The other touchpoints still need to look like the restaurant."},
     {t:"Change only the sign, because it is the largest", why:"The problem is the lack of consistency across all touchpoints."}
   ]},
   {id:"d1u10-cp02", lesson:"d1u10-l2", level:2, fig:'<svg viewBox="0 0 340 120"><rect class="d-panel" x="110" y="8" width="120" height="104" rx="8" stroke-width="1.5"/><circle class="d-gold" cx="170" cy="60" r="44" stroke-width="2.5"/><rect class="d-panel" x="130" y="50" width="80" height="20" stroke-width="1.5"/><text x="170" y="65" text-anchor="middle" font-weight="bold">KAVEH</text><path class="d-ink" d="M158 36 H182 M162 86 H178" stroke-width="3" stroke-linecap="round"/></svg>', alt:"A round badge with a band across the middle that holds the word KAVEH, with short lines above and below the band inside the circle.", q:"A rug repair shop uses this logo. The name is inside the badge and can’t be taken out. What kind of logo is it?", options:[
     {t:"An emblem", ok:true, why:"The name and the badge form one piece."},
     {t:"A combination mark", why:"In a combination mark, the symbol and name can be used apart."},
     {t:"A pictorial mark", why:"It isn’t a picture of a real thing."},
     {t:"A lettermark", why:"It shows the full name, not initials."}
   ]},
   {id:"d1u10-cp03", lesson:"d1u10-l3", level:2, q:"Which is the most useful line in an identity brief for a children’s dentist?", options:[
     {t:"Brand words: calm, gentle, cheerful, not childish", ok:true, why:"Specific words, plus what it is not, guide every design choice."},
     {t:"Brand words: professional, high quality, modern and clean", why:"Every dentist says this; it guides nothing."},
     {t:"Logo: a tooth", why:"That jumps to a design before the brief is done, and every dentist uses a tooth."},
     {t:"The designer likes purple", why:"The brief is about the client and customers."}
   ]},
   {id:"d1u10-cp04", lesson:"d1u10-l4", level:2, q:"A logo’s fine lines disappear at favicon size. What is the best fix?", options:[
     {t:"A simpler version with thicker lines for small sizes", ok:true, why:"A responsive set keeps the idea and drops what fails."},
     {t:"Make the favicon larger than 16 pixels on every website", why:"Browsers decide favicon sizes; plan for small."},
     {t:"Add a glow so the lines are easier to see", why:"Effects add blur; simplify instead."},
     {t:"Use a photo of the logo instead", why:"A photo makes detail even harder to see small."}
   ]},
   {id:"d1u10-cp05", lesson:"d1u10-l5", level:2, q:"A bakery’s pink text on white measures 3.2 : 1. It is used for opening hours in small type. What should the designer do?", options:[
     {t:"Darken the pink until small text passes 4.5 : 1", ok:true, why:"A darker version usually still feels like the brand color."},
     {t:"Keep it; brand colors are exempt from contrast rules", why:"Only text inside a logo is exempt."},
     {t:"Make the text smaller so the color looks stronger", why:"Smaller text is harder to read."},
     {t:"Add more pink elsewhere on the page", why:"More pink doesn’t fix the text contrast."}
   ]},
   {id:"d1u10-cp06", lesson:"d1u10-l6", level:2, q:"A yoga studio needs its logo on a tall, narrow banner, a wide website header and a small round sticker. Which set of versions fits?", options:[
     {t:"Stacked, horizontal and submark", ok:true, why:"Each version fits the shape of its space."},
     {t:"The horizontal lockup everywhere, stretched to fit", why:"Logos must never be stretched."},
     {t:"Three different new logos", why:"That breaks the identity; use versions of one logo."},
     {t:"Only the name, typed in any font", why:"That loses the identity system."}
   ]},
   {id:"d1u10-cp07", lesson:"d1u10-l7", level:2, q:"Which rule from a brand guide is clear enough for a printer to follow?", options:[
     {t:"Keep space equal to the symbol’s width on all sides", ok:true, why:"It is exact and works at any size."},
     {t:"Give the logo some breathing room around it when you can", why:"Too vague; every printer will guess differently."},
     {t:"Use our colors in a nice way", why:"Vague, with no codes."},
     {t:"Make the logo look good", why:"Not a rule anyone can check."}
   ]},
   {id:"d1u10-cp08", lesson:"d1u10-l8", level:2, q:"A designer’s mockup shows a logo on a white bag, but the client will use brown paper bags. What should the designer do?", options:[
     {t:"Mock it up on brown paper and test a print", ok:true, why:"Colors change on brown paper; an honest mockup shows that."},
     {t:"Keep the white bag, because it looks cleaner", why:"It hides how the real bag will look."},
     {t:"Add a gold outline so it shows on any bag", why:"Effects are not the fix, and gold may not be in the budget."},
     {t:"Tell the client to switch to white bags", why:"Design for the client’s real materials first."}
   ]},
   {id:"d1u10-cp09", lesson:"d1u10-l9", level:3, q:"Hamid wants to call his new phone repair shop “QuickFix” with a lightning logo. A search shows an existing phone repair chain in his country called “Kwik Fix” with a lightning bolt. What should he do?", options:[
     {t:"Choose a clearly different name and mark", ok:true, why:"Similar sound, similar logo and the same service: high risk of confusion."},
     {t:"Keep it, because the spelling is different", why:"Marks are compared as a whole, including sound."},
     {t:"Keep it, but add ™", why:"™ doesn’t prevent confusion."},
     {t:"Keep the name and change only the color of the bolt", why:"A color change alone is not enough."}
   ]},
   {id:"d1u10-cp10", lesson:"d1u10-l10", level:2, q:"Which order of work fits this unit’s process for a small identity?", options:[
     {t:"Brief, sketches, tests, colors and type, versions", ok:true, why:"Words and concept first; production checks last."},
     {t:"Colors, then logo, then brief", why:"The brief should guide the colors and the logo."},
     {t:"Sign and cards first, then write the brief afterwards", why:"Production comes after design and testing."},
     {t:"Guide first, then sketches", why:"A guide records decisions that the design process makes."}
   ]},
   {id:"d1u10-cp11", lesson:"d1u10-l4", level:2, fig:'<svg viewBox="0 0 340 120"><text x="10" y="18" font-weight="bold">A</text><rect class="d-inkf" x="20" y="26" width="120" height="86" rx="6"/><path class="d-panel" d="M56 96 C56 66 76 48 104 44 C104 76 84 96 56 96 Z" stroke-width="0"/><text x="190" y="18" font-weight="bold">B</text><rect class="d-inkf" x="200" y="26" width="120" height="86" rx="6"/><path class="d-ink" d="M236 96 C236 66 256 48 284 44 C284 76 264 96 236 96 Z" stroke-width="2"/></svg>', alt:"Two dark boxes with a leaf logo. In A the leaf is a solid light shape that stands out clearly. In B the leaf is drawn as a dark outline on the dark box and almost disappears.", q:"Which is a proper reversed version of the leaf logo for a dark T-shirt?", options:[
     {t:"A", ok:true, why:"The light leaf stands out clearly on the dark background."},
     {t:"B", why:"A dark outline on a dark background nearly disappears; a reversed logo is light on dark."},
     {t:"Both", why:"B’s dark outline almost disappears on the dark box."},
     {t:"Neither", why:"A is a proper reversed version: light on dark."}
   ]},
   {id:"d1u10-cp12", lesson:"d1u10-l9", level:2, q:"A client wants a small ® next to her new logo. She hasn’t registered it anywhere. What should the designer say?", options:[
     {t:"Use ™ for now; ® is only for registered marks", ok:true, why:"™ shows a claim; false use of ® is an offense in many countries."},
     {t:"® is fine, because every logo is registered automatically", why:"Trademarks are not registered automatically."},
     {t:"® is fine if the logo is original and drawn by hand", why:"Originality doesn’t make a mark registered."},
     {t:"Neither symbol may ever be used by a small business", why:"Small businesses may use ™, and ® once registered."}
   ]},
   {id:"d1u10-cp13", lesson:"d1u10-l11", level:2, q:"A guide lists five color codes and nothing else. What is the most useful thing to add?", options:[
     {t:"A job for each color, and which colors may carry text", ok:true, why:"Codes say which color; jobs and text pairs say how to use it."},
     {t:"More colors, so people have more choice", why:"A small palette is easier to keep consistent."},
     {t:"A paragraph about the history of each color", why:"Nice, but it doesn’t stop mistakes."},
     {t:"The same codes again in a bigger size", why:"Repeating the codes adds no rule."}
   ]},
   {id:"d1u10-cp14", lesson:"d1u10-l12", level:2, q:"Which two checks should come right before a small business orders signs and printing?", options:[
     {t:"A real-size print test and a look-alike search", ok:true, why:"They catch an unreadable sign and a confusing mark while changes are cheap."},
     {t:"A new color palette and a new typeface", why:"Changing now undoes the plan."},
     {t:"Adding ® and a drop shadow", why:"® needs registration, and effects are a misuse."},
     {t:"A longer brand guide and a slogan", why:"Neither tests the design in the real world."}
   ]}
  ],
  codex:[
   {id:"brand-identity-basics", title:"Brand, visual identity and logo", aka:["brand","brand identity","visual identity","logo","touchpoint"], tags:["identity","branding"],
    summary:"The difference between a brand, a visual identity and a logo, and the touchpoints where people meet a business.",
    levels:{
     starter:[
      "Three words are often mixed up. A **brand** is what people think and feel about a business: its reputation. A **visual identity** is everything people can see that the business controls: the logo, colors, typefaces and pictures. A **logo** is one mark, like a signature.",
      "People meet a business at many **touchpoints**: the sign, a bag, a receipt, the website, a tiny profile picture on a map app. When the same look appears at each one, people recognize the business quickly.",
      {key:"A designer can make an identity. Only the business, over time, makes the brand."}
     ],
     builder:[
      "The OpenStax textbook Principles of Marketing calls a brand “an intangible asset with tangible value”. It is built by service, prices, staff, words and the look together. A visual identity supports the brand by making the business easy to recognize, remember and tell apart from rivals.",
      "Start any identity job by listing touchpoints, from the largest (a sign) to the smallest (a 16-pixel browser icon). Rank them by how often customers see them. For small businesses, accidental touchpoints such as receipts, profile pictures and stickers are often seen more than the sign.",
      "Be honest about limits. An identity helps people find and remember a business; it can’t fix poor service or unclear prices.",
      "Marking goods is old. Potters, masons and silversmiths marked their work; a Song dynasty printing plate from a needle shop in Jinan, China, asks buyers to look for a white rabbit; Japanese merchants used crests on shop curtains. The UK trade mark register opened in 1876, and its first entry, a brewery’s red triangle, is still registered."
     ],
     pro:[
      "Professionals separate three levels of work: **strategy** (what the brand stands for, its audience and position), **identity** (the visual and verbal system) and **expression** (each application). A logo designed without the first level is guesswork.",
      "Consistency matters because recognition grows with repeated exposure: the same mark, colors and type seen again and again become linked to the business. This is repetition, a basic design principle, used across many objects and over time.",
      "Small-business identities succeed with few parts used strictly. Large identities can afford many parts and flexible rules because they also have guides, templates and people to manage them.",
      "When advising a client, describe what an identity will and won’t do, list the touchpoints it must cover, and plan the small and one-color versions from the start."
     ]
    },
    related:["logo-types","identity-systems","brand-mockups","trademarks-originality"],
    sources:[{t:"OpenStax: Principles of Marketing, 9.5 Branding and Brand Development", url:"https://openstax.org/books/principles-marketing/pages/9-5-branding-and-brand-development"},{t:"UK IPO blog: UK trade mark No. 1", url:"https://ipo.blog.gov.uk/2026/01/08/the-red-triangle-that-made-history-celebrating-150-years-of-uk-trade-mark-no-1/"}],
    checked:"2026-12"},
   {id:"logo-types", title:"The six kinds of logo", aka:["wordmark","logotype","lettermark","monogram","pictorial mark","abstract mark","combination mark","emblem","mascot"], tags:["identity","logos"],
    summary:"Wordmarks, lettermarks, pictorial marks, abstract marks, combination marks and emblems: what each is, and when each fits.",
    levels:{
     starter:[
      "Designers often sort logos into six kinds (some lists have five or seven):",
      {list:["**Wordmark:** the full name, specially lettered.","**Lettermark:** initials or a short form.","**Pictorial mark:** a picture of a real thing.","**Abstract mark:** a shape that isn’t a picture of anything.","**Combination mark:** a symbol and the name together, which can also be used apart.","**Emblem:** the name inside a badge or seal, as one piece."]},
      "Some lists add a seventh, the **mascot**: a character used as a logo.",
      {key:"For a new local business, a combination mark is often the safest start."}
     ],
     builder:[
      "**Wordmarks** are clear for short names; many use custom lettering so they don’t look like plain text. **Lettermarks** suit long names but mean nothing to new customers, and many businesses share initials. **Pictorial** and **abstract marks** are small and fast to recognize and cross languages, but alone they mean nothing until learned; famous symbols that stand alone were shown with the name for years first. **Combination marks** are flexible: the symbol can be the profile picture, the name can be the receipt. **Emblems** look traditional and official, but their small words fail at small sizes and the name can’t be removed.",
      "Choose with the name (short or long, known or unknown), the touchpoints (tiny circles, wide signs), the languages of customers, and the feeling in the brief.",
      "If a wordmark starts from a font, check the license. Fonts under the SIL Open Font License may be used in logos; some other licenses need an extra purchase."
     ],
     pro:[
      "The categories are tools for thinking, not strict boxes. A letter shaped like an object is both a lettermark and a pictorial mark; many brands use a combination mark on signs and only the symbol on apps. Plan these as one system with versions.",
      "Pictorial marks risk the obvious: tools of the trade are used by every rival. Abstract marks give something unique, but they need repetition or a story, which a small business may not be able to afford.",
      "Emblems need a simplified version for small sizes, embroidery and favicons. Mascots need a drawing guide (poses, expressions, line weight) or they drift with each new illustrator.",
      "Famous examples, described in words: a flowing red script for a soft drink (wordmark); IBM’s striped letters by Paul Rand (lettermark); an apple with a bite (pictorial); a swoosh by Carolyn Davidson, 1971, and five linked rings by Pierre de Coubertin, 1913 (abstract)."
     ]
    },
    related:["brand-identity-basics","logo-scalability","identity-systems","font-licenses-ofl"],
    sources:[{t:"SIL Open Font License FAQ", url:"https://openfontlicense.org/ofl-faq/"}],
    checked:"2026-12"},
   {id:"logo-design-process", title:"From brief to sketches", aka:["identity brief","brand attributes","logo concept","thumbnails","roughs","mind map"], tags:["identity","process"],
    summary:"How to go from a client conversation to a brief, three brand words, a mind map, many thumbnails and a few developed ideas.",
    levels:{
     starter:[
      "Good logos start with words, not drawings. Talk with the client and write a one-page **identity brief**: the business, the customers, the feeling, the rivals, the touchpoints and any limits.",
      "Choose three **brand attributes**: adjectives such as “welcoming, knowledgeable, rooted”. Then collect ideas in a mind map and draw at least 20 tiny, fast **thumbnails** with a thick pen. The first ideas are usually the obvious ones; keep going.",
      {key:"A concept is an idea you can say in one sentence before you draw it."}
     ],
     builder:[
      "**Brief questions:** What do you do, and what makes you different? Who are your customers? Which three words should people think of? Who are your rivals? Where will people see the logo first? Any must-haves, limits, budget or deadline? Keep the client’s exact words where they matter.",
      "**Attributes** should be specific and could be wrong for a rival. Avoid “quality” and “professional”. Add what the brand is not: “friendly, not childish”.",
      "**Rivals:** put four to eight rival logos side by side. Keep habits that help understanding (a green cross for a pharmacy in many countries); avoid habits that only make everyone look alike.",
      "**Ideas:** a mind map of the name’s meaning, the work, tools, place and feeling. Join two branches to make a concept. **Thumbnails** are small and rough, for your own thinking; **roughs** are larger, cleaner versions of the best (Graphic Design and Print Production Fundamentals, Section 2.5)."
     ],
     pro:[
      "Choose ideas with the brief, not taste: does it match the attributes, differ from rivals, work at 1 cm, express a sayable concept, and sit well next to the name? Develop the three with the most passes.",
      "Present two or three developed directions, each with its concept, its risks and a small test (for example the mark at favicon size). Showing twenty options shifts the design work to the client; showing one gives them no real choice.",
      "Keep dated sketches. They document your process and help if originality is ever questioned.",
      "Time spent on the brief is rarely wasted: most later disagreements with clients are about things the brief never settled."
     ]
    },
    related:["design-brief-guide","design-sketching","logo-types","logo-scalability"],
    read:[{book:"gdppf", where:"Chapter 2 “Design Process”, Section 2.5 “Develop Concepts”"}],
    sources:[{t:"Graphic Design and Print Production Fundamentals, 2.5 Develop Concepts", url:"https://opentextbc.ca/graphicdesign/chapter/2-5-concept-development/"}],
    checked:"2026-12"},
   {id:"logo-scalability", title:"Logos at every size", aka:["reduction test","minimum size","one-color logo","reversed logo","responsive logo","favicon"], tags:["identity","logos","accessibility"],
    summary:"Why logos must work tiny, in one color and reversed, and how to test and simplify them.",
    levels:{
     starter:[
      "A logo must work on a big sign and as a 16-pixel browser icon, in one color on a stamp and in white on a dark shirt.",
      "The **reduction test**: look at the logo at its smallest real size. Thin lines, small gaps, small words and many parts disappear first. Fix them: thicker lines, wider gaps, fewer parts, no small words.",
      {key:"Make the special feature bigger, not more detailed."}
     ],
     builder:[
      "Research points the same way. Henderson and Cote (1998) studied 195 logos and reported that the best-recognized ones were very natural, very harmonious and **moderately** elaborate: not empty, not busy. In a 2015 study by Blake, Nazarian and Castel, only 1 of 85 students drew a very familiar logo correctly from memory. People keep the general shape, so the silhouette must be strong.",
      "Every logo needs a **one-color version** (stamps, engraving, embroidery, cheap print) and a **reversed version** (light on dark). The meaning must be in the shape, not in color or gradients. White lines on dark often look thinner; thicken them slightly.",
      "A **responsive logo** is a family: full logo, logo without tagline, symbol alone, simplified symbol. The **minimum size** for each, in print and on screen, comes from testing and goes into the brand guide."
     ],
     pro:[
      "Test in real conditions: print at actual size, view at a real distance, view screens outdoors, view small versions on low-quality displays and thermal receipts. Squinting or blurring the image shows the silhouette.",
      "Common fixes: open counters and gaps that fill in; add optical compensation (round shapes slightly larger than square ones, as in icon design); reduce the number of strokes; drop the crown, the tagline or the secondary detail in the smallest version.",
      "Some identities draw separate small-size versions by hand rather than scaling one drawing, the same idea as optical sizes in type.",
      "Treat these studies as patterns, not laws. Recognition also depends on exposure: a simple mark becomes memorable only through repetition."
     ]
    },
    related:["drawing-with-shapes","consistent-icon-sets","brand-guidelines-guide","logo-types"],
    sources:[{t:"Henderson & Cote (1998), Guidelines for Selecting or Modifying Logos (PDF)", url:"https://newion.uwinnipeg.ca/~ssingh5/Lm/logo-guide.pdf"},{t:"UCLA: students drawing a logo from memory (2015)", url:"https://www.uclahealth.org/news/release/85-college-students-tried-to-draw-the-apple-logo-from-memory-84-failed"}],
    checked:"2026-12"},
   {id:"brand-color-type", title:"Brand colors and typefaces", aka:["brand palette","brand colors","brand typeface","color codes"], tags:["identity","color","type"],
    summary:"Building a small brand palette with roles and codes, checking contrast, and choosing brand typefaces for personality, languages and license.",
    levels:{
     starter:[
      "A **brand palette** is a short list of colors, each with a job: a main color people remember, an accent for small highlights, a light neutral for backgrounds and a dark neutral for text.",
      "Choose the main color from the brand words, make it different from the rivals, and check that text is readable. Then write the codes down. Choose one or two **brand typefaces** that fit the feeling and stay readable when small.",
      {key:"Few colors and fonts, used the same way every time, are easier to recognize."}
     ],
     builder:[
      "Color meanings are learned and vary by culture and context, so treat charts like “blue means trust” with caution and test with real people.",
      "Contrast: normal text needs at least 4.5 : 1 against its background, large text 3 : 1 (WCAG AA). Text inside a logo has no contrast requirement under WCAG, but the brand’s menus, websites and signs must pass. An accent that fails can still be used for shapes. Darkening a color slightly often makes it pass without changing its character.",
      "Write each color as HEX and RGB for screens, and get CMYK or a spot color for print, ideally with a printed sample.",
      "Typeface checks: personality, range of weights, readability at small sizes, coverage of every script the business uses, and a license that covers logo, print, web and apps."
     ],
     pro:[
      "A distinctive color can become one of a brand’s most valuable assets. In some countries a single color can even be registered as a trademark for specific goods, under strict conditions.",
      "Plan colors for the worst conditions: brown paper bags, one-color stamps, fabric, sunlight on phones, and color vision deficiency. Never let hue alone separate two meanings; keep strong lightness differences.",
      "For bilingual or multilingual brands, choose a type family designed for all scripts (such as many Noto families) or pair faces whose weights and sizes are matched, and test real words in each script.",
      "Font licenses vary: OFL fonts allow any use including logos; some commercial licenses count web views or app installs separately. Record the license with the font files."
     ]
    },
    related:["building-a-palette","wcag-color-contrast","color-and-mood","choosing-typefaces","font-licenses-ofl"],
    sources:[{t:"W3C: Understanding SC 1.4.3 Contrast (Minimum)", url:"https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html"}],
    checked:"2026-12"},
   {id:"identity-systems", title:"Identity systems", aka:["identity system","lockup","submark","graphic device","brand voice","flexible identity"], tags:["identity","systems"],
    summary:"How a logo grows into a kit of parts with rules: lockups, submarks, graphic devices, picture style, voice and flexible rules.",
    levels:{
     starter:[
      "An **identity system** is a kit of parts that work together: logo versions, colors, typefaces, a graphic device, a picture style and a voice.",
      "A **lockup** fixes how the symbol and name sit together: **horizontal** for wide spaces, **stacked** for tall ones. A **submark** is the symbol alone for small spaces. A **graphic device** is a shape or pattern from the logo, used on its own.",
      {key:"Decide once, then repeat."}
     ],
     builder:[
      "Draw each lockup once and save it as a file, so the space between symbol and name never changes. Never stretch a logo to fit; choose the lockup that fits.",
      "Picture rules make photos from different people look like one brand: light, color, angle, real people and products. Illustration and icon rules set one style and line weight.",
      "Voice rules describe how the brand writes, with examples: “short sentences”, “talk to one person”, “say sorry plainly”. Plain words also help accessibility.",
      "A famous early system: in the early 1960s a team led by Otl Aicher at the Ulm School of Design built Lufthansa’s identity around its crane symbol, with set colors, one typeface and strict layouts."
     ],
     pro:[
      "**Flexible identities** keep some parts fixed (shape, typeface) and vary others (color, pattern, content) inside written rules. They need more governance, not less.",
      "Most systems break in type, pictures and words, not in the logo. Audit real materials regularly and fix the templates as well as the individual items.",
      "Build devices from simple parts of the mark: a seed, a vein, a corner. Use them sparingly: one device on a menu is a signature; ten are wallpaper.",
      "Document the system in a guide (see brand guidelines) and provide templates for the most common jobs."
     ]
    },
    related:["brand-guidelines-guide","logo-scalability","consistent-icon-sets","brand-mockups"],
    sources:[{t:"Lars Müller Publishers: Lufthansa and Graphic Design (Aicher and Gruppe E5, 1962–63)", url:"https://www.lars-mueller-publishers.com/a505lufthansa-und-graphic-design"}],
    checked:"2026-12"},
   {id:"brand-guidelines-guide", title:"Brand guidelines", aka:["brand guide","style guide","brand book","clear space","exclusion zone","minimum size","logo misuse","templates"], tags:["identity","guides"],
    summary:"What a brand guide contains, how to set clear space and minimum size, how to show misuse, and why templates help.",
    levels:{
     starter:[
      "A **brand guide** tells other people how to use an identity, so printers, staff and friends don’t have to guess. A small business can start with one page.",
      "Typical contents: logo versions and where to use them, **clear space**, **minimum size**, colors with codes, typefaces, misuse examples (“don’ts”), and contact details.",
      {key:"A good guide answers the questions people would otherwise guess about."}
     ],
     builder:[
      "**Clear space** is the empty area around the logo, usually measured with a part of the logo (the symbol’s width, a letter’s height) so it scales. **Minimum size** comes from the reduction test; give one number for print and one for screens.",
      "**Misuse** pictures show the common mistakes: stretching, recoloring, adding effects, turning, rearranging parts, and placing the logo on busy or low-contrast backgrounds.",
      "**Templates** do the design work: a business card, a social post and a flyer cover most small-business needs.",
      "Famous guides, described in words: the New York City Transit Authority Graphics Standards Manual (1970) by Massimo Vignelli and Bob Noorda of Unimark International, and NASA’s Graphics Standards Manual (1976) for the “worm” logotype by Richard Danne and Bruce Blackburn."
     ],
     pro:[
      "Write for non-designers: plain words, a picture for each rule, file names and where to find them. Date the guide and say who decides questions it doesn’t answer.",
      "Rules about **how** a color may be used (“never for text on white”) prevent more errors than codes alone.",
      "Larger guides add grids and layouts, photography and illustration direction, icon sets, motion, accessibility requirements and co-branding rules. Add sections only when real work needs them.",
      "Keep the guide and the templates in step. When the identity changes, update both and remove old files."
     ]
    },
    related:["identity-systems","logo-scalability","brand-color-type","multi-page-consistency"],
    sources:[{t:"MoMA: NYCTA Graphics Standards Manual (1970)", url:"https://www.moma.org/collection/works/89303"},{t:"NASA: Graphics Standards Manual (1976)", url:"https://www.nasa.gov/image-article/nasa-graphics-standards-manual/"}],
    checked:"2026-12"},
   {id:"brand-mockups", title:"Applying an identity and honest mockups", aka:["brand application","mockup","safe margins","round crop","in-place test"], tags:["identity","production"],
    summary:"Designing each touchpoint for its limits, using mockups to judge and test, keeping mockups honest, and testing in the real place.",
    levels:{
     starter:[
      "Each touchpoint is a small design job with its own limits: a sign seen from far away, a profile picture cropped to a circle, a receipt printed in black, an embroidered cap.",
      "A **mockup** is a picture of the design in a realistic setting. It helps the client imagine it and helps you find problems. Keep mockups honest: real size, real materials, real printing.",
      {key:"Test on paper before you pay for metal, fabric or a thousand stickers."}
     ],
     builder:[
      "Common limits: profile pictures are cut to circles (use a centered submark); apps cover the edges of social posts (keep words and logo away from edges); many phones round app icon corners (keep the main part central); receipts, stamps and bags often allow one color (use the one-color version).",
      "Free mockup files and photos have licenses: some are personal use only, some need credit. Photos of people need the people’s permission.",
      "Label mockups as mockups when you share them, so nobody thinks a sign already exists.",
      "Before production, print at real size, tape it in place, step back to where customers stand, view screen versions outdoors, and ask a few people what they notice first."
     ],
     pro:[
      "Prioritize applications by how often customers see them, not by how fun they are to design. Submarks and one-color versions are used most and designed least.",
      "Specify production details with each application: material, size, ink or thread colors, finishing and quantities. Ask suppliers for proofs or samples (see print production).",
      "A mockup that shows effects the budget can’t buy, such as foil or embossing, sets false expectations and damages trust. Show options with their real costs instead.",
      "Keep a record of the final files and settings for each application, so reorders match."
     ]
    },
    related:["identity-systems","logo-scalability","reuse-in-design","honest-photo-editing"],
    sources:[{t:"Creative Commons: About CC licenses", url:"https://creativecommons.org/share-your-work/cclicenses/"}],
    checked:"2026-12"},
   {id:"trademarks-originality", title:"Trademarks, originality and look-alikes", aka:["trademark","trade mark","registration","Nice Classification","likelihood of confusion","™","®","reverse image search","look-alike"], tags:["identity","law","ethics"],
    summary:"General basics of trademarks in many countries, registration by country and class, likelihood of confusion, the ™ and ® symbols, and how to check for accidental look-alikes. Not legal advice.",
    levels:{
     starter:[
      "WIPO defines a **trademark** as “a sign capable of distinguishing the goods or services of one enterprise from those of other enterprises”: a name, logo or slogan that tells customers who something comes from.",
      "Trademark rights are mostly **by country** (or region) and **by class** of goods and services. The main question in disputes is **likelihood of confusion**: would customers think two products come from the same business?",
      "Simple logos often look like others by accident. Check with searches, including a **reverse image search**, before a business spends money.",
      {warn:"General information only, not legal advice. Laws differ between countries."}
     ],
     builder:[
      "**Copyright vs trademark:** copyright protects creative works automatically; a trademark protects the link between a sign and a business. A logo can have both, though very simple logos may be too simple for copyright in some countries.",
      "**Registration** is with national or regional offices. WIPO’s Madrid System allows one international application naming many members, but protection is decided by each. Registration usually lasts ten years and can be renewed indefinitely (WIPO). Goods and services are listed in the **Nice Classification**: 45 classes, 34 for goods and 11 for services, used by about 150 offices.",
      "In many countries rights go mainly to the first to register; in some, such as the US and the UK, use also gives some rights.",
      "**™** shows a claim; **®** means registered, and false use is an offense in many countries.",
      "**Confusion** depends on the marks as a whole (look, sound, meaning), how related the goods are, and how well known the earlier mark is. Merely descriptive names (“Fresh Bread”) are weak."
     ],
     pro:[
      "**Checks before launch:** search the name with business type and area; search national databases and WIPO’s Global Brand Database (words and image similarity); run reverse image searches (such as Google Lens, Bing Visual Search, TinEye); ask people from the audience; keep dated sketches; get professional advice for important decisions. Check a search tool’s terms before uploading unreleased client work.",
      "If a close look-alike exists in a related field, change the design as a whole; a new color is not enough. Return to the concept and draw it differently.",
      "Protected signs: the red cross and red crescent (Geneva Conventions), national flags and emblems of international organizations are restricted in many countries.",
      "A case in words: Tokyo 2020’s first emblem, chosen in 2015, was withdrawn on September 1, 2015, after a Belgian designer said it looked like his theater logo; the designer of the emblem said he had not copied it. A new emblem by Asao Tokolo was later chosen by public competition."
     ]
    },
    related:["reuse-in-design","brand-identity-basics","logo-design-process","respectful-borrowing"],
    sources:[{t:"WIPO: Trademarks", url:"https://www.wipo.int/en/web/trademarks"},{t:"USPTO: Likelihood of confusion", url:"https://www.uspto.gov/trademarks/search/likelihood-confusion"},{t:"WIPO: Nice Classification FAQ", url:"https://www.wipo.int/en/web/classification-nice/faq"},{t:"WIPO: Making a Mark (free guide)", url:"https://tind.wipo.int/record/29006"}],
    checked:"2026-12"},
   {id:"identity-practice", title:"Practice: a small identity from start to finish", aka:["identity project","capstone identity","before and after"], tags:["identity","practice"],
    summary:"A step-by-step plan for a small identity for a local business, with a checklist, and how to compare a first and final version.",
    levels:{
     starter:[
      "A small identity project has six steps: brief and brand words; thumbnails and a concept; a mark tested small; palette and type; versions and a one-page guide; real-size tests and look-alike checks.",
      "Comparing your first and final versions shows what you learned. Describe both, check both against a list, test both small, and ask someone who hasn’t seen either.",
      {key:"Start from words and a concept, not from a symbol you like."}
     ],
     builder:[
      "**Checklist:** touchpoints listed from huge to tiny; the kind of logo fits the name and touchpoints; three specific brand words; 20+ thumbnails and a one-sentence concept; works at 1 cm, in one color and reversed; small palette with roles, text at 4.5 : 1; one or two typefaces with the right licenses; horizontal and stacked lockups and a submark; clear space, minimum size, codes and don’ts written down; tested at real size; searched for look-alikes.",
      "For a portfolio, show the process too: the brief, thumbnails, the chosen concept, the tests and the final applications."
     ],
     pro:[
      "Free tools: the Design Lab for layouts and simple marks; ibisPaint X for drawing (its free desktop mode is limited to one hour a day); Krita for long painting sessions; Inkscape (needs a computer) for clean vector logos saved as SVG; Penpot for screens.",
      "When working for a real client, agree the brief in writing, show two or three directions with their concepts and risks, and deliver files for every version (vector, PNG, one-color, reversed) with the guide."
     ]
    },
    related:["logo-design-process","logo-scalability","identity-systems","brand-guidelines-guide","trademarks-originality"],
    sources:[{t:"Inkscape", url:"https://inkscape.org/"},{t:"Krita", url:"https://krita.org/"}],
    checked:"2026-12"}
  ],
  terms:[
   {id:"brand", term:"Brand", def:"What people think and feel about a business, product or organization: its reputation. Everything the business does builds it, from its service to its look.", codex:"brand-identity-basics"},
   {id:"brand-identity", term:"Visual identity (brand identity)", def:"The visible parts of a brand that the business controls: its logo, colors, typefaces, picture style and how they are used together.", codex:"brand-identity-basics"},
   {id:"logo", term:"Logo", def:"One mark that stands for a business or organization, like a signature. It can be letters, a picture, a shape or a mix.", codex:"brand-identity-basics"},
   {id:"brand-touchpoint", term:"Touchpoint", def:"Any place where someone meets a business: a sign, a bag, a receipt, a website, a profile picture, an email.", codex:"brand-identity-basics"},
   {id:"wordmark", term:"Wordmark (logotype)", def:"A logo made of the full name of the business, written in a special way, with no separate picture.", codex:"logo-types"},
   {id:"lettermark", term:"Lettermark (monogram)", def:"A logo made of initials or a short form of the name, useful when the full name is long.", codex:"logo-types"},
   {id:"pictorial-mark", term:"Pictorial mark", def:"A logo that is a simple picture of a real thing, such as a fruit, an animal or a tool.", codex:"logo-types"},
   {id:"abstract-mark", term:"Abstract mark", def:"A logo that is a shape that doesn’t picture any real thing, such as a swoosh or overlapping circles.", codex:"logo-types"},
   {id:"combination-mark", term:"Combination mark", def:"A logo that puts a symbol and the name together. The two parts can also be used apart.", codex:"logo-types"},
   {id:"emblem-logo", term:"Emblem", def:"A logo where the name is inside a shape, such as a badge, crest, seal or stamp. The words and the shape form one piece.", codex:"logo-types"},
   {id:"mascot-logo", term:"Mascot", def:"A character, such as a friendly animal or person, used as a logo or next to one. It is a kind of pictorial mark with a personality.", codex:"logo-types"},
   {id:"custom-lettering", term:"Custom lettering", def:"Letters drawn or changed for one logo, so a wordmark looks special and not like plain text typed in a font.", codex:"logo-types"},
   {id:"identity-brief", term:"Identity brief", def:"A short document, agreed with the client, that describes the business, its customers, the feeling it wants, its rivals, its touchpoints and any limits, before a logo is designed.", codex:"logo-design-process"},
   {id:"brand-attributes", term:"Brand attributes", def:"A few adjectives, often three, that describe how a brand should feel to customers, such as “welcoming, knowledgeable, rooted”. Design choices are tested against them.", codex:"logo-design-process"},
   {id:"logo-concept", term:"Concept (logo)", def:"The idea behind a logo, which you can say in one sentence before you draw it, such as “two hands holding a seedling”.", codex:"logo-design-process"},
   {id:"logo-reduction", term:"Reduction test", def:"Looking at a logo at the smallest size it will be used, to see which lines, gaps, words or details are lost.", codex:"logo-scalability"},
   {id:"logo-minimum-size", term:"Minimum size", def:"The smallest size at which a logo may be used, in print and on screens. Below it, a simpler version is used.", codex:"logo-scalability"},
   {id:"one-color-logo", term:"One-color version", def:"A version of a logo in a single color, usually black, for stamps, engraving, embroidery and cheap printing. It must still work without any other color.", codex:"logo-scalability"},
   {id:"reversed-logo", term:"Reversed logo", def:"A version of a logo in white or a light color on a dark background, for dark photos, dark fabric or night-mode screens.", codex:"logo-scalability"},
   {id:"responsive-logo", term:"Responsive logo", def:"A family of logo versions that get simpler as the space gets smaller, from the full logo down to a tiny icon.", codex:"logo-scalability"},
   {id:"brand-palette", term:"Brand palette", def:"The short list of colors a brand uses everywhere, each with a role (main color, accent, neutrals) and exact codes.", codex:"brand-color-type"},
   {id:"brand-typeface", term:"Brand typeface", def:"One of the one or two typefaces a brand uses for headings and text everywhere, chosen for personality, readability, languages and license.", codex:"brand-color-type"},
   {id:"identity-system", term:"Identity system", def:"A set of parts that work together, with rules for using them: logo versions, colors, typefaces, a graphic device, picture style and voice.", codex:"identity-systems"},
   {id:"logo-lockup", term:"Lockup", def:"A fixed arrangement of a logo’s symbol and name, with set sizes and spaces, such as a horizontal lockup or a stacked lockup.", codex:"identity-systems"},
   {id:"submark", term:"Submark", def:"A short version of a logo, such as the symbol alone or the initials, for small spaces like profile pictures, stickers and stamps.", codex:"identity-systems"},
   {id:"graphic-device", term:"Graphic device", def:"A shape, line or pattern taken from a logo and used on its own across a brand’s materials, such as a band of dots on a menu.", codex:"identity-systems"},
   {id:"flexible-identity", term:"Flexible identity", def:"An identity that changes on purpose inside rules: some parts stay fixed while others, such as a color, change for seasons or events.", codex:"identity-systems"},
   {id:"brand-voice", term:"Brand voice", def:"How a brand writes and speaks: its words, its tone and how formal it is, described in a few rules with examples.", codex:"identity-systems"},
   {id:"brand-guidelines", term:"Brand guide (brand guidelines)", def:"A document that explains how to use an identity: logo versions, clear space, minimum size, colors, type, misuse examples, and often pictures, voice and templates.", codex:"brand-guidelines-guide"},
   {id:"clear-space", term:"Clear space", def:"The empty area that must stay around a logo, often measured with a part of the logo itself so the rule works at any size. Also called the exclusion zone.", codex:"brand-guidelines-guide"},
   {id:"logo-misuse", term:"Logo misuse", def:"Any change to a logo that its brand guide doesn’t allow, such as stretching, recoloring, adding effects, turning it or putting it on a busy background.", codex:"brand-guidelines-guide"},
   {id:"brand-template", term:"Template (brand)", def:"A ready-made file with the logo, colors and type already in place, where people change only the words, such as a business card or social post template.", codex:"brand-guidelines-guide"},
   {id:"mockup", term:"Mockup", def:"A picture that shows a design in a realistic setting, such as a card on a table or a sign on a shop front, used to judge and test it.", codex:"brand-mockups"},
   {id:"brand-application", term:"Brand application", def:"The use of an identity on one real touchpoint, such as a sign, a cup, a receipt or a social post, designed for that object’s limits.", codex:"brand-mockups"},
   {id:"trademark", term:"Trademark", def:"A sign, such as a name, logo or slogan, that tells customers which business goods or services come from. WIPO: “a sign capable of distinguishing the goods or services of one enterprise from those of other enterprises.”", codex:"trademarks-originality"},
   {id:"trademark-registration", term:"Trademark registration", def:"Recording a trademark with a country’s or region’s trademark office, for particular goods and services. It gives stronger rights, only in that territory, usually for renewable ten-year periods.", codex:"trademarks-originality"},
   {id:"trademark-class", term:"Trademark class (Nice Classification)", def:"One of 45 groups of goods (classes 1–34) and services (classes 35–45) in the international Nice Classification, used to say what a trademark registration covers.", codex:"trademarks-originality"},
   {id:"likelihood-of-confusion", term:"Likelihood of confusion", def:"The central question in many trademark disputes: would ordinary customers be likely to think two products come from the same or connected businesses? It depends on how similar the marks are and how related the goods or services are.", codex:"trademarks-originality"},
   {id:"trademark-symbols", term:"™ and ®", def:"™ shows that a business claims a sign as its trademark. ® means the mark is registered; in many countries using it for an unregistered mark is an offense.", codex:"trademarks-originality"},
   {id:"trademark-search", term:"Trademark search", def:"Checking trademark office databases, such as WIPO’s Global Brand Database, for existing marks that look or sound like a new one, for related goods or services.", codex:"trademarks-originality"},
   {id:"look-alike-logo", term:"Look-alike (logo)", def:"A logo that looks confusingly like an existing one, whether it was copied or reached by accident. Simple ideas often lead to accidental look-alikes.", codex:"trademarks-originality"},
   {id:"distinctive-mark", term:"Distinctive mark", def:"A name or logo that points clearly to one business, such as an invented or unexpected word. Marks that only describe the goods, like “Fresh Bread”, are weak.", codex:"trademarks-originality"}
  ],
  bank:[
   /* ---- Lesson 1 ---- */
   {id:"d1u10-q01", lesson:"d1u10-l1", level:1, q:"What is a visual identity?", options:[
     {t:"The parts of a brand people see: logo, colors, type, pictures", ok:true, why:"It is the visible part of the brand that the business controls."},
     {t:"What customers think and feel about a business after many visits", why:"That is the brand."},
     {t:"The logo alone", why:"The logo is only one part of the identity."},
     {t:"A legal certificate that proves who owns a business name", why:"That would be a registration, not an identity."}
   ]},
   {id:"d1u10-q02", lesson:"d1u10-l1", level:2, q:"Sione’s surf school has a nice logo on its sign, but its van, its website and its T-shirts each use different colors and lettering. What will customers most likely experience?", options:[
     {t:"They won’t connect the van, the site and the shirts", ok:true, why:"Without repeated colors and lettering, each touchpoint looks like a different business."},
     {t:"They will remember the school better because of the variety", why:"Variety without a system makes recognition harder."},
     {t:"Nothing, because only the sign matters", why:"People meet the school at every touchpoint, not only the sign."},
     {t:"They will think the school is very large and well funded", why:"Inconsistency usually looks careless, not large."}
   ]},
   {id:"d1u10-q03", lesson:"d1u10-l1", level:1, q:"Which of these is a touchpoint for a hair salon?", options:[
     {t:"The salon’s profile picture on a map app", ok:true, why:"Customers meet the salon there, often before they visit."},
     {t:"The salon’s electricity bill", why:"Customers never see it."},
     {t:"The brand of scissors the staff prefer at home", why:"This is not where customers meet the salon."},
     {t:"The owner’s private notebook of ideas", why:"Customers don’t see it."}
   ]},
   {id:"d1u10-q04", lesson:"d1u10-l1", level:2, q:"Which statement about a new logo is honest?", options:[
     {t:"It helps people recognize and remember the business", ok:true, why:"That is what an identity does well."},
     {t:"It will fix complaints about slow service within weeks", why:"An identity can’t fix the service."},
     {t:"It guarantees more sales in the first month", why:"No logo can guarantee sales."},
     {t:"It makes the brand, so the service no longer matters much", why:"The brand is built by everything the business does."}
   ]},
   {id:"d1u10-q05", lesson:"d1u10-l1", level:3, q:"Lucía designs a logo for a bakery. Which plan shows she understands touchpoints?", options:[
     {t:"She lists every touchpoint and tests the logo in each", ok:true, why:"An identity must work at every touchpoint, from huge to tiny."},
     {t:"She designs it for the sign only, because that is the largest", why:"Small touchpoints, like profile pictures, are seen often and need planning."},
     {t:"She uses a new color on each touchpoint to keep it fresh", why:"Repetition, not novelty, builds recognition."},
     {t:"She waits until the bakery opens to think about touchpoints", why:"Touchpoints should shape the design from the start."}
   ]},
   {id:"d1u10-q06", lesson:"d1u10-l1", level:1, q:"Why did makers put marks on pots, silver and shop curtains long ago?", options:[
     {t:"To show who made or sold the goods", ok:true, why:"Connecting goods with a maker is still a logo’s main job."},
     {t:"To make the objects heavier and stronger", why:"Marks don’t change strength."},
     {t:"Because marks were the only way to show prices", why:"Marks identified makers, not prices."},
     {t:"Because every country had the same law about marks", why:"Practices differed between places and times."}
   ]},
   /* ---- Lesson 2 ---- */
   {id:"d1u10-q07", lesson:"d1u10-l2", level:1, q:"A logo shows the full business name in specially drawn letters, with no picture. What kind is it?", options:[
     {t:"A wordmark", ok:true, why:"The letters are the logo."},
     {t:"A lettermark", why:"A lettermark uses initials, not the full name."},
     {t:"An emblem", why:"An emblem puts the name inside a badge or seal."},
     {t:"An abstract mark", why:"An abstract mark is a shape, not letters."}
   ]},
   {id:"d1u10-q08", lesson:"d1u10-l2", level:1, q:"What is the difference between a combination mark and an emblem?", options:[
     {t:"A combination mark can come apart; an emblem is one piece", ok:true, why:"The emblem’s name is inside its shape."},
     {t:"An emblem never has any words or letters in it at all", why:"An emblem contains the name."},
     {t:"A combination mark can only ever be printed in one single color", why:"Color has nothing to do with the difference."},
     {t:"There is no difference; the words mean the same", why:"They are separate kinds."}
   ]},
   {id:"d1u10-q09", lesson:"d1u10-l2", level:3, q:"Priya is opening “Rangoli Sweets”, a small shop. Many customers will read the name only in passing on a busy street and on a tiny profile picture. Which kind of logo fits best?", options:[
     {t:"A combination mark with a simple symbol", ok:true, why:"The name can be read on the sign, and the symbol can work alone in the tiny circle."},
     {t:"An abstract mark with no name, to look like a global brand", why:"New customers wouldn’t know what it stands for."},
     {t:"An emblem with the full name, address and year in a ring", why:"The small words would fail in the profile picture."},
     {t:"A lettermark “RS”, since initials are always clearer", why:"Initials mean nothing to new customers."}
   ]},
   {id:"d1u10-q10", lesson:"d1u10-l2", level:2, q:"Why do many wordmarks use custom lettering?", options:[
     {t:"So they don’t look like plain text", ok:true, why:"A small change, such as a joined pair or a shape for a dot, makes the name a logo."},
     {t:"Because fonts can never be used in logos", why:"Many fonts may be used in logos; check the license."},
     {t:"Because custom letters are always easier to read", why:"Readability depends on the drawing; the reason is distinctiveness."},
     {t:"To avoid having to choose any colors for the logo", why:"Lettering and color are separate choices."}
   ]},
   {id:"d1u10-q11", lesson:"d1u10-l2", level:2, q:"What is the main risk of a lettermark for a new business?", options:[
     {t:"Initials mean nothing to new customers", ok:true, why:"People don’t yet know what the letters stand for, and many businesses share initials."},
     {t:"Lettermarks can’t be printed in one color", why:"They usually print very well in one color."},
     {t:"Lettermarks are too wide for signs", why:"They are usually compact."},
     {t:"Lettermarks are not allowed as trademarks in most countries", why:"Letters can be trademarks."}
   ]},
   {id:"d1u10-q12", lesson:"d1u10-l2", level:1, q:"Which of these is an example of a mascot?", options:[
     {t:"A friendly cartoon owl used by a bookshop", ok:true, why:"A character with a personality is a mascot."},
     {t:"Three overlapping circles", why:"That is an abstract mark."},
     {t:"The initials “LCB” in a circle", why:"That is a lettermark, perhaps in an emblem."},
     {t:"The name “La Ceiba” drawn in custom letters for the shop", why:"That is a wordmark."}
   ]},
   /* ---- Lesson 3 ---- */
   {id:"d1u10-q13", lesson:"d1u10-l3", level:1, q:"What are brand attributes?", options:[
     {t:"A few adjectives for how the brand should feel", ok:true, why:"For example “welcoming, knowledgeable, rooted”."},
     {t:"The list of products the business sells", why:"That is part of describing the business."},
     {t:"The final colors and fonts chosen by the designer", why:"Those come later and are tested against the attributes."},
     {t:"The legal owners of the business", why:"Attributes describe feeling, not ownership."}
   ]},
   {id:"d1u10-q14", lesson:"d1u10-l3", level:2, q:"Dmitri’s client says: “We want to look professional and high quality.” What is the best next step?", options:[
     {t:"Ask questions to find more specific words", ok:true, why:"“Professional” and “quality” fit every business; specific words guide design."},
     {t:"Write “professional, high quality” in the brief and start drawing", why:"These words don’t help you choose anything."},
     {t:"Choose navy blue, because it looks professional", why:"That jumps to a design choice before the brief is clear."},
     {t:"Copy the most professional-looking rival", why:"Copying causes confusion and possible legal problems."}
   ]},
   {id:"d1u10-q15", lesson:"d1u10-l3", level:2, q:"Why look at rivals’ logos side by side before drawing?", options:[
     {t:"To see what everyone does, and where to differ", ok:true, why:"Then you can keep helpful habits and avoid looking like everyone else."},
     {t:"To pick the best rival logo and copy it with small changes", why:"That risks confusion and trademark trouble."},
     {t:"To find out how much rivals paid their designers", why:"That is not the purpose of the research."},
     {t:"Because the law requires a rival search before drawing", why:"It is good practice, not a legal step before sketching."}
   ]},
   {id:"d1u10-q16", lesson:"d1u10-l3", level:1, q:"What are thumbnails in logo design?", options:[
     {t:"Small, fast sketches for exploring ideas", ok:true, why:"They are rough and for the designer’s own thinking."},
     {t:"Finished logos shown to the client", why:"Those come much later."},
     {t:"Tiny versions of a finished logo, used for favicons", why:"That is a tiny logo version, not a sketch stage."},
     {t:"Photos of the client’s shop", why:"Photos can be research, but they are not thumbnails."}
   ]},
   {id:"d1u10-q17", lesson:"d1u10-l3", level:3, q:"Hana draws 20 thumbnails for a café. Her first six are all coffee cups. What does this most likely show?", options:[
     {t:"The obvious ideas came first", ok:true, why:"Many sketches help you get past the ideas every rival has."},
     {t:"A cup is the only possible idea for a café", why:"Many other links exist: the name, the place, the people, the feeling."},
     {t:"She should stop and polish the first cup", why:"Polishing the first idea skips the search."},
     {t:"Thumbnails don’t work for cafés", why:"They work for any business."}
   ]},
   {id:"d1u10-q18", lesson:"d1u10-l3", level:2, q:"Which is the best way to choose which thumbnails to develop?", options:[
     {t:"Test them against the brief and at a small size", ok:true, why:"Attributes, difference from rivals, small size, a sayable concept and fit with the name."},
     {t:"Choose the ones you personally like most", why:"Taste is not a test; the brief is."},
     {t:"Choose the ones with the most detail", why:"Detail often fails at small sizes."},
     {t:"Let a coin decide between the ten most colorful sketches", why:"A random choice ignores the brief."}
   ]},
   /* ---- Lesson 4 ---- */
   {id:"d1u10-q19", lesson:"d1u10-l4", level:1, q:"What is the reduction test?", options:[
     {t:"Viewing a logo at its smallest real size", ok:true, why:"It shows which lines, gaps and words disappear."},
     {t:"Lowering the price of logo design", why:"It is a design test, not a price."},
     {t:"Removing colors one at a time until none are left", why:"That is closer to making a one-color version."},
     {t:"Asking clients to remove words from the name", why:"The test is about size and detail."}
   ]},
   {id:"d1u10-q20", lesson:"d1u10-l4", level:2, q:"A logo’s idea depends on two colors overlapping. What happens when it is printed in one color on a rubber stamp?", options:[
     {t:"The overlap, and the idea, disappear", ok:true, why:"The meaning must be in the shape to survive one-color use."},
     {t:"Nothing changes, because stamps keep colors", why:"A rubber stamp prints one color."},
     {t:"The logo becomes clearer", why:"Losing the overlap removes the idea."},
     {t:"The stamp automatically adds a second color", why:"Stamps print one ink."}
   ]},
   {id:"d1u10-q21", lesson:"d1u10-l4", level:1, q:"Kenji’s wave logo is dark blue. It must go on dark blue swim caps. Which version should he use?", options:[
     {t:"White waves on the blue cap", ok:true, why:"This is the reversed version: light on dark, so the waves stand out."},
     {t:"The waves flipped left to right, in dark blue", why:"Flipping doesn’t help; dark blue on dark blue still disappears. Reversed means light on dark."},
     {t:"The usual dark blue waves", why:"Dark blue on a dark blue cap almost disappears."},
     {t:"The full logo with its small tagline", why:"Small words fail on a cap, and the color problem stays."}
   ]},
   {id:"d1u10-q22", lesson:"d1u10-l4", level:2, q:"In a reversed version, thin white lines often look thinner than the same dark lines on white. What should the designer do?", options:[
     {t:"Make the white lines slightly thicker", ok:true, why:"A small adjustment keeps the two versions looking equal."},
     {t:"Never make a reversed version", why:"A reversed version is needed for dark backgrounds."},
     {t:"Add a drop shadow behind the white lines", why:"Effects add noise; adjust the weight instead."},
     {t:"Use a gray background instead of dark", why:"That may fail contrast and doesn’t solve the problem."}
   ]},
   {id:"d1u10-q23", lesson:"d1u10-l4", level:3, q:"Kenji’s swim school logo has two waves, the name, and the line “Since 2026 · Children and adults” in small letters. It will be used on caps, a sign and a favicon. Which plan is best?", options:[
     {t:"A responsive set without the small line when small", ok:true, why:"Each smaller version keeps only what works at that size."},
     {t:"Use the full logo everywhere, so it always looks the same", why:"The small line and maybe the name will fail on caps and the favicon."},
     {t:"Make the small line bigger so it can be read in the favicon", why:"There is no room for words at 16 pixels."},
     {t:"Remove the waves and keep only the small line", why:"The waves are the part that works small."}
   ]},
   {id:"d1u10-q24", lesson:"d1u10-l4", level:2, q:"Two new logos: A is a plain circle. B is a simple, balanced fox head made of a few shapes. Which would Henderson and Cote’s findings predict people recognize better?", options:[
     {t:"B", ok:true, why:"It looks like a real thing, its parts fit together, and it is not too plain or too busy."},
     {t:"A, because the plainest logos are remembered best", why:"A plain circle is simple, but it is too plain to remember as one business’s mark."},
     {t:"A, because a circle is the most harmonious shape", why:"Harmony was one finding; the logos recognized best were also natural and moderately elaborate."},
     {t:"Neither; the study found that shape doesn’t matter", why:"The study was about exactly these design features."}
   ]},
   /* ---- Lesson 5 ---- */
   {id:"d1u10-q25", lesson:"d1u10-l5", level:1, q:"In a brand palette, what is the accent color for?", options:[
     {t:"Small highlights and buttons", ok:true, why:"A little accent stands out because the rest is calmer."},
     {t:"Most of the background", why:"Backgrounds are usually a neutral."},
     {t:"All body text", why:"Body text needs a dark neutral with strong contrast."},
     {t:"Nothing; it is only decoration", why:"It has a job: drawing attention to small things."}
   ]},
   {id:"d1u10-q26", lesson:"d1u10-l5", level:2, q:"A brand’s orange measures 2.97 : 1 against white. Where can it be used safely?", options:[
     {t:"For shapes, not for small text on white", ok:true, why:"Normal text needs 4.5 : 1; shapes and decoration don’t carry the text."},
     {t:"For all text, because it is the brand color", why:"Brand colors must still pass contrast for text."},
     {t:"Only in the logo, and nowhere else at all", why:"It can also be used for shapes and lines."},
     {t:"For small text, if the text is bold", why:"Bold small text still needs 4.5 : 1."}
   ]},
   {id:"d1u10-q27", lesson:"d1u10-l5", level:2, q:"Why should brand colors be written as HEX, RGB and print values?", options:[
     {t:"So screens and printers all match the same color", ok:true, why:"Different jobs need different codes, and nobody has to guess."},
     {t:"Because colors change meaning in each system", why:"The meaning stays; the codes are for matching."},
     {t:"So the client can change colors more easily each month", why:"Codes keep colors stable."},
     {t:"Because HEX codes are needed for printing", why:"Print uses CMYK or spot colors; HEX is for screens."}
   ]},
   {id:"d1u10-q28", lesson:"d1u10-l5", level:3, q:"Oluwaseun’s tailoring shop serves customers who read English and Yoruba, which uses accented letters such as ẹ and ọ. What should he check about a brand typeface?", options:[
     {t:"That it includes all the accented letters", ok:true, why:"Missing characters break words or fall back to another font."},
     {t:"That it is the most popular font this year", why:"Popularity doesn’t guarantee coverage."},
     {t:"That it has at least fifteen weights", why:"Two or three weights are enough; coverage matters more."},
     {t:"That it looks like the rivals’ fonts", why:"Looking like rivals makes recognition harder."}
   ]},
   {id:"d1u10-q29", lesson:"d1u10-l5", level:1, q:"A café’s wordmark is pale gold on cream, about 2 : 1. Its menu uses the same pale gold for the prices. Which text does WCAG’s contrast rule apply to?", options:[
     {t:"The prices", ok:true, why:"Text in a logo is an exception, but menu text is not. The prices need 4.5 : 1."},
     {t:"The wordmark, because it is the most visible text", why:"Logo text is the one exception in WCAG’s contrast rule."},
     {t:"Both the wordmark and the prices", why:"Text that is part of a logo has no contrast requirement."},
     {t:"Neither, because both use the brand color", why:"Brand colors are not exempt; only text inside a logo is."}
   ]},
   {id:"d1u10-q30", lesson:"d1u10-l5", level:2, q:"Which statement about choosing a brand color is best supported by evidence?", options:[
     {t:"Color links are learned and depend on context", ok:true, why:"So test with real people from the audience."},
     {t:"Blue always makes customers trust a business", why:"This overstates weak and context-dependent effects."},
     {t:"Red always makes people hungry", why:"This is an overclaim."},
     {t:"Green means the same thing to people in every culture", why:"Meanings vary between cultures."}
   ]},
   /* ---- Lesson 6 ---- */
   {id:"d1u10-q31", lesson:"d1u10-l6", level:1, q:"What is a stacked lockup?", options:[
     {t:"The symbol above the name", ok:true, why:"It suits tall or square spaces."},
     {t:"Several logos piled on top of each other", why:"A lockup is one logo’s fixed arrangement."},
     {t:"The logo printed many times as a pattern", why:"That would be a pattern or device."},
     {t:"The symbol beside the name", why:"That is a horizontal lockup."}
   ]},
   {id:"d1u10-q32", lesson:"d1u10-l6", level:2, q:"Ana’s café prints receipts on a narrow roll. Which version of her logo fits best?", options:[
     {t:"A one-color wordmark or horizontal lockup", ok:true, why:"Narrow, black-only receipts need a simple one-color version."},
     {t:"The full-color stacked lockup with a photo", why:"Receipts print one color, and photos print badly."},
     {t:"The logo stretched to fit the roll", why:"Logos must never be stretched."},
     {t:"No logo, only a random decorative border", why:"Receipts are a touchpoint; use the identity."}
   ]},
   {id:"d1u10-q33", lesson:"d1u10-l6", level:2, q:"Why should lockups be drawn once and saved as files?", options:[
     {t:"So the spacing and sizes stay the same everywhere", ok:true, why:"Rebuilding by hand always changes small things."},
     {t:"Because files are cheaper than paper", why:"Cost is not the reason; consistency is."},
     {t:"So that each person can rearrange the parts as they like", why:"The point is that nobody rearranges them."},
     {t:"Because the law requires logo files", why:"There is no such law."}
   ]},
   {id:"d1u10-q34", lesson:"d1u10-l6", level:1, q:"What is a graphic device?", options:[
     {t:"A shape or pattern from the logo, used on its own", ok:true, why:"It lets a brand be recognized without the full logo."},
     {t:"A printer or a tablet used by designers", why:"In branding, a device is a visual element."},
     {t:"A new symbol, unrelated to the logo, added to the brand later", why:"A device comes from the logo."},
     {t:"The logo with a shadow", why:"That is a misuse, not a device."}
   ]},
   {id:"d1u10-q35", lesson:"d1u10-l6", level:3, q:"Mei writes notices for a library with a calm, friendly voice. Which notice fits?", options:[
     {t:"“We’re closed on Monday for cleaning. See you Tuesday!”", ok:true, why:"Short, plain and friendly."},
     {t:"“Patrons are hereby notified of a closure on Monday.”", why:"Formal and cold."},
     {t:"“CLOSED MONDAY. NO EXCEPTIONS.”", why:"Capitals sound like shouting; not friendly."},
     {t:"“Due to operational requirements, services will be suspended.”", why:"Vague and formal."}
   ]},
   {id:"d1u10-q36", lesson:"d1u10-l6", level:2, q:"A festival’s logo shape and typeface stay fixed, but its color changes each year from a set list. What is this?", options:[
     {t:"A flexible identity", ok:true, why:"Some parts vary, inside written rules."},
     {t:"A broken, inconsistent identity", why:"It follows rules, so it is not broken."},
     {t:"A look-alike", why:"A look-alike resembles someone else’s mark."},
     {t:"A mascot", why:"A mascot is a character."}
   ]},
   /* ---- Lesson 7 ---- */
   {id:"d1u10-q37", lesson:"d1u10-l7", level:1, q:"What is clear space?", options:[
     {t:"The empty area that must stay around a logo", ok:true, why:"No text, edge or picture may enter it."},
     {t:"A logo printed on clear plastic", why:"Clear space is about spacing, not material."},
     {t:"The white inside the letters of a logo", why:"That is the counter of a letter."},
     {t:"A blank page left at the end of a printed brand guide", why:"Clear space is around the logo."}
   ]},
   {id:"d1u10-q38", lesson:"d1u10-l7", level:2, q:"A volunteer asks: “Can I make the logo a bit wider so it fills the banner?” What does a good brand guide answer?", options:[
     {t:"No; use a lockup that fits", ok:true, why:"Stretching is a common misuse. Another planned version, such as the stacked lockup, fits the space without stretching."},
     {t:"Yes, a little stretching is fine", why:"Any stretching distorts the logo."},
     {t:"Yes, if you also add a shadow", why:"Effects are misuse too."},
     {t:"Only if the banner is printed in color", why:"Color doesn’t change the rule."}
   ]},
   {id:"d1u10-q39", lesson:"d1u10-l7", level:1, q:"Which of these usually belongs in a brand guide?", options:[
     {t:"Pictures of what not to do with the logo", ok:true, why:"Misuse examples prevent common mistakes."},
     {t:"The business’s bank details", why:"Not part of using the identity."},
     {t:"All of the designer’s rejected sketches and early ideas", why:"Useful in the process, not for users of the identity."},
     {t:"The prices of every product", why:"Not part of the identity rules."}
   ]},
   {id:"d1u10-q40", lesson:"d1u10-l7", level:2, q:"A guide says: “Minimum size: 30 mm in print, 120 px on screen.” Where does this number come from?", options:[
     {t:"The reduction test", ok:true, why:"It is the smallest size where the logo still works."},
     {t:"A rule that every logo must be 30 mm", why:"Each logo has its own minimum."},
     {t:"The size of the client’s business card", why:"It comes from testing the logo, not one item."},
     {t:"The printer’s favorite size", why:"It comes from testing legibility."}
   ]},
   {id:"d1u10-q41", lesson:"d1u10-l7", level:3, q:"Fatima writes a guide: “Use our colors nicely. Keep the logo clear.” A printer calls with questions. What is the main problem?", options:[
     {t:"The rules are too vague to follow", ok:true, why:"A printer needs codes, a clear space measure and examples."},
     {t:"The guide is too short; it must be 40 pages", why:"One page can work if its rules are exact."},
     {t:"Printers never read guides", why:"They do, when the rules are clear."},
     {t:"The logo is the problem, not the guide", why:"The guide’s vagueness caused the calls."}
   ]},
   {id:"d1u10-q42", lesson:"d1u10-l7", level:2, q:"What does a brand template do that a guide alone doesn’t?", options:[
     {t:"It sets up the design; people change only words", ok:true, why:"Less design work means fewer mistakes."},
     {t:"It replaces the need for a logo", why:"Templates use the logo."},
     {t:"It lets everyone change the colors and fonts freely for each job", why:"Colors are fixed in a template."},
     {t:"It registers the trademark", why:"Registration is a legal step, not a template."}
   ]},
   /* ---- Lesson 8 ---- */
   {id:"d1u10-q43", lesson:"d1u10-l8", level:1, q:"Why do profile pictures need special planning?", options:[
     {t:"Many apps crop them to small circles", ok:true, why:"Corners are cut off and everything is tiny; use a centered submark."},
     {t:"They are always printed on paper", why:"They are shown on screens."},
     {t:"They must use a completely different logo from the sign", why:"They use a version of the same logo."},
     {t:"They can’t show any color", why:"They can show color."}
   ]},
   {id:"d1u10-q44", lesson:"d1u10-l8", level:2, q:"Tomás shows a client a mockup of a sign as large as the whole shop front. The real sign will be much smaller. What is wrong?", options:[
     {t:"It misleads about the real size", ok:true, why:"Honest mockups show the real size in the real place."},
     {t:"Nothing; mockups should look impressive", why:"An impressive but false mockup misleads the client."},
     {t:"The sign should be shown in black and white", why:"The problem is the size, not the color."},
     {t:"Mockups should never show shop fronts", why:"Shop fronts are a good setting; the size is wrong."}
   ]},
   {id:"d1u10-q45", lesson:"d1u10-l8", level:1, q:"What is a brand application?", options:[
     {t:"Using the identity on one real touchpoint", ok:true, why:"Such as a sign, a cup or a social post."},
     {t:"A phone app that every brand must build", why:"In branding, an application means a use on a real object."},
     {t:"A form to apply for a trademark", why:"That is a trademark application."},
     {t:"A list of brand words", why:"Those are brand attributes."}
   ]},
   {id:"d1u10-q46", lesson:"d1u10-l8", level:2, q:"Why keep words and logos away from the edges of a social post?", options:[
     {t:"Apps may cover or crop the edges", ok:true, why:"Buttons, names and grid crops can hide edge content."},
     {t:"Edges are always printed in a different color", why:"Posts are not printed."},
     {t:"Because posts must be centered", why:"Layouts can be left-aligned; the issue is the edges."},
     {t:"So that the post looks emptier", why:"The reason is safety from crops and buttons."}
   ]},
   {id:"d1u10-q47", lesson:"d1u10-l8", level:3, q:"Amara plans to print 1,000 paper bags with a new logo. What should she do first?", options:[
     {t:"Test one at real size on the real paper", ok:true, why:"A cheap test can show color and size problems before a costly order."},
     {t:"Order all 1,000 and see how they look", why:"Mistakes would be costly."},
     {t:"Show a mockup with shiny foil to the printer", why:"That doesn’t test the real material."},
     {t:"Ask the printer to choose the colors", why:"The brand’s codes should decide."}
   ]},
   {id:"d1u10-q48", lesson:"d1u10-l8", level:2, q:"Kofi finds a free mockup file of a coffee cup online. What should he check before using it for a client?", options:[
     {t:"Its license, including whether credit is needed", ok:true, why:"Free files often allow only personal use or require credit."},
     {t:"Only whether the file is large enough", why:"Size matters, but the license comes first."},
     {t:"Whether the cup is the client’s favorite color", why:"The license is the first concern."},
     {t:"Nothing; mockup files are always free for business use", why:"Licenses differ."}
   ]},
   /* ---- Lesson 9 ---- */
   {id:"d1u10-q49", lesson:"d1u10-l9", level:1, q:"Which statement about trademark rights is true in general?", options:[
     {t:"They are mainly by country or region", ok:true, why:"Protection is national or regional; the Madrid System helps apply in many places."},
     {t:"One registration protects a mark worldwide", why:"There is no single worldwide registration."},
     {t:"They start automatically, like copyright, everywhere", why:"Trademarks mainly come from registration, and in some countries from use."},
     {t:"They last for exactly five years and can’t be renewed", why:"Usually ten years, renewable."}
   ]},
   {id:"d1u10-q50", lesson:"d1u10-l9", level:1, q:"How many classes does the Nice Classification have?", options:[
     {t:"45", ok:true, why:"34 for goods and 11 for services."},
     {t:"10", why:"There are many more."},
     {t:"34", why:"That is the number of goods classes only."},
     {t:"100", why:"There are 45."}
   ]},
   {id:"d1u10-q51", lesson:"d1u10-l9", level:3, q:"Two businesses in one city: “Sol Bakery” with a yellow sun logo, and a new “Sol Bread Co.” with a similar yellow sun. What is the likely risk?", options:[
     {t:"High: similar marks and the same kind of goods", ok:true, why:"Customers could think they are connected."},
     {t:"None, because the names are not exactly the same", why:"Marks are compared as a whole: look, sound and meaning."},
     {t:"Low, because “sun” is a common word", why:"Common words can still conflict when combined with similar logos and the same goods."},
     {t:"None, as long as the second uses ™", why:"™ doesn’t prevent confusion."}
   ]},
   {id:"d1u10-q52", lesson:"d1u10-l9", level:2, q:"What does ® next to a logo mean?", options:[
     {t:"The mark is registered", ok:true, why:"In many countries false use is an offense."},
     {t:"The logo is original", why:"® is about registration, not originality."},
     {t:"The logo is copyrighted", why:"© is the copyright symbol."},
     {t:"The business claims it, registered or not", why:"That is what ™ shows."}
   ]},
   {id:"d1u10-q53", lesson:"d1u10-l9", level:2, q:"Which name is most distinctive for a juice bar?", options:[
     {t:"Lantern Juice", ok:true, why:"An unexpected word points to one business."},
     {t:"Fresh Juice", why:"It only describes the goods."},
     {t:"Juice Bar", why:"It is generic."},
     {t:"Best Juice", why:"Praise words are weak."}
   ]},
   {id:"d1u10-q54", lesson:"d1u10-l9", level:2, q:"What is a reverse image search useful for in logo design?", options:[
     {t:"Finding similar images and logos online", ok:true, why:"It can reveal accidental look-alikes early."},
     {t:"Registering a logo as a trademark", why:"Search tools don’t register anything."},
     {t:"Turning a sketch into a vector file", why:"That needs a vector app."},
     {t:"Proving that a logo is legally safe to use everywhere", why:"No search can prove that; it finds risks."}
   ]},
   /* ---- Lesson 10 ---- */
   {id:"d1u10-q55", lesson:"d1u10-l10", level:2, q:"What should come first in a small identity project?", options:[
     {t:"The brief and three brand words", ok:true, why:"Every later choice is tested against them."},
     {t:"Choosing the coolest symbol", why:"Starting from a symbol skips the thinking."},
     {t:"Ordering the sign", why:"Production comes last."},
     {t:"Writing the misuse rules", why:"Rules come after the design exists."}
   ]},
   {id:"d1u10-q56", lesson:"d1u10-l10", level:3, q:"A learner compares the starting and final Spoke & Chain cards. The final one passes more checks, but a tester says the chain-link symbol looks like a paper clip. What is the best response?", options:[
     {t:"Test with more people and adjust the drawing", ok:true, why:"Testing finds problems; adjusting the drawing keeps the concept."},
     {t:"Ignore it, because the designer knows best", why:"Testers show what readers really see."},
     {t:"Go back to the starting card", why:"The final card is better on most checks; fix the one problem."},
     {t:"Add the word “chain” in small letters inside the symbol", why:"Small words inside a symbol fail at small sizes."}
   ]},
   {id:"d1u10-q57", lesson:"d1u10-l10", level:2, q:"Rosa’s accent yellow is 1.77 : 1 on white. How should it be used?", options:[
     {t:"For shapes and stickers, never for text on white", ok:true, why:"Text needs 4.5 : 1; shapes can use the accent."},
     {t:"For the phone number, to make it stand out on the card", why:"The phone number would be hard to read."},
     {t:"For all body text, as the brand color", why:"Far below the contrast needed for text."},
     {t:"Not at all; it should be removed", why:"It can still be used for shapes and highlights."}
   ]},
   {id:"d1u10-q58", lesson:"d1u10-l10", level:1, q:"Which free app would you use to draw a logo as a clean vector and save it as SVG?", options:[
     {t:"Inkscape", ok:true, why:"It is a free vector editor that saves SVG. It needs a computer."},
     {t:"A painting app that works in pixels", why:"Pixel drawings get blurry or blocky when you enlarge them; a logo needs vector paths."},
     {t:"A photo editor for retouching pictures", why:"Photo editors work in pixels, so they don’t make clean, scalable logos."},
     {t:"A slide app, exported as a JPG picture", why:"A JPG is a pixel image, not a vector file."}
   ]},
   {id:"d1u10-q59", lesson:"d1u10-l10", level:2, q:"Why compare your starting and final versions?", options:[
     {t:"To name what you learned, so you can use it again", ok:true, why:"Seeing the changes makes the skills clear."},
     {t:"To prove the first version was worthless and delete it", why:"The first version records where you started."},
     {t:"Because the lab requires it to save", why:"The purpose is learning."},
     {t:"To choose the better colors only", why:"The comparison covers much more than color."}
   ]},
   {id:"d1u10-q60", lesson:"d1u10-l10", level:3, q:"A friend asks you to design a logo for her stall tomorrow, with no brief. What is the most useful first step?", options:[
     {t:"Ask the brief questions, even in ten minutes", ok:true, why:"Even a short brief gives you brand words and touchpoints to design for."},
     {t:"Draw something you like and hope she agrees", why:"Without a brief, there is nothing to test the design against."},
     {t:"Copy a famous logo and change the name", why:"Copying risks confusion and legal problems."},
     {t:"Say no, because a logo needs months", why:"A small identity can start quickly if the brief is clear."}
   ]},
   /* ---- Lesson 8 (id l11) ---- */
   {id:"d1u10-q61", lesson:"d1u10-l11", level:1, q:"What should a brand guide say about each color, besides its code?", options:[
     {t:"Its job, such as main color, accent or text", ok:true, why:"A job tells people how to use the color, not only which one it is."},
     {t:"Which designer chose it", why:"That doesn’t help anyone use the color."},
     {t:"How much the paint costs", why:"Costs are not part of the identity rules."},
     {t:"Its meaning in color psychology", why:"Such meanings are weak and vary; jobs and contrast are what people need."}
   ]},
   {id:"d1u10-q62", lesson:"d1u10-l11", level:2, q:"A café’s accent is a light orange. On white it measures 2.1 : 1. Which rule should its guide contain?", options:[
     {t:"Light orange for shapes and highlights only, never text on white", ok:true, why:"2.1 : 1 is far below the 4.5 : 1 that small text needs."},
     {t:"Light orange for all small text, because it is the brand color", why:"Brand color doesn’t make text readable."},
     {t:"Light orange only in print, never on screens", why:"The problem is contrast, not the medium."},
     {t:"No rule is needed; people will see that it is light", why:"Without a rule, someone will use it for text."}
   ]},
   {id:"d1u10-q63", lesson:"d1u10-l11", level:1, q:"What is a type specimen in a brand guide?", options:[
     {t:"A short sample set in the font itself, with its name and use", ok:true, why:"It lets people recognize the font, not only read its name."},
     {t:"A list of every font installed on the designer’s computer", why:"A guide shows only the brand fonts."},
     {t:"The license file of the font", why:"The license matters, but a specimen is a visible sample."},
     {t:"A photo of the shop sign", why:"That is an application, not a specimen."}
   ]},
   {id:"d1u10-q64", lesson:"d1u10-l11", level:2, q:"Staff write the shop’s emails in an office program that doesn’t have the brand fonts. What should the guide give them?", options:[
     {t:"A named fallback font for headings and one for text", ok:true, why:"A named fallback keeps the look steady when the brand fonts are missing."},
     {t:"Permission to use any font they like", why:"Then every email looks different."},
     {t:"A rule that emails must never contain text", why:"That is not practical."},
     {t:"The brand fonts as images of each letter", why:"Images of letters can’t be typed or read by screen readers."}
   ]},
   {id:"d1u10-q65", lesson:"d1u10-l11", level:2, q:"On a misuse sheet, what should come first?", options:[
     {t:"The correct version, marked ✓", ok:true, why:"People see the right one first, and the don’ts compare against it."},
     {t:"The worst mistake, as large as possible", why:"A big don’t can be copied by mistake."},
     {t:"A stretched version with no label", why:"Every don’t needs a clear ✗ label."},
     {t:"Several mistakes combined in one picture", why:"One mistake per panel is easier to understand."}
   ]},
   {id:"d1u10-q66", lesson:"d1u10-l11", level:2, q:"Kemal tests his guide on a friend. She can’t say which logo goes on a round sticker. What is the best next step?", options:[
     {t:"Make the “where to use” line for the submark clearer", ok:true, why:"A question a tester can’t answer is one a printer would guess."},
     {t:"Find a tester who knows more about design", why:"Guides are for people who are not designers."},
     {t:"Remove the submark from the guide", why:"The submark is needed for round spaces."},
     {t:"Nothing: one wrong answer is normal", why:"Hesitations show exactly what to fix."}
   ]},
   /* ---- Lesson 12 (id l12) ---- */
   {id:"d1u10-q67", lesson:"d1u10-l12", level:1, q:"Why make a second touchpoint, such as a social post, after the business card?", options:[
     {t:"To check that the look works in another shape and setting", ok:true, why:"A system must look like one business on every touchpoint."},
     {t:"To try a completely new logo", why:"The point is to reuse the same logo and colors."},
     {t:"Because business cards are no longer used", why:"Cards are still used; a system covers many touchpoints."},
     {t:"To use up the accent color", why:"The accent stays small; the goal is consistency."}
   ]},
   {id:"d1u10-q68", lesson:"d1u10-l12", level:2, q:"Rosa is about to order a metal sign. Which check costs least and catches the most likely problem?", options:[
     {t:"Taping a real-size paper print where the sign will hang", ok:true, why:"It shows at once whether the name can be read from the street."},
     {t:"Adding ® next to the logo", why:"® is only for registered marks, and it doesn’t test readability."},
     {t:"Changing the colors one last time", why:"That undoes the plan without testing anything."},
     {t:"Making the logo more detailed", why:"Detail makes signs harder to read from far away."}
   ]},
   {id:"d1u10-q69", lesson:"d1u10-l12", level:2, q:"Which of Rosa’s rules could a volunteer follow without asking?", options:[
     {t:"“Yellow #F4B942 for shapes only, never text on white”", ok:true, why:"It names the color, its job and the misuse to avoid."},
     {t:"“Use yellow sometimes”", why:"When is sometimes?"},
     {t:"“Make the posts look nice”", why:"Not a rule anyone can check."},
     {t:"“Follow the brand”", why:"It doesn’t say what the brand rules are."}
   ]},
   {id:"d1u10-q70", lesson:"d1u10-l12", level:2, q:"Rosa’s post heading breaks after “Free bike safety” and leaves “check” alone on the second line. What should she do?", options:[
     {t:"Press Enter after “Free bike”, so the lines read “Free bike / safety check”", ok:true, why:"A chosen line break keeps related words together."},
     {t:"Make the text box wider than the post", why:"Words would run into the unsafe area."},
     {t:"Shrink the heading until it fits on one line, however small", why:"The heading must stay the first thing people read."},
     {t:"Leave it; line breaks don’t matter", why:"A lonely word looks like a mistake and slows reading."}
   ]},
   {id:"d1u10-q71", lesson:"d1u10-l12", level:2, q:"A reverse image search finds a chain-link logo used by a bike shop in Rosa’s own city. What should she do?", options:[
     {t:"Change the mark clearly, or get advice, before ordering anything", ok:true, why:"Similar marks for the same kind of business in the same place mean high risk."},
     {t:"Change only the color of the chain link", why:"Marks are compared as a whole; a color change is not enough."},
     {t:"Keep it, because she drew hers without copying", why:"Accidental look-alikes can still confuse customers."},
     {t:"Add ™, which solves the problem", why:"™ is only a claim; it doesn’t remove confusion."}
   ]},
   {id:"d1u10-q72", lesson:"d1u10-l12", level:1, q:"In which order should Rosa finish her identity?", options:[
     {t:"Post and rules, then real-size and look-alike checks, then the order", ok:true, why:"Decide the system, test it cheaply, then pay for production."},
     {t:"Order everything, then test", why:"Testing after production is the expensive way."},
     {t:"Look-alike check after the sign is up", why:"By then a change is costly."},
     {t:"Rules last, after the printer has guessed", why:"Rules help only if they come before others use the logo."}
   ]}
  ]
});

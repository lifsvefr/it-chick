/* Visual Design · Unit 9 · Icons, illustration and information graphics */
ICA.addUnit({
  id:"d1u9", track:"d1", n:9, title:"Icons, illustration and information graphics", icon:"🧭",
  blurb:"Pictures that do a job: pictograms on signs, icons on screens, diagrams that explain how something works, maps that help people find their way, and graphics that make numbers easy to see. You learn to draw with simple shapes, how vector paths, nodes and Bézier handles work, where infographics help and where they mislead, Otto and Marie Neurath’s Isotype, how to make a set of icons look like one family, and how to make graphics everyone can use. You start and finish the unit by making the same one-page explainer, so you can see what changed.",
  goals:[
    "Tell pictograms, interface icons and symbols by agreement apart, and test whether people understand them",
    "Draw clear pictograms from a few simple shapes",
    "Explain paths, nodes, Bézier handles, fills and strokes, and read a simple SVG path",
    "Plan a diagram that explains one process or one structure, with labels next to the parts",
    "Design directional signs and simple maps that help people find their way",
    "Judge when an infographic helps, and spot truncated axes, area distortion and other tricks",
    "Use Isotype’s rules to show amounts with repeated symbols",
    "Make a set of icons consistent in grid, line, style and detail",
    "Make graphics accessible: labels, alt text, contrast and color that is not the only signal"
  ],
  read:[
    {book:"wilke", where:"Chapter 27, “Understanding the most commonly used image file formats” (Section 27.1 “Bitmap and vector graphics”)", note:"A free online book about data visualization. This short section explains the difference between pictures made of pixels and pictures made of shapes. Lesson 3 points to it."}
  ],
  sources:[
    {t:"AIGA: Symbol signs (the AIGA/DOT symbols)", url:"https://www.aiga.org/resources/symbol-signs"},
    {t:"Isotype (picture language), overview with references", url:"https://en.wikipedia.org/wiki/Isotype_(picture_language)"},
    {t:"W3C: Scalable Vector Graphics (SVG) 2, Paths", url:"https://www.w3.org/TR/SVG2/paths.html"},
    {t:"W3C WAI: Images tutorial", url:"https://www.w3.org/WAI/tutorials/images/"},
    {t:"Inkscape: free and open-source vector graphics editor", url:"https://inkscape.org/"}
  ],
  checkpoint:["d1u9-q02","d1u9-q09","d1u9-q14","d1u9-q20","d1u9-q26","d1u9-q32","d1u9-q38","d1u9-q44","d1u9-q50","d1u9-q56"],
  lessons:[
  /* ===================== LESSON 1 · Pictograms and icon systems ===================== */
  {id:"d1u9-l1", title:"Pictograms and icon systems", minutes:80,
   hook:{q:"Many apps still use a small envelope to mean “messages”, although few people send paper letters now. Why does the envelope still work?", options:["People have learned it, so it works as a shared habit","Everyone understands an envelope from birth","A law says that messages must use an envelope"], answer:0,
     reveal:"**People have learned it.** An envelope looks like the old object, but today it works mostly because we have seen it many times. Many pictures on signs and screens are like this: part picture, part habit. This lesson shows the different ways a small picture can carry meaning, and why designers test them with real people."},
   goals:[
     "Make a starting one-page explainer in the Design Lab, to compare with at the end of the unit",
     "Tell a pictogram, a picture by association and a symbol by agreement apart",
     "Describe famous pictogram systems: Tokyo 1964, the AIGA/DOT symbols and the exit sign",
     "Explain why most interface icons need a text label, and test icons with people"
   ],
   learn:[
    {h:"Pictures that do a job", body:[
      {lead:"Some pictures are made to be admired. The pictures in this unit are made to be used."},
      "A small figure on a door tells you where the restrooms are. An arrow tells you where to walk. A drawing shows how to put a shelf together. A map shows where you are. A row of little people shows how many voted. Unit 1 called this kind of work [[information-design|information design]] and [[wayfinding|wayfinding]]. This unit teaches you to make it.",
      {table:[["Lesson","Question"],["1 Pictograms and icons","How can a tiny picture carry meaning?"],["2 Simple shapes","How do I draw a clear pictogram?"],["3 Vector basics","How do drawing apps store shapes?"],["4 Diagrams","How do I explain a process or a structure?"],["5 Maps and wayfinding","How do people find their way?"],["6 Infographics","When do they help, and when do they mislead?"],["7 Isotype","How can symbols show amounts?"],["8 Consistent sets","How do icons look like one family?"],["9 Accessible graphics","Can everyone use my graphic?"],["10 Practice","An icon set and a one-page explainer"]]},
      "You don’t need to be good at drawing. Most of these pictures are made from circles, boxes and lines."
    ]},
    {h:"Your starting explainer", body:[
      "Before you learn anything new, make one page. In lesson 10 you will do the same task again, and the Design Lab will show the two versions side by side. Don’t study first. Do what feels right to you today.",
      {lab:"design", tool:"poster", task:"d1u9-l1-s0", start:"poster-blank", textLabel:"Your brief", t:"Starting task: a one-page explainer",
       prompt:"Make a one-page explainer for a community fridge. Put every rule on the page, with a picture for each rule. Work quickly and don’t polish. Then save.",
       text:"**Starting task: a one-page explainer.**\n\nA neighborhood group has put a community fridge outside its hall. Anyone can leave food or take food. The group needs one A4 page to tape on the fridge door, so people understand the rules at a glance. Many users read little English.\n\n**Title:** Community fridge\n\n**Subtitle:** Take what you need. Leave what you can.\n\n**Four rules:**\n1. Leave food that is sealed and has a date on it.\n2. No raw meat, fish or eggs.\n3. Check the date before you take something.\n4. Volunteers clean the shelves every Friday.\n\n**Contact:** Questions? Ask inside the hall, Monday to Friday, 9 a.m. to 5 p.m.\n\n**Your task:** the lab opens a blank A4 page. Use **＋ Heading** and **＋ Text** for the words. For each rule, add at least one picture with **＋ Symbol** or **＋ Shape**. A new symbol is a star: select it, then tap another picture under **Symbol** in its settings. Work quickly; you will make this page again in lesson 10.\n\n**Start from the blank page.** The lab’s list of starting pages includes one called “Plain explainer”. Don’t choose it: it is about a different fridge, with other rules and other opening hours.\n\nIf a title wraps onto a second line, drag its box wider. If you see a ⚠ next to a color, ignore it for now; lesson 9 explains it.",
       rubric:["Every rule and the contact line are on my page","Each rule has a picture next to it","Someone could guess each rule from its picture and a few words","My pictures look like they belong to one set","The title is the first thing I notice","I saved my page in the lab"]},
      "Keep your first version, even if you don’t like it. It shows where you started."
    ]},
    {h:"Three ways a picture can mean", body:[
      "Small pictures carry meaning in three main ways. Many real signs mix them.",
      {fig:'<svg viewBox="0 0 340 176"><rect class="d-panel" x="8" y="8" width="100" height="100" rx="6" stroke-width="2"/><rect class="d-panel" x="120" y="8" width="100" height="100" rx="6" stroke-width="2"/><rect class="d-panel" x="232" y="8" width="100" height="100" rx="6" stroke-width="2"/><rect class="d-inkf" x="26" y="30" width="64" height="50" rx="8"/><rect class="d-panel" x="33" y="38" width="22" height="18" rx="2"/><rect class="d-panel" x="61" y="38" width="22" height="18" rx="2"/><circle class="d-inkf" cx="40" cy="86" r="7"/><circle class="d-inkf" cx="76" cy="86" r="7"/><path class="d-inkf" d="M140 52 H192 V70 A20 20 0 0 1 172 90 H160 A20 20 0 0 1 140 70 Z"/><path class="d-ink" d="M192 58 C206 58 206 76 190 76" stroke-width="5"/><path class="d-ink" d="M156 44 C150 36 162 32 156 24 M174 44 C168 36 180 32 174 24" stroke-width="3" stroke-linecap="round"/><path class="d-ink" d="M254 60 L274 80 L312 36" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><text x="58" y="130" text-anchor="middle" font-weight="bold">Pictogram</text><text x="58" y="150" text-anchor="middle" class="s">a bus means bus</text><text x="170" y="130" text-anchor="middle" font-weight="bold">Association</text><text x="170" y="150" text-anchor="middle" class="s">a cup means café</text><text x="282" y="130" text-anchor="middle" font-weight="bold">Agreement</text><text x="282" y="150" text-anchor="middle" class="s">a check means done</text></svg>', alt:"Three panels. Left: a simple bus, labeled pictogram, a bus means bus. Middle: a steaming cup, labeled association, a cup means café. Right: a check mark, labeled agreement, a check means done.", cap:"Three ways to mean. The further right, the more the meaning depends on learning."},
      {list:[
        "A **[[pictogram|pictogram]]** looks like the thing it means: a bus for a bus stop, a bicycle for bike parking.",
        "A picture by **association** shows something linked to the meaning: a cup for a café, a suitcase for baggage. You have to make a small jump.",
        "A **[[symbol|symbol]]** by agreement means something because people have agreed on it: a check mark for done, an arrow for this way, a heart for like. Nothing in the shape itself says “done”. The meaning has to be learned."
      ]},
      "The further you move from a pictogram, the more the meaning depends on what your readers already know. That is not wrong. Letters are symbols too. But it means you must know your readers."
    ]},
    {h:"Pictograms in public places", body:[
      "Public pictograms grew with travel. Airports, stations and big events serve people who speak many languages, so signs need pictures that work without words.",
      {list:[
        "**Tokyo 1964.** Unit 2 showed the sport pictograms that a team of designers drew for the Tokyo Olympic Games under the art director Masaru Katsumie ({{swiss-style-grid|Swiss Style and the grid}}). They also made pictograms for facilities, such as restrooms and first aid.",
        "**The AIGA/DOT symbols.** In 1974 the US Department of Transportation and AIGA, a professional association of designers, published 34 symbols for transport places, drawn by Roger Cook and Don Shanosky. Sixteen more followed in 1979, making 50. AIGA says they are free for anyone to use. You have probably seen their figures on restroom doors and their arrows in airports.",
        "**The running exit figure.** The green figure running through a door was designed by Yukio Ota for a competition in Japan in 1979. It later became part of the international safety-sign standard, now ISO 7010."
      ]},
      "None of these is universal. A figure in a skirt for “women” is a habit, not a fact of nature, and it doesn’t match how everyone dresses. Standards bodies such as ISO describe ways to **test** a symbol before it is used: show it to people from the audience and count how many understand it. A good designer tests too.",
      {tip:"You may use the AIGA/DOT symbols freely, but you should never copy another designer’s icons and call them your own. In this unit you will draw your own."}
    ]},
    {h:"Icons on screens", body:[
      "On screens, small pictures are usually called **[[interface-icon|icons]]**. They are buttons and signs inside an app: a magnifying glass for search, a gear for settings, three lines for a menu.",
      "Many screen icons are symbols by agreement. The floppy disk for “save” shows an object that many younger users have never held. The three-line menu icon is not a picture of anything at all. They work only for people who have learned them.",
      "Usability research shows this clearly. The Nielsen Norman Group, which tests interfaces with real users, reports that only a few icons, such as a house for home and a magnifying glass for search, are understood by most people without words. Their advice: put a **text label** next to an icon. A label costs a little space and removes the guessing.",
      {key:"A picture with a word is clearer than a picture alone or a word alone. When in doubt, add the label."},
      "Emoji are a related story. Unit 2 told how Shigetaka Kurita drew the first widely used set in 1999 ({{digital-design-history|the computer and the web}}). Emoji look different on each phone, so designers don’t use them where the exact look matters."
    ]},
    {h:"Test six icons", body:[
      {h:"Your turn 1"},
      "Look at the six icons below. **Before you read on,** write down what you think each one means in an app. If someone is with you, show them the picture and write down their answers too, without explaining anything first. If not, you can ask someone later this week (see Apply).",
      {fig:'<svg viewBox="0 0 340 226"><path class="d-ink" d="M36 60 L60 38 L84 60 M42 55 V82 H78 V55 M54 82 V68 H66 V82" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><circle class="d-ink" cx="164" cy="52" r="15" stroke-width="4"/><path class="d-ink" d="M175 63 L190 78" stroke-width="5" stroke-linecap="round"/><path class="d-ink" d="M258 42 H302 M258 58 H302 M258 74 H302" stroke-width="5" stroke-linecap="round"/><path class="d-ink" d="M60 182 C40 168 34 156 40 148 C46 140 56 142 60 150 C64 142 74 140 80 148 C86 156 80 168 60 182 Z" stroke-width="4" stroke-linejoin="round"/><circle class="d-ink" cx="170" cy="162" r="13" stroke-width="4"/><circle class="d-ink" cx="170" cy="162" r="4" stroke-width="3"/><path class="d-ink" d="M170 138 V145 M170 179 V186 M146 162 H153 M187 162 H194 M153 145 L158 150 M182 174 L187 179 M187 145 L182 150 M158 174 L153 179" stroke-width="5" stroke-linecap="round"/><path class="d-ink" d="M280 140 V168 M269 158 L280 169 L291 158 M262 168 V182 H298 V168" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><text x="60" y="108" text-anchor="middle" font-weight="bold">1</text><text x="170" y="108" text-anchor="middle" font-weight="bold">2</text><text x="280" y="108" text-anchor="middle" font-weight="bold">3</text><text x="60" y="214" text-anchor="middle" font-weight="bold">4</text><text x="170" y="214" text-anchor="middle" font-weight="bold">5</text><text x="280" y="214" text-anchor="middle" font-weight="bold">6</text></svg>', alt:"Six line icons numbered 1 to 6: 1 a house, 2 a magnifying glass, 3 three horizontal lines, 4 a heart outline, 5 a gear, 6 an arrow pointing down into a tray.", cap:"What does each icon do in an app? Write your guesses first."},
      "Then answer: which icons got the same answer from everyone? Which got different answers? Common answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {table:[["Icon","Common answers"],["1 House","Home, the start screen. Almost everyone agrees."],["2 Magnifying glass","Search. Some say zoom."],["3 Three lines","Menu. Some people have no idea."],["4 Heart","Like, favorite, save, or health. Answers split."],["5 Gear","Settings. Some say tools."],["6 Arrow into a tray","Download, save, or import. Answers split."]]},
      "Most groups agree on 1 and 2 and split on 4 and 6. The heart is the clearest picture of the six, yet its meaning in an app varies the most, because different apps use it for different jobs. A clear drawing is not the same as a clear meaning.",
      "If your testers agreed on everything, try someone older or younger, or someone who uses different apps. The point is to see how meaning depends on the reader."
    ]},
    {h:"Icon systems", body:[
      "An **[[icon-system|icon system]]** is a set of icons designed together, with shared rules: the same grid, the same line thickness, the same corners, the same amount of detail. The AIGA/DOT symbols are a system. So are the icons in a phone’s operating system.",
      {fig:'<svg viewBox="0 0 340 196"><text x="10" y="20" font-weight="bold">A: one system</text><rect class="d-panel" x="10" y="30" width="320" height="64" rx="6" stroke-width="1.5"/><path class="d-ink" d="M28 70 L48 52 L68 70 M34 66 V84 H62 V66" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><circle class="d-ink" cx="128" cy="62" r="13" stroke-width="4"/><path class="d-ink" d="M137 71 L150 84" stroke-width="4" stroke-linecap="round"/><path class="d-ink" d="M200 48 V60 L208 66 M200 40 A22 22 0 1 0 200.1 40" stroke-width="4" stroke-linecap="round"/><path class="d-ink" d="M268 46 H306 V78 H268 Z M268 46 L287 62 L306 46" stroke-width="4" stroke-linejoin="round"/><text x="10" y="120" font-weight="bold">B: a mixed set</text><rect class="d-panel" x="10" y="130" width="320" height="64" rx="6" stroke-width="1.5"/><path class="d-inkf" d="M24 172 L48 146 L72 172 H64 V186 H32 V172 Z"/><circle class="d-ink" cx="128" cy="160" r="10" stroke-width="1.5"/><path class="d-ink" d="M135 167 L146 178" stroke-width="1.5"/><circle class="d-gold" cx="200" cy="162" r="20" stroke-width="2"/><path class="d-ink" d="M200 148 V162 L210 168" stroke-width="3"/><rect class="d-rose" x="262" y="146" width="50" height="34" rx="2" stroke-width="2"/><path class="d-ink" d="M262 146 L287 166 L312 146" stroke-width="2"/></svg>', alt:"Two rows of four icons: home, search, clock and mail. In row A all four are outlines with the same thick line and the same size. In row B the house is solid, the magnifier has a very thin line, the clock is a colored disk with hands, and the envelope is pink with a thin line.", cap:"The same four meanings. Row A reads as one family; row B looks like four different apps."},
      "Lesson 8 teaches the rules that make a set look like one family. For now, notice that row B is harder to scan, even though each icon is clear on its own."
    ]},
    {h:"Three ideas for one pictogram", body:[
      {h:"Your turn 2"},
      "On paper, sketch **three different ideas** for one pictogram: **drinking water**. Make each idea a small [[thumbnail-sketch|thumbnail]] in a box about 4 cm wide. Use a thick pen.",
      {ol:[
        "Idea 1: a **pictogram** (show the thing itself).",
        "Idea 2: an **association** (show something linked to it).",
        "Idea 3: anything else you like.",
        "Under each idea, write one problem someone could have reading it. Then star the one you think works best and photograph the page."
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Idea 1 (pictogram): a tap with a drop falling into a glass. Problem: it is a lot of detail for a small sign.\nIdea 2 (association): a glass alone, with three wavy lines inside for water. Problem: it could mean “drinks for sale” or “bar”.\nIdea 3: a single water drop. Problem: on a map it could mean rain, a lake or a laundry. Its meaning is too open.\nStarred: idea 1, drawn simply (tap, one drop, glass) with the words “Drinking water” under it.", label:"Model answer to Your turn 2"},
      "Notice how each simpler idea is easier to draw but has more possible meanings. Good pictograms find a balance: enough of the scene to be clear, not so much that it is hard to read when small. Lesson 2 shows how to draw them with simple shapes."
    ]},
    {h:"A sign strip in the lab", body:[
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u9-l1-s3", start:"poster-blank", textLabel:"Your brief", t:"Your turn 3: a sign strip with labels",
       prompt:"Make a strip of four facility signs for a community center, each with a symbol and a short label. Then do the five-second test with someone.",
       text:"**A sign strip with labels.**\n\nA community center wants a strip of signs at its entrance. Make four signs in a row across the A4 page, near the top:\n\n- **Café** (use the **Cup** symbol)\n- **Library** (use the **Book** symbol)\n- **Bike parking** (use the **Bicycle** symbol)\n- **Information** (use the **Information** symbol)\n\n1. Under **Page and grid**, set **Columns** to **4**. Make sure **Grid** is on.\n2. Tap **＋ Symbol**, then choose the picture under **Symbol** in its settings. Make all four symbols the same **Size** (about 70) and the same color.\n3. Put each symbol in its own column, centered in it, all at the same height.\n4. Add a short label under each symbol with **＋ Text**, in one typeface and one size, centered in the same column as its symbol.\n5. Save. Then show the page to someone for five seconds, hide it, and ask what the four signs were. If nobody is around, do this part later.",
       rubric:["All four signs have a symbol and a label","The symbols are the same size and the same color","The signs are evenly spaced and lined up","The labels use one typeface and one size","A tester could name all four signs after five seconds"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Grid: Columns 4 on the A4 page. Each sign takes one column, so the strip uses the full width between the margins and the gutters keep the signs evenly apart.\nSymbols: Cup, Book, Bicycle and Information, each Size 70, all in the same dark blue, centered in their cells.\nLabels: Inter 14 pt bold, centered under each symbol, 8 pt below it: “Café”, “Library”, “Bike parking”, “Information”.\nTest: the tester named all four after five seconds and said the bicycle “looked thinner” than the others.", label:"Model answer to Your turn 3"},
      "The tester noticed something real. The lab’s Book and Bicycle symbols are drawn with lines, while Cup and Information are mostly solid. Lesson 8 is about this kind of mismatch. For now, the labels do the main work: anyone can read “Bike parking”, whatever the drawing style."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Thinking a clear drawing means a clear meaning","Test with real people from the audience"],["Using an icon alone for an important action","Add a short text label"],["Copying icons from another app or brand","Draw your own, or use sets that allow reuse, such as the AIGA/DOT symbols"],["Mixing icons from different sets","Choose one system with shared rules"],["Assuming a symbol is understood everywhere","Check what it means to your readers"]]}
    ]},
    {h:"Key words", body:[
      {terms:["pictogram","symbol","interface-icon","icon-label","icon-system","information-design","wayfinding"]},
      "Read more: [Symbol signs](https://www.aiga.org/resources/symbol-signs) on the AIGA website, with the story of the 50 symbols and free downloads."
    ]}
   ],
   try:[
    {id:"d1u9-l1-x1", after:2, type:"sort", q:"Sort each sign by how it carries meaning.", buckets:["Pictogram (looks like the thing)","Association or agreement (has to be learned)"], items:[
      {t:"A bicycle for bike parking", b:0, why:"The picture shows the thing itself."},
      {t:"A bus for a bus stop", b:0, why:"The bus looks like the bus."},
      {t:"A cup for a café", b:1, why:"A café is not a cup; you make a small jump from the linked object."},
      {t:"A check mark for “done”", b:1, why:"Nothing in a check mark looks like “done”; people agreed on it."},
      {t:"Three lines for a menu", b:1, why:"The three lines are not a picture of anything. The meaning is learned."},
      {t:"A suitcase for baggage claim", b:1, why:"It shows a linked object, an association."}
    ]},
    {id:"d1u9-l1-x2", after:3, type:"mcq", q:"Who published the first 34 AIGA/DOT symbol signs, and when?", options:[
      {t:"AIGA and the US transport department, 1974", ok:true, why:"Roger Cook and Don Shanosky drew them; 16 more followed in 1979."},
      {t:"The Tokyo Olympic team, in 1964", why:"Tokyo 1964 had its own pictograms, ten years earlier."},
      {t:"ISO, in 1985", why:"ISO publishes standards, but the AIGA/DOT set came from AIGA and the US DOT."},
      {t:"Otl Aicher’s team, for the Munich Olympic Games in 1972", why:"Munich 1972 was another famous system, but not this one."}
    ]},
    {id:"d1u9-l1-x3", after:3, type:"mcq", q:"A hospital wants a new symbol for “blood tests”. What is the most reliable way to know whether visitors understand it?", options:[
      {t:"Test it: count how many visitors name it", ok:true, why:"Testing with real readers is how standards bodies and designers check symbols."},
      {t:"Ask the designer, who knows what it means", why:"The designer always knows; the question is whether visitors do."},
      {t:"Make it as detailed as possible, so that every visitor sees exactly what happens", why:"More detail often makes a small sign harder to read."},
      {t:"Use a color that means medicine", why:"Color alone can’t say “blood tests”, and color meanings vary."}
    ]},
    {id:"d1u9-l1-x4", after:4, type:"mcq", fig:'<svg viewBox="0 0 340 120"><rect class="d-panel" x="10" y="10" width="150" height="100" rx="6" stroke-width="2"/><rect class="d-panel" x="180" y="10" width="150" height="100" rx="6" stroke-width="2"/><path class="d-ink" d="M64 40 V70 M53 60 L64 71 L75 60 M46 70 V80 H82 V70" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><text x="85" y="100" text-anchor="middle" class="s">(no label)</text><path class="d-ink" d="M206 40 V70 M195 60 L206 71 L217 60 M188 70 V80 H224 V70" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><text x="236" y="66" font-weight="bold">Download</text><text x="85" y="30" text-anchor="middle" font-weight="bold">B</text><text x="255" y="30" text-anchor="middle" font-weight="bold">A</text></svg>', alt:"Two buttons. B shows only an arrow pointing down into a tray. A shows the same icon with the word Download next to it.", q:"Which button follows the usability advice in this lesson?", options:[
      {t:"A", ok:true, why:"The label removes the guessing: the arrow into a tray could mean download, save or import."},
      {t:"B", why:"Only a few icons, such as home and search, are understood without words. This one splits people."}
    ]},
    {id:"d1u9-l1-x5", after:4, type:"mcq", q:"Why can the floppy-disk “save” icon confuse some users?", options:[
      {t:"Many users have never seen a floppy disk", ok:true, why:"It began as a pictogram of an object; for many people today it is a symbol by agreement."},
      {t:"It is drawn with too many colors to read at small sizes", why:"The problem is the meaning, not the colors."},
      {t:"It is too big on most screens", why:"Size is not the issue here."},
      {t:"It works only on computers, not on phones", why:"It appears on both; the problem is the meaning."}
    ]},
    {id:"d1u9-l1-x6", after:7, type:"mcq", fig:'<svg viewBox="0 0 340 120"><text x="10" y="20" font-weight="bold">A</text><path class="d-ink" d="M28 74 L48 56 L68 74 M34 70 V92 H62 V70" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><circle class="d-ink" cx="118" cy="68" r="13" stroke-width="4"/><path class="d-ink" d="M127 77 L140 90" stroke-width="4" stroke-linecap="round"/><text x="180" y="20" font-weight="bold">B</text><path class="d-inkf" d="M188 78 L210 54 L232 78 H226 V94 H194 V78 Z"/><circle class="d-ink" cx="290" cy="68" r="11" stroke-width="1.5"/><path class="d-ink" d="M298 76 L310 88" stroke-width="1.5"/></svg>', alt:"Pair A: an outline house and an outline magnifier with the same thick line. Pair B: a solid house and a thin-line magnifier.", q:"Which pair looks like part of one icon system?", options:[
      {t:"A", ok:true, why:"Both use the same thick outline and the same size, so they read as one family."},
      {t:"B", why:"A solid shape next to a thin outline looks like two different sets."}
    ]},
    {id:"d1u9-l1-x7", after:3, type:"mcq", q:"Which statement about the green running exit figure is accurate?", options:[
      {t:"Yukio Ota drew it in Japan in 1979", ok:true, why:"It is now part of ISO 7010, the standard for safety signs."},
      {t:"It was one of the first 34 AIGA/DOT symbols, published in the US in 1974", why:"The AIGA/DOT set is from the US; the running figure came from Japan."},
      {t:"It was drawn for the Tokyo 1964 Olympics", why:"It came fifteen years later, in 1979."},
      {t:"Every country has always used it", why:"Many countries still use word signs such as EXIT, or both."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Pictogram hunt", how:["On a walk, at a station or in a store, photograph five pictograms or symbols on signs.","For each one, write: pictogram, association or agreement? Would a visitor from another country understand it?"]},
     {t:"Icon check on your phone", how:["Open one app you use often. Find two icons that have no text label.","Ask someone what they think each one does. Were they right?"]},
     {t:"Reflect", how:["Which sign in your photos depends most on learning?","What surprised you in the icon test?"]}
   ], proof:"A saved starting explainer, your icon test notes, three sketches for “drinking water”, and a saved sign strip."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.2 “Visual Elements — Basic Things That Can be Seen”", note:"Optional. Its parts on shape and on images help with this unit’s simple pictures."}],
   sources:[
     {t:"AIGA: Symbol signs", url:"https://www.aiga.org/resources/symbol-signs"},
     {t:"Nielsen Norman Group: Icon Usability (Harley, 2014)", url:"https://www.nngroup.com/articles/icon-usability/"},
     {t:"Yukio Ota and the exit pictogram, overview with references", url:"https://en.wikipedia.org/wiki/Yukio_Ota"}
   ]
  },
  /* ===================== LESSON 2 · Drawing with simple shapes ===================== */
  {id:"d1u9-l2", title:"Drawing with simple shapes", minutes:80,
   hook:{q:"Two café signs show a cup. Cup A is a careful drawing with a pattern, shading and a saucer. Cup B is one solid shape with a handle and two lines of steam. Which will people recognize faster from across a street?", options:["Cup B, the simple solid shape","Cup A, because it has more detail","Both the same, because both show a cup"], answer:0,
     reveal:"**Cup B.** From far away or at a small size, detail turns into gray noise, but a strong outline survives. Good pictograms keep only the parts that make a thing recognizable. This lesson shows how to find those parts and build them from circles, boxes and lines, on paper, in the Design Lab and in ibisPaint X."},
   goals:[
     "Break an object down into a few geometric shapes",
     "Simplify a drawing step by step and keep the features that make it recognizable",
     "Choose the view that gives the clearest silhouette",
     "Build a pictogram from shapes in the Design Lab and draw one in ibisPaint X"
   ],
   learn:[
    {h:"See the shapes inside things", body:[
      {lead:"You don’t need to draw well to draw a clear pictogram. You need to see the simple shapes inside things."},
      "Unit 3 introduced [[geometric-shape|geometric shapes]] (circles, squares, triangles) and [[organic-shape|organic shapes]] (free, natural forms). Most pictograms are built from geometric shapes, with a curve or two where it matters. Designers call this **[[geometric-construction|construction]]**: building a drawing from basic shapes.",
      {fig:'<svg viewBox="0 0 340 176"><circle class="d-inkf" cx="56" cy="34" r="14"/><rect class="d-inkf" x="40" y="54" width="32" height="56" rx="14"/><path class="d-ink" d="M48 104 V150 M64 104 V150" stroke-width="12" stroke-linecap="round"/><path class="d-inkf" d="M170 18 L204 74 H136 Z"/><path class="d-inkf" d="M170 50 L212 116 H128 Z"/><rect class="d-inkf" x="162" y="114" width="16" height="36"/><rect class="d-inkf" x="250" y="70" width="58" height="66" rx="10"/><path class="d-ink" d="M306 84 C334 84 334 120 306 120" stroke-width="10"/><path class="d-ink" d="M266 56 C260 46 272 42 266 30 M290 56 C284 46 296 42 290 30" stroke-width="6" stroke-linecap="round"/><text x="56" y="170" text-anchor="middle" class="s">circle, pill, lines</text><text x="170" y="170" text-anchor="middle" class="s">2 triangles, box</text><text x="286" y="170" text-anchor="middle" class="s">box, arc, curves</text></svg>', alt:"Three pictograms. A person made of a circle for the head, a pill for the body and two thick lines for legs. A tree made of two overlapping triangles and a small box trunk. A cup made of a rounded box, an arc for the handle and two wavy lines of steam.", cap:"Three pictograms, each from three or four basic shapes."},
      "Try it with anything near you. A lamp is a triangle on a line on a box. A key is a circle and a line with two small teeth. Once you see the shapes, you can draw them with a ruler, a coin, or the shape tools of an app."
    ]},
    {h:"Keep what makes it recognizable", body:[
      "To simplify, take away detail step by step until the next step would make the object hard to recognize. Then stop. This is **[[visual-simplification|simplification]]**, sometimes called reduction.",
      {fig:'<svg viewBox="0 0 340 150"><circle class="d-ink" cx="30" cy="80" r="20" stroke-width="2"/><circle class="d-ink" cx="30" cy="80" r="15" stroke-width="1"/><circle class="d-ink" cx="88" cy="80" r="20" stroke-width="2"/><circle class="d-ink" cx="88" cy="80" r="15" stroke-width="1"/><path class="d-ink" d="M30 80 L50 52 H80 L88 80 M50 52 L60 80 L80 52 M47 46 H56 M78 46 L84 42 M60 80 L54 88 M30 64 V96 M14 80 H46 M88 64 V96 M72 80 H104" stroke-width="2"/><circle class="d-ink" cx="138" cy="84" r="16" stroke-width="5"/><circle class="d-ink" cx="194" cy="84" r="16" stroke-width="5"/><path class="d-ink" d="M138 84 L154 60 H186 L194 84 M154 60 L164 84 L186 60 M150 54 H160 M164 84 L138 84" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><circle class="d-inkf" cx="250" cy="88" r="18"/><circle class="d-inkf" cx="314" cy="88" r="18"/><path class="d-ink" d="M250 88 L270 62 H304 L314 88 L282 88 Z" stroke-width="7" stroke-linejoin="round"/><text x="60" y="130" text-anchor="middle" class="s">1 detailed</text><text x="166" y="130" text-anchor="middle" class="s">2 simpler</text><text x="282" y="130" text-anchor="middle" class="s">3 too far?</text></svg>', alt:"Three bicycles. 1 has spokes, gears and pedals in thin lines. 2 keeps two wheels and the frame in thick lines. 3 has two solid wheels and a heavy frame; it starts to look like a cart.", cap:"Bicycle 2 keeps the two wheels and the frame triangle. Bicycle 3 has lost too much: the solid wheels look like a cart."},
      "Ask: what makes this thing **this thing**? For a bicycle, it is two wheels and a frame between them, seen from the side. Spokes, gears and brakes can go. For a cup, it is the body and the handle. For an umbrella, the curved top and the hooked handle.",
      {key:"Remove detail until one more step would lose the meaning. Then stop."}
    ]},
    {h:"Silhouette and the best view", body:[
      "A **[[silhouette|silhouette]]** is the outline of a thing filled with one dark color, like a shadow. Pictograms on signs are often silhouettes. So test yours: fill it solid. If people can still tell what it is, the shape is strong.",
      "Some views make a better silhouette than others. A bicycle seen from the front is a thin line. From the side, it is unmistakable. A cup from above is a circle, which could be anything; from the side, the handle tells you it is a cup. A person running is clearer from the side, where you see the legs and arms move.",
      {fig:'<svg viewBox="0 0 340 150"><rect class="d-panel" x="10" y="10" width="150" height="110" rx="6" stroke-width="2"/><rect class="d-panel" x="180" y="10" width="150" height="110" rx="6" stroke-width="2"/><rect class="d-inkf" x="80" y="30" width="10" height="70" rx="5"/><rect class="d-inkf" x="62" y="42" width="46" height="6" rx="3"/><circle class="d-inkf" cx="220" cy="86" r="18"/><circle class="d-inkf" cx="290" cy="86" r="18"/><path class="d-ink" d="M220 86 L240 58 H278 L290 86 L256 86 Z M236 50 H250 M272 58 L276 46" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/><text x="85" y="140" text-anchor="middle" font-weight="bold">A: front</text><text x="255" y="140" text-anchor="middle" font-weight="bold">B: side</text></svg>', alt:"Two silhouettes of a bicycle. A, from the front, is a thin upright bar with a short crossbar. B, from the side, shows two wheels and a frame.", cap:"The same bicycle as a silhouette. Only the side view says “bicycle”."},
      "Unit 3 taught [[figure-ground|figure–ground]]. It matters here too. Leave clear [[negative-space|negative space]] between parts, such as the gap between a cup and its handle. If parts touch or nearly touch, they merge into one blob at a small size."
    ]},
    {h:"Reduce three objects", body:[
      {h:"Your turn 1"},
      "On paper, draw three squares about 5 cm wide. In each square, draw one object with **five shapes or fewer**: a **key**, an **umbrella** and a **house plant in a pot**.",
      {ol:[
        "Before you draw, write down what makes each object recognizable (for example: “key: round top, long stem, teeth”).",
        "Draw each one from basic shapes. Use a coin or a cup for circles if you like.",
        "Choose the view with the clearest outline.",
        "Fill each drawing in with a thick dark pen: the silhouette test. Hold the page at arm’s length. Can you still tell all three apart? Photograph the page."
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Key (side view): a circle with a small round hole (the hole keeps it from looking like a lollipop), a long thin box for the stem, two small boxes for teeth. Four shapes.\nUmbrella (side view): a half circle for the top, a line down from its center, an arc at the bottom for the hook. Three shapes.\nPlant: a pot as a box that is wider at the top, with three leaf shapes (drops or ovals) coming out of it. Four shapes.\nSilhouette test: all three clear at arm’s length. The umbrella needed a thicker handle line; at first it disappeared.", label:"Model answer to Your turn 1"},
      "If one of yours failed the silhouette test, look at its negative space. Often a part is too thin, or two parts touch. Make thin parts thicker and open up the gaps."
    ]},
    {h:"Shapes in the Design Lab", body:[
      "The Design Lab’s Poster Desk has a small set of shapes for this kind of drawing. Tap **＋ Shape** and a box appears. Then choose its form under **Shape** in its settings.",
      {table:[["Shape","Good for"],["Box (with Corners)","Bodies, screens, doors, books"],["Pill and Circle","Heads, wheels, rounded bodies; stretch a Circle into an oval"],["Line","Legs, handles, rays, arrows; ↔ Across or ↕ Up and down, with Length and Thickness. Its ends can be round or square, and it can have an arrowhead at one end or both"],["Triangle, Diamond","Roofs, trees, arrows, signs"],["Drop, Star","Water, leaves, highlights"],["Arc","Handles, smiles, bridges; it is the top half of an oval"]]}
    ]},
    {h:"Turning, copying and order", body:[
      "Four settings help you build a pictogram from these shapes:",
      {list:[
        "**Turning:** the **Rotate** slider turns a shape in 15° steps. For an exact angle, type it in the **Angle °** box.",
        "**Copies:** **⧉ Duplicate** makes a copy, so two legs or two wheels match exactly. The copy appears a little down and to the right of the original (or exactly on top of it, if your lab offers to duplicate in place). Type its X and Y to put it exactly where you want it.",
        "**Order:** a new shape goes behind your text and symbols. Use **↑ Bring forward** and **↓ Send backward** to change which shape is on top.",
        "**Grid:** make sure **Grid** is on. Shapes that snap to the grid line up neatly."
      ]}
    ]},
    {h:"A tree from three shapes", body:[
      "Here is how the tree from the first figure in this lesson is built in the lab.",
      {ex:"1. Format: Square post. Grid on.\n2. ＋ Shape, choose Triangle, Fill dark green, Width 400, Height 300. Put it near the top center.\n3. ⧉ Duplicate it. Drag the copy down so it overlaps the lower half of the first one.\n4. ＋ Shape, choose Box, Fill dark brown, Width 80, Height 160. Put it under the triangles, centered.\n5. Squint test: it reads as a tree.", label:"Worked example: a tree from three shapes"}
    ]},
    {h:"Build a café pictogram", body:[
      {h:"Your turn 2"},
      {lab:"design", tool:"poster", task:"d1u9-l2-s2", start:"icon-grid", textLabel:"Your brief", t:"Your turn 2: a café pictogram from shapes",
       prompt:"Build a cup pictogram for a café sign from shapes only: no symbols. Use at most five shapes in one color. Then check it with the Squint test.",
       text:"**A café pictogram from shapes.**\n\nThe lab opens the **Icon grid (24 units)**: a square of 24 × 24 small units, each 20 px. Keep your drawing inside the pink line. Make sure **Grid** is on. Type the numbers below into each shape’s settings; X and Y are the top left corner of the shape’s box.\n\n1. **Cup body:** ＋ Shape, choose **Box**. Width 240, Height 200, X 60, Y 200. Round its **Corners** a little (about 40).\n2. **Handle:** ＋ Shape, choose **Arc**. Width 160, Height 80, **Thickness** 40. Type **90** in the **Angle °** box, then X 320, Y 260. It now opens toward the cup. (If it opens away from the cup, use −90.)\n3. **Look at the gap** between the handle’s two ends and the cup. You should see white between them. If they touch, increase the handle’s X by 20.\n4. **Steam:** two **Lines**, **↕ Up and down**, Length 80, Thickness 40, with round ends if your lab lets you choose. Put them at X 120 and X 200, both at Y 80. Tilt each to 15° with **Rotate**.\n5. Use **one dark color** for everything. Then tap **Squint test**. Save.",
       rubric:["I used only shapes, five or fewer","Everything is one color","There is a clear gap between the cup, the handle and the steam","The cup still reads as a cup in the Squint test","I saved my pictogram"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {fig:'<svg viewBox="0 0 340 170"><rect class="d-panel" x="85" y="8" width="170" height="154" rx="4" stroke-width="1.5"/><rect class="d-inkf" x="118" y="70" width="80" height="66" rx="12"/><path class="d-ink" d="M204 82 C228 82 228 124 204 124" stroke-width="10"/><path class="d-ink" d="M140 56 L146 30 M168 56 L174 30" stroke-width="8" stroke-linecap="round"/></svg>', alt:"A square page with a solid rounded cup, a thick arc handle on the right with a gap from the cup, and two slightly tilted lines of steam above.", cap:"A model: four shapes, one color, clear gaps."},
      {ex:"Page: Icon grid (24 units).\nBox: X 60, Y 200, 240 × 200, Corners 40, dark brown #4A2C20.\nArc: X 320, Y 260, 160 × 80, Thickness 40, Angle 90°. The cup ends at 300 across, and the handle’s ends start at 340, so there is a 40 px gap (2 units).\nSteam: two Lines, ↕ Up and down, Length 80, Thickness 40, round ends, X 120 and X 200, Y 80, Rotate 15°.\nSquint test: the cup and handle stay clear; the steam turns into two short marks, which is enough.", label:"Model answer to Your turn 2"},
      "Why the numbers look odd: X and Y always describe the shape’s box **before** it is turned. A turned arc appears a little to the right of its X, and its round ends reach a little further than its box. So check the gap with your eyes as well as with the numbers.",
      "If your handle touched the cup, the shapes merged in the Squint test. A small gap fixes it. That gap is negative space doing its job."
    ]},
    {h:"Draw a pictogram in ibisPaint X", body:[
      {h:"Your turn 3"},
      "Draw a clean pictogram from your best sketch in Your turn 1, in **ibisPaint X**. App menus change between versions, so these steps describe what to look for. If your version looks different, use the app’s help.",
      {ol:[
        "Start a **new canvas** in a square size.",
        "**Import** your photo of the sketch. Lower the photo layer’s **opacity** to about 30%.",
        "**Add a new layer** above it. Choose a hard round brush in black, quite thick.",
        "Look for the **ruler** tools (such as the Straight Ruler and the Circular Ruler) and for a **stabilizer** setting, which smooths shaky lines. Use them to trace the main shapes cleanly.",
        "Fill the closed shapes with the **fill** (paint bucket) tool if you want a solid pictogram.",
        "**Hide the photo layer**, then save a PNG from the gallery screen."
      ]},
      "No app? Trace your sketch onto fresh paper against a window, using a ruler and a coin, and fill it with a thick pen. On Windows or Mac, the free mode of ibisPaint X works for one hour a day; for longer sessions, Krita is free with no time limit.",
      "What to check is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**What a clean pictogram looks like.** Compare yours with this list:",
      {list:["Straight lines are straight and curves are smooth, with no wobbles","Closed shapes are fully closed, so the fill did not leak into the background","All lines are about the same thickness","Small gaps between parts are still visible when you look at the PNG at a small size","It passes the silhouette test"]},
      "If the fill leaked, zoom in and find the tiny gap in the outline. Close it with a short stroke, then fill again."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Keeping every detail","Keep only what makes it recognizable"],["Choosing a view with a weak outline","Use the view with the clearest silhouette, often the side"],["Parts touching or almost touching","Leave clear gaps of negative space"],["Very thin lines","Make lines thick enough to survive at a small size"],["Simplifying until it means something else","Stop one step before the meaning is lost"]]}
    ]},
    {h:"Key words", body:[
      {terms:["geometric-construction","visual-simplification","silhouette","geometric-shape","organic-shape","figure-ground","negative-space"]}
    ]}
   ],
   try:[
    {id:"d1u9-l2-x1", after:0, type:"match", q:"Match each pictogram to the shapes that could build it.", pairs:[["Tree","Two triangles and a small box","The triangles are the leaves, the box is the trunk."],["Person","A circle, a pill and two lines","The shapes make the head, body and legs."],["Umbrella","A half circle, a line and an arc","They make the top, the shaft and the hooked handle."],["Bicycle","Two circles and a frame of lines","The circles are the wheels, and the lines are the frame between them."]]},
    {id:"d1u9-l2-x2", after:1, type:"order", q:"Put these steps for simplifying a drawing in order.", items:[
      {t:"Write down what makes the object recognizable", why:"You need to know what to keep before you remove anything."},
      {t:"Draw it from basic shapes", why:"Construction gives you a clean starting point."},
      {t:"Remove one detail at a time", why:"Small steps show you when the meaning starts to slip."},
      {t:"Stop one step before the meaning is lost", why:"That is the simplest version that still works."}
    ]},
    {id:"d1u9-l2-x3", after:2, type:"mcq", fig:'<svg viewBox="0 0 340 120"><rect class="d-panel" x="10" y="10" width="150" height="100" rx="6" stroke-width="2"/><rect class="d-panel" x="180" y="10" width="150" height="100" rx="6" stroke-width="2"/><circle class="d-inkf" cx="85" cy="60" r="32"/><circle class="d-panel" cx="85" cy="60" r="22" stroke-width="0"/><rect class="d-inkf" x="216" y="34" width="62" height="56" rx="8"/><path class="d-ink" d="M284 46 C304 46 304 78 284 78" stroke-width="8"/><text x="22" y="30" font-weight="bold">A</text><text x="192" y="30" font-weight="bold">B</text></svg>', alt:"Two silhouettes of a cup. A is seen from above: a dark ring. B is seen from the side: a body with a handle on the right, with a gap.", q:"Which view makes the better cup pictogram?", options:[
      {t:"A", why:"From above, a cup is a ring that could be a plate, a tire or a donut."},
      {t:"B", ok:true, why:"The side view shows the handle, the feature that says “cup”."}
    ]},
    {id:"d1u9-l2-x4", after:2, type:"mcq", q:"In a small pictogram, the handle of a cup touches the cup’s body. What will probably happen?", options:[
      {t:"When small, the parts merge", ok:true, why:"Without a gap of negative space, the shapes run together."},
      {t:"The cup will look bigger", why:"Size doesn’t change; clarity does."},
      {t:"Nothing, because touching parts look stronger", why:"Parts that touch lose their separate outlines."},
      {t:"The pictogram will fail the contrast test", why:"Contrast is about color, not about gaps between parts."}
    ]},
    {id:"d1u9-l2-x5", after:2, type:"mcq", q:"What does the silhouette test check?", options:[
      {t:"Whether the shape alone is recognizable", ok:true, why:"If the outline alone says what it is, the shape is strong."},
      {t:"Whether the colors have enough contrast", why:"That is a contrast check, not a silhouette test."},
      {t:"Whether the drawing is the right size for print", why:"Size is a separate question."},
      {t:"Whether it looks good in dark mode on a phone and on a computer screen", why:"The test is about shape, not about screen modes."}
    ]},
    {id:"d1u9-l2-x6", after:6, type:"mcq", q:"In the Design Lab, you add a new shape to a page that already has a symbol. Where does the shape go?", options:[
      {t:"Behind the symbol", ok:true, why:"New shapes go behind text and symbols, so they never hide them."},
      {t:"On top of everything else on the page, so you can see it", why:"The lab puts new shapes behind text and symbols."},
      {t:"On a new page", why:"It goes on the same page."},
      {t:"It replaces the symbol", why:"Adding a shape never removes anything."}
    ]},
    {id:"d1u9-l2-x7", after:6, type:"mcq", q:"You want a shape turned to exactly 20°. The Rotate slider moves in 15° steps. What do you do?", options:[
      {t:"Type 20 in the Angle ° box", ok:true, why:"The Angle ° box takes an exact angle."},
      {t:"Use the slider and stop halfway between 15° and 30°", why:"The slider only stops at 15° steps."},
      {t:"Duplicate the shape and move it", why:"Duplicate copies a shape; it doesn’t turn it."},
      {t:"Turn the grid off", why:"The grid doesn’t control the slider’s steps."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Shapes around you", how:["Choose three objects at home or at work.","For each one, write which basic shapes it is made of, and draw it with five shapes or fewer."]},
     {t:"A pictogram for a friend", how:["Ask a friend or family member for one thing they would like a small sign for (a plant that needs water, a shelf for shoes, a quiet room).","Draw a pictogram for it, test it with them, and improve it once."]},
     {t:"Reflect", how:["Which object was hardest to simplify, and why?","Did the silhouette test change any of your drawings?"]}
   ], proof:"Three reduced objects on paper, a saved café pictogram in the lab, and a clean pictogram from ibisPaint X or paper."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.2 “Visual Elements — Basic Things That Can be Seen”", note:"Optional. Read the part on shape: geometric and organic shapes, and how figure and ground work together."}],
   sources:[
     {t:"Graphic Design and Print Production Fundamentals, 3.2 Visual Elements (BCcampus, CC BY 4.0)", url:"https://opentextbc.ca/graphicdesign/chapter/3-2-visual-elements-basic-things-that-can-be-seen/"}
   ]
  },
  /* ===================== LESSON 3 · Vector basics ===================== */
  {id:"d1u9-l3", title:"Vector basics: paths, nodes, fills and strokes", minutes:75,
   hook:{q:"You paint a small logo in a drawing app on a canvas 500 pixels wide. A printer wants it 2 meters wide for a banner. What will happen to its edges?", options:["They will look blurry or blocky","They will stay perfectly sharp","Only the colors will change"], answer:0,
     reveal:"**Blurry or blocky.** A painted picture is a grid of colored dots, and stretching it makes each dot bigger. A **vector** drawing is stored as shapes, such as “a circle here, this wide”, so the computer can redraw it sharp at any size. Logos, icons and signs are usually made as vectors. This lesson shows how vector shapes are built: paths, nodes, curves, fills and strokes."},
   goals:[
     "Explain the difference between a picture made of pixels and a drawing made of paths",
     "Describe paths, nodes, open and closed shapes, and Bézier handles",
     "Use fill and stroke, with line caps and joins",
     "Read a simple SVG path and build an outline icon from strokes"
   ],
   learn:[
    {h:"Pixels or instructions", body:[
      {lead:"There are two ways to store a picture on a computer."},
      {list:[
        "As **pixels**: a grid of small colored squares, like a mosaic. Photos and paintings are stored this way. Enlarge them too much and you see the squares. (A [[pixel|pixel]] is one of those squares.)",
        "As **instructions**: “start here, draw a line to there, curve to there, fill the inside with blue.” This is a **vector** drawing. The computer follows the instructions again at any size, so the edges stay sharp."
      ]},
      {fig:'<svg viewBox="0 0 340 160"><rect class="d-panel" x="10" y="10" width="150" height="120" rx="6" stroke-width="2"/><rect class="d-panel" x="180" y="10" width="150" height="120" rx="6" stroke-width="2"/><path class="d-inkf" d="M60 30 H110 V40 H120 V50 H130 V90 H120 V100 H110 V110 H60 V100 H50 V90 H40 V50 H50 V40 H60 Z"/><circle class="d-inkf" cx="255" cy="70" r="40"/><text x="85" y="150" text-anchor="middle" font-weight="bold">Pixels, enlarged</text><text x="255" y="150" text-anchor="middle" font-weight="bold">Vector, enlarged</text></svg>', alt:"Two enlarged circles. On the left, the circle made of pixels has a stepped, blocky edge. On the right, the vector circle has a smooth edge.", cap:"The same circle, enlarged. Pixels show their steps; a vector is redrawn smooth."},
      "Unit 8 compares the two kinds of picture and their file types in more detail. This lesson is about how vector drawings are built, because icons, pictograms, logos and diagrams are usually vectors. They must work at the size of a fingertip and the size of a wall."
    ]},
    {h:"Paths and nodes", body:[
      "A vector drawing is made of **[[vector-path|paths]]**. A path is a line that runs through a series of points. Each point is a **[[path-node|node]]** (Adobe’s apps call them anchor points).",
      {fig:'<svg viewBox="0 0 340 170"><path class="d-ink" d="M20 120 L60 50 L100 120" stroke-width="4" stroke-linejoin="round"/><rect class="d-panel" x="15" y="115" width="10" height="10" stroke-width="2"/><rect class="d-panel" x="55" y="45" width="10" height="10" stroke-width="2"/><rect class="d-panel" x="95" y="115" width="10" height="10" stroke-width="2"/><path class="d-lup" d="M140 120 L180 50 L220 120 Z" stroke-width="4" stroke-linejoin="round"/><rect class="d-panel" x="135" y="115" width="10" height="10" stroke-width="2"/><rect class="d-panel" x="175" y="45" width="10" height="10" stroke-width="2"/><rect class="d-panel" x="215" y="115" width="10" height="10" stroke-width="2"/><path class="d-ink" d="M250 110 C250 60 320 60 320 110" stroke-width="4"/><rect class="d-panel" x="245" y="105" width="10" height="10" stroke-width="2"/><rect class="d-panel" x="315" y="105" width="10" height="10" stroke-width="2"/><text x="60" y="150" text-anchor="middle" class="s">open path</text><text x="180" y="150" text-anchor="middle" class="s">closed path</text><text x="285" y="150" text-anchor="middle" class="s">curved segment</text></svg>', alt:"Three paths with square nodes. An open path of two straight segments, like an upside-down V. A closed triangle, filled with a tint. A curved segment that arches between two nodes.", cap:"Nodes are the small squares. The pieces between them are segments."},
      {list:[
        "The piece of path between two nodes is a **segment**. It can be straight or curved.",
        "An **[[closed-path|open path]]** has two loose ends, like a piece of string: a line, a hook, a smile. A **closed path** joins its end back to its start, like a rubber band. Closed paths make shapes you can fill.",
        "A **corner node** makes a sharp turn, like the point of a triangle. A **smooth node** lets the path flow through without a corner, like the top of a wave."
      ]},
      "Fewer nodes usually make a cleaner drawing. A circle needs only four nodes. A beginner’s circle with twenty nodes will have small bumps."
    ]},
    {h:"Bézier curves and handles", body:[
      "Curved segments in almost every drawing app are **[[bezier-curve|Bézier curves]]**. They are named after Pierre Bézier, an engineer at the car company Renault, who used them in the 1960s to describe the shapes of car bodies. Paul de Casteljau worked out the same mathematics a little earlier at Citroën, but his work was kept inside the company.",
      "You shape a Bézier curve with **[[bezier-handle|handles]]**: thin lines that stick out of a node, with a small dot at the end. Drag a handle and the curve follows it.",
      {fig:'<svg viewBox="0 0 340 190"><path class="d-ink" d="M40 150 C80 40 260 40 300 150" stroke-width="4"/><path class="d-soft" d="M40 150 L80 40 M300 150 L260 40" stroke-width="2"/><circle class="d-gold" cx="80" cy="40" r="7" stroke-width="2"/><circle class="d-gold" cx="260" cy="40" r="7" stroke-width="2"/><rect class="d-panel" x="34" y="144" width="12" height="12" stroke-width="2"/><rect class="d-panel" x="294" y="144" width="12" height="12" stroke-width="2"/><text x="40" y="178" text-anchor="middle" class="s">node</text><text x="300" y="178" text-anchor="middle" class="s">node</text><text x="96" y="30" class="s">handle</text><text x="212" y="30" class="s">handle</text></svg>', alt:"A curve arching between two square nodes at the bottom left and bottom right. From each node a thin straight handle leans upward and inward, ending in a round dot. The curve leaves each node in the direction of its handle.", cap:"The curve leaves each node in the direction of its handle. Longer handles pull the curve further that way."},
      {list:[
        "**Direction:** the curve leaves a node in the direction its handle points.",
        "**Length:** a longer handle pulls the curve further in that direction before it turns. A very short handle gives a tight bend.",
        "**Smooth nodes** keep their two handles in one straight line, so the curve flows through. **Corner nodes** let the two handles point different ways."
      ]},
      "The letters you read are built the same way. Unit 5 explained that digital fonts are [[outline-font|outline fonts]]: each letter is a set of closed paths made of Bézier curves.",
      {tip:"Put nodes at the extremes of a curve: its highest, lowest, leftmost and rightmost points. Keep the handles there level or upright. Curves drawn this way are smoother and easier to edit."}
    ]},
    {h:"Draw four paths on paper", body:[
      {h:"Your turn 1"},
      "Draw a grid of 10 × 10 squares on paper (or use squared paper). Number the lines 0 to 10 across the top and down the left side. The top left corner is (0, 0); numbers grow to the right and **downward**, as on a screen.",
      "Now draw these four paths. **M** means move to a point without drawing. **L** means draw a straight line to a point. **Z** means close the path back to its start. Each pair of numbers is (across, down).",
      {ex:"Path 1:  M 2 2  L 8 2  L 8 8  L 2 8  Z\nPath 2:  M 5 1  L 9 9  L 1 9  Z\nPath 3:  M 1 5  L 5 1  L 9 5  L 5 9  Z\nPath 4:  M 1 8  L 5 3  L 9 8", label:"Four paths", mono:true},
      "For each path, write what shape it is, and whether it is open or closed. Answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {fig:'<svg viewBox="0 0 340 100"><rect class="d-lup" x="18" y="18" width="48" height="48" stroke-width="3"/><path class="d-lup" d="M130 10 L162 74 L98 74 Z" stroke-width="3" stroke-linejoin="round"/><path class="d-lup" d="M196 44 L228 12 L260 44 L228 76 Z" stroke-width="3" stroke-linejoin="round"/><path class="d-ink" d="M282 68 L304 30 L326 68" stroke-width="3" stroke-linejoin="round"/><text x="42" y="94" text-anchor="middle" class="s">1</text><text x="130" y="94" text-anchor="middle" class="s">2</text><text x="228" y="94" text-anchor="middle" class="s">3</text><text x="304" y="94" text-anchor="middle" class="s">4</text></svg>', alt:"Four small drawings: 1 a square, 2 a triangle pointing up, 3 a diamond, 4 an open upside-down V.", cap:"The four paths."},
      {list:["Path 1: a **square**, closed. Four nodes.","Path 2: a **triangle** pointing up, closed. Three nodes.","Path 3: a **diamond**, a square turned 45°, closed. Four nodes.","Path 4: a **chevron** (an upside-down V, like a roof), **open**: there is no Z, so it has two loose ends. You could give it a stroke but not a fill."]},
      "You just read the same kind of code that drawing apps write for you. The next two parts show the rest: fills and strokes, and how curves are written."
    ]},
    {h:"Fill and stroke", body:[
      "Every vector shape can have two kinds of color:",
      {list:[
        "**[[shape-fill|Fill]]**: the color inside a closed path.",
        "**[[shape-stroke|Stroke]]**: a line drawn along the path, with a **width**. An open path, like a hook, usually has only a stroke."
      ]},
      {fig:'<svg viewBox="0 0 340 196"><path class="d-inkf" d="M20 70 L50 20 L80 70 Z"/><path class="d-ink" d="M120 70 L150 20 L180 70 Z" stroke-width="5" stroke-linejoin="round"/><path class="d-lup" d="M220 70 L250 20 L280 70 Z" stroke-width="5" stroke-linejoin="round"/><text x="50" y="92" text-anchor="middle" class="s">fill only</text><text x="150" y="92" text-anchor="middle" class="s">stroke only</text><text x="250" y="92" text-anchor="middle" class="s">fill and stroke</text><path class="d-ink" d="M30 130 H90" stroke-width="12"/><path class="d-ink" d="M140 130 H200" stroke-width="12" stroke-linecap="round"/><path class="d-ink" d="M240 150 L270 118 L300 150" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/><path class="d-soft" d="M30 130 H90 M140 130 H200" stroke-width="1"/><text x="60" y="172" text-anchor="middle" class="s">butt cap</text><text x="170" y="172" text-anchor="middle" class="s">round cap</text><text x="270" y="172" text-anchor="middle" class="s">round join</text></svg>', alt:"Top row: a triangle with only a dark fill, a triangle with only a dark outline, and a triangle with a tinted fill and an outline. Bottom row: a thick line with square ends, a thick line with round ends, and a thick bent line with a rounded corner.", cap:"Fill, stroke and both. Caps shape the ends of a stroke; joins shape its corners."},
      {list:[
        "**Caps** shape the ends of an open stroke: flat (butt), round, or square.",
        "**Joins** shape the corners: sharp (miter), round, or cut off (bevel)."
      ]},
      "Caps and joins change the feeling of an icon. Round caps and joins look friendly and soft. Sharp joins look precise and technical. A set of icons should use one choice throughout.",
      {warn:"In the Design Lab, only **Line** and **Arc** are strokes, with a **Thickness**. Every other shape is a fill. An Arc always has round ends. A Line has a setting for its ends, round or square, so you can match it to your arcs. The lab’s ＋ Symbol pictures mix fills and round-ended strokes."}
    ]},
    {h:"Paths as code: SVG", body:[
      "One common file format for vector drawings is **[[svg-code|SVG]]** (Scalable Vector Graphics), a standard from the W3C, the group that writes web standards. An SVG file is plain text. Web browsers can show it, and you can open it in a text editor.",
      {ex:"<svg viewBox=\"0 0 24 24\">\n  <path d=\"M4 12.5 L9 17.5 L20 6.5\"\n        fill=\"none\" stroke=\"black\"\n        stroke-width=\"2\" stroke-linecap=\"round\"/>\n</svg>", label:"A check mark in SVG", mono:true},
      {list:[
        "`viewBox=\"0 0 24 24\"` sets up a drawing area 24 units wide and 24 tall.",
        "`d=\"M4 12.5 L9 17.5 L20 6.5\"` is the path: move to (4, 12.5), line to (9, 17.5), line to (20, 6.5). It has no Z, so it is open.",
        "`fill=\"none\"` and `stroke=\"black\"` with `stroke-width=\"2\"` make it a line two units thick, and `stroke-linecap=\"round\"` gives it round ends."
      ]},
      "This is almost exactly how the Design Lab draws its **Check mark** symbol. Curves use the letter **C**: `C x1 y1, x2 y2, x y` gives the end of the first handle, the end of the second handle, and the next node.",
      "Every diagram in this course is SVG code, written in this way. You don’t need to write code to design icons, but reading a little of it helps you understand what your app is doing."
    ]},
    {h:"An outline clock from strokes", body:[
      {h:"Your turn 2"},
      {lab:"design", tool:"poster", task:"d1u9-l3-s2", start:"icon-grid", textLabel:"Your brief", t:"Your turn 2: an outline clock from strokes",
       prompt:"Build an outline clock icon from strokes only: two Arcs for the ring and two Lines for the hands, all with the same thickness and round ends. Then compare it with the lab’s own Clock symbol.",
       text:"**An outline clock from strokes.**\n\nThe lab opens the **Icon grid (24 units)**: 24 × 24 units, each 20 px. A stroke 2 units thick is 40 px. Make sure **Grid** is on. Type the numbers below into each shape’s settings.\n\n1. **Top of the ring:** ＋ Shape, choose **Arc**. Width 400, Height 200, **Thickness** 40, X 40, Y 40.\n2. **Bottom of the ring:** select the arc and tap **⧉ Duplicate**. The copy may appear a little down and to the right, so type its numbers: **Angle °** 180, X 40, Y 240. The two halves now meet and make a full ring.\n3. **Hands:** two **Lines**, both **Thickness 40**, with **round ends** (choose round if your lab asks). One **↕ Up and down**, Length 140, at X 220, Y 120. One **↔ Across**, Length 100, at X 220, Y 220. Their ends meet at the center of the ring.\n4. Use one dark color for all four strokes.\n5. **Compare:** ＋ Symbol, choose **Clock**, Size 480, X 0, Y 0, in a light color such as light gray. Tap **↓ Send backward** until it is behind your clock. Where your strokes cover it exactly, your numbers match the lab’s. Save.\n6. Write two sentences: how are the two clocks alike, and how are they different?",
       rubric:["My clock uses only Arcs and Lines","All four strokes have the same Thickness","The two arcs meet and make a closed ring","The hands meet near the center","I compared my clock with the lab’s Clock symbol"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Page: Icon grid (24 units).\nTop arc: X 40, Y 40, 400 × 200, Thickness 40.\nBottom arc: the duplicate, Angle 180°, X 40, Y 240.\nHands: ↕ line Length 140 at X 220, Y 120; ↔ line Length 100 at X 220, Y 220. Thickness 40, round ends. All in #1E2A44.\nComparison: the rings match almost exactly. Both are 2 units thick (40 px), and both run through the middle of the 20-unit circle on the grid. Both have round line ends. Mine has one hand up and one to the right; the lab’s has one up and one pointing down to the right.", label:"Model answer to Your turn 2"},
      "If the two arcs don’t meet, check their X and Y numbers in the settings: the bottom arc needs the same X and a Y exactly 200 lower. If a hand looks thinner than the ring, check that its Thickness matches. If the hands meet in a square notch, set their ends to round. Matching stroke widths and line ends are rules for consistent icon sets in lesson 8."
    ]},
    {h:"Real vector tools", body:[
      "The Design Lab’s shapes are a good way to practice, but real vector work uses an app where you place every node yourself.",
      {list:[
        "**Inkscape** is a free, open-source vector app for Windows, Mac and Linux (it needs a computer). It saves SVG files. Its **Pen** tool (sometimes called the Bézier tool) draws paths: click for a corner node, or click and drag for a smooth node with handles. Its **Node** tool edits nodes and handles afterwards. **Fill and Stroke** sets colors, stroke width, caps and joins.",
        "**ibisPaint X** mainly paints with pixels. It is good for sketches and for pictograms at one fixed size. For a logo or an icon set that must scale, finish it in a vector app.",
        "Many paid apps work the same way: the ideas in this lesson (paths, nodes, handles, fill, stroke) carry over to all of them."
      ]},
      "Menus change between versions. If your version of Inkscape looks different, look for the pen and node tools in the toolbar, or search its help for “Bezier”."
    ]},
    {h:"Shape a curve", body:[
      {h:"Your turn 3"},
      "Choose **one** of these.",
      {list:[
        "**With a computer, in Inkscape (needs a computer):** draw a leaf. With the Pen tool, click and drag at the stem, click and drag at the tip, then click on the first node to close the path. With the Node tool, select both nodes and make them corners (the node toolbar’s “Make selected nodes corner” button), then drag the handles until both sides curve out and both ends are pointed. Give it a green fill and no stroke. Save it as SVG.",
        "**On paper:** draw two nodes 8 cm apart on a line. Draw three versions of a curve between them: (a) both handles short and pointing up, (b) both handles long and pointing up, (c) one handle pointing up and one pointing down. First predict each curve, then sketch it."
      ]},
      "How many nodes did your leaf need? Or: how did handle length change your curves? Models are at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Inkscape leaf: two nodes are enough. A corner node at the tip and a corner node at the stem, each with two handles pointing different ways, make the two curved sides. Beginners often add 6–10 nodes; the result is bumpy. Fewer nodes, longer handles.\nPaper curves: (a) a low, gentle arch; (b) a tall arch that rises steeply from each node; (c) an S-shaped curve that rises on one side and dips on the other.", label:"Models for Your turn 3"},
      "The S-curve in (c) is the shape of many letters, such as the spine of an S. Type designers spend years learning to control exactly these handles."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Painting a logo or icon with pixels at a small size","Draw it as vectors, so it scales"],["Using many nodes to make a curve","Use few nodes at the curve’s extremes, with longer handles"],["Leaving a gap in a shape that should be filled","Close the path"],["Mixing stroke widths, caps and joins in one set","Choose one width and one style"],["Thinking SVG means “any picture on the web”","SVG is one format, for vector drawings"]]}
    ]},
    {h:"Key words", body:[
      {terms:["vector-path","path-node","closed-path","bezier-curve","bezier-handle"]}
    ]},
    {h:"More key words", body:[
      {terms:["shape-fill","shape-stroke","stroke-cap-join","svg-code","outline-font"]}
    ]}
   ],
   try:[
    {id:"d1u9-l3-x1", after:0, type:"mcq", q:"Why are icons and logos usually drawn as vectors?", options:[
      {t:"They must stay sharp at any size", ok:true, why:"A vector drawing is redrawn from its shapes at any size."},
      {t:"Vector files always hold more colors than photos and paintings", why:"Vectors and pixel pictures can use the same colors."},
      {t:"Photos can’t be printed", why:"Photos print well; they are stored as pixels."},
      {t:"Vectors are easier to draw by hand", why:"The reason is scaling, not ease."}
    ]},
    {id:"d1u9-l3-x2", after:1, type:"sort", q:"Open path or closed path?", buckets:["Open","Closed"], items:[
      {t:"A smile drawn as one curve", b:0, why:"It has two loose ends."},
      {t:"A circle", b:1, why:"Its end joins its start."},
      {t:"The hook of an umbrella handle", b:0, why:"A hook has two ends."},
      {t:"A filled triangle", b:1, why:"A fill needs a closed shape."},
      {t:"A check mark", b:0, why:"It has three nodes and no closing segment."}
    ]},
    {id:"d1u9-l3-x3", after:2, type:"mcq", fig:'<svg viewBox="0 0 340 130"><path class="d-ink" d="M30 110 C40 70 130 70 140 110" stroke-width="4"/><path class="d-soft" d="M30 110 L40 70 M140 110 L130 70" stroke-width="2"/><circle class="d-gold" cx="40" cy="70" r="5" stroke-width="2"/><circle class="d-gold" cx="130" cy="70" r="5" stroke-width="2"/><path class="d-ink" d="M200 110 C210 10 300 10 310 110" stroke-width="4"/><path class="d-soft" d="M200 110 L210 10 M310 110 L300 10" stroke-width="2"/><circle class="d-gold" cx="210" cy="10" r="5" stroke-width="2"/><circle class="d-gold" cx="300" cy="10" r="5" stroke-width="2"/><text x="85" y="126" text-anchor="middle" font-weight="bold">A</text><text x="255" y="126" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"Two curves between the same kind of nodes. In A the handles are short and the arch is low. In B the handles are long and the arch is much taller.", q:"What makes curve B taller than curve A?", options:[
      {t:"Its handles are longer", ok:true, why:"Longer handles pull the curve further in their direction before it turns."},
      {t:"It has more nodes along the curve, which push it up", why:"Both curves have two nodes."},
      {t:"Its stroke is thicker", why:"The strokes are the same; the shape changes."},
      {t:"It is a closed path", why:"Both are open curves."}
    ]},
    {id:"d1u9-l3-x4", after:2, type:"mcq", q:"Who gave his name to Bézier curves?", options:[
      {t:"Pierre Bézier, a Renault engineer", ok:true, why:"Paul de Casteljau at Citroën found the same mathematics a little earlier."},
      {t:"A type designer who drew the first digital font for computers", why:"Fonts use Bézier curves, but they are named after the Renault engineer."},
      {t:"The team that wrote the SVG standard", why:"SVG uses Bézier curves; it didn’t invent them."},
      {t:"Otto Neurath, for the Isotype symbols", why:"Isotype is from the 1920s and 1930s, before computer curves."}
    ]},
    {id:"d1u9-l3-x5", after:4, type:"mcq", q:"What shape does this path draw: M 2 2 L 8 2 L 5 8 Z?", options:[
      {t:"A triangle pointing down", ok:true, why:"Two nodes along the top at (2, 2) and (8, 2), one below at (5, 8), then Z closes it. Down is larger numbers."},
      {t:"A triangle pointing up, with its point at the top", why:"On screens, larger second numbers are lower, so (5, 8) is the bottom point."},
      {t:"A square", why:"There are only three nodes."},
      {t:"An open V shape", why:"The Z closes the path."}
    ]},
    {id:"d1u9-l3-x6", after:5, type:"match", q:"Match each word to what it controls.", pairs:[["Fill","The color inside a closed shape","A fill needs a closed path."],["Stroke","The line along the path, with a width","Open paths usually have only a stroke."],["Cap","The shape of a stroke’s ends","A cap can be butt, round or square."],["Join","The shape of a stroke’s corners","A join can be miter, round or bevel."]]},
    {id:"d1u9-l3-x7", after:6, type:"mcq", q:"In SVG, what does the letter Z do at the end of a path?", options:[
      {t:"It closes the path", ok:true, why:"Z makes a closed path, which can be filled."},
      {t:"It zooms the drawing", why:"Z is a path command, not a zoom."},
      {t:"It draws a curve", why:"C draws curves."},
      {t:"It moves to a new point without drawing anything", why:"That is M, the move command."}
    ]},
    {id:"d1u9-l3-x8", after:5, type:"mcq", q:"In the Design Lab, which shapes are strokes with a Thickness setting?", options:[
      {t:"Line and Arc", ok:true, why:"They are the only strokes in the lab; all other shapes are fills."},
      {t:"Box and Circle", why:"These are fills; the lab gives them no outline."},
      {t:"Star and Drop", why:"These are fills too."},
      {t:"All shapes", why:"Only Line and Arc have a Thickness."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Vector or pixels?", how:["Find a logo you can see on screen (a website or an app you use). Zoom in as far as you can.","Does the edge stay sharp (probably vector) or turn blocky (pixels)? Try the same with a photo."]},
     {t:"Count the nodes", how:["Look at three simple objects or letters, such as a C, an S and a leaf.","Guess the smallest number of nodes each would need as a path, and where they would go."]},
     {t:"Reflect", how:["What was hardest: open versus closed paths, handles, or fill and stroke?","Would you like to try Inkscape on a computer?"]}
   ], proof:"Four paths drawn on grid paper, a saved outline clock in the lab, and a curve exercise from Inkscape or paper."},
   read:[{book:"wilke", where:"Chapter 27, “Understanding the most commonly used image file formats” (Section 27.1 “Bitmap and vector graphics”)", note:"A short, clear explanation of pixel pictures (bitmaps) and vector graphics, and when each is used."}],
   sources:[
     {t:"W3C: Scalable Vector Graphics (SVG) 2, Paths", url:"https://www.w3.org/TR/SVG2/paths.html"},
     {t:"Inkscape: free and open-source vector graphics editor", url:"https://inkscape.org/"}
   ]
  },
  /* ===================== LESSON 4 · Diagrams that explain ===================== */
  {id:"d1u9-l4", title:"Diagrams that explain", minutes:65,
   hook:{q:"Some furniture kits come with assembly instructions that have no words at all, only drawings. What mostly makes them work for buyers in many countries?", options:["Each picture shows one action, in numbered order, with the parts clearly shown","The drawings are very detailed and realistic","They use many bright colors"], answer:0,
     reveal:"**One action per picture, in numbered order.** Wordless instructions work because each step is small, the order is clear, and only the parts that matter are drawn. Realism and color help much less. This lesson is about diagrams like these: drawings whose job is to explain how something works, how it is built, or what to do."},
   goals:[
     "Choose a type of diagram for a job: a process, a structure, a cycle or a decision",
     "Give a diagram one message and cut everything else",
     "Put labels next to the parts and give arrows one meaning",
     "Draw a step-by-step diagram on paper and build one in the Design Lab"
   ],
   learn:[
    {h:"What a diagram is for", body:[
      {lead:"A photo shows what something looks like. A diagram shows how it works."},
      "An **[[explanatory-diagram|explanatory diagram]]** is a simplified drawing that explains a process, a structure or a relationship. It leaves out what doesn’t matter, so the reader can see what does. The most common types:",
      {table:[["Type: what it explains","Example"],["[[process-diagram|Process]]: steps in order","Replacing a bicycle tube"],["Flowchart: steps with decisions","If the fire alarm rings"],["Parts: what it is made of","A labeled pen"],["[[exploded-view|Exploded view]]: how parts fit","Furniture assembly"],["Cycle: steps that repeat","The water cycle"],["Tree: what belongs under what","A website’s menus"]]},
      "Flowcharts have their own standard shapes, which Digital Foundations teaches in its unit “How software and data work”. This lesson focuses on the drawings designers make for instructions, signs and explanations."
    ]},
    {h:"One diagram, one message", body:[
      "Before you draw, write one sentence: **what should the reader be able to do or understand after looking?** For example: “Visitors can put their bag in a locker and lock it.” Everything that doesn’t help that sentence can go.",
      "Then decide how realistic to be. A diagram for a mechanic may show every bolt. A diagram on a public locker shows a door, a key and an arrow. Lesson 2’s rule still applies: keep what makes each part recognizable, and stop.",
      {key:"A diagram answers one question. If you have three questions, make three diagrams."},
      "Keep one style for every part: the same line weight, the same level of detail, the same view. A realistic hand next to a simple box looks like two different diagrams glued together."
    ]},
    {h:"Labels next to the parts", body:[
      "Where you put the words matters. In research on learning from words and pictures, Richard Mayer and his colleagues found that people learn better when each label is printed **next to the part it describes**, rather than far from it on the page or screen, as in a separate list or legend. Mayer calls this **[[spatial-contiguity|spatial contiguity]]**: keep related words and pictures close.",
      {fig:'<svg viewBox="0 0 340 236"><text x="10" y="18" font-weight="bold">A: numbers and a legend</text><rect class="d-lup" x="30" y="40" width="70" height="20" rx="4" stroke-width="2"/><rect class="d-panel" x="100" y="44" width="40" height="12" stroke-width="2"/><path class="d-ink" d="M140 50 H156" stroke-width="3"/><text x="64" y="80" text-anchor="middle" class="s">1</text><text x="120" y="80" text-anchor="middle" class="s">2</text><text x="150" y="80" text-anchor="middle" class="s">3</text><text x="190" y="44" class="s">1 Cap</text><text x="190" y="62" class="s">2 Body</text><text x="190" y="80" class="s">3 Tip</text><text x="10" y="128" font-weight="bold">B: labels next to the parts</text><rect class="d-lup" x="30" y="160" width="70" height="20" rx="4" stroke-width="2"/><rect class="d-panel" x="100" y="164" width="40" height="12" stroke-width="2"/><path class="d-ink" d="M140 170 H156" stroke-width="3"/><path class="d-soft" d="M64 158 V146 M120 178 V198 M156 168 L180 150" stroke-width="1.5"/><text x="64" y="142" text-anchor="middle">Cap</text><text x="120" y="214" text-anchor="middle">Body</text><text x="184" y="150">Tip</text></svg>', alt:"Two drawings of the same simple pen. In A, the parts have numbers 1, 2 and 3 and a list on the right says 1 Cap, 2 Body, 3 Tip. In B, the words Cap, Body and Tip are next to the parts, joined by short thin lines.", cap:"In B, the eye doesn’t have to jump between the drawing and a list."},
      "Labels placed beside a part with a thin line pointing to it are **[[callout-label|callouts]]** (the thin line is a leader line). Keep leader lines short and straight, don’t let them cross, and line the labels up neatly.",
      {tip:"A legend is still useful when the same mark appears many times, such as a color on a map. For a drawing with a few named parts, label the parts directly."}
    ]},
    {h:"Arrows and reading order", body:[
      "Arrows are the verbs of a diagram. They can mean many things: move this way, comes next, causes, turns into, pull. Problems start when one diagram uses arrows for two meanings. Give each kind of arrow one job, and if you need two kinds, make them look different (for example, a thick arrow for movement and a thin one for “next”).",
      "Readers also need a clear order. Number the steps. Numbers work for everyone, including readers of Arabic or Hebrew, who read right to left and may follow unnumbered panels in the opposite direction from the designer’s plan.",
      {fig:'<svg viewBox="0 0 340 150"><rect class="d-panel" x="8" y="20" width="94" height="94" rx="8" stroke-width="2"/><rect class="d-panel" x="123" y="20" width="94" height="94" rx="8" stroke-width="2"/><rect class="d-panel" x="238" y="20" width="94" height="94" rx="8" stroke-width="2"/><circle class="d-gold" cx="24" cy="36" r="12" stroke-width="2"/><text x="24" y="41" text-anchor="middle" font-weight="bold">1</text><circle class="d-gold" cx="139" cy="36" r="12" stroke-width="2"/><text x="139" y="41" text-anchor="middle" font-weight="bold">2</text><circle class="d-gold" cx="254" cy="36" r="12" stroke-width="2"/><text x="254" y="41" text-anchor="middle" font-weight="bold">3</text><rect class="d-inkf" x="40" y="58" width="30" height="40" rx="3"/><path class="d-ink" d="M78 66 H94" stroke-width="4" stroke-linecap="round"/><rect class="d-inkf" x="160" y="50" width="24" height="52" rx="3"/><circle class="d-panel" cx="172" cy="76" r="6" stroke-width="3"/><path class="d-ink" d="M260 98 L300 58 M286 58 H300 V72" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path class="d-ink" d="M104 67 H118 M219 67 H233" stroke-width="2"/><text x="55" y="134" text-anchor="middle" class="s">Put the bag in</text><text x="170" y="134" text-anchor="middle" class="s">Turn the key</text><text x="285" y="134" text-anchor="middle" class="s">Take the key</text></svg>', alt:"Three numbered panels for a locker. Panel 1 shows a bag going into a box: put the bag in. Panel 2 shows a locker door with a round lock: turn the key. Panel 3 shows an arrow pointing up and away: take the key.", cap:"Numbered panels, one action each, with a short label under each picture."}
    ]},
    {h:"Find the problems", body:[
      {h:"Your turn 1"},
      "This diagram is supposed to show how to use a washing machine in a shared laundry room. Find **four** problems, and write how you would fix each one.",
      {fig:'<svg viewBox="0 0 340 230"><rect class="d-panel" x="8" y="8" width="324" height="214" rx="6" stroke-width="1.5"/><rect class="d-lup" x="30" y="40" width="70" height="80" rx="6" stroke-width="2"/><circle class="d-panel" cx="65" cy="88" r="22" stroke-width="3"/><path class="d-inkf" d="M140 60 L160 40 L180 60 L172 60 L172 80 L148 80 L148 60 Z"/><path class="d-rose" d="M230 40 C260 20 300 50 280 80 C260 110 220 90 230 40 Z" stroke-width="2"/><circle class="d-gold" cx="300" cy="40" r="10" stroke-width="2"/><circle class="d-gold" cx="40" cy="160" r="10" stroke-width="2"/><path class="d-ink" d="M102 80 H128" stroke-width="2"/><path class="d-inkf" d="M137 80 L127 75 L127 85 Z"/><path class="d-ink" d="M186 70 H212" stroke-width="2" stroke-dasharray="5 4"/><path class="d-inkf" d="M224 70 L212 64 L212 76 Z"/><path class="d-ink" d="M70 124 L101 144" stroke-width="5"/><path class="d-inkf" d="M116 154 L95 151 L105 136 Z"/><text x="140" y="140" class="s">A Coins</text><text x="140" y="158" class="s">B Powder</text><text x="140" y="176" class="s">C Start</text><text x="140" y="194" class="s">D Door</text><text x="30" y="140" font-weight="bold">B</text><text x="160" y="100" font-weight="bold">A</text><text x="250" y="68" font-weight="bold">C</text><text x="56" y="34" font-weight="bold">D</text></svg>', alt:"A cluttered diagram. A washing machine on the left, a house-like shape in the middle, a pink blob and two gold circles on the right. Letters A, B, C and D are scattered near the shapes, with a key list A Coins, B Powder, C Start, D Door in the middle. Three arrows with arrowheads: one thin, one dashed, one thick, pointing in different directions. No step numbers.", cap:"How to use the washing machine. What goes wrong?"},
      "Answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {list:[
        "**No order.** Letters A–D name parts, but nothing says which step comes first. Fix: number the steps 1, 2, 3, 4 in reading order.",
        "**A legend instead of labels.** The reader has to jump between the letters and the list. Fix: put short labels next to each part.",
        "**Arrows with mixed meanings.** There is one plain, one dashed and one thick arrow, and none of them is explained. Fix: one kind of arrow for “next”, in a clear line.",
        "**Shapes that mean nothing.** The pink blob and the gold circles could be anything, and the house shape is not a coin slot. Fix: draw each part simply but recognizably, or cut it.",
        "**Mixed styles** (a fifth problem if you found it): tinted, solid and outline shapes together. Fix: one style."
      ]},
      "A rebuilt version would have four numbered panels in a row: 1 load the clothes and close the door, 2 add powder to the drawer, 3 put coins in the slot, 4 press Start. Each panel shows only the part it needs."
    ]},
    {h:"Exploded views and cutaways", body:[
      "Two kinds of drawing show how something is built.",
      {list:[
        "An **[[exploded-view|exploded view]]** pulls the parts apart along the lines where they fit together, in the right order. It is the standard drawing in assembly instructions and repair guides.",
        "A **[[cutaway-drawing|cutaway]]** removes part of the outside so you can see inside, such as a drawing of a house with the front wall missing, or a pipe cut open to show a valve."
      ]},
      {fig:'<svg viewBox="0 0 340 120"><rect class="d-lup" x="10" y="44" width="56" height="24" rx="6" stroke-width="2"/><rect class="d-panel" x="96" y="48" width="96" height="16" rx="3" stroke-width="2"/><path class="d-ink" d="M214 56 H238 M244 50 L252 62 L260 50 L268 62 L276 50" stroke-width="2"/><path class="d-inkf" d="M296 50 H324 L330 56 L324 62 H296 Z"/><path class="d-soft" d="M70 56 H90 M196 56 H208 M282 56 H292" stroke-width="1.5" stroke-dasharray="3 3"/><text x="38" y="94" text-anchor="middle" class="s">cap</text><text x="144" y="94" text-anchor="middle" class="s">body</text><text x="250" y="94" text-anchor="middle" class="s">spring</text><text x="312" y="94" text-anchor="middle" class="s">tip</text></svg>', alt:"An exploded view of a pen. From left to right: the cap, the body, a thin ink tube with a zigzag spring, and the pointed tip, spaced apart along one dashed line, each labeled.", cap:"An exploded view: the parts in order, pulled apart along one line."},
      "Exploded views follow three rules. Parts stay in line with where they fit. The order matches the order of assembly. A dashed line shows how each part moves back into place."
    ]},
    {h:"Draw a process", body:[
      {h:"Your turn 2"},
      "On paper, draw a **process diagram** of three to five steps for one of these: making a cup of tea, planting a seed in a pot, or charging an electric scooter or bike.",
      {ol:[
        "Write your one-sentence message first: “After looking, the reader can …”.",
        "Draw a box for each step, in a row or a column. Number them.",
        "In each box, draw **one action** with simple shapes. Use one kind of arrow for movement.",
        "Under each box, write a label of two to five words. Then show it to someone without explaining. Could they follow it? Photograph it."
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Message: after looking, the reader can plant a seed in a pot.\nStep 1, “Fill the pot with soil”: a pot shape with soil as a dark band. An arrow pours soil from a bag.\nStep 2, “Make a hole 1 cm deep”: a finger presses into the soil. A small bracket says 1 cm.\nStep 3, “Drop in the seed”: a small oval falls, with one arrow.\nStep 4, “Cover and water”: a watering can tilts over the pot, with three drops.\nOne arrow style (thick, short), the same pot in every panel, the same line weight.", label:"Model answer to Your turn 2"},
      "Notice that the pot is drawn the same way in all four panels. That repetition helps the reader see that it is the same pot changing over time."
    ]},
    {h:"A three-step diagram in the lab", body:[
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u9-l4-s3", start:"poster-blank", textLabel:"Your brief", t:"Your turn 3: a three-step diagram",
       prompt:"Build a three-step diagram for renting a shared bike, with a symbol, a number and a short label for each step, and arrows between the steps.",
       text:"**A three-step diagram: rent a shared bike.**\n\nA city wants a small square sign on each bike dock.\n\n1. Under **Page and grid**, set **Format** to **Square post** and **Columns** to **3**. Make sure **Grid** is on.\n2. **Step 1, Scan the code:** the **Phone** symbol in column 1.\n3. **Step 2, Wait for the green light:** the **Check mark** symbol in column 2, in green.\n4. **Step 3, Pull the bike out:** the **Bicycle** symbol in column 3.\n5. Make the three symbols the same size, and line them up across.\n6. Put a large number (1, 2, 3) above each symbol and a short label under it.\n7. Put an **Arrow right** symbol (or a Line with an arrowhead) between the steps, smaller than the step symbols.\n8. Add a title at the top: “Rent a bike in 3 steps”. Save.\n\nTwo things you may notice. The lab has no symbol for scanning a code, so the Phone stands in for it and the label does the work. And the Phone is solid while the Check mark and Bicycle are drawn with lines. That mix is fine for now; lesson 8 shows how to make a set match.",
       rubric:["Each step has a number, a symbol and a short label","The three steps are the same size and line up across","The arrows are smaller than the step symbols and all point the same way","The title says what the diagram is for","The green check mark has a clear contrast with the background (the lab shows ✓ for symbols at 3 : 1 or more)"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Page: Square post, 3 columns, Grid on.\nTitle: “Rent a bike in 3 steps”, Inter 700, 64 px, top left.\nNumbers: “1”, “2”, “3” in Inter 800, 90 px, centered above each column.\nSymbols: Phone, Check mark (green #1B7F3B), Bicycle, each Size 200, centered in their columns at the same height.\nArrows: Arrow right, Size 80, in gray #555555, in the gutters between columns.\nLabels: “Scan the code”, “Wait for the green light”, “Pull the bike out”, Inter 400, 40 px, centered under each symbol.\nContrast check for the green check mark on white: ✓, 5.07 : 1.", label:"Model answer to Your turn 3"},
      "The steps are equal in size because they are equal in importance. The arrows are smaller and gray because they connect the steps; they are not steps themselves. That is [[visual-hierarchy|hierarchy]] from Unit 3, applied to a diagram."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Trying to explain everything in one diagram","One diagram, one message"],["Labels in a separate legend","Labels next to the parts (spatial contiguity)"],["Arrows that mean different things","One kind of arrow for one meaning"],["No step numbers","Number the steps, for every reading direction"],["Mixed drawing styles","One line weight and one level of detail"]]}
    ]},
    {h:"Key words", body:[
      {terms:["explanatory-diagram","process-diagram","exploded-view","cutaway-drawing","callout-label","spatial-contiguity"]}
    ]}
   ],
   try:[
    {id:"d1u9-l4-x1", after:0, type:"match", q:"Match each job to the type of diagram that fits it best.", pairs:[["How to assemble a shelf","Exploded view","It shows how the parts fit, in order."],["What to do if a payment fails, with yes/no choices","Flowchart","Decisions need a flowchart."],["How rain, rivers and clouds repeat","Cycle diagram","The steps come back to the start."],["How the pages of a website are organized","Tree diagram","It shows what belongs under what."]]},
    {id:"d1u9-l4-x2", after:1, type:"mcq", q:"A diagram for a hotel room tries to explain the air conditioner, the Wi-Fi and the safe all at once. What is the best advice?", options:[
      {t:"Make three diagrams", ok:true, why:"Each diagram should carry one message."},
      {t:"Make the drawings smaller so everything fits", why:"Smaller drawings make three messages harder to read, not easier."},
      {t:"Use a different color for each topic", why:"Color can help, but the diagram still answers three questions at once."},
      {t:"Add a long paragraph under the diagram", why:"Text can help, but it doesn’t fix the crowded diagram."}
    ]},
    {id:"d1u9-l4-x3", after:2, type:"mcq", fig:'<svg viewBox="0 0 340 120"><rect class="d-panel" x="10" y="10" width="150" height="100" rx="6" stroke-width="2"/><rect class="d-panel" x="180" y="10" width="150" height="100" rx="6" stroke-width="2"/><circle class="d-lup" cx="60" cy="60" r="24" stroke-width="2"/><text x="56" y="65" class="s">1</text><text x="104" y="50" class="s">1 Lens</text><text x="104" y="70" class="s">2 Button</text><rect class="d-inkf" x="50" y="22" width="20" height="8"/><text x="72" y="30" class="s">2</text><circle class="d-lup" cx="230" cy="60" r="24" stroke-width="2"/><rect class="d-inkf" x="220" y="22" width="20" height="8"/><path class="d-soft" d="M254 60 H270 M240 26 H270" stroke-width="1.5"/><text x="274" y="64" class="s">Lens</text><text x="274" y="30" class="s">Button</text><text x="20" y="104" font-weight="bold">A</text><text x="190" y="104" font-weight="bold">B</text></svg>', alt:"Two drawings of a simple camera part. A uses numbers on the parts and a list of names beside them. B puts the names Lens and Button next to the parts with short lines.", q:"Which version follows the spatial contiguity principle?", options:[
      {t:"A", why:"Numbers and a list make the reader match them up."},
      {t:"B", ok:true, why:"The words are next to the parts, so the eye doesn’t jump back and forth."}
    ]},
    {id:"d1u9-l4-x4", after:3, type:"mcq", q:"Why should the steps in a wordless instruction sheet be numbered?", options:[
      {t:"The order is then clear in every reading direction", ok:true, why:"Numbers show the order whatever the reader’s habit."},
      {t:"Numbers make the drawings look more professional and more like a real manual", why:"The reason is clarity of order, not looks."},
      {t:"Numbers are required by law on all instructions", why:"No such general law exists."},
      {t:"Numbers replace the need for pictures", why:"Numbers show order; pictures show the actions."}
    ]},
    {id:"d1u9-l4-x5", after:3, type:"mcq", q:"A diagram uses a thick arrow for “water flows this way” and the same thick arrow for “then do this”. What is the problem?", options:[
      {t:"One arrow style has two meanings", ok:true, why:"Give each meaning its own arrow style, or remove one."},
      {t:"Thick arrows are always wrong in diagrams; thin arrows are easier to see", why:"Thick arrows are fine; the problem is the double meaning."},
      {t:"Arrows should never show movement", why:"Showing movement is a common, good use of arrows."},
      {t:"There is no problem", why:"Readers can’t tell which meaning is meant."}
    ]},
    {id:"d1u9-l4-x6", after:6, type:"mcq", q:"What does an exploded view show?", options:[
      {t:"The parts pulled apart, in order", ok:true, why:"It is the standard drawing for assembly and repair."},
      {t:"An object with part of its outside removed", why:"That is a cutaway."},
      {t:"An object breaking in an accident", why:"Exploded refers to the parts spread out, not to damage."},
      {t:"A very large version of a small part", why:"That is an enlarged detail."}
    ]},
    {id:"d1u9-l4-x7", after:10, type:"mcq", q:"In a three-step diagram, why should the arrows between the steps be smaller than the step symbols?", options:[
      {t:"They connect steps; they aren’t steps", ok:true, why:"This is hierarchy: the main content gets the most weight."},
      {t:"Small arrows print faster", why:"Printing speed doesn’t depend on arrow size."},
      {t:"The lab can’t make big arrows", why:"It can; the reason is hierarchy."},
      {t:"Arrows should always be exactly the same size as the text near them", why:"There is no such rule."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Diagram hunt", how:["Find one diagram at home or at work: instructions, a safety card, a label or a manual.","Name its type, write its one message, and note one thing that works and one you would change."]},
     {t:"Explain one thing", how:["Choose a small task someone you know often asks about (resetting the Wi-Fi router, using the coffee machine at work).","Draw a three-step diagram for it and give it to them. Did they need to ask you anything?"]},
     {t:"Reflect", how:["What was harder: choosing what to leave out, or drawing the steps?","Where would a diagram save time in your life?"]}
   ], proof:"Your list of problems in the laundry diagram, a process diagram on paper, and a saved three-step diagram in the lab."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.3 “Compositional Principles — Strategies for Arranging Things Better”", note:"Optional. Its parts on hierarchy and grouping apply to the order and labels of a diagram."}],
   sources:[
     {t:"Mayer, R. E. (2009). Multimedia Learning (2nd ed.). Cambridge University Press (spatial contiguity principle)", url:"https://doi.org/10.1017/CBO9780511811678"},
     {t:"Graphic Design and Print Production Fundamentals, 3.3 Compositional Principles (BCcampus, CC BY 4.0)", url:"https://opentextbc.ca/graphicdesign/chapter/3-3-compositional-principles-strategies-for-arranging-things-better/"}
   ]
  },
  /* ===================== LESSON 5 · Maps and wayfinding ===================== */
  {id:"d1u9-l5", title:"Maps and wayfinding", minutes:75,
   hook:{q:"In a large hospital, a visitor follows signs to “Radiology”. At a place where two corridors cross, there is no sign. What has gone wrong?", options:["The chain of signs is broken: every place where people must choose a way needs a sign","There are too many signs elsewhere in the building","The signs use the wrong typeface"], answer:0,
     reveal:"**The chain is broken.** People find their way one decision at a time. Each place where they must choose, such as a junction, a stair or a door, needs a sign that answers “which way now?”. One missing sign can undo twenty good ones. This lesson is about **wayfinding**: signs and maps that help people get where they are going."},
   goals:[
     "Explain how people find their way, and find the decision points on a route",
     "Tell identification, directional, orientation and rule signs apart",
     "Design a directional sign that groups places by direction",
     "Explain schematic maps and how to place a you-are-here map"
   ],
   learn:[
    {h:"How people find their way", body:[
      {lead:"Nobody reads a building like a book. People move, stop, look, choose and move again."},
      "Unit 1 defined [[wayfinding|wayfinding]]: the signs, maps and other design that help people find their way through a place. The city planner Kevin Lynch used the word in his book *The Image of the City* (1960), which studied how people form a picture of a city in their minds from paths, edges, districts, nodes (meeting points) and landmarks.",
      "Two ideas from wayfinding are especially useful for designers:",
      {list:[
        "**[[decision-point|Decision points]]**: the places where a person must choose a direction, such as an entrance, a junction, a staircase or an elevator. Every decision point on a route needs information.",
        "**[[wayfinding-landmark|Landmarks]]**: things that are easy to see and remember, such as a fountain, a red door or a big tree. People give directions with them (“turn left at the fountain”), so good signs and maps show them too."
      ]},
      "Good wayfinding is a chain. It starts before people arrive (a website, a map in a message), continues at the entrance, and has a link at every decision point until the destination says “you are here”."
    ]},
    {h:"Four kinds of signs", body:[
      {table:[["Kind","Answers","Example"],["Identification","Is this the place?","“Library” over a door"],["[[directional-sign|Directional]]","Which way?","“← Elevators · Café →”"],["Orientation","Where am I, and what is around me?","A map with “You are here”"],["Rules and safety","What must or mustn’t I do?","No smoking; the exit sign"]]},
      "A sign system uses all four, and uses them consistently: the same names, the same symbols and the same colors on every sign. If one sign says “Exit” and the next says “Way out”, people wonder whether they are two different places.",
      {key:"Use exactly the same name for a place on every sign, map and web page."}
    ]},
    {h:"Directional signs that work", body:[
      "A directional sign is read in a few seconds, often while walking. Common rules in sign design:",
      {list:[
        "**Group places by direction.** All the places to the left together, all to the right together.",
        "**Put each arrow on the side it points.** Left arrows at the left edge of the sign, right arrows at the right edge.",
        "**An arrow pointing up means straight ahead** in most sign systems. A downward arrow can mean “here” or “straight on”, so many systems avoid it.",
        "**Keep it short.** A few places per sign, with the nearest or most important first.",
        "**Pictograms plus words.** Lesson 1 showed why."
      ]},
      {fig:'<svg viewBox="0 0 340 236"><text x="10" y="18" font-weight="bold">A</text><rect class="d-inkf" x="10" y="26" width="320" height="86" rx="6"/><text x="26" y="52" class="d-panel" stroke-width="0" font-weight="bold">Café →</text><text x="26" y="74" class="d-panel" stroke-width="0" font-weight="bold">← Elevators</text><text x="26" y="96" class="d-panel" stroke-width="0" font-weight="bold">Library →</text><text x="190" y="74" class="d-panel" stroke-width="0" font-weight="bold">← Exit</text><text x="10" y="138" font-weight="bold">B</text><rect class="d-inkf" x="10" y="146" width="320" height="86" rx="6"/><text x="26" y="174" class="d-panel" stroke-width="0" font-weight="bold">← Elevators</text><text x="26" y="200" class="d-panel" stroke-width="0" font-weight="bold">← Exit</text><text x="314" y="174" text-anchor="end" class="d-panel" stroke-width="0" font-weight="bold">Café →</text><text x="314" y="200" text-anchor="end" class="d-panel" stroke-width="0" font-weight="bold">Library →</text></svg>', alt:"Two dark signs with light text. A mixes the places: Café right, Elevators left, Library right and Exit left, scattered with arrows on both sides of the words. B puts Elevators and Exit with left arrows on the left side, and Café and Library with right arrows on the right side.", cap:"Sign B groups places by direction, with each arrow on the side it points."},
      "Signs also need enough size for the reading distance (Unit 6) and enough contrast (Unit 4). Place them where people look: at the decision point, before they must turn, not after."
    ]},
    {h:"Find the decision points", body:[
      {h:"Your turn 1"},
      "Choose a short route in a public place you know well: from a station exit to a library, from a building entrance to a meeting room, or through a park. Don’t use your home address.",
      {ol:[
        "Draw the route as a simple line from start to destination.",
        "Mark every **decision point** with a dot: every place a visitor must choose a way.",
        "Mark one or two **landmarks** that a visitor would notice.",
        "For each dot, write the sign you would put there: its kind (from the table) and its words.",
        "Circle any dot where there is no sign today. Photograph the page."
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Route: from the north exit of a train station to the public library, about 400 m.\nDecision point 1: the station exit, three streets. Sign: directional, “Library 400 m ↑ (straight ahead)”, with a book pictogram.\nDecision point 2: a crossroads with a fountain (landmark). Sign: directional, “← Library”.\nDecision point 3: the library square, two buildings. Sign: identification, “Library” over the door.\nToday: no sign at point 1. A visitor would have to guess which of three streets to take.", label:"Model answer to Your turn 1"},
      "Most people find two to five decision points on a short route, and at least one with no sign. The first decision point, right at the start, is often the one that is missing."
    ]},
    {h:"Maps: choose what to leave out", body:[
      "A map is a diagram of space, and like every diagram it leaves things out. A **[[schematic-map|schematic map]]** leaves out true distances and shapes to make the connections clear.",
      {list:[
        "**London, 1933.** Harry Beck’s map of the London Underground, first printed in 1933, drew lines only straight, at 45° or 90° angles, with stations spaced evenly. It is not accurate as a map of streets, but it makes changing trains easy to plan. Many transit maps since have followed the idea.",
        "**Mexico City, 1969.** For the new Metro, the designer Lance Wyman gave every station its own simple icon, such as a grasshopper or a duck, linked to the station’s name or place. Riders could find their station by picture as well as by name.",
        "**Japan, 2016.** Japan’s national mapping agency (GSI) published 15 map symbols for maps in foreign languages, for places visitors look for, such as hotels and restaurants, to help visitors before the 2020 Tokyo Games."
      ]},
      "Every map needs a **legend** (a key that explains its symbols) unless the symbols are labeled directly. Keep the number of symbols small and use the same ones as the signs."
    ]},
    {h:"You-are-here maps", body:[
      "A **[[you-are-here-map|you-are-here map]]** stands in a place and shows the area around it. Its most important rule comes from the psychologist Marvin Levine, who studied these maps in the early 1980s: **align the map with the view**. What is in front of the viewer should be at the top of the map. A map that is turned another way makes many people walk in the wrong direction, because they assume “up on the map” means “ahead of me”.",
      {fig:'<svg viewBox="0 0 340 196"><rect class="d-panel" x="10" y="10" width="150" height="130" rx="6" stroke-width="2"/><rect class="d-panel" x="180" y="10" width="150" height="130" rx="6" stroke-width="2"/><rect class="d-gold" x="60" y="22" width="50" height="28" rx="3" stroke-width="2"/><text x="85" y="41" text-anchor="middle" class="s">Lake</text><path class="d-soft" d="M85 50 V118" stroke-width="10"/><circle class="d-rose" cx="85" cy="118" r="9" stroke-width="2"/><path class="d-inkf" d="M85 98 L78 110 H92 Z"/><rect class="d-gold" x="230" y="100" width="50" height="28" rx="3" stroke-width="2"/><text x="255" y="119" text-anchor="middle" class="s">Lake</text><path class="d-soft" d="M255 32 V100" stroke-width="10"/><circle class="d-rose" cx="255" cy="32" r="9" stroke-width="2"/><path class="d-inkf" d="M255 52 L248 40 H262 Z"/><path class="d-ink" d="M85 186 V160 M77 168 L85 160 L93 168 M255 186 V160 M247 168 L255 160 L263 168" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><text x="30" y="176" class="s">you face</text><text x="200" y="176" class="s">you face</text><text x="85" y="156" text-anchor="middle" font-weight="bold">A</text><text x="255" y="156" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"Two you-are-here maps for a viewer who faces the lake. In A, the lake is at the top of the map and the you-are-here dot is at the bottom, so ahead on the map is ahead in real life. In B, the same map is upside down: the lake is at the bottom, below the you-are-here dot.", cap:"The viewer faces the lake. Map A is aligned with the view; map B makes “ahead” look like “behind”."},
      {list:[
        "Mark **you are here** clearly, with a dot and the words, often with an arrow for the way the viewer faces.",
        "Show one or two **landmarks** the viewer can see from where they stand, so they can check the map against the world.",
        "Keep north marked, but let the view decide which way is up."
      ]}
    ]},
    {h:"A directional sign in the lab", body:[
      {h:"Your turn 2"},
      {lab:"design", tool:"poster", task:"d1u9-l5-s2", start:"poster-blank", textLabel:"Your brief", t:"Your turn 2: a directional sign",
       prompt:"Design a directional sign for a festival field that groups four places by direction, with a symbol, a name and an arrow for each.",
       text:"**A directional sign for a festival field.**\n\nThe sign stands where the path from the gate splits. From there:\n\n- the **Stage** is straight ahead (symbol: **Music note**)\n- the **Food court** is to the right (symbol: **Cup**)\n- **Information** is to the right (symbol: **Information**)\n- the **Bus stop** is to the left (symbol: **Bus**)\n\n1. Under **Page and grid**, set **Format** to **Square post**. Set a dark **Background** (for example #1E2A44). Make sure **Grid** is on.\n2. For each place, make one row: an arrow symbol (**Arrow up**, **Arrow right** or **Arrow left**), the place symbol and the name, all in a light color.\n3. Put straight ahead at the top. Group the two right-hand places together, and put their arrows at the **right** edge. Put the left-hand place with its arrow at the **left** edge.\n4. Make all the symbols one size, all the names one size, and the arrows a little bigger than the symbols.\n5. Check each symbol: its settings show **Contrast with what’s behind it**, which should be 3 : 1 or more. Save.",
       rubric:["Places are grouped by direction","Each arrow is on the side it points; straight ahead is at the top","Every place has an arrow, a symbol and a name","Symbols, names and arrows each use one size","Every symbol shows ✓ for contrast (3 : 1 or more)"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {fig:'<svg viewBox="0 0 340 200"><rect class="d-inkf" x="50" y="6" width="240" height="188" rx="6"/><text x="66" y="48" class="d-panel" stroke-width="0" font-weight="bold">↑</text><circle class="d-panel" cx="104" cy="42" r="9" stroke-width="0"/><text x="122" y="48" class="d-panel" stroke-width="0" font-weight="bold">Stage</text><rect class="d-panel" x="66" y="70" width="208" height="1.5" stroke-width="0"/><rect class="d-panel" x="66" y="142" width="208" height="1.5" stroke-width="0"/><circle class="d-panel" cx="76" cy="92" r="9" stroke-width="0"/><text x="94" y="98" class="d-panel" stroke-width="0" font-weight="bold">Food court</text><circle class="d-panel" cx="76" cy="120" r="9" stroke-width="0"/><text x="94" y="126" class="d-panel" stroke-width="0" font-weight="bold">Information</text><text x="272" y="113" text-anchor="end" class="d-panel" stroke-width="0" font-weight="bold">→</text><text x="66" y="174" class="d-panel" stroke-width="0" font-weight="bold">←</text><circle class="d-panel" cx="104" cy="168" r="9" stroke-width="0"/><text x="122" y="174" class="d-panel" stroke-width="0" font-weight="bold">Bus stop</text></svg>', alt:"A dark sign in three groups divided by thin lines. At the top, an up arrow at the left, a round symbol and Stage. In the middle, Food court and Information, each with a round symbol, and one right arrow at the right edge. At the bottom, a left arrow at the left edge, a round symbol and Bus stop.", cap:"A model layout: straight ahead at the top, right-hand places grouped with their arrow at the right, left-hand place with its arrow at the left."},
      {ex:"Background: #1E2A44. Everything else: #F5F1E8 (contrast 12.67 : 1).\nRow 1: Arrow up (Size 150) at the left, Music note (Size 110), “Stage”, Inter 700, 70 px.\nRows 2–3: Cup and Information (Size 110) with “Food court” and “Information”; one Arrow right (Size 150) at the right edge, centered between the two rows.\nRow 4: Arrow left (Size 150) at the left edge, then Bus (Size 110) and “Bus stop”.\nA thin light Line between the groups.", label:"Model answer to Your turn 2"},
      "Using one arrow for a group is common: it tells the reader that both places are the same way. If you used two right arrows, that is fine too, as long as they line up at the right edge."
    ]},
    {h:"Maps and signs for everyone", body:[
      "Wayfinding is part of accessibility. A route with stairs is no route at all for a person using a wheelchair or pushing a stroller. Good systems:",
      {list:[
        "show **step-free routes** (elevators and ramps) on maps and signs, with the same symbol everywhere;",
        "offer **tactile maps**, with raised lines and braille, and audio directions for blind and low-vision visitors;",
        "use plain place names, pictograms with words, and strong contrast;",
        "avoid relying on color alone, such as “follow the green line”, without also naming or numbering the line (lesson 9 says more)."
      ]}
    ]},
    {h:"Sketch a you-are-here map", body:[
      {h:"Your turn 3"},
      "On paper, sketch a you-are-here map for a small public place you know: a park entrance, a library lobby, a market or a school yard.",
      {ol:[
        "Decide exactly where the map will stand and which way the viewer will face. Draw the map so that this direction is **up**.",
        "Mark **You are here** with a dot and the words.",
        "Draw the main paths and three destinations, with simple symbols and names next to them.",
        "Draw one or two **landmarks** the viewer can see from the map.",
        "Add a small legend only if a symbol is not labeled. Photograph your map."
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Place: the entrance of a city park. The map stands just inside the gate; the viewer faces the pond.\nUp: the pond, at the top of the map.\nYou are here: a red dot at the bottom center, with the words and a small arrow pointing up.\nPaths: two main paths as wide light bands, one to the left around the pond, one to the right.\nDestinations: playground (left, labeled), café (right, cup symbol and “Café”), restrooms (right, labeled).\nLandmarks: the pond and the tall clock tower behind it, both visible from the gate.\nLegend: none needed; everything is labeled.", label:"Model answer to Your turn 3"},
      "Check your map: if you stood at the spot and walked “up” on the map, would you walk toward what is at the top? If not, turn the map."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["A missing sign at one decision point","A sign at every decision point, starting at the entrance"],["Places mixed on a sign","Group by direction, arrows on the side they point"],["Different names for one place","The same name on every sign and map"],["A you-are-here map turned the wrong way","What is ahead of the viewer is up on the map"],["“Follow the green line” only","Name or number the line too"]]}
    ]},
    {h:"Key words", body:[
      {terms:["wayfinding","decision-point","wayfinding-landmark","directional-sign","schematic-map","you-are-here-map"]}
    ]}
   ],
   try:[
    {id:"d1u9-l5-x1", after:1, type:"sort", q:"Sort each sign by its main job.", buckets:["Identification","Directional","Orientation"], items:[
      {t:"“Pharmacy” over a store door", b:0, why:"It tells you that you have arrived."},
      {t:"“← Platform 2”", b:1, why:"It tells you which way to go."},
      {t:"A map of the station with a red dot", b:2, why:"It shows where you are and what is around you."},
      {t:"“Room 104” next to a door", b:0, why:"It names the place you are at."},
      {t:"“Parking ↑”", b:1, why:"An arrow and a destination make it directional."}
    ]},
    {id:"d1u9-l5-x2", after:2, type:"mcq", fig:'<svg viewBox="0 0 340 130"><text x="10" y="18" font-weight="bold">B</text><rect class="d-inkf" x="10" y="24" width="150" height="96" rx="6"/><text x="22" y="56" class="d-panel" stroke-width="0" font-weight="bold">Elevators →</text><text x="22" y="80" class="d-panel" stroke-width="0" font-weight="bold">← Café</text><text x="22" y="104" class="d-panel" stroke-width="0" font-weight="bold">Exit →</text><text x="180" y="18" font-weight="bold">A</text><rect class="d-inkf" x="180" y="24" width="150" height="96" rx="6"/><text x="192" y="56" class="d-panel" stroke-width="0" font-weight="bold">← Café</text><text x="318" y="80" text-anchor="end" class="d-panel" stroke-width="0" font-weight="bold">Elevators →</text><text x="318" y="104" text-anchor="end" class="d-panel" stroke-width="0" font-weight="bold">Exit →</text></svg>', alt:"Two dark signs. B lists Elevators right, Café left, Exit right in one column. A puts Café with a left arrow at the left, and Elevators and Exit with right arrows at the right, grouped.", q:"Which sign follows the rules for directional signs?", options:[
      {t:"A", ok:true, why:"Places are grouped by direction, and each arrow is on the side it points."},
      {t:"B", why:"Directions are mixed, so the reader has to check every line."}
    ]},
    {id:"d1u9-l5-x3", after:2, type:"mcq", q:"In most sign systems, what does an arrow pointing straight up mean?", options:[
      {t:"Go straight ahead", ok:true, why:"Up means forward, the way the reader is facing."},
      {t:"Go upstairs only", why:"Stairs and elevators usually have their own symbols; an up arrow alone means ahead."},
      {t:"The place is behind you", why:"Up means ahead, the way you are facing."},
      {t:"You have arrived", why:"An identification sign says that."}
    ]},
    {id:"d1u9-l5-x4", after:0, type:"mcq", q:"What is a decision point in wayfinding?", options:[
      {t:"A place where a person must choose a direction", ok:true, why:"Examples are junctions, entrances, stairs and elevators. Each one needs information."},
      {t:"The place where the designer decides the colors", why:"It is a place on the route, not a design step."},
      {t:"The final destination", why:"The destination needs an identification sign; decision points are on the way."},
      {t:"Any place with a landmark", why:"Landmarks help, but a decision point is about choosing a way."}
    ]},
    {id:"d1u9-l5-x5", after:5, type:"mcq", q:"What made Harry Beck’s 1933 London Underground map easier to use than a street-accurate map?", options:[
      {t:"Straight lines and even spacing", ok:true, why:"It is a schematic map: it gives up true distances for clarity."},
      {t:"It showed every street above the stations, so riders could see where they were", why:"It left the streets out."},
      {t:"It used photographs of each station", why:"It used lines, dots and names."},
      {t:"It showed exact distances between stations", why:"It gave up exact distances on purpose."}
    ]},
    {id:"d1u9-l5-x6", after:6, type:"mcq", fig:'<svg viewBox="0 0 340 130"><rect class="d-panel" x="100" y="10" width="140" height="110" rx="6" stroke-width="2"/><rect class="d-gold" x="145" y="86" width="50" height="24" rx="3" stroke-width="2"/><text x="170" y="103" text-anchor="middle" class="s">Gate</text><circle class="d-rose" cx="170" cy="26" r="8" stroke-width="2"/><text x="182" y="31" class="s">You</text><path class="d-soft" d="M170 34 V86" stroke-width="8"/></svg>', alt:"A you-are-here map. The you-are-here dot is at the top of the map, and the gate is at the bottom.", q:"A visitor stands at this map, facing the gate. What is wrong?", options:[
      {t:"It is upside down for this viewer", ok:true, why:"The gate is ahead of the viewer, so it should be at the top. Levine’s rule: what is in front of the viewer should be up on the map."},
      {t:"Nothing; maps must always have north at the top", why:"For you-are-here maps, the view decides which way is up."},
      {t:"The dot should be blue", why:"The color of the dot is not the problem."},
      {t:"The map needs more streets", why:"More detail doesn’t fix a turned map."}
    ]},
    {id:"d1u9-l5-x7", after:5, type:"mcq", q:"Why did the Mexico City Metro give every station its own icon in 1969?", options:[
      {t:"To help riders find stations by picture", ok:true, why:"Lance Wyman’s icons linked to each station’s name or place."},
      {t:"To replace all the station names, which were too long for the signs", why:"The names stayed; the icons were added."},
      {t:"Because the trains had no maps", why:"The icons were part of the maps and signs."},
      {t:"To show which stations had ticket offices", why:"The icons identified the stations themselves."}
    ]},
    {id:"d1u9-l5-x8", after:1, type:"mcq", q:"One sign says “Exit” and the next sign on the same route says “Way out”. What is the risk?", options:[
      {t:"Visitors may think these are two different places", ok:true, why:"Use exactly the same name everywhere."},
      {t:"None; both words are correct English", why:"Both are correct, but changing names breaks the chain."},
      {t:"The signs will fail the contrast test", why:"Contrast is a separate question."},
      {t:"It is against the law in every country", why:"The problem is confusion, not law."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Sign walk", how:["In a station, hospital, mall or campus, follow the signs to one place you don’t know.","Note each decision point. Was there a sign? Was the name the same every time?"]},
     {t:"Check a you-are-here map", how:["Find one you-are-here map in a park, mall or station.","Is it aligned with your view? Can you see a landmark from it that is also on the map?"]},
     {t:"Reflect", how:["Where did you hesitate on your sign walk, and why?","What would you add to that place first?"]}
   ], proof:"A route with its decision points, a saved directional sign in the lab, and a sketched you-are-here map."},
   sources:[
     {t:"Klippel, Freksa and Winter: You-are-here maps, a paper that reviews Levine’s 1982 alignment principle (PDF)", url:"https://cindy.informatik.uni-bremen.de/www3/www.sfbtr8.spatial-cognition.de/aigaion/index.php/attachments/single/klippel-freksa-winter-YAH-final-h.pdf"},
     {t:"Transport for London: history of the Tube map", url:"https://tfl.gov.uk/corporate/about-tfl/culture-and-heritage/art-and-design/harry-becks-tube-map"},
     {t:"Geospatial Information Authority of Japan: map symbols for foreign visitors (2016)", url:"https://www.gsi.go.jp/kokusaikoryu/kokusaikoryu-e30098.html"},
     {t:"Creative Review: Lance Wyman and the Mexico City Metro", url:"https://www.creativereview.co.uk/lance-wyman-and-the-mexico-city-metro/"}
   ]
  },
  /* ===================== LESSON 6 · Infographics ===================== */
  {id:"d1u9-l6", title:"Infographics: when they help, when they mislead", minutes:70,
   hook:{q:"A poster shows two coins. One stands for $1 million and the other for $2 million, so the designer draws the second coin twice as wide and twice as tall. How much bigger does the second coin look?", options:["About four times bigger","Exactly twice as big","The same size"], answer:0,
     reveal:"**About four times bigger.** Our eyes judge a flat picture by its area, and twice the width times twice the height is four times the area. The numbers doubled, but the picture says “four times”. This is one of the most common ways infographics mislead, usually by accident. This lesson shows when infographics help, and how to keep them honest."},
   goals:[
     "Say what an infographic is and when it helps more than a table or text",
     "Weigh the evidence about decoration in charts",
     "Spot truncated axes, area distortion, cherry-picked dates and missing sources",
     "Redraw a misleading picture honestly and build an honest stat panel"
   ],
   learn:[
    {h:"What an infographic is", body:[
      {lead:"An infographic puts words, numbers, pictures and diagrams together to explain one topic at a glance."},
      "An **[[infographic|infographic]]** can be a poster, a page in a report, a slide or a long image on a phone. It usually has a headline, a few key numbers, small charts or icons, and short text. The word is new; the idea is old:",
      {list:[
        "**Florence Nightingale, 1858.** After nursing in the Crimean War, Nightingale published diagrams of why soldiers died. Her “rose” diagrams, wedges around a center, showed that far more soldiers died of diseases that could be prevented than of wounds. The diagrams helped her argue for better hygiene in army hospitals.",
        "**W. E. B. Du Bois, 1900.** For the Paris Exposition, the sociologist Du Bois and a team at Atlanta University made hand-drawn charts about the lives of African Americans: population, jobs, land, income and education. Their bold colors and shapes still look modern. The Library of Congress keeps them online."
      ]},
      "Both used pictures of data to make readers see an argument. That is the power of an infographic, and also its risk."
    ]},
    {h:"When an infographic helps", body:[
      {table:[["Often works well","Often better as a table or text"],["A few key numbers that readers should remember","Many exact numbers that readers need to look up"],["A process or a timeline","A long argument with conditions and exceptions"],["A comparison of two or three things","Detailed data for analysis"],["Readers who scan quickly, such as on a poster","Readers who will study every line"]]},
      "Choosing the right chart for the data is a skill of its own. Data Literacy teaches it in {{chart-types|Choosing a chart type}}: bars for comparing amounts, lines for change over time, and when a pie works. This lesson doesn’t repeat it. It is about the graphic design around the numbers.",
      {key:"Make an infographic when a picture makes the point easier to see. If a sentence does it better, write the sentence."}
    ]},
    {h:"Decoration: junk or useful?", body:[
      "The statistician Edward Tufte, in *The Visual Display of Quantitative Information* (1983), called decoration that carries no data **[[chartjunk|chartjunk]]**: heavy grid lines, 3D effects, pictures behind the bars. His advice was to remove it.",
      "Later research made the picture more complicated. In a 2010 study, Scott Bateman and colleagues showed 20 people charts with large, playful illustrations and plain versions of the same charts. People read the decorated charts just as accurately. When tested again two to three weeks later, they remembered the decorated charts better.",
      "It was one small study, so treat it with care. A fair summary today:",
      {list:[
        "Decoration can help people notice and remember a graphic.",
        "Decoration that **changes how the data looks** (3D, stretched pictures) misleads, so leave it out.",
        "Decoration that hides data, or makes it hard to read, is a cost, not a gift."
      ]}
    ]},
    {h:"Truncated axes", body:[
      "Data Literacy teaches this in {{axes-baselines|Axes and baselines}}, so here is only the short version. In a bar chart, the length of each bar stands for its value. If the axis starts above zero (a **truncated axis**), small differences look huge.",
      {fig:'<svg viewBox="0 0 340 176"><text x="10" y="16" font-weight="bold">A: axis starts at 49</text><path class="d-ink" d="M20 140 H160" stroke-width="2"/><rect class="d-lup" x="40" y="116" width="40" height="24" stroke-width="2"/><rect class="d-rose" x="100" y="68" width="40" height="72" stroke-width="2"/><text x="60" y="158" text-anchor="middle" class="s">50</text><text x="120" y="158" text-anchor="middle" class="s">52</text><text x="180" y="16" font-weight="bold">B: axis starts at 0</text><path class="d-ink" d="M184 140 H324" stroke-width="2"/><rect class="d-lup" x="204" y="44" width="40" height="96" stroke-width="2"/><rect class="d-rose" x="264" y="40" width="40" height="100" stroke-width="2"/><text x="224" y="158" text-anchor="middle" class="s">50</text><text x="284" y="158" text-anchor="middle" class="s">52</text></svg>', alt:"Two bar charts of the values 50 and 52. In A, the axis starts at 49, so the second bar looks three times as tall as the first. In B, the axis starts at 0, and the bars are almost the same height.", cap:"The same two numbers. Bars must start at zero."},
      "The rule is the **[[proportional-ink|principle of proportional ink]]**: shaded areas must be proportional to the values. Bars and filled areas must start at a [[baseline|baseline]] of zero. Line charts may start near the data, as long as the axis is clearly labeled, because a line shows values by position, not by length."
    ]},
    {h:"Pictures that grow the wrong way", body:[
      "Infographics often use pictures instead of bars: a bigger coin for more money, a taller person for more people. The trouble is that a picture grows in two directions at once.",
      {fig:'<svg viewBox="0 0 340 170"><circle class="d-gold" cx="60" cy="100" r="25" stroke-width="2"/><circle class="d-gold" cx="170" cy="80" r="50" stroke-width="2"/><circle class="d-lup" cx="290" cy="90" r="35" stroke-width="2"/><text x="60" y="152" text-anchor="middle" class="s">$1 million</text><text x="170" y="152" text-anchor="middle" class="s">$2 million, wrong</text><text x="290" y="152" text-anchor="middle" class="s">$2 million, honest</text><text x="170" y="166" text-anchor="middle" class="s">(4 × the area)</text><text x="290" y="166" text-anchor="middle" class="s">(2 × the area)</text></svg>', alt:"Three circles. A small circle for 1 million dollars. A circle twice as wide for 2 million dollars, labeled wrong, four times the area. A circle about 1.4 times as wide for 2 million dollars, labeled honest, twice the area.", cap:"To double the area, multiply the width by about 1.41 (the square root of 2), not by 2."},
      {list:[
        "Double the width and the height, and the area grows **4 times**.",
        "Draw it in 3D, and the volume seems to grow **8 times**.",
        "Tufte measured the size of the error with the **[[lie-factor|lie factor]]**: the change shown in the graphic divided by the change in the data, both as percent increases. For the wrong coin, the area grows from 1 to 4, an increase of 300%, while the money grows from 1 to 2, an increase of 100%. Lie factor: 300 ÷ 100 = 3. An honest graphic has a lie factor close to 1."
      ]},
      "There are two honest fixes. You can scale the **area**, not the width (Data Literacy’s {{misleading-charts|Misleading charts}} shows the square-root math). Or, simpler and clearer, use bars, or **repeat** the same picture: two coins for $2 million. Lesson 7 is about that idea, Isotype."
    ]},
    {h:"Find the problems", body:[
      {h:"Your turn 1"},
      "A town council made this graphic for its newsletter. Find **four** problems, and write a fix for each.",
      {fig:'<svg viewBox="0 0 340 250"><rect class="d-panel" x="6" y="6" width="328" height="238" rx="6" stroke-width="1.5"/><text x="170" y="32" text-anchor="middle" font-weight="bold">Recycling is BOOMING!</text><path class="d-ink" d="M24 170 H150" stroke-width="2"/><text x="22" y="186" class="s">axis starts at 60%</text><rect class="d-soft" x="40" y="146" width="36" height="24" stroke-width="2"/><rect class="d-sage" x="96" y="74" width="36" height="96" stroke-width="2"/><text x="58" y="140" text-anchor="middle" class="s">62%</text><text x="114" y="68" text-anchor="middle" class="s">68%</text><text x="58" y="204" text-anchor="middle" class="s">2015</text><text x="114" y="204" text-anchor="middle" class="s">2025</text><rect class="d-lup" x="196" y="132" width="16" height="36" rx="4" stroke-width="2"/><rect class="d-lup" x="246" y="60" width="64" height="108" rx="12" stroke-width="2"/><text x="204" y="186" text-anchor="middle" class="s">2015</text><text x="278" y="186" text-anchor="middle" class="s">2025</text><text x="252" y="214" text-anchor="middle" class="s">bottles collected</text><text x="252" y="230" text-anchor="middle" class="s">(2 × more)</text></svg>', alt:"A newsletter graphic titled Recycling is BOOMING. On the left, a bar chart with an axis that starts at 60 percent: a short bar for 62 percent in 2015 and a very tall bar for 68 percent in 2025. On the right, two bottles for bottles collected, 2 times more: the 2025 bottle is about four times wider and three times taller than the 2015 bottle. Only the years 2015 and 2025 are shown. There is no source line.", cap:"A town’s recycling graphic. What would you change?"},
      "Answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {list:[
        "**Truncated axis.** The bars start at 60%, so a rise from 62% to 68% looks like a jump of four times. Fix: start the bars at 0, or show the numbers as text: “62% → 68%”.",
        "**A bottle that grows the wrong way.** “2 × more” bottles, but the 2025 bottle is about four times wider and three times taller: twelve times the area. Fix: two bottles of the same size, or bars from zero.",
        "**Two years only.** 2015 and 2025 may hide ups and downs in between. Fix: show every year, or say why only two are shown.",
        "**No source.** Readers can’t check the numbers. Fix: a line such as “Source: Town council waste report, 2025”.",
        "**A headline that oversells** (a fifth problem if you found it): a rise of 6 percentage points is good news, not a boom. Fix: “Recycling rose from 62% to 68% in ten years.”"
      ]},
      "None of these needs a false number. Every number here could be true, and the graphic still misleads."
    ]},
    {h:"An honesty checklist", body:[
      "Data Literacy’s {{misleading-charts|field guide to chart tricks}} lists more. For infographics, check these before you publish:",
      {list:[
        "**Source and date** on the graphic itself, not only in a link.",
        "**Units** are clear: percent or number? Per person or in total?",
        "**Bars start at zero**; pictures scale by area, or repeat instead of growing.",
        "**No 3D** for data.",
        "**Fair time period**: not just the two years that tell the best story. Choosing only the data that supports a point is [[cherry-picking|cherry-picking]].",
        "**The headline matches the data**: if the change is small, say so.",
        "**Same scale** for things that are compared side by side."
      ]},
      {tip:"Read your own infographic as a doubter would. Ask: “What would change if someone else had drawn this from the same numbers?”"}
    ]},
    {h:"Redraw a picture honestly", body:[
      {h:"Your turn 2"},
      "A bike shop sold **200** bikes in 2024 and **300** in 2025. Its poster shows a bicycle picture for each year, and the 2025 bicycle is drawn **1.5 times as wide and 1.5 times as tall**.",
      {ol:[
        "Work out how many times bigger the 2025 bicycle **looks** (its area compared with the 2024 one).",
        "Work out the lie factor: the percent increase in the picture’s area divided by the percent increase in sales.",
        "On paper, redraw the comparison honestly in two ways. (a) Draw two bars that start at zero. (b) Draw rows of bicycle symbols, where each symbol stands for 50 bikes."
      ]},
      "Answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"1. Area: 1.5 × 1.5 = 2.25 times bigger.\n2. The area grows by 125% (from 1 to 2.25). Sales grow by 50% (from 200 to 300). Lie factor: 125 ÷ 50 = 2.5. The picture makes the growth look two and a half times as big as it was.\n3a. Bars: the 2025 bar is 1.5 times as long as the 2024 bar, both starting from zero, with “200” and “300” written at their ends.\n3b. Symbols: 2024 = 4 bicycles in a row, 2025 = 6 bicycles in a row, all the same size, with a note “each bicycle = 50 bikes sold”.", label:"Answers to Your turn 2"},
      "Version (b) is the Isotype method, which lesson 7 teaches. The reader can count the symbols, and no picture grows in the wrong direction."
    ]},
    {h:"An honest stat panel", body:[
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u9-l6-s3", start:"poster-blank", textLabel:"Your brief", t:"Your turn 3: an honest stat panel",
       prompt:"Make a square stat panel with three key numbers for a repair café, each with a symbol of the same size, a short label, and a source line.",
       text:"**An honest stat panel.**\n\nA repair café wants a square post with its numbers for 2026:\n\n- **412** items brought in\n- **287** items fixed (that is **70%**)\n- **1.2 metric tons** of things kept out of the trash\n\n**Source line:** Source: Riverside Repair Café volunteer log, January–December 2026.\n\n1. Under **Page and grid**, set **Format** to **Square post**, and **Columns** to **3**. Make sure **Grid** is on.\n2. Add a headline that says what the numbers show, without overselling.\n3. In each column, put one symbol (for example **Wrench**, **Check mark** and **Leaf**), the number very large, and a short label under it.\n4. **Make all three symbols the same size.** Size shows importance here, not amount.\n5. Put the source line at the bottom, small but readable. Save.",
       rubric:["The three numbers are the largest text on the page","The three symbols are the same size","Each number has a label that says what it counts","The headline matches the data and doesn’t oversell","There is a source line with a date range"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Headline: “What our repair café did in 2026”, Inter 700, 60 px, top left.\nColumns: Wrench, Check mark and Leaf symbols, each Size 140, in dark teal #1F5F5B, centered.\nNumbers: “412”, “287” and “1.2 t”, Inter 800, 120 px, under the symbols.\nLabels: “items brought in”, “items fixed (70%)”, “kept out of the trash”, Inter 400, 36 px, starting about 190 px below the top of each number. A 120 px number needs about 175 px of height, so labels placed closer overlap it.\nSource: “Source: Riverside Repair Café volunteer log, January–December 2026”, Inter 400, 26 px, dark gray, at the bottom left.", label:"Model answer to Your turn 3"},
      "Notice what the model doesn’t do: it doesn’t make the 412 symbol bigger than the 287 symbol. The numbers carry the amounts; the symbols only say what kind of number it is. If you wanted the picture to show amounts, you would need bars from zero or repeated symbols.",
      "You may also see that the Check mark looks lighter and smaller than the Wrench and the Leaf, although all three have the same Size. The Check mark is drawn with lines and the others are solid. Lesson 8 is about this kind of mismatch."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Bars that start above zero","Start bars at zero, or show the numbers as text"],["Scaling a picture by its width","Scale by area, or repeat the picture"],["3D effects on data","Flat shapes"],["No source or date","A source line on the graphic itself"],["A headline bigger than the data","A headline that says what the numbers show"]]}
    ]},
    {h:"Key words", body:[
      {terms:["infographic","chartjunk","lie-factor","baseline","proportional-ink","cherry-picking"]},
      "Read more in Data Literacy: {{misleading-charts|Misleading charts and how to fix them}} and {{axes-baselines|Axes and baselines}}."
    ]}
   ],
   try:[
    {id:"d1u9-l6-x1", after:1, type:"sort", q:"Would an infographic help, or is a table or text better?", buckets:["An infographic helps","A table or text is better"], items:[
      {t:"Three key numbers for a fundraising poster", b:0, why:"There are only a few numbers to remember, and people read posters quickly."},
      {t:"The opening hours of 40 libraries", b:1, why:"Readers look up exact values; a table is clearer."},
      {t:"The five steps of a recycling process", b:0, why:"A process is easy to show as a diagram."},
      {t:"A legal contract’s conditions", b:1, why:"Conditions and exceptions need exact words."},
      {t:"How two phone plans compare on three features", b:0, why:"A small comparison works well as a graphic."}
    ]},
    {id:"d1u9-l6-x2", after:0, type:"mcq", q:"What did Florence Nightingale’s 1858 diagrams show?", options:[
      {t:"More soldiers died of disease than of wounds", ok:true, why:"Her rose diagrams helped her argue for better hygiene in army hospitals."},
      {t:"The routes of supply ships", why:"They showed causes of death."},
      {t:"The number of nurses working in each army hospital during the war", why:"They were about why soldiers died."},
      {t:"How the war was won", why:"They were about health, not battles."}
    ]},
    {id:"d1u9-l6-x3", after:2, type:"mcq", q:"What did Bateman and colleagues (2010) find about charts with large decorative pictures?", options:[
      {t:"Equal accuracy, better memory weeks later", ok:true, why:"It was a small study of 20 people, so the finding needs care."},
      {t:"People always misread decorated charts, so decoration should be removed", why:"Accuracy was about the same."},
      {t:"Decoration made no difference to memory", why:"Long-term recall was better for decorated charts."},
      {t:"3D effects improve accuracy", why:"The study didn’t test 3D, and 3D distorts data."}
    ]},
    {id:"d1u9-l6-x4", after:3, type:"mcq", fig:'<svg viewBox="0 0 340 130"><path class="d-ink" d="M30 110 H150" stroke-width="2"/><rect class="d-lup" x="50" y="90" width="36" height="20" stroke-width="2"/><rect class="d-rose" x="100" y="30" width="36" height="80" stroke-width="2"/><text x="68" y="126" text-anchor="middle" class="s">A 40</text><text x="118" y="126" text-anchor="middle" class="s">B 44</text><text x="180" y="50" class="s">Values: 40 and 44.</text><text x="180" y="70" class="s">Bar B looks about</text><text x="180" y="90" class="s">4 times as tall.</text></svg>', alt:"A bar chart with two bars for 40 and 44. Bar B looks about four times as tall as bar A.", q:"What has the designer probably done?", options:[
      {t:"Started the axis well above zero", ok:true, why:"44 is only 10% more than 40; from a zero baseline the bars would be almost equal."},
      {t:"Swapped the two values", why:"Even swapped, 40 and 44 are nearly equal."},
      {t:"Used the wrong colors", why:"Color doesn’t change bar height."},
      {t:"Nothing; the chart is correct", why:"Bar lengths must be proportional to the values."}
    ]},
    {id:"d1u9-l6-x5", after:4, type:"number", q:"A value grows from 10 to 30. The designer shows it with a circle and makes the circle’s width 3 times bigger. How many times bigger is the circle’s area?", answer:9, tol:0, unit:"times", why:"Width × 3 and height × 3: 3 × 3 = 9 times the area, for data that tripled. The area grows by 800% while the data grow by 200%, so the lie factor is 800 ÷ 200 = 4.", wrongs:[{v:3, tol:0, why:"That is how many times wider it is. Area grows with width times height."},{v:27, tol:0, why:"That would be the volume of a 3D object. A flat circle’s area grows 9 times."}]},
    {id:"d1u9-l6-x6", after:4, type:"mcq", q:"Data doubles, and a designer wants a picture to show this honestly. Which is the clearest choice?", options:[
      {t:"Show two copies of the picture", ok:true, why:"Repeating a picture keeps each one the same size, so readers can count."},
      {t:"Draw the picture twice as wide and twice as tall as the first one", why:"That makes it look four times bigger."},
      {t:"Draw the picture in 3D, twice as big", why:"3D makes it look about eight times bigger."},
      {t:"Use a brighter color for the bigger value", why:"Color doesn’t show amount reliably."}
    ]},
    {id:"d1u9-l6-x7", after:7, type:"spot", q:"Tap the parts of this infographic footnote that should worry a careful reader.", ask:"should worry a careful reader", parts:[
      {t:"Sales up 300%!", flag:true, why:"300% of what? Without a starting number, a jump from 1 to 4 sales could be “300%”."},
      " · ",
      {t:"Source: our survey of 12 customers", flag:true, why:"Twelve customers is a tiny sample for a big claim."},
      " · ",
      {t:"Bars start at 0", flag:false, why:"That is good practice."},
      " · ",
      {t:"Years shown: 2019 and 2025 only", flag:true, why:"Two chosen years may hide the years in between."},
      " · ",
      {t:"Updated March 2026", flag:false, why:"A date is good practice."}
    ]},
    {id:"d1u9-l6-x8", after:7, type:"mcq", q:"Which of these must an honest infographic show on the graphic itself?", options:[
      {t:"Where the numbers come from, and when", ok:true, why:"Readers need the source and date to judge and check the numbers."},
      {t:"A photo of the designer", why:"That doesn’t help readers judge the data."},
      {t:"At least five colors", why:"The number of colors has nothing to do with honesty."},
      {t:"A 3D chart", why:"3D distorts data."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Infographic check", how:["Find one infographic in the news, on social media or in a flyer.","Go through the honesty checklist. Write one thing it does well and one problem, if any."]},
     {t:"Look at a classic", how:["Look up W. E. B. Du Bois’s 1900 charts on the Library of Congress website, or Florence Nightingale’s rose diagram.","What argument does the graphic make? How does the design help?"]},
     {t:"Reflect", how:["Which trick in this lesson had you seen before without noticing?","Would you now trust a graphic without a source line?"]}
   ], proof:"Your list of problems in the town graphic, the bike-shop calculation and two honest redraws, and a saved stat panel in the lab."},
   read:[{book:"wilke", where:"Chapter 17, “The principle of proportional ink”, and Chapter 26, “Don’t go 3D”", note:"Optional. The same ideas from a data-visualization point of view."}],
   sources:[
     {t:"Bateman et al. (2010), Useful Junk? The effects of visual embellishment on comprehension and memorability of charts (CHI 2010)", url:"https://vis.csail.mit.edu/classes/6.859/readings/pdfs/Bateman-UsefulJunk.pdf"},
     {t:"Library of Congress: African Americans at the turn of the 20th century, a graphic visualization (Du Bois charts)", url:"https://blogs.loc.gov/picturethis/2020/04/african-americans-at-the-turn-of-the-20th-century-a-graphic-visualization/"}
   ]
  },
  /* ===================== LESSON 7 · Isotype and charts as graphics ===================== */
  {id:"d1u9-l7", title:"Isotype and charts as graphics", minutes:70,
   hook:{q:"A city has twice as many buses this year as last year. Which picture lets people read “twice as many” most accurately?", options:["A row of 5 bus symbols above a row of 10 of the same size","One bus symbol, drawn twice as wide and tall","One bus symbol, in a brighter color than last year’s"], answer:0,
     reveal:"**Two rows of same-size symbols.** People can count them, and the longer row is exactly twice as long. A bigger bus looks about four times bigger (lesson 6), and a brighter color doesn’t show an amount at all. This is the main rule of **Isotype**, a picture language for numbers made in Vienna in the 1920s and 1930s. This lesson teaches its rules, their modern uses, and how to make a chart fit a designed page."},
   goals:[
     "Describe Isotype: who made it, when, and why",
     "Use Isotype’s rules to show amounts with repeated symbols",
     "Explain icon arrays and when they help people understand risk",
     "Restyle a chart to fit a design without making it less honest"
   ],
   learn:[
    {h:"A picture language for numbers", body:[
      {lead:"In 1925 a museum in Vienna set out to explain society’s numbers to everyone, including people with little schooling."},
      "The philosopher and social scientist **Otto Neurath** directed the Social and Economic Museum of Vienna (Gesellschafts- und Wirtschaftsmuseum). He wanted working people to understand facts about housing, health, work and trade. With his team he developed the **Vienna Method of Picture Statistics**: charts made of rows of simple, repeated symbols.",
      {list:[
        "**Marie Reidemeister** (later Marie Neurath) led the step from facts to pictures. She studied the data and the message and sketched how each chart should be arranged. The team called this role the **transformer**.",
        "**Gerd Arntz**, an artist, drew the symbols: simple flat figures of people, factories, ships, cars and crops, cut as linocuts so they could be repeated exactly."
      ]},
      "When the political situation in Austria turned against them in 1934, the team left Vienna, first for the Netherlands and later for England. Around 1935 the method was renamed **[[isotype|Isotype]]**, short for International System Of TYpographic Picture Education. Otto Neurath’s book *International Picture Language* appeared in 1936. In 1942 Otto and Marie Neurath founded the Isotype Institute in England, and Marie continued the work for decades after Otto’s death in 1945. Much of the archive is now at the University of Reading."
    ]},
    {h:"Isotype’s rules", body:[
      {fig:'<svg viewBox="0 0 340 170"><text x="10" y="20" class="s">Each figure = 10 workers</text><text x="10" y="58" font-weight="bold">1920</text><text x="10" y="118" font-weight="bold">1930</text><g class="d-inkf"><circle cx="76" cy="40" r="5"/><rect x="71" y="47" width="10" height="16" rx="3"/><circle cx="96" cy="40" r="5"/><rect x="91" y="47" width="10" height="16" rx="3"/><circle cx="116" cy="40" r="5"/><rect x="111" y="47" width="10" height="16" rx="3"/><circle cx="136" cy="40" r="5"/><rect x="131" y="47" width="10" height="16" rx="3"/><circle cx="76" cy="100" r="5"/><rect x="71" y="107" width="10" height="16" rx="3"/><circle cx="96" cy="100" r="5"/><rect x="91" y="107" width="10" height="16" rx="3"/><circle cx="116" cy="100" r="5"/><rect x="111" y="107" width="10" height="16" rx="3"/><circle cx="136" cy="100" r="5"/><rect x="131" y="107" width="10" height="16" rx="3"/><circle cx="156" cy="100" r="5"/><rect x="151" y="107" width="10" height="16" rx="3"/><circle cx="176" cy="100" r="5"/><rect x="171" y="107" width="10" height="16" rx="3"/><circle cx="196" cy="100" r="5"/><rect x="191" y="107" width="10" height="16" rx="3"/></g><g class="d-rose" stroke-width="0"><circle cx="216" cy="100" r="5"/><rect x="211" y="107" width="5" height="16"/></g><text x="152" y="58" class="s">40</text><text x="232" y="118" class="s">75</text><path class="d-soft" d="M70 140 H240" stroke-width="1"/><text x="10" y="162" class="s">Same-size figures in rows; half a figure for 5.</text></svg>', alt:"An Isotype-style chart with the key each figure equals 10 workers. The 1920 row has 4 small person figures, labeled 40. The 1930 row has 7 figures and half a figure, labeled 75. All figures are the same size and line up at the left.", cap:"An Isotype-style chart. A longer row means more, and you can count it."},
      {list:[
        "**More means more symbols, not bigger symbols.** Every symbol is the same size. This avoids the area problem from lesson 6.",
        "**Each symbol stands for a fixed amount,** stated in a key: “each figure = 10 workers”. A part of a symbol can show a remainder.",
        "**Rows line up at one edge,** so you can compare row lengths like bars. Gaps after every five or ten symbols make counting easier.",
        "**Symbols are simple and flat,** usually seen from the side, without perspective, so they read at a small size (lesson 2).",
        "**Color separates groups,** such as men and women, and is used sparingly.",
        "**Symbols can combine:** a factory beside a person can mean “factory worker”."
      ]}
    ]},
    {h:"The transformer", body:[
      "The hardest part of Isotype was never the drawing. It was deciding what the chart should say. Marie Neurath’s job as **[[isotype-transformer|transformer]]** put her between the experts who had the data and the artists who drew the symbols. She asked: what is the one comparison readers need? Which numbers support it? What can be left out? How should the rows be arranged?",
      "Information designers do the same job today when they turn a report into a graphic. It is the step that lesson 4 called “one diagram, one message”.",
      {key:"Decide the comparison before you draw a single symbol."}
    ]},
    {h:"Plan an Isotype chart", body:[
      {h:"Your turn 1"},
      "One Saturday, a library counted how its visitors arrived: **12 walked**, **8 came by bike** and **14 came by bus**.",
      {ol:[
        "If each symbol stands for **2 people**, how many symbols does each row need?",
        "If each symbol stands for **4 people**, how many does each row need? What do you do with a remainder?",
        "Which key would you choose, and why?",
        "On paper, sketch the chart with your chosen key: three rows, a symbol for each way of travel, the key, a title and a source line."
      ]},
      "Answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"1. Each symbol = 2 people: walk 6, bike 4, bus 7.\n2. Each symbol = 4 people: walk 3, bike 2, bus 3.5. The half symbol shows the remainder of 2 people.\n3. 2 people per symbol: all whole symbols, short rows (7 at most), and easy to count.\n4. Title: “How visitors came to the library on Saturday”. Rows, longest first: bus (7 bus symbols), walk (6 person symbols), bike (4 bicycle symbols). Key: “Each symbol = 2 visitors”. Source: “Library door count, one Saturday in May”.", label:"Answers to Your turn 1"},
      "Ordering the rows from longest to shortest makes the comparison easy, unless the order means something else, such as time. Data Literacy says the same about sorting bars."
    ]},
    {h:"Icon arrays: risk you can count", body:[
      "Isotype’s idea continues in **[[icon-array|icon arrays]]**: a grid of 100 (or 1,000) small figures, with some of them colored to show a chance. “13 in 100 people” is easier for many people to imagine than “13%”. Data Literacy calls this [[frequency-framing|frequency framing]] and shows it in {{showing-uncertainty|Showing uncertainty}}.",
      {fig:'<svg viewBox="0 0 340 192"><g class="d-softf"><circle cx="80" cy="20" r="5"/><circle cx="100" cy="20" r="5"/><circle cx="120" cy="20" r="5"/><circle cx="140" cy="20" r="5"/><circle cx="160" cy="20" r="5"/><circle cx="180" cy="20" r="5"/><circle cx="200" cy="20" r="5"/><circle cx="220" cy="20" r="5"/><circle cx="240" cy="20" r="5"/><circle cx="260" cy="20" r="5"/><circle cx="80" cy="36" r="5"/><circle cx="100" cy="36" r="5"/><circle cx="120" cy="36" r="5"/><circle cx="140" cy="36" r="5"/><circle cx="160" cy="36" r="5"/><circle cx="180" cy="36" r="5"/><circle cx="200" cy="36" r="5"/><circle cx="220" cy="36" r="5"/><circle cx="240" cy="36" r="5"/><circle cx="260" cy="36" r="5"/><circle cx="80" cy="52" r="5"/><circle cx="100" cy="52" r="5"/><circle cx="120" cy="52" r="5"/><circle cx="140" cy="52" r="5"/><circle cx="160" cy="52" r="5"/><circle cx="180" cy="52" r="5"/><circle cx="200" cy="52" r="5"/><circle cx="220" cy="52" r="5"/><circle cx="240" cy="52" r="5"/><circle cx="260" cy="52" r="5"/><circle cx="80" cy="68" r="5"/><circle cx="100" cy="68" r="5"/><circle cx="120" cy="68" r="5"/><circle cx="140" cy="68" r="5"/><circle cx="160" cy="68" r="5"/><circle cx="180" cy="68" r="5"/><circle cx="200" cy="68" r="5"/><circle cx="220" cy="68" r="5"/><circle cx="240" cy="68" r="5"/><circle cx="260" cy="68" r="5"/><circle cx="80" cy="84" r="5"/><circle cx="100" cy="84" r="5"/><circle cx="120" cy="84" r="5"/><circle cx="140" cy="84" r="5"/><circle cx="160" cy="84" r="5"/><circle cx="180" cy="84" r="5"/><circle cx="200" cy="84" r="5"/><circle cx="220" cy="84" r="5"/><circle cx="240" cy="84" r="5"/><circle cx="260" cy="84" r="5"/><circle cx="80" cy="100" r="5"/><circle cx="100" cy="100" r="5"/><circle cx="120" cy="100" r="5"/><circle cx="140" cy="100" r="5"/><circle cx="160" cy="100" r="5"/><circle cx="180" cy="100" r="5"/><circle cx="200" cy="100" r="5"/><circle cx="220" cy="100" r="5"/><circle cx="240" cy="100" r="5"/><circle cx="260" cy="100" r="5"/><circle cx="80" cy="116" r="5"/><circle cx="100" cy="116" r="5"/><circle cx="120" cy="116" r="5"/><circle cx="140" cy="116" r="5"/><circle cx="160" cy="116" r="5"/><circle cx="180" cy="116" r="5"/><circle cx="200" cy="116" r="5"/><circle cx="220" cy="116" r="5"/><circle cx="240" cy="116" r="5"/><circle cx="260" cy="116" r="5"/><circle cx="140" cy="148" r="5"/><circle cx="160" cy="148" r="5"/><circle cx="180" cy="148" r="5"/><circle cx="200" cy="148" r="5"/><circle cx="220" cy="148" r="5"/><circle cx="240" cy="148" r="5"/><circle cx="260" cy="148" r="5"/><circle cx="80" cy="164" r="5"/><circle cx="100" cy="164" r="5"/><circle cx="120" cy="164" r="5"/><circle cx="140" cy="164" r="5"/><circle cx="160" cy="164" r="5"/><circle cx="180" cy="164" r="5"/><circle cx="200" cy="164" r="5"/><circle cx="220" cy="164" r="5"/><circle cx="240" cy="164" r="5"/><circle cx="260" cy="164" r="5"/></g><g class="d-rose" stroke-width="1.5"><circle cx="80" cy="132" r="5"/><circle cx="100" cy="132" r="5"/><circle cx="120" cy="132" r="5"/><circle cx="140" cy="132" r="5"/><circle cx="160" cy="132" r="5"/><circle cx="180" cy="132" r="5"/><circle cx="200" cy="132" r="5"/><circle cx="220" cy="132" r="5"/><circle cx="240" cy="132" r="5"/><circle cx="260" cy="132" r="5"/><circle cx="80" cy="148" r="5"/><circle cx="100" cy="148" r="5"/><circle cx="120" cy="148" r="5"/></g><text x="170" y="188" text-anchor="middle" class="s">13 in 100</text></svg>', alt:"A grid of 100 small dots in 10 rows of 10. Thirteen dots, grouped together in rows 8 and 9, are outlined in a strong color; the other 87 are pale.", cap:"An icon array: 13 in 100. The colored dots are grouped, so they can be counted."},
      "Research supports them. In a 2009 study by Mirta Galesic, Rocío García-Retamero and Gerd Gigerenzer, icon arrays helped people with low numeracy understand medical risks more accurately. (Low numeracy means being less comfortable with numbers.) Two design rules matter: **group the colored icons together** (not scattered), and keep the **total** visible, so readers see “13 out of 100”, not just 13."
    ]},
    {h:"Charts as graphics", body:[
      "Sometimes a page needs a real chart: bars, a line or a scatterplot. Data Literacy teaches how to choose and build one ({{chart-types|Choosing a chart type}}, {{chart-tools|Tools for making charts}}). As a designer, your job is to make the chart fit the page **without making it less honest**.",
      {fig:'<svg viewBox="0 0 340 196"><text x="10" y="16" font-weight="bold">A: default</text><rect class="d-panel" x="10" y="24" width="150" height="150" stroke-width="1"/><path class="d-soft" d="M30 50 H150 M30 80 H150 M30 110 H150 M30 140 H150" stroke-width="1"/><rect class="d-lup" x="40" y="80" width="20" height="74" stroke-width="1"/><rect class="d-gold" x="70" y="60" width="20" height="94" stroke-width="1"/><rect class="d-sage" x="100" y="110" width="20" height="44" stroke-width="1"/><rect class="d-rose" x="130" y="96" width="20" height="58" stroke-width="1"/><path class="d-ink" d="M30 154 H150" stroke-width="1.5"/><text x="18" y="190" class="s">legend: ■ A ■ B ■ C ■ D</text><text x="180" y="16" font-weight="bold">B: restyled</text><text x="180" y="40" class="s" font-weight="bold">B sells most</text><rect class="d-softf" x="180" y="60" width="74" height="16"/><rect class="d-inkf" x="180" y="84" width="94" height="16"/><rect class="d-softf" x="180" y="108" width="58" height="16"/><rect class="d-softf" x="180" y="132" width="44" height="16"/><text x="260" y="73" class="s">A 74</text><text x="280" y="97" class="s" font-weight="bold">B 94</text><text x="244" y="121" class="s">D 58</text><text x="230" y="145" class="s">C 44</text><path class="d-ink" d="M180 56 V152" stroke-width="1.5"/></svg>', alt:"Two versions of the same bar chart. A has vertical bars in four different colors, heavy grid lines and a legend below. B has horizontal bars sorted from top, all gray except bar B in dark ink, with a title B sells most, and labels with values at the end of each bar.", cap:"The same data. B has a title that says the point, direct labels, one highlight color and no legend."},
      {list:[
        "**Title that says the point** (“B sells most”), as Data Literacy teaches in {{annotation-charts|Titles, annotation and accessible charts}}.",
        "**[[direct-label|Direct labels]]** next to the bars or lines, instead of a legend.",
        "**One highlight color** for what matters, gray for the rest, using your palette’s roles (Unit 4).",
        "**Light or no grid lines**, and the page’s typefaces for all text.",
        "**Never change** what makes it honest: the zero baseline for bars, the scale, the data."
      ]}
    ]},
    {h:"An Isotype chart in the lab", body:[
      {h:"Your turn 2"},
      {lab:"design", tool:"poster", task:"d1u9-l7-s2", start:"poster-blank", textLabel:"Your brief", t:"Your turn 2: an Isotype chart",
       prompt:"Build an Isotype chart of how visitors came to the library, with rows of same-size symbols, a key, a title and a source line.",
       text:"**An Isotype chart: how visitors came to the library.**\n\nData from one Saturday: **14** came by bus, **12** walked, **8** came by bike. **Each symbol = 2 visitors.**\n\n1. Under **Page and grid**, set **Format** to **Square post**. Make sure **Grid** is on, and set **Columns** to **8**, so each symbol gets its own column.\n2. **Bus row:** ＋ Symbol, choose **Bus**, Size about 90. Then **⧉ Duplicate** it and move each copy one column to the right, until the row has **7** buses.\n3. **Walk row:** below it, **6 Person** symbols. **Bike row:** below that, **4 Bicycle** symbols. All symbols the same size, every row starting at the same left edge.\n4. Give each row a short label at its left or above it, and one color for all the symbols.\n5. Add a title, the key “Each symbol = 2 visitors”, and a source line: “Library door count, one Saturday in May”. Save.",
       rubric:["Each row has the right number of symbols (7, 6 and 4)","All symbols are the same size","All rows start at the same left edge","The key says what one symbol stands for","There is a title and a source line"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Page: Square post, Columns 8, Margin 80, Grid on.\nTitle: “How visitors came to the library on Saturday”, Inter 700, 56 px, top left.\nRow labels: “Bus 14”, “Walk 12”, “Bike 8”, Inter 600, 36 px, above each row, left-aligned with the symbols.\nSymbols: Size 90, one per column, all #1F5F5B, rows starting in column 1: 7 Bus, 6 Person, 4 Bicycle.\nKey: “Each symbol = 2 visitors”, Inter 400, 32 px, under the rows.\nSource: “Library door count, one Saturday in May”, Inter 400, 26 px, gray, bottom left.\nTip: after ⧉ Duplicate, type the copy’s X instead of dragging it. Each column is one step to the right, so you only change one number.", label:"Model answer to Your turn 2"},
      "The Bicycle row looks lighter and wider than the Bus and Person rows, because the lab’s Bicycle is drawn with lines and the other two are solid. Isotype’s own symbols were all flat and solid. Lesson 8 shows how to choose a matching set.",
      "Writing the real number in each label (“Bus 14”) is a kindness: readers who want the exact count don’t have to multiply. The symbols show the comparison; the numbers give the detail."
    ]},
    {h:"Restyle a chart", body:[
      {h:"Your turn 3"},
      "Look again at chart A in “Charts as graphics”. On paper, sketch your own restyled version for a café’s poster about its four best-selling cakes: **Lemon 74**, **Chocolate 94**, **Cheese 44**, **Carrot 58** (cakes sold in one month).",
      {ol:[
        "Choose the bar direction. Long names often fit better with horizontal bars.",
        "Sort the bars, unless the order means something.",
        "Write a title that says the point.",
        "Label each bar directly with its name and value; remove the legend.",
        "Use one highlight color for the bar that matters and gray for the others.",
        "Check that every bar starts at zero. Photograph your sketch."
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Title: “Chocolate is our best seller”.\nBars: horizontal, sorted from longest to shortest: Chocolate 94, Lemon 74, Carrot 58, Cheese 44.\nLabels: names at the left of the bars, values at the right end of each bar.\nColor: Chocolate in the café’s dark brown; the others in light gray.\nAxis: all bars start at a zero line; no grid lines; a small note “Cakes sold in March”.", label:"Model answer to Your turn 3"},
      "The restyled chart is quicker to read and fits the café’s poster, but every bar is still exactly as long as its number says. Style changed; the data didn’t."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Bigger symbols for bigger amounts","More symbols of the same size"],["No key","State what one symbol stands for"],["Rows that start at different places","Line rows up at one edge"],["Scattered colored icons in an icon array","Group them, and show the total"],["Restyling that changes the scale","Change the style, never the data or the baseline"]]}
    ]},
    {h:"Key words", body:[
      {terms:["isotype","isotype-transformer","icon-array","frequency-framing","direct-label"]},
      "Read more in Data Literacy: {{chart-types|Choosing a chart type}} and {{annotation-charts|Titles, annotation and accessible charts}}."
    ]}
   ],
   try:[
    {id:"d1u9-l7-x1", after:0, type:"match", q:"Match each person to their part in the Isotype story.", pairs:[["Otto Neurath","Directed the Vienna museum and led the method","He wanted everyone to understand social facts."],["Marie Reidemeister (Neurath)","The transformer: turned data into chart plans","She decided what each chart should say and how."],["Gerd Arntz","Drew the symbols, cut as linocuts","His simple figures could be repeated exactly."]]},
    {id:"d1u9-l7-x2", after:1, type:"mcq", fig:'<svg viewBox="0 0 340 130"><text x="10" y="18" font-weight="bold">A</text><g class="d-inkf"><circle cx="40" cy="70" r="6"/><rect x="34" y="78" width="12" height="20" rx="3"/><circle cx="110" cy="50" r="14"/><rect x="96" y="68" width="28" height="48" rx="8"/></g><text x="180" y="18" font-weight="bold">B</text><g class="d-inkf"><circle cx="200" cy="50" r="6"/><rect x="194" y="58" width="12" height="20" rx="3"/><circle cx="200" cy="96" r="6"/><rect x="194" y="104" width="12" height="20" rx="3"/><circle cx="224" cy="96" r="6"/><rect x="218" y="104" width="12" height="20" rx="3"/><circle cx="248" cy="96" r="6"/><rect x="242" y="104" width="12" height="20" rx="3"/></g></svg>', alt:"A shows a small person figure and a much bigger person figure. B shows one small figure in the top row and three figures of the same size in the bottom row.", q:"A town’s population grew three times. Which picture follows Isotype’s rules?", options:[
      {t:"A", why:"A figure drawn bigger exaggerates the change, because area grows faster than height."},
      {t:"B", ok:true, why:"Three same-size figures against one: you can count the change."}
    ]},
    {id:"d1u9-l7-x3", after:1, type:"number", q:"In an Isotype chart, each symbol stands for 10 metric tons. A row must show 45 metric tons. How many symbols does it need? (Write halves as .5.)", answer:4.5, tol:0, unit:"symbols", why:"45 ÷ 10 = 4.5: four whole symbols and half a symbol.", wrongs:[{v:45, tol:0, why:"That is one symbol per metric ton. Divide by what one symbol stands for."},{v:5, tol:0, why:"Rounding up to 5 shows 50 metric tons. Use half a symbol for the remainder."}]},
    {id:"d1u9-l7-x4", after:2, type:"mcq", q:"What was the transformer’s job in Isotype?", options:[
      {t:"Deciding what a chart should say and how to arrange it", ok:true, why:"Marie Neurath did this step between the experts and the artists."},
      {t:"Changing the colors of symbols when they were printed in another country", why:"The role was about the message and the arrangement, not reprinting."},
      {t:"Cutting the linocuts for the symbols", why:"Gerd Arntz drew and cut the symbols."},
      {t:"Translating the charts into other languages", why:"The aim was charts that needed few words."}
    ]},
    {id:"d1u9-l7-x5", after:5, type:"mcq", q:"An icon array shows a 13% risk. Which design is easier to read correctly?", options:[
      {t:"13 colored icons grouped together among 100", ok:true, why:"Grouped icons can be counted, and the total of 100 stays visible."},
      {t:"13 colored icons scattered at random among 100", why:"Scattered icons are hard to count and look like more or less than they are."},
      {t:"13 large icons alone, with no total shown anywhere on the page", why:"Without the total, readers can’t see “out of how many”."},
      {t:"One icon that is 13% bigger than normal", why:"A size change is hard to judge and hides the total."}
    ]},
    {id:"d1u9-l7-x6", after:5, type:"mcq", q:"What did Galesic, García-Retamero and Gigerenzer (2009) find about icon arrays?", options:[
      {t:"They helped people with low numeracy judge medical risks more accurately", ok:true, why:"Counting figures can be easier than reading percentages."},
      {t:"They confused everyone more than plain percentages did", why:"The study found the opposite for people with low numeracy."},
      {t:"They only work for experts in statistics", why:"They helped people who were less comfortable with numbers."},
      {t:"They work best when the colored icons are scattered", why:"Grouping makes them easier to count."}
    ]},
    {id:"d1u9-l7-x7", after:6, type:"sort", q:"When you restyle a chart for a designed page, what may you change and what must stay?", buckets:["May change","Must stay"], items:[
      {t:"The typeface of the labels", b:0, why:"Style can match the page."},
      {t:"Bars starting at zero", b:1, why:"The baseline is part of what makes a bar chart honest."},
      {t:"A legend replaced by direct labels", b:0, why:"Direct labels are usually clearer."},
      {t:"The values in the data", b:1, why:"Never change the data."},
      {t:"Gray for most bars and one highlight color", b:0, why:"Color roles help readers see the point."},
      {t:"The scale of the axis", b:1, why:"Changing the scale changes the message."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Count something", how:["Count something small in your week: cups of coffee per day, steps, emails, plants watered.","Show it as an Isotype row on paper, with a key such as “each cup = 1”."]},
     {t:"Find Isotype’s grandchildren", how:["Look for repeated-symbol charts or icon arrays in news, health flyers or apps.","Do they follow the rules: same size, a key, aligned rows, a visible total?"]},
     {t:"Reflect", how:["Was choosing the key harder than drawing?","Where could an icon array help someone you know understand a number?"]}
   ], proof:"Your Isotype plan with the two keys worked out, a saved Isotype chart in the lab, and a restyled chart sketch."},
   read:[{book:"wilke", where:"Chapter 16, “Visualizing uncertainty” (Section 16.1 “Framing probabilities as frequencies”)", note:"Optional. Shows grids of icons and dots used to show chance."}],
   sources:[
     {t:"Isotype (picture language), overview with references", url:"https://en.wikipedia.org/wiki/Isotype_(picture_language)"},
     {t:"University of Reading: typography collections, including the Otto and Marie Neurath Isotype Collection", url:"https://www.reading.ac.uk/typography/collections-and-archives"},
     {t:"Galesic, García-Retamero and Gigerenzer (2009), Using icon arrays to communicate medical risks: overcoming low numeracy (Health Psychology)", url:"https://pure.mpg.de/pubman/item/item_2099767_5/component/file_2562291/MG_Using_2009.pdf"}
   ]
  },
  /* ===================== LESSON 8 · Consistency across a set ===================== */
  {id:"d1u9-l8", title:"Consistency across a set", minutes:75,
   hook:{q:"An app has twelve icons. Each one is clear on its own, but users say the app “looks messy”. What is the most likely cause?", options:["The icons follow different rules for lines, corners and style","There are too many icons for one small screen","The icons are too simple to be attractive"], answer:0,
     reveal:"**Different rules.** When icons come from different sets, or are drawn without shared rules, the eye notices every difference: a thick line here, a thin one there, one solid and one outlined. Each icon may be fine, but together they look like a mess. This lesson gives you the rules that make a set look like one family, and you will build and draw sets of your own."},
   goals:[
     "List the features that must match across an icon set",
     "Use an icon grid, a live area and keyline shapes",
     "Explain why round and pointed shapes are drawn slightly bigger",
     "Choose line or solid icons and keep one stroke weight, then build and draw a consistent set"
   ],
   learn:[
    {h:"One family", body:[
      {lead:"An icon set looks consistent when it follows the same rules everywhere. Unit 3 called this [[design-repetition|repetition]], which builds [[design-unity|unity]]."},
      "Things that look alike are seen as a group: the Gestalt principle of [[similarity-principle|similarity]] from Unit 3. In an icon set, that is exactly what you want. These features should match:",
      {table:[["Feature","Keep the same"],["Grid and size","The same square grid and the same padding"],["Stroke weight","One line thickness"],["Ends and corners","One choice of caps, joins and corner rounding"],["Style","All line icons, or all solid icons"],["View","All seen from the front, or all from the side; no mix of flat and 3D"],["Detail","About the same number of parts"],["Color","One color, or one color rule"]]},
      "The AIGA/DOT symbols from lesson 1 follow rules like these. That is why 50 symbols drawn for different needs still look like one system."
    ]},
    {h:"The grid and the live area", body:[
      "Icon designers draw on an **[[icon-grid|icon grid]]**: a square divided into small units. Many screen icon sets, such as Google’s Material icons, use a grid of 24 × 24 units. The Design Lab’s own ＋ Symbol pictures are drawn on a 24-unit grid too, with lines 2 units thick.",
      {fig:'<svg viewBox="0 0 340 200"><rect class="d-panel" x="70" y="8" width="192" height="192" stroke-width="1.5"/><path class="d-soft" d="M78 8 V200 M86 8 V200 M94 8 V200 M102 8 V200 M110 8 V200 M118 8 V200 M126 8 V200 M134 8 V200 M142 8 V200 M150 8 V200 M158 8 V200 M166 8 V200 M174 8 V200 M182 8 V200 M190 8 V200 M198 8 V200 M206 8 V200 M214 8 V200 M222 8 V200 M230 8 V200 M238 8 V200 M246 8 V200 M254 8 V200 M70 16 H262 M70 24 H262 M70 32 H262 M70 40 H262 M70 48 H262 M70 56 H262 M70 64 H262 M70 72 H262 M70 80 H262 M70 88 H262 M70 96 H262 M70 104 H262 M70 112 H262 M70 120 H262 M70 128 H262 M70 136 H262 M70 144 H262 M70 152 H262 M70 160 H262 M70 168 H262 M70 176 H262 M70 184 H262 M70 192 H262" stroke-width="0.5"/><rect class="d-gold" x="86" y="24" width="160" height="160" stroke-width="1.5" stroke-dasharray="4 3" fill-opacity="0.15"/><circle class="d-lup" cx="166" cy="104" r="80" stroke-width="2" fill-opacity="0.2"/><rect class="d-rose" x="94" y="32" width="144" height="144" stroke-width="2" fill-opacity="0.2"/><text x="10" y="40" class="s">24 × 24</text><text x="10" y="56" class="s">grid</text><text x="270" y="30" class="s">live</text><text x="270" y="46" class="s">area</text></svg>', alt:"A square grid of 24 by 24 small units. A dashed square inside it, 2 units from each edge, marks the live area. Inside the live area, a circle touches the dashed edges, and a square is slightly inside the circle.", cap:"An icon grid. The live area leaves padding at the edges; the circle is drawn a little bigger than the square."},
      {list:[
        "The **[[live-area|live area]]** is the part of the grid where the drawing goes, with padding around it (often 2 units on each side). The padding keeps icons from touching their neighbors or the edge of a button.",
        "**[[keyline-shape|Keyline shapes]]** are guide shapes inside the live area: a circle, a square, an upright rectangle and a wide rectangle. A round icon uses the circle; a boxy icon uses the square. This keeps icons of different shapes looking the same size."
      ]},
      "The Design Lab has this grid as a starting page: **Icon grid (24 units)**. Its pink line marks the live area, and its blue lines are the keyline shapes. Lessons 2 and 3 used it for the café cup and the clock, and Your turn 3 in this lesson uses it again."
    ]},
    {h:"Why a circle is drawn bigger", body:[
      "Draw a circle and a square of exactly the same height. The circle looks **smaller**, because it has less area near its top, bottom and sides. Pointed shapes such as triangles look even smaller.",
      {fig:'<svg viewBox="0 0 340 150"><path class="d-soft" d="M10 30 H330 M10 110 H330" stroke-width="1" stroke-dasharray="4 4"/><rect class="d-inkf" x="20" y="30" width="80" height="80"/><circle class="d-inkf" cx="160" cy="70" r="40"/><circle class="d-inkf" cx="270" cy="70" r="44"/><text x="60" y="136" text-anchor="middle" class="s">square</text><text x="160" y="136" text-anchor="middle" class="s">same height</text><text x="270" y="136" text-anchor="middle" class="s">a little bigger</text></svg>', alt:"Between two dashed lines, a black square fits exactly. A circle of the same height looks smaller than the square. A third circle goes slightly past both dashed lines and looks the same size as the square.", cap:"The middle circle is exactly as tall as the square but looks smaller. The right circle overshoots the lines a little and looks equal."},
      "So designers let round and pointed shapes go a little past the lines: an **[[optical-overshoot|overshoot]]**. Unit 5 showed the same trick in letters: an O dips a little below the baseline so that it looks the same height as an H. In an icon set, the keyline circle is a little bigger than the keyline square for this reason.",
      {key:"Make icons look the same size, not measure the same size."}
    ]},
    {h:"Line or solid, and one stroke", body:[
      "Icons come in two main styles:",
      {list:[
        "**[[line-icon|Line icons]]** (outline icons) are drawn with strokes. They look light and open, and they suit text-heavy screens.",
        "**[[solid-icon|Solid icons]]** (filled icons) are drawn as filled shapes. They are bolder and easier to see when small or from far away, which is why public signs are usually solid."
      ]},
      "Choose one style for a set. Some apps use both on purpose, with one clear rule: an outline icon for a tab that is not selected and the solid version for the selected tab. That is consistency too, because the rule is the same everywhere.",
      "For line icons, keep one **[[stroke-weight|stroke weight]]** (line thickness). A good starting point is to match the weight of the text beside the icons: regular text with regular-weight lines, bold labels with heavier lines.",
      {warn:"The Design Lab’s ＋ Symbol set mixes styles. **Line** symbols: the four arrows, Check mark, Cross, Plus, Clock, Book, Bicycle and Globe. Most others, such as House, Heart, Person, Cup and Information, are **solid**, and a few mix both. Choose from one group for one set."}
    ]},
    {h:"Audit a mixed set", body:[
      {h:"Your turn 1"},
      "This set of six icons was put together from different places. For each icon, write what breaks the family rules. Then decide on one set of rules that would fix it.",
      {fig:'<svg viewBox="0 0 340 196"><g><path class="d-ink" d="M30 60 L55 38 L80 60 M36 56 V82 H74 V56" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><text x="55" y="104" text-anchor="middle" font-weight="bold">1</text></g><g><circle class="d-ink" cx="170" cy="58" r="22" stroke-width="1.5"/><path class="d-ink" d="M170 44 V58 L180 64" stroke-width="1.5"/><text x="170" y="104" text-anchor="middle" font-weight="bold">2</text></g><g><path class="d-inkf" d="M262 36 H306 V78 H262 Z"/><path class="d-panel" d="M262 36 L284 58 L306 36" stroke-width="3"/><text x="284" y="104" text-anchor="middle" font-weight="bold">3</text></g><g><path class="d-ink" d="M30 150 H74 M58 134 L74 150 L58 166" stroke-width="7" stroke-linejoin="miter" stroke-linecap="butt"/><text x="55" y="186" text-anchor="middle" font-weight="bold">4</text></g><g><path class="d-gold" d="M150 160 L170 132 L190 160 Z" stroke-width="2"/><path class="d-gold" d="M150 160 L170 168 L190 160" stroke-width="2"/><path class="d-gold" d="M170 132 L170 168" stroke-width="2"/><text x="170" y="186" text-anchor="middle" font-weight="bold">5</text></g><g><circle class="d-ink" cx="284" cy="150" r="8" stroke-width="4"/><path class="d-ink" d="M290 156 L298 164" stroke-width="4" stroke-linecap="round"/><text x="284" y="186" text-anchor="middle" font-weight="bold">6</text></g></svg>', alt:"Six icons. Icon 1 is an outline house with a thick round line. Icon 2 is a clock with a very thin line and square ends. Icon 3 is a solid envelope. Icon 4 is an arrow with a thick line, square ends and a sharp point. Icon 5 is a gold 3D pyramid. Icon 6 is a tiny magnifying glass with a thick round line.", cap:"Six icons from different sources. What breaks the family?"},
      "Answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {table:[["Icon","What breaks the rules"],["1 House","Nothing on its own: thick round line, full size. Use it as the model."],["2 Clock","A much thinner line, and square ends instead of round"],["3 Envelope","Solid, while the others are lines"],["4 Arrow","Square ends and a sharp corner, while 1 and 6 are round"],["5 Pyramid","3D view, a different color, and a thin line"],["6 Magnifier","Far too small for the grid: it doesn’t use the live area"]]},
      {ex:"Rules for the fixed set:\n• a 24-unit grid with 2 units of padding\n• line icons only, with a 2-unit stroke\n• round caps and joins\n• one color\n• a flat front or side view\n• each icon fills its keyline shape", label:"One set of rules that fixes it"},
      "Icon 1 already follows these rules. Redraw the others to match it."
    ]},
    {h:"Same view, same detail, same idea", body:[
      "Three quieter rules matter as much as the lines:",
      {list:[
        "**View.** Draw everything flat, from the front or the side. One icon in 3D makes the rest look unfinished.",
        "**Detail.** Keep the number of parts similar. A detailed camera next to a three-line menu icon looks like two sets.",
        "**Metaphors.** Keep the kind of idea the same. If “save” is a down arrow into a tray, then “upload” can be an up arrow out of a tray, not a picture of a cloud with a rocket."
      ]},
      "Two habits make sets travel better between cultures. Avoid **hand gestures** in icons: a thumbs-up or an OK sign is friendly in some places and rude in others. Avoid **words and letters** inside icons, because they need translating."
    ]},
    {h:"A consistent set in the lab", body:[
      {h:"Your turn 2"},
      {lab:"design", tool:"poster", task:"d1u9-l8-s2", start:"poster-blank", textLabel:"Your brief", t:"Your turn 2: a consistent set of four",
       prompt:"Make a row of four symbols for a community center app, all from the lab’s line symbols, with the same size, color and spacing, and a label under each. Then test a fifth symbol against your set.",
       text:"**A consistent set of four.**\n\n1. Under **Page and grid**, set **Format** to **Square post** and **Columns** to **4**. Make sure **Grid** is on.\n2. Add four symbols, one per column, all from the lab’s **line** symbols: **Clock** (Opening hours), **Book** (Library), **Bicycle** (Bike parking) and **Globe** (Languages).\n3. Give them all the same **Size** and the same color, and line them up across, each centered in its column.\n4. Add a label under each, in one typeface, size and color.\n5. Now add a fifth symbol below the row: **Calendar**, for “Events”. Look at it next to the four. Does it fit the family? Write one sentence about what is different. Save.",
       rubric:["All four symbols are line symbols","They are the same size and color","They are evenly spaced and lined up","The labels use one typeface, size and color","I wrote what makes the Calendar symbol different"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Page: Square post, Columns 4, Grid on.\nSymbols: Clock, Book, Bicycle, Globe, each Size 150, all #1E2A44, centered in columns 1–4 at the same height.\nLabels: “Opening hours”, “Library”, “Bike parking”, “Languages”, Inter 500, 30 px (at 34 px “Opening hours” wraps onto two lines), centered 30 px under each symbol.\nCalendar: it has a solid frame with a thick band across the top and small solid squares for the days, while the four others are only lines. It looks heavier. To keep the family, I would draw my own calendar from lines only, or pick a different line symbol, such as Plus for “Add an event”.", label:"Model answer to Your turn 2"},
      "Seeing why the calendar doesn’t fit is the skill. Most people feel the difference before they can name it; now you can name it: style (solid parts) and weight."
    ]},
    {h:"Draw a set of three", body:[
      {h:"Your turn 3"},
      "Draw a set of **three** line icons for one topic: a **house**, a **cup** and a **bell**, or three of your own. Use one of two ways: the Design Lab’s icon grid, or ibisPaint X (described in the next part). Both use the same rules.",
      {lab:"design", tool:"poster", task:"d1u9-l8-s3", start:"icon-grid", textLabel:"Your brief", t:"Your turn 3: a set of three on the icon grid",
       prompt:"Draw three line icons, one at a time, on the 24-unit icon grid, with one stroke weight, round ends and one color. Save each one as a version, then compare two of them.",
       text:"**A set of three line icons.**\n\nThe lab opens the **Icon grid (24 units)**: 24 × 24 units, each 20 px. Make sure **Grid** is on. Draw a **house**, a **cup** and a **bell**, one at a time.\n\n**The rules for the set:**\n- Use only **Lines** and **Arcs**, plus a small **Circle** for a dot if you need one.\n- Every Line and Arc has **Thickness 40** (2 units) and round ends.\n- One dark color for everything.\n- Each icon stays inside the pink line and fills its blue keyline shape: the square for the house, the circle or the upright rectangle for the bell.\n\n1. Draw the house. Save, and name the version “House”.\n2. Delete the shapes you don’t need and draw the cup. Save it as “Cup”.\n3. Do the same for the bell. Save it as “Bell”.\n4. Under your saved versions, use **Compare with…** to look at two of your icons. Do they look like one family?",
       rubric:["Every Line and Arc has Thickness 40 and round ends","Everything is one color","Each icon stays inside the pink line and fills about the same space","All three are flat, seen from the front or the side","I saved three versions and compared two of them"]},
      "What to check is after the next part."
    ]},
    {h:"The same set in ibisPaint X", body:[
      "If you prefer to draw by hand, use **ibisPaint X** instead of the lab. If your version of the app looks different, use its help.",
      {ol:[
        "Open the Design Lab’s icon grid with **Grid** on and take a screenshot. That is your guide. (Or draw a square of 24 × 24 small squares on squared paper, with a 2-square margin, and photograph it.)",
        "In ibisPaint X, start a square canvas, import the guide, and lower its layer’s opacity to about 30%. Add a new layer above it.",
        "Choose a hard round brush. Set its width so the line is about **2 grid squares** thick. Don’t change it again.",
        "Draw each icon inside the margin, with simple shapes (lesson 2). Use the ruler tools for straight lines and circles. Keep round line ends. Draw the three icons on three copies of the guide, or one after another, saving each.",
        "Hide the guide layer and save a PNG of each. Look at the three icons small, side by side."
      ]},
      "No app? Draw on squared paper with one thick marker. One marker gives you one stroke weight for free. On Windows or Mac, ibisPaint X’s free mode lasts one hour a day; Krita is free with no time limit.",
      "What to check is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Cup on the icon grid, all Thickness 40 with round ends, #1E2A44:\n• sides: two ↕ Lines, Length 200, at X 80, Y 140 and X 280, Y 140\n• bottom: a ↔ Line, Length 240, at X 80, Y 300\n• handle: an Arc, 160 × 80, Angle 90°, at X 260, Y 180; its ends touch the right side\nHouse: two ↕ Lines for the walls, a ↔ Line for the floor, and two Lines turned 45° and −45° for the roof, meeting at the top.\nBell: an Arc for the top, two ↕ Lines for the sides, a ↔ Line for the rim and a small Circle under it.", label:"Model for the lab route"},
      "**Check your set against the family rules:**",
      {list:["All lines are the same thickness, including small details","All three icons fill about the same space inside the margin; the round bell may go slightly past the line","All line ends are round","All are seen from the front or the side, flat","They have about the same amount of detail"]},
      "A common result: the cup is drawn smaller than the house because it is a “small” object in real life. In an icon set, everything is drawn at the same size, whatever its size in the world."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Icons from several sets mixed together","One set, or redraw to one set of rules"],["Different line thicknesses","One stroke weight for the whole set"],["Measuring icons instead of looking at them","Let round and pointed shapes overshoot a little"],["Small objects drawn small","Every icon fills the live area"],["Gestures and words inside icons","Neutral objects and no text"]]}
    ]},
    {h:"Key words", body:[
      {terms:["icon-system","icon-grid","live-area","keyline-shape","optical-overshoot"]}
    ]},
    {h:"More key words", body:[
      {terms:["line-icon","solid-icon","stroke-weight","similarity-principle","design-repetition"]}
    ]}
   ],
   try:[
    {id:"d1u9-l8-x1", after:0, type:"mcq", q:"Which Gestalt principle explains why a consistent icon set looks like one group?", options:[
      {t:"Similarity", ok:true, why:"Things that look alike are seen as belonging together."},
      {t:"Closure", why:"Closure is about filling in missing parts of a shape."},
      {t:"Common fate", why:"That is about things moving together."},
      {t:"Figure–ground, because the icons stand out from the screen behind them", why:"Figure–ground separates objects from the background, not groups from each other."}
    ]},
    {id:"d1u9-l8-x2", after:1, type:"mcq", q:"What is the live area of an icon grid for?", options:[
      {t:"It leaves padding around the drawing", ok:true, why:"The drawing goes inside it; the padding stays empty."},
      {t:"It marks the part of an icon that moves in an animation", why:"Live refers to the drawing area, not to motion."},
      {t:"It shows where the text label goes", why:"Labels go outside the icon."},
      {t:"It is the part that is colored", why:"Color can be anywhere in the drawing."}
    ]},
    {id:"d1u9-l8-x3", after:2, type:"mcq", fig:'<svg viewBox="0 0 340 120"><path class="d-soft" d="M10 20 H330 M10 100 H330" stroke-width="1" stroke-dasharray="4 4"/><rect class="d-inkf" x="40" y="20" width="80" height="80"/><circle class="d-inkf" cx="210" cy="60" r="40"/><text x="80" y="116" text-anchor="middle" class="s">square</text><text x="210" y="116" text-anchor="middle" class="s">circle</text></svg>', alt:"A square and a circle, both exactly as tall as the space between two dashed lines. The circle looks smaller.", q:"The circle and the square are exactly the same height. What should an icon designer do so they look equal?", options:[
      {t:"Make the circle a little bigger", ok:true, why:"Round shapes need an overshoot to look the same size."},
      {t:"Make the square a little bigger", why:"The square already looks bigger."},
      {t:"Nothing, because shapes that measure the same will always look the same size", why:"The eye judges by area near the edges, so they don’t look equal."},
      {t:"Make the circle a darker color", why:"Color doesn’t fix the size difference."}
    ]},
    {id:"d1u9-l8-x4", after:3, type:"sort", q:"Sort these Design Lab symbols by style.", buckets:["Line symbols","Solid symbols"], items:[
      {t:"Clock", b:0, why:"It is drawn with strokes."},
      {t:"Heart", b:1, why:"It is a filled shape."},
      {t:"Globe", b:0, why:"It is drawn with strokes."},
      {t:"House", b:1, why:"It is a filled shape."},
      {t:"Check mark", b:0, why:"It is drawn with a single stroke."},
      {t:"Person", b:1, why:"Its head and body are filled shapes."}
    ]},
    {id:"d1u9-l8-x5", after:3, type:"mcq", q:"A tab bar shows outline icons, and the selected tab’s icon is solid. Is the set inconsistent?", options:[
      {t:"No: it follows one clear rule everywhere (solid means selected)", ok:true, why:"Consistency means the same rule everywhere, and here the rule carries meaning."},
      {t:"Yes: a set must never mix line and solid icons for any reason", why:"Mixing by a clear rule is a common, consistent pattern."},
      {t:"Yes: selected icons should be bigger instead", why:"Size changes can shift the layout; solid fill is a common signal."},
      {t:"No, because users never notice icons", why:"Users do notice; the point is that the rule is consistent."}
    ]},
    {id:"d1u9-l8-x6", after:5, type:"mcq", fig:'<svg viewBox="0 0 340 110"><path class="d-ink" d="M30 60 L50 42 L70 60 M36 56 V80 H64 V56" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><circle class="d-ink" cx="130" cy="60" r="18" stroke-width="4"/><path class="d-ink" d="M130 50 V60 L138 66" stroke-width="4" stroke-linecap="round"/><path class="d-ink" d="M196 48 H236 V78 H196 Z M196 48 L216 64 L236 48" stroke-width="4" stroke-linejoin="round"/><circle class="d-ink" cx="294" cy="60" r="18" stroke-width="1.5"/><path class="d-ink" d="M286 66 Q294 74 302 66" stroke-width="1.5"/><circle class="d-inkf" cx="288" cy="55" r="2"/><circle class="d-inkf" cx="300" cy="55" r="2"/><text x="50" y="104" text-anchor="middle" class="s">1</text><text x="130" y="104" text-anchor="middle" class="s">2</text><text x="216" y="104" text-anchor="middle" class="s">3</text><text x="294" y="104" text-anchor="middle" class="s">4</text></svg>', alt:"Four line icons: 1 a house, 2 a clock, 3 an envelope, all with the same thick line; 4 a smiling face with a much thinner line.", q:"Which icon breaks the family?", options:[
      {t:"4, because its line is much thinner", ok:true, why:"A set should use one stroke weight, and this line is much thinner than the others."},
      {t:"1, because houses are bigger than clocks", why:"Icons are drawn at the same size whatever their real size."},
      {t:"3, because envelopes are rectangles", why:"Different shapes are fine; the keyline shapes handle that."},
      {t:"2, because it shows a time", why:"Meaning doesn’t break the style."}
    ]},
    {id:"d1u9-l8-x7", after:6, type:"mcq", q:"Why should icons for an international app avoid hand gestures, such as a thumbs-up?", options:[
      {t:"Gestures mean different things in different places", ok:true, why:"Gesture meanings vary between cultures."},
      {t:"Hands are too hard to draw", why:"The reason is meaning, not difficulty."},
      {t:"Gestures always need color", why:"Color isn’t the issue."},
      {t:"App stores don’t allow pictures of hands or fingers in any app icons", why:"There is no such general rule."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Audit an app", how:["Open an app you use and look at its main icons together.","Do they share one stroke weight, one style and one size? Find one that breaks the family, if any."]},
     {t:"Signs in one place", how:["In a building you visit (a clinic, a school, a store), look at its signs together.","Do they look like one system? What would make them match better?"]},
     {t:"Reflect", how:["Which rule was easiest to see, and which was hardest?","Did drawing with one brush size make your set look more consistent?"]}
   ], proof:"Your audit of the six icons with a set of rules, a saved set of four in the lab, and three icons drawn on the lab’s icon grid or in ibisPaint X."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.3 “Compositional Principles — Strategies for Arranging Things Better”", note:"Optional. Read the parts on repetition and similarity: the principles behind a consistent set."}],
   sources:[
     {t:"Google Material Design 2: System icons (grid, live area and keyline shapes)", url:"https://m2.material.io/design/iconography/system-icons.html"},
     {t:"AIGA: Symbol signs", url:"https://www.aiga.org/resources/symbol-signs"}
   ]
  },
  /* ===================== LESSON 9 · Accessible graphics ===================== */
  {id:"d1u9-l9", title:"Accessible graphics", minutes:75,
   hook:{q:"A website’s search button shows only a magnifying glass. A blind user’s screen reader reaches it. If the designer added nothing else, what will it probably say?", options:["Something unhelpful, such as “button” or a file name","“Search”, because screen readers recognize pictures","Nothing at all, because screen readers skip every button"], answer:0,
     reveal:"**Something unhelpful.** A screen reader can’t see the picture. It reads the text the designer gave the button, and if there is none, the user hears “button” or a file name such as “icon-07.svg”. A single word, “Search”, fixes it. This lesson is about making icons, diagrams, maps and charts work for everyone, including people who can’t see them, can’t tell some colors apart, or see them small."},
   goals:[
     "Decide whether a graphic is informative, functional or decorative, and write alt text for it",
     "Write a short and a long description for a complex graphic",
     "Check symbol contrast (3 : 1) and never rely on color alone",
     "Make icon buttons big enough and labeled"
   ],
   learn:[
    {h:"Graphics for everyone", body:[
      {lead:"An accessible graphic gives its message to every reader, whatever their eyes, screen or situation."},
      "Think about who uses your graphic: people who are blind and use a [[screen-reader|screen reader]]; people with low vision who zoom in; people with [[color-vision-deficiency|color vision deficiency]]; older readers; people reading a phone in bright sun. Unit 1 said that accessibility is part of good design from day one. For graphics, the web standard [[wcag|WCAG 2.2]] has clear rules that are useful for print too:",
      {table:[["Rule (WCAG 2.2)","What it asks"],["1.1.1 Non-text content","Every meaningful image has a text alternative"],["1.4.1 Use of color","Color is never the only way to show information"],["1.4.3 Contrast (minimum)","Text has at least 4.5 : 1 contrast (3 : 1 for large text)"],["1.4.11 Non-text contrast","Icons and the parts of graphics that people need have at least 3 : 1"],["2.5.8 Target size (minimum)","Things to tap are at least 24 × 24 CSS pixels, or have enough space around them"]]},
      "Unit 4 taught [[contrast-ratio|contrast ratios]] and [[non-text-contrast|non-text contrast]]. This lesson applies them to icons, diagrams and maps."
    ]},
    {h:"Informative, functional or decorative?", body:[
      "The W3C’s guide to images sorts them by their job. The job decides what the text alternative says.",
      {table:[["Kind and example","Text alternative"],["Informative: a diagram of how to rent a bike","What it means: the steps"],["[[functional-image|Functional]]: a magnifying glass on a search button","What it does: “Search”"],["[[decorative-image|Decorative]]: a wavy line between sections","Empty alt, so screen readers skip it"]]},
      "[[alt-text|Alt text]] is the short text alternative. Digital Foundations introduced it; here are the rules for graphics:",
      {list:[
        "Describe the **meaning**, not the look: “Bike parking”, not “a black bicycle icon”.",
        "For a button, name the **action**: “Download the schedule”, not “arrow into a tray”.",
        "Don’t start with “image of” or “picture of”. Screen readers already say it is an image.",
        "If a visible label already says it (“Bike parking” under the icon), the icon can be decorative, so the words aren’t read twice."
      ]},
      "A button’s text alternative is its **[[accessible-name|accessible name]]**: what assistive technology reads for it. Every icon button needs one."
    ]},
    {h:"Complex graphics: diagrams, maps and charts", body:[
      "A diagram, map or chart holds too much for a few words. The W3C’s advice for complex images is a two-part alternative:",
      {list:[
        "A **short alt text** that names the graphic and its main point: “Diagram: renting a bike in three steps.”",
        "A **[[long-description|long description]]** nearby, in the page text, a caption or a linked page, with the details: the steps, the numbers, the routes."
      ]},
      {ex:"Short: Isotype chart of how 34 visitors came to the library on Saturday; most came by bus.\nLong: 14 visitors came by bus, 12 walked and 8 came by bike. Each symbol stands for 2 visitors. Source: library door count, one Saturday in May.", label:"A short and a long description"},
      "For charts, a small table of the data is often the best long description. Data Literacy explains this in {{annotation-charts|Titles, annotation and accessible charts}}. For maps, give the route in words too: “From the gate, take the right-hand path; the café is the second building.”"
    ]},
    {h:"Write four text alternatives", body:[
      {h:"Your turn 1"},
      "Write the text alternative for each graphic. If it is decorative, write “empty alt” and why. If it is complex, write a short alt text and a long description.",
      {ol:[
        "The **three-step bike diagram** from lesson 4 (Scan the code, Wait for the green light, Pull the bike out).",
        "A **wavy line** under a heading on a café’s menu page.",
        "A **gear icon button** in an app that opens the settings.",
        "The **Isotype chart** from lesson 7: bus 14, walk 12, bike 8; each symbol = 2 visitors."
      ]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"1. Short: “How to rent a bike: 3 steps.” Long: “1. Scan the code on the dock with your phone. 2. Wait for the green light. 3. Pull the bike out.” (If these words are already printed as labels on the page, the short alt is enough.)\n2. Empty alt. It is decoration and says nothing the text doesn’t.\n3. “Settings”. It is a button, so name the action, not the gear.\n4. Short: “Chart: how 34 visitors came to the library on Saturday; most came by bus.” Long: “Bus 14, walk 12, bike 8. Each symbol stands for 2 visitors. Source: library door count, one Saturday in May.”", label:"Models for Your turn 1"},
      "If you wrote “a gear icon” for number 3, you described the look. A blind user doesn’t need to know it is a gear; they need to know it opens the settings."
    ]},
    {h:"Contrast for symbols and shapes", body:[
      "Icons, map lines, arrows and chart bars must be easy to see against what is behind them. WCAG’s **non-text contrast** rule asks for at least **3 : 1** for the parts people need. Text, including the labels in a graphic, needs **4.5 : 1** (3 : 1 if it is large).",
      "In the Design Lab’s Poster Desk, select a symbol and look under its color. It shows, for example, **✓ Contrast with what’s behind it: 5.07 : 1 (passes: symbols need 3 : 1)**. If it shows ⚠, choose a darker or lighter color.",
      {list:[
        "Gray #777777 on white is **4.48 : 1**: fine for a symbol (above 3 : 1), just under the 4.5 : 1 that small text needs.",
        "Yellow and light orange on white usually fail, even for symbols. Put them on a dark background, or add a dark outline.",
        "**Thin lines** are hard to see even with good contrast. Make strokes heavier for small sizes and for print read from far away."
      ]},
      {tip:"Contrast is checked against what is directly behind the graphic. A white icon on a photo may pass on the dark part and fail on the sky."}
    ]},
    {h:"Don’t rely on color alone", body:[
      "Among people with Northern European ancestry, about 1 in 12 men and 1 in 200 women have some form of color vision deficiency (Unit 4). For them, a red dot and a green dot can look almost the same. WCAG rule 1.4.1 says color must never be the only way to show information.",
      {fig:'<svg viewBox="0 0 340 196"><text x="10" y="18" font-weight="bold">A: color only</text><circle class="d-sage" cx="30" cy="44" r="9" stroke-width="2"/><text x="48" y="49">Bus 12</text><circle class="d-gold" cx="30" cy="70" r="9" stroke-width="2"/><text x="48" y="75">Bus 7</text><circle class="d-rose" cx="30" cy="96" r="9" stroke-width="2"/><text x="48" y="101">Bus 3</text><text x="180" y="18" font-weight="bold">B: shape and word too</text><path class="d-sage" d="M192 44 L198 50 L210 38" stroke-width="3" fill="none" stroke-linecap="round"/><text x="218" y="49">Bus 12 · on time</text><path class="d-gold" d="M200 62 L210 78 H190 Z" stroke-width="2"/><text x="218" y="75">Bus 7 · delayed</text><path class="d-rose" d="M193 89 L207 103 M207 89 L193 103" stroke-width="3" stroke-linecap="round"/><text x="218" y="101">Bus 3 · cancelled</text><text x="10" y="140" class="s">In A, someone who can’t tell red from green</text><text x="10" y="158" class="s">can’t tell which bus is cancelled.</text><text x="10" y="180" class="s">In B, the shape and the word carry it too.</text></svg>', alt:"Two status lists for three buses. In A, each bus has only a colored dot: green, gold and pink. In B, each bus has a check mark, a warning triangle or a cross, and the words on time, delayed or cancelled.", cap:"Give every color a second signal: a shape, a pattern, a label or a position."},
      "Designers call this **redundant coding**: the same information shown in two ways. On maps, give lines names or numbers as well as colors. In charts, use [[direct-label|direct labels]] instead of a color legend. To test, look at your graphic in grayscale, or with the Color Studio’s color-vision simulator."
    ]},
    {h:"A status board that everyone can read", body:[
      {h:"Your turn 2"},
      {lab:"design", tool:"poster", task:"d1u9-l9-s2", start:"poster-blank", textLabel:"Your brief", t:"Your turn 2: an accessible status board",
       prompt:"Make a bus status board where each status has a symbol and a word as well as a color, and every symbol and every line of text passes its contrast check.",
       text:"**An accessible status board.**\n\nA station shows today’s bus services on a screen:\n\n- **Bus 12:** on time\n- **Bus 7:** delayed 15 minutes\n- **Bus 3:** cancelled\n\n1. Under **Page and grid**, set **Format** to **Square post**. Keep a white or very light background. Make sure **Grid** is on.\n2. Add a title: “Buses today”.\n3. For each bus, make one row: a symbol (**Check mark** for on time, **Warning** for delayed, **Cross** for cancelled), the bus number in bold, and the status in words.\n4. Give each status its own color. The **Basic colors** palette has no green or red dark enough, and bright greens and oranges fail on white. So select each symbol, open **Custom color** and type its code in the hex box: green **#1B7F3B** for on time, dark orange **#B45309** for delayed, red **#C62828** for cancelled. Then read each symbol’s contrast: it must show **✓** (3 : 1 or more). Select each line of text too: it must pass AA.\n5. Tap **Squint test**: can you still tell the three rows apart by shape? Save.",
       rubric:["Each status has a symbol and words as well as a color","Every symbol shows ✓ for contrast (3 : 1 or more)","Every line of text passes AA","The three symbols have different shapes","The rows line up and use one typeface"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Background: #FFFFFF. Title “Buses today”, Inter 700, 72 px, #1E2A44.\nRow 1: Check mark, Size 110, #1B7F3B (5.07 : 1 ✓); “Bus 12” Inter 700, 56 px; “on time” Inter 400, 56 px, #1E2A44.\nRow 2: Warning, Size 110, #B45309 (5.02 : 1 ✓); “Bus 7”; “delayed 15 minutes”.\nRow 3: Cross, Size 110, #C62828 (5.62 : 1 ✓); “Bus 3”; “cancelled”.\nAll text #1E2A44 (14.29 : 1). Rows 140 px apart, symbols in column 1, words starting in column 2.", label:"Model answer to Your turn 2"},
      "The status words are dark, not colored, so they pass easily and stay readable. Only the symbols carry the color, and even without color their shapes (check, triangle, cross) tell the three rows apart."
    ]},
    {h:"Big enough to see and tap", body:[
      "Icons that people tap must be big enough for fingers, including shaky or large ones. WCAG 2.2 rule 2.5.8 asks for targets of at least **24 × 24 CSS pixels**, or enough space around smaller ones. Platform guides ask for more: Apple suggests at least 44 × 44 points, and Google’s Material Design 48 × 48 dp. The icon can be small inside a bigger tap area.",
      {list:[
        "Keep a **visible label** with icon buttons where you can (lesson 1). It helps people who don’t know the icon, people with memory difficulties, and screen-reader users.",
        "If an icon has a visible label, the accessible name should **include the same words**, so people who use voice control can say what they see.",
        "In print, size pictograms for the reading distance, as Unit 6 did for text: a sign read from 5 meters needs much larger symbols than a flyer."
      ]}
    ]},
    {h:"Test one of your graphics", body:[
      {h:"Your turn 3"},
      "Choose one graphic you made in this unit: the sign strip, the three-step diagram, the directional sign or the Isotype chart. Run four tests and write down what you find.",
      {ol:[
        "**Grayscale:** export it as a PNG and view it in gray (many phones have a grayscale or color filter setting under accessibility; or use a photo editor’s black-and-white filter). Is anything lost?",
        "**Contrast:** in the lab, select each symbol and each text block. Do all show ✓?",
        "**Words only:** write its alt text and long description, and read them to someone who can’t see the graphic. Can they repeat the main point?",
        "**Size:** look at it on a phone at arm’s length. Are the symbols and labels still clear?"
      ]},
      "Then fix one problem you found and save the new version. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Graphic: my directional sign from lesson 5.\nGrayscale: fine; light text on a dark background.\nContrast: all ✓, 12.67 : 1.\nWords only: my listener understood “Stage straight ahead, food and information to the right, bus to the left”.\nSize: at arm’s length, the names were fine but the symbols looked small next to the arrows.\nFix: symbols from Size 110 to 130.", label:"Model answer to Your turn 3"},
      "Most people find at least one problem. The words-only test surprises many: it shows quickly whether a graphic has one clear message."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Alt text that describes the look (“gear icon”)","Describe the meaning or action (“Settings”)"],["Alt text for pure decoration","Empty alt"],["A complex chart with only “chart”","A short alt text plus a long description or a table"],["Red and green dots only","Add shapes, words or patterns"],["Pale icons and thin lines","At least 3 : 1 and strokes heavy enough to see"],["Tiny icon buttons with no label","At least 24 × 24 px, with a visible label"]]}
    ]},
    {h:"Key words", body:[
      {terms:["alt-text","decorative-image","functional-image","accessible-name","long-description"]}
    ]},
    {h:"More key words", body:[
      {terms:["non-text-contrast","contrast-ratio","color-vision-deficiency","target-size","screen-reader"]},
      "Read more: the [W3C WAI images tutorial](https://www.w3.org/WAI/tutorials/images/), with a decision tree for alt text."
    ]}
   ],
   try:[
    {id:"d1u9-l9-x1", after:1, type:"sort", q:"Informative, functional or decorative?", buckets:["Informative","Functional","Decorative"], items:[
      {t:"A map of a park’s paths on a website", b:0, why:"It carries information people need."},
      {t:"A trash-can icon that deletes a message", b:1, why:"It is a button; name the action."},
      {t:"A pattern of leaves behind a heading", b:2, why:"It adds mood, not information."},
      {t:"A diagram of how to fold a towel", b:0, why:"It explains a process."},
      {t:"A printer icon that prints the page", b:1, why:"It does something when tapped."}
    ]},
    {id:"d1u9-l9-x2", after:1, type:"mcq", q:"A share button shows an arrow coming out of a box. What is the best alt text?", options:[
      {t:"Share", ok:true, why:"For a functional image, name the action."},
      {t:"Image of an arrow coming out of a box", why:"It describes the look, and “image of” is repeated by the screen reader anyway."},
      {t:"Arrow", why:"It doesn’t say what the button does."},
      {t:"Leave it empty", why:"Then the button has no name at all."}
    ]},
    {id:"d1u9-l9-x3", after:2, type:"mcq", q:"What does the W3C suggest for a complex image, such as a detailed chart?", options:[
      {t:"Short alt text plus a long description", ok:true, why:"The short text names it and its point; the long one gives the details."},
      {t:"Alt text of at least 500 words, so that no detail of the chart is left out", why:"Long text belongs in a description on the page, not in the alt."},
      {t:"No text, because charts can’t be described", why:"Charts can be described, often with a data table."},
      {t:"Only a title above the chart", why:"A title alone leaves out the data."}
    ]},
    {id:"d1u9-l9-x4", after:5, type:"mcq", q:"A gray symbol on white has a contrast of 4.48 : 1. What does WCAG 2.2 say?", options:[
      {t:"It passes for a symbol, not for small text", ok:true, why:"Symbols and graphics need 3 : 1; normal-size text needs 4.5 : 1."},
      {t:"It fails for everything", why:"3 : 1 is enough for symbols."},
      {t:"It passes for everything, because 4.48 is close enough to the 4.5 that text needs", why:"The check uses the exact value: 4.48 is below 4.5."},
      {t:"Contrast rules don’t apply to symbols", why:"Rule 1.4.11 covers icons and graphics."}
    ]},
    {id:"d1u9-l9-x5", after:6, type:"mcq", fig:'<svg viewBox="0 0 340 110"><text x="10" y="18" font-weight="bold">A</text><circle class="d-sage" cx="30" cy="46" r="9" stroke-width="2"/><text x="48" y="51">Room 1</text><circle class="d-rose" cx="30" cy="76" r="9" stroke-width="2"/><text x="48" y="81">Room 2</text><text x="180" y="18" font-weight="bold">B</text><circle class="d-sage" cx="200" cy="46" r="9" stroke-width="2"/><text x="218" y="51">Room 1 · free</text><circle class="d-rose" cx="200" cy="76" r="9" stroke-width="2"/><path class="d-ink" d="M194 70 L206 82 M206 70 L194 82" stroke-width="2"/><text x="218" y="81">Room 2 · busy</text></svg>', alt:"Two room lists. In A, Room 1 has a green dot and Room 2 a pink dot, with no words. In B, the dots have the words free and busy, and the busy dot also has a cross.", q:"Which version follows WCAG’s rule on use of color?", options:[
      {t:"A", why:"Only color shows which room is busy."},
      {t:"B", ok:true, why:"The words and the cross carry the meaning as well as the color."}
    ]},
    {id:"d1u9-l9-x6", after:9, type:"mcq", q:"What is WCAG 2.2’s minimum target size for things people tap or click?", options:[
      {t:"24 × 24 CSS pixels, or enough space around smaller targets", ok:true, why:"This is success criterion 2.5.8. Platform guides such as Apple’s and Google’s suggest more (44 and 48)."},
      {t:"10 × 10 CSS pixels", why:"That is far too small for most fingers."},
      {t:"There is no size rule in WCAG", why:"WCAG 2.2 added rule 2.5.8."},
      {t:"100 × 100 CSS pixels for every target on every screen", why:"That is much bigger than the rule asks."}
    ]},
    {id:"d1u9-l9-x7", after:1, type:"mcq", q:"An icon has the visible label “Bike parking” right under it. What should the icon’s alt text be?", options:[
      {t:"Empty, so the words aren’t read twice", ok:true, why:"The visible label already gives the meaning; the icon is decorative here."},
      {t:"Bike parking icon", why:"Then a screen reader says “bike parking” twice, once with “icon”."},
      {t:"A black bicycle on a white square", why:"That describes the look, and the meaning is already given."},
      {t:"Image", why:"That tells the listener nothing."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Listen to an app", how:["Turn on your phone’s screen reader (VoiceOver on iPhone, TalkBack on Android) for a few minutes, using the phone’s guide to turn it on and off.","Move through one app’s icon buttons. Which ones say something useful? Which say “button” or nothing clear?"]},
     {t:"Grayscale walk", how:["Turn on your phone’s grayscale filter for an hour (under accessibility, often in color filters).","Which apps or signs lost information without color?"]},
     {t:"Reflect", how:["Which test in Your turn 3 surprised you most?","What will you now do every time you make a graphic?"]}
   ], proof:"Four text alternatives, a saved accessible status board, and notes from four tests on one of your graphics."},
   read:[{book:"wilke", where:"Chapter 20, “Redundant coding” (Sections 20.1 “Designing legends with redundant coding” and 20.2 “Designing figures without legends”)", note:"Optional. How to show the same information with color and a second signal."}],
   sources:[
     {t:"W3C WAI: Images tutorial (informative, functional, decorative and complex images)", url:"https://www.w3.org/WAI/tutorials/images/"},
     {t:"W3C: Understanding WCAG 2.2, Success Criterion 1.4.11 Non-text Contrast", url:"https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast"},
     {t:"W3C: Understanding WCAG 2.2, Success Criterion 1.4.1 Use of Color", url:"https://www.w3.org/WAI/WCAG22/Understanding/use-of-color"},
     {t:"W3C: Understanding WCAG 2.2, Success Criterion 2.5.8 Target Size (Minimum)", url:"https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum"}
   ]
  },
  /* ===================== LESSON 10 · Practice ===================== */
  {id:"d1u9-l10", title:"Practice: an icon set and a one-page explainer", minutes:80,
   hook:{q:"You are about to make the community fridge explainer again. What should you decide first?", options:["The one message and the rules for the icon set","The colors of the title","Which symbols look the prettiest"], answer:0,
     reveal:"**The message and the rules.** A plan makes every later choice easier: which symbols, which style, which sizes. In this lesson you plan, make the final version of the explainer from lesson 1, compare the two, and test the new one with a reader."},
   goals:[
     "Plan an explainer: its message, its readers and the rules for its icon set",
     "Make a one-page explainer with a consistent set of icons",
     "Compare your starting and final versions and explain what changed",
     "Test the explainer with a reader and with the accessibility checks"
   ],
   learn:[
    {h:"Everything from this unit", body:[
      {lead:"You have learned the main tools of information graphics. Here they are on one page."},
      {table:[["Lesson","Check"],["1 Pictograms and icons","Each picture has a label; meanings were tested"],["2 Simple shapes","Few shapes, a strong silhouette, clear gaps"],["3 Vectors","Clean shapes that scale; one stroke"],["4 Diagrams","One message; labels next to parts; numbered steps"],["5 Wayfinding","Same names everywhere; arrows that point the right way"],["6 Infographics","Honest sizes; source and date"],["7 Isotype","More means more symbols, not bigger ones"],["8 Consistent sets","One grid, one stroke, one style"],["9 Accessibility","Text alternatives, 3 : 1 for symbols, never color alone"]]},
      "Not every check applies to every graphic. The explainer for the community fridge uses lessons 1, 2, 4, 8 and 9 most."
    ]},
    {h:"Plan the explainer", body:[
      {h:"Your turn 1"},
      "Write a short plan for the community fridge explainer from lesson 1. The text is the same: the title, the subtitle, four rules and a contact line. Remember that many users read little English.",
      {ol:[
        "**Message:** one sentence: after looking, a reader can …",
        "**Icon set rules:** line or solid? One color? One size? Which lab symbols, and will you build any from shapes?",
        "**Layout:** the page format, the number of grid columns, and where the rules go. Will you number the rules?",
        "**Hierarchy:** what is seen first, second and third?",
        "**Accessibility:** contrast targets, and the text alternative if the page goes online."
      ]},
      "A model plan is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Message: after looking, a reader knows what they may leave, what they may not leave, to check dates, and that the fridge is cleaned on Fridays.\nIcon set: solid style, one dark color, all the same size. Rule 1 Price tag (the label with the date), rule 2 Warning (no raw meat, fish or eggs), rule 3 Calendar (check the date), rule 4 People (volunteers clean on Fridays), contact Speech bubble. The Calendar has two short upright line pegs at the top, but it is mostly solid, so it fits.\nWeak pictures: the Price tag and the Warning are only loose associations, and lesson 1 showed that a lone Water drop is too open for “cleaning”. So every symbol gets its rule in words right beside it, and the key word of each rule is bold: “sealed and dated”, “No”, “Check the date”, “every Friday”.\nLayout: A4, 6 columns. Title and subtitle across the top. Four numbered rules as rows: a big number, a symbol in column 1, the words in columns 2–6. Contact line at the bottom.\nHierarchy: 1 title, 2 the four symbols and the rule words, 3 the contact line.\nAccessibility: symbols at least 3 : 1, text at least 4.5 : 1. Online: alt text “Community fridge rules” with the four rules as page text.", label:"Model plan"},
      "Notice that the model chooses symbols from the lab’s solid group, so the set looks like one family, and that it admits which pictures are weak and lets the words carry them. A line set would work just as well. The mistake is mixing them, as many starting versions did."
    ]},
    {h:"Make the explainer again", body:[
      "Now return to the task from the very start of this unit. Use your plan. The lab will show your starting version beside this one.",
      {h:"Your turn 2"},
      {lab:"design", tool:"poster", task:"d1u9-l1-s0-after", start:"poster-blank", textLabel:"Your brief", t:"Final task: a one-page explainer",
       prompt:"Make the community fridge explainer again, using your plan and what you learned in this unit. Put every rule on the page with a picture from one consistent set. Then save, and compare it with your starting version.",
       text:"**Final task: a one-page explainer.**\n\nThis is the same task as in lesson 1. A neighborhood group has put a community fridge outside its hall, and needs one A4 page for the fridge door. Many users read little English.\n\n**Title:** Community fridge\n\n**Subtitle:** Take what you need. Leave what you can.\n\n**Four rules:**\n1. Leave food that is sealed and has a date on it.\n2. No raw meat, fish or eggs.\n3. Check the date before you take something.\n4. Volunteers clean the shelves every Friday.\n\n**Contact:** Questions? Ask inside the hall, Monday to Friday, 9 a.m. to 5 p.m.\n\n**Ideas from this unit:** a picture with a word for each rule; one icon style, one stroke, one size and one color; simple shapes with clear gaps; numbered rules; labels next to their pictures; symbols at 3 : 1 or more and text at 4.5 : 1 or more. Make sure **Grid** is on.\n\n**A quicker start:** under **Start from a saved version…**, open your starting version from lesson 1 and improve it, so you don’t have to type the words again. Or start from the blank page. Don’t choose the “Plain explainer” starting page: it is about a different fridge.\n\nThe lab shows your starting version and this one together, so you can compare them.",
       rubric:["Every rule and the contact line are on my page","Each rule has a picture next to it","Someone could guess each rule from its picture and a few words","My pictures look like they belong to one set","The title is the first thing I notice","I saved my page in the lab"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {fig:'<svg viewBox="0 0 340 260"><rect class="d-panel" x="70" y="6" width="200" height="248" stroke-width="2"/><rect class="d-inkf" x="84" y="20" width="150" height="16"/><rect class="d-softf" x="84" y="42" width="120" height="7"/><g class="d-gold" stroke-width="1.5"><circle cx="106" cy="76" r="12"/><circle cx="106" cy="118" r="12"/><circle cx="106" cy="160" r="12"/><circle cx="106" cy="202" r="12"/></g><text x="88" y="81" class="s" font-weight="bold">1</text><text x="88" y="123" class="s" font-weight="bold">2</text><text x="88" y="165" class="s" font-weight="bold">3</text><text x="88" y="207" class="s" font-weight="bold">4</text><g class="d-softf"><rect x="126" y="70" width="120" height="6"/><rect x="126" y="80" width="80" height="6"/><rect x="126" y="112" width="110" height="6"/><rect x="126" y="154" width="120" height="6"/><rect x="126" y="164" width="60" height="6"/><rect x="126" y="196" width="116" height="6"/><rect x="126" y="206" width="70" height="6"/></g><path class="d-soft" d="M84 226 H256" stroke-width="1"/><circle class="d-gold" cx="98" cy="240" r="7" stroke-width="1.5"/><rect class="d-softf" x="112" y="236" width="120" height="6"/></svg>', alt:"A model A4 page. A heavy title bar and a lighter subtitle at the top. Four numbered rows, each with a round symbol on the left and two lines of text to its right, evenly spaced. A thin rule, then a small symbol and the contact line at the bottom.", cap:"A model layout: title first, four numbered rows with a symbol and words, the contact line last."},
      {ex:"Page: A4, 6 columns, margins 40 pt, Grid on.\nTitle: “Community fridge”, Inter 800, 48 pt, #1E2A44. Subtitle: Inter 400, 20 pt, under it.\nRules: four rows, 110 pt apart. In each row: the number (Inter 800, 28 pt) at the left margin; the symbol (Price tag, Warning, Calendar, People), Size 56, #1F5F5B (7.38 : 1 ✓); the rule in Inter 600, 18 pt, in columns 2–6, lined up at the same left edge.\nContact: a thin Line above it; Speech bubble, Size 28; “Questions? Ask inside the hall, Monday to Friday, 9 a.m. to 5 p.m.” Inter 400, 12 pt.\nSquint test: the title, then the four symbols, then the rest.", label:"Model answer to Your turn 2"},
      "Your page can look very different and be just as strong. Check it against the rubric and the table in the first part of this lesson."
    ]},
    {h:"Compare and test", body:[
      {h:"Your turn 3"},
      "Compare your two versions. Open the comparison in the Design Lab and drag the wipe slider, or export both and look at them side by side.",
      {ol:[
        "**Describe** each version: the pictures, their styles, their sizes, the layout.",
        "**Analyze** each version with the table in the first part of this lesson. Which checks does each pass?",
        "**Test:** show the final version to someone for ten seconds, then hide it. Ask them to tell you the four rules. If you can, ask someone who reads English as a second language.",
        "**Accessibility:** select each symbol and each text block in the lab. Do they all show ✓?",
        "**Write** four sentences: what changed most, why it is better, what your tester remembered, and what you would still improve."
      ]},
      "An example comparison is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Start: a star, a heart, a cup and a clock in four colors and sizes, the rules in one block of text, the title not much bigger than the rules. My tester remembered “something about food” and the Friday cleaning.\nFinal: one solid set in one color and size, numbered rows with the picture next to each rule, a clear title. My tester remembered all four rules after ten seconds.\nBiggest difference: one icon family and a picture next to each rule.\nStill to improve: the warning triangle says “careful”, not “no meat”. I would draw my own icon for rule 2 in Inkscape, in the same solid style.", label:"Example comparison from a learner"},
      "The last line of the example is a sign of real progress: seeing that a symbol is not quite right, and knowing how to fix it. Lessons 2, 3 and 8 give you the skills to draw your own."
    ]},
    {h:"Going further", body:[
      "If you want to keep practicing:",
      {list:[
        "**Draw a full icon set** of six to eight icons for one topic, such as a library, a sports club or a recipe site. Use a 24-unit grid: the Design Lab’s **Icon grid (24 units)**, with one icon per saved version, or **Inkscape** (free; it needs a computer), saving each icon as SVG.",
        "**Redesign a real notice** in your building or workplace with a picture for each point, and ask whether people follow it better.",
        "**Study the classics:** look at the AIGA/DOT symbols and at the Isotype collection at the University of Reading. Notice their rules."
      ]},
      "Unit 10 uses many of these skills for identity design: a logo is also a small picture that must work at every size."
    ]},
    {h:"Key words", body:[
      {terms:["pictogram","icon-system","explanatory-diagram","infographic","isotype","icon-grid","alt-text"]}
    ]}
   ],
   try:[
    {id:"d1u9-l10-x1", after:0, type:"match", q:"Match each problem to the lesson rule that fixes it.", pairs:[["An icon that people can’t name","Add a text label","Lesson 1 taught this."],["A coin drawn twice as wide for twice the money","Repeat the symbol instead","Lessons 6 and 7 taught this."],["A thin-line icon among thick-line icons","One stroke weight for the set","Lesson 8 taught this."],["Red and green dots with no words","Add a shape or a word","Lesson 9 taught this."]]},
    {id:"d1u9-l10-x2", after:2, type:"mcq", q:"A plan says: “line icons, one color, Size 60”. Which lab symbol breaks the plan?", options:[
      {t:"House, because it is a solid symbol", ok:true, why:"Clock, Book and Globe are line symbols; House is filled."},
      {t:"Clock, because clocks are round shapes", why:"Round is fine; Clock is a line symbol."},
      {t:"Book, because it has a line down the middle of its pages", why:"Book is a line symbol and fits."},
      {t:"Globe, because it is detailed", why:"Globe is a line symbol and fits."}
    ]},
    {id:"d1u9-l10-x3", after:2, type:"mcq", fig:'<svg viewBox="0 0 340 130"><text x="10" y="18" font-weight="bold">A</text><rect class="d-panel" x="10" y="24" width="150" height="100" rx="4" stroke-width="1.5"/><circle class="d-gold" cx="34" cy="48" r="9" stroke-width="1.5"/><rect class="d-softf" x="50" y="44" width="90" height="7"/><circle class="d-gold" cx="34" cy="74" r="9" stroke-width="1.5"/><rect class="d-softf" x="50" y="70" width="80" height="7"/><circle class="d-gold" cx="34" cy="100" r="9" stroke-width="1.5"/><rect class="d-softf" x="50" y="96" width="94" height="7"/><text x="180" y="18" font-weight="bold">B</text><rect class="d-panel" x="180" y="24" width="150" height="100" rx="4" stroke-width="1.5"/><rect class="d-softf" x="192" y="36" width="126" height="7"/><rect class="d-softf" x="192" y="48" width="126" height="7"/><rect class="d-softf" x="192" y="60" width="100" height="7"/><circle class="d-gold" cx="214" cy="96" r="9" stroke-width="1.5"/><circle class="d-gold" cx="254" cy="96" r="9" stroke-width="1.5"/><circle class="d-gold" cx="294" cy="96" r="9" stroke-width="1.5"/></svg>', alt:"Two pages with three rules. In A, each rule has its symbol right next to its line of text. In B, the three lines of text are together at the top and the three symbols are in a row at the bottom.", q:"Which layout helps readers link each picture to its rule?", options:[
      {t:"A", ok:true, why:"Each picture is next to its words: spatial contiguity from lesson 4."},
      {t:"B", why:"The reader has to match the symbols to the text lines by position."}
    ]},
    {id:"d1u9-l10-x4", after:4, type:"mcq", q:"Your tester remembers the title but not the rules. What is the best first change?", options:[
      {t:"Make the rules the clear second level", ok:true, why:"Hierarchy: the rules are the message, so they need the next level of attention."},
      {t:"Make the title even bigger so that people notice the page", why:"They already noticed the title; the rules need help."},
      {t:"Add more colors", why:"Color alone doesn’t fix hierarchy."},
      {t:"Remove the symbols", why:"The symbols help readers with little English."}
    ]},
    {id:"d1u9-l10-x5", after:4, type:"order", q:"Put these steps for making an explainer in a sensible order.", items:[
      {t:"Write the one message and think about the readers", why:"Everything else depends on it."},
      {t:"Choose the rules for the icon set", why:"Decide the style, stroke, size and color before you pick symbols."},
      {t:"Lay out the page on a grid", why:"Place the parts once you know what they are."},
      {t:"Check contrast and the squint test", why:"Check the result against the rules."},
      {t:"Test with a reader and improve", why:"Real readers show what still doesn’t work."}
    ]},
    {id:"d1u9-l10-x6", after:7, type:"mcq", q:"You want to draw your own icon for “no raw meat” and use it in print and on a website. Which free tool is designed for this?", options:[
      {t:"Inkscape, a vector app (it needs a computer)", ok:true, why:"Vectors scale to any size, and Inkscape saves SVG."},
      {t:"A photo editor that works with pixels", why:"Pixel pictures blur when enlarged."},
      {t:"A spreadsheet", why:"Spreadsheets make charts, not icons."},
      {t:"A text editor, by typing the word “meat” in it", why:"That makes words, not an icon."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"An explainer for real", how:["Find one notice in your life that people often get wrong: a recycling area, a shared kitchen, a meeting room’s rules.","Make a one-page explainer for it with a picture for each point, ask permission, put it up, and notice whether anything changes."]},
     {t:"Reflect", how:["Which lesson in this unit changed your work most?","What do you want to draw next?"]}
   ], proof:"A plan, a final explainer saved in the lab, and a written comparison with your tester’s results."},
   sources:[
     {t:"AIGA: Symbol signs", url:"https://www.aiga.org/resources/symbol-signs"},
     {t:"W3C WAI: Images tutorial", url:"https://www.w3.org/WAI/tutorials/images/"}
   ]
  }
  ],
  cpBank:[
   {id:"d1u9-cp01", lesson:"d1u9-l1", level:2, q:"A museum wants one sign for its coat check that visitors from many countries understand. What should the designer do before printing?", options:[
     {t:"Test the symbol with visitors and add a short word", ok:true, why:"Public symbols are not universal; testing and labels make them clear."},
     {t:"Use the most detailed drawing of a coat on a hanger that the designer can make", why:"Detail can make a small sign harder to read."},
     {t:"Use a color that means “coats” everywhere", why:"No color means “coats”."},
     {t:"Copy the icon from a famous app", why:"Copying another designer’s icon is not allowed, and it may not fit."}
   ]},
   {id:"d1u9-cp02", lesson:"d1u9-l2", level:2, fig:'<svg viewBox="0 0 340 120"><rect class="d-panel" x="10" y="10" width="150" height="100" rx="6" stroke-width="2"/><rect class="d-panel" x="180" y="10" width="150" height="100" rx="6" stroke-width="2"/><path class="d-inkf" d="M50 70 A35 35 0 0 1 120 70 Z"/><path class="d-ink" d="M85 70 V96 A8 8 0 0 1 69 96" stroke-width="5" stroke-linecap="round"/><path class="d-inkf" d="M220 70 A35 35 0 0 1 290 70 Z"/><path class="d-ink" d="M255 62 V96 A8 8 0 0 1 239 96" stroke-width="2"/><text x="22" y="30" font-weight="bold">A</text><text x="192" y="30" font-weight="bold">B</text></svg>', alt:"Two umbrella pictograms with the same solid top. A has a thick handle with a hook. B has a very thin handle.", q:"Which umbrella will stay clear at a small size?", options:[
     {t:"A, with the thick handle", ok:true, why:"Its thick handle survives when the picture shrinks."},
     {t:"B, with the thin handle", why:"A thin line almost disappears at a small size."},
     {t:"Both the same, because their tops match", why:"The tops match, but B’s thin handle fades away when small."},
     {t:"Neither, because umbrellas need color", why:"One dark color is enough for a pictogram; the line thickness is the issue."}
   ]},
   {id:"d1u9-cp03", lesson:"d1u9-l3", level:2, q:"What shape does this path draw: M 1 1 L 9 1 L 9 9 L 1 9?", options:[
     {t:"Three sides of a square, left open", ok:true, why:"There is no Z, so the last side is missing."},
     {t:"A closed square, because four nodes always make a closed shape", why:"Without Z the path stays open."},
     {t:"A triangle", why:"There are four nodes."},
     {t:"A diagonal line", why:"The path turns at each corner."}
   ]},
   {id:"d1u9-cp04", lesson:"d1u9-l4", level:2, q:"Which diagram plan follows this unit’s advice?", options:[
     {t:"Four numbered panels, one action each, labels beside the parts", ok:true, why:"One message, a clear order and labels next to the parts."},
     {t:"One big detailed drawing with all the steps together and a legend underneath it", why:"The reader has to find the order and match the legend."},
     {t:"Panels in mixed styles, some photos and some drawings", why:"Mixed styles look like different diagrams."},
     {t:"Arrows of three kinds with no key", why:"Arrows need one meaning each."}
   ]},
   {id:"d1u9-cp05", lesson:"d1u9-l5", level:2, q:"A station sign lists “Trains ←”, “Taxis →”, “Restrooms ←” and “Exit →” in that order. What is the best improvement?", options:[
     {t:"Group the left places on the left and the right places on the right", ok:true, why:"Grouping by direction, with arrows on their side, makes it fast to read."},
     {t:"Sort the places in alphabetical order, from top to bottom, so that each one is easy to find", why:"Alphabetical order mixes the directions."},
     {t:"Make the words bigger", why:"Size helps reading distance, not the mixed directions."},
     {t:"Remove the arrows", why:"The arrows are the main information."}
   ]},
   {id:"d1u9-cp06", lesson:"d1u9-l6", level:2, q:"A graphic shows sales rising from 100 to 150 with a bag drawn 1.5 times wider and 1.5 times taller. How many times bigger does the second bag look?", options:[
     {t:"About 2.25 times", ok:true, why:"1.5 × 1.5 = 2.25, for data that grew 1.5 times."},
     {t:"1.5 times, the same as the data, because both the width and the height grew by 1.5", why:"Area multiplies the two changes."},
     {t:"3 times", why:"Area is width × height: 1.5 × 1.5, not 1.5 + 1.5."},
     {t:"It looks the same size", why:"It looks much bigger."}
   ]},
   {id:"d1u9-cp07", lesson:"d1u9-l7", level:2, q:"Which chart follows Isotype’s rules for “Town A has 30 doctors, town B has 60”?", options:[
     {t:"Rows of 3 and 6 doctor symbols, each = 10 doctors", ok:true, why:"Same-size symbols, a key, and rows you can count."},
     {t:"One doctor symbol for town A and one twice as tall and twice as wide for town B", why:"The bigger symbol looks four times bigger."},
     {t:"Two symbols in different colors", why:"Color doesn’t show amount."},
     {t:"A 3D bar for each town", why:"3D distorts the amounts."}
   ]},
   {id:"d1u9-cp08", lesson:"d1u9-l8", level:2, fig:'<svg viewBox="0 0 340 110"><path class="d-ink" d="M28 62 L50 42 L72 62 M34 58 V84 H66 V58" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><circle class="d-ink" cx="130" cy="62" r="20" stroke-width="4"/><path class="d-ink" d="M130 50 V62 L138 68" stroke-width="4" stroke-linecap="round"/><path class="d-inkf" d="M194 44 H238 V82 H194 Z"/><circle class="d-ink" cx="294" cy="60" r="14" stroke-width="4"/><path class="d-ink" d="M304 70 L316 82" stroke-width="4" stroke-linecap="round"/><text x="50" y="104" text-anchor="middle" class="s">1</text><text x="130" y="104" text-anchor="middle" class="s">2</text><text x="216" y="104" text-anchor="middle" class="s">3</text><text x="300" y="104" text-anchor="middle" class="s">4</text></svg>', alt:"Four icons: 1 an outline house, 2 an outline clock, 3 a solid dark rectangle, 4 an outline magnifier. All outlines use the same thick line.", q:"Which icon breaks the family?", options:[
     {t:"1", why:"It matches the line weight and style."},
     {t:"2", why:"It matches the line weight and style."},
     {t:"3", ok:true, why:"It is solid, while the others are line icons."},
     {t:"4", why:"It matches the line weight and style."}
   ]},
   {id:"d1u9-cp09", lesson:"d1u9-l9", level:2, q:"An app’s map pin button opens directions. A designer writes the alt text “red pin icon”. What is better?", options:[
     {t:"Get directions", ok:true, why:"A functional image is named by what it does."},
     {t:"A red map pin icon on a white background, in the bottom corner of the screen", why:"That describes the look and the place, not the action."},
     {t:"Pin", why:"It names the picture, not the action."},
     {t:"Leave it empty", why:"Then the button has no name."}
   ]},
   {id:"d1u9-cp10", lesson:"d1u9-l10", level:2, q:"Your final explainer passes every contrast check, but a tester can’t tell which picture goes with which rule. What should you change?", options:[
     {t:"Put each picture right next to its rule", ok:true, why:"Spatial contiguity: words and pictures that belong together go together."},
     {t:"Give each picture a different bright color, so that readers can tell the pictures apart", why:"Telling pictures apart doesn’t link them to their rules."},
     {t:"Make the title bigger", why:"The title isn’t the problem."},
     {t:"Remove the pictures", why:"The pictures help readers with little English."}
   ]},
   {id:"d1u9-cp11", lesson:"d1u9-l3", level:2, q:"A designer wants a logo that works on a business card and on a 3-meter banner. How should it be made?", options:[
     {t:"As vector paths, saved for example as SVG", ok:true, why:"Vectors are redrawn sharp at any size."},
     {t:"As a small pixel picture, enlarged for the banner by the printer just before printing", why:"Enlarged pixels look blurry or blocky."},
     {t:"As a photo of a paper sketch", why:"A photo is pixels; it won’t scale cleanly."},
     {t:"As a screenshot", why:"A screenshot is a fixed grid of pixels."}
   ]},
   {id:"d1u9-cp12", lesson:"d1u9-l7", level:2, q:"In an Isotype chart, each symbol stands for 4 people. A group has 18 people. How should its row look?", options:[
     {t:"4 whole symbols and half a symbol", ok:true, why:"18 ÷ 4 = 4.5. A part symbol shows the remainder."},
     {t:"18 symbols, one for each person in the group, so that nobody is left out of the chart", why:"Each symbol stands for 4 people, not 1."},
     {t:"5 whole symbols", why:"That would show 20 people."},
     {t:"One symbol 4.5 times as big", why:"Isotype never enlarges a symbol."}
   ]}
  ],
  codex:[
   {id:"pictograms-icon-systems", title:"Pictograms and icon systems", aka:["pictogram","icon","symbol sign","AIGA/DOT symbols","icon label"], tags:["information graphics","icons"],
    summary:"How small pictures carry meaning on signs and screens, famous pictogram systems, and why icons need labels and testing.",
    levels:{
     starter:[
      "Small pictures carry meaning in three ways. A **pictogram** looks like the thing it means: a bus for a bus stop. A picture by **association** shows something linked: a cup for a café. A **symbol by agreement** means something only because people learned it: a check mark for “done”, three lines for a menu.",
      "On screens, small pictures are called **icons**. Many are symbols by agreement, so people who haven’t learned them must guess.",
      {key:"A picture with a word is clearer than either alone. Test pictures with real readers."}
     ],
     builder:[
      "Public pictogram systems grew with international travel. The Tokyo 1964 Olympics, under art director Masaru Katsumie, had sport and facility pictograms. In 1974 AIGA and the US Department of Transportation published 34 symbol signs for transport places, drawn by Roger Cook and Don Shanosky; 16 more followed in 1979, making 50. AIGA offers them free for anyone to use. Yukio Ota’s running exit figure, designed for a competition in Japan in 1979, is now part of the ISO 7010 safety-sign standard.",
      "An **icon system** is a set drawn with shared rules: grid, line weight, corners, style and detail. Consistency makes a set easier to scan and makes a product feel like one thing.",
      "On screens, the Nielsen Norman Group reports that only a few icons, such as home and search, are understood without words, and recommends visible text labels. Labels also help screen-reader users and people with memory difficulties."
     ],
     pro:[
      "No pictogram is universal. Even “obvious” figures rest on conventions of clothing, objects and gestures that differ between places and generations. International standards (the ISO 9186 series) describe methods for testing how well people understand a graphical symbol before it is adopted: show the symbol to a sample of the intended audience and record their interpretations.",
      "In practice, professionals:",
      {list:["start from existing open systems where they fit (the AIGA/DOT set, ISO symbols), rather than inventing new meanings;","test new symbols with the real audience, including visitors, older users and people who read the local language little;","pair icons with short text wherever space allows, and keep the same word for the same place or action everywhere;","avoid copying icons from other brands, which raises both copyright and trademark questions (Unit 10)."]},
      "Emoji are related but different: they are characters in Unicode, drawn differently by each platform, so they are unreliable where the exact look matters."
     ]
    },
    related:["drawing-with-shapes","consistent-icon-sets","accessible-graphics","swiss-style-grid","digital-design-history"],
    sources:[{t:"AIGA: Symbol signs", url:"https://www.aiga.org/resources/symbol-signs"},{t:"Nielsen Norman Group: Icon Usability", url:"https://www.nngroup.com/articles/icon-usability/"}],
    checked:"2026-12"},
   {id:"drawing-with-shapes", title:"Drawing pictograms with simple shapes", aka:["geometric construction","simplification","reduction","silhouette"], tags:["information graphics","drawing"],
    summary:"Building clear pictograms from circles, boxes and lines, simplifying to what makes a thing recognizable, and testing the silhouette.",
    levels:{
     starter:[
      "Most pictograms are built from a few basic shapes. A tree is two triangles and a box. A person is a circle, a pill and two lines. This is called **construction**, and you don’t need drawing talent for it.",
      "Then **simplify**: remove details one at a time, and stop one step before the picture stops looking like the thing.",
      {key:"Keep what makes it recognizable; remove the rest."}
     ],
     builder:[
      "Ask what makes an object itself. For a bicycle, it is two wheels and a frame between them, seen from the side. For a cup, it is the body and the handle. Keep those features; spokes, patterns and shading can go.",
      "**Choose the view** with the clearest outline, often the side. A bicycle from the front is just a thin line; a cup from above is a circle that could be a plate.",
      "**Test the silhouette**: fill the drawing with one dark color. If it is still recognizable, the shape is strong. Leave gaps of **negative space** between parts, such as between a cup and its handle, so they don’t merge into one blob when small.",
      "In the Design Lab, ＋ Shape offers Box, Pill, Circle, Line, Triangle, Diamond, Drop, Star and Arc, with Rotate in 15° steps and an exact Angle ° box. ⧉ Duplicate makes matching copies."
     ],
     pro:[
      "Simplification is a design decision as well as a drawing skill. The right level of detail depends on size and viewing distance: a pictogram for a road sign or an app tab must survive at a few millimeters or from many meters, while an illustration in a booklet can carry more.",
      "Professional pictogram designers usually work on a grid, use a small set of angles (for example 0°, 45° and 90°, as in Otl Aicher’s Munich 1972 system), keep one stroke weight or one solid style, and check every symbol at its smallest real size. They also check that the simplified form has not drifted into another meaning: a simplified umbrella can become a mushroom; a simplified bag can become a lock.",
      "Many people find it easier to sketch first on paper, photograph the sketch, and trace it cleanly on a new layer in a drawing app such as ibisPaint X or Krita, or as paths in a vector app such as Inkscape."
     ]
    },
    related:["pictograms-icon-systems","vector-paths-basics","consistent-icon-sets","elements-point-line-shape","space-figure-ground"],
    sources:[{t:"Graphic Design and Print Production Fundamentals, 3.2 Visual Elements (BCcampus, CC BY 4.0)", url:"https://opentextbc.ca/graphicdesign/chapter/3-2-visual-elements-basic-things-that-can-be-seen/"}],
    checked:"2026-12"},
   {id:"vector-paths-basics", title:"Vector basics: paths, nodes, fills and strokes", aka:["vector graphics","Bézier curve","anchor point","node","SVG","fill","stroke"], tags:["information graphics","tools"],
    summary:"How vector drawings are stored as paths through nodes, how Bézier handles shape curves, what fill and stroke mean, and how to read a simple SVG path.",
    levels:{
     starter:[
      "Pictures can be stored as **pixels** (a grid of colored squares, like a photo) or as **vectors** (instructions such as “line from here to there, fill it blue”). Vectors are redrawn at any size, so they stay sharp. Icons, logos and diagrams are usually vectors.",
      "A vector shape is a **path** through points called **nodes**. A **closed** path can be filled with color (its **fill**). Any path can have a line drawn along it (its **stroke**).",
      {key:"Use few nodes, closed shapes for fills, and one stroke for a set."}
     ],
     builder:[
      "Segments between nodes are straight or curved. Curves are **Bézier curves**, named after Pierre Bézier, a Renault engineer who used them for car bodies in the 1960s; Paul de Casteljau found the same mathematics a little earlier at Citroën. Each curved segment is shaped by **handles**: the curve leaves a node in the direction of its handle, and a longer handle pulls it further that way. **Smooth nodes** keep their two handles in line; **corner nodes** let them point different ways.",
      "Strokes have a width, **caps** (butt, round, square) for their ends and **joins** (miter, round, bevel) for their corners.",
      "**SVG** (Scalable Vector Graphics) is a W3C text format for vectors. In `<path d=\"M4 12.5 L9 17.5 L20 6.5\"/>`, M moves to a point, L draws a line, C draws a curve and Z closes the path. Digital fonts are built from the same kind of curves."
     ],
     pro:[
      "Good vector drawing habits: place nodes at the extremes of curves (top, bottom, leftmost, rightmost) with level or upright handles; use as few nodes as possible; close every shape that will be filled; align nodes to a grid at the sizes where the icon will be used most.",
      "The Design Lab treats Line and Arc as strokes with a Thickness, and every other shape as a fill; its ＋ Symbol pictures mix fills and round-capped strokes on a 24-unit grid. For real vector work, Inkscape (free, open source, for Windows, Mac and Linux; it needs a computer) saves SVG natively: its Pen (Bézier) tool draws paths, its Node tool edits nodes and handles, and Fill and Stroke sets colors, widths, caps and joins.",
      "SVG files can carry text alternatives (a `<title>` element), and the same SVG can be used in print, on screens and in code. Converting a vector to pixels is easy; converting pixels back to clean vectors (tracing) rarely is, so keep the vector original."
     ]
    },
    related:["drawing-with-shapes","consistent-icon-sets","letter-anatomy"],
    read:[{book:"wilke", where:"Chapter 27, “Understanding the most commonly used image file formats” (Section 27.1 “Bitmap and vector graphics”)"}],
    sources:[{t:"W3C: Scalable Vector Graphics (SVG) 2, Paths", url:"https://www.w3.org/TR/SVG2/paths.html"},{t:"Inkscape: free and open-source vector graphics editor", url:"https://inkscape.org/"}],
    checked:"2026-12"},
   {id:"explanatory-diagrams", title:"Diagrams that explain", aka:["process diagram","exploded view","cutaway","callout","spatial contiguity","instructions"], tags:["information graphics","diagrams"],
    summary:"Choosing a type of diagram, giving it one message, putting labels next to parts, and using arrows and numbers clearly.",
    levels:{
     starter:[
      "A diagram is a simplified drawing that explains how something works, how it is built, or what to do. Common types are process diagrams (steps), flowcharts (steps with decisions), parts diagrams, exploded views, cycles and trees.",
      "Start with **one message**: “After looking, the reader can …”. Draw only what supports it.",
      {key:"One diagram, one message. Number the steps and label the parts directly."}
     ],
     builder:[
      "**Labels next to the parts.** Richard Mayer’s research on learning from words and pictures supports the **spatial contiguity** principle: people learn better when words are placed near the parts of the picture they describe, rather than in a separate legend. Use short **callouts** with thin, straight leader lines that don’t cross.",
      "**Arrows** need one meaning each: movement, sequence or cause. If you need two meanings, give them two looks.",
      "**Numbers** make the order clear for every reader, including readers of right-to-left scripts who may follow unnumbered panels the other way.",
      "**Exploded views** pull parts apart along the lines where they fit, in assembly order. **Cutaways** remove part of the outside to show the inside."
     ],
     pro:[
      "Wordless assembly instructions are a strong test of diagram design: each panel shows one action; the same object is drawn the same way in every panel; and small details such as the number of screws are shown with counts (“4 ×”) rather than words. Consistent viewpoint matters: switching the angle between panels forces readers to re-identify every part.",
      "Abstraction is chosen for the audience. A repair manual can show every bolt; a public locker needs only a door, a key and an arrow. Mixing levels of realism in one diagram (a photographic hand next to a flat box) splits attention.",
      "Flowcharts have standard shapes (rounded terminals, rectangles for steps, diamonds for decisions); Digital Foundations covers them. For accessibility, every diagram also needs a text version: numbered steps in the page text work for screen-reader users and for anyone who prefers words."
     ]
    },
    related:["pictograms-icon-systems","accessible-graphics","visual-hierarchy-guide"],
    sources:[{t:"Mayer, R. E. (2009). Multimedia Learning (2nd ed.). Cambridge University Press", url:"https://doi.org/10.1017/CBO9780511811678"}],
    checked:"2026-12"},
   {id:"maps-and-wayfinding", title:"Maps and wayfinding", aka:["wayfinding","signage","directional sign","schematic map","you-are-here map","decision point"], tags:["information graphics","wayfinding"],
    summary:"How people find their way, the kinds of signs, rules for directional signs, schematic maps and aligned you-are-here maps.",
    levels:{
     starter:[
      "**Wayfinding** is design that helps people find their way: signs, maps, names and landmarks. People decide one step at a time, so every **decision point** (an entrance, a junction, a stair) needs information.",
      "Signs do four jobs: **identification** (this is the library), **direction** (← elevators), **orientation** (a map with “You are here”) and **rules** (no smoking, exit).",
      {key:"A sign at every decision point, and the same name for a place everywhere."}
     ],
     builder:[
      "The planner Kevin Lynch used the word way-finding in *The Image of the City* (1960), a study of how people picture a city from paths, edges, districts, nodes and landmarks.",
      "**Directional signs**: group destinations by direction; put each arrow on the side it points; an up arrow means straight ahead in most systems; keep the list short; pair pictograms with words.",
      "**Schematic maps** give up true distances to show connections clearly. Harry Beck’s London Underground map, first printed in 1933, used straight lines at 45° and 90° and even spacing. In 1969 Lance Wyman gave each Mexico City Metro station its own icon, so riders could find stations by picture as well as name. In 2016 Japan’s mapping agency (GSI) published 15 map symbols for foreign-language maps."
     ],
     pro:[
      "**You-are-here maps** should be aligned with the viewer: what is ahead of the person reading the map should be at the top. Marvin Levine’s research in the early 1980s showed that misaligned maps lead many people to walk the wrong way. Mark the viewer’s position and facing direction clearly, and show landmarks visible from the map so readers can match the map to the world.",
      "Accessible wayfinding includes step-free routes shown consistently on maps and signs, tactile maps with raised lines and braille, audio directions, plain names, strong contrast and lighting, and never relying on color alone (“follow the green line” also needs a name or number).",
      "Wayfinding starts before arrival (websites, confirmation messages, maps sent in advance) and is tested by walking routes with real users, noting every hesitation."
     ]
    },
    related:["pictograms-icon-systems","accessible-graphics","explanatory-diagrams"],
    sources:[{t:"Transport for London: Harry Beck’s Tube map", url:"https://tfl.gov.uk/corporate/about-tfl/culture-and-heritage/art-and-design/harry-becks-tube-map"},{t:"Geospatial Information Authority of Japan: map symbols for foreign visitors (2016)", url:"https://www.gsi.go.jp/kokusaikoryu/kokusaikoryu-e30098.html"}],
    checked:"2026-12"},
   {id:"infographics-honest", title:"Infographics: when they help, when they mislead", aka:["infographic","chartjunk","lie factor","area distortion","truncated axis"], tags:["information graphics","data"],
    summary:"What infographics are good for, the evidence on decoration, and how truncated axes, growing pictures and chosen dates mislead.",
    levels:{
     starter:[
      "An **infographic** combines words, numbers, pictures and small charts to explain one topic at a glance. It works best for a few key numbers, a process or a small comparison, and worst for many exact values that readers need to look up.",
      "Infographics mislead most often by accident: bars that don’t start at zero, pictures that grow in two directions, and only the two years that tell the best story.",
      {key:"Keep every number honest and every size proportional, and put the source on the graphic."}
     ],
     builder:[
      "History has strong examples: Florence Nightingale’s 1858 diagrams showed that more soldiers in the Crimean War died of preventable disease than of wounds; W. E. B. Du Bois and a team at Atlanta University made hand-drawn charts of African American life for the 1900 Paris Exposition.",
      "Edward Tufte (1983) called non-data decoration **chartjunk**. Bateman and colleagues (2010) found, in a study of 20 people, that heavily illustrated charts were read about as accurately as plain ones and remembered better two to three weeks later. Decoration can help memory; decoration that distorts data should be left out.",
      "When a picture is scaled by width, its **area** grows with the square: twice as wide and tall is four times the area. Tufte’s **lie factor** is the change shown in the graphic divided by the change in the data, each measured as a percent increase; honest graphics are close to 1."
     ],
     pro:[
      "Each trick has a fix. Start bars at zero (the principle of proportional ink). Scale picture areas, not widths, or better, repeat same-size pictures (Isotype). Avoid 3D. Show full time periods, or explain the choice. Put the source and date on the graphic, and make the headline match the size of the effect.",
      "Data Literacy covers chart choice and the drawing side of misleading charts in depth; designers working on infographics should use those rules unchanged and limit their own changes to type, color roles, layout and annotation.",
      "Read your own graphic as a doubter: would another reasonable designer, with the same numbers, give readers a different impression?"
     ]
    },
    related:["isotype-picture-statistics","misleading-charts","axes-baselines","chart-types"],
    sources:[{t:"Bateman et al. (2010), Useful Junk? (CHI 2010)", url:"https://vis.csail.mit.edu/classes/6.859/readings/pdfs/Bateman-UsefulJunk.pdf"},{t:"Library of Congress: Du Bois charts", url:"https://blogs.loc.gov/picturethis/2020/04/african-americans-at-the-turn-of-the-20th-century-a-graphic-visualization/"}],
    checked:"2026-12"},
   {id:"isotype-picture-statistics", title:"Isotype and picture statistics", aka:["Isotype","Vienna Method","Otto Neurath","Marie Neurath","Gerd Arntz","icon array"], tags:["information graphics","history","data"],
    summary:"Otto and Marie Neurath’s picture language for numbers, its rules, and its modern descendants such as icon arrays.",
    levels:{
     starter:[
      "**Isotype** shows amounts with rows of simple, same-size symbols. More means **more symbols**, never a bigger symbol. A key says what one symbol stands for, such as “each figure = 10 workers”.",
      "It began in 1925 at the Social and Economic Museum of Vienna, led by Otto Neurath, with Marie Reidemeister (later Marie Neurath) and the artist Gerd Arntz.",
      {key:"Count, don’t compare sizes: same-size symbols in aligned rows."}
     ],
     builder:[
      "The team called its work the Vienna Method of Picture Statistics. Marie Reidemeister was the **transformer**: she turned data and arguments into chart plans. Gerd Arntz drew the symbols as linocuts so they could be repeated exactly. After the team left Vienna in 1934, the method was renamed Isotype (International System Of TYpographic Picture Education) around 1935. Otto Neurath’s *International Picture Language* appeared in 1936; Otto and Marie founded the Isotype Institute in England in 1942, and Marie continued the work after Otto’s death in 1945. The archive is at the University of Reading.",
      "The rules are simple. All symbols are the same size, and each stands for a fixed value, with part symbols for remainders. Rows line up at one edge. Symbols are flat and simple, color is used sparingly to separate groups, and symbols can be combined to make a meaning."
     ],
     pro:[
      "**Icon arrays** apply the idea to risk: a grid of 100 or 1,000 figures, some colored. Galesic, García-Retamero and Gigerenzer (2009) found that icon arrays helped people with low numeracy understand medical risks more accurately. Group the colored icons and keep the total visible; scattered icons are hard to count.",
      "Isotype’s transformer role is the ancestor of today’s information designer: deciding the comparison, choosing the data that supports it, and arranging the chart before any drawing. When charts are restyled for designed pages, the same discipline applies: change type, color roles, labels and layout, never the data, scale or baseline."
     ]
    },
    related:["infographics-honest","consistent-icon-sets","showing-uncertainty","chart-types"],
    sources:[{t:"University of Reading: typography collections, including the Otto and Marie Neurath Isotype Collection", url:"https://www.reading.ac.uk/typography/collections-and-archives"},{t:"Galesic et al. (2009), Using icon arrays to communicate medical risks", url:"https://pure.mpg.de/pubman/item/item_2099767_5/component/file_2562291/MG_Using_2009.pdf"}],
    checked:"2026-12"},
   {id:"consistent-icon-sets", title:"Consistent icon sets", aka:["icon grid","keyline shapes","live area","stroke weight","line icons","solid icons","overshoot"], tags:["information graphics","icons"],
    summary:"The shared rules that make icons look like one family: grid, padding, keyline shapes, stroke, style, view, detail and optical size.",
    levels:{
     starter:[
      "An icon set looks like one family when every icon follows the same rules: the same grid and size, one line thickness, the same corners and line ends, one style (all line or all solid), one view and similar detail.",
      "Icons that look alike are seen as a group (the Gestalt principle of similarity), which makes a screen or sign system calm and easy to scan.",
      {key:"Use the same grid, the same stroke and the same style."}
     ],
     builder:[
      "Icons are drawn on an **icon grid**, often 24 × 24 units for screens (Google’s Material icons use one; so do the Design Lab’s own symbols, with 2-unit lines). The **live area** leaves padding, often 2 units, so icons don’t touch their surroundings. **Keyline shapes** (a circle, a square and upright and wide rectangles) guide icons of different shapes to the same visual size.",
      "**Optical overshoot**: round and pointed shapes look smaller than squares of the same height, so they are drawn slightly larger, just as an O dips below the baseline in type.",
      "**Line icons** feel light; **solid icons** are bolder and read better small or far away. A set may use both only by a clear rule, such as outline for unselected and solid for selected tabs."
     ],
     pro:[
      "Match the icon stroke weight to the text beside it, keep caps and joins identical across the set, and check every icon at its smallest real size, where differences show most. Keep metaphors in one family (a tray for download and upload, not a tray and a rocket), draw everything flat from one viewpoint, and keep detail levels similar.",
      "For international use, avoid hand gestures (their meanings vary) and letters inside icons (they need translating). Document the rules in a short guide so new icons match: grid, live area, keylines, stroke, corner radius, caps, joins, colors and examples of do and don’t.",
      "The Design Lab’s ＋ Symbol set mixes line symbols (arrows, Check mark, Cross, Plus, Clock, Book, Bicycle, Globe) with solid ones; choose from one group for a set."
     ]
    },
    related:["pictograms-icon-systems","drawing-with-shapes","vector-paths-basics","repetition-rhythm-unity","gestalt-in-design"],
    sources:[{t:"Google Material Design 2: System icons", url:"https://m2.material.io/design/iconography/system-icons.html"}],
    checked:"2026-12"},
   {id:"accessible-graphics", title:"Accessible graphics", aka:["alt text for icons","long description","non-text contrast","use of color","target size","accessible name"], tags:["information graphics","accessibility"],
    summary:"Text alternatives for informative, functional, decorative and complex graphics; 3 : 1 contrast for symbols; color never alone; tap targets big enough.",
    levels:{
     starter:[
      "An accessible graphic gives its message to everyone. Give meaningful images a **text alternative** that says what they mean; name icon buttons by their **action** (“Search”, not “magnifying glass”); give pure decoration an empty alt so screen readers skip it.",
      "Make symbols and lines contrast at least **3 : 1** with what is behind them, and never use **color alone** to carry information.",
      {key:"Say what it means, show it in more than one way, make it big enough."}
     ],
     builder:[
      "WCAG 2.2 rules for graphics: 1.1.1 Non-text content (text alternatives); 1.4.1 Use of color (color is never the only signal); 1.4.3 Contrast (text at 4.5 : 1, or 3 : 1 if large); 1.4.11 Non-text contrast (icons and needed graphic parts at 3 : 1); 2.5.8 Target size (at least 24 × 24 CSS pixels, or enough spacing). Apple suggests 44 × 44 points for touch targets and Google’s Material Design 48 × 48 dp.",
      "The W3C images tutorial sorts images as informative, functional, decorative or complex. **Complex images** such as charts, maps and diagrams need a short alt text plus a **long description** in the page, a caption or a linked page; for charts, a data table is often best.",
      "Show categories twice (**redundant coding**): color plus shape, label, pattern or position."
     ],
     pro:[
      "An icon button’s **accessible name** is what assistive technology announces. If the button has a visible label, the accessible name should contain the same words, so voice-control users can say what they see (WCAG 2.5.3 Label in Name). If a visible label is right next to an icon, the icon itself can be marked decorative so the words aren’t read twice.",
      "Test graphics in grayscale, with a color-vision simulator, at their smallest real size, and by reading the text alternative to someone who can’t see the graphic. Thin strokes can fail in practice even when the color ratio passes, so increase stroke weight for small or distant use. In the Design Lab’s Poster Desk, a selected symbol shows its contrast against what is behind it, with ✓ at 3 : 1 or more."
     ]
    },
    related:["wcag-color-contrast","designing-for-cvd","annotation-charts","pictograms-icon-systems"],
    sources:[{t:"W3C WAI: Images tutorial", url:"https://www.w3.org/WAI/tutorials/images/"},{t:"W3C: Understanding WCAG 2.2, 1.4.11 Non-text Contrast", url:"https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast"},{t:"W3C: Understanding WCAG 2.2, 2.5.8 Target Size (Minimum)", url:"https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum"}],
    checked:"2026-12"},
   {id:"icon-explainer-practice", title:"Practice: an icon set and a one-page explainer", aka:["explainer","icon set project","before and after"], tags:["information graphics","practice"],
    summary:"How to plan, make, compare and test a one-page explainer with a consistent icon set.",
    levels:{
     starter:[
      "An explainer is a one-page graphic that tells people what to do or how something works, with a picture for each point. Plan it first: one message, the readers, the rules for the icons, the layout and the order.",
      {key:"Plan, make, compare, test, improve."}
     ],
     builder:[
      "A plan names: the message (“after looking, a reader can …”); the icon set rules (line or solid, one color, one size, which symbols, which to draw yourself); the grid and the order of the parts (numbered steps or rules, each picture next to its words); the hierarchy (what is seen first, second and third); and the accessibility targets (symbols 3 : 1, text 4.5 : 1, a text version if it goes online).",
      "Then make it, compare it with an earlier version using a wipe or side-by-side view, and test it: show it for ten seconds and ask what the reader remembers. Testers who read the page’s language as a second language are especially useful."
     ],
     pro:[
      "Real explainers change behavior or they fail. After a new notice goes up, watch whether people follow it: fewer wrong items in the recycling, fewer questions at the desk. Keep a record of each version and what changed, so a team can see which decisions helped.",
      "When an available symbol doesn’t quite fit a rule, keep the words and draw a better symbol later in the same style, for example in Inkscape on the set’s grid."
     ]
    },
    related:["pictograms-icon-systems","consistent-icon-sets","accessible-graphics","explanatory-diagrams"],
    sources:[{t:"W3C WAI: Images tutorial", url:"https://www.w3.org/WAI/tutorials/images/"}],
    checked:"2026-12"}
  ],
  terms:[
   {id:"pictogram", term:"Pictogram", def:"A simple picture that looks like the thing it means, such as a bus on a bus-stop sign.", codex:"pictograms-icon-systems"},
   {id:"interface-icon", term:"Icon (on screens)", def:"A small picture in an app or website, usually a button or a sign, such as a magnifying glass for search.", codex:"pictograms-icon-systems"},
   {id:"icon-label", term:"Icon label", def:"A short word or phrase shown next to an icon, so people don’t have to guess what it means.", codex:"pictograms-icon-systems"},
   {id:"icon-system", term:"Icon system", def:"A set of icons or pictograms designed together with shared rules, such as one grid, one line thickness and one style.", codex:"pictograms-icon-systems"},
   {id:"geometric-construction", term:"Construction (drawing)", def:"Building a drawing from basic shapes such as circles, boxes, triangles and lines.", codex:"drawing-with-shapes"},
   {id:"visual-simplification", term:"Simplification (reduction)", def:"Removing detail from a drawing step by step, and stopping just before it stops being recognizable.", codex:"drawing-with-shapes"},
   {id:"silhouette", term:"Silhouette", def:"The outline of a thing filled with one dark color, like a shadow. A strong pictogram is still recognizable as a silhouette.", codex:"drawing-with-shapes"},
   {id:"vector-path", term:"Path (vector)", def:"A line in a vector drawing that runs through a series of points (nodes). It can be straight or curved, open or closed.", codex:"vector-paths-basics"},
   {id:"path-node", term:"Node (anchor point)", def:"A point that a vector path runs through. Corner nodes make sharp turns; smooth nodes let the path flow through.", codex:"vector-paths-basics"},
   {id:"closed-path", term:"Open and closed paths", def:"An open path has two loose ends, like a hook. A closed path joins its end to its start, like a circle, and can be filled.", codex:"vector-paths-basics"},
   {id:"bezier-curve", term:"Bézier curve", def:"The kind of curve used in most drawing apps and fonts, shaped by handles. Named after Pierre Bézier, an engineer at Renault.", codex:"vector-paths-basics"},
   {id:"bezier-handle", term:"Bézier handle", def:"A thin line with a dot that sticks out of a node. The curve leaves the node in the handle’s direction; a longer handle pulls it further.", codex:"vector-paths-basics"},
   {id:"shape-fill", term:"Fill", def:"The color inside a closed shape in a vector drawing.", codex:"vector-paths-basics"},
   {id:"shape-stroke", term:"Stroke", def:"A line drawn along a path, with a width (thickness). Open paths, such as a check mark, usually have only a stroke.", codex:"vector-paths-basics"},
   {id:"stroke-cap-join", term:"Caps and joins", def:"Caps shape the ends of a stroke (flat, round or square). Joins shape its corners (sharp, round or cut off).", codex:"vector-paths-basics"},
   {id:"svg-code", term:"SVG (Scalable Vector Graphics)", def:"A W3C standard file format for vector drawings, written as plain text. Browsers show it, and it stays sharp at any size.", codex:"vector-paths-basics"},
   {id:"explanatory-diagram", term:"Explanatory diagram", def:"A simplified drawing that explains a process, a structure or a relationship, leaving out what doesn’t matter.", codex:"explanatory-diagrams"},
   {id:"process-diagram", term:"Process diagram", def:"A diagram that shows steps in order, usually in numbered panels with one action each.", codex:"explanatory-diagrams"},
   {id:"exploded-view", term:"Exploded view", def:"A drawing that shows the parts of an object pulled apart along the lines where they fit together, in assembly order.", codex:"explanatory-diagrams"},
   {id:"cutaway-drawing", term:"Cutaway", def:"A drawing with part of the outside removed so you can see inside, such as a house with its front wall missing.", codex:"explanatory-diagrams"},
   {id:"callout-label", term:"Callout", def:"A label placed beside a part of a drawing, often with a thin leader line pointing to it.", codex:"explanatory-diagrams"},
   {id:"spatial-contiguity", term:"Spatial contiguity", def:"Richard Mayer’s principle that people learn better when words are placed near the parts of a picture they describe.", codex:"explanatory-diagrams"},
   {id:"decision-point", term:"Decision point", def:"A place on a route where a person must choose a direction, such as an entrance, a junction or a stair. Each needs a sign.", codex:"maps-and-wayfinding"},
   {id:"wayfinding-landmark", term:"Landmark (wayfinding)", def:"Something easy to see and remember on a route, such as a fountain or a red door, that people use to find their way.", codex:"maps-and-wayfinding"},
   {id:"directional-sign", term:"Directional sign", def:"A sign that tells people which way to go, with arrows and place names, grouped by direction.", codex:"maps-and-wayfinding"},
   {id:"schematic-map", term:"Schematic map", def:"A map that gives up true distances and shapes to show connections clearly, such as most transit maps.", codex:"maps-and-wayfinding"},
   {id:"you-are-here-map", term:"You-are-here map", def:"A map placed in a location that shows the viewer’s position. It should be turned so that what is ahead of the viewer is at the top.", codex:"maps-and-wayfinding"},
   {id:"infographic", term:"Infographic", def:"A graphic that combines words, numbers, pictures and small charts to explain one topic at a glance.", codex:"infographics-honest"},
   {id:"chartjunk", term:"Chartjunk", def:"Edward Tufte’s word for decoration in a chart that carries no data, such as heavy grids or 3D effects.", codex:"infographics-honest"},
   {id:"lie-factor", term:"Lie factor", def:"Edward Tufte’s measure: the change shown in a graphic divided by the change in the data, each as a percent increase. Honest graphics are close to 1.", codex:"infographics-honest"},
   {id:"isotype", term:"Isotype", def:"A picture language for numbers made by Otto Neurath, Marie Neurath and Gerd Arntz from 1925: rows of same-size symbols, each standing for a fixed amount.", codex:"isotype-picture-statistics"},
   {id:"isotype-transformer", term:"Transformer (Isotype)", def:"The Isotype role, led by Marie Neurath, of turning data and a message into a plan for a chart before it is drawn.", codex:"isotype-picture-statistics"},
   {id:"icon-array", term:"Icon array", def:"A grid of 100 or 1,000 small figures with some colored, to show a chance as a count, such as 13 in 100.", codex:"isotype-picture-statistics"},
   {id:"icon-grid", term:"Icon grid", def:"A square of small units that icons are drawn on, often 24 × 24 for screens, so every icon in a set shares one structure.", codex:"consistent-icon-sets"},
   {id:"live-area", term:"Live area (icons)", def:"The part of an icon grid where the drawing goes, leaving padding at the edges.", codex:"consistent-icon-sets"},
   {id:"keyline-shape", term:"Keyline shapes", def:"Guide shapes inside an icon grid (a circle, a square, an upright and a wide rectangle) that keep icons of different shapes looking the same size.", codex:"consistent-icon-sets"},
   {id:"optical-overshoot", term:"Overshoot", def:"Drawing round or pointed shapes slightly bigger than square ones, so that they look the same size.", codex:"consistent-icon-sets"},
   {id:"line-icon", term:"Line icon", def:"An icon drawn with strokes (outlines), such as an outline clock.", codex:"consistent-icon-sets"},
   {id:"solid-icon", term:"Solid icon", def:"An icon drawn as filled shapes, such as a solid house. Bolder than a line icon, and easier to see small or far away.", codex:"consistent-icon-sets"},
   {id:"stroke-weight", term:"Stroke weight", def:"The thickness of the lines in a drawing or an icon set. One set should use one stroke weight.", codex:"consistent-icon-sets"},
   {id:"functional-image", term:"Functional image", def:"An image that does something when used, such as an icon button. Its text alternative names the action, such as “Search”.", codex:"accessible-graphics"},
   {id:"accessible-name", term:"Accessible name", def:"The name that assistive technology, such as a screen reader, announces for a button, link or image.", codex:"accessible-graphics"},
   {id:"long-description", term:"Long description", def:"A fuller text version of a complex graphic, such as a chart or map, placed near it in the page or linked from it.", codex:"accessible-graphics"},
   {id:"target-size", term:"Target size", def:"How big something people tap or click is. WCAG 2.2 asks for at least 24 × 24 CSS pixels, or enough space around it.", codex:"accessible-graphics"}
  ],
  bank:[
   /* ---- Lesson 1 ---- */
   {id:"d1u9-q01", lesson:"d1u9-l1", level:1, q:"What is a pictogram?", options:[
     {t:"A picture that looks like the thing it means", ok:true, why:"Examples are a bus for a bus stop and a bicycle for bike parking."},
     {t:"A symbol people agreed on, like ✓", why:"That is a symbol by agreement; a pictogram resembles its meaning."},
     {t:"A word written in a decorative typeface", why:"Pictograms are pictures, not words."},
     {t:"A photo used on a sign", why:"Pictograms are simplified drawings, not photos."}
   ]},
   {id:"d1u9-q02", lesson:"d1u9-l1", level:2, q:"An app’s “favorites” button shows only a heart. Testers give four different meanings for it. What is the best fix?", options:[
     {t:"Add the label “Favorites” next to the heart", ok:true, why:"A short label stops the guessing. Research on usability supports labels."},
     {t:"Make the heart bigger and brighter so that more people notice it on the screen", why:"Noticing it doesn’t tell people what it means."},
     {t:"Replace the heart with a star", why:"A star has several meanings too; the label is the fix."},
     {t:"Remove the button", why:"The feature is still needed; it just needs a clear label."}
   ]},
   {id:"d1u9-q03", lesson:"d1u9-l1", level:1, q:"How many symbols does the full AIGA/DOT set have?", options:[
     {t:"50", ok:true, why:"34 published in 1974 and 16 added in 1979."},
     {t:"34, the number published in the first set in 1974", why:"Sixteen more were added in 1979."},
     {t:"16", why:"That is the number added in 1979."},
     {t:"100", why:"The set has 50 symbols."}
   ]},
   {id:"d1u9-q04", lesson:"d1u9-l1", level:2, q:"Why is the three-line menu icon a symbol by agreement rather than a pictogram?", options:[
     {t:"It doesn’t look like a menu; people learn what it means", ok:true, why:"Its meaning comes from habit, not from its shape."},
     {t:"It has too many lines", why:"There is no such rule; the difference is resemblance."},
     {t:"It is always shown in color", why:"Color doesn’t decide the type."},
     {t:"It was designed for the 1964 Olympics", why:"It comes from computer interfaces, not the Olympics."}
   ]},
   {id:"d1u9-q05", lesson:"d1u9-l1", level:3, q:"A city plans new signs with a figure in a skirt for women’s restrooms. A designer suggests testing it first. Why?", options:[
     {t:"Its meaning rests on a habit that not every visitor shares", ok:true, why:"Public pictograms are not universal; testing shows whether the audience understands them."},
     {t:"Skirts are hard to draw with simple shapes, so the figure may be unclear at small sizes", why:"Drawing is easy here; the question is meaning."},
     {t:"Testing is required by law for every sign", why:"The reason is understanding, not a legal rule."},
     {t:"A skirt is too wide to fit inside a standard sign", why:"Size is not the issue; the question is meaning."}
   ]},
   {id:"d1u9-q06", lesson:"d1u9-l1", level:1, q:"Who designed the green running exit figure used on safety signs?", options:[
     {t:"Yukio Ota", ok:true, why:"He designed it for a competition in Japan in 1979; it later became part of ISO 7010."},
     {t:"Roger Cook and Don Shanosky, who drew the AIGA/DOT symbols for US transport", why:"They drew the AIGA/DOT set, not the exit figure."},
     {t:"Otl Aicher", why:"Aicher designed the Munich 1972 pictograms."},
     {t:"Gerd Arntz", why:"Arntz drew Isotype symbols in the 1920s and 1930s."}
   ]},
   /* ---- Lesson 2 ---- */
   {id:"d1u9-q07", lesson:"d1u9-l2", level:1, q:"What is geometric construction in drawing?", options:[
     {t:"Building a drawing from basic shapes", ok:true, why:"It builds the drawing from circles, boxes, triangles and lines."},
     {t:"Copying an object’s exact size", why:"Construction means building from simple shapes, not copying measurements."},
     {t:"Drawing buildings", why:"It can be any object."},
     {t:"Using a 3D app", why:"It works on paper and in 2D apps."}
   ]},
   {id:"d1u9-q08", lesson:"d1u9-l2", level:2, q:"Which view of a teapot makes the strongest silhouette?", options:[
     {t:"From the side, with the spout and handle showing", ok:true, why:"The spout and handle are what make it a teapot."},
     {t:"From above, where you can see the lid and the round shape of the whole pot", why:"From above it is just a circle."},
     {t:"From below", why:"The bottom is a plain circle."},
     {t:"From the front, with the spout pointing at you", why:"The spout and handle hide behind the body."}
   ]},
   {id:"d1u9-q09", lesson:"d1u9-l2", level:2, q:"You simplify an umbrella pictogram. At step 4 it starts to look like a mushroom. What should you do?", options:[
     {t:"Go back to step 3", ok:true, why:"Stop one step before the meaning is lost."},
     {t:"Keep going, because simpler is always better for every pictogram, whatever happens", why:"Simplicity helps only while the meaning survives."},
     {t:"Add a color", why:"Color doesn’t restore a lost shape."},
     {t:"Make it bigger", why:"Size doesn’t fix the shape."}
   ]},
   {id:"d1u9-q10", lesson:"d1u9-l2", level:1, q:"What is negative space in a pictogram?", options:[
     {t:"The empty space around and between its parts", ok:true, why:"Gaps keep parts like a cup and its handle separate."},
     {t:"The dark parts of the drawing", why:"Negative space is the empty part, not the dark part."},
     {t:"A mistake in the drawing", why:"It is a normal and important part of a design."},
     {t:"The back side of the paper", why:"It is the space within the design."}
   ]},
   {id:"d1u9-q11", lesson:"d1u9-l2", level:2, q:"In the Design Lab, how do you make two legs that match exactly?", options:[
     {t:"Make one Line, then use ⧉ Duplicate", ok:true, why:"A duplicate is an exact copy you can move."},
     {t:"Draw each leg by hand with the pen tool, carefully, at the same size", why:"The lab has no pen tool, and Duplicate is exact."},
     {t:"Use the Squint test", why:"The Squint test checks what stands out."},
     {t:"Turn on Snap twice", why:"Snap helps placement; it doesn’t copy shapes."}
   ]},
   {id:"d1u9-q12", lesson:"d1u9-l2", level:3, q:"A pictogram of a key passes the silhouette test at a large size but turns into a blob when small. What is the most likely cause?", options:[
     {t:"The hole in the key’s head is too small", ok:true, why:"Small gaps close up first when the picture shrinks."},
     {t:"It uses too few colors for a small size, so the parts of the key run together", why:"Pictograms are often one color; the gap is the problem."},
     {t:"It is drawn from the side", why:"The side view is right for a key."},
     {t:"It was drawn on paper first", why:"Paper sketches are a normal first step."}
   ]},
   /* ---- Lesson 3 ---- */
   {id:"d1u9-q13", lesson:"d1u9-l3", level:1, q:"What is a node in a vector path?", options:[
     {t:"A point the path runs through", ok:true, why:"Segments run between nodes; some apps call them anchor points."},
     {t:"The color inside a closed shape, which you set separately from the outline", why:"That is the fill."},
     {t:"A pixel", why:"Vector drawings are not made of pixels."},
     {t:"A type of file", why:"It is a point on a path."}
   ]},
   {id:"d1u9-q14", lesson:"d1u9-l3", level:2, q:"Why does a logo drawn as vectors stay sharp on a large banner?", options:[
     {t:"The computer redraws its shapes at the new size", ok:true, why:"Vectors are instructions, not a fixed grid of pixels."},
     {t:"Vector files store far more pixels than photos do, so there is always enough detail", why:"Vectors don’t store pixels at all."},
     {t:"Banners are printed at a lower quality", why:"The difference is how the logo is stored."},
     {t:"Printers add sharpness to every file", why:"Printers can’t add lost detail to a pixel image."}
   ]},
   {id:"d1u9-q15", lesson:"d1u9-l3", level:2, q:"You drag one handle of a smooth node. What happens to the other handle?", options:[
     {t:"It turns too, staying in one line", ok:true, why:"Smooth nodes keep both handles in line, so the curve flows through."},
     {t:"Nothing at all, because each handle on a node always moves on its own", why:"That is how a corner node behaves."},
     {t:"It disappears", why:"Handles don’t vanish when you drag the other one."},
     {t:"The node becomes a pixel", why:"Nodes and pixels are different things."}
   ]},
   {id:"d1u9-q16", lesson:"d1u9-l3", level:1, q:"In SVG, what does “L” do in a path?", options:[
     {t:"Draws a straight line to a point", ok:true, why:"M moves, L draws a line, C draws a curve, Z closes."},
     {t:"Starts a new layer", why:"L is the line command."},
     {t:"Closes the path", why:"That is Z, the close command."},
     {t:"Makes the line thicker", why:"Thickness is the stroke-width."}
   ]},
   {id:"d1u9-q17", lesson:"d1u9-l3", level:2, q:"Which shape can have a fill?", options:[
     {t:"A circle", ok:true, why:"A circle is a closed path."},
     {t:"An open hook shape for an umbrella handle, drawn with two loose ends", why:"An open path has no inside to fill; it uses a stroke."},
     {t:"A single straight line", why:"A line has no inside."},
     {t:"A check mark", why:"It is open, so it uses a stroke."}
   ]},
   {id:"d1u9-q18", lesson:"d1u9-l3", level:3, q:"A beginner’s circle in Inkscape has 20 nodes and looks bumpy. What is the best advice?", options:[
     {t:"Use about four nodes at the extremes", ok:true, why:"Few nodes at the top, bottom, left and right, with level or upright handles, give smooth curves."},
     {t:"Add more nodes until the bumps are too small to see, at least 50 for a smooth circle", why:"More nodes usually make more bumps."},
     {t:"Make the stroke thicker", why:"That hides the problem without fixing it."},
     {t:"Export it as a PNG", why:"The bumps stay in the picture."}
   ]},
   /* ---- Lesson 4 ---- */
   {id:"d1u9-q19", lesson:"d1u9-l4", level:1, q:"What does a cutaway drawing show?", options:[
     {t:"An object with part of its outside removed", ok:true, why:"This lets you see inside the object."},
     {t:"Its parts pulled apart", why:"That is an exploded view."},
     {t:"A drawing cut out of paper", why:"It is a kind of technical drawing."},
     {t:"A drawing that was cropped", why:"Cropping changes the frame, not the object."}
   ]},
   {id:"d1u9-q20", lesson:"d1u9-l4", level:2, q:"A diagram of a coffee machine puts numbers on the parts and the names in a list at the bottom. What change would most help readers?", options:[
     {t:"Put each name next to its part", ok:true, why:"This is spatial contiguity: words go near the parts they describe."},
     {t:"Make the list bigger and put it at the top of the page, where people start reading", why:"The reader still has to jump between list and drawing."},
     {t:"Use letters instead of numbers", why:"It is the same problem."},
     {t:"Add a photo", why:"A photo doesn’t fix the labels."}
   ]},
   {id:"d1u9-q21", lesson:"d1u9-l4", level:1, q:"What is the first step in planning a diagram?", options:[
     {t:"Write its one message", ok:true, why:"Start with one sentence: “After looking, the reader can …”."},
     {t:"Choose the colors and the typeface that will make the diagram look attractive", why:"Style comes after the message."},
     {t:"Draw every part in detail", why:"First decide what the diagram must explain."},
     {t:"Add arrows", why:"Arrows come once you know the steps."}
   ]},
   {id:"d1u9-q22", lesson:"d1u9-l4", level:2, q:"Who described the principle that people learn better when words are placed near the parts of a picture they describe?", options:[
     {t:"Richard Mayer", ok:true, why:"He calls it spatial contiguity."},
     {t:"Edward Tufte, in his book about the visual display of numbers", why:"Tufte wrote about charts and chartjunk."},
     {t:"Otto Neurath", why:"Neurath led Isotype."},
     {t:"Kevin Lynch", why:"Lynch studied how people see cities."}
   ]},
   {id:"d1u9-q23", lesson:"d1u9-l4", level:3, q:"An instruction sheet uses a thick arrow both for “turn the handle this way” and for “go to the next step”. What should the designer do?", options:[
     {t:"Give each meaning its own arrow style", ok:true, why:"Each kind of arrow should have only one meaning."},
     {t:"Make all the arrows thicker and darker so that readers can see them more easily", why:"The problem is the double meaning, not visibility."},
     {t:"Remove all arrows", why:"Arrows are useful when each has one job."},
     {t:"Color the arrows red", why:"Color alone doesn’t separate the meanings clearly."}
   ]},
   {id:"d1u9-q24", lesson:"d1u9-l4", level:2, q:"Why number the panels in wordless instructions?", options:[
     {t:"The order is clear in every reading direction", ok:true, why:"Readers of right-to-left scripts may follow unnumbered panels the other way."},
     {t:"Numbers make the page look technical and professional, which buyers prefer", why:"The reason is clarity of order."},
     {t:"Numbers replace the drawings", why:"Numbers show order; drawings show actions."},
     {t:"Printers need numbers", why:"Readers need them, not printers."}
   ]},
   /* ---- Lesson 5 ---- */
   {id:"d1u9-q25", lesson:"d1u9-l5", level:1, q:"What does an orientation sign do?", options:[
     {t:"Shows where you are and what is around you", ok:true, why:"For example, a map with “You are here”."},
     {t:"Points the way with an arrow", why:"That is a directional sign."},
     {t:"Names the place you have arrived at", why:"That is an identification sign."},
     {t:"States a rule", why:"That is a rules sign."}
   ]},
   {id:"d1u9-q26", lesson:"d1u9-l5", level:2, q:"A directional sign lists the café to the right and the elevators to the left. Where should the left arrow go?", options:[
     {t:"At the left edge of the sign", ok:true, why:"Each arrow goes on the side it points."},
     {t:"At the right edge, so that all the arrows on the sign line up in one neat column", why:"Lined-up arrows that point the other way confuse readers."},
     {t:"In the middle", why:"The side should match the direction."},
     {t:"Under the café", why:"That links the arrow to the wrong place."}
   ]},
   {id:"d1u9-q27", lesson:"d1u9-l5", level:1, q:"What did Harry Beck’s 1933 map of the London Underground give up to be clearer?", options:[
     {t:"True distances and shapes", ok:true, why:"It is a schematic map: straight lines and even spacing."},
     {t:"The names of the stations, which were replaced with numbers and small pictures", why:"The names stayed."},
     {t:"Color", why:"It used colored lines."},
     {t:"The connections between lines", why:"Showing connections was its main strength."}
   ]},
   {id:"d1u9-q28", lesson:"d1u9-l5", level:3, q:"A you-are-here map in a park has north at the top, but people reading it face south. What will many of them do?", options:[
     {t:"Walk the wrong way", ok:true, why:"They assume that up on the map means ahead. Levine’s alignment rule says to turn the map to match the view."},
     {t:"Turn it in their mind easily", why:"Many people can’t do this reliably."},
     {t:"Ignore the map", why:"They read it, but misread directions."},
     {t:"Look for north", why:"Most people don’t check north first."}
   ]},
   {id:"d1u9-q29", lesson:"d1u9-l5", level:2, q:"Why did Lance Wyman give each Mexico City Metro station an icon?", options:[
     {t:"So riders could find stations by picture as well as name", ok:true, why:"Each icon linked to the station’s name or place."},
     {t:"So the city could save money by printing fewer words on the signs in each station", why:"The names stayed on the signs."},
     {t:"For the 1964 Olympics", why:"The Metro opened in 1969."},
     {t:"To show which lines were fastest", why:"The icons stood for stations, not for speed."}
   ]},
   {id:"d1u9-q30", lesson:"d1u9-l5", level:2, q:"A hospital map says “follow the blue line to X-ray”. What should be added?", options:[
     {t:"A name or number for the line", ok:true, why:"Color must not be the only signal."},
     {t:"A brighter blue, so that the line stands out more clearly against the white floor", why:"Brighter color still leaves out people who can’t tell colors apart."},
     {t:"More lines", why:"More lines make it harder."},
     {t:"Nothing", why:"Color alone excludes some visitors."}
   ]},
   /* ---- Lesson 6 ---- */
   {id:"d1u9-q31", lesson:"d1u9-l6", level:1, q:"What is chartjunk, in Tufte’s sense?", options:[
     {t:"Decoration in a chart that carries no data", ok:true, why:"Examples are heavy grids, 3D effects and pictures behind bars."},
     {t:"A chart with unreliable data", why:"That is a data problem, not chartjunk."},
     {t:"Any chart with color", why:"Color can carry data."},
     {t:"An old chart", why:"Age doesn’t make a chart junk."}
   ]},
   {id:"d1u9-q32", lesson:"d1u9-l6", level:2, q:"A value doubles. A designer draws a square twice as wide and twice as tall. What is the lie factor?", options:[
     {t:"3", ok:true, why:"The area grows from 1 to 4, an increase of 300%, while the value grows by 100%: 300 ÷ 100 = 3."},
     {t:"4, because the area of the square has grown four times compared with the first square", why:"4 is how many times bigger the area is; the lie factor compares the two percent increases."},
     {t:"1", why:"1 would be honest; this graphic exaggerates."},
     {t:"2", why:"2 divides the two ratios (4 ÷ 2). Tufte’s lie factor divides the percent increases: 300% ÷ 100%."}
   ]},
   {id:"d1u9-q33", lesson:"d1u9-l6", level:1, q:"Where should bars in a bar chart start?", options:[
     {t:"At zero", ok:true, why:"Bar length must be proportional to the value."},
     {t:"Just below the smallest value, so that the differences between the bars are easy to see", why:"That exaggerates the differences."},
     {t:"At the average", why:"That is a different chart."},
     {t:"Anywhere", why:"A non-zero start misleads."}
   ]},
   {id:"d1u9-q34", lesson:"d1u9-l6", level:2, q:"What did Bateman and colleagues (2010) find?", options:[
     {t:"Decorated charts were remembered better weeks later", ok:true, why:"They were also read about as accurately. It was a small study of 20 people."},
     {t:"Decorated charts were always misread by people, so decoration should never be used", why:"Accuracy was about the same as for plain charts."},
     {t:"3D charts are the most accurate", why:"The study didn’t test 3D, and 3D distorts."},
     {t:"Color makes no difference", why:"The study was about illustrations, not color."}
   ]},
   {id:"d1u9-q35", lesson:"d1u9-l6", level:3, q:"An infographic says “Crime DOUBLED!” and shows only two years, 2019 and 2024. What is the main concern?", options:[
     {t:"Cherry-picked years may hide the trend", ok:true, why:"Two chosen years can hide ups and downs in between."},
     {t:"The headline is in capital letters, which are harder to read than small letters", why:"Capitals are a style issue; the data choice is the bigger problem."},
     {t:"It doesn’t use a pie chart", why:"A pie chart is not the right fix."},
     {t:"The numbers should be rounded", why:"Rounding doesn’t fix a chosen time window."}
   ]},
   {id:"d1u9-q36", lesson:"d1u9-l6", level:1, q:"Who made hand-drawn charts of African American life for the 1900 Paris Exposition?", options:[
     {t:"W. E. B. Du Bois and a team at Atlanta University", ok:true, why:"The Library of Congress keeps them online."},
     {t:"Florence Nightingale, after her work in army hospitals during the Crimean War", why:"Nightingale’s diagrams were about soldiers’ deaths, in 1858."},
     {t:"Otto Neurath", why:"Neurath started his work in Vienna in 1925."},
     {t:"Edward Tufte", why:"Tufte wrote about charts in 1983."}
   ]},
   /* ---- Lesson 7 ---- */
   {id:"d1u9-q37", lesson:"d1u9-l7", level:1, q:"What does Isotype stand for?", options:[
     {t:"International System Of TYpographic Picture Education", ok:true, why:"The name was used from around 1935."},
     {t:"International Standard for Organized TYpe", why:"It was a picture system, not a type standard."},
     {t:"Icons, Symbols and TYpe", why:"That is not the name."},
     {t:"It is not short for anything", why:"It is an acronym."}
   ]},
   {id:"d1u9-q38", lesson:"d1u9-l7", level:2, q:"In an Isotype chart, each symbol is 5 cars. A row must show 35 cars. How many symbols?", options:[
     {t:"7", ok:true, why:"35 ÷ 5 = 7 symbols of the same size."},
     {t:"35, one symbol for each car, so that readers can count every single car", why:"Each symbol stands for 5 cars."},
     {t:"5", why:"5 is the value of one symbol."},
     {t:"One symbol 7 times bigger", why:"Isotype repeats symbols; it never enlarges them."}
   ]},
   {id:"d1u9-q39", lesson:"d1u9-l7", level:1, q:"Who drew the Isotype symbols?", options:[
     {t:"Gerd Arntz", ok:true, why:"He cut them as linocuts so they could be repeated exactly."},
     {t:"Marie Reidemeister, who planned how each chart should look and what it should say", why:"She was the transformer; Arntz drew the symbols."},
     {t:"Otto Neurath", why:"He directed the project."},
     {t:"Harry Beck", why:"Beck designed the London Underground map."}
   ]},
   {id:"d1u9-q40", lesson:"d1u9-l7", level:2, q:"Why do Isotype rows line up at one edge?", options:[
     {t:"So rows compare like bars", ok:true, why:"Aligned rows make the longer row easy to see."},
     {t:"To save paper", why:"The reason is comparison."},
     {t:"So the symbols can be printed larger", why:"Every symbol stays the same size; lining up is for comparison."},
     {t:"So every row ends at the same point", why:"Rows end at different points; that difference is the comparison."}
   ]},
   {id:"d1u9-q41", lesson:"d1u9-l7", level:2, q:"An icon array shows 7 in 100. What makes it easier to read?", options:[
     {t:"Grouping the 7 colored icons together", ok:true, why:"Grouped icons are easy to count, and the 100 stays visible."},
     {t:"Scattering the 7 colored icons at random, which feels more like real chance", why:"Scattered icons are hard to count."},
     {t:"Showing only the 7 icons", why:"Readers need the total too."},
     {t:"Making the 7 icons bigger", why:"Size changes distort the comparison."}
   ]},
   {id:"d1u9-q42", lesson:"d1u9-l7", level:3, q:"A designer restyles a bar chart for a poster and starts the bars at 50 to “make it fit”. What is wrong?", options:[
     {t:"The restyling changed the scale", ok:true, why:"Bars must start at zero; restyling must never change the scale."},
     {t:"Nothing, as long as the typefaces and colors match the rest of the poster", why:"Matching style doesn’t excuse a misleading scale."},
     {t:"Posters can’t have charts", why:"Posters can show charts, honestly drawn."},
     {t:"Bars should be gray", why:"Color is not the problem here."}
   ]},
   /* ---- Lesson 8 ---- */
   {id:"d1u9-q43", lesson:"d1u9-l8", level:1, q:"What is an icon grid?", options:[
     {t:"A square of small units icons are drawn on", ok:true, why:"Many screen sets use 24 × 24 units."},
     {t:"A home-screen layout", why:"That is a layout; the icon grid is for drawing one icon."},
     {t:"A chart made of icons", why:"That is an Isotype chart or icon array."},
     {t:"A filter in a photo app", why:"It is a drawing guide."}
   ]},
   {id:"d1u9-q44", lesson:"d1u9-l8", level:2, q:"In a set of line icons, one icon has a much thinner line. What rule does it break?", options:[
     {t:"One stroke weight for the set", ok:true, why:"All lines should be the same thickness."},
     {t:"One color for the set, because thin lines always look like a lighter color", why:"The weight is the rule broken here."},
     {t:"The live area", why:"The live area is about padding."},
     {t:"Optical overshoot", why:"Overshoot is about round shapes."}
   ]},
   {id:"d1u9-q45", lesson:"d1u9-l8", level:1, q:"Why does a round icon go slightly past the keyline square?", options:[
     {t:"So it looks the same size as square icons", ok:true, why:"Round shapes look smaller at the same height, so designers draw them a little bigger. This is optical overshoot."},
     {t:"Because round shapes are always drawn first and the other shapes are made to fit them", why:"The reason is how the eye sees size."},
     {t:"To save space", why:"It uses a little more space."},
     {t:"To leave room for a text label inside the icon", why:"Labels go outside icons; the overshoot is about how the eye sees size."}
   ]},
   {id:"d1u9-q46", lesson:"d1u9-l8", level:2, q:"Which group of Design Lab symbols makes a consistent line set?", options:[
     {t:"Clock, Book, Bicycle, Globe", ok:true, why:"All four are drawn with lines."},
     {t:"Clock, House, Heart, Globe, which are all common symbols in apps", why:"House and Heart are solid."},
     {t:"Person, People, Heart, House", why:"These are solid, not line symbols."},
     {t:"Cup, Book, Star, Bus", why:"Book is a line symbol; the others are solid."}
   ]},
   {id:"d1u9-q47", lesson:"d1u9-l8", level:3, q:"An icon set is for an app used in many countries. One icon shows an OK hand sign. What is the risk?", options:[
     {t:"The gesture is rude in some places", ok:true, why:"Gesture meanings vary between cultures; avoid them in icons."},
     {t:"Hands use more nodes than other shapes, so the file becomes too large for phones", why:"File size is not the issue."},
     {t:"It breaks the stroke weight", why:"It could match the stroke and still offend."},
     {t:"There is no risk", why:"Gestures don’t travel well."}
   ]},
   {id:"d1u9-q48", lesson:"d1u9-l8", level:2, q:"Why avoid letters or words inside icons?", options:[
     {t:"They must be translated for other languages", ok:true, why:"Text inside icons breaks in other languages and is hard to read small."},
     {t:"Letters are always too thin to see, even when the icon is shown at a large size", why:"The main reason is translation."},
     {t:"Icons with letters can’t be vectors", why:"They can be vectors."},
     {t:"Letters break the live area", why:"The problem is language."}
   ]},
   /* ---- Lesson 9 ---- */
   {id:"d1u9-q49", lesson:"d1u9-l9", level:1, q:"What should the alt text of a decorative border be?", options:[
     {t:"Empty", ok:true, why:"Screen readers skip it, as they should."},
     {t:"A full description of the pattern, its colors and its shapes, so that nothing is missed", why:"Describing decoration wastes the listener’s time."},
     {t:"“Image”", why:"That tells the listener nothing."},
     {t:"The file name", why:"File names are not helpful."}
   ]},
   {id:"d1u9-q50", lesson:"d1u9-l9", level:2, q:"A button shows a printer icon. What is its best accessible name?", options:[
     {t:"Print", ok:true, why:"A functional image is named by its action."},
     {t:"Printer icon, black, on a white button in the top right corner of the screen", why:"That describes the look and the place, not the action."},
     {t:"Image of a printer", why:"It describes the look."},
     {t:"Icon", why:"It doesn’t say what happens."}
   ]},
   {id:"d1u9-q51", lesson:"d1u9-l9", level:1, q:"What contrast does WCAG 2.2 ask for icons and the needed parts of graphics?", options:[
     {t:"At least 3 : 1", ok:true, why:"This is success criterion 1.4.11, Non-text Contrast."},
     {t:"At least 7 : 1, the same as the highest level for small text in the guidelines", why:"7 : 1 is the AAA level for text."},
     {t:"At least 1.5 : 1", why:"That is far too low."},
     {t:"No contrast rule", why:"Rule 1.4.11 covers graphics."}
   ]},
   {id:"d1u9-q52", lesson:"d1u9-l9", level:2, q:"A chart uses a red line and a green line with a legend. What is the best fix for readers with color vision deficiency?", options:[
     {t:"Label each line at its end", ok:true, why:"Direct labels carry the meaning without color."},
     {t:"Make the colors brighter", why:"Some people still can’t tell them apart; add a second signal."},
     {t:"Remove the legend", why:"Without labels, the lines can’t be told apart."},
     {t:"Use thicker lines", why:"Thickness alone doesn’t say which is which."}
   ]},
   {id:"d1u9-q53", lesson:"d1u9-l9", level:3, q:"A detailed map of a campus is put on a website. What text alternative is best?", options:[
     {t:"A short alt text plus directions in words", ok:true, why:"A complex image needs a short alt text and a long description."},
     {t:"A long list of every building on the campus in the alt text, with all their room numbers", why:"Long details belong in a description on the page."},
     {t:"Empty alt", why:"The map is informative, not decorative."},
     {t:"“Map”", why:"That doesn’t give its information."}
   ]},
   {id:"d1u9-q54", lesson:"d1u9-l9", level:1, q:"What does WCAG 2.2 rule 2.5.8 set?", options:[
     {t:"A minimum size for tap targets", ok:true, why:"It asks for at least 24 × 24 CSS pixels, or enough space around smaller targets."},
     {t:"A minimum contrast for text in buttons and links on every page of a website", why:"Contrast is in rules 1.4.3 and 1.4.11."},
     {t:"A maximum number of icons", why:"There is no such rule."},
     {t:"Alt text length", why:"WCAG sets no fixed length."}
   ]},
   /* ---- Lesson 10 ---- */
   {id:"d1u9-q55", lesson:"d1u9-l10", level:1, q:"What should you decide before choosing symbols for an explainer?", options:[
     {t:"The message and the icon-set rules", ok:true, why:"Style, stroke, size and color follow from the plan."},
     {t:"The prettiest symbols", why:"Looks come after the message and the rules."},
     {t:"The file format", why:"That comes at the end."},
     {t:"The price of printing", why:"The price is useful later, but it is not the first decision."}
   ]},
   {id:"d1u9-q56", lesson:"d1u9-l10", level:2, q:"A tester remembers only one of four rules after ten seconds. Which change is most likely to help?", options:[
     {t:"A picture next to each numbered rule", ok:true, why:"Pictures with words, in a clear order, help memory and readers with little English."},
     {t:"More decoration around the edges of the page, so that the page catches the eye", why:"Decoration doesn’t help people remember the rules."},
     {t:"Smaller text", why:"Smaller text is harder to read."},
     {t:"A longer title", why:"The title is not the problem."}
   ]},
   {id:"d1u9-q57", lesson:"d1u9-l10", level:2, q:"Your explainer mixes Heart (solid), Clock (line) and Cup (solid). What is the fix?", options:[
     {t:"Use one style throughout", ok:true, why:"Choose all solid symbols, or draw a line set."},
     {t:"Give each symbol a different color, so that the differences in style look intended", why:"Different colors make it look even less like one family."},
     {t:"Make the Clock bigger", why:"Size doesn’t fix style."},
     {t:"Remove all labels", why:"Labels help; style is the issue."}
   ]},
   {id:"d1u9-q58", lesson:"d1u9-l10", level:1, q:"Which free tool is best for drawing your own scalable icon set?", options:[
     {t:"Inkscape", ok:true, why:"It is a free vector app. It needs a computer, and it saves SVG files."},
     {t:"A photo editor", why:"Pixel pictures blur when enlarged."},
     {t:"A spreadsheet", why:"Spreadsheets make charts."},
     {t:"A word processor", why:"It isn’t made for drawing icons."}
   ]},
   {id:"d1u9-q59", lesson:"d1u9-l10", level:3, q:"In your final explainer, the Warning symbol stands for “No raw meat, fish or eggs”. A tester says it only means “be careful”. What is the best response?", options:[
     {t:"Keep the words; later draw a clearer icon", ok:true, why:"The label carries the meaning now; a better icon can follow."},
     {t:"Remove the words, so that the symbol has to work on its own and people learn it", why:"Removing the words makes the rule harder to understand."},
     {t:"Make the triangle red", why:"Color doesn’t add the meaning “no meat”."},
     {t:"Add a second Warning symbol to make it stronger", why:"Two warnings still say “be careful”, not “no meat”."}
   ]},
   {id:"d1u9-q60", lesson:"d1u9-l10", level:2, q:"Why compare the starting and final versions of the explainer?", options:[
     {t:"To see and name what you learned", ok:true, why:"Naming the changes helps you use them again."},
     {t:"To prove that the first version was a complete failure and should be deleted", why:"The first version is a record of where you started."},
     {t:"Because the lab requires it", why:"The purpose is learning."},
     {t:"To choose the better colors", why:"The comparison covers much more than color."}
   ]}
  ]
});

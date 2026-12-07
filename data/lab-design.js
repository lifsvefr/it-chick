/* Design Lab starting documents (labs/design.html). A lesson link names one with start:"<id>" ({lab:"design", start:"flyer-plain", …}).
   Units: print formats in points (1/72 inch), screen and social formats in pixels. Fonts are Design Lab font ids (see shared/designlab.js).
   Blocks: text {text, font, weight, size, lh, color, align, track, caps, hyph} · image {src:"gen:<pattern>:<seed>", pal:[…], radius} · shape {fill, shape:"rect"|"pill"|"ellipse"|"line"|"triangle"|"diamond"|"drop"|"star"|"arc", radius (rect), thick (arc), cap ("round" | "square": line and arc ends; a line without cap has square ends), arrow ("end" | "both": line only)} · icon {icon:"<symbol id>", fill, cap ("square" for square line ends; round by default)} with w = h (symbol ids: the ICONS list in shared/designlab.js, e.g. clock, pin, heart, chick)
   Any block: opacity (0.1–1) and rot (degrees, −180 to 180, clockwise about its center). A line fills its box: a 4 × 200 line stands upright. Text never breaks inside a word unless hyph:true.
   Image blocks may also carry pcol ("mine" | "gray" | "custom") with pcA, pcB (the two Custom colors): the Pattern colors choice in the lab.
   Messy presets (card-messy, poster-messy, screen-cluttered, explainer-plain) start badly on purpose, so a lesson has something to fix. tools/check_designlab.py
   audits them (alignment, spacing, edges, sizes and fonts, contrast, focal point): keep each one flawed in the way its name says, and readable.
   icon-grid uses the "icon" format: a 24 × 24 unit square (20 px a unit) drawn with a safe area and keylines; its grid is the units.
   spread-blank uses the "spread" format: two A4 pages (1190 × 842 pt) with a fold in the middle; grid.cols counts the columns on each page.
   Photo blocks (src "photo:…", added on the learner's device) may carry a crop: pfit ("fill" | "fit"), pz (zoom 1–3), px and py (position 0–100).
   Writers may ask for more presets: add one here and tools/validate.js accepts its id. */
window.DLAB_PRESETS = [
  {id:"flyer-plain", name:"Plain event flyer", blurb:"A dull flyer with everything the same size, centered and crowded. Redesign it.",
    doc:{fmt:"a5", w:420, h:595, bg:"#ffffff", grid:{cols:6, gutter:10, margin:28, rows:8, baseline:12}, blocks:[
      {id:"b1", kind:"text", x:28, y:70, w:364, text:"Community Garden Open Day", font:"inter", weight:400, size:20, lh:1.3, color:"#222222", align:"center"},
      {id:"b2", kind:"text", x:28, y:104, w:364, text:"Saturday, May 16, 10 a.m. to 3 p.m.", font:"inter", weight:400, size:15, lh:1.3, color:"#222222", align:"center"},
      {id:"b3", kind:"text", x:28, y:128, w:364, text:"Riverside Community Garden, 42 Mill Lane", font:"inter", weight:400, size:15, lh:1.3, color:"#222222", align:"center"},
      {id:"b4", kind:"text", x:28, y:158, w:364, text:"Free seedlings to take home, a composting demonstration, a planting corner for children, and tea and cake. Everyone is welcome and no gardening experience is needed. Bring gloves if you have them.", font:"inter", weight:400, size:13, lh:1.3, color:"#222222", align:"center"},
      {id:"b5", kind:"text", x:28, y:236, w:364, text:"Sign up for a free plot at the welcome tent.", font:"inter", weight:400, size:13, lh:1.3, color:"#222222", align:"center"},
      {id:"b6", kind:"image", x:150, y:270, w:120, h:80, src:"gen:leaves:7", pal:["#e9f1e4","#6f9a5b","#3f6b3a","#a7c48f","#d8b45a"], radius:0}
    ]}},
  {id:"poster-blank", name:"Blank poster", blurb:"An empty A4 page with a six-column grid.",
    doc:{fmt:"a4", w:595, h:842, bg:"#ffffff", grid:{cols:6, gutter:12, margin:36, rows:8, baseline:12}, blocks:[]}},
  {id:"card-business", name:"Business card", blurb:"A plain US-size business card (3.5 × 2 inches).",
    doc:{fmt:"card", w:252, h:144, bg:"#ffffff", grid:{cols:4, gutter:8, margin:14, rows:4, baseline:6}, blocks:[
      {id:"b1", kind:"text", x:14, y:16, w:224, text:"Rosa Delgado", font:"inter", weight:700, size:14, lh:1.2, color:"#222222", align:"left"},
      {id:"b2", kind:"text", x:14, y:36, w:224, text:"Bicycle repair and restoration", font:"inter", weight:400, size:9, lh:1.3, color:"#222222", align:"left"},
      {id:"b3", kind:"text", x:14, y:92, w:224, text:"Spoke & Chain, 18 Harbor Street\n+1 555 0142 · rosa@example.com", font:"inter", weight:400, size:8, lh:1.4, color:"#222222", align:"left"}
    ]}},
  {id:"social-square", name:"Square social post", blurb:"A 1080 × 1080 post for a repair café.",
    doc:{fmt:"square", w:1080, h:1080, bg:"#fbf7f0", grid:{cols:6, gutter:24, margin:72, rows:6, baseline:24}, blocks:[
      {id:"b1", kind:"image", x:0, y:0, w:1080, h:520, src:"gen:waves:3", pal:["#f3e2c7","#e07a4d","#2f6f73","#f2b84b","#1d3b3a"], radius:0},
      {id:"b2", kind:"text", x:72, y:584, w:936, text:"Repair Café", font:"inter", weight:700, size:110, lh:1.05, color:"#1d3b3a", align:"left"},
      {id:"b3", kind:"text", x:72, y:722, w:780, text:"Bring something broken. Leave with it fixed.", font:"inter", weight:400, size:46, lh:1.25, color:"#1d3b3a", align:"left"},
      {id:"b4", kind:"text", x:72, y:930, w:936, text:"Sunday, June 7 · 1 to 4 p.m. · Library hall", font:"inter", weight:600, size:34, lh:1.3, color:"#e07a4d", align:"left"}
    ]}},
  {id:"article-page", name:"Article page", blurb:"A one-page article with a headline, an image and two columns of text.",
    doc:{fmt:"a4", w:595, h:842, bg:"#ffffff", grid:{cols:6, gutter:14, margin:48, rows:10, baseline:14}, blocks:[
      {id:"b1", kind:"text", x:48, y:52, w:499, text:"CITY LIFE", font:"inter", weight:700, size:9, lh:1.4, color:"#a24a28", align:"left", track:120},
      {id:"b2", kind:"text", x:48, y:70, w:420, text:"Why our street trees matter more than we think", font:"baskervville", weight:700, size:26, lh:1.2, color:"#1b1b1b", align:"left"},
      {id:"b3", kind:"text", x:48, y:142, w:420, text:"Shade, cleaner air and calmer streets: a short guide to the trees we walk past every day.", font:"opensans", weight:400, size:13, lh:1.4, color:"#444444", align:"left"},
      {id:"b4", kind:"image", x:48, y:196, w:499, h:210, src:"gen:hills:11", pal:["#dfeee8","#9cc5a1","#5b8c5a","#2f5d50","#f4d58d"], radius:0},
      {id:"b5", kind:"text", x:48, y:412, w:499, text:"A row of plane trees on Station Road, planted in the 1950s.", font:"opensans", weight:400, size:9, lh:1.4, color:"#666666", align:"left"},
      {id:"b6", kind:"text", x:48, y:444, w:242, text:"On a hot afternoon, the pavement under a large tree can feel several degrees cooler than the open road a few steps away. Leaves shade the ground, and water evaporating from them cools the air around them.\n\nTrees also catch dust on their leaves, slow down rainwater so drains overflow less often, and give birds and insects somewhere to live.", font:"opensans", weight:400, size:10.5, lh:1.45, color:"#222222", align:"left"},
      {id:"b7", kind:"text", x:305, y:444, w:242, text:"Street trees need care to do all this. Young trees need water in their first summers, and roots need space under the pavement.\n\nMany cities now ask residents to help: adopting a tree, watering it in dry weeks and reporting damage. A few minutes a week can keep a tree healthy for decades.", font:"opensans", weight:400, size:10.5, lh:1.45, color:"#222222", align:"left"}
    ]}},
  {id:"app-screen", name:"App screen", blurb:"A phone screen for booking a table, ready to redesign.",
    doc:{fmt:"phone", w:390, h:844, bg:"#ffffff", grid:{cols:4, gutter:16, margin:20, rows:12, baseline:8}, blocks:[
      {id:"b1", kind:"shape", x:0, y:0, w:390, h:96, fill:"#3a3a3a", shape:"rect", radius:0},
      {id:"b2", kind:"text", x:20, y:52, w:350, text:"Book a table", font:"inter", weight:600, size:22, lh:1.2, color:"#ffffff", align:"left"},
      {id:"b3", kind:"image", x:20, y:120, w:350, h:190, src:"gen:mosaic:5", pal:["#f6d6ad","#e9967a","#c0504d","#5b7f95","#f3efe6"], radius:12},
      {id:"b4", kind:"text", x:20, y:326, w:350, text:"Lantern Noodle Bar", font:"inter", weight:600, size:20, lh:1.25, color:"#222222", align:"left"},
      {id:"b5", kind:"text", x:20, y:356, w:350, text:"Open today until 10 p.m. · 0.4 miles away · Noodles, dumplings, vegetarian dishes", font:"inter", weight:400, size:14, lh:1.4, color:"#777777", align:"left"},
      {id:"b6", kind:"text", x:20, y:420, w:350, text:"Date: Friday, June 12\nTime: 7:30 p.m.\nPeople: 2", font:"inter", weight:400, size:15, lh:1.6, color:"#222222", align:"left"},
      {id:"b7", kind:"shape", x:20, y:740, w:350, h:52, fill:"#9a9a9a", shape:"pill", radius:26},
      {id:"b8", kind:"text", x:20, y:755, w:350, text:"Reserve", font:"inter", weight:400, size:16, lh:1.3, color:"#f0f0f0", align:"center"},
      {id:"b9", kind:"text", x:20, y:802, w:350, text:"Cancel", font:"inter", weight:400, size:14, lh:1.3, color:"#9a9a9a", align:"center"}
    ]}},
  {id:"card-messy", name:"Messy business card", blurb:"Mixed alignments, uneven gaps, text jammed against the edges, and five typefaces. Fix it.",
    doc:{fmt:"card", w:252, h:144, bg:"#ffffff", grid:{cols:4, gutter:8, margin:14, rows:4, baseline:6}, blocks:[
      {id:"b1", kind:"text", x:30, y:5, w:192, text:"Rosa Delgado", font:"bodoni", weight:700, size:15, lh:1.2, color:"#222222", align:"center"},
      {id:"b2", kind:"text", x:92, y:29, w:156, text:"Bicycle repair and restoration", font:"pacifico", weight:400, size:9, lh:1.3, color:"#333333", align:"right"},
      {id:"b3", kind:"text", x:44, y:70, w:150, text:"Spoke & Chain, 18 Harbor Street", font:"zillaslab", weight:400, size:8, lh:1.3, color:"#222222", align:"left"},
      {id:"b4", kind:"text", x:4, y:112, w:110, text:"rosa@example.com", font:"jost", weight:400, size:7, lh:1.3, color:"#444444", align:"left"},
      {id:"b5", kind:"text", x:140, y:127, w:108, text:"+1 555 0142", font:"inter", weight:600, size:11, lh:1.2, color:"#222222", align:"right"}
    ]}},
  {id:"poster-messy", name:"Flat centered poster", blurb:"Every line centered and the same size, so nothing leads. Give it hierarchy.",
    doc:{fmt:"a4", w:595, h:842, bg:"#ffffff", grid:{cols:6, gutter:12, margin:36, rows:8, baseline:12}, blocks:[
      {id:"b1", kind:"text", x:36, y:250, w:523, text:"Night Market by the River", font:"inter", weight:400, size:18, lh:1.3, color:"#333333", align:"center"},
      {id:"b2", kind:"text", x:36, y:292, w:523, text:"Friday, August 21", font:"inter", weight:400, size:18, lh:1.3, color:"#333333", align:"center"},
      {id:"b3", kind:"text", x:36, y:334, w:523, text:"6 p.m. to 11 p.m.", font:"inter", weight:400, size:18, lh:1.3, color:"#333333", align:"center"},
      {id:"b4", kind:"text", x:36, y:376, w:523, text:"Riverside Park, East Gate", font:"inter", weight:400, size:18, lh:1.3, color:"#333333", align:"center"},
      {id:"b5", kind:"text", x:36, y:418, w:523, text:"Street food from 30 stalls", font:"inter", weight:400, size:18, lh:1.3, color:"#333333", align:"center"},
      {id:"b6", kind:"text", x:36, y:460, w:523, text:"Live music and a lantern walk", font:"inter", weight:400, size:18, lh:1.3, color:"#333333", align:"center"},
      {id:"b7", kind:"text", x:36, y:502, w:523, text:"Free entry · Everyone welcome", font:"inter", weight:400, size:18, lh:1.3, color:"#333333", align:"center"},
      {id:"b8", kind:"icon", x:285, y:544, w:24, h:24, icon:"moon", fill:"#333333"}
    ]}},
  {id:"screen-cluttered", name:"Cluttered app screen", blurb:"A booking screen where a loud photo, a badge and a big orange button all beat Reserve. Make Reserve the focal point.",
    doc:{fmt:"phone", w:390, h:844, bg:"#ffffff", grid:{cols:4, gutter:16, margin:20, rows:12, baseline:8}, blocks:[
      {id:"b1", kind:"shape", x:0, y:0, w:390, h:88, fill:"#1d3b3a", shape:"rect", radius:0},
      {id:"b2", kind:"text", x:20, y:46, w:260, text:"Lantern Noodle Bar", font:"inter", weight:700, size:20, lh:1.2, color:"#ffffff", align:"left"},
      {id:"b3", kind:"icon", x:322, y:40, w:32, h:32, icon:"bell", fill:"#f2b84b"},
      {id:"b4", kind:"image", x:0, y:88, w:390, h:250, src:"gen:mosaic:5", pal:["#f2b84b","#e03131","#1c7ed6","#2f9e44","#f76707"], radius:0},
      {id:"b5", kind:"shape", x:250, y:290, w:120, h:120, fill:"#c92a2a", shape:"ellipse"},
      {id:"b6", kind:"text", x:258, y:328, w:104, text:"20% OFF", font:"inter", weight:800, size:22, lh:1.1, color:"#ffffff", align:"center"},
      {id:"b7", kind:"text", x:20, y:360, w:220, text:"Book a table", font:"inter", weight:600, size:20, lh:1.2, color:"#222222", align:"left"},
      {id:"b8", kind:"text", x:20, y:428, w:350, text:"Open today until 10 p.m. · 0.4 miles away · Noodles, dumplings, vegetarian dishes", font:"inter", weight:400, size:14, lh:1.4, color:"#555555", align:"left"},
      {id:"b9", kind:"icon", x:20, y:490, w:44, h:44, icon:"heart", fill:"#e03131"},
      {id:"b10", kind:"icon", x:80, y:490, w:44, h:44, icon:"chat", fill:"#1c7ed6"},
      {id:"b11", kind:"icon", x:140, y:490, w:44, h:44, icon:"star", fill:"#e8590c"},
      {id:"b12", kind:"text", x:20, y:552, w:350, text:"Date: Friday, June 12\nTime: 7:30 p.m.\nPeople: 2", font:"inter", weight:400, size:15, lh:1.6, color:"#222222", align:"left"},
      {id:"b13", kind:"shape", x:20, y:650, w:350, h:64, fill:"#f59f00", shape:"pill"},
      {id:"b14", kind:"text", x:20, y:670, w:350, text:"ORDER DELIVERY INSTEAD", font:"inter", weight:800, size:18, lh:1.3, color:"#1d1410", align:"center"},
      {id:"b15", kind:"shape", x:20, y:740, w:150, h:44, fill:"#eeeeee", shape:"pill"},
      {id:"b16", kind:"text", x:20, y:752, w:150, text:"Reserve", font:"inter", weight:400, size:15, lh:1.3, color:"#5f5f5f", align:"center"},
      {id:"b17", kind:"text", x:190, y:752, w:180, text:"Cancel", font:"inter", weight:400, size:15, lh:1.3, color:"#5f5f5f", align:"center"}
    ]}},
  {id:"explainer-plain", name:"Plain explainer", blurb:"A one-page explainer about a community fridge. Everything is the same size, with no headings or icons. Give it structure.",
    doc:{fmt:"a4", w:595, h:842, bg:"#ffffff", grid:{cols:6, gutter:14, margin:48, rows:10, baseline:14}, blocks:[
      {id:"b1", kind:"text", x:48, y:60, w:499, text:"The Elm Street Community Fridge", font:"inter", weight:400, size:11, lh:1.4, color:"#333333", align:"left"},
      {id:"b2", kind:"text", x:48, y:89, w:499, text:"What it is: a shared fridge outside the community center on Elm Street. Neighbors leave food they don’t need, and anyone can take what they need. It is free, and nobody asks questions.", font:"inter", weight:400, size:11, lh:1.4, color:"#333333", align:"left"},
      {id:"b3", kind:"text", x:48, y:134, w:499, text:"How to give food: bring fresh fruit and vegetables, bread, dairy, sealed packaged food or home-cooked meals. Label home-cooked food with what it is, the date you made it and any allergens, such as nuts, milk or gluten. Put new food behind older food, so the oldest is taken first.", font:"inter", weight:400, size:11, lh:1.4, color:"#333333", align:"left"},
      {id:"b4", kind:"text", x:48, y:210, w:499, text:"How to take food: take what you need for today and tomorrow, and leave the rest for others. You don’t need to sign up or explain anything. Please close the door firmly afterwards.", font:"inter", weight:400, size:11, lh:1.4, color:"#333333", align:"left"},
      {id:"b5", kind:"text", x:48, y:255, w:499, text:"What’s not allowed: raw meat or fish, alcohol, opened cans or jars, food past its use-by date, and anything that has been reheated. Please don’t leave food on top of the fridge or bags on the ground.", font:"inter", weight:400, size:11, lh:1.4, color:"#333333", align:"left"},
      {id:"b6", kind:"text", x:48, y:315, w:499, text:"Opening hours: every day from 7 a.m. to 10 p.m. Volunteers clean the fridge each morning at 8 a.m. and check the dates each evening.", font:"inter", weight:400, size:11, lh:1.4, color:"#333333", align:"left"},
      {id:"b7", kind:"text", x:48, y:360, w:499, text:"Questions? Ask at the community center front desk.", font:"inter", weight:400, size:11, lh:1.4, color:"#333333", align:"left"}
    ]}},
  {id:"icon-grid", name:"Icon grid (24 units)", blurb:"A 24 × 24 unit square with a safe area and keylines, for drawing one icon. Blocks snap to whole units.",
    doc:{fmt:"icon", w:480, h:480, bg:"#ffffff", grid:{cols:20, gutter:0, margin:40, rows:20, baseline:20}, blocks:[]}},
  {id:"spread-blank", name:"Blank two-page spread", blurb:"Two empty A4 pages side by side, with a six-column grid on each page and the center fold marked.",
    doc:{fmt:"spread", w:1190, h:842, bg:"#ffffff", grid:{cols:6, gutter:12, margin:36, rows:8, baseline:12}, blocks:[]}}
];

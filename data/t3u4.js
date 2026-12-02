/* Track 3 · Unit 4 · Charts that tell the truth */
ICA.addUnit({
  id:"t3u4", track:"t3", n:4, title:"Charts that tell the truth", icon:"📈",
  apps:{ms:"Excel", google:"Google Sheets", libre:"LibreOffice Calc", apple:"Numbers"},
  blurb:"Twelve short lessons on making and reading honest charts. Choose a chart for the question, set axes and scales honestly, use color that everyone can see, spot and fix chart tricks, show uncertainty, and add the words that let a chart stand on its own. You build text charts in the Python Lab and palettes in the Web Lab, so nearly everything works on a phone.",
  goals:[
    "Choose a chart for the question, knowing why positions on a shared scale are read more accurately than angles, areas or shades",
    "Decide when an axis must start at zero, read log scales, and compare growth with an index instead of two y axes",
    "Use color for a clear job, with palettes and contrast that work for people with color-vision deficiency",
    "Spot and fix misleading chart choices, and show uncertainty with clearly labeled error bars, ranges and frequency pictures",
    "Write statement titles, notes, alt text and data tables, and choose a tool that fits the job"
  ],
  read:[
    {book:"wilke", where:"Part I, Chapters 2–16 (“Visualizing data: Mapping data onto aesthetics” to “Visualizing uncertainty”) and Part II, Chapters 17–26 (“The principle of proportional ink” to “Don’t go 3D”)", note:"The main textbook for this unit. Each lesson names the exact chapters. The online edition has no code in it, so it reads well on a phone."}
  ],
  lessons:[
  /* ===================== LESSON 1 · What the eye reads best ===================== */
  {id:"t3u4-l1", title:"What the eye reads best", minutes:85,
   hook:{q:"A guess before you start. Which pair do people compare most accurately?", options:["The areas of two circles","The angles of two pie slices","Two bars that start from the same line","All three are judged equally well"], answer:2, reveal:"**Two bars that start from the same line.** You compare where their ends fall on one shared scale, and people judge that most accurately. In William Cleveland and Robert McGill’s well-known 1984 ranking, positions on a shared scale came first. Lengths and angles came next, then areas, and shading came last. Their own experiment found that people compared bars more accurately than pie slices. This lesson shows how to use that when you choose a chart."},
   goals:[
     "Describe a chart as numbers turned into positions, lengths, angles, areas or shades, and say which ones people read most accurately",
     "Tell quantitative, categorical and ordered data apart",
     "Draw a bar chart in Python with every bar starting from the same line, and sort it by value",
     "Choose between sorted bars, grouped bars, stacked bars and a dot plot for amounts"
   ],
   learn:[
    {h:"Numbers you can see", body:[
      {lead:"Every chart turns numbers into something you can see: a position, a length, an angle, an area or a shade. Choosing a chart means choosing which of these to use."},
      "**Time for this lesson:** about 15 minutes of reading and about 70 minutes of practice. The practice is four Your turn tasks (three in the Python Lab, one in a spreadsheet app), the Try questions, the check questions and a short Apply task. Everything **works on a phone**. Typing code on a phone takes longer than you expect, so the times include that.",
      "In Digital Foundations Unit 9, the lesson “Charts that tell the truth” gave you a table that matched questions to charts: bars to compare categories, a line for change over time, and so on. You also made a column chart of Priya’s cake sales. This unit explains **why** those matches work, so you can still choose well when the table runs out.",
      "This unit follows a free online textbook, *Fundamentals of Data Visualization* by Claus Wilke. A **visualization** is any picture made from data: a chart, a map or a diagram.",
      "Each way of turning a number into something visible is called an **encoding**. In a bar chart, the amount is encoded as the bar’s length, and the category as its place along the axis. In a pie chart, each share is encoded as an angle and an area. (Wilke calls these “aesthetic mappings”. This unit uses the shorter word, encoding.)",
      {fig:'<svg viewBox="0 0 340 408"><text x="170" y="18" text-anchor="middle">The same two values, 4 and 5, encoded</text><text x="170" y="34" text-anchor="middle">five ways. Which pairs are easy to compare?</text><text x="10" y="58">1. Position on a shared scale</text><path class="d-ink" d="M40,82 L300,82" stroke-width="1.5"/><path class="d-ink" d="M40,82 L40,87" stroke-width="1"/><text class="s" x="40" y="100" text-anchor="middle">0</text><path class="d-ink" d="M83.3,82 L83.3,87" stroke-width="1"/><text class="s" x="83.3" y="100" text-anchor="middle">1</text><path class="d-ink" d="M126.7,82 L126.7,87" stroke-width="1"/><text class="s" x="126.7" y="100" text-anchor="middle">2</text><path class="d-ink" d="M170,82 L170,87" stroke-width="1"/><text class="s" x="170" y="100" text-anchor="middle">3</text><path class="d-ink" d="M213.3,82 L213.3,87" stroke-width="1"/><text class="s" x="213.3" y="100" text-anchor="middle">4</text><path class="d-ink" d="M256.7,82 L256.7,87" stroke-width="1"/><text class="s" x="256.7" y="100" text-anchor="middle">5</text><path class="d-ink" d="M300,82 L300,87" stroke-width="1"/><text class="s" x="300" y="100" text-anchor="middle">6</text><circle class="d-rose" cx="213.3" cy="72" r="7" stroke-width="2"/><circle class="d-lup" cx="256.7" cy="72" r="7" stroke-width="2"/><text x="10" y="128">2. Length (bars from zero)</text><rect class="d-rose" x="40" y="138" width="173.3" height="14" stroke-width="1.5"/><rect class="d-lup" x="40" y="158" width="216.7" height="14" stroke-width="1.5"/><text x="10" y="196">3. Angle (one pie)</text><path class="d-rose" d="M90,244 L90,206 A38,38 0 0 1 103,279.7 Z" stroke-width="2"/><path class="d-lup" d="M90,244 L103,279.7 A38,38 0 1 1 90,206 Z" stroke-width="2"/><text x="190" y="196">4. Area</text><rect class="d-rose" x="180" y="215.4" width="62.6" height="62.6" stroke-width="1.5"/><rect class="d-lup" x="252.6" y="208" width="70" height="70" stroke-width="1.5"/><text x="10" y="306">5. Shade (lightness)</text><path class="d-inkf" d="M40,316 h120 v26 h-120 Z" fill-opacity="0.4"/><path class="d-inkf" d="M180,316 h120 v26 h-120 Z" fill-opacity="0.5"/><text class="s" x="170" y="368" text-anchor="middle">Positions and lengths are judged most</text><text class="s" x="170" y="383" text-anchor="middle">accurately; areas and shades least.</text><text class="s" x="170" y="398" text-anchor="middle">Rows 1–4: rose = 4, purple = 5. Row 5: left = 4.</text></svg>', alt:"The values 4 and 5 shown five ways. 1: two dots on a shared axis from 0 to 6, at 4 and 5. 2: two bars from zero, 4 and 5 units long. 3: a pie split into slices of 160 and 200 degrees. 4: two squares whose areas are in the ratio 4 to 5. 5: two gray boxes at 40% and 50% strength, the left one standing for 4. In rows 1 to 4, rose stands for 4 and purple for 5. The note says people judge positions and lengths most accurately, and areas and shades least.", cap:"The same comparison, 4 against 5, is easy to see in rows 1 and 2 and hard in rows 4 and 5."},
      "Our eyes don’t read every encoding equally well. Cleveland and McGill put them in order, using their own experiments and earlier research on how people see:",
      {ol:[
        "**Position along a shared scale**: dots on one axis, or the ends of bars that start from the same line.",
        "**Length, direction and angle**: a bar on its own, the slope of a line, a pie slice.",
        "**Area**: circles and squares of different sizes.",
        "**Shade**: light and dark versions of a color."
      ]},
      "Later experiments mostly agree with this order. Wilke makes the same point: people judge distances more accurately than areas.",
      {key:"Show the comparison that matters most as positions on one shared scale: bar ends, or dots along one axis."}
    ]},
    {h:"Three kinds of data", body:[
      "Before you choose an encoding, look at what kind of data you have. Each column of a table holds one **variable**: one thing that was measured or recorded, such as a town, a month or a number of visitors. Variables come in three kinds:",
      {table:[
        ["Kind","What it is","Examples"],
        ["**Quantitative**","Numbers you can do arithmetic with","Minutes, kilograms, visitors, prices"],
        ["**Categorical**","Groups with no order","Towns, cake types, bus companies"],
        ["**Ordered**","Groups with a natural order","Months, age bands, small/medium/large"]
      ]},
      "The kind limits the choice. Quantitative values suit positions and lengths, because those show “how much” accurately. Clearly different colors suit categorical groups, because they say “different, but no order”. A shade from light to dark suggests “less to more”, so it suits ordered groups and quantities. (Lesson 7 is about color.)",
      {tip:"A number isn’t always quantitative. A postal code or a bus route number is a label: adding two of them means nothing. Treat it as categorical."}
    ]},
    {h:"A bar chart in Python", body:[
      "You can see the shared-scale idea for yourself with a few lines of Python. The Python Lab can’t draw pictures, but it can print text, and a row of `#` signs makes a good bar.",
      "Here are a bakery’s sales of three cakes. Read the code, then read what each line does:",
      {code:['sold = {"Fig": 44, "Chocolate": 40, "Lemon": 30}','for cake in sold:','    print(cake, "#" * (sold[cake] // 2))'].join("\n"), lang:"py", label:"bars.py", pylab:"pl-hello"},
      {ex:"Fig ######################\nChocolate ####################\nLemon ###############", label:"What it prints", mono:true},
      {ol:[
        "`sold = {…}` makes a **dictionary**: a set of pairs, each a name and its value. `\"Fig\": 44` pairs the name Fig with the number 44.",
        "`for cake in sold:` goes through the names one at a time. Each time, `cake` holds one name. The line ends with a colon, and the indented line under it runs once for each name.",
        "`sold[cake]` looks up the number for that name. `// 2` divides it by 2 and drops any remainder, so each `#` stands for 2 cakes and the bars fit on a phone screen. `\"#\" * 22` repeats the sign 22 times."
      ]},
      "Now look at the output. Fig sold the most, but Chocolate’s bar **ends** furthest to the right, because its long name pushes its bar along. The bars don’t start from the same line, so your eye compares the wrong thing.",
      {h:"How to use the Python Lab for this unit"},
      "Every **Try in Python Lab** button above a code sample opens the Lab’s **Scratchpad**, a blank page for trying any code, with that sample already in it. Nothing there is checked or marked.",
      {list:[
        "Press **▶ Run**. The result appears under **Output**, and the page scrolls down to it.",
        "Use the Lab’s own `\"` key above the keyboard. Some phone keyboards change `\"` into curly quotes (“ ”), which Python can’t read.",
        "**The Lab indents for you.** When you press [[kbd:Enter]] after a line that ends with a colon, the Lab starts the next line with four spaces. So don’t type the spaces you see in the lesson. To end an indented block, tap your phone keyboard’s delete key (⌫) once, or the Lab’s **⇤** key.",
        "Tap **‹ Back to the lesson** at the top to come back here."
      ]},
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      "Tap **Try in Python Lab** above `bars.py` and press **▶ Run**. Check that you see the three uneven bars above.",
      "Now give every bar the same starting line. In the last line, change `print(cake,` to `print(cake.ljust(9),`. `.ljust(9)` adds spaces after a name until it is 9 characters long, the length of “Chocolate”. Run it again. Expected:",
      {ex:"Fig       ######################\nChocolate ####################\nLemon     ###############", label:"Expected output", mono:true},
      "Every bar now starts in the same column: a shared **baseline**. Fig’s bar now ends furthest to the right, as it should."
    ]},
    {h:"Sort the bars, unless the order means something", body:[
      "Wilke’s chapter on amounts gives three habits for bar charts:",
      {list:[
        "**Sort unordered categories by value.** Cake types, towns and charities have no natural order. Alphabetical order makes a jagged skyline. Sorted bars show the ranking at a glance.",
        "**Keep natural orders.** Months, age bands and survey answers (disagree → agree) already have an order. Sorting them by value would scramble it.",
        "**Turn bars sideways for long labels.** Horizontal bars let names like “Community health center” fit on one line instead of tilting."
      ]},
      "Python can sort the names for you. Change the line `for cake in sold:` so that it reads:",
      {code:'for cake in sorted(sold, key=sold.get, reverse=True):', lang:"py", label:"The new for line"},
      {list:[
        "`sorted(sold)` gives the names in order. On its own it would sort them alphabetically.",
        "`key=sold.get` says: sort each name by its number in `sold`.",
        "`reverse=True` puts the biggest first."
      ]},
      {h:"Your turn 2 · works on a phone · about 8 minutes"},
      "In the Scratchpad, change the first line (it starts `sold = {`) so that the bakery has four cakes, typed in this order: Lemon 30, Fig 44, Chocolate 40 and Apple 36. Then change the `for cake in sold:` line to the sorted version above. In the `print` line, keep `.ljust(9)`, and add `, sold[cake]` before the last `)` so that each bar shows its number. Run it. Expected:",
      {ex:"Fig       ###################### 44\nChocolate #################### 40\nApple     ################## 36\nLemon     ############### 30", label:"Expected output", mono:true},
      "If you see `SyntaxError`, check the parentheses, `(` and `)`, in the `print` line: it should end with `sold[cake])`. If the order is wrong, check that the `for` line says `reverse=True`."
    ]},
    {h:"Two groupings: grouped or stacked bars", body:[
      "Sometimes you have two groupings at once, such as money raised by four regions in two years. There are two common designs:",
      {list:[
        "**Grouped bars** put the bars for each region side by side, one bar per year. Every bar starts from the baseline, so you can compare the two years within each region by their ends.",
        "**Stacked bars** put one year on top of the other in a single bar per region. The total height is easy to read. But only the bottom part starts from the baseline. The top part floats at a different height in each bar, so it is hard to compare."
      ]},
      "That is the shared-scale idea again. Use grouped bars when the parts matter, and stacked bars when the totals matter.",
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "You can see the floating problem in Python. Press **Clear** in the Scratchpad and type these three lines. They draw two stacked bars: the first part with `#`, the second with `=`.",
      {code:['print("North", "#" * 6 + "=" * 9)','print("South", "#" * 10 + "=" * 8)','print("East ", "#" * 4 + "=" * 9)'].join("\n"), lang:"py", label:"Type this: stacked.py"},
      {ex:"North ######=========\nSouth ##########========\nEast  ####=========", label:"Expected output", mono:true},
      "Before you count, compare by eye: which region has the most `=` signs, and which has the most `#` signs? Then count them. The answer is on the next card."
    ]},
    {h:"Dot plots: when bars all look alike", body:[
      {h:"Answer to Your turn 3"},
      "North and East both have 9 `=` signs, and South has 8. By eye this is hard to tell, because the `=` parts start in different places. The `#` parts all start at the baseline, so their order is easy to see: South (10), North (6), East (4).",
      "Bars must start at zero (Lesson 5 of this unit explains why). So when every value is large and the values are close together, the bars all look almost the same. Wilke’s example is life expectancy in countries of the Americas, all between 60 and 81 years.",
      "A [[dot-plot|dot plot]] puts one dot per category on a shared axis, and nothing else. Because there is no bar length, the axis can start close to the data, such as at 60 years, as long as it is clearly labeled. You will draw one in Python in Lesson 5.",
      {h:"Your turn 4 · works on a phone · about 12 minutes"},
      "Open the Google Sheets or Excel app. Type Priya’s cake sales from Digital Foundations Unit 9 again (or open that sheet if you kept it): `Cake` and `Sold` in A1:B1, then Lemon 52, Chocolate 48, Carrot 30, Apple 41 and Cheese 25.",
      "Sort the rows by **Sold**, biggest first. Keep the headings in row 1 out of the sort:",
      {list:[
        "**Google Sheets app:** first tap the **1** at the left of row 1, tap it again and choose **Freeze**, so row 1 stays at the top. Then tap the **B** above the Sold column, tap it again, and in the menu (tap **⋮** if you don’t see it) choose **Sort Z–A**.",
        "**Excel app:** tap B1 (**Sold**). In the **Home** menu, choose **Sort & Filter**, then **Sort Descending**. Excel sees that row 1 holds headings and keeps it at the top."
      ]},
      "Check that **Cake** and **Sold** are still in row 1. If a heading moved down, undo, or simply retype the rows in order: that works in any app. Then select A1:B6. On a phone, tap A1, then drag the handle at its corner (a blue dot in Google Sheets, a round handle in Excel) down to B6. Insert a **bar** chart (horizontal bars). Expected: Lemon at one end and Cheese at the other, in the order 52, 48, 41, 30, 25.",
      "Some apps draw the first row of a bar chart at the **bottom**, so Lemon may appear at the bottom. That is still sorted; it is only upside down. Desktop Excel does this, for example."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“Any chart will do if the numbers are right.”** The encoding decides how accurately people read the numbers. Positions on a shared scale beat angles, areas and shades.",
        "**“Bars should be in alphabetical order, so readers can find things.”** For unordered categories, sort by value. With only a few bars, readers find a name quickly anyway.",
        "**“Months should be sorted from biggest to smallest too.”** Keep natural orders. Sorting months scrambles the seasons.",
        "**“Stacked bars show every part clearly.”** Only the bottom part starts on the baseline. Use grouped bars to compare the parts."
      ]}
    ]}
   ],
   try:[
    {id:"t3u4-l1-x9", after:1, type:"sort", q:"Kenji’s survey table has these columns. Sort each one into its kind of data.", buckets:["Quantitative","Categorical","Ordered"], items:[
      {t:"Minutes spent commuting", b:0, why:"Minutes are numbers you can add and average."},
      {t:"Favorite bus company", b:1, why:"Companies are groups with no natural order."},
      {t:"Age band: 18–29, 30–44, 45–64, 65+", b:2, why:"The bands are groups, and they have a natural order from young to old."},
      {t:"Bus route number, such as 7 or 42", b:1, why:"A route number is a label. Adding route 7 and route 42 means nothing, so treat it as categorical."},
      {t:"How satisfied: not at all, a little, very", b:2, why:"The answers are groups with a clear order, from least to most satisfied."},
      {t:"Distance from home to work, in km", b:0, why:"Kilometers are measured amounts you can do arithmetic with."}
    ]},
    {id:"t3u4-l1-x1", after:3, type:"mcq", q:"Aoi wants readers to compare the recycling rates of 12 towns as precisely as possible. Which encoding should she use?", options:[
      {t:"A dot for each town along one shared axis, sorted by rate", ok:true, why:"Position along a shared scale is the most accurately judged encoding, and sorting makes the ranking easy to see."},
      {t:"A circle for each town, sized by its rate", why:"People judge areas much less accurately than positions, so small differences between towns would be hard to see."},
      {t:"A map with each town shaded from light to dark", why:"Shading comes last in the ranking. It shows broad patterns, not precise comparisons."},
      {t:"A pie chart with 12 slices", why:"Rates aren’t parts of one whole, and 12 slices are hard to compare by angle."}
    ]},
    {id:"t3u4-l1-x10", after:5, type:"mcq", q:"A charity shows money raised by four regions in 2024 and 2025 as stacked bars, with 2024 at the bottom and 2025 on top. A reader wants to know which region raised the most **in 2025**. Why is that hard?", options:[
      {t:"The 2025 parts start at different heights, so their lengths must be compared without a shared baseline", ok:true, why:"Right. Only the bottom part (2024) starts from the baseline. Grouped bars, two side by side for each region, would put every bar on the baseline."},
      {t:"Stacked bars can’t show two years at all", why:"They can show two years. The problem is that the top part floats, so it is hard to compare between regions."},
      {t:"The bars should be sorted alphabetically by region", why:"Sorting doesn’t fix the floating top parts. The design itself makes them hard to compare."},
      {t:"The 2025 parts are drawn with the wrong lengths", why:"The lengths are right. They are hard to compare because they don’t start from the same line."}
    ]},
    {id:"t3u4-l1-x11", after:3, type:"number", q:"In `bars.py`, a cake with `sold` equal to 37 gets how many `#` signs? (The code uses `\"#\" * (sold[cake] // 2)`.)", answer:18, tol:0, unit:"signs", why:"`37 // 2` divides 37 by 2 and drops the remainder: 18.5 becomes **18**. Each `#` stands for 2 cakes, so a bar of 18 signs means 36 or 37 cakes.", wrongs:[
      {v:18.5, tol:0, why:"That’s `37 / 2`. The `//` sign drops the part after the decimal point, so the answer is a whole number."},
      {v:37, tol:0, why:"That would be the bar without `// 2`. The code halves the number first, so each sign stands for 2 cakes."},
      {v:19, tol:0, why:"`//` doesn’t round to the nearest whole number. It always drops the remainder, so 18.5 becomes 18."}
    ]}
   ],
   apply:{intro:"Look at real charts with the ideas from this lesson. Both tasks **work on a phone**.", tasks:[
     {t:"Name the encodings in two real charts (works on a phone, about 10 minutes)", how:["Find two charts in a news site, a report or an app you use (a fitness app, a bank app, a weather app).","For each chart, write what is encoded as a position, a length, an angle, an area or a shade.","Say whether the comparison that matters most uses a position on a shared scale. If it doesn’t, say what chart you would use instead."], write:"Two charts, their encodings, and one change you would make."},
     {t:"Sort a bar chart of your own data (works on a phone, about 10 minutes)", how:["Make a small table of something you count, with five to eight categories: books read by family members, money spent in different shops, steps on different days of the week.","Decide: do the categories have a natural order? Days of the week do; shops don’t.","If they have no natural order, sort the rows by value. Then insert a bar chart and check that the ranking is easy to see."], write:"Your categories, whether you sorted them, and why."}
   ], proof:"Two real charts with their encodings named, and a bar chart of your own data, sorted or in its natural order."},
   read:[
     {book:"wilke", where:"Chapter 2, “Visualizing data: Mapping data onto aesthetics”, and Chapter 5, “Directory of visualizations”", note:"The idea of encodings (Wilke’s “aesthetic mappings”), then a one-page visual menu of chart types."},
     {book:"wilke", where:"Chapter 6, “Visualizing amounts” (Sections 6.1 “Bar plots”, 6.2 “Grouped and stacked bars” and 6.3 “Dot plots and heatmaps”)"}
   ]
  },
  /* ===================== LESSON 2 · Parts of a whole: when a pie works ===================== */
  {id:"t3u4-l6", title:"Parts of a whole: when a pie works", minutes:80,
   hook:{q:"A guess before you start. A council has 30 seats: Party A has 14, Party B has 12 and Party C has 4. Which chart shows most quickly that B and C together hold more than half the seats?", options:["A pie chart","Bars sorted by seats","A line chart","They all show it equally fast"], answer:0, reveal:"**A pie chart.** A pie is one whole, so “more than half” is easy to see: do two slices cover more than half the circle? Bars make it easy to compare A with B, but you have to add B and C in your head. Claus Wilke uses a case like this to argue that pies are sometimes the right choice. This lesson shows when, and how to work out each slice."},
   goals:[
     "Say when a pie chart works and when bars work better",
     "Work out a share of a whole and the angle of its pie slice",
     "Calculate pie angles in Python and in a spreadsheet",
     "Spot data that aren’t parts of one whole, such as “check all that apply” answers"
   ],
   learn:[
    {h:"Parts of one whole", body:[
      {lead:"A pie chart shows how one whole is split into parts. It only makes sense when the parts really add up to that whole."},
      "**Time for this lesson:** about 12 minutes of reading and about 65 minutes of practice. The practice is four Your turn tasks (in the Formula Lab, the Python Lab and a spreadsheet app), the Try questions, the check questions and a short Apply task. Everything **works on a phone**.",
      "Many chart experts dismiss pies, because Lesson 1 showed that angles are read less accurately than positions. Wilke takes a more careful view. No one chart for parts of a whole is always best. He compares three designs like this:",
      {table:[
        ["Good at…","Pie","Stacked bars","Bars side by side"],
        ["Showing parts of one whole","Yes","Yes","No"],
        ["Comparing the parts with each other","No","No","Yes"],
        ["Showing simple fractions (½, ⅓, ¼)","Yes","No","No"],
        ["A whole split into many parts","No","No","Yes"],
        ["Many wholes, or a series over time","No","Yes","No"]
      ]},
      "Read the table row by row. A pie is good at “parts of one whole” and at simple fractions. It is poor at comparing parts that are close in size, and at showing many parts or many wholes.",
      {warn:"Check that the parts make a whole. A survey question that says “check all that apply” lets each person pick several answers, so the percentages can add up to 180%. They aren’t slices of anything. Use bars instead."}
    ]},
    {h:"From a share to an angle", body:[
      "A full circle is 360 degrees (360°). Each slice gets the same share of the 360° as its part has of the whole. So you work out a slice in two steps:",
      {ol:[
        "**Share** = part ÷ whole. This gives a decimal between 0 and 1.",
        "**Angle** = share × 360°."
      ]},
      {ex:"A council has 30 seats. Party B has 12.\n\nShare: 12 ÷ 30 = 0.4 (that is 40%)\nAngle: 0.4 × 360° = 144°\n\nCheck: half the circle is 180°, and 12 seats is less than half of 30, so the angle should be less than 180°. It is.", label:"Worked example: one slice of a pie"},
      "The share is the same number you use for a percentage: 0.4 × 100 = 40%. For the angle, multiply by 360 instead of 100.",
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      "Open the Formula Lab challenge below. Four school funds share a total of 2,000 in `B6`. In `C2`, type a formula that divides the first fund’s amount by the total. The total must not move when the lab copies your formula down, so lock it with `$`: `=B2/$B$6`. Tap **Check**. Expected: **22.5%, 45%, 15% and 17.5%**, and a green ✓.",
      {lab:"fl-share", t:"Your turn 1: each part’s share of a whole, the numbers behind a pie"},
      "The lab shows each share as a percentage. Underneath, `C2` holds 0.225. If you came from Digital Foundations Unit 9, you have met `$` before. If not: `$B$6` means “always cell B6”, even after copying."
    ]},
    {h:"Pie angles in Python", body:[
      "Python can work out every slice in one go. This program uses the council from the worked example:",
      {code:['seats = {"A": 14, "B": 12, "C": 4}','total = sum(seats.values())','for party in seats:','    angle = seats[party] / total * 360','    print(party, round(angle), "degrees")'].join("\n"), lang:"py", label:"angles.py", pylab:"pl-hello"},
      {ex:"A 168 degrees\nB 144 degrees\nC 48 degrees", label:"What it prints", mono:true},
      {ol:[
        "`seats` is a dictionary: each party’s name paired with its seats.",
        "`seats.values()` gives just the numbers (14, 12, 4), and `sum()` adds them: `total` is 30.",
        "The loop takes one party at a time. Line 4 is the worked example as a formula: part ÷ whole × 360.",
        "`round(angle)` rounds to a whole number, so 167.99999… would print as 168. Computers sometimes store decimals with a tiny error, and rounding hides it."
      ]},
      "Check the result: 168 + 144 + 48 = 360. The slices of a pie always add up to the whole circle.",
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "Tap **Try in Python Lab** above `angles.py` and run it. Then change the first line to a club vote: `votes = {\"Yes\": 45, \"No\": 15}`. Three more `seats` are left below it, one in each of the next three lines. Change every one of them to `votes`. Run it. Expected:",
      {ex:"Yes 270 degrees\nNo 90 degrees", label:"Expected output", mono:true},
      "If you see `NameError: name 'seats' is not defined`, a `seats` is still left. The message also says which line, for example “(line 3)”. To find that line, tap a line: the Lab shows its number under the editor.",
      {h:"Your turn 3 · works on a phone · about 6 minutes"},
      "Now make the program print the percentage as well. Press **Clear** and type this program. Don’t type the spaces at the start of the last two lines: the Lab adds four spaces after the colon at the end of the `for` line, and keeps them when you press [[kbd:Enter]] at the end of the `share =` line.",
      {code:['votes = {"Yes": 45, "No": 15}','total = sum(votes.values())','for answer in votes:','    share = votes[answer] / total','    print(answer, round(share * 100), "%", round(share * 360), "degrees")'].join("\n"), lang:"py", label:"Type this: shares.py"},
      "Run it. Expected:",
      {ex:"Yes 75 % 270 degrees\nNo 25 % 90 degrees", label:"Expected output", mono:true},
      "75% is three quarters, and 270° is three quarters of the circle. A pie shows a simple fraction like this at a glance."
    ]},
    {h:"When a pie works, and when it doesn’t", body:[
      "Wilke’s example is a parliament where two smaller parties together held a narrow majority. The same idea works with the council: B and C have 12 + 4 = 16 seats, more than half of 30.",
      {fig:'<svg viewBox="0 0 340 448"><text x="170" y="20" text-anchor="middle">A 30-seat council as a pie</text><path class="d-rose" d="M170,120 L170,38 A82,82 0 0 1 187,200.2 Z" stroke-width="2"/><text x="217.3" y="113" text-anchor="middle">A</text><text class="s" x="217.3" y="128" text-anchor="middle">14</text><path class="d-lup" d="M170,120 L187,200.2 A82,82 0 0 1 109.1,65.1 Z" stroke-width="2"/><text x="128.8" y="141.8" text-anchor="middle">B</text><text class="s" x="128.8" y="156.8" text-anchor="middle">12</text><path class="d-gold" d="M170,120 L109.1,65.1 A82,82 0 0 1 170,38 Z" stroke-width="2"/><text x="149.3" y="71.6" text-anchor="middle">C</text><text class="s" x="149.3" y="86.6" text-anchor="middle">4</text><path class="d-ink" d="M170,30 L170,212" stroke-width="1.5" stroke-dasharray="5 4"/><text class="s" x="170" y="228" text-anchor="middle">Dashed line = half (15 seats). B + C = 16:</text><text class="s" x="170" y="243" text-anchor="middle">together they pass it; A (14) does not.</text><text x="170" y="276" text-anchor="middle">The same seats as sorted bars</text><text x="72" y="307" text-anchor="end">Party A</text><rect class="d-rose" x="80" y="292" width="224" height="20" stroke-width="1.5"/><text x="298" y="307" text-anchor="end">14</text><text x="72" y="337" text-anchor="end">Party B</text><rect class="d-lup" x="80" y="322" width="192" height="20" stroke-width="1.5"/><text x="266" y="337" text-anchor="end">12</text><text x="72" y="367" text-anchor="end">Party C</text><rect class="d-gold" x="80" y="352" width="64" height="20" stroke-width="1.5"/><text x="150" y="367">4</text><path class="d-ink" d="M80,288 L80,384" stroke-width="1.5"/><path class="d-ink" d="M320,286 L320,384" stroke-width="1.5" stroke-dasharray="5 4"/><text class="s" x="320" y="400" text-anchor="middle">15</text><text class="s" x="80" y="400" text-anchor="middle">0</text><text class="s" x="170" y="422" text-anchor="middle">Bars make A vs B easy to compare.</text><text class="s" x="170" y="437" text-anchor="middle">The pie makes “more than half” easy.</text></svg>', alt:"A pie chart of a 30-seat council: Party A 14 seats, Party B 12, Party C 4. A dashed line marks half the pie; B and C together pass it, A alone does not. Below, the same seats as sorted horizontal bars of 14, 12 and 4, with a dashed line at 15.", cap:"Each chart answers a different question well."},
      "The pie shows “B and C together pass half” at a glance. The bars show “A is only a little ahead of B” better. Choose by the question.",
      "Guidance for official statistics is stricter about pies. The UK Government Analysis Function recommends a pie only when there are five categories or fewer. It suggests writing the labels on the slices instead of using a key. Both rules make sense: with many slices, you can’t compare the angles or fit the labels.",
      {list:[
        "**A pie works** for two to five parts of one whole, especially to show a simple fraction (a half, a quarter) or a majority.",
        "**Use bars instead** when there are many parts, when the parts are nearly equal (21%, 20%, 20%, 20%, 19%), when you compare two or more wholes, or when the data aren’t parts of one whole."
      ]},
      {warn:"Never use a 3D pie. Tilting the pie makes the slices nearest to you look bigger than they are (Wilke, Chapter 26)."},
      {h:"Your turn 4 · works on a phone · about 10 minutes"},
      "In the Google Sheets or Excel app, type `Party` and `Seats` in A1:B1, then A, B and C in A2:A4 with 14, 12 and 4 in B2:B4. Select A1:B4 and insert a chart. Change its type to **Pie**. Then insert a second chart from the same cells and make it a **Bar** chart.",
      "Compare the two. Expected: in the pie, the slices for B and C together cover more than half the circle. In the bars, A’s bar is only a little longer than B’s. On a phone, the chart type is in the chart’s edit options; names differ a little between apps and versions."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“Pie charts are always wrong.”** They work for a few parts of one whole, especially to show a simple fraction or a majority. They fail with many slices or near-equal slices.",
        "**“The slices of any set of percentages make a pie.”** Only parts of one whole that add up to 100% do.",
        "**“A share and an angle are different numbers.”** They are the same share, multiplied by 100 for a percentage or by 360 for an angle.",
        "**“3D makes a pie look more professional.”** It distorts the slices. Flat charts are read more accurately."
      ]}
    ]}
   ],
   try:[
    {id:"t3u4-l1-x3", after:1, type:"number", q:"In the 30-seat council, Party A has 14 seats. How many degrees of the circle should its slice take?", answer:168, tol:0.5, unit:"degrees", why:"A slice’s angle is its share of 360°: 14 ÷ 30 = 0.4667, and 0.4667 × 360° = **168°**. That’s just under half the circle (180°).", wrongs:[
      {v:46.7, tol:0.2, why:"46.7 is A’s share as a percentage (14 ÷ 30 × 100). Multiply the share by 360° instead of 100."},
      {v:140, tol:0.5, why:"That treats each seat as 10°. With 30 seats, each seat is 360 ÷ 30 = 12°, so 14 seats is 168°."},
      {v:0.4667, tol:0.01, why:"That’s the share as a fraction. Multiply by 360° to get the angle."}
    ]},
    {id:"t3u4-l6-x1", after:2, type:"number", q:"A pie shows how 40 club members voted. 10 voted no. How many degrees should the “no” slice take?", answer:90, tol:0.5, unit:"degrees", why:"Share: 10 ÷ 40 = 0.25 (a quarter). Angle: 0.25 × 360° = **90°**, a right angle.", wrongs:[
      {v:25, tol:0.5, why:"25 is the share as a percentage. Multiply the share, 0.25, by 360 instead of 100."},
      {v:0.25, tol:0.01, why:"That’s the share. Multiply by 360° to get the angle."},
      {v:36, tol:0.5, why:"That divides 360 by 10. The share is 10 out of 40, so the angle is 10 ÷ 40 × 360 = 90°."}
    ]},
    {id:"t3u4-l1-x4", after:3, type:"sort", q:"For each dataset, would a pie chart work well, or would bars be better?", buckets:["A pie works well","Use bars instead"], items:[
      {t:"A club vote: 75% yes, 25% no", b:0, why:"Two parts of one whole, and a simple fraction (three quarters) that a pie shows at a glance."},
      {t:"Seats of three parties, where two together hold a majority", b:0, why:"Wilke’s own case for a pie: “these slices make more than half” is easy to see."},
      {t:"Market shares of 11 phone brands", b:1, why:"Too many slices to compare by angle. Sorted bars show the ranking clearly."},
      {t:"Five departments’ budget shares this year and last year", b:1, why:"Comparing two wholes slice by slice is hard. Side-by-side or stacked bars on a shared axis work better."},
      {t:"Five nearly equal shares: 21%, 20%, 20%, 20%, 19%", b:1, why:"Near-equal angles are almost impossible to rank. Bars (or simply a table) show the small differences."},
      {t:"“Check all that apply” answers that add up to 180%", b:1, why:"A pie needs parts of one whole that add to 100%. These answers overlap, so they aren’t slices of anything."}
    ]},
    {id:"t3u4-l1-x8", after:3, type:"explain", q:"A friend shows the sales of six products as a pie chart and asks whether product C or D sold more; the two are close. Explain why a sorted bar chart would answer the question better.", hint:"Which encodings do people judge most accurately?", model:"A chart turns numbers into things you can see. People judge positions along a shared scale most accurately. Angles and areas are harder. In the pie, C and D have nearly equal angles and areas, so the difference is hard to see. In a bar chart every bar starts from the same baseline. You compare where the ends fall on one scale, and sorting the bars shows the ranking at a glance. Pies suit a few parts of one whole, not close comparisons.", points:["Says positions on a shared scale are read more accurately than angles or areas", "Explains that the close slices are hard to compare in the pie", "Says bars share a baseline and scale", "Mentions that sorting shows the ranking"]}
   ],
   apply:{intro:"Use a pie, or decide against one, for real data. The task **works on a phone**.", tasks:[
     {t:"Pie or bars for your own whole? (works on a phone, about 15 minutes)", how:["Find a whole that splits into parts: how you spent a day (hours of sleep, work, travel, other), a monthly budget, or the answers to a single-choice question.","Check the parts add up to the whole. If they don’t, a pie is the wrong chart.","Work out each part’s share and angle, in Python or a spreadsheet. Check that the angles add up to 360°.","Make the chart your answers point to: a pie if there are five parts or fewer and the point is a simple fraction, otherwise sorted bars."], write:"Your parts, their angles, and which chart you chose and why."}
   ], proof:"A whole split into parts, with each share and angle worked out, and a chart you chose for a stated reason."},
   read:[
     {book:"wilke", where:"Chapter 10, “Visualizing proportions” (Section 10.1 “A case for pie charts”)"},
     {book:"wilke", where:"Chapter 26, “Don’t go 3D”", note:"Includes the tilted pie example."}
   ]
  },
  /* ===================== LESSON 3 · Histograms: how values are spread ===================== */
  {id:"t3u4-l7", title:"Histograms: how values are spread", minutes:85,
   hook:{q:"A guess before you start. You draw a histogram of 40 waiting times twice: once with bars 5 minutes wide, once with bars 30 minutes wide. Can the two charts tell different stories?", options:["No: the data are the same, so the picture is the same","Yes: the width of the bars can hide or show groups in the data","Only if some of the data are wrong","Only if the bars are sorted"], answer:1, reveal:"**Yes.** A histogram counts how many values fall in each range, and the width of those ranges is a choice. In this lesson’s example, narrow ranges show two separate groups of patients, and wide ranges merge them into one. That is why Claus Wilke says: always try several widths."},
   goals:[
     "Explain what a histogram shows and what a bin is",
     "Count values into bins by hand, in Python and with COUNTIFS in a spreadsheet",
     "Try several bin widths and say what each one shows or hides",
     "Describe the shape of a distribution in plain words"
   ],
   learn:[
    {h:"How are the values spread out?", body:[
      {lead:"Some questions are not about single values but about all of them together: where most of them are, and how far they spread."},
      "**Time for this lesson:** about 15 minutes of reading and about 70 minutes of practice. The practice is four Your turn tasks (three in the Python Lab, one on the Formula Lab’s Practice sheet or in a spreadsheet app), the Try questions, the check questions and an Apply task. Everything **works on a phone**. The Apply task asks you to type 40 numbers, which takes about 10 minutes on a phone. A second, optional Apply task adds about 15 minutes.",
      "How values are spread out is called their [[distribution]]. Typical questions: Do most deliveries arrive quickly? Are there two groups of patients? How long is the tail of very slow cases?",
      "The table in Digital Foundations Unit 9 (“Charts that tell the truth”) gave the chart for this job: a [[histogram-chart|histogram]]. It splits the number line into equal ranges called **bins**. Then it draws one bar per bin, as tall as the number of values that fall into it.",
      "Two things make a histogram different from a bar chart. Its bins follow the number line in order, so you never sort them. And its bars touch, because the bins sit side by side with no gaps between them.",
      {key:"A histogram answers “how are the values spread?” Each bar counts the values in one bin."}
    ]},
    {h:"Counting into bins by hand", body:[
      "A clinic records how long 40 patients waited, in minutes. The data are invented for this lesson, but they behave like many real waiting lists.",
      {ex:"Waiting times in minutes, sorted (40 patients):\n3, 4, 4, 5, 5, 6, 6, 6, 7, 7, 7, 8, 8, 8, 8, 9, 9, 10, 10, 11, 12, 13, 24, 26, 27, 28, 29, 29, 30, 31, 31, 32, 33, 33, 34, 35, 36, 38, 41, 44\n\nBins 5 minutes wide:\n0 to under 5:    3, 4, 4        → 3\n5 to under 10:   5 … 9          → 14\n10 to under 15:  10 … 13        → 5\n15 to under 20:  none           → 0\n20 to under 25:  24             → 1\n25 to under 30:  26 … 29        → 5\n30 to under 35:  30 … 34        → 7\n35 to under 40:  35, 36, 38     → 3\n40 to under 45:  41, 44         → 2\n\nCheck: 3 + 14 + 5 + 0 + 1 + 5 + 7 + 3 + 2 = 40", label:"Worked example: counting into 5-minute bins", mono:true},
      "Look at the **boundary rule**. A value of exactly 5 goes in the bin “5 to under 10”, not in “0 to under 5”. Each bin includes its start and stops just before its end, so no value is counted twice. Apps differ on this rule, so check yours when a value falls exactly on a boundary.",
      {fig:'<svg viewBox="0 0 340 462"><text x="170" y="18" text-anchor="middle">Waiting times for 40 patients (invented)</text><text x="170" y="44" text-anchor="middle">5-minute bins</text><path class="d-soft" d="M48,194 L324,194" stroke-width="1"/><text class="s" x="42" y="198" text-anchor="end">0</text><path class="d-soft" d="M48,148 L324,148" stroke-width="1"/><text class="s" x="42" y="152" text-anchor="end">5</text><path class="d-soft" d="M48,102 L324,102" stroke-width="1"/><text class="s" x="42" y="106" text-anchor="end">10</text><path class="d-soft" d="M48,56 L324,56" stroke-width="1"/><text class="s" x="42" y="60" text-anchor="end">15</text><rect class="d-lup" x="48" y="166.4" width="23" height="27.6" stroke-width="1.5"/><rect class="d-lup" x="71" y="65.2" width="23" height="128.8" stroke-width="1.5"/><rect class="d-lup" x="94" y="148" width="23" height="46" stroke-width="1.5"/><rect class="d-lup" x="140" y="184.8" width="23" height="9.2" stroke-width="1.5"/><rect class="d-lup" x="163" y="148" width="23" height="46" stroke-width="1.5"/><rect class="d-lup" x="186" y="129.6" width="23" height="64.4" stroke-width="1.5"/><rect class="d-lup" x="209" y="166.4" width="23" height="27.6" stroke-width="1.5"/><rect class="d-lup" x="232" y="175.6" width="23" height="18.4" stroke-width="1.5"/><path class="d-ink" d="M48,52 L48,194 L324,194" fill="none" stroke-width="1.5"/><text class="s" x="48" y="209" text-anchor="middle">0</text><text class="s" x="94" y="209" text-anchor="middle">10</text><text class="s" x="140" y="209" text-anchor="middle">20</text><text class="s" x="186" y="209" text-anchor="middle">30</text><text class="s" x="232" y="209" text-anchor="middle">40</text><text class="s" x="278" y="209" text-anchor="middle">50</text><text class="s" x="324" y="209" text-anchor="middle">60</text><text x="170" y="246" text-anchor="middle">30-minute bins</text><path class="d-soft" d="M48,396 L324,396" stroke-width="1"/><text class="s" x="42" y="400" text-anchor="end">0</text><path class="d-soft" d="M48,327 L324,327" stroke-width="1"/><text class="s" x="42" y="331" text-anchor="end">15</text><path class="d-soft" d="M48,258 L324,258" stroke-width="1"/><text class="s" x="42" y="262" text-anchor="end">30</text><rect class="d-lup" x="48" y="267.2" width="138" height="128.8" stroke-width="1.5"/><rect class="d-lup" x="186" y="340.8" width="138" height="55.2" stroke-width="1.5"/><path class="d-ink" d="M48,254 L48,396 L324,396" fill="none" stroke-width="1.5"/><text class="s" x="48" y="411" text-anchor="middle">0</text><text class="s" x="94" y="411" text-anchor="middle">10</text><text class="s" x="140" y="411" text-anchor="middle">20</text><text class="s" x="186" y="411" text-anchor="middle">30</text><text class="s" x="232" y="411" text-anchor="middle">40</text><text class="s" x="278" y="411" text-anchor="middle">50</text><text class="s" x="324" y="411" text-anchor="middle">60</text><text class="s" x="186" y="430" text-anchor="middle">Minutes waited (count of patients up the side)</text><text class="s" x="170" y="452" text-anchor="middle">Narrow bins show two groups; wide bins hide them.</text></svg>', alt:"Two histograms of the same 40 invented waiting times. With 5-minute bins the counts are 3, 14, 5, 0, 1, 5, 7, 3 and 2 for the bins from 0–5 to 40–45 minutes, showing one group waiting 5 to 15 minutes and another waiting 25 to 45. With 30-minute bins there are only two bars, 28 and 12, and the two groups disappear.", cap:"Same 40 values, two bin widths, two different stories."},
      "With 5-minute bins you see two groups: 22 patients waited under 15 minutes, and 18 waited about 25 to 45 minutes. With 30-minute bins there are only two bars, 28 and 12, and the two groups disappear into “most people wait under half an hour”."
    ]},
    {h:"Bins in Python", body:[
      "Counting by hand is slow and easy to get wrong. This program counts the bins for you and draws each count as a bar. The list of times is long, so use the **Try in Python Lab** button rather than typing it.",
      {code:['waits = [3, 4, 4, 5, 5, 6, 6, 6, 7, 7, 7, 8, 8, 8, 8, 9, 9, 10, 10, 11,','         12, 13, 24, 26, 27, 28, 29, 29, 30, 31, 31, 32, 33, 33, 34, 35,','         36, 38, 41, 44]','width = 5','for start in range(0, 60, width):','    count = 0','    for w in waits:','        if start <= w < start + width:','            count += 1','    print(str(start).rjust(2), "#" * count, count)'].join("\n"), lang:"py", label:"bins.py", pylab:"pl-hello"},
      {ex:" 0 ### 3\n 5 ############## 14\n10 ##### 5\n15  0\n20 # 1\n25 ##### 5\n30 ####### 7\n35 ### 3\n40 ## 2\n45  0\n50  0\n55  0", label:"What it prints", mono:true},
      "Read it from the top:",
      {ol:[
        "`waits` is a **list** of the 40 times, in square brackets. A list can run over several lines, as long as the brackets match.",
        "`width = 5` is the bin width. You will change it soon.",
        "`range(0, 60, width)` counts 0, 5, 10 … 55: it starts at 0, stops before 60, and steps by `width`. Each number is the start of one bin.",
        "For each bin, `count` starts at 0. The inner loop looks at every waiting time.",
        "`start <= w < start + width` asks: is `w` at least the start, and less than the end? That is the boundary rule from the worked example. If yes, `count += 1` adds one to the count.",
        "The last line prints the bin start, a bar of `#` signs and the count. `str(start).rjust(2)` turns the number into text two characters wide, so 0 and 10 line up."
      ]},
      "The last line is indented four spaces, not eight. It belongs to the outer loop, so it runs once per bin, after the inner loop has counted.",
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "Tap **Try in Python Lab** above `bins.py` and run it. Compare the counts with the worked example: they should match, with three extra empty bins at 45, 50 and 55.",
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "Change `width = 5` to `width = 10` and run it again. Expected:",
      {ex:" 0 ################# 17\n10 ##### 5\n20 ###### 6\n30 ########## 10\n40 ## 2\n50  0", label:"Expected output", mono:true},
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "Change the width to `30` and run it once more. Write down the counts. Then answer: which of the three widths shows the two groups of patients best, and which one hides them? The answer is on the next card."
    ]},
    {h:"Choosing a bin width", body:[
      {h:"Answer to Your turn 3"},
      "Width 30 prints two bars: `0` with 28 and `30` with 12. The two groups disappear. Width 5 shows them best: a tall group around 5 to 10 minutes, an empty gap, and a second group from 25 to 40. Width 10 still shows two humps, but the gap is less clear.",
      "The picture depends on the [[bin-width|bin width]], and a spreadsheet or chart app usually chooses one for you. Wilke’s advice is direct: always explore several bin widths.",
      {list:[
        "**Too narrow**, and the histogram turns spiky. Random ups and downs look like real features.",
        "**Too wide**, and real features vanish, as the two groups did at 30 minutes.",
        "**About right**, and the main shape is clear without too much noise. Report the width you chose, so readers can judge it."
      ]},
      "The narrow bins raise a useful question: are booked patients and walk-in patients treated differently? The chart can’t say why there are two groups. It tells you where to go and ask.",
      {h:"Counting bins in a spreadsheet"},
      "Spreadsheets can count bins with **COUNTIFS**, which counts the cells that meet two or more conditions. Here is the formula for a bin that starts at the value in C2 and is 10 wide, with the data in A2:A11:",
      {ex:"=COUNTIFS(A$2:A$11, \">=\"&C2, A$2:A$11, \"<\"&C2+10)", label:"One bin, counted with COUNTIFS", mono:true},
      {list:[
        "`A$2:A$11` is the data. The `$` before each 2 and 11 keeps those rows fixed when you copy the formula down.",
        "`\">=\"&C2` is the first condition: “at least the bin start”. The `&` joins the text `>=` to the number in C2, so if C2 holds 10, the condition becomes `>=10`.",
        "The second pair, `A$2:A$11, \"<\"&C2+10`, is the second condition: “less than the bin start plus 10”. Together they make the boundary rule.",
        "If your app uses semicolons between the parts of a formula, type `;` instead of each `,`."
      ]},
      {h:"Your turn 4 · works on a phone · about 12 minutes"},
      {lab:"practice", t:"Your turn 4: count bins on the blank Practice sheet"},
      "Open the Formula Lab’s **Practice sheet** (the link above), a blank sheet with no task, or use the Google Sheets or Excel app. On the Practice sheet, tap a cell, type, then tap **Enter**. Type `Minutes` in A1 and these 10 values in A2:A11: 3, 4, 6, 8, 9, 12, 24, 27, 31, 33. Type `Bin start` in C1 and 0, 10, 20, 30 in C2:C5. In D2, type the COUNTIFS formula above. Then copy it down to D5: on the Practice sheet, tap D2, then tap **Copy down ↓** three times (each tap copies the formula one row further down); in an app, copy D2 and paste it into D3:D5. Expected:",
      {ex:"C (Bin start)   D (Count)\n0               5\n10              1\n20              2\n30              2", label:"Expected result", mono:true},
      "The counts add up to 10, one for each value. If D2 shows 0, check the straight quotes around `>=` and `<`: curly quotes (“ ”) from a phone keyboard don’t work in formulas."
    ]},
    {h:"Describing the shape", body:[
      "Once the bins look right, say what you see in plain words. A few useful words:",
      {table:[
        ["You see…","Say…"],
        ["One tall area with lower bars either side","One peak, with most values around …"],
        ["Two tall areas with a dip between them","Two groups (two peaks), at about … and …"],
        ["Bars that fade out slowly on one side","A long tail of high (or low) values"],
        ["One bar far away from the rest","A possible [[outlier]]: check that value"]
      ]},
      "An **outlier** is a value far from the rest. It may be a real, unusual case, or a typing mistake. A histogram helps you find it; only checking the data tells you which it is.",
      "Unit 5 of this track goes further ({{distributions}}), with [[boxplot|boxplots]] and other ways to compare distributions."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“A histogram is a bar chart.”** Its bars count values in bins along the number line. Keep them in number order and let them touch.",
        "**“The app’s default bins are fine.”** They come from a general rule, not from knowing your data. Try several widths and report the one you use.",
        "**“Narrower bins always show more.”** Too narrow, and random noise looks like real peaks.",
        "**“The chart explains the groups.”** It shows that two groups exist. Finding out why takes more questions."
      ]}
    ]}
   ],
   try:[
    {id:"t3u4-l7-x1", after:1, type:"number", q:"These are 12 delivery times in minutes: 14, 18, 20, 21, 22, 25, 29, 30, 31, 35, 40, 44. With bins 10 minutes wide (10 to under 20, 20 to under 30, and so on), how many times fall in the bin “20 to under 30”?", answer:5, tol:0, unit:"times", why:"20, 21, 22, 25 and 29 are at least 20 and under 30: **5** times. 30 belongs to the next bin, because each bin stops just before its end.", wrongs:[
      {v:6, tol:0, why:"That includes 30. A value exactly on the boundary goes in the bin it starts: 30 is in “30 to under 40”."},
      {v:4, tol:0, why:"That leaves out 20. Each bin includes its own start, so 20 is in “20 to under 30”."},
      {v:3, tol:0, why:"Count again: 20, 21, 22, 25 and 29 are all at least 20 and under 30."}
    ]},
    {id:"t3u4-l7-x2", after:3, type:"mcq", q:"In `bins.py`, `start` is 10 and `width` is 5. Which waiting time does `start <= w < start + width` count?", options:[
      {t:"10", ok:true, why:"10 is at least 10 and less than 15, so it counts. Each bin includes its start."},
      {t:"15", why:"15 is not less than 15. It belongs to the next bin, which starts at 15."},
      {t:"9", why:"9 is less than the start, 10. It belongs to the bin that starts at 5."},
      {t:"All three", why:"Only values from 10 up to just under 15 count in this bin. 9 and 15 are in the bins on either side."}
    ]},
    {id:"t3u4-l1-x5", after:3, type:"mcq", q:"Kenji’s histogram of 200 exam scores, made with his app’s default bins, shows one smooth hump. Before writing “the scores have a single peak”, what should he do?", options:[
      {t:"Redraw it with several bin widths and see if the shape holds", ok:true, why:"Try both narrower and wider bins. Wilke’s rule: always explore several bin widths. Wide default bins can merge two groups into one hump."},
      {t:"Sort the bars from tallest to shortest", why:"A histogram’s bars follow the number line. Sorting them destroys the distribution."},
      {t:"Switch to a pie chart of the score bands", why:"A pie hides the order of the bands, which is the whole point of a distribution."},
      {t:"Nothing: the app’s default bin width is calculated, so it’s correct", why:"Defaults come from a general rule, not from knowing your data. They can hide features."}
    ]},
    {id:"t3u4-l7-x3", after:3, type:"number", q:"A sheet has bin starts in C2:C6 (0, 10, 20, 30, 40) and data in A2:A51. D2 holds `=COUNTIFS(A$2:A$51, \">=\"&C2, A$2:A$51, \"<\"&C2+10)` and is copied down to D6. Which cell does the copy in D4 use for its bin start, and what value is in it? Type the value.", answer:20, tol:0, unit:"", why:"When the formula is copied down, `C2` changes with the row: D3 uses C3 and D4 uses **C4**, which holds 20. The data range stays at rows 2 to 51 because of the `$` signs.", wrongs:[
      {v:0, tol:0, why:"Only D2 uses C2. `C2` has no `$`, so it moves down with the formula: D4 uses C4."},
      {v:30, tol:0, why:"That would be C5, used by D5. D4 uses C4, which holds 20."},
      {v:10, tol:0, why:"That would be C3, used by D3. Count the rows: D4 uses C4, which holds 20."}
    ]},
    {id:"t3u4-l7-x4", after:4, type:"match", q:"Match each histogram description with the plain-words summary.", pairs:[
      ["Tall bars around 30 minutes, lower bars either side","One peak, with most values around 30 minutes","A single tall area is one peak."],
      ["Tall bars at 5–10 and at 25–35 minutes, with almost nothing between","Two groups, at about 5–10 and 25–35 minutes","Two tall areas with a dip between them suggest two groups."],
      ["Most bars low on the left, then bars fading slowly to the right","A long tail of high values","Bars that fade out slowly on one side form a tail."],
      ["One bar at 400 minutes, far from all the others","A possible outlier to check","A lone value far from the rest could be real or a typing mistake."]
    ]}
   ],
   apply:{intro:"Build the full histogram from this lesson in a spreadsheet. It **works on a phone**, but typing 40 values takes about 10 minutes there.", tasks:[
     {t:"Build a histogram by hand and try three bin widths (works on a phone, about 30 minutes)", app:{
       all:["Type the 40 waiting times from the worked example into A2:A41, with the heading `Minutes` in A1.","In C1 type `Bin start`, then 0, 5, 10 … up to 55 in C2:C13.","In D1 type `Count`. In D2 type `=COUNTIFS(A$2:A$41,\">=\"&C2,A$2:A$41,\"<\"&C2+5)` and copy it down to D13. (If your app uses semicolons between arguments, type semicolons instead of the commas.)","Check D2:D13 against the worked example: 3, 14, 5, 0, 1, 5, 7, 3, 2, then 0, 0, 0. They add up to 40.","Select C1:D13 and insert a column chart. If your app draws the bin starts as a second set of bars, set C2:C13 as the axis labels in the chart settings, or delete the heading in C1 and make the chart again. A column chart leaves small gaps between the bars; a true histogram has none, but the counts are the same.","Now try 10-minute bins (starts 0, 10 … 50 and `+10` in the formula) and 30-minute bins (starts 0 and 30, and `+30`). Which width shows the two groups best?"]
     }, write:"What did each bin width show or hide?"},
     {t:"Optional: a histogram of your own numbers (works on a phone, about 15 minutes)", how:["Collect 20 or more numbers of one kind: the minutes of your phone calls this week, the prices in a shopping receipt, daily step counts.","Count them into bins in Python (change `waits` in `bins.py` to your own list) or with COUNTIFS.","Try at least two widths and describe the shape in one sentence."], write:"Your data, the widths you tried, and one sentence about the shape."}
   ], proof:"A hand-built histogram tried at three bin widths, with counts that add up to 40, and (optional) a histogram of your own numbers with a sentence about its shape."},
   read:[
     {book:"wilke", where:"Chapter 7, “Visualizing distributions: Histograms and density plots” (Section 7.1 “Visualizing a single distribution”)"}
   ]
  },
  /* ===================== LESSON 4 · Lines, scatterplots and small multiples ===================== */
  {id:"t3u4-l8", title:"Lines, scatterplots and small multiples", minutes:80,
   hook:{q:"A guess before you start. A line chart joins the average rents of five towns, which are listed along the bottom in alphabetical order. The line rises from left to right. What does the rise tell you?", options:["Rents are going up over time","Towns later in the alphabet have higher rents, and that means nothing","The towns on the right are bigger","The data must be wrong"], answer:1, reveal:"**Nothing useful.** A line says “these points come in an order, and values change between them”. Alphabetical order is not a real order for towns, so the rise is an accident of spelling. This lesson is about charts for relationships and change: scatterplots, line charts, and small multiples for many groups. It ends with a way to choose a chart, starting from your question."},
   goals:[
     "Use a scatterplot to see whether two quantities go together",
     "Join points with a line only when their order means something",
     "Use small multiples with shared axes instead of one crowded chart",
     "Choose a chart with a question-first workflow"
   ],
   learn:[
    {h:"Two measures together: scatterplots", body:[
      {lead:"A scatterplot shows two quantities for the same records, one dot per record."},
      "**Time for this lesson:** about 15 minutes of reading and about 65 minutes of practice. The practice is three Your turn tasks (one in a spreadsheet app, two in the Python Lab), the Try questions, the check questions and an Apply task. Everything **works on a phone**.",
      "In a [[scatterplot]], one quantity is the position across, and the other is the position up. Each dot is one record: one tree (trunk width across, height up), or one student (hours studied across, test score up). Both encodings are positions on a shared scale, so scatterplots are read accurately.",
      "Look for three things: the **direction** (do the dots rise or fall from left to right?), **clusters** (separate clouds of dots), and [[outlier|outliers]] (dots far from the rest).",
      "When hundreds of dots pile on top of each other, the crowded areas look no darker than the empty ones. Wilke suggests making the dots partly see-through, so that crowded areas look darker. Another fix is to move each dot by a tiny random amount, so that dots on the same spot separate.",
      {warn:"Dots that rise together show that two things go together. They don’t show that one causes the other. Digital Foundations Unit 9 made the same point with ice cream and sunburn: hot weather drives both. Unit 5 of this track measures how strongly two quantities go together."},
      {h:"Your turn 1 · works on a phone · about 10 minutes"},
      "In the Google Sheets or Excel app, type `Hours` and `Score` in A1:B1, then six students: 1 and 52, 2 and 58, 3 and 61, 4 and 70, 5 and 72, 6 and 80. Select A1:B7 and insert a chart. Change its type to **Scatter**. Expected: six dots climbing from bottom left to top right, with hours across the bottom.",
      "If your app puts a line through the dots or shows two series, the type is not Scatter yet. Look in the chart’s edit options for the chart type again."
    ]},
    {h:"Change over time: when to join the dots", body:[
      "A [[line-chart|line chart]] puts time, or another ordered quantity, along the bottom. The line says: “these points come in order, and values in between exist and change smoothly.” That is true of months, years and ages.",
      "It is not true of towns, cake types or survey answers listed in alphabetical order. A line through them invents a trend, as the guess at the start of this lesson showed. Use sorted bars or dots for those.",
      "The shape of a line chart matters too. Stretch it wide and flat, and every change looks gentle. Squash it tall and narrow, and the same change looks steep. Pick a shape that neither flattens nor exaggerates the change. Keep the same shape for charts that will be compared.",
      {tip:"More than about five lines on one chart? Readers have to match each color to a legend. Try small multiples (next part), or color the line that matters and make the rest gray (Lesson 7)."}
    ]},
    {h:"Many groups: small multiples", body:[
      "[[small-multiples|Small multiples]] repeat the same small chart once per group, in a grid: one panel for each park, region or product. Wilke gives two rules:",
      {ol:[
        "**Give every panel the same axes.** Then a panel that looks higher really is higher.",
        "**Arrange the panels in a meaningful order**: by size, by time or by region, not alphabetically by accident."
      ]},
      "The first rule matters most, and spreadsheets break it by default: each new chart chooses its own axis. Wilke shows nine small charts of university degree subjects, each with its own axis. Every subject seemed equally popular and equally changeable. On a shared axis, some subjects turned out to be many times more popular than others.",
      {fig:'<svg viewBox="0 0 340 420"><text x="170" y="18" text-anchor="middle">Weekend visitors, three parks,</text><text x="170" y="34" text-anchor="middle">March to August (invented)</text><text x="170" y="62" text-anchor="middle">Each panel with its own axis</text><text class="s" x="60.0" y="84" text-anchor="middle">Riverside</text><path class="d-ink" d="M14,98 L14,180 L106,180" fill="none" stroke-width="1.5"/><path class="d-lup" d="M20.0,180.0 L36.0,168.4 L52.0,154.0 L68.0,133.8 L84.0,116.4 L100.0,102.0" fill-opacity="0" stroke-width="2.5"/><text class="s" x="60.0" y="196" text-anchor="middle">axis 5.2–7.9</text><text class="s" x="170.0" y="84" text-anchor="middle">Hilltop</text><path class="d-ink" d="M124,98 L124,180 L216,180" fill="none" stroke-width="1.5"/><path class="d-lup" d="M130.0,180.0 L146.0,164.4 L162.0,172.2 L178.0,141.0 L194.0,125.4 L210.0,102.0" fill-opacity="0" stroke-width="2.5"/><text class="s" x="170.0" y="196" text-anchor="middle">axis 4.1–5.1</text><text class="s" x="280.0" y="84" text-anchor="middle">Old Mill</text><path class="d-ink" d="M234,98 L234,180 L326,180" fill="none" stroke-width="1.5"/><path class="d-lup" d="M240.0,102.0 L256.0,121.5 L272.0,111.8 L288.0,141.0 L304.0,160.5 L320.0,180.0" fill-opacity="0" stroke-width="2.5"/><text class="s" x="280.0" y="196" text-anchor="middle">axis 2.2–3</text><text x="170" y="232" text-anchor="middle">All panels on one axis, 0 to 8</text><text class="s" x="60.0" y="254" text-anchor="middle">Riverside</text><path class="d-ink" d="M14,268 L14,350 L106,350" fill="none" stroke-width="1.5"/><path class="d-lup" d="M20.0,299.3 L36.0,295.4 L52.0,290.5 L68.0,283.7 L84.0,277.9 L100.0,273.0" fill-opacity="0" stroke-width="2.5"/><text class="s" x="60.0" y="366" text-anchor="middle">axis 0–8</text><text class="s" x="170.0" y="254" text-anchor="middle">Hilltop</text><path class="d-ink" d="M124,268 L124,350 L216,350" fill="none" stroke-width="1.5"/><path class="d-lup" d="M130.0,310.0 L146.0,308.1 L162.0,309.1 L178.0,305.1 L194.0,303.2 L210.0,300.3" fill-opacity="0" stroke-width="2.5"/><text class="s" x="170.0" y="366" text-anchor="middle">axis 0–8</text><text class="s" x="280.0" y="254" text-anchor="middle">Old Mill</text><path class="d-ink" d="M234,268 L234,350 L326,350" fill="none" stroke-width="1.5"/><path class="d-lup" d="M240.0,320.8 L256.0,322.7 L272.0,321.7 L288.0,324.6 L304.0,326.6 L320.0,328.6" fill-opacity="0" stroke-width="2.5"/><text class="s" x="280.0" y="366" text-anchor="middle">axis 0–8</text><text class="s" x="170" y="394" text-anchor="middle">Top: every park looks equally lively.</text><text class="s" x="170" y="410" text-anchor="middle">Bottom: Riverside is far busier than Old Mill.</text></svg>', alt:"Weekend visitors at three invented parks from March to August, drawn twice as three small panels. Riverside rises from 5.2 to 7.9 thousand, Hilltop from 4.1 to 5.1, and Old Mill falls from 3.0 to 2.2. In the top row each panel has its own axis, from that park’s lowest to highest value, so all three lines fill their boxes and look equally lively. In the bottom row all panels share one axis from 0 to 8, and Riverside’s line is far higher than Old Mill’s.", cap:"The same data with separate axes (top) and one shared axis (bottom)."},
      "If panels really can’t share an axis, say so in the caption: “Note that the axes differ.”",
      {h:"Small multiples in Python"},
      "This program prints two small panels as text bars. Each panel is scaled so that its biggest value gets 20 signs, as an automatic axis would do:",
      {code:['def panel(name, values, top):','    print(name)','    for v in values:','        print("  " + "#" * round(v / top * 20), v)','','riverside = [5.2, 5.6, 6.1, 6.8, 7.4, 7.9]','old_mill = [3.0, 2.8, 2.9, 2.6, 2.4, 2.2]','panel("Riverside", riverside, max(riverside))','panel("Old Mill", old_mill, max(old_mill))'].join("\n"), lang:"py", label:"panels.py", pylab:"pl-hello"},
      {list:[
        "`def panel(name, values, top):` makes a **function**: a named set of steps you can run again with different inputs. Here the inputs are a name, a list of values and the value that gets the longest bar.",
        "`v / top * 20` turns each value into a bar length out of 20. `round()` makes it a whole number of signs.",
        "The last two lines run the function twice. `max(riverside)` is the biggest value in the list, 7.9."
      ]},
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "Tap **Try in Python Lab** above `panels.py` and run it. Expected: both panels have a longest bar of 20 signs, so Old Mill looks as busy as Riverside.",
      {ex:"Riverside\n  ############# 5.2\n  ############## 5.6\n  ############### 6.1\n  ################# 6.8\n  ################### 7.4\n  #################### 7.9\nOld Mill\n  #################### 3.0\n  ################### 2.8\n  ################### 2.9\n  ################# 2.6\n  ################ 2.4\n  ############### 2.2", label:"Expected output", mono:true},
      {h:"Your turn 3 · works on a phone · about 6 minutes"},
      "Now give both panels the same axis. In the last two lines, replace `max(riverside)` and `max(old_mill)` with `8`, so both are scaled to 8 thousand. Run it. Expected: Riverside’s bars stay about the same, and Old Mill’s bars shrink to 6 to 8 signs.",
      {ex:"Riverside\n  ############# 5.2\n  ############## 5.6\n  ############### 6.1\n  ################# 6.8\n  ################## 7.4\n  #################### 7.9\nOld Mill\n  ######## 3.0\n  ####### 2.8\n  ####### 2.9\n  ###### 2.6\n  ###### 2.4\n  ###### 2.2", label:"Expected output", mono:true},
      "One shared top value, one shared scale. Now the panels tell the truth: by August, Riverside has more than three times Old Mill’s visitors (7.9 against 2.2 thousand)."
    ]},
    {h:"A question-first workflow", body:[
      "You now know the main chart families. Here is a way to choose among them that starts from the question, not from the app’s menu:",
      {ol:[
        "Write the question as a sentence: “Did meals served change after the move in June?”",
        "List the variables and their kinds (quantitative, categorical, ordered).",
        "Name the family: amounts, parts of a whole, distribution, relationship, or change over time.",
        "Sketch two possible charts, even on paper.",
        "Make both, then ask: what would a busy reader understand in five seconds?",
        "Keep the one that answers the question. Then fix its axes, color and labels (Lessons 5 to 12)."
      ]},
      {ex:"Sione runs a community kitchen. Question: “Did the number of meals served change after we moved to the new hall in June?”\n\nVariables: month (ordered, time), meals served (quantitative), before or after the move (two periods).\nFamily: change over time.\nTwo options: (a) a line chart of meals per month with a marked line at June; (b) two bars, the average before and after.\nDecision: the line chart shows the jump and also the usual summer dip, so readers can see whether the change is bigger than normal. The two bars hide both.", label:"Worked example: choosing between two options"},
      "Spreadsheet apps offer “recommended” charts. Treat them as a starting point: the app sees the shape of your table, not your question.",
      "Wilke’s chapter on telling a story adds a warning: never assume your readers can quickly understand a complex chart. One clear point per chart beats one chart that shows everything."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“Any points can be joined with a line.”** Only when the order along the bottom means something, such as time.",
        "**“Dots that rise together prove cause.”** They show that two things go together. Something else may drive both.",
        "**“Each panel should fill its own box.”** Panels with different axes can’t be compared. Use one shared axis.",
        "**“More data in one chart is more informative.”** Past a point, readers can’t follow it. Split it into small multiples or several charts."
      ]}
    ]}
   ],
   try:[
    {id:"t3u4-l8-x1", after:1, type:"mcq", q:"Which of these may honestly be drawn as a line chart?", options:[
      {t:"A city’s rainfall in each month of one year, January to December", ok:true, why:"Months have a real order, and rainfall changes from one month to the next. A line fits."},
      {t:"Average rent in eight towns, in alphabetical order", why:"Towns have no real order. A line between them invents a trend. Use sorted bars or dots."},
      {t:"Sales of five cake types", why:"Cake types are unordered categories. Use bars, sorted by value."},
      {t:"The share of each answer to a single-choice question", why:"Those are parts of one whole, with no order. Use bars, or a pie if there are only a few answers."}
    ]},
    {id:"t3u4-l8-x2", after:2, type:"number", q:"In `panels.py`, how many `#` signs does `\"#\" * round(v / top * 20)` print for `v = 6.0` and `top = 8`?", answer:15, tol:0, unit:"signs", why:"6.0 ÷ 8 = 0.75, and 0.75 × 20 = **15**. The value is three quarters of the top value, so its bar is three quarters of 20 signs.", wrongs:[
      {v:20, tol:0, why:"20 signs go to a value equal to `top`. 6.0 is less than 8, so its bar is shorter."},
      {v:6, tol:0, why:"That is the value itself. The code divides by `top` and multiplies by 20 first."},
      {v:0.75, tol:0, why:"That is 6.0 ÷ 8. Multiply by 20 to get the number of signs."}
    ]},
    {id:"t3u4-l1-x2", after:3, type:"match", q:"Match each question with the chart that answers it best.", pairs:[
      ["Which of 15 clubs raised the most money?","Bars sorted by amount","Amounts for unordered categories: sorting shows the ranking."],
      ["Life expectancy in 25 countries, all between 60 and 81 years","Dot plot on an axis starting near 60","Bars from zero would all look alike. Dots show only position, so the axis can start near the data."],
      ["How are 300 delivery times spread out?","Histogram, checked with several bin widths","A distribution of one quantitative variable."],
      ["How did each energy source’s share change over 20 years?","Stacked bars, one per year","Many wholes in a series over time is what stacked bars do well."],
      ["Do taller trees have wider trunks?","Scatterplot","Two quantitative variables, one dot per tree."],
      ["Monthly rainfall in eight cities","Small multiples with shared axes","Eight lines on one chart tangle. One panel per city, with the same axes, is easier to read."]
    ]},
    {id:"t3u4-l1-x6", after:3, type:"spot", q:"Lucía drafted this plan for the charts in her neighborhood report. Tap each choice that will make a chart harder to read honestly.", ask:"makes it harder to read", parts:[
      "Chart 1: ", {t:"a bar chart of library loans in 9 neighborhoods", flag:false, why:"Amounts for categories: a bar chart is a sound choice."},
      ", with ", {t:"the bars in alphabetical order", flag:true, why:"Neighborhoods have no natural order, so sort by value. Alphabetical order hides the ranking."},
      ", ", {t:"the value axis starting at 0", flag:false, why:"Correct: bars start at zero."},
      " and ", {t:"a 3D effect with perspective", flag:true, why:"3D makes bars look shorter or longer than they are. Keep it flat."},
      ". Chart 2: ", {t:"a line joining the neighborhoods from left to right", flag:true, why:"Neighborhoods aren’t ordered, so a line invents a trend between them."},
      ". Chart 3: ", {t:"a histogram of loan lengths with 7-day bins, also checked with 3-day bins", flag:false, why:"Good practice: trying more than one bin width."},
      "."
    ]},
    {id:"t3u4-l1-x7", after:3, type:"order", q:"Put the question-first workflow in order.", items:[
      {t:"Write the question as a sentence", why:"Everything else depends on knowing what the chart must answer."},
      {t:"List the variables and their kinds", why:"Quantitative, categorical or ordered variables limit which encodings make sense."},
      {t:"Name the chart family (amounts, parts of a whole, distribution, relationship, change)", why:"The family narrows the choice to a few chart types."},
      {t:"Sketch and make two possible charts", why:"Comparing two real options beats trusting the first idea or the app’s suggestion."},
      {t:"Ask what a busy reader would understand in five seconds, and keep the better one", why:"The test of a chart is whether it answers the question quickly and honestly."},
      {t:"Fix the axes, color and labels", why:"Polish comes last, once the chart type is right."}
    ]}
   ],
   apply:{intro:"Use the workflow on real charts and real data. Both tasks **work on a phone**.", tasks:[
     {t:"Name the question behind five real charts (works on a phone, about 20 minutes)", how:["Find five charts in news articles, reports, apps or your workplace.","For each, write the question it answers in one sentence and the chart family it belongs to.","Note one chart where a different type would answer the question better, and which type you would use."], write:"Five questions, and one chart you would redesign."},
     {t:"Small multiples of your own (works on a phone, about 15 minutes)", how:["Pick two or three groups you can count over five or six periods: steps per day for two people, spending per week in two shops, visitors on each weekday at two places.","Change the lists and names in `panels.py` and add a third `panel()` line if you have a third group.","Run it once with each panel’s own `max()`, then once with one shared top value. Write down which version tells the truth about the differences."], write:"Your groups, and what changed when the panels shared one scale."}
   ], proof:"Five real charts with the questions they answer, and your own small multiples printed with separate and shared scales."},
   read:[
     {book:"wilke", where:"Chapter 12, “Visualizing associations among two or more quantitative variables” (Section 12.1 “Scatterplots”), and Chapter 13, “Visualizing time series and other functions of an independent variable” (Section 13.1 “Individual time series”)"},
     {book:"wilke", where:"Chapter 21, “Multi-panel figures” (Section 21.1 “Small multiples”), and Chapter 29, “Telling a story and making a point” (Section 29.2 “Make a figure for the generals”)"}
   ]
  },
  /* ===================== LESSON 5 · Where the axis starts ===================== */
  {id:"t3u4-l2", title:"Where the axis starts", minutes:80,
   hook:{q:"A guess before you start. A chart of one person’s body temperature over a day has a value axis from 36 °C to 39 °C, not from 0. Is that dishonest?", options:["Yes: every axis must start at zero","No: a line chart can start near the data, as long as the axis is labeled","Only if the line goes up","Yes, unless it is a bar chart"], answer:1, reveal:"**No.** A line shows each value by its position, not by a length, and 0 °C means nothing for a human body. Starting at zero would flatten a fever into a straight line. Bars are different: a bar shows its value by its length, so it must start at zero. This lesson gives the rule behind both cases."},
   goals:[
     "State the principle of proportional ink and use it to decide when an axis must start at zero",
     "Measure how much a cut-off axis exaggerates a difference",
     "Draw a dot plot whose axis honestly starts near the data",
     "Choose a sensible range for a line chart, and label it"
   ],
   learn:[
    {h:"Bars start at zero: the principle of proportional ink", body:[
      {lead:"In Digital Foundations Unit 9, the lesson “Charts that tell the truth” gave a rule: start a bar chart’s value axis at zero. Here is the principle behind it. It also tells you when the rule doesn’t apply."},
      "**Time for this lesson:** about 15 minutes of reading and about 65 minutes of practice. The practice is three Your turn tasks in the Python Lab, the Try questions, the check questions and an Apply task. Everything **works on a phone** except one Apply task, which has a phone alternative.",
      "In that lesson you measured a cut-off axis. Bars of 52 and 48 on an axis starting at 45 were 7 and 3 units tall, so A looked 2.33 times as big. Really, A was only about 8% bigger. An axis that doesn’t start at zero is called a [[truncated-axis|truncated axis]].",
      "Wilke explains why this misleads with a principle from Carl Bergstrom and Jevin West, the **[[proportional-ink|principle of proportional ink]]**: the size of each shaded area must be in proportion to the value it shows. In plain words, twice the value means twice the ink.",
      "A bar shows its value twice: by where it ends and by how long it is. If the bars start at 9,700 instead of 0, each end is still in the right place. But the length now shows only “how far above 9,700”, an arbitrary number. Our eyes read the length, so the chart says two different things at once.",
      "The same rule covers every shaded shape. An **area chart** is a line with the space under it filled in. A filled area claims to be the value, so area charts and stacked areas need a zero [[baseline]] too.",
      {ex:"A café took 9,800 in February and 10,150 in March.\n\nBars from 9,700: February’s bar is 100 units long, March’s 450.\nMarch looks 450 ÷ 100 = 4.5 times as big.\n\nBars from 0: the bars are 9,800 and 10,150 units long.\nMarch is really 10,150 ÷ 9,800 ≈ 1.04 times as big: a rise of about 4%.", label:"Worked example: how much does the cut-off exaggerate?", mono:true},
      {key:"If the ink has a length or an area, its size must match the value. Bars and filled areas start at zero."}
    ]},
    {h:"Measure it in Python", body:[
      "This program does the worked example’s arithmetic. Change one number, and you see how the start of the axis changes what the reader sees.",
      {code:['feb = 9800','mar = 10150','start = 9700','print("Looks", round((mar - start) / (feb - start), 2), "times as big")','print("Really", round(mar / feb, 2), "times as big")'].join("\n"), lang:"py", label:"looks.py", pylab:"pl-hello"},
      {ex:"Looks 4.5 times as big\nReally 1.04 times as big", label:"What it prints", mono:true},
      "`mar - start` is the length of March’s bar when the axis starts at `start`. Dividing it by February’s bar length gives how many times as long it looks. `round(…, 2)` keeps two decimal places.",
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "Tap **Try in Python Lab** above `looks.py` and run it. Then change `start = 9700` to `start = 0` and run it again. Expected: both lines say **1.04**. With a zero baseline, what the reader sees matches the data.",
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "Try `start = 9000`. Before you run it, guess: will March look more or less than 4.5 times as big? Then run it. Expected: `Looks 1.44 times as big`. The closer the start is to the data, the bigger the exaggeration.",
      {h:"Show the change itself"},
      "Proportional ink doesn’t stop you showing a small change. If the change is the story, chart the change: one bar of +350, starting at zero. Wilke charts the change in median income between two years this way, with bars going down from zero for decreases. Every bar is honest, because what it measures is the change."
    ]},
    {h:"Dot plots can start near the data", body:[
      "Sometimes the differences are the point, and bars from zero bury them. In Wilke’s example of life expectancy, the bars are long and nearly identical, so the eye drifts to the middle of the bars instead of their ends.",
      "A [[dot-plot|dot plot]] shows each value by position only. No length claims to be the value, so the axis can start near the data.",
      {fig:'<svg viewBox="0 0 340 402"><text x="170" y="18" text-anchor="middle">Buses on time, % (invented)</text><text class="s" x="170" y="40" text-anchor="middle">Bars from 0: the differences vanish</text><text class="s" x="72" y="65" text-anchor="end">Route A</text><rect class="d-lup" x="78" y="52" width="223.2" height="15" stroke-width="1.2"/><text class="s" x="72" y="87" text-anchor="end">Route B</text><rect class="d-lup" x="78" y="74" width="218.4" height="15" stroke-width="1.2"/><text class="s" x="72" y="109" text-anchor="end">Route C</text><rect class="d-lup" x="78" y="96" width="211.2" height="15" stroke-width="1.2"/><text class="s" x="72" y="131" text-anchor="end">Route D</text><rect class="d-lup" x="78" y="118" width="206.4" height="15" stroke-width="1.2"/><text class="s" x="72" y="153" text-anchor="end">Route E</text><rect class="d-lup" x="78" y="140" width="201.6" height="15" stroke-width="1.2"/><text class="s" x="72" y="175" text-anchor="end">Route F</text><rect class="d-lup" x="78" y="162" width="194.4" height="15" stroke-width="1.2"/><path class="d-ink" d="M78,48 L78,186 L318,186" fill="none" stroke-width="1.5"/><text class="s" x="78" y="201" text-anchor="middle">0</text><text class="s" x="198" y="201" text-anchor="middle">50</text><text class="s" x="318" y="201" text-anchor="middle">100</text><text class="s" x="170" y="230" text-anchor="middle">Dots on 80–95: the ranking is clear</text><path class="d-soft" d="M78,238 L78,374" stroke-width="1"/><path class="d-soft" d="M158,238 L158,374" stroke-width="1"/><path class="d-soft" d="M238,238 L238,374" stroke-width="1"/><path class="d-soft" d="M318,238 L318,374" stroke-width="1"/><text class="s" x="72" y="255" text-anchor="end">Route A</text><circle class="d-lup" cx="286" cy="251" r="6" stroke-width="2"/><text class="s" x="296" y="255">93</text><text class="s" x="72" y="277" text-anchor="end">Route B</text><circle class="d-lup" cx="254" cy="273" r="6" stroke-width="2"/><text class="s" x="264" y="277">91</text><text class="s" x="72" y="299" text-anchor="end">Route C</text><circle class="d-lup" cx="206" cy="295" r="6" stroke-width="2"/><text class="s" x="216" y="299">88</text><text class="s" x="72" y="321" text-anchor="end">Route D</text><circle class="d-lup" cx="174" cy="317" r="6" stroke-width="2"/><text class="s" x="184" y="321">86</text><text class="s" x="72" y="343" text-anchor="end">Route E</text><circle class="d-lup" cx="142" cy="339" r="6" stroke-width="2"/><text class="s" x="132" y="343" text-anchor="end">84</text><text class="s" x="72" y="365" text-anchor="end">Route F</text><circle class="d-lup" cx="94" cy="361" r="6" stroke-width="2"/><text class="s" x="104" y="365">81</text><path class="d-ink" d="M78,376 L318,376" stroke-width="1.5"/><text class="s" x="78" y="391" text-anchor="middle">80</text><text class="s" x="158" y="391" text-anchor="middle">85</text><text class="s" x="238" y="391" text-anchor="middle">90</text><text class="s" x="318" y="391" text-anchor="middle">95</text></svg>', alt:"Two charts of the share of buses on time on six invented routes: A 93%, B 91%, C 88%, D 86%, E 84%, F 81%. In the top chart, bars from 0 to 100 look almost the same length. In the bottom chart, dots on an axis from 80 to 95 spread out and the ranking is clear.", cap:"Same six numbers. The dot plot’s axis starts at 80 and says so."},
      {list:[
        "**Sort the categories by value**, as with bars.",
        "**Label the axis start clearly.** Readers should see at a glance that it starts at 80, not 0.",
        "**Don’t sneak the bars back.** A thick stick from the axis to each dot brings length back as a claim about the value. If you draw sticks, start them at zero."
      ]},
      {h:"Your turn 3 · works on a phone · about 10 minutes"},
      "Press **Clear** in the Scratchpad and type this dot plot of the bus routes. The second line prints the axis labels: two spaces, then 80, 85, 90 and 95 with 8 spaces between each pair. Don’t type the four spaces at the start of the last two lines: the Lab adds them after the colon at the end of the `for` line.",
      {code:['on_time = {"A": 93, "B": 91, "C": 88, "D": 86, "E": 84, "F": 81}','print("  80        85        90        95")','for route in on_time:','    gap = (on_time[route] - 80) * 2','    print(route, " " * gap + "o", on_time[route])'].join("\n"), lang:"py", label:"Type this: dots.py"},
      "`gap` is how many spaces go before the dot: 2 spaces for each point above 80. So 80 is at the left edge, and every route’s dot is on the same scale. Run it. Expected:",
      {ex:"  80        85        90        95\nA                           o 93\nB                       o 91\nC                 o 88\nD             o 86\nE         o 84\nF   o 81", label:"Expected output", mono:true},
      "The axis honestly starts at 80, and the label line says so. If a dot is in the wrong place, count the spaces in the label line: there should be 8 between `80` and `85`."
    ]},
    {h:"Line charts: zero is optional", body:[
      "A [[line-chart|line chart]] shows values by position and change by slope. No length or area claims to be the value. So its axis may start near the data, and often should, so that changes that matter are visible.",
      {fig:'<svg viewBox="0 0 340 452"><text x="170" y="18" text-anchor="middle">One person’s temperature over a day</text><text class="s" x="170" y="34" text-anchor="middle">(invented readings every 2 hours)</text><text class="s" x="186" y="60" text-anchor="middle">Axis from 0 °C: looks flat</text><path class="d-soft" d="M50,200 L322,200" stroke-width="1"/><text class="s" x="44" y="204" text-anchor="end">0</text><path class="d-soft" d="M50,136 L322,136" stroke-width="1"/><text class="s" x="44" y="140" text-anchor="end">20</text><path class="d-soft" d="M50,72 L322,72" stroke-width="1"/><text class="s" x="44" y="76" text-anchor="end">40</text><path class="d-rose" d="M50,82.9 L72.7,83.2 L95.3,82.9 L118,81.9 L140.7,80.3 L163.3,78.1 L186,77.1 L208.7,77.8 L231.3,79 L254,80.6 L276.7,81.6 L299.3,82.2 L322,82.6" fill-opacity="0" stroke-width="2.5"/><path class="d-ink" d="M50,68 L50,200 L322,200" fill="none" stroke-width="1.5"/><text class="s" x="50" y="219" text-anchor="middle">00:00</text><text class="s" x="118" y="219" text-anchor="middle">06:00</text><text class="s" x="186" y="219" text-anchor="middle">12:00</text><text class="s" x="254" y="219" text-anchor="middle">18:00</text><text class="s" x="322" y="219" text-anchor="middle">24:00</text><text class="s" x="186" y="246" text-anchor="middle">Axis from 36 °C: the fever shows</text><path class="d-soft" d="M50,386 L322,386" stroke-width="1"/><text class="s" x="44" y="390" text-anchor="end">36</text><path class="d-soft" d="M50,343.3 L322,343.3" stroke-width="1"/><text class="s" x="44" y="347.3" text-anchor="end">37</text><path class="d-soft" d="M50,300.7 L322,300.7" stroke-width="1"/><text class="s" x="44" y="304.7" text-anchor="end">38</text><path class="d-soft" d="M50,258 L322,258" stroke-width="1"/><text class="s" x="44" y="262" text-anchor="end">39</text><path class="d-rose" d="M50,360.4 L72.7,364.7 L95.3,360.4 L118,347.6 L140.7,326.3 L163.3,296.4 L186,283.6 L208.7,292.1 L231.3,309.2 L254,330.5 L276.7,343.3 L299.3,351.9 L322,356.1" fill-opacity="0" stroke-width="2.5"/><path class="d-ink" d="M50,254 L50,386 L322,386" fill="none" stroke-width="1.5"/><text class="s" x="50" y="405" text-anchor="middle">00:00</text><text class="s" x="118" y="405" text-anchor="middle">06:00</text><text class="s" x="186" y="405" text-anchor="middle">12:00</text><text class="s" x="254" y="405" text-anchor="middle">18:00</text><text class="s" x="322" y="405" text-anchor="middle">24:00</text><path class="d-ink" d="M50,300.7 L322,300.7" stroke-width="1" stroke-dasharray="5 4"/><text class="s" x="320" y="295" text-anchor="end">38 °C: fever</text><text class="s" x="170" y="426" text-anchor="middle">Same readings. 0 °C means nothing for a body,</text><text class="s" x="170" y="441" text-anchor="middle">so a line chart may start near the data.</text></svg>', alt:"Two line charts of one person’s invented temperature every two hours. Readings start at 36.6 °C, rise to 38.4 °C at noon and fall back to 36.7 °C at midnight. On an axis from 0 to 40 °C the line looks flat. On an axis from 36 to 39 °C, with a dashed line at 38 °C, the fever is obvious.", cap:"Starting at zero would hide the part that matters."},
      "Zooming in has a cost, though. The chart no longer shows how big the change is compared with the whole. Decide by the question:",
      {table:[
        ["The reader’s question","Axis choice"],
        ["How did it change, and when?","Start near the data; label the range clearly"],
        ["How big is the change compared with the total?","Include zero, or chart the percentage change"],
        ["Is this small wobble important?","Add context: a longer period, a target line or the usual range"]
      ]},
      "One thing breaks the permission to zoom: shading. Wilke shows a share price that fell by about $15 and looked like a collapse. The axis started at $110, and the area under the line was shaded. The shading turned the line into an area, and an area must start at zero. Drop the fill, or use a wider range.",
      "The UK Government Analysis Function’s chart guidance agrees. It calls breaking the axis of a bar chart “problematic” and suggests a different chart instead. Breaking a line chart’s axis is acceptable when necessary, if the break is obvious and the text mentions it.",
      {tip:"Whatever range you choose, say it: “Note: the axis starts at 36 °C.” Honest zooming is labeled zooming."},
      {h:"Your app chooses an axis for you"},
      "Spreadsheet apps choose the axis range from the data. When all the values are large and close, some apps start a bar chart’s axis above zero by themselves. Check the lowest number on the value axis every time. On a computer, every major app lets you type the minimum yourself (the steps are in the Apply task). The phone apps have fewer axis settings."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“Every axis must start at zero.”** Only when length or area shows the value: bars and filled areas. Lines and dots may start near the data, clearly labeled.",
        "**“Starting a line chart above zero is cheating.”** It’s often the honest choice. The dishonest moves are hiding the range or picking it to create drama.",
        "**“A small change can’t be shown honestly.”** Chart the change itself, as a bar from zero, or use dots or a line with a labeled range.",
        "**“The app’s automatic axis is neutral.”** Apps choose ranges from the data. Check the axis every time."
      ]}
    ]}
   ],
   try:[
    {id:"t3u4-l2-x9", after:1, type:"number", q:"Two bars show 60 and 50, on an axis that starts at 40. How many times as long does the 60 bar **look**?", answer:2, tol:0, unit:"times", why:"Drawn from 40, the bars are 60 − 40 = 20 and 50 − 40 = 10 units long. 20 ÷ 10 = **2**, so it looks twice as big. Really, 60 ÷ 50 = 1.2: only 20% bigger.", wrongs:[
      {v:1.2, tol:0.01, why:"1.2 is the true ratio, 60 ÷ 50. The question asks how it looks: the bars start at 40, so they are 20 and 10 units long."},
      {v:10, tol:0, why:"10 is the difference between the values. Divide the two visible bar lengths: 20 ÷ 10."},
      {v:1.5, tol:0.01, why:"That divides 60 by 40. The visible lengths are 60 − 40 = 20 and 50 − 40 = 10."}
    ], hint2:"Bars are drawn from the axis start. How long is each bar above 40?"},
    {id:"t3u4-l2-x1", after:1, type:"mcq", q:"A newspaper’s bar chart of median income in five districts starts its value axis at 50,000. One district’s bar looks a fifth the length of another’s, although their incomes are 55,000 and 75,000. Why is the chart misleading?", options:[
      {t:"The bars show only the amount above 50,000", ok:true, why:"That is 5,000 against 25,000, so their lengths aren’t in proportion to the incomes. That breaks proportional ink. The real ratio is 55,000 ÷ 75,000 ≈ 0.73, not 0.2."},
      {t:"Median income should never be shown in a bar chart", why:"Bars suit amounts like median income. The problem is where the bars start."},
      {t:"The bars should be sorted alphabetically", why:"Sorting by value is better, and sorting has nothing to do with the false impression here."},
      {t:"Nothing: the ends of the bars are in the right places", why:"The ends are right, but readers judge length. Length here says “one fifth”, which is false."}
    ]},
    {id:"t3u4-l2-x2", after:3, type:"sort", q:"Does each chart need its value axis to start at zero, or is zero optional?", buckets:["Needs a zero baseline","Zero is optional"], items:[
      {t:"Bar chart of metric tons recycled in six towns", b:0, why:"Bars show value by length, so they start at zero."},
      {t:"Area chart of a savings balance over time", b:0, why:"The filled area claims to be the value, so it must start at zero."},
      {t:"Stacked bars of each department’s share of a budget", b:0, why:"Each segment’s length is its share; a non-zero start would distort them."},
      {t:"Line chart of a child’s height from age 2 to 10", b:1, why:"A line shows value by position. Zero height is far from the data and not meaningful here."},
      {t:"Dot plot of exam averages between 62 and 78", b:1, why:"Dots show position only, so the axis can start near 60, labeled."},
      {t:"Scatterplot of rainfall against crop yield", b:1, why:"Both axes are positions. Choose ranges that show the data, and label them."}
    ]},
    {id:"t3u4-l2-x8", after:3, type:"explain", q:"Explain why a bar chart’s value axis must start at zero, but a line chart of a patient’s temperature over a day can start at 36 °C.", model:"Under the principle of proportional ink, shaded areas must be in proportion to the values they show. A bar shows its value by its length, so if the axis starts above zero, the lengths show only the part above the cut-off and differences look exaggerated. A line shows values by position and change by slope; no length or area claims to be the value. Since 0 °C means nothing for a human body, an axis from about 36 to 39 °C makes a fever visible. The axis start should still be labeled.", points:["States the principle of proportional ink", "Explains that a bar’s length is read as its value", "Explains that a line shows values by position and slope, not length", "Says zero is meaningless for body temperature, so zooming in is honest if labeled"]}
   ],
   apply:{intro:"Use the bus-route numbers from this lesson (routes A to F: 93, 91, 88, 86, 84, 81) or data of your own. The first task **needs a computer**: the phone apps have few axis settings. **Phone only?** Use `looks.py` from this lesson instead: set `feb` and `mar` to 81 and 93 (routes F and A) and try `start = 80` and `start = 0`. It measures the same exaggeration.", tasks:[
     {t:"Set the axis start yourself, then put it back to zero (needs a computer, about 15 minutes)", app:{
       ms:["Type the routes and percentages in A1:B7 (headings `Route` and `On time %`) and insert a **Clustered Bar** chart.","Right-click the value axis and choose **Format Axis**. Under **Axis Options**, find **Bounds** and type 80 in **Minimum**.","Notice how much bigger the differences look. Then set **Minimum** back to 0 (or click **Reset**).","For a version that may honestly start at 80, make a dot plot. Change the chart type to **Line with Markers**. Then in **Format Data Series → Fill & Line**, set the line to **No line**, so only the dots remain. Set the minimum to 80 and add an axis title that says where it starts. (These steps are for desktop Excel. Excel for the web has fewer axis options.)"],
       google:["Type the routes and percentages in A1:B7 and choose **Insert → Chart**, then **Bar chart**.","Double-click the chart. In the **Chart editor**, open **Customize** and find the value axis (for a bar chart it may be listed as the horizontal axis). Type 80 in **Min**.","Notice how much bigger the differences look. Then clear **Min** or set it back to 0.","For a version that may honestly start at 80, change the chart type to **Scatter chart** or a **Line chart** with points and no line. Set **Min** to 80 and add an axis title that says where it starts."],
       libre:["Type the routes and percentages in A1:B7 and insert a **Bar** chart.","Double-click the chart to edit it, right-click the value axis and choose **Format Axis**.","On the **Scale** tab, uncheck **Automatic** next to **Minimum** and type 80. Notice how the differences grow.","Set the minimum back to 0 (or check **Automatic** again). For a version that may honestly start at 80, change the chart type to **Line → Points Only** (a dot plot). Set the minimum to 80 and add an axis title that says so."],
       apple:["Type the routes and percentages in a table and add a **2D** bar chart.","With the chart selected, open the **Format** sidebar, click **Axis**, then the **Value** button.","In the **Axis Scale** section, type 80 as the minimum. Notice how the differences grow.","Set the minimum back to 0. Numbers has no simple dot-plot setting, so for the dot-plot version use `dots.py` from Your turn 3."]
     }, appNote:"Phone only? Use `looks.py` from this lesson instead: set `feb` and `mar` to 81 and 93 (routes F and A) and try `start = 80` and `start = 0`. It measures the same exaggeration.", write:"How many times longer did Route A’s bar look than Route F’s with the axis at 80? With it at 0?"},
     {t:"Check the axis of three real charts (works on a phone, about 10 minutes)", how:["Find three charts with a value axis: in the news, a bank or fitness app, or a report.","For each, find the lowest number on the value axis and say whether the chart uses bars, a filled area, a line or dots.","If bars or a filled area start above zero, work out how many times bigger the biggest bar looks than the smallest, and how many times bigger it really is."], write:"Three charts, where each axis starts, and whether that is honest."}
   ], proof:"A bar chart you cut off at 80 and then fixed (or the same measurement in Python), and three real charts with their axis starts checked."},
   read:[
     {book:"wilke", where:"Chapter 17, “The principle of proportional ink” (Section 17.1 “Visualizations along linear axes”)"},
     {book:"wilke", where:"Chapter 6, “Visualizing amounts”, Section 6.3 “Dot plots and heatmaps”"}
   ]
  },
  /* ===================== LESSON 6 · Comparing growth: log scales and indexes ===================== */
  {id:"t3u4-l9", title:"Comparing growth: log scales and indexes", minutes:90,
   hook:{q:"A guess before you start. A chart’s value axis is labeled 10, 100, 1,000 and 10,000, with equal gaps between the labels. A line climbs across it in a straight, sloping path. What are the numbers doing?", options:["Going up by the same amount each step","Being multiplied by the same number each step","Rising and then leveling off","Nothing: an axis with uneven numbers must be a mistake"], answer:1, reveal:"**They are multiplied by the same number each step.** On that axis, each equal step multiplies by 10. It is called a log scale, and on it, steady growth by the same percentage looks like a straight line. This lesson shows how to read one, and a second way to compare growth: rescaling two series so that both start at 100."},
   goals:[
     "Read a log scale: equal distances mean equal ratios",
     "Say when a log scale helps, and what it can’t show",
     "Explain why a chart with two y axes can make any two lines look connected",
     "Index two series to 100 in Python and in a spreadsheet, and chart them on one axis"
   ],
   learn:[
    {h:"Adding steps and multiplying steps", body:[
      {lead:"On an ordinary axis, each step adds the same amount. On a log scale, each step multiplies by the same amount."},
      "**Time for this lesson:** about 20 minutes of reading and about 70 minutes of practice. The practice is four Your turn tasks (three in the Python Lab, one in a spreadsheet app), the Try questions, the check questions and an Apply task. Everything **works on a phone** except one Apply task, which has a phone alternative.",
      "An ordinary axis is called **linear**: 0, 1,000, 2,000, 3,000. Each step adds 1,000. On a [[log-scale|logarithmic (log) scale]], each step multiplies by the same number, called the **factor**: 1, 10, 100, 1,000 (a factor of 10), or 50, 100, 200, 400 (a factor of 2).",
      {fig:'<svg viewBox="0 0 340 458"><text x="170" y="18" text-anchor="middle">Members of an online group (invented):</text><text x="170" y="34" text-anchor="middle">doubling every month</text><text class="s" x="190" y="60" text-anchor="middle">Linear scale</text><path class="d-soft" d="M58,200 L322,200" stroke-width="1"/><text class="s" x="52" y="204" text-anchor="end">0</text><path class="d-soft" d="M58,160 L322,160" stroke-width="1"/><text class="s" x="52" y="164" text-anchor="end">1,000</text><path class="d-soft" d="M58,120 L322,120" stroke-width="1"/><text class="s" x="52" y="124" text-anchor="end">2,000</text><path class="d-soft" d="M58,80 L322,80" stroke-width="1"/><text class="s" x="52" y="84" text-anchor="end">3,000</text><path class="d-lup" d="M58,198 L102,196 L146,192 L190,184 L234,168 L278,136 L322,72" fill-opacity="0" stroke-width="2.5"/><circle class="d-lup" cx="58" cy="198" r="3.5" stroke-width="2"/><circle class="d-lup" cx="102" cy="196" r="3.5" stroke-width="2"/><circle class="d-lup" cx="146" cy="192" r="3.5" stroke-width="2"/><circle class="d-lup" cx="190" cy="184" r="3.5" stroke-width="2"/><circle class="d-lup" cx="234" cy="168" r="3.5" stroke-width="2"/><circle class="d-lup" cx="278" cy="136" r="3.5" stroke-width="2"/><circle class="d-lup" cx="322" cy="72" r="3.5" stroke-width="2"/><path class="d-ink" d="M58,68 L58,200 L322,200" fill="none" stroke-width="1.5"/><text class="s" x="58" y="219" text-anchor="middle">Jan</text><text class="s" x="102" y="219" text-anchor="middle">Feb</text><text class="s" x="146" y="219" text-anchor="middle">Mar</text><text class="s" x="190" y="219" text-anchor="middle">Apr</text><text class="s" x="234" y="219" text-anchor="middle">May</text><text class="s" x="278" y="219" text-anchor="middle">Jun</text><text class="s" x="322" y="219" text-anchor="middle">Jul</text><text class="s" x="190" y="248" text-anchor="middle">Log scale: each gridline is ×2</text><path class="d-soft" d="M58,408 L322,408" stroke-width="1"/><text class="s" x="52" y="412" text-anchor="end">50</text><path class="d-soft" d="M58,383.3 L322,383.3" stroke-width="1"/><text class="s" x="52" y="387.3" text-anchor="end">100</text><path class="d-soft" d="M58,358.7 L322,358.7" stroke-width="1"/><text class="s" x="52" y="362.7" text-anchor="end">200</text><path class="d-soft" d="M58,334 L322,334" stroke-width="1"/><text class="s" x="52" y="338" text-anchor="end">400</text><path class="d-soft" d="M58,309.3 L322,309.3" stroke-width="1"/><text class="s" x="52" y="313.3" text-anchor="end">800</text><path class="d-soft" d="M58,284.7 L322,284.7" stroke-width="1"/><text class="s" x="52" y="288.7" text-anchor="end">1,600</text><path class="d-soft" d="M58,260 L322,260" stroke-width="1"/><text class="s" x="52" y="264" text-anchor="end">3,200</text><path class="d-lup" d="M58,408 L102,383.3 L146,358.7 L190,334 L234,309.3 L278,284.7 L322,260" fill-opacity="0" stroke-width="2.5"/><circle class="d-lup" cx="58" cy="408" r="3.5" stroke-width="2"/><circle class="d-lup" cx="102" cy="383.3" r="3.5" stroke-width="2"/><circle class="d-lup" cx="146" cy="358.7" r="3.5" stroke-width="2"/><circle class="d-lup" cx="190" cy="334" r="3.5" stroke-width="2"/><circle class="d-lup" cx="234" cy="309.3" r="3.5" stroke-width="2"/><circle class="d-lup" cx="278" cy="284.7" r="3.5" stroke-width="2"/><circle class="d-lup" cx="322" cy="260" r="3.5" stroke-width="2"/><path class="d-ink" d="M58,256 L58,408 L322,408" fill="none" stroke-width="1.5"/><text class="s" x="58" y="427" text-anchor="middle">Jan</text><text class="s" x="102" y="427" text-anchor="middle">Feb</text><text class="s" x="146" y="427" text-anchor="middle">Mar</text><text class="s" x="190" y="427" text-anchor="middle">Apr</text><text class="s" x="234" y="427" text-anchor="middle">May</text><text class="s" x="278" y="427" text-anchor="middle">Jun</text><text class="s" x="322" y="427" text-anchor="middle">Jul</text><text class="s" x="170" y="448" text-anchor="middle">Steady doubling looks like a straight line.</text></svg>', alt:"Two line charts of invented online-group membership doubling every month: 50, 100, 200, 400, 800, 1,600 and 3,200 from January to July. On a linear axis from 0 to 3,000 the line hugs the bottom and then shoots up. On a log axis with gridlines at each doubling, the same values form a straight line.", cap:"Growth by the same percentage each month: a curve on a linear scale, a straight line on a log scale."},
      "Wilke gives two main reasons to use a log scale:",
      {list:[
        "**The numbers range from tiny to huge.** Texas county populations ran from 82 to over 4 million in the 2010 census. On a linear axis, every small county is squashed against the bottom. Unit 1 of this track called such a range several [[order-of-magnitude|orders of magnitude]].",
        "**The question is about growth rates or ratios.** On a log scale, doubling is always the same distance, wherever it starts. Steady percentage growth becomes a straight line, so you can see when growth speeds up or slows down."
      ]}
    ]},
    {h:"Reading a log axis", body:[
      "The key rule: on a log axis, **equal distances mean equal ratios**. The gap from 100 to 200 is the same as the gap from 1,000 to 2,000, because both are “twice as much”.",
      {ex:"Gridlines at 10, 100, 1,000 and 10,000 are equally spaced, 3 cm apart.\n\n100 to 10,000: 100 × 10 × 10, so two steps of ×10: 2 × 3 cm = 6 cm.\n\nHalfway between 1 and 100 is 10, not 50.5:\n1 × 10 = 10, and 10 × 10 = 100. Two equal steps of ×10.\n\nA ratio of 2 (twice) and a ratio of 0.5 (half) are the same distance above and below 1.", label:"Worked example: distances on a log axis", mono:true},
      "To count the steps, ask how many times you multiply by the factor. Python can count them for you. `math.log10(x)` gives the number of ×10 steps from 1 to x. Before you use it, type `import math` on a line of its own: it loads Python’s **math module**, a set of extra math tools.",
      {code:['import math','print(math.log10(100))','print(math.log10(5000 / 50))'].join("\n"), lang:"py", label:"steps.py", pylab:"pl-hello"},
      {ex:"2.0\n2.0", label:"What it prints", mono:true},
      "Both answers are 2: 1 to 100 is two steps of ×10, and so is 50 to 5,000, because 5,000 ÷ 50 = 100. On a log axis, only the ratio counts, not where you start.",
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "Tap **Try in Python Lab** above `steps.py`. Add a fourth line: `print(math.log10(30000 / 30))`. Before you run it, work out the answer: how many times do you multiply 30 by 10 to reach 30,000? Then run it. Expected: the last line shows **3.0**."
    ]},
    {h:"Doubling, drawn two ways", body:[
      "This program draws the doubling membership from the figure as text bars on a linear scale. Each `#` stands for 100 members:",
      {code:['members = [50, 100, 200, 400, 800, 1600, 3200]','for m in members:','    print(str(m).rjust(4), "#" * (m // 100))'].join("\n"), lang:"py", label:"linear.py", pylab:"pl-hello"},
      {ex:"  50 \n 100 #\n 200 ##\n 400 ####\n 800 ########\n1600 ################\n3200 ################################", label:"What it prints", mono:true},
      "The early months almost vanish, and the last bar shoots off. That is the curve in the figure, turned on its side.",
      {h:"Your turn 2 · works on a phone · about 8 minutes"},
      "Tap **Try in Python Lab** above `linear.py`. Now make it a log scale. Add `import math` as a new first line. Then change the last line so that the bar uses the number of doublings instead of the number of members:",
      {code:'    print(str(m).rjust(4), "#" * round(math.log2(m / 50) * 4))', lang:"py", label:"The new last line"},
      "`math.log2(m / 50)` counts how many times 50 doubles to reach `m`: 0 for 50, 1 for 100, 2 for 200. Times 4, each doubling adds four signs. Run it. Expected:",
      {ex:"  50 \n 100 ####\n 200 ########\n 400 ############\n 800 ################\n1600 ####################\n3200 ########################", label:"Expected output", mono:true},
      "Each month adds the same four signs: steady growth by the same percentage, drawn as equal steps."
    ]},
    {h:"Rules for log scales", body:[
      {list:[
        "**No zero, no negatives.** Zero would be infinitely far down a log axis, so it can’t be drawn. Microsoft’s help for Excel says a log scale can’t be used for zero or negative values. If your data contain zeros, keep a linear axis, or show the zero values separately and say so.",
        "**Label the real values.** Write 100, 1,000 and 10,000 on the axis, and name the variable (“Members”). Readers shouldn’t have to work anything out.",
        "**Tell readers.** A reader who doesn’t notice the scale can badly misjudge the growth. Put “log scale” in the subtitle and say what one step means (“each gridline is ×2”)."
      ]},
      {key:"Log scales show “how many times bigger?”. Linear scales show “how much more?”. Choose by the question, and always say which you used."}
    ]},
    {h:"Two y axes, two stories", body:[
      "A [[dual-axis|dual-axis chart]] puts two series with different units on one chart: one read from the left axis, one from the right. It looks efficient. But the designer chooses both ranges freely, and by choosing them, any two lines can be made to rise together, cross or drift apart. Readers then see meaning in where the lines cross, and that meaning comes only from the axis settings.",
      {fig:'<svg viewBox="0 0 340 460"><text x="170" y="18" text-anchor="middle">A bakery: loaves sold and website visits</text><text class="s" x="170" y="34" text-anchor="middle">per week (invented)</text><text class="s" x="170" y="60" text-anchor="middle">Two y axes: they seem to grow together</text><path class="d-soft" d="M50,210 L290,210" stroke-width="1"/><text class="s" x="44" y="214" text-anchor="end">395</text><text class="s" x="296" y="214">900</text><path class="d-soft" d="M50,150 L290,150" stroke-width="1"/><text class="s" x="44" y="154" text-anchor="end">420</text><text class="s" x="296" y="154">2,000</text><path class="d-soft" d="M50,90 L290,90" stroke-width="1"/><text class="s" x="44" y="94" text-anchor="end">445</text><text class="s" x="296" y="94">3,100</text><path class="d-rose" d="M50,198 L84.3,186 L118.6,169.2 L152.9,154.8 L187.1,140.4 L221.4,126 L255.7,111.6 L290,102" fill-opacity="0" stroke-width="2.5"/><path class="d-lup" d="M50,204.5 L84.3,190.9 L118.6,177.3 L152.9,160.9 L187.1,144.5 L221.4,128.2 L255.7,111.8 L290,95.5" fill-opacity="0" stroke-width="2.5" stroke-dasharray="7 4"/><path class="d-ink" d="M50,86 L50,210 L290,210 L290,86" fill="none" stroke-width="1.5"/><text class="s" x="50" y="78" text-anchor="middle">loaves</text><text class="s" x="290" y="78" text-anchor="middle">visits</text><text class="s" x="50" y="230" text-anchor="middle">Week 1</text><text class="s" x="290" y="230" text-anchor="middle">Week 8</text><text class="s" x="120" y="108">solid: loaves</text><text class="s" x="120" y="123">dashed: visits</text><text class="s" x="170" y="270" text-anchor="middle">Both indexed to 100 in week 1</text><path class="d-soft" d="M50,399.5 L262,399.5" stroke-width="1"/><text class="s" x="44" y="403.5" text-anchor="end">100</text><path class="d-soft" d="M50,347 L262,347" stroke-width="1"/><text class="s" x="44" y="351" text-anchor="end">200</text><path class="d-soft" d="M50,294.5 L262,294.5" stroke-width="1"/><text class="s" x="44" y="298.5" text-anchor="end">300</text><path class="d-rose" d="M50,399.5 L80.3,398.9 L110.6,397.9 L140.9,397.1 L171.1,396.4 L201.4,395.6 L231.7,394.8 L262,394.2" fill-opacity="0" stroke-width="2.5"/><path class="d-lup" d="M50,399.5 L80.3,386.4 L110.6,373.2 L140.9,357.5 L171.1,341.8 L201.4,326 L231.7,310.2 L262,294.5" fill-opacity="0" stroke-width="2.5" stroke-dasharray="7 4"/><path class="d-ink" d="M50,280 L50,410 L262,410" fill="none" stroke-width="1.5"/><text class="s" x="268" y="298.5">visits 300</text><text class="s" x="268" y="398.2">loaves 110</text><text class="s" x="50" y="426" text-anchor="middle">Week 1</text><text class="s" x="262" y="426" text-anchor="middle">Week 8</text><text class="s" x="170" y="450" text-anchor="middle">Visits tripled (+200%); loaves rose 10%.</text></svg>', alt:"Invented weekly figures for a bakery over 8 weeks: loaves sold rise from 400 to 440, website visits from 1,000 to 3,000. In the top chart, a left axis from 395 to 445 and a right axis from 900 to 3,100 make the two lines look parallel. In the bottom chart both are indexed to 100 in week 1: visits reach 300 and loaves 110.", cap:"The two axes suggest the two grew alike. Indexing shows visits tripled while loaves rose 10%."},
      "The UK Government Analysis Function does not recommend dual-axis charts, because people easily misread them. Better options:",
      {list:[
        "**Index both series to 100** at a shared start (next part). Both then show change compared with the start, on one honest axis.",
        "**Two charts, one above the other**, with the time axes lined up and each y-axis clearly labeled.",
        "**One against the other**: a scatterplot, when the question is how the two quantities relate."
      ]}
    ]},
    {h:"Index to 100", body:[
      "An [[index-number|index]] rescales a series so that its starting value becomes 100. Every later value is divided by the starting value and multiplied by 100:",
      {ex:"index = value ÷ starting value × 100\n\nLoaves sold: week 1 = 400, week 8 = 440\nWeek 8 index: 440 ÷ 400 × 100 = 110\n\n110 means 10% above the start. 100 means no change, and 90 would mean 10% below.", label:"Worked example: indexing to 100", mono:true},
      "Unit 1 of this track used the same idea for price indexes. Two series in different units, such as loaves and website visits, become comparable once both start at 100.",
      {code:['loaves = [400, 405, 412, 418, 424, 430, 436, 440]','for x in loaves:','    print(round(x / loaves[0] * 100))'].join("\n"), lang:"py", label:"index.py", pylab:"pl-hello"},
      {ex:"100\n101\n103\n104\n106\n108\n109\n110", label:"What it prints", mono:true},
      "`loaves[0]` is the first item in the list (Python counts from 0), so every value is divided by week 1. The fourth line shows 104, not 105: 418 ÷ 400 × 100 = 104.5, and Python’s `round()` rounds an exact half to the nearest even number. A spreadsheet’s `ROUND` would give 105, and without rounding a spreadsheet shows 104.5 (as in Your turn 4). Any of these is fine for a chart.",
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "Tap **Try in Python Lab** above `index.py`. Change the first line (it starts `loaves = [`) to the website visits: `loaves = [1000, 1250, 1500, 1800, 2100, 2400, 2700, 3000]`. (The name `loaves` is now wrong, but the program still works. If you like, rename it to `visits` everywhere: there are three `loaves` in the program.) Run it. Expected: **100, 125, 150, 180, 210, 240, 270, 300**.",
      {h:"Your turn 4 · works on a phone · about 12 minutes"},
      "In the Google Sheets or Excel app, type `Week`, `Loaves` and `Visits` in A1:C1. Type weeks 1 to 8 in A2:A9, the loaves in B2:B9 and the visits in C2:C9 (both lists are above). In D1 type `Loaves index` and in D2 type `=B2/B$2*100`. In E1 type `Visits index` and in E2 type `=C2/C$2*100`. Copy D2:E2 down to row 9: select D2:E2 (tap D2, then drag the handle at its corner to E2), copy, then select D3:E9 the same way and paste. On the Practice sheet, tap D2 and tap **Copy down ↓** seven times, then do the same from E2.",
      "Expected: D3 shows **101.25**, D9 shows **110** and E9 shows **300**. `B$2` keeps the row fixed when the formula is copied down, so every row divides by week 1. If every row shows 100, the `$` is missing: the copy in D3 has become `=B3/B3*100`, which divides each week by itself.",
      "Then select D1:E9 and insert a line chart. The app numbers the points 1 to 8, which are the weeks. One axis, two lines, both starting at 100: visits tripled while loaves rose 10%.",
      {lab:"practice", t:"Optional: try the two index formulas on the blank Practice sheet (it can’t draw the chart)"},
      {lab:"fl-abs", t:"Optional: practice the `$` lock in the Formula Lab first, if it is new to you"}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“A log scale exaggerates.”** It answers a different question: ratios instead of differences. Label it and explain it.",
        "**“A log axis can start at zero.”** It can’t show zero or negative values at all.",
        "**“Two y axes let me compare two things fairly.”** Where the lines sit and cross is set by the axis ranges the designer chose.",
        "**“An index of 150 means 150 more.”** It means 50% above the start, whatever the units."
      ]}
    ]}
   ],
   try:[
    {id:"t3u4-l2-x3", after:1, type:"number", q:"On a log axis, the gridlines 10, 100, 1,000 and 10,000 are equally spaced, 2 cm apart. How far above 10 is 10,000?", answer:6, tol:0, unit:"cm", why:"From 10 to 10,000 is 10 × 10 × 10: three steps of ×10. Each step is 2 cm, so 3 × 2 = **6 cm**.", wrongs:[
      {v:3, tol:0, why:"3 is the number of ×10 steps. Multiply by 2 cm per step."},
      {v:4, tol:0, why:"That is two steps (10 to 1,000). 10,000 is one more step up."},
      {v:2, tol:0, why:"2 cm is one step (10 to 100). Count the steps from 10 to 10,000: there are three."}
    ]},
    {id:"t3u4-l2-x7", after:3, type:"mcq", q:"Hana counts complaints per month at her community center: some months have 0. She wants a log scale because a few months had over 200. What should she know first?", options:[
      {t:"Zero can’t be placed on a log scale", ok:true, why:"Those months would disappear or cause an error: zero is infinitely far down a log axis. She could keep a linear axis, or show the zero months separately and say so."},
      {t:"Log scales only work for money", why:"They work for any positive quantity, especially when values range from tiny to huge."},
      {t:"She must start the log axis at zero", why:"A log axis can’t include zero at all; it starts at a positive value such as 1."},
      {t:"Nothing: apps convert zeros automatically", why:"Microsoft’s help says a log scale can’t be used for zero or negative values. Apps may drop such points or warn you."}
    ]},
    {id:"t3u4-l2-x5", after:4, type:"mcq", q:"Dmitri’s chart shows website visits on the left axis and sales in euros on the right. The two lines cross in March, and his slide says “Visits overtook sales in March”. What’s wrong?", options:[
      {t:"The crossing point depends on the axis ranges he chose", ok:true, why:"With other ranges the lines would cross elsewhere or not at all. Visits and euros have different units, so “overtook” has no meaning. Index both to 100 or use two aligned charts."},
      {t:"Nothing, as long as both of the axes start at zero", why:"Even with both axes from zero, the right axis’s maximum is a free choice that moves the line up or down."},
      {t:"He should have used a pie chart", why:"A pie shows parts of a whole, not two series over time."},
      {t:"Lines can only cross like this when a log scale is used", why:"Lines can cross on any scale. The problem is that this crossing comes from the axis settings."}
    ]},
    {id:"t3u4-l2-x4", after:5, type:"number", q:"Website visits went from 1,000 in week 1 to 2,400 in week 6. Indexed to 100 in week 1, what is the week 6 index?", answer:240, tol:0, unit:"", why:"Index = value ÷ starting value × 100 = 2,400 ÷ 1,000 × 100 = **240**, meaning 2.4 times the week 1 level (a 140% rise).", wrongs:[
      {v:140, tol:0, why:"140 is the percentage increase. The index includes the starting 100: 100 + 140 = 240."},
      {v:2.4, tol:0, why:"2.4 is the ratio. Multiply by 100 to put it on the index scale."},
      {v:41.7, tol:0.1, why:"That divides the wrong way round (1,000 ÷ 2,400). Divide the later value by the starting value."}
    ]},
    {id:"t3u4-l2-x6", after:5, type:"match", q:"Match each chart problem with its fix.", pairs:[
      ["Bars of on-time rates between 81% and 93% all look the same","A dot plot with a labeled axis from 80","Dots show position only, so the axis can start near the data."],
      ["Populations from 500 to 9 million squash every small town flat","A log scale, labeled as such","Values that range from tiny to huge suit a log axis."],
      ["Two series in different units on left and right axes","Index both to 100, or use two aligned charts","Removes the arbitrary alignment of two axes."],
      ["Six panels each with their own automatic y-axis","Give all panels the same axis range","Shared axes make panels comparable."],
      ["A share-price line with the area below shaded from 110","Remove the fill, or include zero","Shading claims the area is the value; without a zero baseline it isn’t."]
    ]}
   ],
   apply:{intro:"Switch a real chart to a log scale and index two series. The first task **needs a computer**. **Phone only?** Instead of the first task, use the log version of `linear.py` from Your turn 2. Change the list to numbers that double, or grow by the same percentage, and check that the bars grow by equal steps.", tasks:[
     {t:"Switch a chart to a log scale (needs a computer, about 10 minutes)", app:{
       ms:["Type `Month` and `Members` in A1:B1, then Jan to Jul with 50, 100, 200, 400, 800, 1600, 3200, and insert a line chart.","Right-click the vertical axis, choose **Format Axis**, and check **Logarithmic scale** under **Axis Options**.","The curve becomes a straight line. Add “(log scale)” to the axis title."],
       google:["Type the months and member counts in A1:B8 and insert a **Line chart**.","In the **Chart editor**, open **Customize → Vertical axis** and check **Log scale**.","The curve becomes a straight line. Add “(log scale)” to the axis title under **Chart & axis titles**."],
       libre:["Type the months and member counts in A1:B8 and insert a **Line** chart.","Double-click the chart, right-click the y-axis and choose **Format Axis**.","On the **Scale** tab, check **Logarithmic scale** and click **OK**. Add “(log scale)” to the axis title."],
       apple:["Type the months and member counts and add a **2D** line chart.","Open the **Format** sidebar, click **Axis**, then **Value**.","In **Axis Scale**, choose **Logarithmic** from the scale menu (it shows **Linear** by default). Add “(log scale)” to the axis name."]
     }, appNote:"Phone only? Use the log version of `linear.py` from Your turn 2. Change the list to numbers that double, or grow by the same percentage, and check that the bars grow by equal steps."},
     {t:"Index two series of your own (works on a phone, about 15 minutes)", how:["Pick two things measured over the same six to eight periods, in different units: your weekly steps and your weekly hours of sleep, or a club’s members and its donations.","Index both to 100 at the first period, in Python (`index.py`) or with `=B2/B$2*100` in a spreadsheet.","Chart the two indexes as one line chart on one axis.","Write one sentence comparing their growth, such as “Donations rose 50% while members rose 20%”."], write:"Your two series, their last index values, and your sentence."}
   ], proof:"A log-scale chart with its scale labeled (or the Python version), and two series of your own indexed to 100 on one axis."},
   read:[
     {book:"wilke", where:"Chapter 3, “Coordinate systems and axes”, Section 3.2 “Nonlinear axes”"},
     {book:"wilke", where:"Chapter 17, “The principle of proportional ink”, Section 17.2 “Visualizations along logarithmic axes”", note:"Why bars on a log axis show ratios, not amounts."}
   ]
  },
  /* ===================== LESSON 7 · Color with a job ===================== */
  {id:"t3u4-l3", title:"Color with a job", minutes:80,
   hook:{q:"A guess before you start. A map shows average rent in each district, from low to high. Which colors show “low to high” most clearly?", options:["A rainbow: blue, green, yellow, orange, red","One color going from light to dark","Red for the cheapest half, green for the rest","A different bright color for every district"], answer:1, reveal:"**One color going from light to dark.** Our eyes read lightness as “less to more”. A rainbow changes its lightness up and down along the way, so it creates sharp edges that aren’t in the data. This lesson matches the colors to the job they do: telling groups apart, showing values, or pointing at one thing."},
   goals:[
     "Match a palette (qualitative, sequential, diverging, highlight) to the job the color does",
     "Describe a color by its hue, saturation and lightness, and write it as `hsl()` in the Web Lab",
     "Explain why rainbow scales and too many colors mislead",
     "Use gray plus one accent color to highlight what matters"
   ],
   learn:[
    {h:"Color has a job", body:[
      {lead:"Before you pick colors, decide what the color is for. Wilke names three jobs, and each needs a different kind of [[colour-palette|palette]], the set of colors a chart uses."},
      "**Time for this lesson:** about 15 minutes of reading and about 65 minutes of practice. The practice is three Your turn tasks in the Web Lab, the Try questions, the check questions and an Apply task. Everything **works on a phone**.",
      {list:[
        "**To tell groups apart** when they have no order (countries, species, teams): use a [[qualitative-palette|qualitative palette]] of clearly different colors. None of them should stand out or suggest an order.",
        "**To show values** (income, temperature, rent): use a [[sequential-palette|sequential palette]] that runs from light to dark. Or use a [[diverging-palette|diverging palette]] when values run in two directions from a meaningful middle.",
        "**To highlight**: one strong color for what matters, against muted grays."
      ]},
      {fig:'<svg viewBox="0 0 340 348"><text x="10" y="22">Qualitative: groups with no order</text><path class="d-rose" d="M40,48 h54" stroke-width="22"/><path class="d-lup" d="M106,48 h54" stroke-width="22"/><path class="d-gold" d="M172,48 h54" stroke-width="22"/><path class="d-sage" d="M238,48 h54" stroke-width="22"/><text class="s" x="67" y="78" text-anchor="middle">North</text><text class="s" x="133" y="78" text-anchor="middle">South</text><text class="s" x="199" y="78" text-anchor="middle">East</text><text class="s" x="265" y="78" text-anchor="middle">West</text><text x="10" y="108">Sequential: low to high, faint to strong</text><path class="d-lup" d="M40,134 h40" stroke-width="22" stroke-opacity="0.15"/><path class="d-lup" d="M85,134 h40" stroke-width="22" stroke-opacity="0.32"/><path class="d-lup" d="M130,134 h40" stroke-width="22" stroke-opacity="0.5"/><path class="d-lup" d="M175,134 h40" stroke-width="22" stroke-opacity="0.7"/><path class="d-lup" d="M220,134 h40" stroke-width="22" stroke-opacity="0.88"/><path class="d-lup" d="M265,134 h40" stroke-width="22" stroke-opacity="1.0"/><text class="s" x="40" y="164">fewest</text><text class="s" x="310" y="164" text-anchor="end">most</text><text x="10" y="194">Diverging: two directions from a midpoint</text><path class="d-rose" d="M30,220 h37" stroke-width="22" stroke-opacity="1.0"/><path class="d-rose" d="M71,220 h37" stroke-width="22" stroke-opacity="0.6"/><path class="d-rose" d="M112,220 h37" stroke-width="22" stroke-opacity="0.25"/><path class="d-soft" d="M153,220 h37" stroke-width="22" stroke-opacity="0.25"/><path class="d-lup" d="M194,220 h37" stroke-width="22" stroke-opacity="0.25"/><path class="d-lup" d="M235,220 h37" stroke-width="22" stroke-opacity="0.6"/><path class="d-lup" d="M276,220 h37" stroke-width="22" stroke-opacity="1.0"/><text class="s" x="30" y="250">well below</text><text class="s" x="170" y="250" text-anchor="middle">midpoint</text><text class="s" x="318" y="250" text-anchor="end">well above</text><text x="10" y="280">Highlight: gray for context, one accent</text><path class="d-soft" d="M40,306 h40" stroke-width="22" stroke-opacity="0.35"/><path class="d-soft" d="M85,306 h40" stroke-width="22" stroke-opacity="0.35"/><path class="d-soft" d="M130,306 h40" stroke-width="22" stroke-opacity="0.35"/><path class="d-rose" d="M175,306 h40" stroke-width="22"/><path class="d-soft" d="M220,306 h40" stroke-width="22" stroke-opacity="0.35"/><path class="d-soft" d="M265,306 h40" stroke-width="22" stroke-opacity="0.35"/><text class="s" x="197" y="336" text-anchor="middle">the one that matters</text></svg>', alt:"Four rows of color swatches. Qualitative: four different hues labeled North, South, East and West. Sequential: six steps of one purple from faint to strong, labeled fewest to most. Diverging: strong rose fading to a faint neutral midpoint, then faint to strong purple, labeled well below, midpoint, well above. Highlight: five gray swatches and one rose one, labeled the one that matters.", cap:"Four palette types for four jobs."},
      "Highlighting is the job people forget most. If your story is about one line among twenty, color that line and make the rest gray. Wilke’s tip: the other colors must be dull, or they compete with the accent."
    ]},
    {h:"Colors as numbers: hue, saturation and lightness", body:[
      "To choose colors on purpose, it helps to describe them with three numbers:",
      {table:[
        ["Part","What it is","Range"],
        ["**Hue**","Which color: red, orange, green, blue…","0 to 360, around a color wheel: 0 red, 120 green, 240 blue"],
        ["**Saturation**","How strong the color is","0% (gray) to 100% (full color)"],
        ["**Lightness**","How light or dark","0% (black) to 100% (white)"]
      ]},
      "Web pages can write a color this way. In CSS, the language that styles web pages, `hsl(210, 60%, 85%)` means hue 210 (a blue), saturation 60% and lightness 85% (quite light). The **Web Lab** in this app shows web pages live, even on a phone, so you can see palettes as you type them.",
      "Each Your turn below uses one line of HTML per bar:",
      {code:'<p style="background:hsl(210,60%,85%)">10</p>', lang:"html", label:"One colored bar"},
      {list:[
        "`<p>` … `</p>` makes a paragraph: here, one bar with the text 10 in it.",
        "`style=\"…\"` gives that one paragraph a style. `background:` sets the color behind its text."
      ]},
      {h:"Your turn 1 · works on a phone · about 10 minutes"},
      "Your scratch page is the Web Lab challenge **Your first page** (the link below). Ignore its task and its **Check** button. Under the first line, type these three lines. Use the Lab’s own `\"` key: curly quotes (“ ”) from a phone keyboard don’t work in code.",
      {lab:"wl-first-page", t:"Your scratch page for this lesson: ignore the task and Check"},
      {code:['<p style="background:hsl(210,60%,85%)">10</p>','<p style="background:hsl(210,60%,65%)">20</p>','<p style="background:hsl(210,60%,45%)">30</p>'].join("\n"), lang:"html", label:"Type this: a sequential palette"},
      "Expected: the **Preview** updates as you type and shows three blue bars, from pale to strong. Only the lightness changes, so the eye reads them as low, middle and high. That is a sequential palette.",
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "Now make the three bars three unordered groups. Change the hues to `30`, `120` and `270`, and give all three the same lightness, `65%`. Expected: an orange, a green and a purple bar of similar strength. None looks like “more” than the others. That is a qualitative palette."
    ]},
    {h:"Sequential and diverging scales", body:[
      "A sequential scale must show two things: which values are bigger, and roughly how far apart they are. So its lightness should change in steady steps from one end to the other. On a white page, low values are usually light and high values dark.",
      "A scale can use one hue, as in Your turn 1, or move through several hues as long as the lightness still changes steadily. A well-known example is **viridis**, which runs from dark purple through blue and green to light yellow. It was designed so that equal steps look equal. It stays in order when printed in gray and is readable for most people with color-vision deficiency (Lesson 8).",
      "A diverging scale is two sequential scales joined at a light middle. Use one only when the middle means something: zero change, 50% (a majority), a target or a national average. Both sides should darken at the same rate, or one direction will look more extreme than the other.",
      {ex:"Fatima maps the change in bus passengers since last year, by district: from −12% to +18%.\n\nDiverging scale, centered on 0%, darkening equally each way, so that −12% and +12% look equally strong.\n\nIf she mapped passengers per 1,000 residents instead, a sequential scale fits: there is no meaningful middle, just fewer to more.", label:"Worked example: sequential or diverging?"},
      "A map that colors each region by a value is called a **choropleth map**. Fatima’s maps are choropleth maps. Lesson 9 shows a common trap with them."
    ]},
    {h:"Three color pitfalls", body:[
      {list:[
        "**Too many colors.** Wilke’s rule of thumb: qualitative colors work best for about three to five groups. With eight or more, matching colors to a legend becomes a chore. Label the data directly instead. The UK Government Analysis Function goes further and recommends at most four groups in a basic chart.",
        "**Rainbow scales.** A rainbow runs through every hue, so its lightness goes up and down: medium blue, light green, bright yellow, darker red. Readers see sharp edges where the data change smoothly, and miss real changes elsewhere. Use a scale whose lightness changes steadily.",
        "**Loud, saturated fills.** Large areas of strong color are tiring to look at and pull the eye away from the data. Save strong colors for small marks and highlights."
      ]},
      {tip:"A quick test for any sequential scale: look at it in grayscale (Lesson 8 shows how on a phone). If the grays don’t run steadily from light to dark, the scale will mislead."},
      {h:"Your turn 3 · works on a phone · about 8 minutes"},
      "Make a highlight palette. Change the first two bars to gray with `hsl(0,0%,80%)`: saturation 0% means no color at all. Make the third bar strong with `hsl(20,80%,50%)`. Then add a fourth gray bar with the text `40`. Expected: three pale gray bars and one strong orange bar. Your eye goes straight to the orange one, even though it isn’t the biggest number.",
      "That last point matters: a highlight tells readers where to look. Use it for the thing your title talks about, and nothing else."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“More colors show more information.”** Past about five groups, colors slow readers down. Label directly, or highlight a few and gray the rest.",
        "**“Rainbow scales show more detail.”** They show false detail: jumps in lightness that aren’t in the data.",
        "**“Any two colors make a diverging scale.”** Only when the middle means something, and both sides darken at the same rate.",
        "**“Bright colors make a chart clearer.”** Large bright areas tire the eye. Keep strong colors for small marks and highlights."
      ]}
    ]}
   ],
   try:[
    {id:"t3u4-l3-x9", after:1, type:"match", q:"Match each `hsl()` color with its description.", pairs:[
      ["`hsl(0,0%,50%)`","A middle gray","Saturation 0% means no color, and lightness 50% is halfway between black and white."],
      ["`hsl(240,80%,30%)`","A strong, dark blue","Hue 240 is blue, 80% is strong, and lightness 30% is dark."],
      ["`hsl(120,60%,85%)`","A pale green","Hue 120 is green, and lightness 85% is close to white."],
      ["`hsl(0,90%,50%)`","A strong red","Hue 0 is red, and 90% saturation is close to full color."]
    ]},
    {id:"t3u4-l3-x1", after:2, type:"sort", q:"Which kind of palette fits each dataset?", buckets:["Qualitative","Sequential","Diverging"], items:[
      {t:"Six bus companies’ punctuality on one chart", b:0, why:"Companies are unordered groups: distinct hues, none standing out."},
      {t:"Average rent per square meter in each district", b:1, why:"One quantity from low to high, with no meaningful middle: light to dark."},
      {t:"Change in rent since last year, from −8% to +15%", b:2, why:"Values run in two directions from a meaningful middle, 0%."},
      {t:"Percentage voting yes in each area, where 50% decides the result", b:2, why:"50% is a meaningful middle (majority yes or no), so a diverging scale centered on 50% fits."},
      {t:"Number of street trees per kilometer of road", b:1, why:"Fewer to more, no middle: sequential."},
      {t:"Three bird species in a scatterplot", b:0, why:"Species are unordered categories."}
    ]},
    {id:"t3u4-l3-x10", after:3, type:"mcq", q:"Kenji’s line chart has 20 regions, each in its own color. His report is about two of them. What is the best fix?", options:[
      {t:"Color the two regions he discusses, make the other 18 gray, and label the two lines directly", ok:true, why:"A highlight palette sends the eye to the story. Twenty colors are far beyond the three to five that color handles well."},
      {t:"Use a rainbow scale so every region gets its own color", why:"A rainbow still asks readers to match 20 colors, and suggests an order that regions don’t have."},
      {t:"Make all 20 colors brighter", why:"Brighter colors don’t make 20 groups easier to tell apart, and large bright areas tire the eye."},
      {t:"Remove the legend", why:"Without colors that mean something, or labels, readers couldn’t tell any line apart."}
    ]},
    {id:"t3u4-l3-x11", after:3, type:"number", q:"A sequential scale has five steps with lightness 90%, 75%, 60%, ?, 30%. For steady steps, what should the fourth lightness be?", answer:45, tol:0, unit:"%", why:"Each step goes down by 15 points: 90, 75, 60, **45**, 30. Steady steps in lightness make equal differences in value look equal.", wrongs:[
      {v:40, tol:0, why:"That makes the last two steps 20 and 10 points. The steps should all be 15."},
      {v:50, tol:0, why:"That makes the steps 10 and 20 points. Each step should be 15."},
      {v:15, tol:0, why:"15 is the size of each step. The fourth lightness is 60 − 15 = 45."}
    ]}
   ],
   apply:{intro:"Look at the colors in real charts. The task **works on a phone**.", tasks:[
     {t:"What job does each color do? (works on a phone, about 15 minutes)", how:["Find three charts or maps that use color: a weather map, a news chart, an app’s report.","For each, say the job of the color: telling groups apart, showing values (sequential or diverging), or highlighting.","Check each against the pitfalls: too many colors, a rainbow scale, loud fills.","For one chart, write the palette you would use instead, as `hsl()` values, and try it in the Web Lab."], write:"Three charts, the job of their colors, and your better palette for one of them."}
   ], proof:"Three real charts with the job of their colors named, and one palette of your own tried in the Web Lab."},
   read:[
     {book:"wilke", where:"Chapter 4, “Color scales” (Sections 4.1 “Color as a tool to distinguish”, 4.2 “Color to represent data values” and 4.3 “Color as a tool to highlight”)"},
     {book:"wilke", where:"Chapter 19, “Common pitfalls of color use” (Sections 19.1 “Encoding too much or irrelevant information” and 19.2 “Using nonmonotonic color scales to encode data values”)"}
   ]
  },
  /* ===================== LESSON 8 · Color everyone can see ===================== */
  {id:"t3u4-l10", title:"Color everyone can see", minutes:85,
   hook:{q:"A guess before you start. Roughly how common is color-vision deficiency (often called color blindness)?", options:["About 1 person in 10,000","About 8% of men and 0.5% of women","Almost unknown outside a few families","About half of all adults"], answer:1, reveal:"**About 8% of men and 0.5% of women**, the figures that both Wilke’s textbook and the UK Government Analysis Function give. They come mainly from studies of people with Northern European ancestry; most other populations studied have lower rates. Most people with color-vision deficiency see colors but confuse certain pairs, often red and green. This lesson shows how to make charts that work for them, and for everyone reading in gray or on a dim phone screen."},
   goals:[
     "Explain color-vision deficiency and avoid color pairs that many readers confuse",
     "Tell color-blind safety and contrast apart, and check contrast against the 3:1 and 4.5:1 rules",
     "Calculate contrast ratios with a Python function",
     "Make color a bonus, not a requirement: shapes, line styles, direct labels and the grayscale test"
   ],
   learn:[
    {h:"Color-vision deficiency", body:[
      {lead:"People with color-vision deficiency still see colors. They confuse particular pairs."},
      "**Time for this lesson:** about 15 minutes of reading and about 70 minutes of practice. The practice is three Your turn tasks (one on your phone’s settings, two in the Python Lab), the Try questions, the check questions and an Apply task. Everything **works on a phone**.",
      "The most common types make reds and greens hard to tell apart. A rarer type affects blues, so some blue and green pairs can look alike. Seeing no color at all is very rare. (The Codex entry {{colour-in-charts}} gives the medical names.)",
      "Wilke’s advice by palette type, from Lesson 7:",
      {list:[
        "**Sequential** scales that run from dark to light usually stay readable, because lightness still shows the order.",
        "**Diverging** red–green scales fail for the most common types. Use pairs such as blue and orange, or pink and green.",
        "**Qualitative** palettes are the hardest. Wilke uses the Okabe–Ito palette, eight colors chosen to stay [[colourblind-safe|color-blind safe]]: orange, sky blue, bluish green, yellow, blue, vermilion (an orange-red), reddish purple and black. Their hex codes are in the Codex entry."
      ]},
      "A **hex code** writes a color as six characters, such as `0072B2`: two for red, two for green, two for blue. Each pair runs from `00` (none) to `FF` (full). `FFFFFF` is white and `000000` is black.",
      {warn:"A safe palette isn’t a guarantee. Wilke stresses that small dots and thin lines are much harder to tell apart than big areas. Test every chart."}
    ]},
    {h:"The grayscale test", body:[
      "One test works everywhere: look at the chart in gray. If it still works, color isn’t carrying the meaning alone. Computers can also simulate color-vision deficiency: Chrome’s developer tools have a setting called **Emulate vision deficiencies** (the Apply task shows how).",
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "Turn on grayscale for your whole phone, look at the figures in this lesson and in Lesson 7, then turn it off again.",
      {list:[
        "**iPhone:** **Settings → Accessibility → Display & Text Size → Color Filters**. Turn on **Color Filters** and choose **Grayscale**.",
        "**Android:** on many phones, **Settings → Accessibility → Color and motion → Color correction**, then **Grayscale**. On Samsung phones, look under **Accessibility → Vision enhancements** (on some versions **Visibility enhancements**) for **Color correction** (called **Color adjustment** on older versions), then **Grayscale**. Names and places vary by maker and version; searching the Settings app for “grayscale” usually finds it."
      ]},
      "Look at the palette figure in Lesson 7. Expected: the sequential row still runs from light to dark, but the four qualitative colors look like similar grays. That is why color should never be the only clue."
    ]},
    {h:"Contrast: can the marks be seen at all?", body:[
      "Color-blind safety is about telling colors apart from **each other**. [[contrast|Contrast]] is about telling marks apart from the **background**. A chart needs both.",
      "Contrast is measured as a ratio, from 1:1 (no difference, such as white on white) to 21:1 (black on white). WCAG, the web’s accessibility standard, sets two minimums that apply to charts:",
      {list:[
        "**Text**, including axis labels and notes: at least **4.5:1**, or 3:1 for large text.",
        "**Lines, bars and slices** that readers need to understand the chart: at least **3:1** against the colors next to them."
      ]},
      "The standard also says color must not be the only way information is shown. Lesson 7’s highlight palette passes that test if the highlighted bar is also named in the title or a label.",
      {h:"Calculating contrast in Python"},
      "The standard gives a formula for contrast. You don’t need to learn it: this program turns it into a function, `contrast()`, that you can use like a calculator. The `light()` function works out how light a hex color looks; `contrast()` compares two of them.",
      {code:['def light(code):','    total = 0','    for i, weight in [(0, 0.2126), (2, 0.7152), (4, 0.0722)]:','        c = int(code[i:i + 2], 16) / 255','        if c <= 0.04045:','            c = c / 12.92','        else:','            c = ((c + 0.055) / 1.055) ** 2.4','        total += weight * c','    return total','','def contrast(a, b):','    la = light(a)','    lb = light(b)','    return round((max(la, lb) + 0.05) / (min(la, lb) + 0.05), 2)','','print(contrast("F0E442", "FFFFFF"))'].join("\n"), lang:"py", label:"contrast.py", pylab:"pl-hello"},
      {ex:"1.32", label:"What it prints", mono:true},
      "The last line compares Okabe–Ito yellow (`F0E442`) with white (`FFFFFF`). The answer, 1.32:1, is far below 3:1. Yellow is color-blind safe, but a thin yellow line on white is almost invisible.",
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "Tap **Try in Python Lab** above `contrast.py`. Add two lines at the end, at the left edge, and run it:",
      {code:['print(contrast("0072B2", "FFFFFF"))','print(contrast("595959", "FFFFFF"))'].join("\n"), lang:"py", label:"Type this at the end"},
      "Expected: **5.19** for Okabe–Ito blue on white (passes 3:1 and 4.5:1) and **7.0** for dark gray `595959` on white, a safe color for text.",
      {h:"Your turn 3 · works on a phone · about 8 minutes"},
      "Check five Okabe–Ito colors in one go. Add a loop at the end. Press [[kbd:Enter]] after the colon, and the Lab indents the second line for you:",
      {code:['for color in ["E69F00", "56B4E9", "009E73", "0072B2", "D55E00"]:','    print(color, contrast(color, "FFFFFF"))'].join("\n"), lang:"py", label:"Type this at the end"},
      "Run it. Which colors fail the 3:1 rule for lines on white? The answer is on the next card."
    ]},
    {h:"Fixes for low contrast", body:[
      {h:"Answer to Your turn 3"},
      {ex:"E69F00 2.25\n56B4E9 2.31\n009E73 3.42\n0072B2 5.19\nD55E00 3.87", label:"Expected output", mono:true},
      "Orange (2.25) and sky blue (2.31) fail 3:1 on white. Bluish green, blue and vermilion pass. On a near-black background, the picture flips: yellow reaches about 14:1, but blue drops to about 3.6:1. Try `contrast(\"0072B2\", \"121212\")` to see it.",
      "W3C, the group that writes the standard, explains practical fixes for charts:",
      {list:[
        "Lines in a line chart need 3:1 against the background, but not against each other.",
        "Neighboring pie slices need 3:1 against each other, or a contrasting border, or visible labels and values that carry the same information.",
        "Thin lines look fainter than their color suggests, so avoid very thin ones."
      ]},
      {tip:"Wilke’s trick: use two shades of each color, a light one for filled areas and a darker one for lines, outlines and text."}
    ]},
    {h:"Redundant coding and direct labels", body:[
      "The surest fix is to stop color carrying the meaning alone. Wilke calls this **redundant coding**: showing the same information in two ways.",
      {fig:'<svg viewBox="0 0 340 310"><text x="170" y="18" text-anchor="middle">Weekend visitors (thousands, invented)</text><path class="d-soft" d="M40,230 L250,230" stroke-width="1"/><text class="s" x="34" y="234" text-anchor="end">0</text><path class="d-soft" d="M40,182.5 L250,182.5" stroke-width="1"/><text class="s" x="34" y="186.5" text-anchor="end">2</text><path class="d-soft" d="M40,135 L250,135" stroke-width="1"/><text class="s" x="34" y="139" text-anchor="end">4</text><path class="d-soft" d="M40,87.5 L250,87.5" stroke-width="1"/><text class="s" x="34" y="91.5" text-anchor="end">6</text><path class="d-soft" d="M40,40 L250,40" stroke-width="1"/><text class="s" x="34" y="44" text-anchor="end">8</text><path class="d-rose" d="M40,106.5 L82,97 L124,85.1 L166,68.5 L208,54.2 L250,42.4" fill-opacity="0" stroke-width="2.5"/><circle class="d-rose" cx="40" cy="106.5" r="5" stroke-width="2"/><circle class="d-rose" cx="82" cy="97" r="5" stroke-width="2"/><circle class="d-rose" cx="124" cy="85.1" r="5" stroke-width="2"/><circle class="d-rose" cx="166" cy="68.5" r="5" stroke-width="2"/><circle class="d-rose" cx="208" cy="54.2" r="5" stroke-width="2"/><circle class="d-rose" cx="250" cy="42.4" r="5" stroke-width="2"/><text x="260" y="46.4">Riverside</text><path class="d-lup" d="M40,132.6 L82,127.9 L124,130.2 L166,120.8 L208,116 L250,108.9" fill-opacity="0" stroke-width="2.5" stroke-dasharray="7 4"/><rect class="d-lup" x="35.5" y="128.1" width="9" height="9" stroke-width="2"/><rect class="d-lup" x="77.5" y="123.4" width="9" height="9" stroke-width="2"/><rect class="d-lup" x="119.5" y="125.8" width="9" height="9" stroke-width="2"/><rect class="d-lup" x="161.5" y="116.3" width="9" height="9" stroke-width="2"/><rect class="d-lup" x="203.5" y="111.5" width="9" height="9" stroke-width="2"/><rect class="d-lup" x="245.5" y="104.4" width="9" height="9" stroke-width="2"/><text x="260" y="112.9">Hilltop</text><path class="d-gold" d="M40,158.8 L82,163.5 L124,161.1 L166,168.2 L208,173 L250,177.8" fill-opacity="0" stroke-width="2.5" stroke-dasharray="2 4"/><path class="d-gold" d="M40,152.8 L45.5,162.8 L34.5,162.8 Z" stroke-width="2"/><path class="d-gold" d="M82,157.5 L87.5,167.5 L76.5,167.5 Z" stroke-width="2"/><path class="d-gold" d="M124,155.1 L129.5,165.1 L118.5,165.1 Z" stroke-width="2"/><path class="d-gold" d="M166,162.2 L171.5,172.2 L160.5,172.2 Z" stroke-width="2"/><path class="d-gold" d="M208,167 L213.5,177 L202.5,177 Z" stroke-width="2"/><path class="d-gold" d="M250,171.8 L255.5,181.8 L244.5,181.8 Z" stroke-width="2"/><text x="260" y="181.8">Old Mill</text><path class="d-ink" d="M40,36 L40,230 L250,230" fill="none" stroke-width="1.5"/><text class="s" x="40" y="246" text-anchor="middle">Mar</text><text class="s" x="82" y="246" text-anchor="middle">Apr</text><text class="s" x="124" y="246" text-anchor="middle">May</text><text class="s" x="166" y="246" text-anchor="middle">Jun</text><text class="s" x="208" y="246" text-anchor="middle">Jul</text><text class="s" x="250" y="246" text-anchor="middle">Aug</text><text class="s" x="170" y="270" text-anchor="middle">Names sit at the line ends, and each line</text><text class="s" x="170" y="285" text-anchor="middle">has its own marker and dash pattern, so</text><text class="s" x="170" y="300" text-anchor="middle">nobody needs to match colors to a legend.</text></svg>', alt:"Line chart of invented weekend visitors, in thousands, at three parks from March to August. Riverside rises from 5.2 to 7.9, Hilltop from 4.1 to 5.1, and Old Mill falls from 3.0 to 2.2. Each line has its own marker shape (circle, square, triangle) and dash style, and its name is written at its right-hand end instead of in a legend.", cap:"Readable in color, in grayscale and for color-blind readers."},
      {list:[
        "**Shapes and line styles**: circles, squares and triangles for points; solid, dashed and dotted lines. Use dashes sparingly, because they add visual noise.",
        "**[[direct-label|Direct labels]]**: names at the ends of lines and values on bars, so nobody has to match colors to a legend. Wilke: whenever possible, design figures that don’t need a legend.",
        "**Legend order that matches the data.** If the lines run top to bottom as Riverside, Hilltop, Old Mill, list them in that order. Software usually sorts legends alphabetically."
      ]},
      "Color meanings vary by culture and context, too. Red often signals danger or loss, but on mainland China’s stock markets, red marks prices going up. Say what each color means in a label or legend.",
      {key:"Design so the chart works in grayscale. Then color is a bonus, not a requirement."}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“A color-blind-safe palette makes my chart accessible.”** It passes one test. You still need enough contrast, labels and a text description (Lesson 12).",
        "**“Red against green is the clearest contrast.”** For people with the most common color-vision deficiencies, it’s one of the hardest pairs.",
        "**“Color-blind people see in black and white.”** Most see colors but confuse some pairs.",
        "**“Thin lines need less contrast.”** They need more: thin lines look fainter than their color."
      ]}
    ]}
   ],
   try:[
    {id:"t3u4-l3-x3", after:0, type:"number", q:"Use the figures of about 8% of men and 0.5% of women. Roughly how many people in a group of 1,000 men and 1,000 women would have some color-vision deficiency?", answer:85, tol:1, unit:"people", why:"Men: 8% of 1,000 = 80. Women: 0.5% of 1,000 = 5. Total **85** people, about 4% of the 2,000.", wrongs:[
      {v:80, tol:0, why:"That’s only the men. Add 0.5% of the 1,000 women: 5 more."},
      {v:170, tol:1, why:"That applies 8.5% to all 2,000 people. The two percentages apply to different groups of 1,000."},
      {v:160, tol:0, why:"That applies the men’s 8% to everyone. Women’s rate is much lower, 0.5%."}
    ]},
    {id:"t3u4-l3-x4", after:0, type:"mcq", q:"Tomás’s map of change in library visits uses red for falls, green for rises and white for no change. What’s the best improvement?", options:[
      {t:"Use a color-blind-friendly diverging pair, such as orange to blue", ok:true, why:"Red and green are hard to tell apart for the most common color-vision deficiencies. Keep the light middle at 0% and test the map. A safer pair with balanced darkening keeps the diverging meaning."},
      {t:"Use a rainbow scale so that every value gets its own distinct color", why:"Rainbow scales have uneven lightness and no clear middle, and they still contain red and green."},
      {t:"Make the reds and greens brighter", why:"Brightness doesn’t solve red–green confusion; the hues still look alike to many readers."},
      {t:"Switch to a sequential scale from light to dark green", why:"That loses the two directions. Falls and rises would look like low and high on one scale."}
    ]},
    {id:"t3u4-l3-x2", after:3, type:"mcq", q:"Amara uses the Okabe–Ito palette for a line chart on a white background. One series is drawn as a thin yellow `#F0E442` line. A colleague says it’s hard to see. Why, if the palette is color-blind safe?", options:[
      {t:"Telling colors apart is a different test from contrast", ok:true, why:"Two separate tests: the yellow’s contrast with white is only about 1.3:1, far below the 3:1 that WCAG asks for graphics. Use a darker color for thin lines on white, or thicken the line and add a darker outline or a direct label."},
      {t:"The Okabe–Ito palette isn’t really color-blind safe after all", why:"It was designed for exactly that and stays distinguishable for the common types. The problem is contrast with the background."},
      {t:"Yellow lines are banned by WCAG", why:"No color is banned. WCAG sets contrast ratios, and this yellow on white doesn’t meet 3:1."},
      {t:"Thin lines always pass contrast checks", why:"The opposite: thin lines look fainter than their color suggests, so they need more contrast, not less."}
    ]},
    {id:"t3u4-l3-x5", after:4, type:"spot", q:"Ana’s chart plan for a report. Tap each color choice that will cause problems.", ask:"will cause problems", parts:[
      "Line chart of ", {t:"12 regions, each in its own color, with a legend", flag:true, why:"Far beyond the 3 to 5 groups color handles well. Highlight the regions that matter, gray the rest, and label directly."},
      "; ", {t:"the legend in alphabetical order", flag:true, why:"Match the legend to the order of the lines, or better, label the lines directly."},
      ". Bar chart of rainfall: ", {t:"every region in light gray except the two discussed", flag:false, why:"Good: a highlight palette that focuses attention."},
      ". Map of average temperature: ", {t:"a rainbow scale", flag:true, why:"Uneven lightness creates false boundaries. Use a sequential scale whose lightness changes steadily, such as viridis."},
      ". Notes: ", {t:"pale yellow text on white", flag:true, why:"Text needs at least 4.5:1 contrast; pale yellow on white is far below."},
      "; ", {t:"dark gray text, `#595959` on white (7:1)", flag:false, why:"Well above the 4.5:1 text minimum."},
      "."
    ]},
    {id:"t3u4-l3-x6", after:5, type:"match", q:"Match each color problem with the best fix.", pairs:[
      ["Readers keep looking back and forth between lines and legend","Label each line at its end","Direct labels remove the matching task."],
      ["The chart is unreadable when printed in black and white","Add marker shapes or line styles","Redundant coding carries the meaning without color."],
      ["Light orange bars barely show on white","Use a darker shade of orange","Bars need 3:1 against the background; a darker shade provides it."],
      ["Two neighboring pie slices look alike","Add contrasting borders and label each slice","W3C’s suggested fixes for neighboring slices: borders, or labels and values."],
      ["A map of change since last year uses one color from light to dark","Use a diverging scale centered on 0%","Changes run in two directions from a meaningful middle."]
    ]},
    {id:"t3u4-l3-x7", after:5, type:"mcq", q:"Priya’s bar chart of 20 towns colors each bar by which of five regions it’s in. When she simulates the most common red–green deficiency, two of the five region colors look the same. What should she do?", options:[
      {t:"Change one of the two colors (an Okabe–Ito pair often works), label the regions directly, and check again", ok:true, why:"Fix the clash and add a second clue, so the chart works even if a color pair is confused."},
      {t:"Ignore it: this deficiency is too rare to matter", why:"Red–green types are the most common color-vision deficiencies, affecting several percent of readers."},
      {t:"Make all 20 bars the same color", why:"That removes the clash but also removes the regions, which are what the colors were there to show."},
      {t:"Add a note asking color-blind readers to use a simulator", why:"The designer should fix the chart; readers shouldn’t need special tools."}
    ]},
    {id:"t3u4-l3-x8", after:5, type:"explain", q:"A line chart uses a red line and a green line for two regions, with a legend in the corner. Explain why it may fail some readers, and how you would fix it.", model:"The most common color-vision deficiencies make reds and greens hard to tell apart, so some readers can’t match each line to the legend. Color is also the only clue, and accessibility guidance says it mustn’t be. I’d label each line directly at its end. I’d add a second clue, such as different marker shapes or line styles. I’d switch to a color-blind-safe pair such as blue and orange, with enough contrast against the background. Then I’d check the chart in grayscale.", points:["Says red and green are hard to tell apart for the most common color-vision deficiencies", "Says color shouldn’t be the only way information is shown", "Suggests direct labels or redundant coding (shapes, line styles)", "Suggests a safer palette and testing in grayscale or a simulator"]}
   ],
   apply:{intro:"Test a real chart for color-vision deficiency, grayscale and contrast. Use any chart from earlier lessons, or the three-park data: Riverside 5.2, 5.6, 6.1, 6.8, 7.4, 7.9; Hilltop 4.1, 4.3, 4.2, 4.6, 4.8, 5.1; Old Mill 3.0, 2.8, 2.9, 2.6, 2.4, 2.2 (March to August).", tasks:[
     {t:"Check the contrast of your chart colors (works on a phone, about 15 minutes)", how:["Find the hex codes of your chart’s colors. In a spreadsheet’s color menu, choose the custom color option to see them. Or use the Okabe–Ito codes from the Codex entry {{colour-in-charts}}.","Check each color against your background with `contrast.py`, or with a free contrast checker such as [WebAIM’s Contrast Checker](https://webaim.org/resources/contrastchecker/), which works in a phone browser.","Lines and bars need at least 3:1; text at least 4.5:1. Note which colors fail.","For each failing color, choose a darker shade, check again, and change it in your chart."], write:"Your colors, their contrast ratios, and what you changed."},
     {t:"Simulate color-vision deficiency (needs a computer, about 10 minutes)", how:{
       win:["These steps are for Chrome on Windows 10 or 11. Open the chart in Chrome: drag the image file into a Chrome tab, or open the online sheet.","Press [[kbd:F12]] to open developer tools, then [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:P]], type `rendering` and choose **Show Rendering**.","In **Emulate vision deficiencies**, try each option, including the red–green ones (protanopia, deuteranopia).","Note which series became hard to tell apart."],
       mac:["Open the chart image in Chrome (drag it into a tab).","Press [[kbd:Cmd]] + [[kbd:Option]] + [[kbd:I]] to open developer tools, then [[kbd:Cmd]] + [[kbd:Shift]] + [[kbd:P]], type `rendering` and choose **Show Rendering**.","In **Emulate vision deficiencies**, try each option.","Note which series became hard to tell apart."],
       chromeos:["Open the chart image in Chrome.","Press [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:I]] for developer tools, then [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:P]], type `rendering` and choose **Show Rendering**.","In **Emulate vision deficiencies**, try each option.","Note which series became hard to tell apart."],
       phone:["Phone only? Phones don’t have Chrome’s developer tools. Use the grayscale test from Your turn 1 instead: it catches most charts where color carries the meaning alone."]
     }, write:"Which series became hard to tell apart, and what did you change (labels, shapes, a different color)?"}
   ], proof:"A list of your chart’s colors with contrast ratios and fixes, and a note on what the simulator or grayscale test showed."},
   read:[
     {book:"wilke", where:"Chapter 19, “Common pitfalls of color use”, Section 19.3 “Not designing for color-vision deficiency”", note:"Includes the Okabe–Ito palette with hex codes."},
     {book:"wilke", where:"Chapter 20, “Redundant coding” (Sections 20.1 “Designing legends with redundant coding” and 20.2 “Designing figures without legends”)"}
   ]
  },
  /* ===================== LESSON 9 · Chart tricks and how to fix them ===================== */
  {id:"t3u4-l4", title:"Chart tricks and how to fix them", minutes:85,
   hook:{q:"A guess before you start. A designer shows a value that doubled by drawing a circle twice as wide. How many times bigger is the new circle’s area?", options:["Twice as big","About 1.4 times as big","Four times as big","Exactly the same, if the numbers are labeled"], answer:2, reveal:"**Four times as big.** Area grows with the width times itself: 2 × 2 = 4. Readers judge circles by their area, so the doubling is drawn as four times the ink. The honest circle is only about 1.41 times as wide. This lesson collects tricks like this one, each with its fix."},
   goals:[
     "Spot the common chart tricks: cut-off axes, areas scaled by width, 3D, chosen time windows, running totals and totals on maps",
     "Work out a square root on a phone, in Python and in a spreadsheet",
     "Size circles honestly, so that their area matches the value",
     "Turn a running total back into the values for each period"
   ],
   learn:[
    {h:"A field guide to chart tricks", body:[
      {lead:"Most misleading charts don’t get the numbers wrong. They make choices about how the numbers are drawn."},
      "**Time for this lesson:** about 15 minutes of reading and about 70 minutes of practice. The practice is four Your turn tasks (in the Python Lab, or with a calculator), the Try questions, the check questions and an Apply task. Everything **works on a phone**.",
      "Digital Foundations Unit 6 showed how true numbers can give false impressions ({{misleading-numbers}}), and Unit 1 of this track covered the number side: rates, and start dates picked to tell a story ([[cherry-picking]]). Here are the tricks that belong to the drawing, each with its fix:",
      {table:[
        ["Trick","What it does","Honest fix"],
        ["Bar axis not at zero","Exaggerates differences","Start at 0, or use dots (Lesson 5)"],
        ["Circles or icons scaled by width","Doubling looks like ×4","Scale the area, or use bars"],
        ["3D and perspective","Front parts look bigger","Flat 2D"],
        ["A chosen start or end date","A blip becomes “the trend”","Show the full period, or explain"],
        ["Running totals","Always rise, hiding slowdowns","Show each period’s value"],
        ["Totals on a map","Big populations dominate","Map rates per person"],
        ["Different scales in side-by-side panels","Small changes look as big as large ones","Shared axes (Lesson 4)"],
        ["Two y axes","Any lines can be made to cross","Index to 100, or split (Lesson 6)"]
      ]},
      "None of these needs a false number. Each one draws a real number in a way that gives the wrong impression. That is why they are so common and so persuasive. Lesson 10 adds one more: leaving out how uncertain the numbers are."
    ]},
    {h:"Square roots in one minute", body:[
      "Circles need one piece of math: the **square root**. The square root of a number is the number that, multiplied by itself, gives it back. It is written with the sign √.",
      {ex:"5 × 5 = 25, so √25 = 5\n3 × 3 = 9, so √9 = 3\n1.41 × 1.41 ≈ 2, so √2 ≈ 1.41\n1.73 × 1.73 ≈ 3, so √3 ≈ 1.73", label:"Worked example: square roots", mono:true},
      "You don’t need to work square roots out by hand. Three ways to get one:",
      {list:[
        "**Phone calculator:** turn the phone sideways (landscape), or open the scientific mode, and use the **√** key. On many phones, type the number first, then tap √; on others it is the other way round, so try √25 and check that you get 5.",
        "**Python:** `25 ** 0.5` gives `5.0`. `**` means “to the power of”, and the power 0.5 is the square root.",
        "**Spreadsheet:** `=SQRT(25)` gives 5. It works in Excel, Google Sheets, LibreOffice Calc and the Formula Lab’s blank **Practice sheet** (the link below)."
      ]},
      {h:"Your turn 1 · works on a phone · about 4 minutes"},
      "Work out √2 and √3 one of these three ways. Expected: about **1.414** and **1.732**. In the Python Lab’s Scratchpad, type `print(2 ** 0.5)` and `print(3 ** 0.5)` on two lines; it shows `1.4142135623730951` and `1.7320508075688772`. On the Practice sheet, tap A1, type `=SQRT(2)` and tap **Enter**, then type `=SQRT(3)` in A2.",
      {lab:"practice", t:"Your turn 1 (spreadsheet way): the blank Practice sheet"}
    ]},
    {h:"Circles and pictures: area grows faster than width", body:[
      "Circles, squares and icons are read by their area, and area grows with the width times itself. Double a circle’s radius (the distance from its center to its edge), and its area is 2 × 2 = 4 times bigger. A value that doubled is then drawn twice as big as it should be.",
      {fig:'<svg viewBox="0 0 340 254"><text x="170" y="18" text-anchor="middle">Showing 10 and 20 with circles</text><circle class="d-sage" cx="52" cy="120" r="30" stroke-width="2"/><circle class="d-sage" cx="160" cy="120" r="42.4" stroke-width="2"/><circle class="d-rose" cx="270" cy="120" r="60" stroke-width="2"/><text x="52" y="124" text-anchor="middle">10</text><text x="160" y="124" text-anchor="middle">20</text><text x="270" y="124" text-anchor="middle">20?</text><text class="s" x="52" y="210" text-anchor="middle">r = 30</text><text class="s" x="160" y="210" text-anchor="middle">r = 42 (×1.41)</text><text class="s" x="270" y="210" text-anchor="middle">r = 60 (×2)</text><text class="s" x="160" y="228" text-anchor="middle">Area ×2: honest</text><text class="s" x="270" y="228" text-anchor="middle">Area ×4: drawn</text><text class="s" x="270" y="243" text-anchor="middle">four times as big</text></svg>', alt:"Three circles. A green circle of radius 30 labeled 10. A green circle of radius 42, 1.41 times wider, labeled 20 and marked area times 2, honest. A rose circle of radius 60, twice as wide, labeled 20 with a question mark and marked area times 4, drawn four times as big.", cap:"To double the area, multiply the radius by √2 ≈ 1.41, not by 2."},
      {ex:"To show 10 and 20 honestly, the area must double.\nSo the radius grows by √2 ≈ 1.41: from 30 to 30 × 1.41 ≈ 42.4.\n\nIn general:\nnew radius = old radius × √(new value ÷ old value)", label:"Worked example: sizing circles honestly", mono:true},
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "A club with 25 members is drawn as a circle of radius 10 mm. How big should the circle for a club of 64 members be? In the Scratchpad, type `print(10 * (64 / 25) ** 0.5)` and run it. Expected: **16.0**. Check: 64 ÷ 25 = 2.56, and √2.56 = 1.6, so the radius grows by 1.6, not by 2.56.",
      "Many chart tools scale bubbles by area automatically. But a picture resized by hand is easy to get wrong. And even honest areas are harder to compare than lengths (Lesson 1). So for precise comparisons, use bars or dots."
    ]},
    {h:"3D makes it worse", body:[
      "Wilke tilts a pie of 25% and 75% in 3D, and the slice nearer the viewer looks bigger than it is. In a 3D bar chart of Titanic passengers, the bars stand away from the gridlines at the back and look shorter than they are: 322 first-class passengers looked like fewer than 300.",
      "His conclusion: avoid decorative 3D entirely. 3D can make sense for real objects, such as the shape of a mountain. It can also work for data that viewers can turn around on screen."
    ]},
    {h:"Choices that change the story", body:[
      {list:[
        "**Time windows.** Start a chart in a crisis year and any recovery looks dramatic. End it at a peak and a fall disappears. Ask why it starts and ends where it does, and whether a longer series exists.",
        "**Running totals.** A running total (also called a **cumulative** total) adds each period to all the ones before. A running total of positive numbers can only rise, so it always looks like growth, even when each month’s figure is shrinking.",
        "**Totals on maps.** A choropleth map (Lesson 7) of total burglaries mostly shows where people live. Color by a rate, such as burglaries per 1,000 homes, and say so.",
        "**Bins and color classes.** Histograms (Lesson 3) and choropleth maps group values. Moving the boundaries can create or hide patterns. Try a few, and report what you used.",
        "**Smoothing.** A smoothed trend line is a summary, not the data. Wilke warns that the same data can be smoothed in many different ways, so show the points too."
      ]},
      {ex:"New choir members per month: 40, 30, 20, 10\nRunning total:               40, 70, 90, 100\n\nThe running total climbs every month, while sign-ups have fallen by three quarters (from 40 to 10).", label:"Worked example: a running total hides a slowdown", mono:true},
      {h:"Your turn 3 · works on a phone · about 6 minutes"},
      "Press **Clear** in the Scratchpad and type this program. It keeps a running total, like the worked example. The Lab indents the last two lines for you after the colon at the end of the `for` line.",
      {code:['new = [40, 30, 20, 10]','total = 0','for n in new:','    total += n','    print(n, total)'].join("\n"), lang:"py", label:"Type this: running.py"},
      "`total += n` adds each month to the total so far. Run it. Expected:",
      {ex:"40 40\n30 70\n20 90\n10 100", label:"Expected output", mono:true},
      {h:"Your turn 4 · works on a phone · about 8 minutes"},
      "A fundraiser shows only a running total: 60, 110, 150, 175, 190. To find each month’s amount, subtract each total from the next one. Press **Clear** and type:",
      {code:['totals = [60, 110, 150, 175, 190]','print(totals[0])','for i in range(1, len(totals)):','    print(totals[i] - totals[i - 1])'].join("\n"), lang:"py", label:"Type this: months.py"},
      "`totals[0]` is the first total, which is also the first month’s amount. `range(1, len(totals))` counts 1, 2, 3, 4: one number for each later month. `totals[i] - totals[i - 1]` is this total minus the one before. Run it. Expected: **60, 50, 40, 25, 15**, one per line. The money raised fell every month, though the running total kept rising.",
      {key:"For every chart, ask: what did the maker choose, and would another reasonable choice change the message?"}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“If every number is right, the chart is honest.”** The drawing can still mislead: the axis, the areas, 3D, the time window, totals or rates.",
        "**“A circle twice as wide shows twice as much.”** It shows four times as much area. Multiply the radius by √2 for a doubling.",
        "**“A rising running total means things are getting better.”** It rises whenever each period adds something. Look at each period’s value.",
        "**“The darkest region on a map has the biggest problem.”** On a map of totals, it may just have the most people."
      ]}
    ]}
   ],
   try:[
    {id:"t3u4-l4-x1", after:2, type:"number", q:"A bubble chart shows a town of 10,000 people as a circle of radius 20 mm. To draw a town of 30,000 honestly (area in proportion to population), by what factor should the radius grow? (Two decimal places.)", answer:1.73, tol:0.01, unit:"times", why:"The area must be 3 times bigger, and area grows with the radius times itself, so the radius grows by √3 ≈ **1.73** (to about 34.6 mm).", wrongs:[
      {v:3, tol:0, why:"Tripling the radius makes the area 3 × 3 = 9 times bigger, so the town would look nine times the size."},
      {v:9, tol:0, why:"9 is what the area would grow by if the radius tripled. The area should grow by 3."},
      {v:1.5, tol:0.01, why:"1.5 is half of 3. The factor is the square root of 3, about 1.73."}
    ], hint2:"The area must be 3 times bigger. Which number times itself gives 3?"},
    {id:"t3u4-l4-x2", after:4, type:"spot", q:"A social-media post shares this chart. Tap each feature that misleads.", ask:"misleads", parts:[
      {t:"A post titled “Club members, 2020 to now”.", flag:false, why:"A neutral title that says what the chart covers. It makes no claim."},
      " A line of ", {t:"total members since 2020 (a running total)", flag:true, why:"A running total can only rise. Monthly new members might be falling."},
      ", drawn in ", {t:"3D, as a thick ribbon", flag:true, why:"Perspective distorts heights. Flat 2D is read more accurately."},
      ", covering ", {t:"every month from 2020 to now", flag:false, why:"Showing the full period is good practice."},
      ", with ", {t:"the source and date in a note below", flag:false, why:"Good practice."},
      ", and ", {t:"no y-axis labels", flag:true, why:"Without axis labels, readers can’t tell what scale or units are shown."},
      "."
    ]},
    {id:"t3u4-l4-x3", after:4, type:"mcq", q:"A map shades each region by the total number of bicycle thefts last year. The biggest city is darkest. What’s the most important change?", options:[
      {t:"Shade by thefts per 1,000 residents (or per 1,000 bikes), and say so in the subtitle", ok:true, why:"Totals mostly show where people live. A rate makes regions of different sizes comparable."},
      {t:"Use a rainbow scale so more detail shows", why:"Rainbow scales add false boundaries, and the totals would still mislead."},
      {t:"Make the map 3D so big regions stand out", why:"3D distorts, and big regions already dominate. The fix is the measure, not the look."},
      {t:"Remove the legend to make the map cleaner", why:"Readers need the legend (or labels) to know what the shades mean."}
    ]},
    {id:"t3u4-l4-x9", after:4, type:"number", q:"A running total of library sign-ups is 25, 45, 60, 70 over four weeks. How many people signed up in week 4?", answer:10, tol:0, unit:"people", why:"Each week’s amount is the gap between totals: 70 − 60 = **10**. The weeks were 25, 20, 15 and 10: sign-ups fell every week.", wrongs:[
      {v:70, tol:0, why:"70 is the running total after four weeks. Subtract the total before it, 60."},
      {v:17.5, tol:0.1, why:"That is the average per week (70 ÷ 4). The question asks for week 4 alone: 70 − 60."},
      {v:15, tol:0, why:"15 is week 3 (60 − 45). Week 4 is 70 − 60."}
    ]}
   ],
   apply:{intro:"Put the field guide to work on a real chart. The task **works on a phone**.", tasks:[
     {t:"Audit a published chart with the field guide (works on a phone, about 20 minutes)", how:["Find a chart in the news, a report or social media that makes a strong claim.","Go through the field-guide table: axis start, areas or icons, 3D, time window, running totals, totals or rates, shared scales, two y axes.","For each problem you find, write the fix in one line.","If you can find the original data, make the fixed version, in a spreadsheet or as a Python text chart."], write:"The chart, the problems you found and your fixes."}
   ], proof:"An audited chart with each problem and its fix."},
   read:[
     {book:"wilke", where:"Chapter 17, “The principle of proportional ink”, Section 17.3 “Direct area visualizations”, and Chapter 26, “Don’t go 3D”"},
     {book:"wilke", where:"Chapter 14, “Visualizing trends”, Section 14.1 “Smoothing”"}
   ]
  },
  /* ===================== LESSON 10 · Showing uncertainty ===================== */
  {id:"t3u4-l11", title:"Showing uncertainty", minutes:90,
   hook:{q:"A guess before you start. A poll chart shows Plan A at 48% and Plan B at 51%, as two dots. Each figure has a margin of error of about 3 points. What does the chart hide?", options:["Nothing: B is clearly ahead","That the two plans could easily be level, or A ahead","That the poll is wrong","That the numbers should be bars"], answer:1, reveal:"**That the race could easily be level, or A ahead.** A dot drawn in one place looks exact. But each figure could be about 3 points higher or lower by chance alone. Unit 1 of this track showed how to read numbers like these. This lesson shows how to draw them honestly."},
   goals:[
     "Explain why leaving out uncertainty can mislead",
     "Tell apart error bars that show the spread of people (standard deviation) and the precision of an average (standard error or a confidence interval)",
     "Calculate margins and intervals in Python, and label every error bar",
     "Choose a way to show uncertainty to general readers: ranges in words, frequency pictures, bands"
   ],
   learn:[
    {h:"Uncertainty: the missing ingredient", body:[
      {lead:"When we see a point drawn in one place, we read it as exact. Yet nearly every number from a sample, survey or measurement is uncertain."},
      "**Time for this lesson:** about 20 minutes of reading and about 70 minutes of practice. The practice is three Your turn tasks in the Python Lab, the Try questions, the check questions and an Apply task. Everything **works on a phone** except one Apply task, which has a phone alternative.",
      "Wilke opens his chapter on uncertainty with that warning. Unit 1 of this track, in the lesson “How sure? And who is missing?”, showed how to read uncertain numbers in the news: an estimate comes with a [[margin-of-error|margin of error]], and estimate ± margin gives a range. A [[confidence-interval|confidence interval]] is a range made by a method that catches the true value most of the time, such as 95 times in 100 ({{estimates-uncertainty-news}}).",
      "Leaving uncertainty out of a chart can mislead as much as a cut-off axis. Two poll results of 48% and 51% look like a clear lead, until you learn that each could be about 3 [[percentage-point|percentage points]] off.",
      {ex:"Plan A: 48% ± 3  →  45% to 51%\nPlan B: 51% ± 3  →  48% to 54%\n\nThe ranges overlap a lot. The poll can’t tell which plan is ahead.", label:"Worked example: two estimates as ranges", mono:true},
      "A dot with a line through it showing such a range is an [[error-bar|error bar]]. The trouble is that error bars that look the same can mean very different things."
    ]},
    {h:"Two different questions: people or the average?", body:[
      "Error bars answer one of two questions, and the label must say which:",
      {list:[
        "**How spread out are the people?** The usual measure is the [[standard-deviation|standard deviation]] (SD): roughly, how far a typical value is from the average. Unit 5 of this track shows how to calculate it. Here it is always given.",
        "**How precisely do we know the average?** The usual measure is the [[standard-error|standard error]] (SE). It is smaller than the SD, and it shrinks as the sample grows."
      ]},
      "The two are linked by the sample size, written **n** (the number of people or things measured):",
      {ex:"SE = SD ÷ √n\n95% confidence interval for the average ≈ average ± 2 × SE", label:"Two rules of thumb", mono:true},
      "Why does a bigger sample give a smaller SE? Averaging many people cancels out much of their individual variation. With 4 times as many people, the SE halves, because √4 = 2. (Lesson 9 explained square roots.)",
      {fig:'<svg viewBox="0 0 340 324"><text x="170" y="18" text-anchor="middle">Hours of sleep, 25 people (invented)</text><circle class="d-softf" cx="58.8" cy="50" r="3.2"/><circle class="d-softf" cx="58.8" cy="43" r="3.2"/><circle class="d-softf" cx="64.6" cy="50" r="3.2"/><circle class="d-softf" cx="116.4" cy="50" r="3.2"/><circle class="d-softf" cx="116.4" cy="43" r="3.2"/><circle class="d-softf" cx="133.7" cy="50" r="3.2"/><circle class="d-softf" cx="145.2" cy="50" r="3.2"/><circle class="d-softf" cx="156.7" cy="50" r="3.2"/><circle class="d-softf" cx="162.5" cy="50" r="3.2"/><circle class="d-softf" cx="162.5" cy="43" r="3.2"/><circle class="d-softf" cx="162.5" cy="36" r="3.2"/><circle class="d-softf" cx="179.8" cy="50" r="3.2"/><circle class="d-softf" cx="191.3" cy="50" r="3.2"/><circle class="d-softf" cx="197" cy="50" r="3.2"/><circle class="d-softf" cx="202.8" cy="50" r="3.2"/><circle class="d-softf" cx="202.8" cy="43" r="3.2"/><circle class="d-softf" cx="208.6" cy="50" r="3.2"/><circle class="d-softf" cx="208.6" cy="43" r="3.2"/><circle class="d-softf" cx="214.3" cy="50" r="3.2"/><circle class="d-softf" cx="214.3" cy="43" r="3.2"/><circle class="d-softf" cx="214.3" cy="36" r="3.2"/><circle class="d-softf" cx="220.1" cy="50" r="3.2"/><circle class="d-softf" cx="243.1" cy="50" r="3.2"/><circle class="d-softf" cx="254.6" cy="50" r="3.2"/><circle class="d-softf" cx="260.4" cy="50" r="3.2"/><text class="s" x="170" y="70" text-anchor="middle">Each dot is one person</text><text class="s" x="30" y="100">Mean ± 1 SD (spread of people)</text><path class="d-rose" d="M116.6,116 L231.4,116 M116.6,110 L116.6,122 M231.4,110 L231.4,122" stroke-width="2.5" fill-opacity="0"/><circle class="d-inkf" cx="174" cy="116" r="4"/><text class="s" x="239.4" y="120">6.0–8.0</text><text class="s" x="30" y="150">Mean ± 1 SE (precision of the mean)</text><path class="d-lup" d="M162.5,166 L185.5,166 M162.5,160 L162.5,172 M185.5,160 L185.5,172" stroke-width="2.5" fill-opacity="0"/><circle class="d-inkf" cx="174" cy="166" r="4"/><text class="s" x="193.5" y="170">6.8–7.2</text><text class="s" x="30" y="200">95% confidence interval for the mean</text><path class="d-sage" d="M150.3,216 L197.7,216 M150.3,210 L150.3,222 M197.7,210 L197.7,222" stroke-width="2.5" fill-opacity="0"/><circle class="d-inkf" cx="174" cy="216" r="4"/><text class="s" x="205.7" y="220">6.6–7.4</text><path class="d-ink" d="M30,244 L318,244" stroke-width="1.5"/><path class="d-ink" d="M58.8,244 L58.8,249" stroke-width="1"/><text class="s" x="58.8" y="262" text-anchor="middle">5</text><path class="d-ink" d="M116.4,244 L116.4,249" stroke-width="1"/><text class="s" x="116.4" y="262" text-anchor="middle">6</text><path class="d-ink" d="M174,244 L174,249" stroke-width="1"/><text class="s" x="174" y="262" text-anchor="middle">7</text><path class="d-ink" d="M231.6,244 L231.6,249" stroke-width="1"/><text class="s" x="231.6" y="262" text-anchor="middle">8</text><path class="d-ink" d="M289.2,244 L289.2,249" stroke-width="1"/><text class="s" x="289.2" y="262" text-anchor="middle">9</text><text class="s" x="170" y="278" text-anchor="middle">Hours</text><text class="s" x="170" y="298" text-anchor="middle">Same data, three very different bars.</text><text class="s" x="170" y="313" text-anchor="middle">Always say which one you drew.</text></svg>', alt:"A strip of 25 dots showing invented hours of sleep from 5.0 to 8.5, mean 7.0. Below it are three error bars around the mean. Mean plus or minus one standard deviation runs from 6.0 to 8.0. Mean plus or minus one standard error runs from 6.8 to 7.2. The 95% confidence interval for the mean runs from 6.6 to 7.4.", cap:"Three error bars from the same data."},
      {ex:"25 people’s sleep: average 7.0 hours, SD 1.0 hour.\n\nAverage ± 1 SD:   6.0 to 8.0 hours. This describes people:\n                  most individuals sleep in this range.\nSE = 1.0 ÷ √25 = 1.0 ÷ 5 = 0.2\nAverage ± 1 SE:   6.8 to 7.2\n95% interval:     7.0 ± 2 × 0.2 = 6.6 to 7.4\n\nSame data: the SD bar is five times as long as the SE bar.", label:"Worked example: three error bars from one sample", mono:true},
      "Wilke’s rule: whenever you use error bars, say what they show, in the legend or caption. “Error bars show 95% confidence intervals” takes one line.",
      {h:"Your turn 1 · works on a phone · about 10 minutes"},
      "Three groups of people recorded their sleep. This program works out a 95% interval for each group’s average. Tap **Try in Python Lab** and run it.",
      {code:['groups = {"A": [7.0, 1.0, 25], "B": [6.4, 1.2, 36], "C": [7.5, 0.9, 16]}','for g in groups:','    mean, sd, n = groups[g]','    margin = 2 * sd / n ** 0.5','    print(g, round(margin, 2), round(mean - margin, 2), "to", round(mean + margin, 2))'].join("\n"), lang:"py", label:"intervals.py", pylab:"pl-hello"},
      "Each group is a list of three numbers: the average, the SD and n. `mean, sd, n = groups[g]` puts the three numbers into three names at once. `n ** 0.5` is √n, so the `margin =` line works out 2 × SD ÷ √n: twice the SE. Expected:",
      {ex:"A 0.4 6.6 to 7.4\nB 0.4 6.0 to 6.8\nC 0.45 7.05 to 7.95", label:"Expected output", mono:true},
      "Group C has the smallest SD but the widest interval, because it has the fewest people (16)."
    ]},
    {h:"Overlap isn’t the test", body:[
      "A common rule of thumb says “if the error bars overlap, the difference isn’t real”. Wilke calls such rules unreliable. The careful check is a range for the **difference** itself.",
      "For two separate groups, the margin of the difference is bigger than either margin alone. When both margins are the same, it is about 1.4 times as big (√2 ≈ 1.41). Unit 1 of this track made the same point about changes between two polls.",
      {h:"Your turn 2 · works on a phone · about 8 minutes"},
      "Two independent groups have averages of 20 and 25, each with a 95% margin of ±3. Press **Clear** and type this program:",
      {code:['a = 20','b = 25','margin = 3','print("A:", a - margin, "to", a + margin)','print("B:", b - margin, "to", b + margin)','diff_margin = margin * 2 ** 0.5','print("Difference:", round(b - a - diff_margin, 2), "to", round(b - a + diff_margin, 2))'].join("\n"), lang:"py", label:"Type this: overlap.py"},
      "Run it. Do the two ranges overlap? Does the range for the difference include 0? The answer is on the next card."
    ]},
    {h:"Pictures of chance for general readers", body:[
      {h:"Answer to Your turn 2"},
      {ex:"A: 17 to 23\nB: 22 to 28\nDifference: 0.76 to 9.24", label:"Expected output", mono:true},
      "The ranges overlap, from 22 to 23. Yet the range for the difference, about 0.8 to 9.2, doesn’t include 0. So the data suggest a real difference, even though the bars overlap. Overlap is a poor test.",
      "Experts read error bars quickly, but many readers take them as hard walls: “the true value can’t be outside”. For general readers, Wilke suggests other displays:",
      {list:[
        "**[[frequency-framing|Frequency framing]]**: show a chance as counts, such as 13 filled squares out of 100 for a 13% chance.",
        "**Graded error bars**: several confidence levels at once, darker for the narrower ones. The range then reads as “more and less likely”, not as a wall.",
        "**Words with the numbers**: “between 6.6 and 7.4 hours, most likely around 7”.",
        "**Animations online**: one equally likely result after another, so readers see the outcome change."
      ]},
      {fig:'<svg viewBox="0 0 340 324"><text x="170" y="18" text-anchor="middle">A 13% chance, as 13 squares out of 100</text><rect class="d-soft" x="46.5" y="34" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-inkf" x="71.5" y="34" width="22" height="22" rx="3"/><rect class="d-soft" x="96.5" y="34" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="121.5" y="34" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="146.5" y="34" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="171.5" y="34" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="196.5" y="34" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="221.5" y="34" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-inkf" x="246.5" y="34" width="22" height="22" rx="3"/><rect class="d-soft" x="271.5" y="34" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="46.5" y="59" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="71.5" y="59" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="96.5" y="59" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="121.5" y="59" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="146.5" y="59" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="171.5" y="59" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-inkf" x="196.5" y="59" width="22" height="22" rx="3"/><rect class="d-soft" x="221.5" y="59" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="246.5" y="59" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="271.5" y="59" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="46.5" y="84" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="71.5" y="84" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="96.5" y="84" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="121.5" y="84" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="146.5" y="84" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="171.5" y="84" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="196.5" y="84" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="221.5" y="84" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="246.5" y="84" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="271.5" y="84" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-inkf" x="46.5" y="109" width="22" height="22" rx="3"/><rect class="d-soft" x="71.5" y="109" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="96.5" y="109" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-inkf" x="121.5" y="109" width="22" height="22" rx="3"/><rect class="d-soft" x="146.5" y="109" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="171.5" y="109" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="196.5" y="109" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="221.5" y="109" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="246.5" y="109" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="271.5" y="109" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="46.5" y="134" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="71.5" y="134" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="96.5" y="134" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="121.5" y="134" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="146.5" y="134" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="171.5" y="134" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="196.5" y="134" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-inkf" x="221.5" y="134" width="22" height="22" rx="3"/><rect class="d-soft" x="246.5" y="134" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="271.5" y="134" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="46.5" y="159" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="71.5" y="159" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="96.5" y="159" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="121.5" y="159" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="146.5" y="159" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="171.5" y="159" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="196.5" y="159" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="221.5" y="159" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="246.5" y="159" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="271.5" y="159" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-inkf" x="46.5" y="184" width="22" height="22" rx="3"/><rect class="d-soft" x="71.5" y="184" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="96.5" y="184" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="121.5" y="184" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="146.5" y="184" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="171.5" y="184" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="196.5" y="184" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="221.5" y="184" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="246.5" y="184" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-inkf" x="271.5" y="184" width="22" height="22" rx="3"/><rect class="d-inkf" x="46.5" y="209" width="22" height="22" rx="3"/><rect class="d-soft" x="71.5" y="209" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="96.5" y="209" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="121.5" y="209" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-inkf" x="146.5" y="209" width="22" height="22" rx="3"/><rect class="d-inkf" x="171.5" y="209" width="22" height="22" rx="3"/><rect class="d-soft" x="196.5" y="209" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-inkf" x="221.5" y="209" width="22" height="22" rx="3"/><rect class="d-soft" x="246.5" y="209" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="271.5" y="209" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-inkf" x="46.5" y="234" width="22" height="22" rx="3"/><rect class="d-soft" x="71.5" y="234" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="96.5" y="234" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="121.5" y="234" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="146.5" y="234" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="171.5" y="234" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="196.5" y="234" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="221.5" y="234" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="246.5" y="234" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="271.5" y="234" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="46.5" y="259" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="71.5" y="259" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="96.5" y="259" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="121.5" y="259" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="146.5" y="259" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="171.5" y="259" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="196.5" y="259" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="221.5" y="259" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="246.5" y="259" width="22" height="22" rx="3" stroke-width="1.5"/><rect class="d-soft" x="271.5" y="259" width="22" height="22" rx="3" stroke-width="1.5"/><text class="s" x="170" y="298" text-anchor="middle">Pick a square with your eyes shut: a filled</text><text class="s" x="170" y="313" text-anchor="middle">one is unlikely, but clearly possible.</text></svg>', alt:"A grid of 100 squares, 10 by 10, with 13 filled squares scattered among 87 empty outlined ones, showing a 13% chance.", cap:"A 13% chance as 13 squares in 100: unlikely, but clearly possible."},
      "For a trend line through many points, a [[confidence-band|confidence band]] shades the range of lines that fit the data. It is usually wider toward the ends. Near the middle of the data, a small error in the slope moves the line very little. Far from the middle, the same small error moves it much more."
    ]},
    {h:"Error bars in a spreadsheet", body:[
      {warn:"Spreadsheet error-bar buttons can surprise you. In Excel and LibreOffice Calc, the built-in standard deviation and standard error options use the plotted values themselves, not the raw data behind each bar, so every bar gets the same amount. For real uncertainty, calculate each margin yourself, as in Your turn 1, and enter it as a custom value or a cell range (the Apply task shows how)."},
      {key:"Show uncertainty where it exists, and always say what the error bars show."}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“If error bars overlap, there’s no difference.”** Overlap is a poor test. Check the range for the difference.",
        "**“Error bars show the lowest and highest values.”** They usually show an SD, an SE or a confidence interval, and the label should say which.",
        "**“SD and SE are the same thing.”** SD describes individuals; SE describes how precisely the average is known. The SD bar is √n times as long.",
        "**“A bigger sample shrinks the spread of the data.”** It shrinks the SE and the confidence interval, not the SD.",
        "**“Showing uncertainty makes a chart look weak.”** It tells readers how much weight the numbers can bear."
      ]}
    ]}
   ],
   try:[
    {id:"t3u4-l4-x4", after:1, type:"number", q:"A sample of 36 people has an average of 50 minutes and a standard deviation of 12 minutes. Using the rule of thumb “95% confidence interval ≈ average ± 2 SE”, what is the lower end of the interval?", answer:46, tol:0.2, unit:"minutes", why:"SE = SD ÷ √n = 12 ÷ √36 = 12 ÷ 6 = 2. The interval is 50 ± 2 × 2 = 50 ± 4, so the lower end is **46**. (More exact methods give about 45.9 to 46.1.)", wrongs:[
      {v:38, tol:0.2, why:"That subtracts one SD (12). The interval for an average uses the SE, which is SD ÷ √n."},
      {v:48, tol:0.2, why:"That’s the average − 1 SE. A 95% interval reaches about 2 SE each way."},
      {v:26, tol:0.2, why:"That’s the average − 2 SD, which describes individuals, not the precision of the average."}
    ], hint2:"First find the SE: 12 ÷ √36."},
    {id:"t3u4-l4-x8", after:1, type:"explain", q:"A study of 100 commuters finds an average journey of 40 minutes with a standard deviation of 10 minutes. One chart’s error bar runs from 30 to 50 minutes; another’s runs from 39 to 41. Explain how both can be honest, and what each caption must say.", model:"The first bar is the average ± 1 standard deviation. It describes individuals: most commuters’ journeys take roughly 30 to 50 minutes. The second is the average ± 1 standard error, SD ÷ √n = 10 ÷ √100 = 1 minute. It describes how precisely the average is known, not how journeys vary. Same data, different questions. Because bars that look alike can mean very different things, each caption must say what the bars show, such as “±1 SD” or “±1 SE”, or which confidence interval.", points:["Identifies the wide bar as ±1 standard deviation", "Identifies the narrow bar as ±1 standard error and calculates it (10 ÷ √100 = 1)", "Says SD describes individuals and SE the precision of the average", "Says the caption must state what the error bars show"]},
    {id:"t3u4-l4-x7", after:1, type:"mcq", q:"Oluwaseun’s bar chart of average test scores by class has error bars, but the caption says nothing about them. What should the caption add?", options:[
      {t:"What the bars show, and how many students are in each class", ok:true, why:"Say whether they show SD, SE or a confidence interval, and which level. Wilke’s rule: always say what error bars show. The sample size helps readers judge SE-based bars."},
      {t:"Nothing: all error bars mean the same thing, so no note is needed", why:"The same data can give bars of very different lengths depending on whether they show SD, SE or an interval."},
      {t:"The minimum and maximum scores", why:"Error bars rarely show minimum and maximum; if they did, the caption would still need to say so."},
      {t:"An apology for the uncertainty", why:"Uncertainty is normal. Explaining it is enough."}
    ]},
    {id:"t3u4-l4-x5", after:3, type:"mcq", q:"Kaito compares two independent groups. Their 95% confidence intervals overlap slightly. He writes “no difference between the groups”. What’s the best response?", options:[
      {t:"Overlap doesn’t settle it; check the difference’s interval", ok:true, why:"Work out a range for the difference and see whether it includes 0. As Your turn 2 showed, intervals can overlap while the range for the difference excludes 0. Wilke advises against overlap rules."},
      {t:"He’s right: overlapping intervals always mean no difference", why:"Not always. Two intervals can overlap even when the difference is clear."},
      {t:"He should switch to SD bars, which overlap less", why:"SD bars are longer, not shorter, and they answer a different question."},
      {t:"He should remove the error bars so the difference is clearer", why:"Hiding uncertainty makes the chart less honest, not clearer."}
    ]},
    {id:"t3u4-l4-x6", after:3, type:"match", q:"Match each situation with the most suitable way to show uncertainty.", pairs:[
      ["A scientific paper comparing six group averages","Error bars labeled “95% confidence intervals”","Experts read them quickly; the label says what they are."],
      ["A public leaflet saying how likely a side effect is","100 icons with the affected number shaded","Frequency framing makes a chance concrete."],
      ["A trend line through 40 points","A shaded confidence band around the line","Shows the range of lines that fit, wider at the ends."],
      ["A news story on a poll lead of 3 points, where the lead’s margin is ±6","The range in words: “from 3 behind to 9 ahead”","3 − 6 = −3 and 3 + 6 = 9. Plain words stop readers treating the lead as exact, and show the race is too close to call."],
      ["A dashboard describing how much individual customers spend","Bars or a histogram of the spread of individuals","The question is about individuals, not the precision of an average."]
    ]}
   ],
   apply:{intro:"Show uncertainty in a chart of your own. The first task **needs a computer**; the second **works on a phone**. **Phone only?** Instead of the first task, draw the three intervals as text with `intervals.py` from Your turn 1 (its **Try in Python Lab** button). Add a new first line, `print(\"  6.0       6.5       7.0       7.5       8.0\")`, with 7 spaces between the numbers. In the last line, keep its four spaces at the start and replace the rest with `print(g, \" \" * round((mean - margin - 6) * 20) + \"-\" * round(margin * 20) + \"o\" + \"-\" * round(margin * 20))`. Each hour is 20 characters wide, the `-` signs run from the low end to the high end of the interval, and `o` is the average. Expected: A’s `o` is under 7.0, B’s line starts at the left edge, and C’s line is furthest right. Write your caption saying what the lines show.", tasks:[
     {t:"Add error bars that show your own margins (needs a computer, about 15 minutes)", app:{
       ms:["Make a small table: groups A, B, C in A2:A4, averages 7.0, 6.4, 7.5 in B2:B4, SDs 1.0, 1.2, 0.9 in C2:C4 and sizes 25, 36, 16 in D2:D4, with headings in row 1. In E2 type `=2*C2/SQRT(D2)` and copy it to E4. Expected: 0.4, 0.4, 0.45.","Insert a column chart of A1:B4. Click the chart, click the **Chart Elements** button (+), point to **Error Bars** and choose **More Options**. (On a Mac: **Chart Design → Add Chart Element → Error Bars → More Error Bars Options**.)","In **Format Error Bars**, under **Error Amount**, choose **Custom**. Click **Specify Value** and select E2:E4 for both the positive and negative error values.","Add a caption or text box: “Error bars show approximate 95% confidence intervals (± 2 SE).”"],
       google:["Make the same table and margin column (`=2*C2/SQRT(D2)` in E2, copied to E4; expected 0.4, 0.4, 0.45). Insert a **Column chart** of the groups and averages.","In the **Chart editor**, open **Customize → Series** and check **Error bars**.","Google Sheets offers a constant or percentage amount, the same for every bar. Type 0.45 to see the idea, and say in the caption that it is the largest of the three margins. For margins that differ by bar, use desktop Excel or LibreOffice Calc, which can read them from cells.","Add a subtitle saying what the error bars show."],
       libre:["Make the same table and margin column (`=2*C2/SQRT(D2)` in E2, copied to E4; expected 0.4, 0.4, 0.45). Insert a **Column** chart of A1:B4.","Double-click the chart to edit it and choose **Insert → Y Error Bars**.","Choose **Cell Range**, click the shrink button next to **Positive (+)** and select E2:E4; check **Same value for both**. Click **OK**.","Add a subtitle (**Insert → Titles**) saying what the error bars show."],
       apple:["Make the same table and margin column (`=2*C2/SQRT(D2)` in E2, filled down; expected 0.4, 0.4, 0.45). Add a **2D** column chart of the groups and averages.","Select the chart, open the **Format** sidebar and click **Series**.","Open **Error Bars**, choose a type, then choose a **Fixed Value** and type the margin. Numbers may apply one value to the whole series; if so, say so in the caption.","Add a caption saying what the error bars show."]
     }, appNote:"Phone only? Draw the three intervals as text with `intervals.py` from Your turn 1 (its **Try in Python Lab** button). Add a new first line, `print(\"  6.0       6.5       7.0       7.5       8.0\")`, with 7 spaces between the numbers. In the last line, keep its four spaces at the start and replace the rest with `print(g, \" \" * round((mean - margin - 6) * 20) + \"-\" * round(margin * 20) + \"o\" + \"-\" * round(margin * 20))`. Each hour is 20 characters wide, the `-` signs run from the low end to the high end of the interval, and `o` is the average. Expected: A’s `o` is under 7.0, B’s line starts at the left edge, and C’s line is furthest right. Write your caption saying what the lines show.", write:"Your caption."},
     {t:"Say one uncertain number three ways (works on a phone, about 15 minutes)", how:["Pick an estimate with a margin, from a poll, a weather forecast or your own data.","Write it as a range in words (“between … and …, most likely around …”).","Draw it as a frequency picture: shade the matching number of squares in a 10 × 10 grid, on paper or with `#` and `.` signs in Python.","Write the caption you would put under a chart with error bars."], write:"Your three versions."}
   ], proof:"A chart with your own error bars and a caption saying what they show (or the Python version), and one estimate shown in words, as a frequency picture and as a caption."},
   read:[
     {book:"wilke", where:"Chapter 16, “Visualizing uncertainty” (Sections 16.1 “Framing probabilities as frequencies”, 16.2 “Visualizing the uncertainty of point estimates” and 16.3 “Visualizing the uncertainty of curve fits”)", note:"The chapter’s comparison of two kinds of interval goes beyond this lesson; Unit 7 of this track covers confidence intervals properly."}
   ]
  },
  /* ===================== LESSON 11 · Titles and notes that say the point ===================== */
  {id:"t3u4-l5", title:"Titles and notes that say the point", minutes:75,
   hook:{q:"A guess before you start. Which title helps a busy reader most?", options:["Figure 3","Library visits","Chart showing library visits by month in 2025","Visits bounced back after the summer closure and ended the year at a high"], answer:3, reveal:"**The last one.** It says the point, so readers know what to look for before they study the lines. Wilke says a figure’s title should say what the figure is about and the point it makes. UK government guidance recommends a “statement” title plus a subtitle that says what, where and when. This lesson covers titles, notes and labels: the words that let a chart stand on its own."},
   goals:[
     "Write a statement title that the chart supports, and a subtitle that says what, where and when",
     "Annotate a chart so readers notice the one thing that matters",
     "Add axis titles with units, a source note and method notes",
     "Print a text chart with a title, subtitle, note and source from a Python function"
   ],
   learn:[
    {h:"Titles that say the point", body:[
      {lead:"Readers look at the title first. Make it tell them what to see."},
      "**Time for this lesson:** about 15 minutes of reading and about 60 minutes of practice. The practice is three Your turn tasks in the Python Lab, the Try questions, the check questions and an Apply task. Everything **works on a phone** except one Apply task, which has a phone alternative.",
      "The checklist in Digital Foundations Unit 9 (“Charts that tell the truth”) asked for a title that says what the chart shows, such as “Cake sales by type, October 2026”, rather than “Chart 1”. That is a good start. This lesson goes one step further.",
      "Wilke: every figure needs a title, and its job is to say what the figure is about **and the point it makes**. It doesn’t have to be a full sentence, but short sentences that make a clear claim work well. Don’t begin with “This figure shows…”.",
      "The UK Government Analysis Function recommends **two titles**. The main title states the point: a **statement title**. The **subtitle** says what the data are, where and when. It also advises putting titles in the text of the page, not only inside the chart image, so that screen readers and search tools can use them (Lesson 12).",
      {ex:"Weak:    “Library visits”\nBetter:  “Library visits per month, 2025”\nBest, as two titles:\n  Visits bounced back after the summer closure\n  and ended the year at a high\n  Library visits per month, thousands, 2025", label:"Worked example: from label to statement", mono:true},
      "Wilke adds a layout rule: a figure has one title. Either it is built into the chart, or it is the first line of the caption underneath, but not both.",
      {warn:"A statement title must be true of the chart. If two things rose together, write “Ice-cream sales and sunburn cases rose together”, not “Ice cream causes sunburn” ([[correlation-claim]]). If the change is small or uncertain, the title should say so: “Support for the plan is about the same as last year”."}
    ]},
    {h:"Annotation: point at what matters", body:[
      "An [[annotation-chart|annotation]] is text or a mark added to a chart to explain it. It can be a label on a key value or a shaded period. It can be a **reference line** for a target or an average, or a short note beside an unusual point.",
      {fig:'<svg viewBox="0 0 340 318"><text x="10" y="20">Visits bounced back after the summer</text><text x="10" y="37">closure and ended the year at a high</text><text class="s" x="10" y="56">Library visits per month, thousands, 2025</text><path class="d-soft" d="M36,250 L290,250" stroke-width="1"/><text class="s" x="30" y="254" text-anchor="end">0</text><path class="d-soft" d="M36,207.5 L290,207.5" stroke-width="1"/><text class="s" x="30" y="211.5" text-anchor="end">2</text><path class="d-soft" d="M36,165 L290,165" stroke-width="1"/><text class="s" x="30" y="169" text-anchor="end">4</text><path class="d-soft" d="M36,122.5 L290,122.5" stroke-width="1"/><text class="s" x="30" y="126.5" text-anchor="end">6</text><path class="d-soft" d="M36,80 L290,80" stroke-width="1"/><text class="s" x="30" y="84" text-anchor="end">8</text><rect class="d-gold" x="145.5" y="74" width="35.1" height="176" stroke-width="0" fill-opacity="0.8"/><text class="s" x="188" y="88">Closed for</text><text class="s" x="188" y="102">repairs</text><path class="d-lup" d="M36,160.8 L59.1,156.5 L82.2,152.2 L105.3,154.4 L128.4,148 L151.5,188.4 L174.5,216 L197.6,145.9 L220.7,135.2 L243.8,131 L266.9,126.8 L290,120.4" fill-opacity="0" stroke-width="2.5"/><circle class="d-lup" cx="290" cy="120.4" r="5" stroke-width="2.5"/><text x="299" y="124.4">6.1</text><path class="d-ink" d="M36,250 L296,250" stroke-width="1.5"/><text class="s" x="36" y="266" text-anchor="middle">J</text><text class="s" x="59.1" y="266" text-anchor="middle">F</text><text class="s" x="82.2" y="266" text-anchor="middle">M</text><text class="s" x="105.3" y="266" text-anchor="middle">A</text><text class="s" x="128.4" y="266" text-anchor="middle">M</text><text class="s" x="151.5" y="266" text-anchor="middle">J</text><text class="s" x="174.5" y="266" text-anchor="middle">J</text><text class="s" x="197.6" y="266" text-anchor="middle">A</text><text class="s" x="220.7" y="266" text-anchor="middle">S</text><text class="s" x="243.8" y="266" text-anchor="middle">O</text><text class="s" x="266.9" y="266" text-anchor="middle">N</text><text class="s" x="290" y="266" text-anchor="middle">D</text><text class="s" x="10" y="292">Source: invented data for this lesson.</text><text class="s" x="10" y="307">The library was shut from 9 June to 20 July.</text></svg>', alt:"Annotated line chart. Title: Visits bounced back after the summer closure and ended the year at a high. Subtitle: Library visits per month, thousands, 2025. Invented values from January to December: 4.2, 4.4, 4.6, 4.5, 4.8, 2.9, 1.6, 4.9, 5.4, 5.6, 5.8 and 6.1. June and July are shaded and labeled Closed for repairs. The December point is labeled 6.1. A note gives the source and the closure dates, 9 June to 20 July.", cap:"A statement title, a subtitle, one shaded annotation, one labeled point and a source note."},
      {list:[
        "**Annotate one to three things**, not everything. Every extra note competes with the others.",
        "**Put the note next to what it explains**, with a short line if needed, so the eye doesn’t travel.",
        "**Label reference lines**: “Target: 90%”, “National average”.",
        "**Keep annotations as accurate as the data.** A shaded “closed” period needs the real dates."
      ]},
      "Wilke’s chapter on telling a story has a section called “Make a figure for the generals”, after the busy army generals who read reports from a project he worked on. Make each figure for your busiest reader: it should show its point at once. When a figure is complex, build up to it. Show a simple version first, then add layers."
    ]},
    {h:"Labels, units, source and method notes", body:[
      {list:[
        "**Axis titles with units**: “Body mass (g)”, “Visits (thousands)”. Some axes explain themselves, such as country names or years. With numbers, give the units.",
        "**Number formats**: thousands separators, the same number of decimal places throughout, and a % sign where needed.",
        "**Percent or percentage points?** A change from 40% to 50% is 10 percentage points, or a 25% rise (Unit 1 of this track). An axis of changes must say which: “Change (percentage points)”.",
        "**[[direct-label|Direct labels]]** instead of a legend wherever possible (Lesson 8).",
        "**A source note**: who produced the data, when, and a link. Say “invented”, “estimate” or “provisional” where that is true.",
        "**Method notes**: what was counted, breaks in the series, partial periods, such as “2026 covers January to June only”."
      ]},
      {fig:'<svg viewBox="0 0 340 368"><rect class="d-lup" x="10" y="14" width="320" height="42" rx="8" stroke-width="1.5"/><text x="22" y="32">Statement title</text><text class="s" x="22" y="48">says the point</text><rect class="d-lup" x="10" y="64" width="320" height="42" rx="8" stroke-width="1.5"/><text x="22" y="82">Subtitle</text><text class="s" x="22" y="98">what, where, when, units</text><rect class="d-sage" x="10" y="114" width="320" height="42" rx="8" stroke-width="1.5"/><text x="22" y="132">Chart</text><text class="s" x="22" y="148">axes labeled, bars from 0</text><rect class="d-sage" x="10" y="164" width="320" height="42" rx="8" stroke-width="1.5"/><text x="22" y="182">Labels on the data</text><text class="s" x="22" y="198">instead of a legend</text><rect class="d-gold" x="10" y="214" width="320" height="42" rx="8" stroke-width="1.5"/><text x="22" y="232">Annotation</text><text class="s" x="22" y="248">the one thing to notice</text><rect class="d-rose" x="10" y="264" width="320" height="42" rx="8" stroke-width="1.5"/><text x="22" y="282">Source note</text><text class="s" x="22" y="298">who collected it, and when</text><rect class="d-rose" x="10" y="314" width="320" height="42" rx="8" stroke-width="1.5"/><text x="22" y="332">Alt text + data table</text><text class="s" x="22" y="348">for people who can’t see it</text></svg>', alt:"A checklist of seven parts of an accessible chart, top to bottom. Statement title (says the point). Subtitle (what, where, when, units). The chart (axes labeled, bars from 0). Labels on the data (instead of a legend). Annotation (the one thing to notice). Source note (who collected it, and when). Alt text and data table (for people who can’t see it).", cap:"The parts of a chart that can stand on its own. Lesson 12 covers the last one."}
    ]},
    {h:"Titles and notes in Python", body:[
      "This function prints a text chart with all its words. Give it a title, a subtitle, the data and a source:",
      {code:['def chart(title, subtitle, data, source):','    print(title)','    print(subtitle)','    for name in data:','        print(name.ljust(8), "#" * (data[name] // 50), data[name])','    print("Source:", source)','','repairs = {"Central": 950, "Harbor": 620, "Hill": 480, "Market": 300}','chart("Repairs", "", repairs, "invented data")'].join("\n"), lang:"py", label:"chart.py", pylab:"pl-hello"},
      {ex:"Repairs\n\nCentral  ################### 950\nHarbor   ############ 620\nHill     ######### 480\nMarket   ###### 300\nSource: invented data", label:"What it prints", mono:true},
      "The empty line under the title is the empty subtitle, `\"\"`. Each `#` stands for 50 repairs.",
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      "Tap **Try in Python Lab** above `chart.py` and run it. “Repairs” is a label, not a point, and the subtitle is empty. Change the last line so that it gives a statement title and a subtitle. For example:",
      {code:'chart("Central fixed more bikes than any other workshop", "Bike repairs in March 2026, four workshops", repairs, "invented data")', lang:"py", label:"A new last line"},
      "Run it. Expected: your two titles on the first two lines, then the same bars and source.",
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "Write your own statement title for the same data, one that is true of the chart. Is Central’s number more than Market’s three times over? Check before you write it: 950 ÷ 300 ≈ 3.2. So “Central fixed more than three times as many bikes as Market” is true. Run your version and read it as a busy reader would.",
      {h:"Your turn 3 · works on a phone · about 6 minutes"},
      "Now add an annotation: a note next to the biggest bar. This version of `chart.py` builds each bar as a line of text first, so it can add a note to it. It also has the title from Your turn 1. Changing the indented lines yourself is fiddly on a phone, so tap **Try in Python Lab** above it instead of typing:",
      {code:['def chart(title, subtitle, data, source):','    print(title)','    print(subtitle)','    for name in data:','        line = name.ljust(8) + " " + "#" * (data[name] // 50) + " " + str(data[name])','        if data[name] == max(data.values()):','            line = line + " <- busiest"','        print(line)','    print("Source:", source)','','repairs = {"Central": 950, "Harbor": 620, "Hill": 480, "Market": 300}','chart("Central fixed more bikes than any other workshop", "Bike repairs in March 2026, four workshops", repairs, "invented data")'].join("\n"), lang:"py", label:"chart2.py", pylab:"pl-hello"},
      {ol:[
        "The `line = …` line builds the same bar as before, as one piece of text. `str()` turns the number into text, so it can be joined to the bar with `+`.",
        "`max(data.values())` is the biggest number in the data, 950. The `if` line asks: is this workshop’s number the biggest?",
        "If it is, `line = line + \" <- busiest\"` adds the note to the end of that bar. Then `print(line)` prints the bar, with or without the note."
      ]},
      "Run it. Expected:",
      {ex:"Central fixed more bikes than any other workshop\nBike repairs in March 2026, four workshops\nCentral  ################### 950 <- busiest\nHarbor   ############ 620\nHill     ######### 480\nMarket   ###### 300\nSource: invented data", label:"Expected output", mono:true},
      "Now point the note at the smallest bar. Make two small changes: change `max` to `min`, and change `busiest` to `quietest`. Run it again. Expected: the note has moved to the last bar, `Market   ###### 300 <- quietest`."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“The chart speaks for itself.”** It speaks much more clearly with a title that says the point.",
        "**“A statement title is biased.”** It is honest as long as the chart supports it. Hedge it when the data are uncertain.",
        "**“More annotation is more helpful.”** One to three well-placed notes beat a crowded chart.",
        "**“The source note is optional.”** Without it, readers can’t check or trust the numbers."
      ]}
    ]}
   ],
   try:[
    {id:"t3u4-l5-x1", after:0, type:"mcq", q:"Sione’s chart shows that, of five food banks, the one in Eastgate handed out the most parcels every month of 2025. Which main title is best?", options:[
      {t:"Eastgate handed out the most parcels every month in 2025", ok:true, why:"A statement title: it says the point, and the chart supports it. The subtitle can then give “Parcels per month, five food banks, 2025”."},
      {t:"Food bank parcels", why:"A label, not a point. Readers must work out the message themselves."},
      {t:"This chart shows parcels handed out by five food banks", why:"Wilke advises against starting with “This figure shows”: it describes the chart instead of saying what it shows."},
      {t:"Eastgate’s food bank is the best run", why:"The chart shows parcels handed out, not how well a food bank is run. A statement title must be supported by the data."}
    ]},
    {id:"t3u4-l5-x6", after:0, type:"mcq", q:"Hana’s chart shows that towns with more cycle lanes also have fewer car journeys per person. Her draft title is “Cycle lanes cut car use”. What’s the problem?", options:[
      {t:"It claims cause, but the chart shows only that the two go together", ok:true, why:"A title like “Towns with more cycle lanes have fewer car journeys” is supported. A claim of cause needs more evidence, such as a before-and-after study."},
      {t:"Titles should never contain a claim about what the data show", why:"Statement titles are recommended. The claim just has to be one the chart supports."},
      {t:"The title is too short", why:"Short is good. The issue is that it claims cause."},
      {t:"It should start with “This chart shows”", why:"Wilke advises against that opening."}
    ]},
    {id:"t3u4-l5-x2", after:2, type:"sort", q:"Where does each piece of text belong?", buckets:["Main title","Subtitle","Note under the chart"], items:[
      {t:"Rents rose fastest in the northern districts", b:0, why:"States the point: that’s the main title."},
      {t:"Median monthly rent, euros, by district, 2020–2025", b:1, why:"What, where, when and units: the subtitle."},
      {t:"Source: city housing survey, published March 2026", b:2, why:"Source details go in a note below the chart."},
      {t:"2021 excludes one district because of a survey error", b:2, why:"A method note: important, but not the headline."},
      {t:"Weekend visitors, thousands, three parks, March–August", b:1, why:"Describes the data, units, place and period."},
      {t:"Weekend visits to Riverside rose by about half between March and August", b:0, why:"A clear claim the data support: 5.2 to 7.9 thousand is a rise of about 52%."}
    ]},
    {id:"t3u4-l5-x9", after:2, type:"mcq", q:"A chart shows each district’s change in the share of homes with solar panels, from 12% to 18% in one district. How should the value axis be titled?", options:[
      {t:"“Change in share of homes (percentage points)”", ok:true, why:"12% to 18% is a change of 6 percentage points (a 50% rise). The axis title must say which kind of change it shows."},
      {t:"“Change (%)”", why:"Readers can’t tell whether 6 means 6 percentage points or a 6% rise. Say which."},
      {t:"“Solar”", why:"That names the topic but gives no measure or units."},
      {t:"No title: the numbers explain themselves", why:"With numbers, give the units. Here the units are the whole question."}
    ]},
    {id:"t3u4-l5-x8", after:2, type:"explain", q:"A chart of the share of buses running on time each month in 2025 is titled “Bus punctuality”. Punctuality rose after a new schedule in April. Explain why the title is weak and what a better title and subtitle would do.", model:"“Bus punctuality” only names the topic, so readers, especially busy ones, must work out the point for themselves. A statement title says what to see, for example “More buses ran on time after the April schedule change”, and it must be true of the chart. A subtitle then gives the details: what was measured, where, when and in what units, such as “Share of buses within 5 minutes of schedule, by month, 2025”. Both belong in the page text too, not only inside the image.", points:["Says the title names the topic but not the point", "Gives a statement title that says what readers should see", "Says the subtitle gives what, where, when and units", "Notes that the title must be supported by the chart (or should be in the text, not only the image)"]}
   ],
   apply:{intro:"Finish one chart properly with titles and notes. Use a chart from earlier lessons, or the library data: January to December 2025 visits (thousands) 4.2, 4.4, 4.6, 4.5, 4.8, 2.9, 1.6, 4.9, 5.4, 5.6, 5.8, 6.1. The task **needs a computer** for full control of titles; the phone apps have fewer settings. **Phone only?** Use `chart2.py` from Your turn 3 (its **Try in Python Lab** button). Replace the `repairs = {…}` line with the library data as whole numbers of hundreds: `repairs = {\"Jan\": 42, \"Feb\": 44, \"Mar\": 46, \"Apr\": 45, \"May\": 48, \"Jun\": 29, \"Jul\": 16, \"Aug\": 49, \"Sep\": 54, \"Oct\": 56, \"Nov\": 58, \"Dec\": 61}`. Change `// 50` to `// 4` so the bars fit on a phone. To put the note on the summer closure, change `max` to `min` and `busiest` to `summer closure`. Then change the last line: a statement title, a subtitle with the units (“hundreds”) and a source. Expected: 12 bars, with `<- summer closure` after Jul’s bar of 16.", tasks:[
     {t:"Give a chart a statement title, a subtitle and axis titles (needs a computer, about 15 minutes)", app:{
       ms:["Click the chart, click the **Chart Elements** button (+) and check **Chart Title** and **Axis Titles**. (On a Mac or in Excel for the web, use **Chart Design → Add Chart Element**, or the **Chart** tab.)","Click the title and type your statement title. Excel has no separate subtitle box, so put the subtitle on a second line or in the document text above the chart.","Click each axis title and type what it shows with units, such as “Visits (thousands)”.","Type the source note in the document under the chart, or in a text box."],
       google:["Double-click the chart and open **Customize → Chart & axis titles**.","Choose **Chart title** from the drop-down and type your statement title; then choose **Chart subtitle** and type the subtitle.","Choose **Vertical axis title** and type what it shows with units.","Type the source note in a cell under the chart, or in the document you paste it into."],
       libre:["Double-click the chart to edit it and choose **Insert → Titles**.","Type your statement title in **Title** and the subtitle in **Subtitle**.","Type the axis titles in **Y axis** (and **X axis** if needed), then click **OK**.","Type the source note in a cell under the chart."],
       apple:["Select the chart, open the **Format** sidebar and click **Chart**. Check **Title**, then double-click the title on the chart and type your statement title.","Click **Axis**, choose **Value** and check **Axis Name**; double-click the name on the chart and type it with units.","Put the subtitle and source note in text boxes above and below the chart, or in the document."]
     }, appNote:"Phone only? Use `chart2.py` from Your turn 3 (its **Try in Python Lab** button). Replace the `repairs = {…}` line with the library data as whole numbers of hundreds: `repairs = {\"Jan\": 42, \"Feb\": 44, \"Mar\": 46, \"Apr\": 45, \"May\": 48, \"Jun\": 29, \"Jul\": 16, \"Aug\": 49, \"Sep\": 54, \"Oct\": 56, \"Nov\": 58, \"Dec\": 61}`. Change `// 50` to `// 4` so the bars fit on a phone. To put the note on the summer closure, change `max` to `min` and `busiest` to `summer closure`. Then change the last line: a statement title, a subtitle with the units (“hundreds”) and a source. Expected: 12 bars, with `<- summer closure` after Jul’s bar of 16."}
   ], proof:"One chart with a statement title, a subtitle, labeled axes with units, one to three annotations and a source note (or the Python version)."},
   read:[
     {book:"wilke", where:"Chapter 22, “Titles, captions, and tables” (Section 22.1 “Figure titles and captions”)"},
     {book:"wilke", where:"Chapter 29, “Telling a story and making a point” (Sections 29.2 “Make a figure for the generals” and 29.3 “Build up towards complex figures”)"}
   ]
  },
  /* ===================== LESSON 12 · Alt text, tables and the right tool ===================== */
  {id:"t3u4-l12", title:"Alt text, tables and the right tool", minutes:85,
   hook:{q:"A guess before you start. A report’s chart is an image, and its title and key numbers appear only inside the picture. Who can’t get the message?", options:["Nobody: everyone can see images","People using a screen reader, which reads text aloud but can’t read words inside an image","Only people on old computers","Only people who print the report"], answer:1, reveal:"**People using a screen reader**, and anyone whose image doesn’t load. Words inside a picture can’t be read aloud, searched or made bigger. This lesson shows how to give every chart a text version: alt text and a data table. It ends with how to choose a tool, and a checklist for the whole unit."},
   goals:[
     "Write short alt text for a chart and give the detail in a data table",
     "Generate alt text and a table from data in Python, and check what the code wrote",
     "Lay out a table so numbers are easy to compare",
     "Choose a free charting tool, knowing its limits and what it does with your data"
   ],
   learn:[
    {h:"Charts for people who can’t see them", body:[
      {lead:"Some readers can’t see your chart: they use a screen reader, or the image doesn’t load. They need the same message in text."},
      "**Time for this lesson:** about 15 minutes of reading and about 70 minutes of practice. The practice is three Your turn tasks in the Python Lab, the Try questions, the check questions and an Apply task. Everything **works on a phone** except one optional Apply task.",
      "Digital Foundations covered [[alt-text|alt text]] for images ({{alt-text}}): a short text description that a **screen reader** reads aloud. A screen reader is an app that reads the screen aloud for people who are blind or have low vision. Charts need a little more than a photo does:",
      {list:[
        "**Short alt text**: the chart type, what it shows, and the main message with key numbers, in one to three sentences.",
        "**The detail somewhere else**: a data table next to the chart, a file to download, or a longer description in the text. UK government guidance says that if you expect sighted readers to read values from the chart, you should give a table.",
        "**Never put the only copy of the title or key numbers inside the image.** Text in an image can’t be resized, searched or read aloud. Put titles in the page text too (Lesson 11).",
        "**Readable text**: Wilke’s advice is that axis labels are usually too small, because most software has poor defaults. Look at your chart at the size readers will see it, on a phone too.",
        "**Color and contrast**: Lesson 8’s rules, including never using color as the only clue."
      ]},
      {ex:"Line chart of library visits per month in 2025, in thousands. Visits rose from 4.2 in January to 4.8 in May, fell to 2.9 in June and 1.6 in July while the library was closed for repairs, then recovered to 4.9 in August and climbed to a year high of 6.1 in December.", label:"Worked example: alt text for the annotated chart in Lesson 11"},
      "Notice what it leaves out: the colors, the fonts and “an image of”. A screen reader already announces that it is an image."
    ]},
    {h:"Alt text from code", body:[
      "When a chart is made from data, its alt text can be too. Then, when the data change, you rebuild both, and they always match. A chart (or a text) that can be rebuilt the same way from its data is called **reproducible**.",
      {code:['visits = {"Harbor": 18200, "Science": 9100, "Art": 7400, "Rail": 5300}','top = max(visits, key=visits.get)','order = sorted(visits, key=visits.get, reverse=True)','second = order[1]','print(f"Bar chart of visitors to {len(visits)} museums in 2025.")','print(f"{top} had the most, {visits[top]:,}, about {round(visits[top] / visits[second], 1)} times as many as {second} ({visits[second]:,}).")','print("Full figures are in the table below.")'].join("\n"), lang:"py", label:"alt.py", pylab:"pl-hello"},
      {ex:"Bar chart of visitors to 4 museums in 2025.\nHarbor had the most, 18,200, about 2.0 times as many as Science (9,100).\nFull figures are in the table below.", label:"What it prints", mono:true},
      {list:[
        "`max(visits, key=visits.get)` gives the name with the biggest number. `sorted(…, reverse=True)` lists the names from biggest to smallest (Lesson 1), and `order[1]` is the second one.",
        "`f\"…\"` is an **f-string**: Python puts the value of each `{…}` into the text. `{len(visits)}` becomes 4.",
        "`{visits[top]:,}` adds a thousands separator, so 18200 prints as 18,200."
      ]},
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "Tap **Try in Python Lab** above `alt.py` and run it. Compare the output with the expected text above.",
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "The Science museum had a big exhibition. In the first line, change `\"Science\": 9100` to `\"Science\": 19500` and run it again. Expected:",
      {ex:"Bar chart of visitors to 4 museums in 2025.\nScience had the most, 19,500, about 1.1 times as many as Harbor (18,200).\nFull figures are in the table below.", label:"Expected output", mono:true},
      "The text rebuilt itself: a new leader, a new second place, a new ratio. But read it as a human would. “About 1.1 times as many” is correct but clumsy; “slightly more than Harbor” reads better. Code saves work, but always read what it wrote before you publish it."
    ]},
    {h:"Tables: when exact values matter", body:[
      "Sometimes a table beats a chart, especially when readers need exact values. And a table is the best text version of a chart. Wilke’s table rules:",
      {list:[
        "No vertical lines, and no lines between data rows (light shading of every other row is fine).",
        "Text is left-aligned. Numbers are **right-aligned**, with the same number of decimal places, so the ones, tens and hundreds line up.",
        "A table’s caption goes **above** it. (A figure’s caption goes below.)"
      ]},
      {h:"Your turn 3 · works on a phone · about 8 minutes"},
      "Print the museum data as a table. Press **Clear** and type this program. The Lab indents the last line for you after the colon at the end of the `for` line.",
      {code:['visits = {"Harbor": 18200, "Science": 9100, "Art": 7400, "Rail": 5300}','print("Museum".ljust(8), "Visitors".rjust(8))','for name in visits:','    print(name.ljust(8), f"{visits[name]:,}".rjust(8))'].join("\n"), lang:"py", label:"Type this: table.py"},
      "`.ljust(8)` pads text on the right, so the names line up on the left. `.rjust(8)` pads on the left, so the numbers line up on the right. Run it. Expected:",
      {ex:"Museum   Visitors\nHarbor     18,200\nScience     9,100\nArt         7,400\nRail        5,300", label:"Expected output", mono:true},
      "In the last line, change `rjust` to `ljust` and run it once more. The numbers then line up on the left, and 18,200 and 9,100 become harder to compare."
    ]},
    {h:"Choosing a tool", body:[
      "Spreadsheets (Excel, Google Sheets, LibreOffice Calc, Numbers) make bar, line, scatter and pie charts in seconds from a tidy table, and they update the charts when the data change. The settings this unit used are all there on a computer, though the names differ:",
      {table:[
        ["Setting","Where to look"],
        ["Axis start and end","The value axis’s format options: minimum and maximum"],
        ["Log scale","The same axis options: a logarithmic or log-scale box"],
        ["Error bars","Chart elements or series options; use custom values"],
        ["Colors","Each series’ fill or line color; type a hex code"],
        ["Titles and axis titles","Chart elements, or the chart editor’s titles section"],
        ["Alt text","The chart’s right-click or ⋮ menu"]
      ]},
      "Spreadsheets are weaker at small multiples (each panel needs its axes set by hand), labels at the ends of lines, and one style across many charts. Several free online tools make clean charts with less effort. Plans change often, so check the current terms before you rely on one. As this unit was written in late 2026:",
      {table:[
        ["Tool","Free option","Watch out for"],
        ["Datawrapper","Charts, maps and tables; an alt-text field and a color-blind check","Free charts show “Created with Datawrapper”; PNG image export only (no SVG or PDF)"],
        ["Flourish","Many templates; strong on interactive and animated charts","What you publish on the free plan is public"],
        ["RAWGraphs","Free and open source; runs in your browser without sending your data away","Fewer reading aids built in"],
        ["Python or R","Free, and reproducible: the chart is rebuilt from code","Takes learning; Units 8 and 9 of this track teach R"]
      ]},
      "Wilke’s chapter on software makes points that outlast any product. Prefer tools that make figures reproducible. Separate exploring (quick, rough charts for yourself) from presenting (careful charts for others). And the best tool is the one that lets you make the figures you need.",
      {warn:"Uploading data to an online tool shares it with that company. Don’t upload personal or confidential data unless you are allowed to. A spreadsheet on your own device, or a tool that works only in your browser, is safer for sensitive data."}
    ]},
    {h:"A final checklist", body:[
      "Use this list on every chart you make or read:",
      {ol:[
        "**Question → chart**: the chart family fits the question (Lessons 1 to 4).",
        "**Axes**: bars and areas from zero; other ranges labeled; log scales named; no dual axes (Lessons 5 and 6).",
        "**Color**: a clear job, few groups, color-blind safe, enough contrast, not the only clue (Lessons 7 and 8).",
        "**No tricks**: areas, 3D, time window, running totals, totals against rates, shared scales (Lesson 9).",
        "**Uncertainty** shown where it exists, and labeled (Lesson 10).",
        "**Words**: a statement title, a subtitle with what, where and when, one to three annotations, units, a source (Lesson 11).",
        "**Access**: alt text, a data table, text readable at phone size (this lesson)."
      ]},
      {h:"Common misconceptions"},
      {list:[
        "**“Alt text should describe every bar.”** Give the message and key numbers; put the full detail in a table.",
        "**“Alt text should describe the colors.”** Only when a color carries meaning that the text doesn’t give.",
        "**“A free plan is free forever.”** Terms and limits change; check before you build your work on one.",
        "**“Code-made text is always right.”** It follows the data, but a person still has to read it."
      ]}
    ]}
   ],
   try:[
    {id:"t3u4-l5-x3", after:0, type:"spot", q:"Lucía wrote this alt text for a bar chart of 2025 book loans at five branches. Tap each part that should be changed.", ask:"should be changed", parts:[
      {t:"Image of a chart.", flag:true, why:"Screen readers already announce an image. Start with what kind of chart it is and what it shows."},
      " ", {t:"Bar chart of book loans at five library branches in 2025.", flag:false, why:"Good: chart type, subject and period."},
      " ", {t:"Central lent the most, 12,400, about twice as many as the next branch, Harbor (6,100).", flag:false, why:"Good: the main message with key numbers."},
      " ", {t:"The bars are purple and the background is cream.", flag:true, why:"Colors don’t help a reader understand the data unless they carry meaning."},
      " ", {t:"See the chart for the other numbers.", flag:true, why:"The reader can’t see the chart. Point to a data table instead: “Full figures are in the table below.”"}
    ]},
    {id:"t3u4-l5-x7", after:2, type:"mcq", q:"Dmitri is putting a small table of exact values under his chart. Which layout follows Wilke’s table rules?", options:[
      {t:"No vertical lines, numbers right-aligned, caption above", ok:true, why:"Numbers also share the same decimal places, and text is left-aligned. These are Wilke’s rules: fewer lines, aligned numbers, and table captions above (figure captions go below)."},
      {t:"A grid of lines around every cell, with everything centered", why:"Lines between every cell add clutter, and centered numbers are hard to compare digit by digit."},
      {t:"Numbers left-aligned so they line up with the text", why:"Right-aligned numbers with equal decimals let place values line up."},
      {t:"Caption below the table, as for figures", why:"Tables are read top to bottom like text, so their captions go above."}
    ]},
    {id:"t3u4-l5-x5", after:3, type:"match", q:"Match each situation with the tool that fits best.", pairs:[
      ["A staff survey with names and comments that must stay private","A spreadsheet on your own device","The data never leave your computer."],
      ["A quick, clean chart for a public web page, with a color-blind check","Datawrapper (free plan)","Free charts are published with an attribution; it checks palettes for color-blind readers."],
      ["An animated chart for a public presentation","Flourish (free plan)","Strong on interactive and animated templates; free projects are public when published."],
      ["An unusual chart type, made without sending the data to a server","RAWGraphs","Runs in the browser and keeps the data on your device."],
      ["Forty charts that must be rebuilt every month when new data arrive","Python or R code","Code rebuilds every chart the same way each time."]
    ]},
    {id:"t3u4-l5-x4", after:4, type:"order", q:"Put these steps for making an accessible chart for a report in a sensible order.", items:[
      {t:"Write the question and choose the chart type", why:"The chart has to answer the right question first."},
      {t:"Make the chart, with axes and colors set honestly", why:"Baselines, scales and color come next."},
      {t:"Add the statement title, subtitle, direct labels, annotations and source note", why:"Once the chart is right, the words say the point and guide the eye to it. Put the titles in the document text, where screen readers and search can use them."},
      {t:"Check it at phone size, in grayscale and with a contrast checker, and fix what fails", why:"Test what readers will actually see while you can still change the chart."},
      {t:"Once the chart is final, write the alt text and add the data table", why:"Written last, so they describe exactly what the finished chart shows and says."}
    ]}
   ],
   apply:{intro:"Finish one chart for every reader. The first task **works on a phone**; the second is optional and easier on a computer.", tasks:[
     {t:"Write alt text and a data table for one chart (works on a phone, about 20 minutes)", how:["Pick a chart you made in this unit, or the library data from Lesson 11.","Write alt text in one to three sentences: chart type, what it shows, the main message and key numbers. Use the worked example as a model.","Make a data table of the values, with numbers right-aligned. In Python, change the data in `table.py`; in a spreadsheet, set the number column to align right.","If your app has an alt-text field, attach the alt text there too: in Excel, right-click the chart and choose **View Alt Text** (some versions say **Edit Alt Text**); in Google Sheets on a computer, open the chart’s ⋮ menu and choose **Alt text**; in LibreOffice Calc, right-click the chart and choose **Description…** (newer versions may call it **Alt Text**). Otherwise, put it in the document next to the chart."], write:"Your alt text."},
     {t:"Optional: try a free chart tool (easier on a computer, about 20 minutes)", how:["Open Datawrapper, Flourish or RAWGraphs in a browser. They work best on a larger screen; on a phone, read along instead.","Paste a small table of data that isn’t private and choose a chart type. Add a statement title, a subtitle, a source note and alt text where the tool has fields for them.","Look for the tool’s color-blind or accessibility checks, and its export or publish options. Before publishing, check what the free plan makes public.","Compare the result with your spreadsheet chart: what was easier, and what was missing?"], write:"Which tool would you use next time, and why?"}
   ], proof:"Alt text and a data table for one of your charts, and optionally the same chart made in a free online tool."},
   read:[
     {book:"wilke", where:"Chapter 22, “Titles, captions, and tables” (Section 22.3 “Tables”), and Chapter 24, “Use larger axis labels”"},
     {book:"wilke", where:"Chapter 28, “Choosing the right visualization software”", note:"Wilke discusses principles rather than particular products: reproducibility, exploring versus presenting, and separating content from design."}
   ]
  }
  ],
  checkpoint:["t3u4-q02","t3u4-q05","t3u4-q04","t3u4-q08","t3u4-q10","t3u4-q13","t3u4-q19","t3u4-q22","t3u4-q27","t3u4-q30","t3u4-q35","t3u4-q38"],
  cpBank:[
   {id:"t3u4-cp01", lesson:"t3u4-l7", level:1, q:"Lena has 300 delivery times from a bike courier service. She wants to show whether most deliveries are quick with a long tail of slow ones. Which chart fits best?", options:[
     {t:"A pie chart with one slice per delivery time", why:"A pie shows parts of one whole and fails with many slices. It can’t show how values spread along a scale."},
     {t:"A histogram of the delivery times", ok:true, why:"A histogram answers “how are the values spread out?”: where most sit and how long the tail is. Try a few bin widths."},
     {t:"A line chart joining the 300 times in the order recorded", why:"A line suggests change over an ordered axis. It wouldn’t show the shape of the spread."},
     {t:"A bar chart with one bar per delivery", why:"300 bars show amounts per delivery, not the distribution. A histogram groups values into bins to show the shape."}]},
   {id:"t3u4-cp02", lesson:"t3u4-l1", level:1, q:"A charity wants readers to compare, for each of four regions, the money raised in 2024 with the money raised in 2025. Which chart suits this best?", options:[
     {t:"Stacked bars, one stack per region", why:"In a stack only the bottom segment is on the baseline, so the year on top is hard to compare. Stacks suit totals."},
     {t:"One pie per region, split into 2024 and 2025", why:"Two years aren’t parts of one whole, and angles are judged less accurately than bar ends."},
     {t:"Grouped bars: two bars side by side for each region", ok:true, why:"Side-by-side bars share one baseline, so the two years can be compared within each region by length."},
     {t:"A line joining the four regions, one line per year", why:"Regions have no natural order, so a line between them invents a trend that isn’t there."}]},
   {id:"t3u4-cp03", lesson:"t3u4-l2", level:2, q:"Six schools’ pass rates range from 84% to 91%. Bars from zero look almost identical. A colleague suggests starting the bar axis at 80%. What is the most honest option?", options:[
     {t:"Start the bars at 80%: it shows the differences clearly", why:"Bar length would then show “distance above 80”, so a school at 88% would look twice as good as one at 84%."},
     {t:"Keep bars from zero; small differences don’t matter", why:"Sometimes the differences are the story. A different chart can show them honestly."},
     {t:"Use a 3D bar chart so the differences stand out", why:"3D distorts lengths and doesn’t fix the baseline problem. Flat charts are read more accurately."},
     {t:"Use a sorted dot plot on an axis labeled from 80%", ok:true, why:"Dots show values by position only, so the axis can start near the data, as long as the start is clearly labeled."}]},
   {id:"t3u4-cp04", lesson:"t3u4-l9", level:2, q:"On a log axis, the gridlines 1, 10, 100 and 1,000 are equally spaced, 2 cm apart. How far above the point for 50 is the point for 5,000?", options:[
     {t:"2 cm", why:"One step is ×10. From 50 to 5,000 is ×100, which is two steps."},
     {t:"4 cm", ok:true, why:"5,000 ÷ 50 = 100 = 10 × 10, so two steps of ×10: 2 × 2 cm = 4 cm. The same ratio is the same distance anywhere."},
     {t:"6 cm", why:"Three steps would be ×1,000, which would take 50 to 50,000, not 5,000."},
     {t:"It can’t be found, because 50 and 5,000 aren’t on gridlines", why:"On a log scale, distance depends only on the ratio. Any ×100 covers two gridline steps, wherever it starts."}]},
   {id:"t3u4-cp05", lesson:"t3u4-l9", level:3, q:"Over a year, a club’s members rose from 250 to 300 and its donations from 8,000 to 12,000. A dual-axis chart shows the lines crossing in May. Which replacement is fairest, and what does it show?", options:[
     {t:"Both indexed to 100 at the start: members end at 120, donations 150", ok:true, why:"300 ÷ 250 × 100 = 120 and 12,000 ÷ 8,000 × 100 = 150. On one honest axis, donations grew faster (50% against 20%)."},
     {t:"Keep the dual axis: the May crossing shows donations overtook members", why:"Members and money can’t overtake each other. The crossing point is set by the two axis ranges the designer chose."},
     {t:"Both indexed to 100: members end at 300, donations at 12,000", why:"Those are the raw values. An index divides by the starting value and multiplies by 100."},
     {t:"Both on one axis from 0 to 12,000, unindexed", why:"Members (250 to 300) would be a flat line at the bottom. Different units need indexing or separate panels."}]},
   {id:"t3u4-cp06", lesson:"t3u4-l4", level:2, q:"Tariq is mapping reported bike thefts by neighborhood. Neighborhoods differ a lot in population. What should he map, and with which kind of palette?", options:[
     {t:"Total thefts, with a rainbow palette to show detail", why:"Totals mostly show where people live, and a rainbow’s uneven lightness creates false boundaries."},
     {t:"Thefts per 1,000 residents, with a diverging palette centered on zero", why:"The rate is right, but a diverging scale needs a meaningful midpoint. Theft rates run from fewer to more, and none is below zero."},
     {t:"Thefts per 1,000 residents, with a sequential palette", ok:true, why:"A rate makes neighborhoods comparable, and a light-to-dark scale shows fewer to more."},
     {t:"Total thefts, with a qualitative palette of different hues", why:"Totals mislead on maps, and different hues suggest unordered groups, not amounts."}]},
   {id:"t3u4-cp07", lesson:"t3u4-l10", level:3, q:"On a near-black background, Okabe–Ito blue has a contrast of about 3.6:1. Pablo uses it for chart lines and for the small axis labels. Which statement is correct under WCAG 2.2?", options:[
     {t:"Both pass, because Okabe–Ito is a color-blind-safe palette", why:"Color-blind safety and contrast are different tests. Contrast depends on the background, and text has a higher bar."},
     {t:"The lines pass (3:1 needed), but the small labels fail (4.5:1 needed)", ok:true, why:"Graphical objects need at least 3:1; normal-size text needs 4.5:1. 3.6:1 is enough for lines only."},
     {t:"Both fail, because everything on a chart needs 4.5:1", why:"The 4.5:1 level is for text. Lines, bars and slices need at least 3:1."},
     {t:"The labels pass but the lines fail, because lines are thinner", why:"It’s the other way round: text needs the higher ratio (4.5:1), lines need 3:1."}]},
   {id:"t3u4-cp08", lesson:"t3u4-l12", level:2, q:"Raúl’s report includes a chart image whose title and key numbers appear only inside the picture. What change helps screen-reader users most?", options:[
     {t:"Make the text inside the image bigger, bolder and higher in contrast", why:"Bigger text still can’t be read aloud, searched or resized. It needs to be real text outside the image."},
     {t:"Put the title in page text, plus short alt text and a data table", ok:true, why:"Text in the page can be read aloud and searched. Alt text gives the message; a table gives the detail."},
     {t:"Add more colors so the lines are easier to tell apart", why:"Color doesn’t help someone who can’t see the image. They need a text alternative."},
     {t:"Write alt text that lists every single value in the chart", why:"Alt text should give the type, what it shows and the main message. Full detail belongs in a table."}]},
   {id:"t3u4-cp09", lesson:"t3u4-l4", level:2, q:"An infographic shows a club with 4,000 members as a circle of radius 10 mm. What radius shows a club with 9,000 members honestly, and is this the best encoding?", options:[
     {t:"22.5 mm; circles are as easy to compare as bars", why:"Multiplying the radius by 2.25 multiplies the area by about 5. And areas are judged less accurately than lengths."},
     {t:"15 mm; circles are as easy to compare as bars", why:"15 mm is right, but areas are read less accurately than lengths, so bars or dots would be better."},
     {t:"22.5 mm; though bars would be compared more accurately", why:"Bars would be better, but 22.5 mm scales the radius, not the area. The area would be about 5 times bigger, not 2.25."},
     {t:"15 mm; though bars would be compared more accurately", ok:true, why:"Radius × √(9,000 ÷ 4,000) = 10 × 1.5 = 15 mm. Even honest areas are harder to compare than bar lengths."}]},
   {id:"t3u4-cp10", lesson:"t3u4-l11", level:3, q:"A study of 64 people reports a mean of 120 with a standard deviation of 16. Its chart shows an error bar from 104 to 136. What does that bar show?", options:[
     {t:"The 95% confidence interval for the mean", why:"SE = 16 ÷ √64 = 2, so a 95% interval is about 120 ± 4: 116 to 124. The bar is far wider."},
     {t:"Mean ± 1 standard error", why:"± 1 SE would be 118 to 122. The bar is 8 times as long as that (√64 = 8)."},
     {t:"Mean ± 1 standard deviation, describing how individuals vary", ok:true, why:"120 ± 16 = 104 to 136. An SD bar describes the spread of people, not how precisely the mean is known."},
     {t:"The lowest and highest values in the sample", why:"Error bars usually show an SD, SE or interval. Here 120 ± 16 matches the SD exactly; the caption should say so."}]},
   {id:"t3u4-cp11", lesson:"t3u4-l4", level:1, q:"A fundraiser’s chart shows a running total of donations: 120, 210, 270 and 300 over four months. Which title describes what happened?", options:[
     {t:"Donations keep growing, rising every month", why:"The running total rises, but a total of positive amounts can only rise. Each month’s amount is the gap between totals: 120, 90, 60, 30."},
     {t:"Donations held steady at about 75 a month", why:"75 is the average (300 ÷ 4), but the monthly amounts were 120, 90, 60 and 30: far from steady."},
     {t:"Each month raised less: 120, 90, 60, then 30", ok:true, why:"Subtract each total from the next: 210 − 120 = 90, 270 − 210 = 60, 300 − 270 = 30. A cumulative line hides the slowdown."},
     {t:"Monthly donations rose 150%, from 120 to 300", why:"300 is the four-month total, not a month’s donations. The months themselves fell from 120 to 30."}]},
   {id:"t3u4-cp12", lesson:"t3u4-l5", level:3, q:"A chart shows a poll: 48% back Plan A and 51% back Plan B. Each figure has a margin of error of about 3 points. Which main title is most honest?", options:[
     {t:"Plan B has a clear lead over Plan A", why:"A 3-point gap with ±3 margins on each figure isn’t a clear lead. The title must be true of the chart, uncertainty included."},
     {t:"Plan B wins majority support", why:"51% ± 3 could be below 50%. A statement title shouldn’t claim more than the data can bear."},
     {t:"Figure 1: poll results for Plans A and B", why:"A label, not a point. Titles should say what to see; here the point is that the race is close."},
     {t:"Plans A and B are too close to call", ok:true, why:"It states the point, and it fits the uncertainty: the 3-point gap is within the margins of error."}]},
  ],
  codex:[
   {id:"chart-types", title:"Choosing a chart type", aka:["chart directory","bar chart","dot plot","histogram","pie chart","stacked bars","scatterplot","line chart","small multiples","heatmap"], tags:["charts","data","visualization"],
    summary:"Match the chart to the question (amounts, distribution, proportions, relationship, change over time), favoring positions and lengths, which people judge most accurately.",
    levels:{
     starter:[
      "A chart turns numbers into things you can see: positions, lengths, angles, areas, colors. People judge **positions and lengths** most accurately, and **areas and shades** least, so the comparison that matters most should usually be shown by bar ends or dots along one axis.",
      "Start with the question, then pick the family:",
      {list:["**How much in each category?** Bars, sorted by value (or a dot plot when values are close together and far from zero).","**How are values spread?** A histogram; try several bin widths.","**Parts of one whole?** A pie for a few parts or a simple fraction; bars to compare the parts.","**Do two measures go together?** A scatterplot.","**How did it change over time?** A line chart; small multiples for many groups."]},
      "Track 1’s quick version of this table is in {{choosing-charts}}."
     ],
     builder:[
      "Wilke’s textbook describes every chart as **aesthetic mappings**: each variable is mapped to a visual feature (position, length, color, shape). The kind of variable matters. Quantitative values suit positions and lengths; unordered categories suit distinct hues; ordered categories suit light-to-dark shades.",
      "Habits for amounts: sort unordered categories by value; keep natural orders (months, age bands); use horizontal bars for long labels; prefer grouped bars to compare within groups, stacked bars when totals matter (only the bottom segment is on the baseline). For many values, a heatmap shows broad patterns.",
      "For distributions, the bin width changes the picture: too narrow is spiky, too wide hides features. Always try several.",
      "For proportions, Wilke’s comparison: pies show parts of one whole and simple fractions well, and look fine for very small datasets; side-by-side bars are best for comparing parts or many parts; stacked bars suit many wholes or time series. UK government guidance limits pies to five categories or fewer (and value labels to pies of four or fewer).",
      "Two checks before you settle: does the chart answer the question in a sentence a reader could repeat, and would a different family (say, a dot plot instead of bars, or small multiples instead of one crowded chart) answer it faster? If a simple table answers it better, use the table.",
      "For change, only join points with a line when the horizontal axis is ordered (time, dose, age). With many groups, use [[small-multiples|small multiples]] with shared axes, arranged in a meaningful order."
     ],
     pro:[
      "The perception ranking comes from Cleveland and McGill’s 1984 paper in the Journal of the American Statistical Association, which combined their experiments with earlier perception research: position along a common scale was judged best, then position on non-aligned scales, then length, direction and angle, then area, then volume and curvature, then shading and color saturation. Later studies, such as Heer and Bostock’s 2010 online replication, have broadly confirmed the order, though the gaps depend on the task and differ between people.",
      "Two practical consequences. First, stacked bars and stacked areas compare well only for the bottom layer; if a middle layer matters, move it to the bottom or split into panels. Second, encodings by area (bubbles, treemaps, pies) are fine for “roughly how big” but poor for ranking near-equal values.",
      "Wilke’s Chapter 5 (“Directory of visualizations”) is a one-page visual menu by data type: amounts, distributions, proportions, x–y relationships, geospatial data and uncertainty. His storytelling chapter adds design rules for sequences of figures: build up toward complex figures, and use a different type of visualization for each distinct analysis, so readers don’t confuse one chart with another.",
      "Overlapping points in scatterplots need care: Wilke’s Chapter 18 suggests partial transparency, jittering, 2D histograms or contour lines when hundreds of points pile up.",
      "Defaults are not neutral: spreadsheet “recommended charts” are based on the table’s shape, histogram bin rules are generic, and legends are usually sorted alphabetically. A professional workflow writes the question first, tries two candidates, and checks each against “what would a busy reader conclude in five seconds?”"
     ]
    },
    related:["axes-baselines","colour-in-charts","misleading-charts","choosing-charts","distributions"],
    read:[{book:"wilke", where:"Chapter 5, “Directory of visualizations”; Chapters 6, 7 and 10"}],
    sources:[
     {t:"Wilke, Fundamentals of Data Visualization: 5 Directory of visualizations", url:"https://clauswilke.com/dataviz/directory-of-visualizations.html"},
     {t:"Wilke, Fundamentals of Data Visualization: 10 Visualizing proportions", url:"https://clauswilke.com/dataviz/visualizing-proportions.html"},
     {t:"Government Analysis Function: Data visualization: charts", url:"https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/"}
    ], checked:"2026-11"},
   {id:"axes-baselines", title:"Axes and baselines", aka:["proportional ink","zero baseline","truncated axis","does a line chart need zero","dual axes","index to 100"], tags:["charts","axes","honesty"],
    summary:"Bars and filled areas start at zero (proportional ink); lines and dots may start near the data if clearly labeled; avoid dual axes by indexing or splitting.",
    levels:{
     starter:[
      "A bar shows its value by its **length**, so bars must start at zero. If they start higher, a small difference looks huge (Track 1: [[truncated-axis|truncated axis]]).",
      "Lines and dots are different: they show values by **position**, so their axis may start near the data, as long as the axis is clearly labeled. A body temperature chart from 36 °C shows a fever that a chart from 0 °C would flatten.",
      {key:"Length or area? Start at zero. Position only? Choose a range that fits the question, and say what it is."},
      "Charts meant to be compared side by side should use the same axis range; otherwise a small change can look as big as a large one.",
      "Two y axes on one chart (one left, one right) let the designer make any two lines look connected. Index both to 100 instead, or draw two charts."
     ],
     builder:[
      "The rule behind it is the **[[proportional-ink|principle of proportional ink]]** (Bergstrom and West, used by Wilke): the sizes of shaded areas must be proportional to the values they represent. That covers bars, area charts and stacked areas. To show a small change honestly, chart the change itself, as bars from zero.",
      "For line charts, decide by the reader’s question: “how did it change, and when?” suits a range near the data; “how big is the change compared with the total?” needs zero or a percentage-change chart. Don’t shade under a line whose axis doesn’t start at zero; the shading turns it into an area.",
      "For dot plots, the axis can start near the data, which is often why you choose dots over bars.",
      "Charts that will be compared need the same axes; in [[small-multiples|small multiples]], unequal axes make every panel look equally changeable. If unavoidable, say so in the caption.",
      "[[dual-axis|Dual axes]]: UK government guidance doesn’t recommend them because they are easily misinterpreted. Alternatives: an [[index-number|index]] (value ÷ starting value × 100), two aligned panels, or a scatterplot of one against the other."
     ],
     pro:[
      "On a log scale, 1 is the reference point for ratios (no change), and 0 can’t be shown at all. Wilke’s rule: bars on a linear scale represent amounts and start at 0; bars on a log scale represent ratios and start at 1. For amounts on a log axis, use dots, because a log axis has no zero and a bar’s length would depend on an arbitrary start.",
      "Aspect ratio changes perceived slopes. Where both axes share units (this year versus last year), Wilke recommends equal grid spacing on x and y; otherwise choose a shape that doesn’t flatten or exaggerate the change, and keep it constant across charts that will be compared.",
      "Axis breaks: UK guidance says not to break the axis on bar charts, but a broken y-axis on a line chart is acceptable when necessary; make the break obvious.",
      "Dual axes are sometimes defended for two series with a known physical link (for example temperature in °C and °F, which convert exactly). That is really one variable with two labels, and it’s safe because the two scales are fixed by a formula, not chosen. For unrelated units, the relative scaling is a free choice, so any visual correlation can be manufactured.",
      "Automatic axes in spreadsheets choose ranges from the data. Desktop Excel, Google Sheets, LibreOffice Calc and Numbers all let you set the minimum and maximum by hand; check them before publishing."
     ]
    },
    related:["log-scales","misleading-charts","chart-types","misleading-numbers"],
    read:[{book:"wilke", where:"Chapter 17, “The principle of proportional ink”"}],
    sources:[
     {t:"Wilke, Fundamentals of Data Visualization: 17 The principle of proportional ink", url:"https://clauswilke.com/dataviz/proportional-ink.html"},
     {t:"Government Analysis Function: Data visualization: charts", url:"https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/"}
    ], checked:"2026-11"},
   {id:"log-scales", title:"Log scales", aka:["logarithmic scale","log axis","orders of magnitude","exponential growth chart"], tags:["charts","axes","numbers"],
    summary:"On a log scale each equal step multiplies by the same factor, so ratios and steady growth rates are easy to read; it can’t show zero or negative values.",
    levels:{
     starter:[
      "On an ordinary axis each step **adds** the same amount (0, 10, 20, 30). On a [[log-scale|log scale]] each step **multiplies** by the same amount (1, 10, 100, 1,000, or 50, 100, 200, 400).",
      "Use one when numbers range from tiny to huge (towns of 500 and cities of 9 million), or when the question is about growth rates. Something that doubles every month makes a curve that shoots upwards on an ordinary axis, but a straight line on a log axis.",
      "Reading tip: on a log axis, equal distances mean equal ratios. The gap from 100 to 200 is the same as from 1,000 to 2,000, because both are “twice as much”.",
      {warn:"A log scale can’t show zero or negative numbers. And readers may not notice the scale, so say “log scale” in the subtitle."}
     ],
     builder:[
      "Reading positions: if 10, 100 and 1,000 are 3 cm apart, 100 to 10,000 is 6 cm (two steps of ×10). The point halfway between 10 and 100 is about 31.6, not 55, because 3.16 × 3.16 ≈ 10. A ratio of 2 and a ratio of 0.5 sit the same distance either side of 1.",
      "Wilke’s reasons to use a log scale: data spanning several orders of magnitude, and ratios (which should generally be shown on a log scale, so that ×2 and ÷2 look symmetric). Steady percentage growth becomes a straight line, so changes in the growth rate show up as bends.",
      "Label the axis with the original values (100, 1,000) and the variable name, not “log(x)”. If you plot numbers that were already log-transformed, state the base (10 or e).",
      "Log scales are common for virus case counts, earthquake energy, sound levels, prices over long periods and city sizes. In each case the interesting question is “how many times bigger?” rather than “how much more?”.",
      "Spreadsheets: desktop Excel’s **Format Axis → Logarithmic scale** (its help notes it can’t be used for zero or negative values); Google Sheets’ **Customize → Vertical axis → Log scale**; LibreOffice Calc’s **Format Axis → Scale → Logarithmic scale**; Numbers’ **Axis → Value → Axis Scale**, set to Logarithmic."
     ],
     pro:[
      "Zero lies infinitely far down a log axis (log 0 = −∞), so zeros are dropped or cause errors. Options: keep a linear axis; use a square-root scale, which allows 0 but has no simple step rule and awkward check positions (Wilke discusses both drawbacks); or show zero values separately and say so. Adding a constant before logging (log(x + 1)) is common in analysis but must be stated, because it changes the meaning of the axis.",
      "Bars on a log axis represent ratios and should start at 1, growing up for values above 1 and down below 1. For amounts, dots are better.",
      "Communication risk: readers unused to log scales can misjudge growth badly, especially comparing absolute differences (the gap between 1,000 and 2,000 looks the same as between 10,000 and 20,000). Countermeasures: label “log scale” in the subtitle; mark one doubling or ×10 step; consider showing a linear version alongside; or chart the growth rate itself.",
      "Choosing a base: base 10 (1, 10, 100) is easiest for orders of magnitude; base 2 (×2 gridlines) makes doubling times readable. The data and the line are identical either way; only the gridlines and labels change.",
      "Gridlines: use round multiples (1, 10, 100) or a fixed factor (×2) and keep them evenly spaced; mixing intermediate checks such as 2 and 5 within each decade is fine if they are labeled."
     ]
    },
    related:["axes-baselines","chart-types"],
    read:[{book:"wilke", where:"Chapter 3, “Coordinate systems and axes”, Section 3.2 “Nonlinear axes”"}],
    sources:[
     {t:"Wilke, Fundamentals of Data Visualization: 3 Coordinate systems and axes", url:"https://clauswilke.com/dataviz/coordinate-systems-axes.html"},
     {t:"Microsoft Support: Change the scale of the vertical (value) axis in a chart", url:"https://support.microsoft.com/en-US/Office/change-the-scale-of-the-vertical-value-axis-in-a-chart"}
    ], checked:"2026-11"},
   {id:"colour-in-charts", title:"Color in charts", aka:["color in charts","color palette","color blindness","color-vision deficiency","Okabe-Ito","viridis","contrast for charts","redundant coding"], tags:["charts","color","accessibility"],
    summary:"Give color one job (distinguish, represent values, highlight), use few colors, design for color-vision deficiency, meet WCAG contrast, and never let color carry meaning alone.",
    levels:{
     starter:[
      "Color in a chart should have a job. **Distinguishing** unordered groups needs clearly different hues. **Showing values** needs light-to-dark shades (or two directions from a meaningful midpoint). **Highlighting** needs one strong color against grays.",
      "About 8% of men and 0.5% of women of Northern European ancestry have some color-vision deficiency (rates are lower in most other populations), most often confusing red and green. So avoid red-versus-green, use a [[colourblind-safe|color-blind-safe]] palette such as Okabe–Ito, and add labels or shapes so color isn’t the only clue.",
      "Use few colors: about three to five groups at most. With more, color one or two groups that matter, make the rest gray, and write names next to the data instead of in a legend.",
      "Text and thin lines also need enough contrast against the background. Pale yellow or light orange on white is hard to see, even when the palette is color-blind safe.",
      {tip:"Test: view your chart in grayscale. If it still works, color is a bonus rather than a requirement."}
     ],
     builder:[
      "Palette types (Wilke, Chapter 4): [[qualitative-palette|qualitative]] for unordered groups; [[sequential-palette|sequential]] for low-to-high values, with lightness changing steadily; [[diverging-palette|diverging]] for two directions from a meaningful midpoint (0, 50%, a target), balanced on both sides; accent palettes for highlighting.",
      "Pitfalls (Chapter 19): too many colors (best with three to five categories; at eight to ten or more, label directly; UK guidance recommends at most four in basic charts); rainbow scales, whose lightness rises and falls and creates false boundaries; and large, saturated fills.",
      "Okabe–Ito hex codes: orange `#E69F00`, sky blue `#56B4E9`, bluish green `#009E73`, yellow `#F0E442`, blue `#0072B2`, vermilion `#D55E00`, reddish purple `#CC79A7`, black `#000000`. Viridis (five steps): `#440154`, `#3B528B`, `#21918C`, `#5EC962`, `#FDE725`.",
      "Diverging scales need balance: both arms should darken at the same rate, so that −10% and +10% look equally strong, and the light midpoint must be at the meaningful value. Sequential scales should be checked in grayscale: the grays must run steadily.",
      "Highlighting works best when the context colors are muted; Wilke shows that colorful backgrounds compete with the accent and suggests simply removing color from everything except the highlighted data.",
      "The types of color-vision deficiency have medical names. The most common, deuteranomaly and protanomaly, make reds and greens hard to tell apart; deuteranopia and protanopia are the stronger forms of the same two types. Tritanomaly and tritanopia, which are rare, affect blues and yellows. Achromatopsia, seeing no color at all, is very rare.",
      "Redundant coding (Chapter 20): marker shapes, line styles, direct labels, and legend order matching the data order. Test in a simulator: Chrome developer tools’ Rendering tab has **Emulate vision deficiencies**; Datawrapper checks palettes automatically."
     ],
     pro:[
      "WCAG 2.2: text needs 4.5:1 contrast (3:1 for large text, criterion 1.4.3); graphical objects needed to understand the content need 3:1 against adjacent colors (1.4.11); color must not be the only visual means of conveying information (1.4.1). W3C’s explanation of 1.4.11: line-chart lines need 3:1 against the background but not against each other; adjacent pie slices need 3:1 against each other, or a contrasting border, or labels and values carrying the same information; heat maps whose gradient is the measurement are exempt as “essential”.",
      "Color-blind safe and high contrast are separate tests. Okabe–Ito contrast on white (computed with the WCAG formula): yellow 1.32:1, orange 2.25:1, sky blue 2.31:1, reddish purple 3.06:1, bluish green 3.42:1, vermilion 3.87:1, blue 5.19:1. On `#121212` the order largely flips (yellow about 14:1, blue about 3.6:1). Use light tints for fills and darker shades of the same hue for lines, outlines and text (Wilke’s two-shade approach), or add borders.",
      "Thin lines and small points need more contrast and more distinct hues than large areas (Wilke cites Stone and colleagues, 2014). The UK Government Analysis Function publishes a tested categorical palette and recommends sequential palettes of a single hue or closely related hues.",
      "Meaning varies by context: red for losses in many financial displays, but red for rising prices on mainland China’s stock markets. Always label what colors mean."
     ]
    },
    related:["chart-types","annotation-charts","css-colors","alt-text"],
    read:[{book:"wilke", where:"Chapter 4, “Color scales”; Chapter 19, “Common pitfalls of color use”; Chapter 20, “Redundant coding”"}],
    sources:[
     {t:"Wilke, Fundamentals of Data Visualization: 19 Common pitfalls of color use", url:"https://clauswilke.com/dataviz/color-pitfalls.html"},
     {t:"Government Analysis Function: Data visualization: colors", url:"https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-colours-in-charts/"},
     {t:"W3C: Understanding Success Criterion 1.4.11 Non-text Contrast", url:"https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html"},
     {t:"MedlinePlus Genetics (US National Library of Medicine): Color vision deficiency", url:"https://medlineplus.gov/genetics/condition/color-vision-deficiency/"}
    ], checked:"2026-11"},
   {id:"misleading-charts", title:"Misleading charts and how to fix them", aka:["chart tricks","bubble charts","3D charts","cumulative charts","choropleth totals","cherry-picked dates"], tags:["charts","honesty","fact-checking"],
    summary:"Most misleading charts use true numbers drawn badly: truncated bars, areas scaled by width, 3D, hand-picked windows, running totals, totals on maps, unequal panel scales, dual axes and hidden uncertainty.",
    levels:{
     starter:[
      "A chart can mislead even when every number is right. Look for:",
      {list:["Bars that don’t start at zero.","Circles or pictures made twice as wide for a value that doubled (their area is four times bigger).","3D effects.","A start or end date chosen to make a point.","A running total, which can only go up.","A map of totals, which mostly shows where people live.","Two y axes.","No sign of uncertainty."]},
      "None of these needs a false number. Each one uses a real number drawn in a way that gives the wrong impression, which is why they are so common and so persuasive.",
      "A quick defense: before reading a chart’s message, read its labels (title, axes, units, start values, time period, source), then ask what the maker chose and whether another reasonable choice would change the story.",
      "Track 1’s {{misleading-numbers}} covers the number side; this entry covers the drawing side."
     ],
     builder:[
      "Fixes, trick by trick: bars from zero, or dots; scale circles by area (radius × √(ratio)), or use bars; flat 2D; the full available period, or a stated reason; per-period values instead of (or beside) running totals; rates per person or per household on maps ([[per-capita]]); shared axes across panels; an index or two panels instead of dual axes; error bars, ranges or words for uncertainty.",
      "Worked numbers: to show 30,000 against 10,000 with circles, multiply the radius by √3 ≈ 1.73, not 3 (which would make the area 9 times bigger). A running total of 40, 30, 20, 10 new members (40, 70, 90, 100) keeps climbing while sign-ups fall by three quarters.",
      "For a bar chart that seems to show a big gap, check the axis start and work out the real ratio: 52 against 48 is only about 8% bigger, however tall the bars look.",
      "Two more to watch: unequal time steps spaced evenly (2010, 2015, 2016, 2017 drawn at equal intervals squashes the long gap) and cropped or stretched aspect ratios that make slopes look gentle or steep. For time windows, ask whether a longer series exists; for maps, ask what the denominator is.",
      "Wilke’s 3D examples: a tilted pie makes the front slice look larger; 3D Titanic bars looked like fewer than 300 first-class passengers when there were 322."
     ],
     pro:[
      "A systematic audit: (1) what does each mark’s size or position claim? (proportional ink); (2) what range, window, bins and baseline were chosen, and what would a different reasonable choice show? (3) totals or rates, and per what? (4) are compared panels on the same scale? (5) is uncertainty shown and labeled? (6) does the title claim more than the data show, especially cause from correlation?",
      "Area encodings are intrinsically less accurate than lengths even when correctly scaled, so readers underestimate large differences in bubble charts. Some designers compensate perceptually (“apparent magnitude” scaling); Wilke and most guidance prefer exact area scaling plus labels.",
      "Smoothing and binning are analysis choices. Wilke: the same dataset can be smoothed in many different ways, so show the raw points with any trend line. For choropleths, class breaks (equal intervals, quantiles, natural breaks) can change the map’s story; report the method.",
      "When you find a problem in someone else’s chart, the fix is usually a redraw, not a lecture: the same data with a zero baseline, a rate instead of a total, a shared axis or a labeled interval makes the point more persuasively than criticism.",
      "Legitimate truncation exists for lines and dots; legitimate dual-labeled axes exist for exact unit conversions. The test is always whether the visual impression matches the quantity the reader is meant to judge."
     ]
    },
    related:["axes-baselines","showing-uncertainty","misleading-numbers","chart-types"],
    read:[{book:"wilke", where:"Chapter 17, “The principle of proportional ink”, and Chapter 26, “Don’t go 3D”"}],
    sources:[
     {t:"Wilke, Fundamentals of Data Visualization: 26 Don’t go 3D", url:"https://clauswilke.com/dataviz/no-3d.html"},
     {t:"Wilke, Fundamentals of Data Visualization: 17 The principle of proportional ink", url:"https://clauswilke.com/dataviz/proportional-ink.html"},
     {t:"Government Analysis Function: Data visualization: charts", url:"https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/"}
    ], checked:"2026-11"},
   {id:"showing-uncertainty", title:"Showing uncertainty in charts", aka:["error bars","confidence intervals in charts","standard error bars","confidence band","frequency framing","margin of error chart"], tags:["charts","statistics","uncertainty"],
    summary:"Show uncertainty where it exists, label exactly what error bars represent, don’t judge differences by overlap, and use frequency pictures or words for general audiences.",
    levels:{
     starter:[
      "Most numbers from surveys, samples and measurements are estimates. A dot drawn in one spot looks exact, so a chart should show how uncertain it is.",
      "An [[error-bar|error bar]] is a line through an estimate showing a range. Always say what it shows: the spread of individuals (standard deviation), the precision of the average (standard error), or a 95% confidence interval. These can differ a lot: for 25 people with a standard deviation of 1 hour, the standard error is only 0.2 hours.",
      "Overlapping error bars don’t prove there’s no difference, and gaps between them don’t tell you how big a difference is. The careful check is an interval for the difference itself.",
      "For the public, plain pictures work well: 13 filled squares out of 100 for a 13% chance."
     ],
     builder:[
      "SE = SD ÷ √n; a 95% [[confidence-interval|confidence interval]] for a mean is about mean ± 2 SE (more precisely ± 1.96 SE for large samples, a little more for small ones via the t distribution). SD describes individuals; SE and intervals describe the mean’s precision and shrink as samples grow.",
      "Wilke’s rule: whenever you use error bars, specify what quantity and confidence level they represent. Graded error bars (several levels at once) make readers less likely to treat an interval as a hard wall that the true value can’t cross.",
      "Don’t judge differences by overlap. Two independent means of 10 and 13, each with SE 1, have overlapping 95% intervals (8.0–12.0 and 11.0–15.0), yet the difference’s interval, 3 ± 1.96 × √2 ≈ 0.2 to 5.8, excludes 0.",
      "Displays for lay audiences, in Wilke’s Chapter 16: frequency framing (waffle grids of outcomes), quantile dotplots (a distribution drawn as a small number of dots), graded error bars, and animated hypothetical outcome plots.",
      "Labeling in practice: “Error bars show 95% confidence intervals; n = 25 per group.” If you show SD bars, say “± 1 standard deviation (spread of individuals)”. For polls, give the margin of error and the sample size in the note.",
      "For trend lines, a [[confidence-band|confidence band]] shows compatible lines; it widens toward the ends. For lay readers: [[frequency-framing|frequency framing]], quantile dotplots, ranges in words, or animated hypothetical outcome plots online."
     ],
     pro:[
      "Spreadsheet caveat: in Excel and LibreOffice Calc, the built-in standard-deviation and standard-error error-bar options are computed from the plotted values (Excel’s help shows formulas over the data values of the chart’s series), not from each bar’s underlying data, so each bar gets the same amount; LibreOffice’s help notes its SD bars are centered on the series mean. Compute margins yourself and use Excel’s **Custom → Specify Value** or LibreOffice’s **Cell Range**. Google Sheets offers constant, percentage and standard-deviation types; Numbers offers fixed values, percentages and other calculations.",
      "Choosing what to show: SD bars for “how variable are individuals?”; SE or CI bars for “how precisely is the mean known?”; intervals for differences when the question is a comparison (Wilke shows contrasts against a reference group). Always report n.",
      "Wilke also contrasts frequentist confidence intervals with Bayesian credible intervals; the interpretation differs, but in practice both are drawn with the same display types. Unit 7 of this track covers confidence intervals and their interpretation (see also Track 4, Unit 3).",
      "Overlap rules: for two independent groups with equal SEs, 95% intervals that don’t overlap do indicate a difference significant at the 5% level (in fact p is then below about 0.006), but intervals can overlap by a fair amount and the difference still be clear, so overlap is a poor test. Calculate the interval for the difference, as Wilke recommends.",
      "Hypothetical outcome plots must show outcomes representative of the true distribution; Wilke checked that his chocolate-rating example showed the Canadian bar winning close to its true 53% of the time. Smooth morphing between outcomes may make probabilities harder to judge than quick switches or fades."
     ]
    },
    related:["misleading-charts","reading-results","survey-sampling","chart-types"],
    read:[{book:"wilke", where:"Chapter 16, “Visualizing uncertainty”"}],
    sources:[
     {t:"Wilke, Fundamentals of Data Visualization: 16 Visualizing uncertainty", url:"https://clauswilke.com/dataviz/visualizing-uncertainty.html"},
     {t:"LibreOffice Help source: X/Y Error Bars", url:"https://github.com/LibreOffice/help/blob/master/source/text/schart/01/04050000.xhp"}
    ], checked:"2026-11"},
   {id:"annotation-charts", title:"Titles, annotation and accessible charts", aka:["statement title","chart subtitle","annotation","source note","chart alt text","data table","axis labels"], tags:["charts","writing","accessibility"],
    summary:"A chart that stands on its own has a statement title, a what-where-when subtitle, a few annotations, labeled axes with units, a source note, alt text and a data table.",
    levels:{
     starter:[
      "Give every chart a title that **says the point** (“Visits bounced back after the summer closure”) and a subtitle that says **what, where and when** (“Library visits per month, thousands, 2025”).",
      "Add one to three [[annotation-chart|annotations]]: a label on the key value, a shaded period, a target line. Label axes with units, and add a source note.",
      "Ask a friend to look at the chart for five seconds and tell you what it says. If they can’t, the title or annotation needs work.",
      "Keep notes short and put them next to what they explain. Say where the data came from and when, and mark invented or provisional figures as such.",
      "For people who can’t see the chart, write [[alt-text|alt text]] (chart type, what it shows, the main message) and give the numbers in a table."
     ],
     builder:[
      "Wilke (Chapter 22): every figure needs a title conveying what it’s about and the point it makes; a figure has one title, either in the chart or first in the caption; don’t start with “This figure shows”. Axis and legend titles state the variable and, for numbers, the units; self-explanatory labels (countries, years) may skip a title.",
      "UK Government Analysis Function: give charts two titles (a main statement title and a statistical subtitle covering the data, geography and period); put titles in the page or document body rather than only in the image; provide a text alternative as a description or accessible table; if sighted readers are expected to read values, provide a table.",
      "Alt text model: “Line chart of library visits per month in 2025, in thousands. Visits rose from 4.2 in January to 4.8 in May, fell to 1.6 in July during a closure, and climbed to a year high of 6.1 in December.”",
      "Source notes should name the organization, the dataset or report and the date, and link to it where possible. Method notes cover breaks in the series, changed definitions and partial periods.",
      "Annotation habits: one to three notes per chart; label reference lines (“Target: 90%”); shade periods with real dates; keep annotations as accurate and sourced as the data.",
      "App fields: Excel **View Alt Text**, Google Sheets chart menu → **Alt text**, LibreOffice right-click → **Description…** (newer versions may say **Alt Text**)."
     ],
     pro:[
      "Statement titles must be defensible: no causal verbs for correlational data, hedges where estimates are uncertain, and consistency with the subtitle’s period and geography. In reports with many charts, Wilke recommends varying chart types between distinct analyses and building up complex figures in steps.",
      "Table rules (Wilke): no vertical lines; no horizontal lines between data rows (a rule under the header or a frame is fine; alternate shading if needed); left-align text, right-align numbers with constant decimals; center single-character columns; align headers with their data; captions above tables.",
      "Text size: Wilke’s Chapter 24 says axis labels are usually too small because nearly all software defaults are poor, and advises checking scaled-down versions. For the web, text in charts must meet WCAG 1.4.3 contrast; text in images can’t reflow or be read aloud, so keep titles and key numbers in the HTML or document.",
      "For readers on phones, check the chart at about 360 pixels wide: long category names may need horizontal bars or shorter labels, and legends often fall off the edge, which is another reason to label directly.",
      "Complex charts benefit from a long description (in the text, or linked), structured like a short paragraph: overview, trend, notable points, then where to find the data. Interactive charts should be keyboard accessible and expose values to screen readers; check the tool’s documentation."
     ]
    },
    related:["colour-in-charts","chart-tools","alt-text","document-accessibility"],
    read:[{book:"wilke", where:"Chapter 22, “Titles, captions, and tables”, and Chapter 24, “Use larger axis labels”"}],
    sources:[
     {t:"Wilke, Fundamentals of Data Visualization: 22 Titles, captions, and tables", url:"https://clauswilke.com/dataviz/figure-titles-captions.html"},
     {t:"Government Analysis Function: Data visualization: charts", url:"https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/"}
    ], checked:"2026-11"},
   {id:"chart-tools", title:"Tools for making charts", aka:["Datawrapper","Flourish","RAWGraphs","chart software","free chart tools"], tags:["charts","tools","software"],
    summary:"Spreadsheets cover most charts; free online tools such as Datawrapper, Flourish and RAWGraphs add polish, accessibility checks or unusual chart types, each with free-plan limits and privacy trade-offs.",
    levels:{
     starter:[
      "Most charts in this unit can be made in a spreadsheet: Excel, Google Sheets, LibreOffice Calc or Numbers. Free online tools can make cleaner, interactive charts quickly:",
      {list:["**Datawrapper**: tidy charts, maps and tables, with an alt-text field and a color-blind check.","**Flourish**: interactive and animated charts.","**RAWGraphs**: unusual chart types; your data stay in your browser."]},
      "Free tools are run by companies and projects whose plans change, so treat any summary (including this one) as a snapshot, and check the current terms before you rely on a tool for work.",
      "Which to choose? For a quick chart from data you already have, a spreadsheet. For a polished chart on a public web page, Datawrapper or Flourish. For a chart type spreadsheets lack, or data that must stay private, RAWGraphs. For charts you’ll rebuild often, code (R or Python).",
      {warn:"Free plans change, and some make published charts public. Don’t upload private data without permission."}
     ],
     builder:[
      "Free plans as checked in November 2026 (they change; check before relying on them):",
      {list:[
        "**Datawrapper Free**: create, publish, embed and export PNGs without limits; free charts carry “Created with Datawrapper”; PDF and SVG export need a paid plan. Accessibility features include alternative text, an automatic color-blind check, an optional “Get the data” CSV link, and keyboard navigation of published charts.",
        "**Flourish Free**: unlimited projects and the full template library; public publishing and embedding with attribution; unpublished projects stay private.",
        "**RAWGraphs**: free and open source; data are processed only in the browser (“no server-side operations or storages”); output is vector (SVG) for editing in drawing apps."
      ]},
      "Before you rely on any free plan, check: what becomes public when you publish; whether you can export the chart (and in what format); whether the data can be downloaded by viewers; what attribution is added; and whether charts stay online if you stop using the service. Datawrapper’s pricing page says published charts stay online even if a paid plan is canceled.",
      "Whichever tool you use, the principles of this unit still apply: the tool won’t choose your baseline, palette or title for you.",
      "Spreadsheet strengths: quick, linked to the data, available offline. Weaknesses: small multiples and direct labels are manual."
     ],
     pro:[
      "Wilke’s Chapter 28 frames tool choice around reproducibility and repeatability (can you regenerate the figure when the data change?), the split between exploration and presentation, and separating content from design (themes or styles applied consistently). Code-based tools (R’s ggplot2, Python’s plotting libraries) score best on reproducibility; Units 8–9 teach R.",
      "For organizations: check data-protection rules before uploading to a hosted service; prefer local or browser-only processing for personal data; record the tool, version and settings with published charts; and keep the data and code (or the tool’s project file) with the chart.",
      "Exports matter for reuse: vector formats (SVG, PDF) stay sharp at any size and can be edited in drawing apps; bitmaps (PNG) are fine for screens. Wilke’s Chapter 27 explains the difference. Check which formats each tool’s free plan allows; Datawrapper’s free plan, for instance, exports PNG only.",
      "Exploration versus presentation: for exploring, speed matters more than polish, so use whatever lets you try many views quickly. For presentation, consistency and accuracy matter: apply one style to every chart in a report, set axes deliberately, and keep a record of how each chart was made so it can be checked or updated.",
      "Accessibility varies by tool: check whether published charts expose an alternative text, a data table or download, keyboard access and sufficient contrast. A tool’s color-blind check helps but doesn’t replace the WCAG contrast checks in {{colour-in-charts}}."
     ]
    },
    related:["annotation-charts","colour-in-charts","chart-types"],
    read:[{book:"wilke", where:"Chapter 28, “Choosing the right visualization software”"}],
    sources:[
     {t:"Datawrapper: Pricing", url:"https://www.datawrapper.de/pricing"},
     {t:"Flourish: Pricing", url:"https://flourish.studio/pricing/"},
     {t:"RAWGraphs app on GitHub", url:"https://github.com/rawgraphs/rawgraphs-app"}
    ], checked:"2026-11"}
  ],
  terms:[
   {id:"bar-chart", term:"Bar chart", def:"A chart that shows amounts as bars whose lengths are proportional to the values, so the bars start at zero.", codex:"chart-types"},
   {id:"line-chart", term:"Line chart", def:"A chart that joins values in order, usually through time, so position shows the value and slope shows the change.", codex:"chart-types"},
   {id:"scatterplot", term:"Scatterplot", def:"A chart of two quantitative variables with one dot per record, used to see whether they go together.", codex:"chart-types"},
   {id:"histogram-chart", term:"Histogram", def:"A chart of how values are spread: the number line is split into equal bins and each bar counts the values in one bin.", codex:"chart-types"},
   {id:"small-multiples", term:"Small multiples", def:"The same small chart repeated for each group in a grid, with shared axes, instead of one crowded chart.", codex:"chart-types"},
   {id:"dot-plot", term:"Dot plot", def:"A chart that shows each value as a dot along a shared axis. Because only position counts, the axis may start near the data.", codex:"chart-types"},
   {id:"pie-chart", term:"Pie chart", def:"A circle split into slices that show parts of one whole. Best with a few parts or to show simple fractions such as a half.", codex:"chart-types"},
   {id:"baseline", term:"Baseline", def:"The starting line a chart’s bars or areas grow from. For bars and filled areas on a linear scale it must be zero.", codex:"axes-baselines"},
   {id:"proportional-ink", term:"Principle of proportional ink", def:"The sizes of shaded areas in a chart must be proportional to the values they represent (Bergstrom and West, used by Wilke).", codex:"axes-baselines"},
   {id:"dual-axis", term:"Dual-axis chart", def:"A chart with two y axes, one on each side, for series in different units. The alignment of the lines is arbitrary, so it often misleads.", codex:"axes-baselines"},
   {id:"index-number", term:"Index (to 100)", def:"A series rescaled so its starting value is 100: value ÷ starting value × 100. An index of 150 means 50% above the start.", codex:"axes-baselines"},
   {id:"log-scale", term:"Log scale", def:"An axis where each equal step multiplies by the same factor (1, 10, 100…). It shows ratios and growth rates; it can’t show zero.", codex:"log-scales"},
   {id:"colour-palette", term:"Color palette", def:"The set of colors a chart uses, chosen for a job: telling groups apart, showing values, or highlighting.", codex:"colour-in-charts"},
   {id:"qualitative-palette", term:"Qualitative palette", def:"Distinct colors of similar strength for groups with no order, such as countries or species.", codex:"colour-in-charts"},
   {id:"sequential-palette", term:"Sequential palette", def:"Colors running steadily from light to dark (or dark to light) to show values from low to high.", codex:"colour-in-charts"},
   {id:"diverging-palette", term:"Diverging palette", def:"Two sequential palettes joined at a light midpoint, for values that run in two directions from a meaningful middle such as 0.", codex:"colour-in-charts"},
   {id:"colourblind-safe", term:"Color-blind safe", def:"Chosen so that people with common color-vision deficiencies can still tell the colors apart, as with the Okabe–Ito palette.", codex:"colour-in-charts"},
   {id:"direct-label", term:"Direct label", def:"A label placed right next to the data it names, such as a name at the end of a line, instead of in a separate legend.", codex:"colour-in-charts"},
   {id:"error-bar", term:"Error bar", def:"A line through an estimate showing a range, such as a standard deviation, a standard error or a confidence interval. Always say which.", codex:"showing-uncertainty"},
   {id:"confidence-band", term:"Confidence band", def:"A shaded band around a fitted trend line showing the range of lines compatible with the data; usually wider at the ends.", codex:"showing-uncertainty"},
   {id:"frequency-framing", term:"Frequency framing", def:"Showing a probability as counts of outcomes, such as 13 filled squares out of 100 for a 13% chance.", codex:"showing-uncertainty"},
   {id:"annotation-chart", term:"Annotation (in a chart)", def:"Text or a mark added to a chart to explain it: a labeled value, a shaded period, a reference line or a short note.", codex:"annotation-charts"}
  ],
  bank:[
   /* ---- Lesson 1 · What the eye reads best ---- */
   {id:"t3u4-q01", lesson:"t3u4-l1", level:1, q:"According to classic perception experiments, which comparison do people make most accurately?", options:[
     {t:"Positions along a shared scale", ok:true, why:"Cleveland and McGill’s ranking put position on a common scale first, ahead of length, angle, area and shading."},
     {t:"Areas of circles", why:"Areas came near the bottom of the ranking, below positions, lengths and angles."},
     {t:"Angles of pie slices", why:"Angles came after positions on a shared scale, in the same group as lengths."},
     {t:"Shades of one color", why:"Shading and color strength came last in the ranking."}
   ]},
   {id:"t3u4-q02", lesson:"t3u4-l1", level:2, q:"A bar chart shows donations to 10 charities. Which order makes it easiest to read?", options:[
     {t:"Sorted from largest to smallest donation", ok:true, why:"Charities have no natural order, so sorting by value shows the ranking at a glance (Wilke’s advice for unordered categories)."},
     {t:"Alphabetical by charity name", why:"Alphabetical order makes a jagged skyline that hides the ranking."},
     {t:"In the order the data were typed in", why:"Entry order is arbitrary and tells the reader nothing."},
     {t:"Random, so no charity seems favored", why:"Sorting by value isn’t favoritism. It is what makes comparison easy."}
   ]},
   {id:"t3u4-q03", lesson:"t3u4-l1", level:2, q:"Months of rainfall are shown as bars. Should the bars be sorted from wettest to driest?", options:[
     {t:"No: months have a natural order, so keep it", ok:true, why:"Keep them January to December. Ordered categories keep their order; sorting by value would scramble the seasonal pattern."},
     {t:"Yes: bars should always be sorted by value", why:"Only unordered categories should be sorted by value."},
     {t:"Yes, and show the same data as a pie chart as well", why:"Months of rainfall aren’t parts of a meaningful whole, and sorting is still wrong."},
     {t:"No: put them in alphabetical order", why:"Alphabetical order breaks the calendar order that matters."}
   ]},
   {id:"t3u4-q41", lesson:"t3u4-l1", level:2, q:"Mei prints a text bar chart in Python with `print(name, \"#\" * n)`. Her names have different lengths, and a shorter bar seems to end further right than a longer one. What is the fix?", options:[
     {t:"Pad every name to the same width, for example with `name.ljust(10)`, so all bars start in one column", ok:true, why:"Then every bar starts from a shared baseline, and the ends can be compared on one scale."},
     {t:"Print the bars in alphabetical order", why:"Order doesn’t change where each bar starts. The bars need a shared starting column."},
     {t:"Use a different sign, such as `*` instead of `#`", why:"The sign doesn’t matter. The bars start in different columns because the names have different lengths."},
     {t:"Make every bar twice as long", why:"Longer bars would still start in different places, so the ends would still mislead."}
   ]},
   {id:"t3u4-q42", lesson:"t3u4-l1", level:1, q:"A table of club members has a column of postal codes, such as 10115 and 20095. What kind of data is it?", options:[
     {t:"Categorical: the codes are labels, not amounts", ok:true, why:"Adding or averaging two postal codes means nothing. They name places, so treat them as categories."},
     {t:"Quantitative, because they are numbers", why:"Being written in digits isn’t enough. Quantitative data are amounts you can do arithmetic with."},
     {t:"Ordered, because 10115 comes before 20095", why:"The codes can be sorted, but a bigger code isn’t “more” of anything."},
     {t:"It isn’t data, because it has no unit", why:"Labels are data too. They are categorical data."}
   ]},
   {id:"t3u4-q43", lesson:"t3u4-l1", level:3, q:"A shop wants one chart that shows, for each of five months, its total sales and how much came from online and from in-store. Readers care most about the totals. Which design fits best?", options:[
     {t:"Stacked bars: one bar per month, with online and in-store stacked", ok:true, why:"When the totals matter most, stacked bars work: every total is read from the baseline. The top part is harder to compare, which is acceptable here."},
     {t:"A pie chart for each month", why:"Five pies are hard to compare with each other, and pies don’t show totals well."},
     {t:"Grouped bars only, with no totals", why:"Grouped bars compare the parts, but readers would have to add them up in their heads to see the totals."},
     {t:"A line joining the online and in-store values", why:"Online and in-store are two categories, not points in time, so a line between them invents a trend."}
   ]},
   /* ---- Lesson 2 · Parts of a whole ---- */
   {id:"t3u4-q05", lesson:"t3u4-l6", level:3, q:"Ana’s team survey asked “Which of these tools do you use? (check all that apply)”. The answers add up to 230%. A colleague suggests a pie chart. What should Ana say?", options:[
     {t:"A pie needs parts of one whole; these overlap, so use bars", ok:true, why:"Use bars of the percentage choosing each tool. Each person could pick several tools, so the percentages aren’t slices of anything."},
     {t:"Fine, as long as there are five tools or fewer", why:"The number of slices isn’t the problem; the data aren’t parts of a whole."},
     {t:"Rescale the percentages so they add up to 100%, then use the pie", why:"That would change the meaning: each figure is the share of people using a tool, not a share of all checks."},
     {t:"Use a 3D pie so the slices fit", why:"3D distorts, and the data still aren’t parts of one whole."}
   ]},
   {id:"t3u4-q06", lesson:"t3u4-l6", level:2, q:"In which situation does Wilke argue that a pie chart is the best choice?", options:[
     {t:"Showing that two smaller parties together hold over half the seats", ok:true, why:"Pies make simple fractions such as “more than half” visible at a glance."},
     {t:"Comparing the market shares of 15 companies", why:"Too many slices; side-by-side bars work better for many parts."},
     {t:"Showing how each party’s share of seats changed every year for 20 years", why:"Many sets of proportions or a time series suit stacked bars."},
     {t:"Comparing five nearly equal shares precisely", why:"Near-equal angles are hard to rank; bars are clearer."}
   ]},
   {id:"t3u4-q44", lesson:"t3u4-l6", level:2, q:"A household spends 1,200 a month: 600 on rent, 300 on food, 200 on travel and 100 on other things. What angle should the food slice of a pie have?", options:[
     {t:"90°", ok:true, why:"Share: 300 ÷ 1,200 = 0.25. Angle: 0.25 × 360° = 90°."},
     {t:"25°", why:"25 is the share as a percentage. Multiply the share by 360, not by 100."},
     {t:"300°", why:"That uses the amount itself as the angle. Divide by the whole (1,200) first."},
     {t:"120°", why:"That would be a third of the circle. Food is a quarter of the spending."}
   ]},
   {id:"t3u4-q45", lesson:"t3u4-l6", level:1, q:"What must be true of the data before a pie chart makes sense?", options:[
     {t:"The parts must add up to one whole", ok:true, why:"A pie is one whole split into slices. Percentages that overlap or don’t sum to 100% aren’t slices of anything."},
     {t:"There must be at least ten parts", why:"The opposite: pies work best with a few parts. With many, use bars."},
     {t:"The values must be close in size", why:"Near-equal slices are hard to compare by angle. That is a reason to use bars."},
     {t:"The data must be changes over time", why:"Change over time suits a line chart, or stacked bars for many wholes."}
   ]},
   {id:"t3u4-q46", lesson:"t3u4-l6", level:2, q:"In Python, `votes = {\"Yes\": 30, \"No\": 10, \"Unsure\": 20}` and `total = sum(votes.values())`. What is `votes[\"Unsure\"] / total * 360`?", options:[
     {t:"120.0", ok:true, why:"The total is 30 + 10 + 20 = 60. Unsure is 20 ÷ 60 = one third, and a third of 360° is 120°. Python shows the result of `/` with a decimal point."},
     {t:"20", why:"That is the number of Unsure votes, not its angle."},
     {t:"33.3", why:"That is the share as a percentage. The code multiplies by 360, not 100."},
     {t:"An error, because a dictionary can’t be divided", why:"The code divides one number from the dictionary, `votes[\"Unsure\"]`, by the total. That works."}
   ]},
   {id:"t3u4-q47", lesson:"t3u4-l6", level:3, q:"A report shows its budget split into nine parts as a 3D pie. Two of the parts are 12% and 11%. What is the best redesign?", options:[
     {t:"Flat bars sorted by share, with each value written on its bar", ok:true, why:"Nine parts are too many for a pie, close values are hard to compare by angle, and 3D distorts the slices. Sorted bars fix all three."},
     {t:"Keep the pie but make it flat", why:"Flat is better than 3D, but nine slices with close values are still hard to compare."},
     {t:"A 3D bar chart, so it looks like the old one", why:"3D distorts bars too. Keep charts flat."},
     {t:"Two pies, one for the five biggest parts and one for the rest", why:"Two wholes that aren’t real wholes would confuse readers more."}
   ]},
   /* ---- Lesson 3 · Histograms ---- */
   {id:"t3u4-q04", lesson:"t3u4-l7", level:1, q:"What is the main risk of using only your app’s default bin width for a histogram?", options:[
     {t:"It may hide or invent features, such as merging two groups into one hump", ok:true, why:"Wilke: always explore several bin widths. Too wide hides features; too narrow makes noise look like features."},
     {t:"Histograms can’t be made with default settings", why:"They can; the defaults just aren’t guaranteed to suit your data."},
     {t:"The bars won’t start at zero", why:"Histogram bars count values from zero whatever the bin width."},
     {t:"There is no risk: defaults are calculated from the data", why:"Default rules are general. They don’t know which features matter in your data."}
   ]},
   {id:"t3u4-q48", lesson:"t3u4-l7", level:1, q:"In a histogram, what is a bin?", options:[
     {t:"One range of values, such as 10 to under 20, whose count becomes one bar", ok:true, why:"The number line is split into equal ranges, and each bar shows how many values fall into its range."},
     {t:"One single value from the data", why:"A bar chart might show single values. A histogram groups values into ranges."},
     {t:"The space between two bars", why:"Histogram bars touch. A bin is the range a bar covers."},
     {t:"A category, such as a town name", why:"Categories belong in bar charts. Bins are ranges of a quantitative variable."}
   ]},
   {id:"t3u4-q49", lesson:"t3u4-l7", level:2, q:"Bins are 5 wide and each includes its start but not its end. The data are 15, 17, 19, 20 and 24. How many values are in the bin that starts at 15?", options:[
     {t:"3", ok:true, why:"15, 17 and 19 are at least 15 and under 20. 20 starts the next bin."},
     {t:"4", why:"That counts 20. A value exactly on the boundary goes in the bin that starts there."},
     {t:"2", why:"That leaves out 15. Each bin includes its own start."},
     {t:"5", why:"24 and 20 are 20 or more, so they belong to the bin that starts at 20."}
   ]},
   {id:"t3u4-q50", lesson:"t3u4-l7", level:2, q:"What does `range(0, 30, 10)` give in Python?", options:[
     {t:"0, 10, 20", ok:true, why:"It starts at 0, steps by 10, and stops before 30."},
     {t:"0, 10, 20, 30", why:"`range()` stops before its end value, so 30 is not included."},
     {t:"10, 20, 30", why:"It starts at the first number, 0."},
     {t:"0 to 30 in steps of 1", why:"The third number, 10, is the step."}
   ]},
   {id:"t3u4-q51", lesson:"t3u4-l7", level:3, q:"Priya’s histogram of 500 delivery times uses 1-minute bins. It looks like a comb: tall and short bars side by side, with no clear shape. What should she try?", options:[
     {t:"Wider bins, such as 5 or 10 minutes, and compare the shapes", ok:true, why:"Bins that are too narrow turn random ups and downs into spikes. Wider bins show the main shape. Try a few and report the one she uses."},
     {t:"Even narrower bins, such as half a minute", why:"Narrower bins would make the comb worse."},
     {t:"Sort the bars from tallest to shortest", why:"Histogram bars must stay in number order."},
     {t:"A pie chart of the 500 times", why:"A pie can’t show how values are spread along a number line."}
   ]},
   {id:"t3u4-q52", lesson:"t3u4-l7", level:3, q:"A histogram of library visit lengths shows two clear peaks, one at about 10 minutes and one at about 60. What is the best next step?", options:[
     {t:"Look for a reason in the data, such as two kinds of visitor", ok:true, why:"Two peaks suggest two groups, for example people returning books and people studying. The chart shows the groups; finding out why takes more questions."},
     {t:"Report that the typical visit is 35 minutes, halfway between", why:"Few visits may last about 35 minutes. An average between two groups can describe almost nobody."},
     {t:"Use wider bins until the two peaks merge", why:"Hiding a real feature makes the chart less honest. Try widths to check the peaks are real, not to remove them."},
     {t:"Delete the visits around 60 minutes as outliers", why:"A whole group isn’t an outlier. Removing it would change the data."}
   ]},
   /* ---- Lesson 4 · Lines, scatterplots and small multiples ---- */
   {id:"t3u4-q07", lesson:"t3u4-l8", level:3, q:"Kenji draws a line chart with towns along the bottom in alphabetical order and average rent up the side. Why is the line misleading?", options:[
     {t:"Joining points suggests an order, but towns have none", ok:true, why:"The line invents a trend. Lines suit ordered values such as time. For towns, use sorted bars or dots."},
     {t:"Rent should be shown with a pie chart", why:"Rents aren’t parts of a whole."},
     {t:"The y-axis must start at zero for every line chart like this", why:"The problem here is joining unordered categories, whatever the axis does."},
     {t:"Lines can only show one town", why:"Lines can show many series; the problem is what the bottom axis represents."}
   ]},
   {id:"t3u4-q08", lesson:"t3u4-l8", level:3, q:"Mei has monthly visitor numbers for eight museums. Her single line chart with eight colors is a tangle. What is the best alternative?", options:[
     {t:"Small multiples: one small chart per museum, with the same axes", ok:true, why:"Put the panels in a meaningful order. Small multiples untangle many series; shared axes keep them comparable (Wilke, Chapter 21)."},
     {t:"Give each panel its own automatic y-axis so every line fills its box", why:"Different scales make every museum look equally busy and changeable."},
     {t:"A pie chart for each month", why:"Twelve pies of eight slices would be even harder to compare."},
     {t:"Make the chart 3D so the lines separate", why:"3D adds distortion without separating the information."}
   ]},
   {id:"t3u4-q15", lesson:"t3u4-l8", level:3, q:"Fatima shows nine small charts, one per region, each with its own automatic y-axis. A reader concludes every region grew by a similar amount. What went wrong?", options:[
     {t:"Different axis ranges made every change fill its panel", ok:true, why:"Shared axes would show the real differences. Wilke’s advice: use the same axis ranges in small multiples, or warn readers in the caption."},
     {t:"She should have used nine pie charts", why:"Pies don’t show change over time well, and the comparison problem would remain."},
     {t:"Small multiples are always misleading", why:"They’re very useful, with shared axes."},
     {t:"The panels should have been in alphabetical order of region", why:"Order matters, but the misleading impression comes from the unequal axes."}
   ]},
   {id:"t3u4-q53", lesson:"t3u4-l8", level:1, q:"In a scatterplot of 50 students, what does each dot stand for?", options:[
     {t:"One student, placed by two of their measurements", ok:true, why:"Each dot is one record. Its position across shows one quantity and its position up shows the other."},
     {t:"The average of all 50 students", why:"An average would be one point. A scatterplot shows every record."},
     {t:"One category, such as a class", why:"Categories suit bars. A scatterplot shows two quantities per record."},
     {t:"A change from one year to the next", why:"Change over time is a line chart’s job."}
   ]},
   {id:"t3u4-q54", lesson:"t3u4-l8", level:2, q:"A scatterplot shows that towns with more parks have fewer hospital visits per person. What can you honestly say?", options:[
     {t:"Towns with more parks tend to have fewer hospital visits per person", ok:true, why:"That describes what the dots show: the two go together. It doesn’t claim that parks cause the difference."},
     {t:"Building parks reduces hospital visits", why:"That is a claim about cause. Something else, such as income, might drive both."},
     {t:"Parks and hospital visits are unrelated", why:"The dots show a pattern, so they are related in this data."},
     {t:"Nothing, because scatterplots can’t show relationships", why:"Showing whether two quantities go together is exactly what scatterplots are for."}
   ]},
   {id:"t3u4-q55", lesson:"t3u4-l8", level:2, q:"Tomás’s app recommends a line chart for his table of five product names and their sales. What should he do?", options:[
     {t:"Use sorted bars instead, because product names have no order", ok:true, why:"The app sees the shape of the table, not the question. A line through unordered products would invent a trend."},
     {t:"Accept it, because the app chose it from the data", why:"Recommended charts are a starting point only. Check them against your question."},
     {t:"Use a line chart but sort the products alphabetically", why:"Alphabetical order is still not a real order, so the line still means nothing."},
     {t:"Use a scatterplot of the product names against sales", why:"A scatterplot needs two quantities. Product names are categories."}
   ]},
   /* ---- Lesson 5 · Where the axis starts ---- */
   {id:"t3u4-q09", lesson:"t3u4-l2", level:1, q:"What does the principle of proportional ink say?", options:[
     {t:"Shaded areas must be in proportion to the values they show", ok:true, why:"That’s Bergstrom and West’s principle as Wilke states it, and the reason bars start at zero."},
     {t:"Every chart should use as little ink as possible", why:"That’s a different idea (less decoration), not proportional ink."},
     {t:"Each color should cover the same area", why:"The principle is about areas matching values, not equal color areas."},
     {t:"Axes should be drawn in proportion to the size of the page", why:"It is about shaded marks, not page layout."}
   ]},
   {id:"t3u4-q10", lesson:"t3u4-l2", level:2, q:"Which chart may honestly use a value axis that starts well above zero?", options:[
     {t:"A line chart of a runner’s best 5 km time, between 24 and 27 minutes, over a year", ok:true, why:"A line shows value by position, and a time near 0 minutes is impossible for this runner. Label the range."},
     {t:"A bar chart of liters of water used by five households", why:"Bars show value by length, so they need a zero baseline."},
     {t:"An area chart of the money in a club’s account", why:"The filled area claims to be the value, so it must start at zero."},
     {t:"A stacked bar of how a day’s hours are spent", why:"Segment lengths are the hours; a non-zero start distorts them."}
   ]},
   {id:"t3u4-q16", lesson:"t3u4-l2", level:3, q:"Priya’s dot plot of ten countries’ life expectancy uses an axis from 70 to 85 years. A colleague says “axes must start at zero”. Who is right?", options:[
     {t:"Priya, if the axis is labeled: dots show values by position", ok:true, why:"Dots don’t use length, so zero isn’t required. Proportional ink applies to lengths and areas. Dot plots exist partly so the axis can start near the data."},
     {t:"The colleague: every chart axis must include zero, whatever it shows", why:"Only bars and filled areas need zero."},
     {t:"Neither: she should use a pie chart", why:"Life expectancies aren’t parts of a whole."},
     {t:"The colleague, unless she switches to 3D", why:"3D would add distortion, and it isn’t needed."}
   ]},
   {id:"t3u4-q56", lesson:"t3u4-l2", level:2, q:"Bars of 30 and 24 are drawn on an axis that starts at 20. How many times as long does the 30 bar look, and how many times bigger is it really?", options:[
     {t:"It looks 2.5 times as long; it is really 1.25 times as big", ok:true, why:"From 20, the bars are 10 and 4 long: 10 ÷ 4 = 2.5. Really, 30 ÷ 24 = 1.25."},
     {t:"It looks 1.25 times as long; it is really 2.5 times as big", why:"That swaps the two. The cut-off axis makes the difference look bigger, not smaller."},
     {t:"It looks and is 1.25 times as big", why:"That would be true with a zero baseline. From 20, the visible lengths are 10 and 4."},
     {t:"It looks 6 times as long", why:"6 is the difference between the values, not a ratio."}
   ]},
   {id:"t3u4-q57", lesson:"t3u4-l2", level:2, q:"A shop’s sales rose from 20,000 to 20,600, a 3% rise. The owner wants a chart that shows the rise honestly. Which is best?", options:[
     {t:"A single bar of the change, +600, starting at zero", ok:true, why:"If the change is the story, chart the change. A bar of +600 from zero is honest proportional ink."},
     {t:"Two bars on an axis starting at 19,900", why:"From 19,900 the bars are 100 and 700 long, so the rise looks seven times as big."},
     {t:"Two 3D bars, so the difference stands out", why:"3D distorts lengths and doesn’t fix the baseline."},
     {t:"An area chart starting at 19,000", why:"A filled area must start at zero, or it exaggerates the change."}
   ]},
   {id:"t3u4-q58", lesson:"t3u4-l2", level:3, q:"A line chart of a share price starts its axis at 110 and shades the area under the line. A small fall looks like a collapse. What is the problem?", options:[
     {t:"The shading turns the line into an area, and an area must start at zero", ok:true, why:"A line may start near the data, but shading claims the area is the value. Drop the fill, or use a range that includes zero."},
     {t:"Share prices can’t be shown as lines", why:"Lines suit prices over time. The shading is the problem."},
     {t:"The axis should start at exactly 100", why:"Any start above zero has the same problem once the area is shaded."},
     {t:"There is no problem: lines may always start near the data", why:"Lines may, but a shaded area is no longer just a line."}
   ]},
   /* ---- Lesson 6 · Log scales and indexes ---- */
   {id:"t3u4-q11", lesson:"t3u4-l9", level:2, q:"On a log axis, 1, 10, 100, 1,000 and 10,000 are equally spaced. Which value lies halfway between 10 and 1,000?", options:[
     {t:"100", ok:true, why:"Halfway on a log scale means the same factor twice: 10 × 10 = 100, and 100 × 10 = 1,000. Two equal steps of ×10."},
     {t:"505", why:"505 is halfway on a linear scale (the average of 10 and 1,000)."},
     {t:"500", why:"500 is close to the linear midpoint, not the log one."},
     {t:"20", why:"20 is only ×2 above 10. Halfway needs the same factor on both sides: ×10 and ×10."}
   ]},
   {id:"t3u4-q12", lesson:"t3u4-l9", level:1, q:"Which of these can’t be shown on a log scale?", options:[
     {t:"A value of zero", ok:true, why:"Zero is infinitely far down a log axis. Microsoft’s help notes that a log scale can’t be used for zero or negative values."},
     {t:"A value of 0.5", why:"Values between 0 and 1 are fine; they are below 1."},
     {t:"A value of 1,000,000", why:"Very large values are exactly what log scales handle well."},
     {t:"A value of 1", why:"1 can be shown. It is where a ratio of “no change” is drawn, with 2 and 0.5 the same distance either side."}
   ]},
   {id:"t3u4-q13", lesson:"t3u4-l9", level:3, q:"Tomás’s chart has café visits on the left axis and rainfall in mm on the right. The lines move almost together, and his caption says rain brings customers. What would make the chart more honest?", options:[
     {t:"Use separate aligned charts, and don’t claim cause", ok:true, why:"A scatterplot also works. Where two axes make lines sit is set by the chosen ranges, and moving together isn’t proof of cause."},
     {t:"Start both axes at zero, and then keep the caption as it is", why:"Even from zero, the right axis’s maximum is a free choice, and the claim of cause is still unsupported."},
     {t:"Use a log scale for both axes", why:"Log scales don’t remove the arbitrary alignment of two axes."},
     {t:"Make the rainfall line thicker", why:"Line thickness doesn’t change the underlying problem."}
   ]},
   {id:"t3u4-q14", lesson:"t3u4-l9", level:2, q:"A choir had 80 members in January and 92 in June. What is the June index if January is set to 100?", options:[
     {t:"115", ok:true, why:"92 ÷ 80 × 100 = 115, a 15% rise."},
     {t:"12", why:"12 is the increase in members, not the index."},
     {t:"15", why:"15 is the percentage rise; the index adds it to the starting 100."},
     {t:"1.15", why:"That’s the ratio; multiply by 100 for the index."}
   ]},
   {id:"t3u4-q59", lesson:"t3u4-l9", level:2, q:"On a log axis with gridlines at 1, 10, 100 and 1,000, the point for 20 is 1.5 cm below the point for 200. How far below 2,000 is 200?", options:[
     {t:"1.5 cm", ok:true, why:"200 to 2,000 is ×10, the same ratio as 20 to 200. Equal ratios are equal distances on a log axis."},
     {t:"15 cm", why:"That treats the axis as linear. On a log axis, distance depends on the ratio, not the difference."},
     {t:"3 cm", why:"That would be two steps of ×10, from 20 to 2,000."},
     {t:"It can’t be worked out", why:"On a log axis the same ratio always gives the same distance, so it can."}
   ]},
   {id:"t3u4-q60", lesson:"t3u4-l9", level:2, q:"In Python, what does `math.log2(400 / 50)` give (after `import math`)?", options:[
     {t:"3.0", ok:true, why:"400 ÷ 50 = 8, and 50 doubles three times to reach 400 (100, 200, 400). `log2` counts doublings."},
     {t:"8.0", why:"8 is 400 ÷ 50. `log2` counts how many doublings make 8: three."},
     {t:"350", why:"That is the difference, 400 − 50. Log scales are about ratios."},
     {t:"An error, because log2 needs whole numbers", why:"`math.log2` works with any positive number."}
   ]},
   /* ---- Lesson 7 · Color with a job ---- */
   {id:"t3u4-q17", lesson:"t3u4-l3", level:1, q:"What kind of palette suits a map of change in population since the last census, where some areas grew and some shrank?", options:[
     {t:"A diverging palette centered on 0% change", ok:true, why:"Values run in two directions from a meaningful middle."},
     {t:"A qualitative palette of unrelated hues", why:"Qualitative palettes are for unordered groups; they can’t show more or less."},
     {t:"A rainbow palette", why:"Rainbows have uneven lightness and no clear middle."},
     {t:"A single color for every area", why:"That would hide the data altogether."}
   ]},
   {id:"t3u4-q19", lesson:"t3u4-l3", level:2, q:"Why does Wilke recommend against rainbow color scales for values?", options:[
     {t:"Their lightness changes unevenly, creating false boundaries", ok:true, why:"This also hides real changes. A good sequential scale changes lightness steadily, so differences in color match differences in value."},
     {t:"They use too few colors", why:"They use many; the problem is how lightness changes across them."},
     {t:"They can’t be printed", why:"They can be printed; in grayscale they just make no sense."},
     {t:"Rainbow colors are not allowed by accessibility rules", why:"No rule bans colors. The problem is the uneven lightness."}
   ]},
   {id:"t3u4-q61", lesson:"t3u4-l3", level:1, q:"In `hsl(30, 80%, 50%)`, what does the `30` set?", options:[
     {t:"The hue: which color on the color wheel, here an orange", ok:true, why:"The first number is the hue, from 0 to 360 around the wheel. 0 is red and 30 is an orange."},
     {t:"The lightness", why:"Lightness is the third number, here 50%."},
     {t:"The saturation", why:"Saturation is the second number, here 80%."},
     {t:"The size of the bar", why:"`hsl()` only describes a color."}
   ]},
   {id:"t3u4-q62", lesson:"t3u4-l3", level:2, q:"Which set of colors makes a sequential palette?", options:[
     {t:"`hsl(150,50%,85%)`, `hsl(150,50%,65%)`, `hsl(150,50%,45%)`", ok:true, why:"One hue, and the lightness falls in steady steps of 20: light to dark reads as low to high."},
     {t:"`hsl(0,60%,60%)`, `hsl(120,60%,60%)`, `hsl(240,60%,60%)`", why:"Three different hues at the same lightness: that is a qualitative palette for unordered groups."},
     {t:"`hsl(0,0%,80%)`, `hsl(0,0%,80%)`, `hsl(20,80%,50%)`", why:"Two grays and one strong color: that is a highlight palette."},
     {t:"`hsl(60,90%,50%)`, `hsl(200,60%,30%)`, `hsl(100,70%,70%)`", why:"The lightness goes 50, 30, 70: up and down, like a rainbow. It doesn’t read as low to high."}
   ]},
   {id:"t3u4-q63", lesson:"t3u4-l3", level:2, q:"A diverging scale shows test scores, with its light middle at 63, the average of one class. Readers think the middle means “pass”. What should change?", options:[
     {t:"Put the middle at a value that means something to readers, such as the pass mark, and say what it is", ok:true, why:"A diverging scale draws attention to its middle, so the middle must be meaningful and labeled."},
     {t:"Switch to a rainbow scale", why:"A rainbow adds false boundaries and still has no meaningful middle."},
     {t:"Make one side darker than the other", why:"Both sides should darken at the same rate, or one direction looks more extreme."},
     {t:"Remove the legend", why:"Readers need the legend to know what the middle means."}
   ]},
   {id:"t3u4-q64", lesson:"t3u4-l3", level:3, q:"Sione’s bar chart shows the rainfall of 12 towns. His article is about one town, Kerrow. All bars are bright, different colors. What would help readers most?", options:[
     {t:"Gray bars for 11 towns and one strong color for Kerrow", ok:true, why:"A highlight palette sends the eye to the town the article is about. The bars don’t need different colors to be told apart: each has a label."},
     {t:"A sequential palette from light to dark across the 12 towns", why:"The bar lengths already show the amounts. Shading them again adds nothing and doesn’t point to Kerrow."},
     {t:"Even brighter colors for every bar", why:"Twelve bright colors compete with each other, and none stands out."},
     {t:"A pie chart with 12 slices", why:"Rainfall in different towns isn’t parts of a whole, and 12 slices are too many."}
   ]},
   /* ---- Lesson 8 · Color everyone can see ---- */
   {id:"t3u4-q18", lesson:"t3u4-l10", level:1, q:"About what share of people have some form of color-vision deficiency, according to Wilke and UK government guidance?", options:[
     {t:"About 8% of men and 0.5% of women", ok:true, why:"Both sources give these figures. They come mainly from people of Northern European ancestry (most other populations have lower rates). Red–green types are the most common."},
     {t:"About 50% of everyone", why:"Far too high."},
     {t:"About 0.01% of people", why:"Far too low; it’s several percent of men."},
     {t:"Only people over 70", why:"Most color-vision deficiency is inherited and present from birth."}
   ]},
   {id:"t3u4-q20", lesson:"t3u4-l10", level:2, q:"Under WCAG, what contrast should the lines in a line chart have against the background?", options:[
     {t:"At least 3:1", ok:true, why:"Graphics that readers need to understand the content need 3:1. W3C notes that lines need it against the background but not against each other."},
     {t:"At least 4.5:1", why:"4.5:1 is the minimum for normal-size text, including axis labels."},
     {t:"At least 21:1", why:"21:1 is the maximum possible (black on white), not a requirement."},
     {t:"No requirement applies to charts", why:"The contrast rule for graphics covers chart lines and bars."}
   ]},
   {id:"t3u4-q21", lesson:"t3u4-l10", level:3, q:"Oluwaseun’s scatterplot shows three species using color only. In grayscale the species can’t be told apart. What’s the most effective fix?", options:[
     {t:"Give each species its own marker shape and a direct label", ok:true, why:"Redundant coding (Wilke, Chapter 20) keeps the meaning without color."},
     {t:"Use brighter and more saturated versions of the same colors", why:"Brightness alone may not survive grayscale or color-vision deficiency."},
     {t:"Add more colors", why:"More colors make matching harder, not easier."},
     {t:"Remove the legend", why:"Without a replacement such as direct labels, readers lose the key entirely."}
   ]},
   {id:"t3u4-q22", lesson:"t3u4-l10", level:3, q:"Lucía uses Okabe–Ito colors for thin lines on a white background and is told the chart fails contrast checks. Which statement is correct?", options:[
     {t:"Color-blind-safe colors can still have low contrast on white", ok:true, why:"Telling colors apart and seeing marks against the background are separate tests. Yellow, orange and sky blue are all below 3:1 on white (1.32:1, 2.25:1 and 2.31:1)."},
     {t:"Okabe–Ito colors always pass contrast checks", why:"Several fall below 3:1 on white; blue and black pass."},
     {t:"Contrast doesn’t apply to lines", why:"The contrast rule for graphics applies to lines that readers need to understand the chart."},
     {t:"Thin lines need less contrast than thick ones, so they pass anyway", why:"Thin lines look fainter, so they need at least as much contrast."}
   ]},
   {id:"t3u4-q23", lesson:"t3u4-l10", level:2, q:"Software listed the legend for four lines alphabetically, but the lines run top to bottom in a different order. What does Wilke recommend?", options:[
     {t:"Reorder the legend to match the lines, or use direct labels", ok:true, why:"Matching the order readers see (or removing the legend) cuts the effort of matching colors to names."},
     {t:"Keep alphabetical order, because it is the standard for legends", why:"Software uses it by default, but it fights the order readers see."},
     {t:"Add more colors to the legend", why:"More colors don’t solve the matching problem."},
     {t:"Move the legend inside the chart area", why:"Position isn’t the issue; order is."}
   ]},
   {id:"t3u4-q24", lesson:"t3u4-l10", level:3, q:"A pie chart has two neighboring slices in light blue and light green that are hard to tell apart. Which fix follows W3C’s guidance on contrast for graphics?", options:[
     {t:"Add contrasting borders, or label each slice", ok:true, why:"Labels should give each slice’s name and value. In W3C’s examples, borders give the needed contrast, and visible labels and values carry the same information."},
     {t:"Make the pie 3D so the slices separate", why:"3D distorts slice sizes and doesn’t fix the contrast."},
     {t:"Use a rainbow of seven bright colors instead of two", why:"More colors create more neighboring pairs to confuse."},
     {t:"Nothing: pie charts are exempt", why:"Only displays where the color itself is the measurement, such as some heat maps, count as exempt."}
   ]},
   /* ---- Lesson 9 · Chart tricks ---- */
   {id:"t3u4-q25", lesson:"t3u4-l4", level:2, q:"A chart shows one country’s exports as a circle and another’s, twice as big, as a circle with twice the radius. How much bigger is the second circle’s area, the thing readers judge?", options:[
     {t:"Four times bigger, because area grows with the radius times itself", ok:true, why:"2 × 2 = 4. For an honest doubling, the radius should grow by √2 ≈ 1.41."},
     {t:"Exactly twice as big", why:"Twice the radius gives 2 × 2 = 4 times the area."},
     {t:"About 1.41 times bigger", why:"That’s the radius factor for an honest doubling, not what this chart did."},
     {t:"Eight times bigger", why:"That would be the volume of a ball, not the area of a flat circle."}
   ]},
   {id:"t3u4-q26", lesson:"t3u4-l4", level:1, q:"A club’s running total of new members is 50, 85, 105, 110 over four months. Why can this chart mislead?", options:[
     {t:"The line keeps rising although each month brought fewer new members", ok:true, why:"The months were 50, 35, 20 and 5. A running total of positive numbers can only rise, so it looks like growth."},
     {t:"It starts at 50, which exaggerates the growth", why:"The start isn’t the problem. A running total hides how each month’s figure changes."},
     {t:"It uses too many colors", why:"Color isn’t the issue."},
     {t:"It can’t show time", why:"It does show time; it hides changes in each month’s figure."}
   ]},
   {id:"t3u4-q27", lesson:"t3u4-l4", level:3, q:"A council map shades districts by the total number of library members. The largest district is darkest and the headline says it has “the most engaged readers”. What’s the flaw?", options:[
     {t:"Totals mostly reflect population; a rate would show engagement", ok:true, why:"Mapping totals mainly shows where people live. Rates, such as members per 1,000 residents, make districts comparable."},
     {t:"Library members can’t be mapped", why:"They can; the issue is totals against rates."},
     {t:"The map needs a 3D effect", why:"3D would distort further."},
     {t:"The darkest color should be red, so the busiest district stands out", why:"The color choice doesn’t fix the wrong measure."}
   ]},
   {id:"t3u4-q65", lesson:"t3u4-l4", level:1, q:"What is √49?", options:[
     {t:"7", ok:true, why:"7 × 7 = 49, so the square root of 49 is 7."},
     {t:"24.5", why:"That is 49 ÷ 2. A square root is the number that, multiplied by itself, gives 49."},
     {t:"2,401", why:"That is 49 × 49. The square root goes the other way."},
     {t:"9", why:"9 × 9 = 81, not 49."}
   ]},
   {id:"t3u4-q66", lesson:"t3u4-l4", level:2, q:"A circle of radius 12 mm shows 100 visitors. Which radius shows 400 visitors honestly?", options:[
     {t:"24 mm", ok:true, why:"400 ÷ 100 = 4, and √4 = 2, so the radius doubles: 12 × 2 = 24 mm. The area is then 4 times bigger, like the value."},
     {t:"48 mm", why:"Multiplying the radius by 4 makes the area 16 times bigger."},
     {t:"16 mm", why:"That adds 4 mm. The radius must be multiplied by √4 = 2."},
     {t:"12 mm, with a label saying 400", why:"Same-size circles for different values break proportional ink, even with labels."}
   ]},
   {id:"t3u4-q67", lesson:"t3u4-l4", level:3, q:"A chart of house prices starts in the year prices crashed and shows a steep rise since. What is the best question to ask?", options:[
     {t:"Why does it start there, and what does a longer series show?", ok:true, why:"A start date picked in a low year makes any recovery look dramatic. Showing the full available period, or explaining the start, is the honest fix."},
     {t:"Is the line chart in 3D?", why:"3D would be a problem too, but the start date is what shapes this story."},
     {t:"Why isn’t it a pie chart?", why:"Prices over time suit a line chart. The window is the issue."},
     {t:"Are the bars sorted?", why:"It is a line over time, so there is nothing to sort."}
   ]},
   /* ---- Lesson 10 · Showing uncertainty ---- */
   {id:"t3u4-q28", lesson:"t3u4-l11", level:2, q:"For 16 people, the standard deviation of daily screen time is 2.4 hours. What is the standard error of the average?", options:[
     {t:"0.6 hours", ok:true, why:"SE = SD ÷ √n = 2.4 ÷ √16 = 2.4 ÷ 4 = 0.6."},
     {t:"2.4 hours", why:"That’s the SD itself; the SE divides by √n."},
     {t:"0.15 hours", why:"That divides by n (16) instead of √n (4)."},
     {t:"9.6 hours", why:"That multiplies by √n instead of dividing."}
   ]},
   {id:"t3u4-q29", lesson:"t3u4-l11", level:1, q:"According to Wilke, what must you always do when a chart has error bars?", options:[
     {t:"Say what they show", ok:true, why:"For example, 95% confidence intervals or ± 1 SD. The same data give very different bars depending on what they show."},
     {t:"Make them the same color as the bars", why:"Color is a design choice; the label is the requirement."},
     {t:"Add caps to the ends", why:"Caps are a matter of taste, Wilke says."},
     {t:"Draw them only above the bar", why:"Error bars usually extend both ways; what matters is the label."}
   ]},
   {id:"t3u4-q30", lesson:"t3u4-l11", level:3, q:"Two independent groups have averages of 40 and 46, each with a 95% margin of ±4. Their ranges overlap. Using “margin of the difference ≈ 1.41 × the margin”, what is the range for the difference?", options:[
     {t:"About 0.4 to 11.6, which excludes 0, so the data suggest a real difference despite the overlap", ok:true, why:"The difference is 6 and its margin is about 1.41 × 4 ≈ 5.64, so 6 ± 5.64 ≈ 0.4 to 11.6."},
     {t:"Exactly 0, because the ranges overlap", why:"Overlap doesn’t make the difference zero; the estimated difference is 6."},
     {t:"From −2 to 14, which includes 0", why:"That adds the two margins (8). For independent groups, the margin of the difference is about 1.41 × 4, not 4 + 4."},
     {t:"It can’t be worked out from this information", why:"The averages and the margins are enough, using the 1.41 rule."}
   ]},
   {id:"t3u4-q31", lesson:"t3u4-l11", level:2, q:"A forecast says there’s a 10% chance of a flood this year. Which display is most likely to give the public an accurate feel for it?", options:[
     {t:"A grid of 100 squares with 10 shaded", ok:true, why:"The shaded squares are scattered. Frequency framing makes a chance concrete: unlikely, but clearly possible (Wilke, Section 16.1)."},
     {t:"A single bar reaching 10% on a 0–100% axis", why:"Wilke notes that a chance drawn as a bar or dot doesn’t help most people grasp what it means."},
     {t:"The number 0.1 in large type", why:"A bare decimal is the least intuitive form for most readers."},
     {t:"A 3D pie with a thin slice", why:"3D distorts slice sizes."}
   ]},
   {id:"t3u4-q32", lesson:"t3u4-l11", level:3, q:"Dmitri adds “standard error” error bars to his bar chart using his spreadsheet’s built-in button. Every bar gets the same size bar, though his groups have different sample sizes. Why?", options:[
     {t:"The button uses the plotted values, not each group’s raw data", ok:true, why:"He should calculate each margin and enter custom values. In Excel and LibreOffice Calc the built-in SD and SE options use the series’ plotted values. Custom values or a cell range fix it."},
     {t:"Standard errors are always equal for every group in a bar chart", why:"They depend on each group’s SD and sample size."},
     {t:"Error bars only work on line charts", why:"Error bars work on bar charts too."},
     {t:"His groups must all have the same average", why:"The equal bars come from how the button calculates, not from the averages."}
   ]},
   {id:"t3u4-q68", lesson:"t3u4-l11", level:2, q:"A survey finds people walk 6,200 steps a day on average, with a 95% margin of ±400. Which caption gives general readers the most honest picture?", options:[
     {t:"“Between about 5,800 and 6,600 steps a day, most likely around 6,200”", ok:true, why:"6,200 − 400 = 5,800 and 6,200 + 400 = 6,600. A range in words shows that the figure is an estimate."},
     {t:"“People walk exactly 6,200 steps a day”", why:"The survey estimates the average; “exactly” hides the uncertainty."},
     {t:"“People walk between 5,800 and 6,600 steps every day”", why:"The range is for the average, not for every person or every day. Individuals vary much more."},
     {t:"“About 6,200 steps, give or take 4,000”", why:"The margin is 400, not 4,000."}
   ]},
   /* ---- Lesson 11 · Titles and notes ---- */
   {id:"t3u4-q33", lesson:"t3u4-l5", level:1, q:"What should a chart’s subtitle contain, according to UK government guidance?", options:[
     {t:"What the data are, the place and the time period", ok:true, why:"The main title states the point; the subtitle says what, where and when."},
     {t:"The author’s name and job title", why:"Authorship belongs elsewhere."},
     {t:"A repeat of the main title in different words", why:"The subtitle adds information; it doesn’t repeat the title."},
     {t:"The colors used for each series and what they stand for", why:"Colors are explained by labels or a legend, not the subtitle."}
   ]},
   {id:"t3u4-q35", lesson:"t3u4-l5", level:3, q:"Amara’s chart shows that schools with breakfast clubs had higher average attendance. Her title is “Breakfast clubs raise attendance”. What’s the best revision?", options:[
     {t:"“Schools with breakfast clubs had higher attendance”", ok:true, why:"Unless a study design shows cause, a statement title must match the evidence. A comparison like this shows that the two go together, not cause."},
     {t:"“Breakfast clubs definitely raise attendance”", why:"Stronger wording makes the unsupported claim of cause worse."},
     {t:"“Figure 2”", why:"A label tells readers nothing; a supported statement is better."},
     {t:"“This chart shows attendance”", why:"Wilke advises against “This figure shows…” titles."}
   ]},
   {id:"t3u4-q40", lesson:"t3u4-l5", level:2, q:"How many annotations does this unit suggest for a typical chart?", options:[
     {t:"One to three, each next to what it explains", ok:true, why:"A few well-placed notes guide the eye; many compete with each other."},
     {t:"One for every data point", why:"That crowds the chart and hides the point."},
     {t:"None: annotations are biased", why:"Accurate annotations help readers; they’re part of honest communication."},
     {t:"At least ten, so that nothing on the chart is missed", why:"Too many notes overwhelm the reader."}
   ]},
   {id:"t3u4-q69", lesson:"t3u4-l5", level:2, q:"A chart shows weekly sales from January to June 2026, but the last week only covers three days. Where should that fact go?", options:[
     {t:"In a method note under the chart, such as “The last week covers three days only”", ok:true, why:"Partial periods change what readers see, so they need a note. It isn’t the point of the chart, so it doesn’t belong in the title."},
     {t:"In the main title", why:"The main title states the point. A method detail belongs in a note."},
     {t:"Nowhere: readers can work it out", why:"They can’t. The short week will look like a sudden fall."},
     {t:"In the legend", why:"The legend explains colors or symbols, not how the data were counted."}
   ]},
   {id:"t3u4-q70", lesson:"t3u4-l5", level:2, q:"A chart has the subtitle “Visits per month, 2025” and a statement title. Which axis title is best for the value axis?", options:[
     {t:"“Visits (thousands)”", ok:true, why:"It names the variable and the units, so 4.2 clearly means 4,200 visits."},
     {t:"“Numbers”", why:"It gives neither the variable nor the units."},
     {t:"“Visits rose in December”", why:"That is a statement for the title or an annotation, not an axis title."},
     {t:"No title, because the subtitle says “visits”", why:"The subtitle doesn’t say the units. Readers can’t tell whether 4.2 means 4.2 or 4,200."}
   ]},
   {id:"t3u4-q71", lesson:"t3u4-l5", level:3, q:"A line chart of members has a dashed horizontal line at 500. Readers ask what it means. What is the fix?", options:[
     {t:"Label the line directly, for example “Target: 500 members”", ok:true, why:"A reference line needs a label next to it, so readers know why it is there."},
     {t:"Remove the line", why:"A target line can be useful. It just needs a label."},
     {t:"Make the line red so it stands out", why:"Color draws attention, but it doesn’t explain what the line is."},
     {t:"Explain it in the source note", why:"Notes far from the line make the eye travel. Put the label next to it."}
   ]},
   /* ---- Lesson 12 · Alt text, tables and tools ---- */
   {id:"t3u4-q34", lesson:"t3u4-l12", level:2, q:"Which is the best alt text for a bar chart of four swimming pools’ visits?", options:[
     {t:"Bar chart of visits to four city pools in 2025. Lakeside had the most (48,000), about three times as many as Elm Road (16,000); full figures are in the table below.", ok:true, why:"Chart type, subject, period, main message, key numbers and a pointer to the table."},
     {t:"Chart", why:"Says nothing about the content or message."},
     {t:"Image of blue bars on a white background", why:"Describes the look, not the data."},
     {t:"See chart above", why:"The reader can’t see it; that’s why alt text exists."}
   ]},
   {id:"t3u4-q36", lesson:"t3u4-l12", level:2, q:"Why does UK guidance suggest putting chart titles in the page or document text rather than only inside the chart image?", options:[
     {t:"Page text can be read aloud, resized and searched", ok:true, why:"Screen readers can read page text, but not text inside an image. Keeping titles and key numbers as real text makes them accessible."},
     {t:"Images can’t contain text", why:"They can; it just isn’t accessible."},
     {t:"Titles inside images break the chart’s colors", why:"Color isn’t the reason."},
     {t:"It makes the image file smaller and faster to load", why:"File size isn’t the reason given."}
   ]},
   {id:"t3u4-q37", lesson:"t3u4-l12", level:1, q:"According to Wilke’s table rules, how should a column of numbers be aligned?", options:[
     {t:"Right-aligned, with the same number of decimal places", ok:true, why:"Place values line up, making numbers easy to compare."},
     {t:"Centered", why:"Centered numbers don’t line up by place value."},
     {t:"Left-aligned like text", why:"Left alignment is for text columns."},
     {t:"Alternating left and right for variety", why:"Consistency is the point."}
   ]},
   {id:"t3u4-q38", lesson:"t3u4-l12", level:3, q:"Fatima must chart a staff survey containing names and free-text comments. Which approach best protects the data?", options:[
     {t:"Make the chart on her own device, using only summary figures", ok:true, why:"A spreadsheet or a browser-only tool works. The personal data never leave her computer, and only totals appear in the chart."},
     {t:"Upload the full file to a free online tool and publish the chart", why:"That shares personal data with a company, and some free plans make published work public."},
     {t:"Paste the names into the chart’s source note", why:"That publishes personal data."},
     {t:"Email the file to a friend with a chart tool", why:"That shares personal data without need or permission."}
   ]},
   {id:"t3u4-q39", lesson:"t3u4-l12", level:2, q:"Before you publish a chart with any free online tool, what should you check?", options:[
     {t:"What the free plan makes public, what attribution it adds, and which export formats it allows", ok:true, why:"Free plans differ and change. Some make published charts public or add a credit line; some limit exports to images."},
     {t:"Nothing: free tools are always private", why:"Some free plans make everything you publish public."},
     {t:"Only the colors of its default theme", why:"Colors matter, but the plan’s terms decide who sees your chart and data."},
     {t:"Whether it works without the internet", why:"Online tools need the internet; the important questions are about privacy, attribution and export."}
   ]},
   {id:"t3u4-q72", lesson:"t3u4-l12", level:2, q:"A Python program builds a chart’s alt text from the data. After new data arrive, it prints “Hill had the most, about 1.0 times as many as Bay”. What should you do?", options:[
     {t:"Read it and rewrite the clumsy part before publishing, for example “Hill and Bay had almost the same number”", ok:true, why:"Code keeps the text in step with the data, but a person still checks that it reads well and says the right thing."},
     {t:"Publish it: code can’t make mistakes", why:"The numbers are right, but “1.0 times as many” is confusing. Always read generated text."},
     {t:"Delete the alt text", why:"Readers who can’t see the chart still need it."},
     {t:"Add the colors of the bars to the alt text", why:"Colors don’t fix the clumsy sentence, and they rarely help."}
   ]}
  ]
});

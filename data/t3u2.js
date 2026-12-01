/* Track 3 · Unit 2 · Tidy data in spreadsheets (redone Dec 2026: 11 lessons, one idea each) */
ICA.addUnit({
  id:"t3u2", track:"t3", n:2, title:"Tidy data in spreadsheets", icon:"🧹",
  apps:{ms:"Excel", google:"Google Sheets", libre:"LibreOffice Calc", apple:"Numbers"},
  blurb:"Set up spreadsheets that people and programs can both trust. This unit builds on the spreadsheet basics of Digital Foundations Unit 9. You will decide what one row is, link tables with ID columns, reshape long and wide tables, keep entries consistent, record missing values and dates safely, document your columns, protect the original data, add validation rules and export a CSV file that says exactly what you mean.",
  goals:[
    "Decide what one row (one observation) is, give each variable its own column, and keep one table per sheet",
    "Split data about two kinds of things into two tables, link them with an ID column, and check that the IDs are unique",
    "Reshape a wide table into a long one and back, and check that no value was lost",
    "Enter codes, names, units and notes consistently, and find hidden characters that break matching",
    "Record zeros, blanks and missing values so every program reads them the same way, and describe each column in a data dictionary",
    "Store dates so they survive moving between apps and countries",
    "Keep the original data untouched, add validation rules from the dictionary, and export a CSV file you have checked"
  ],
  read:[
    {book:"dcss", where:"Data Organization in Spreadsheets for Social Scientists: “Introduction”, “Formatting Data Tables in Spreadsheets”, “Metadata”, “Dates as Data”, “Quality Assurance” and “Exporting Data”", note:"The workshop lesson this unit follows. It uses Excel and LibreOffice Calc with real (simplified) interview data from farmers in Mozambique and Tanzania, the SAFI dataset."},
    {book:"wss", where:"Chapter 11, “Advanced Excel Spreadsheets: Statistical and Data Analysis”, Section 11.1 “Understanding Data, Data Validation, and Data Tables”", note:"Background reading on data validation in Excel, with screenshots."}
  ],
  lessons:[
  /* ===================== LESSON 1 · One row = one what? ===================== */
  {id:"t3u2-l1", title:"One row = one what?", minutes:80,
   hook:{q:"A survey sheet records one household’s animals in a single cell: `3, (oxen , cows)`. How many cows does the household have?", options:["3","2","1","You can’t tell from this cell"], answer:3, reveal:"**You can’t tell.** The cell says there are 3 animals, some oxen and some cows, but not how many of each. A person can ask the interviewer. A spreadsheet or a program can’t even add the 3 to anything, because the cell is text. This lesson is about giving every fact its own cell, and every table a clear answer to the question “one row = one what?”."},
   goals:[
     "Say what the variables and the observations are in a real table",
     "Split a cell that holds several facts into one column per fact",
     "Keep one table per sheet, with one header row and no totals inside the data"
   ],
   learn:[
    {h:"Two kinds of reader", body:[
      {lead:"A spreadsheet has two kinds of reader. People use context, color and position. Programs read only the values in the cells."},
      "**Time for this lesson:** about 15 minutes of reading and about 65 minutes of practice. The practice is three Your turn tasks, the Try questions, the check questions and the Apply tasks. Everything **works on a phone** in the Google Sheets app (typing is slower there, so the tables are small).",
      "Digital Foundations Unit 9, in its lesson “Tidy data”, gave three rules for a [[tidy-data|tidy table]]: each row is one record, each column is one variable, and each cell holds one value. If you haven’t done that lesson, do it first. This unit builds on it and goes deeper. It also uses that unit’s phone skills, such as adding a sheet and filling a formula down. Each one is explained again, in short, the first time this unit needs it.",
      "Many people analyze data in a program after the spreadsheet. Two common ones are **R** and **Python**: free programming languages that read a table and calculate with it. This track teaches R in Unit 8. You don’t need either for this unit. They matter here because they read only what is in the cells, so a sheet that is clear to you may still confuse them.",
      "This unit follows a free workshop lesson by Data Carpentry, a nonprofit project that teaches data skills to researchers. Its spreadsheet lesson lists five principles. Each one has a lesson in this unit:",
      {ol:[
        "Put each variable in its own column (this lesson).",
        "Put each observation in its own row (this lesson).",
        "Don’t combine several pieces of information in one cell (this lesson, and Lesson 4).",
        "Leave the raw data raw: never change the original (Lesson 9).",
        "Export the cleaned data to a text format such as CSV (Lesson 11)."
      ]}
    ]},
    {h:"Variables and values", body:[
      "A [[variable-column|variable]] is one property you record for every thing you study: a household’s village, its number of members, how many cows it has. The entries in that column are its **values**. Every value in one column should be the same kind of thing, in the same unit.",
      "The trap is a cell that holds a sentence of information. Data Carpentry’s example records animals as `3, (oxen , cows)`: a count and two kinds of animal squashed together. You can’t add it up, filter it or count the cows. The fix is one column per fact:",
      {ex:"Before:  hh_id  livestock\n         H07    3, (oxen , cows)\n\nAfter:   hh_id  oxen  cows  goats\n         H07    1     2     0", label:"One cell, several facts → one fact per cell", mono:true},
      "(The 1 and 2 are invented to make the example concrete. The original note never said how many of each, which is exactly the problem.)",
      "Two quick tests tell you whether something needs its own column:",
      {list:[
        "**Would you ever sort, filter, count or add up by it?** If yes, it needs its own column. “Village” passes. So does “number of goats”.",
        "**Does the cell hold more than one fact?** `13-A01` (plate 13, well A01) holds two. So does `45 g` (a number and a unit). Use a `plate` column and a `well` column. Put just the number in the cell, and the unit in the column name (`weight_g`)."
      ]},
      {h:"Your turn 1 · works on a phone · about 8 minutes"},
      "In a new spreadsheet, type this table in A1:D4. Type the numbers as plain numbers.",
      {ex:"hh_id  oxen  cows  goats\nH07    1     2     0\nH08    0     3     4\nH09    2     0     1", label:"Type this", mono:true},
      "Then type two formulas in empty cells. `=SUM(C2:C4)` adds the cows column. Expected: **5**. `=SUM(B2:D2)` adds household H07’s animals. Expected: **3**, the same total that the messy cell held, but now every part can be counted."
    ]},
    {h:"Observations: one row = one what?", body:[
      "An [[observation-row|observation]] is one thing you studied, at one time: one household interview, one plot of land, one blood sample, one sale. In a tidy table, each observation has its own row.",
      "So before you build a sheet, answer one question: “**one row = one what?**” Write the answer down, for example in a notes sheet. Here are some answers:",
      {table:[
        ["Columns","One row = one …"],
        ["`date`, `station`, `rain_mm`","station’s rainfall on one day"],
        ["`student_id`, `name`, `birth_year`","student"],
        ["`student_id`, `session_date`, `present`","student at one session"],
        ["`order_id`, `item`, `quantity`","item in one order"]
      ]},
      "If you can’t give one answer, the sheet probably mixes two kinds of observation. Lesson 2 shows how to split it.",
      {key:"Every table should answer “one row = one what?” with a single, short answer."}
    ]},
    {h:"One table per sheet", body:[
      "A program reads every row of a sheet as one observation, across all its columns. So several layouts that look sensible to people mislead programs:",
      {table:[
        ["Layout","Why it causes trouble","Instead"],
        ["Two tables side by side on one sheet","Row 4 seems to be one observation, but holds two unrelated records","One table per sheet"],
        ["A new tab for each day, site or person","The tabs drift apart, and must be combined before any analysis","One table with a `day`, `site` or `person` column"],
        ["The header row repeated every 30 rows","The repeated headers are read as records","Freeze the header row instead"],
        ["Two header rows (“week 4” above “date, weight”)","Programs expect one row of names","One header row: `date_4`, `weight_4`, or a `week` column"],
        ["A title, a total or a note inside the data","It is read as a record","Put it on another sheet"]
      ]},
      "The table follows Data Carpentry’s list of common spreadsheet errors. Freezing the header row is in Digital Foundations Unit 9, lesson “Sort, filter, freeze and validate”.",
      {h:"Your turn 2 · works on a phone · about 12 minutes"},
      "Mei kept one tab per day. The Mon tab holds Ana 3 hours and Ben 2 hours. The Tue tab holds Ana 4 hours and Chen 1 hour. Combine them into **one** table on a new sheet, with the headers `day`, `name`, `hours` in A1:C1 and four rows below.",
      {tip:"**New sheet on a phone.** In the Google Sheets app, tap **+** at the bottom left; a new tab appears at the bottom. To give it a name, tap the tab, tap it again and choose **Rename**. In the Excel app, tap the sheets button at the bottom, then **+**; touch and hold a tab to rename it."},
      "Then type `=SUMIF(B2:B5, \"Ana\", C2:C5)`. SUMIF adds the hours in the rows where the name is Ana (Digital Foundations Unit 9, lesson “Counting and adding with conditions”). Expected: **7**. Then type `=SUMIF(A2:A5, \"Tue\", C2:C5)`. Expected: **5**. With one tab per day, each of these questions needed a formula on every tab.",
      "If a formula with quotes gives an error, check that the quotes are straight (`\"`), not curly (“ ”). On an iPhone you can stop the curly ones in **Settings → General → Keyboard → Smart Punctuation**.",
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "In the same sheet, add a row 6 that says `Total` in A6 and `10` in C6, as many people do. Now type `=SUM(C2:C6)` in an empty cell. Expected: **20**, not 10. The total row was counted as if it were a record. Delete row 6, and the sum goes back to **10**. (To delete a row on a phone, tap its number at the left edge, tap it again and choose **Delete row**.)"
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“A cell can hold a short note with the number.”** Then the cell is text, and sums skip it. Put the note in its own column.",
        "**“More tabs make a workbook more organized.”** For data, one table with an extra column is better than a tab per day or per site. Tabs are fine for notes, lists and different kinds of observation.",
        "**“A total row at the bottom is harmless.”** Any later SUM, sort or filter treats it as a record. Calculate totals somewhere else.",
        "**“Tidy tables look ugly, so they are wrong.”** They are made for working. Build pretty summaries from them."
      ]}
    ]}
   ],
   try:[
    {id:"t3u2-l1-x1", after:1, type:"sort", q:"Kenji is designing a sheet for a community bike-repair café. For each item, is it fine as one column, or should it be changed (split into columns, or part of it moved)?", buckets:["Fine as one column","Change it (split or move part of it)"], items:[
      {t:"Visit date", b:0, why:"One fact per row: the date of that repair visit."},
      {t:"“Flat tire, fixed in 20 min”", b:1, why:"Two facts: the problem (flat tire) and the time taken (20). Use a `problem` column and a `minutes` column."},
      {t:"“45 kg”", b:1, why:"A number and a unit. Put `45` in the cell and the unit in the column name (`weight_kg`)."},
      {t:"Bike type, chosen from city, mountain, cargo or child", b:0, why:"One category per row. A dropdown list (Lesson 10) keeps the spelling consistent."},
      {t:"“Ana Souza, 0412 555 019”", b:1, why:"A name and a phone number are two facts: two columns, with the phone stored as text."},
      {t:"Number of volunteers on shift", b:0, why:"A single count per visit: a number you could average."}
    ]},
    {id:"t3u2-l1-x8", after:2, type:"match", q:"Match each sheet’s columns with its answer to “one row = one what?”.", pairs:[
      ["`date`, `shop`, `sales`","One shop on one day","Each row holds one shop’s sales for one date."],
      ["`member_id`, `name`, `joined`","One member","Each member appears once, with facts that don’t change from visit to visit."],
      ["`member_id`, `class_date`, `attended`","One member at one class","A member appears once for every class, so attendance can be counted."],
      ["`order_id`, `product`, `quantity`","One product in one order","An order with three products has three rows."]
    ]},
    {id:"t3u2-l1-x3", after:3, type:"spot", q:"Here is the top of a sheet Lucía inherited. Tap every feature that stops it being one clean table that a program can read.", ask:"breaks the table", mono:true, parts:[
      "Row 1: ", {t:"Survey 2026 (title in A1)", flag:true, why:"A title above the headers means the first row isn’t variable names. Put titles and notes on a separate sheet."}, "\nRow 2: ", {t:"hh_id | village | members", flag:false, why:"One header row with short, unique names: what programs expect."}, "\nRow 3: ", {t:"H01 | Kibo | 7", flag:false, why:"A clean record."}, "\nRow 4: ", {t:"H02 | Mto | 4      Plot table: P1 maize 0.5", flag:true, why:"A second table placed beside the first. A program reads row 4 as one observation mixing household H02 with plot P1."}, "\nRow 5: ", {t:"H03 | Kibo | 5", flag:false, why:"A clean record."}, "\nRow 6: ", {t:"hh_id | village | members", flag:true, why:"A repeated header row becomes a fake record. Freeze the real header instead."}, "\nRow 7: ", {t:"Total members: 16", flag:true, why:"A total isn’t an observation. Calculate it somewhere else, from the data."}
    ]}
   ],
   apply:{intro:"Turn a sheet made for reading into one tidy table. Both tasks **work on a phone**.", tasks:[
     {t:"Combine two weekly tabs into one table (works on a phone, about 20 minutes)", app:{
       all:["A volunteer log has one tab per week, each with a Total row. Week 1: Ana 3 hours, Ben 2 hours, Total 5. Week 2: Ana 4, Ben 1, Chen 2, Total 7.","On a new sheet, type one table with the headers `week`, `name`, `hours` and one row per person per week. Leave out the totals. (Five rows.)","Check with three formulas. `=SUM(C2:C6)` should give **12**. `=COUNTA(B2:B6)` should give **5**. `=SUMIF(B2:B6, \"Ana\", C2:C6)` should give **7**.","Write “one row = one person in one week” in a cell on a separate notes sheet."]
     }, write:"What did the weekly tabs and Total rows make harder? Which formula would have broken if you had kept a Total row?"},
     {t:"Check a sheet of your own (works on a phone, about 10 minutes)", how:["Open any sheet you use: a budget, a club list, a reading log.","Write its answer to “one row = one what?”. If you can’t give one short answer, note what is mixed together.","List any cells that hold more than one fact, and any titles, totals or blank rows inside the data. Fix one of them."], write:"Your sheet’s “one row = one what?”, and the one thing you fixed"}
   ], proof:"A tidy volunteer table (12 hours in total, 7 for Ana) and a note of what one row means in a sheet of your own."},
   read:[
    {book:"dcss", where:"Data Organization in Spreadsheets for Social Scientists → “Formatting Data Tables in Spreadsheets” (sections “Tidy data in spreadsheets” and “Using multiple tabs”)"},
    {book:"dcss", where:"Background reading: Data Organization in Spreadsheets for Social Scientists → “Introduction” (“Problems with Spreadsheets”)"}
   ]
  },
  /* ===================== LESSON 2 · Linked tables and ID columns ===================== */
  {id:"t3u2-l6", title:"Linked tables and ID columns", minutes:95,
   hook:{q:"A plots sheet repeats each household’s village on every plot row. Household H01 farms 12 plots. The village name was misspelled, and someone corrects it on 11 of the 12 rows. What does a count of plots per village show now?", options:["The right counts","One plot counted under a village that doesn’t exist","An error message","Nothing changes"], answer:1, reveal:"**One plot is counted under the misspelled village.** When one fact is typed on many rows, every copy must change together, and the copy that was missed now disagrees. The fix is to store each fact once: household facts in a households table, plot facts in a plots table, linked by a household ID. This lesson shows how."},
   goals:[
     "Split data about two kinds of things into two tables linked by an ID column",
     "Say what makes a good ID column",
     "Check that every ID in a column is unique with COUNTIF",
     "Bring a fact from one table into the other with a lookup"
   ],
   learn:[
    {h:"Two kinds of observation, two tables", body:[
      {lead:"Some data describes two kinds of thing at once. A household has one village, but it may farm several plots."},
      "**Time for this lesson:** about 15 minutes of reading and about 80 minutes of practice. The practice is four Your turn tasks, the Try questions, the check questions and the Apply tasks. Everything **works on a phone**.",
      "If you force households and plots into one table, you must either repeat the household facts on every plot row, or spread the plots across columns (`plot1_crop`, `plot2_crop` …). Both cause trouble. The researchers Karl Broman and Kara Woo suggest a **set of rectangles** instead: one table for each kind of observation, linked by an ID column.",
      {fig:'<svg viewBox="0 0 340 318"><defs><marker id="m321" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><text x="10" y="20">households: one row = one household</text><rect class="d-panel" x="10" y="30" width="320" height="24" stroke-width="1"/><rect class="d-soft" x="10" y="54" width="320" height="48" stroke-width="1"/><rect class="d-gold" x="10" y="30" width="90" height="72" stroke-width="2"/><path class="d-soft" d="M10,78 L330,78 M210,30 L210,102" stroke-width="1"/><text x="18" y="47">hh_id</text><text x="108" y="47">village</text><text x="218" y="47">members</text><text x="18" y="71">H01</text><text x="108" y="71">Kibo</text><text x="322" y="71" text-anchor="end">7</text><text x="18" y="95">H02</text><text x="108" y="95">Mto</text><text x="322" y="95" text-anchor="end">4</text><path class="d-ink" d="M55,108 C55,140 135,135 135,166" stroke-width="2" fill="none" marker-end="url(#m321)"/><text x="160" y="140">the same ID links them</text><text x="10" y="186">plots: one row = one plot</text><rect class="d-panel" x="10" y="196" width="320" height="24" stroke-width="1"/><rect class="d-soft" x="10" y="220" width="320" height="72" stroke-width="1"/><rect class="d-gold" x="90" y="196" width="80" height="96" stroke-width="2"/><path class="d-soft" d="M10,244 L330,244 M10,268 L330,268 M250,196 L250,292" stroke-width="1"/><text x="18" y="213">plot_id</text><text x="98" y="213">hh_id</text><text x="178" y="213">crop</text><text x="258" y="213">area_ha</text><text x="18" y="237">P1</text><text x="98" y="237">H01</text><text x="178" y="237">maize</text><text x="322" y="237" text-anchor="end">0.5</text><text x="18" y="261">P2</text><text x="98" y="261">H01</text><text x="178" y="261">beans</text><text x="322" y="261" text-anchor="end">0.2</text><text x="18" y="285">P3</text><text x="98" y="285">H02</text><text x="178" y="285">maize</text><text x="322" y="285" text-anchor="end">0.8</text><text class="s" x="10" y="312">hh_id is unique in households, repeated in plots</text></svg>', alt:"Two small tables. The top table, households, has one row per household with columns hh_id, village and members: H01 Kibo 7, H02 Mto 4. The bottom table, plots, has one row per plot with columns plot_id, hh_id, crop and area in hectares: P1 H01 maize 0.5, P2 H01 beans 0.2, P3 H02 maize 0.8. The hh_id column is highlighted in both tables, and an arrow joins them, labeled the same ID links them. A note says hh_id is unique in households and repeated in plots.", cap:"Two kinds of observation, two tables. Each household fact is written once; each plot fact is written once."},
      "Now nothing is typed twice. Average household size uses the first table. Total maize area uses the second. A question that needs both, such as plot area per village, links them through `hh_id`. Digital Foundations Unit 12, lesson “Flat files and relational databases”, shows the same idea in a database.",
      {h:"Your turn 1 · works on a phone · about 18 minutes"},
      "Make the two tables from the picture, in one new spreadsheet with two sheets. Name the first sheet `households` and the second `plots`. The names matter: a formula later in this lesson finds the sheet by its name. (On a phone: tap **+** at the bottom to add a sheet; tap a tab, tap it again and choose **Rename**. Lesson 1 has the Excel steps.)",
      "On the `households` sheet, type `hh_id`, `village`, `members` in A1:C1 and the two households below. On the `plots` sheet, type `plot_id`, `hh_id`, `crop`, `area_ha` in A1:D1 and the three plots below. Type the areas as plain numbers.",
      "Check each table. On the plots sheet, `=SUMIF(C2:C4, \"maize\", D2:D4)` should give **1.3**. On the households sheet, `=AVERAGE(C2:C3)` should give **5.5**. Keep both sheets: you will use them again in this lesson."
    ]},
    {h:"What makes a good ID column", body:[
      "An ID column (or [[primary-key-sheet|key column]]) names each row of a table: `hh_id`, `plot_id`, `sample_id`. It lets you link tables, find duplicates, put rows back in order after sorting, and talk about one record (“H07 has a typo”). A good ID is:",
      {list:[
        "**Unique** within its table, and never reused, even if a record is deleted.",
        "**Stable:** don’t build it from things that change, such as a last name or a row number.",
        "**Stored as text** when it has leading zeros or letters (`0071`, `H07`), so the app can’t change it. Digital Foundations Unit 9, lesson “Formats, rounding and codes”, shows how.",
        "**Written one way:** not `153`, `mouse153` and `mouse-153F` for the same animal."
      ]},
      "In the plots table, `hh_id` is **not** unique: H01 farms two plots. That is correct. In the households table, the same column must be unique, because there one row is one household."
    ]},
    {h:"Check that an ID is unique", body:[
      "COUNTIF can count how many times each ID appears. Put this in the first empty column of row 2, then fill it down:",
      {ex:"=COUNTIF($A$2:$A$500, A2)", label:"A duplicate check for IDs in column A", mono:true},
      {list:[
        "`$A$2:$A$500` is the whole ID column. The `$` signs lock it, so it stays the same when you fill the formula down. (Digital Foundations Unit 9, lesson “Copying formulas: relative and absolute references”.)",
        "`A2` is this row’s ID. It has no `$`, so it becomes A3, A4 … in the rows below.",
        "The result is how many times this row’s ID appears in the whole column. **1** is good. Anything above 1 is a duplicate."
      ]},
      {ex:"A (hh_id)   B  =COUNTIF($A$2:$A$6, A2)\nH01         1\nH02         2   ← appears twice\nH03         1\nH02         2   ← appears twice\nH05         1", label:"Worked example: finding a duplicate ID", mono:true},
      "Both copies of a duplicate show 2. Before you fix one, check which record each row really is. Two different samples may have been given the same label by mistake.",
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "Open the Formula Lab’s practice sheet (link below). If it isn’t empty, tap **Clear the sheet** twice. Tap A1 and type `id`, then tap **Enter**; the next cell down is selected for you. In A2:A7 type `S01`, `S02`, `S03`, `S02`, `S04`, `S01`.",
      "Tap B2 and type `=COUNTIF($A$2:$A$7, A2)`, then tap **Enter**. Tap B2 again and tap **Copy down ↓** five times, so the formula fills B3:B7. Expected in B2:B7: **2, 2, 1, 2, 1, 2**. S01 and S02 each appear twice. Now change A7 to `S05`. Expected: B2 and B7 drop to **1**, and only the two S02 rows still show 2. Use your browser’s Back button to return here.",
      {lab:"practice", t:"Your turn 2: count how often an ID appears (practice sheet)"},
      {h:"Your turn 3 · works on a phone · about 10 minutes"},
      "On your plots sheet, add a fourth row with the plot ID `P2` again (a deliberate duplicate). In E2, type `=COUNTIF($A$2:$A$5, A2)` and fill it down to E5.",
      {tip:"**Fill down on a phone.** Tap E2, tap it again and choose **Copy**. Then select E3:E5. In the Google Sheets app, tap E3 and drag the blue dot at its corner down to E5. In the Excel app, drag the round handle instead. Tap the selection again and choose **Paste**. The formula’s references move down one row for each row, just as with dragging on a computer. To delete a column, tap its letter at the top, tap it again and choose **Delete column**."},
      "Expected: **1, 2, 1, 2**. Change the second P2 to `P4`. Expected: all four show **1**. Then delete row 5 and the helper column E, so you are back to three plots."
    ]},
    {h:"Linking the tables with a lookup", body:[
      "To answer a question that needs both tables, bring the fact you need across with a lookup. XLOOKUP finds a value in one column and returns the value from the same row of another column (Digital Foundations Unit 9, lesson “Looking things up”). On the plots sheet, in E2:",
      {ex:"=XLOOKUP(B2, households!$A$2:$A$3, households!$B$2:$B$3)", label:"Bring each plot’s village from the households sheet", mono:true},
      {list:[
        "`B2` is this plot’s `hh_id`: the value to find.",
        "`households!$A$2:$A$3` is where to look: the ID column on the households sheet. `households!` names the sheet.",
        "`households!$B$2:$B$3` is what to bring back: the village column, locked with `$` so the formula can be filled down."
      ]},
      "Filled down to E4, it gives **Kibo, Kibo, Mto**. Now `=SUMIF(E2:E4, \"Kibo\", D2:D4)` gives the plot area in Kibo: **0.7** hectares. If a plot’s ID is missing from the households sheet, XLOOKUP shows **#N/A**, which is often how a typo in an ID is found.",
      {tip:"XLOOKUP works in Excel for Microsoft 365, Excel 2021 and later, Google Sheets and LibreOffice 24.8 and later. In older Excel, use `=VLOOKUP(B2, households!$A$2:$B$3, 2, FALSE)`. LibreOffice writes a sheet name with a dot: `$households.$A$2:$A$3`."},
      {h:"Your turn 4 · works on a phone · about 8 minutes"},
      "Type the XLOOKUP formula in E2 of your plots sheet and fill it down to E4. Expected: **Kibo, Kibo, Mto**. Then type `=SUMIF(E2:E4, \"Mto\", D2:D4)`. Expected: **0.8**.",
      "**If you see #REF!**, the formula can’t find a sheet called `households`. Check the tab’s name at the bottom: it must be exactly `households`, not `Sheet1` or `Households `. Rename the tab, and the formula works."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“Repeating the village on every plot row is harmless.”** It invites copies that disagree. Store household facts once and link by ID.",
        "**“Row numbers are good enough as IDs.”** They change whenever you sort, insert or delete rows. Use a real ID column.",
        "**“An ID that appears twice must be a typed-in copy.”** It may be two real records with the same label. Check before deleting.",
        "**“Two tables are harder to analyze than one.”** A lookup joins them in one formula whenever a question needs both."
      ]}
    ]}
   ],
   try:[
    {id:"t3u2-l1-x2", after:0, type:"mcq", q:"A school club records each student’s name, grade level and three test scores, plus every lunchtime session each student attended. What is the best structure?", options:[
      {t:"Two tables, students and attendance, linked by a student ID", ok:true, why:"Right. Students has one row per student; attendance has one row per student per session. They are different kinds of observation, and the student ID links them without repeating names and grade levels on every attendance row."},
      {t:"One table with a column for every session date (session_1, session_2 …) added as the term goes on", why:"That table grows sideways without limit, and the session date is hidden in the column names. Attendance is easier to count and filter as rows."},
      {t:"A tab for each student, holding their scores and attendance", why:"Dozens of tabs drift apart, and you’d have to combine them all before answering any question about the club."},
      {t:"One table with one row per session, listing all attending students’ names in one cell", why:"Many names in one cell breaks “one value per cell”: you can’t count a student’s attendance without splitting the text."}
    ]},
    {id:"t3u2-l1-x6", after:2, type:"mcq", q:"Hana adds a helper column next to her sample IDs with `=COUNTIF($A$2:$A$300, A2)` filled down. Four rows show **2**. What does that tell her?", options:[
      {t:"Some IDs appear twice; she should check each copy before fixing them", ok:true, why:"Right. A count above 1 means that ID appears more than once. Both copies of a repeated ID show 2, so four rows of 2 means two IDs are each used twice. She should check which sample each row really is before changing anything."},
      {t:"All four rows are second copies of samples entered earlier, so she can safely delete them", why:"COUNTIF shows 2 on **both** copies of a duplicated ID, as well as the second. And a duplicate ID may be two different samples given the same label, so deleting could lose real data."},
      {t:"The formula is wrong: COUNTIF can’t count text", why:"COUNTIF counts text matches perfectly well; that’s what it’s doing here."},
      {t:"Those IDs are stored as numbers instead of text", why:"Storage type affects leading zeros, not how many times an ID appears. A count of 2 means a repeat."}
    ]},
    {id:"t3u2-l1-x7", after:3, type:"explain", q:"A researcher keeps one sheet with a row per plot: each row repeats the household’s village and number of members, then gives the plot’s crop and area. Explain why splitting this into two tables linked by `hh_id` is better.", hint:"Ask “one row = one what?” for each piece of information.", model:"Village and household size describe the household. Crop and area describe each plot. They are two kinds of observation. In one plot-level sheet, household facts are typed again on every plot row. This wastes effort and invites copies that disagree, such as the same household listed in two villages. A households table (one row per household) and a plots table (one row per plot) both carry `hh_id`. They store each fact once, and a lookup can still join them for questions like plot area per village.", points:["Identifies two kinds of observation: households and plots", "Explains the problem of repeating household facts on every row", "Describes two tables linked by the `hh_id` ID column", "Says the tables can be joined again, for example with a lookup"]}
   ],
   apply:{intro:"Check a list of IDs, then link tables of your own. The first task **works on a phone**.", tasks:[
     {t:"Find duplicate IDs in a list (works on a phone, about 10 minutes)", app:{
       ms:["In A1:A7 type `sample_id` and then `S01`, `S02`, `S03`, `S02`, `S05`, `S06`.","In B2 type `=COUNTIF($A$2:$A$7, A2)` and press [[kbd:Enter]]. Fill it down to B7 (drag the small square at the cell’s corner).","Expected: **1, 2, 1, 2, 1, 1**. Sort or filter column B to bring the 2s together. Change the second S02 to `S04`, check that every row shows 1, then delete column B."],
       google:["In A1:A7 type `sample_id` and then `S01`, `S02`, `S03`, `S02`, `S05`, `S06`.","In B2 type `=COUNTIF($A$2:$A$7, A2)`. Fill it down to B7: on a computer, drag the small square at the cell’s corner; on a phone, copy B2, select B3:B7 and paste.","Expected: **1, 2, 1, 2, 1, 1**. Change the second S02 to `S04`, check that every row shows 1, then delete column B."],
       libre:["In A1:A7 type `sample_id` and then `S01`, `S02`, `S03`, `S02`, `S05`, `S06`.","In B2 type `=COUNTIF($A$2:$A$7; A2)` and fill it down to B7. (LibreOffice uses semicolons between the parts; in some language settings it shows commas.)","Expected: **1, 2, 1, 2, 1, 1**. Change the second S02 to `S04`, check that every row shows 1, then delete column B."],
       apple:["In a new table, type `sample_id` in the header cell and then `S01`, `S02`, `S03`, `S02`, `S05`, `S06` below.","In the next column’s first body cell type `=COUNTIF($A$2:$A$7,A2)` and press [[kbd:Return]]. Fill it down by dragging the yellow dot.","Expected: **1, 2, 1, 2, 1, 1**. Change the second S02 to `S04`, check that every row shows 1, then delete the helper column."]
     }},
     {t:"Link two tables of your own (works on a phone, about 20 minutes)", how:["Pick data with two kinds of thing: books and loans, members and payments, recipes and ingredients.","Make one table per kind, each with an ID column. Check the IDs in the first table with the COUNTIF helper.","In the second table, bring one fact across with XLOOKUP (or VLOOKUP in older Excel), and use it in one SUMIF or COUNTIF."], write:"Your two tables’ answers to “one row = one what?”, and the question your lookup helped answer"}
   ], proof:"Households and plots tables linked by `hh_id`, a duplicate found and fixed with COUNTIF, and a lookup that brings the village into the plots table (Kibo 0.7 ha, Mto 0.8 ha)."},
   read:[
    {book:"dcss", where:"Data Organization in Spreadsheets for Social Scientists → “Formatting Data Tables in Spreadsheets” (section “Using multiple tables”)"}
   ]
  },
  /* ===================== LESSON 3 · Long and wide tables ===================== */
  {id:"t3u2-l7", title:"Long and wide tables", minutes:80,
   hook:{q:"A wide table has one row for each of 3 weather stations and one column for each of 3 months of rainfall. You rearrange it so that each row holds one station’s rainfall in one month. How many data rows will it have?", options:["3","6","9","12"], answer:2, reveal:"**9.** Every station-and-month pair becomes one row: 3 stations × 3 months = 9. The two tables hold the same nine numbers in different shapes, called **wide** and **long**. This lesson shows when each shape helps, and how to move between them without losing a value."},
   goals:[
     "Recognize long and wide layouts and say what one row means in each",
     "Work out how many rows a long table will have",
     "Reshape a wide table into a long one by hand, and check that nothing was lost",
     "Turn a long table into a wide summary with a pivot table"
   ],
   learn:[
    {h:"The same numbers in two shapes", body:[
      {lead:"The same numbers can be laid out in two shapes, called wide and long."},
      "**Time for this lesson:** about 15 minutes of reading and about 65 minutes of practice. The practice is three Your turn tasks, the Try questions, the check questions and the Apply tasks. Your turn 3 and the first Apply task **need a computer**; everything else works on a phone.",
      "Here are monthly rainfall readings from three weather stations, in both shapes:",
      {ex:"WIDE (one row per station)\nstation  jan_mm  feb_mm  mar_mm\nA        80      62      95\nB        41      30      58\nC        12      9       20\n\nLONG (one row per station per month)\nstation  month  rain_mm\nA        jan    80\nA        feb    62\nA        mar    95\nB        jan    41\n…        …      …   (9 rows in all)", label:"Wide and long: the same nine numbers", mono:true},
      "In [[wide-format|wide format]], each repeated measurement gets its own column. In [[long-format|long format]], the thing that changes (the month) becomes a column of its own, and each measurement gets its own row.",
      "**Counting rows:** a long table has one row for every unit-and-measurement pair. Here that is 3 stations × 3 months = 9 rows. The `station` column doesn’t multiply anything; it is repeated on each row.",
      {h:"Your turn 1 · works on a phone · about 12 minutes"},
      "Reshape the wide table by hand. On a new sheet, type `station`, `month`, `rain_mm` in A1:C1. Then type the nine rows: all three months for station A, then for B, then for C.",
      "Check that nothing was lost. `=SUM(C2:C10)` should give **407**, the same as adding all nine numbers of the wide table. `=SUMIF(A2:A10, \"B\", C2:C10)` should give **129** (41 + 30 + 58)."
    ]},
    {h:"Which shape is tidy?", body:[
      "It depends on what one observation is. If one observation is “one station’s rainfall in one month”, the long table is tidy, and month is a variable. If you only compare stations, and the months are few and fixed, the wide table is easy to read, and many people store it that way. Data Carpentry’s livestock table (columns for oxen, cows, goats) is wide too. That is reasonable for counts that every household is asked about.",
      {table:[
        ["","Long","Wide"],
        ["Good for","Filtering, SUMIF, pivot tables, charts in most tools, adding a new month","Reading by eye, typing a few fixed measurements"],
        ["Grows by","Adding rows","Adding columns"],
        ["Watch out for","Many repeated labels","Column names that hide a variable (`jan_mm` holds a month and a unit)"]
      ]},
      {key:"Store long when in doubt. Show wide when people need to read it."}
    ]},
    {h:"Long tables make questions short", body:[
      "In a long table, one SUMIF answers “how much in February?” or “how much at station B?”. In the wide table, “February” is a column name, not a value, so no condition can pick it out. You would need a different formula for each question.",
      {ex:"=SUMIF(B2:B10, \"feb\", C2:C10)   → 101   (62 + 30 + 9)\n=SUMIF(A2:A10, \"C\", C2:C10)     → 41    (12 + 9 + 20)", label:"Worked example: two questions, one pattern", mono:true},
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "Open the Formula Lab challenge “SUMIF: one person’s hours”. Its table is long: one row per person per day. Solve the challenge: in C10, add up Amara’s hours with `=SUMIF(A2:A9, \"Amara\", C2:C9)`. If the formula bar already holds a formula, delete it first. Expected: **11**, and the lab says the answer is right. Then use your browser’s Back button.",
      {lab:"fl-sumif", t:"Your turn 2: a question answered from a long table"}
    ]},
    {h:"Reshaping between them", body:[
      "**Long to wide** is easy with a [[pivot-table|pivot table]]: station as rows, month as columns, and the sum of rain_mm as values ({{pivot-tables}}). The long data stays untouched underneath, and the pivot table updates when you refresh it.",
      "**Wide to long** takes more work in a spreadsheet:",
      {list:[
        "**By hand (any app, fine for small tables):** stack the values as you did in Your turn 1, then compare the totals.",
        "**Desktop Excel:** Power Query can do it in one step. Select the table and choose **Data → From Table/Range**. Select the station column, then **Transform → Unpivot Other Columns**. Rename the new columns and choose **Close & Load**."
      ]},
      "Copying by hand is where mistakes creep in. Broman and Woo advise against rearranging existing data by copy and paste when you can avoid it. Always compare a total before and after. In Unit 9 you will reshape with one line of R ({{reshaping-data}}), which also keeps a record of what was done.",
      {h:"Your turn 3 · needs a computer · about 10 minutes"},
      "Open your long table from Your turn 1 in a browser or desktop app, and make a pivot table (Apply task 1 gives the steps for each app). Expected: rows A, B and C, one column per month, and the same nine numbers as the wide table. In Google Sheets and LibreOffice the months come out as **feb, jan, mar** (A to Z); the numbers are the same.",
      "**Phone only?** Rebuild one column of the wide table instead. In your long table, type `=SUMIF(B2:B10, \"jan\", C2:C10)`. Expected: **133** (80 + 41 + 12), the total of the wide table’s jan_mm column."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“Tidy means long, always.”** Tidy means each variable has a column and each observation a row. Whether that is long or wide depends on what an observation is.",
        "**“A pivot table changes my data.”** It builds a summary. The long data underneath stays the same.",
        "**“If the long table has more rows, it has more data.”** It holds the same values, arranged one per row.",
        "**“Reshaping by hand is safe if I’m careful.”** Check it with a total before and after, every time."
      ]}
    ]}
   ],
   try:[
    {id:"t3u2-l1-x4", after:0, type:"number", q:"A wide sheet has one row for each of **40** households and a column for each of **4** kinds of livestock (oxen, cows, goats, chickens), plus the `hh_id` column. Tomás reshapes it into a long table with the columns `hh_id`, `animal` and `count`. How many data rows (not counting the header) will the long table have?", answer:160, tol:0, unit:"rows", why:"Each household-and-animal pair becomes one row: 40 households × 4 kinds of livestock = **160** rows. The hh_id column doesn’t multiply anything; it’s repeated on each of the 160 rows.", wrongs:[
      {v:40, tol:0, why:"40 is the number of rows in the wide table. In the long table each household needs one row per kind of animal: 40 × 4 = 160."},
      {v:200, tol:0, why:"That multiplies by 5, counting hh_id as if it were a kind of livestock. Only the 4 livestock columns turn into rows: 40 × 4 = 160."},
      {v:44, tol:0, why:"That adds households and animal types. Each household gets a row for each animal: multiply, 40 × 4 = 160."}
    ], hint2:"Count the pairs: every household with every kind of animal."},
    {id:"t3u2-l1-x5", after:3, type:"match", q:"Match each layout with the best description of it.", pairs:[
      ["station | jan_mm | feb_mm | mar_mm","Wide: months are spread across columns","Each month has its own column, so the month is hidden in the column names."],
      ["station | month | rain_mm","Long: month is a variable with its own column","Each reading has its own row; adding April means adding rows, not columns."],
      ["A pivot table with stations as rows and months as columns","A wide summary built from long data","Pivot tables turn long data into wide summaries without changing the source."],
      ["hh_id | village | members, and separately plot_id | hh_id | crop","Two linked tables for two kinds of observation","Households and plots are different things, joined by hh_id."]
    ]},
    {id:"t3u2-l7-x1", after:3, type:"mcq", q:"Priya reshapes a wide table of 12 products × 4 quarters into a long table by copying and pasting. What is the quickest way to catch a value she pasted twice or missed?", options:[
      {t:"Compare the sum of the long table’s value column with the sum of all the wide table’s values", ok:true, why:"Right. A missed or doubled value changes the total, so the two sums no longer match. Also check the row count: 12 × 4 = 48."},
      {t:"Sort the long table A to Z by product", why:"Sorting puts rows in order, but a doubled or missing value still looks normal in the list."},
      {t:"Make the header row bold", why:"Formatting doesn’t check any values."},
      {t:"Count the columns of the long table", why:"The long table always has three columns (product, quarter, value), whether or not a value went missing."}
    ]}
   ],
   apply:{intro:"Make a wide summary from long data, then reshape a table of your own. The pivot table **needs a computer**; the second task works on a phone.", tasks:[
     {t:"Build a wide summary with a pivot table (needs a computer, about 15 minutes)", app:{
       ms:["Make (or open) the long table `station, month, rain_mm` with the nine rows from the lesson.","Click inside it and choose **Insert → PivotTable** → **OK**. Drag **station** to Rows, **month** to Columns and **rain_mm** to Values (Sum).","Expected: the nine numbers of the wide table. Excel usually orders the months jan, feb, mar, because it knows month names."],
       google:["Open the long table `station, month, rain_mm` in a browser on a computer. (The Sheets phone app may not offer pivot tables.)","Select it and choose **Insert → Pivot table** → **Create**. In the editor, add **station** under Rows, **month** under Columns and **rain_mm** under Values (SUM).","Expected: the nine numbers of the wide table. The months come out as feb, jan, mar (A to Z); the numbers are the same."],
       libre:["Make (or open) the long table `station, month, rain_mm` with the nine rows from the lesson.","Click inside it and choose **Insert → Pivot Table** → **Current selection** → **OK**. Drag **station** to Row Fields, **month** to Column Fields and **rain_mm** to Data Fields (Sum), then **OK**.","Expected: the nine numbers of the wide table, with the months as feb, jan, mar (A to Z) and a Total Result column."],
       apple:["Make the long table `station, month, rain_mm` with the nine rows from the lesson.","On a Mac, select the table and choose **Table → Create Pivot Table**. The **Organize** sidebar opens at **Pivot Options**.","Add station to **Rows**, month to **Columns** and rain_mm to **Values** (Sum). Expected: the nine numbers of the wide table."]
     }},
     {t:"Reshape a wide table of your own (works on a phone, about 15 minutes)", how:["Find or invent a small wide table: weekly hours per person, monthly bills per type, test scores per subject.","Work out how many rows its long version will have (units × measured columns).","Type the long version and check the row count, and that the total of the value column matches the total of the wide table."], write:"Your row count and your two totals"}
   ], proof:"A long rainfall table that adds up to 407, a SUMIF answered from a long table, and a pivot table (or a SUMIF check on a phone) that rebuilds the wide view."},
   read:[
    {book:"dcss", where:"Data Organization in Spreadsheets for Social Scientists → “Formatting Data Tables in Spreadsheets” (section “Tidy data in spreadsheets”)"}
   ]
  },
  /* ===================== LESSON 4 · Consistent codes and column names ===================== */
  {id:"t3u2-l2", title:"Consistent codes and column names", minutes:75,
   hook:{q:"A survey sheet will be analyzed later in R or Python. Which column name will cause the most trouble there?", options:["`weight_kg`","`WeightKg`","`Weight (kg)`","`weight`"], answer:2, reveal:"**`Weight (kg)`.** The space and the parentheses mean something in code, so a program can’t use the name as it is. You must wrap it in quotes or special marks every time. `weight_kg` says the same thing and works everywhere. This lesson covers names like this, and the other habit that saves the most cleaning time: entering everything the same way every time."},
   goals:[
     "Use one code for each category and one form for each ID",
     "Choose column names that work in analysis programs",
     "Keep units, notes and comments out of the value cells",
     "Record decisions in columns, not in color, and fill every row"
   ],
   learn:[
    {h:"The first rule: be consistent", body:[
      {lead:"Karl Broman and Kara Woo wrote a well-known paper on organizing spreadsheet data. They call consistency the first rule: whatever you do, do it the same way every time."},
      "Consistency is cheap when you type and expensive to fix later. Their list, with everyday examples:",
      {list:[
        "**Categories:** one code for each. Not `M`, `male` and `Male`, but one of them, always.",
        "**IDs:** one form. Not `153`, `mouse153` and `mouse-153F` for the same animal.",
        "**Column names across files:** if the first batch calls it `glucose_10wk`, the second batch shouldn’t call it `gluc_10weeks`.",
        "**Layout across files:** the same columns in the same order, so files can be combined.",
        "**Notes:** the same phrase for the same situation, not `dead` one day and `Dead` the next."
      ]},
      "Digital Foundations Unit 9, lesson “Tidy data”, showed that COUNTIF ignores capital letters but not spaces. Programs such as R and Python are stricter: they treat `Male` and `male` as two different categories. So a column that looks fine in a spreadsheet can split into extra categories later.",
      "One quick test: count each allowed value with COUNTIF and add the counts. If the sum equals the number of filled cells, every entry is one of the allowed values.",
      "**Time for this lesson:** about 15 minutes of reading and about 60 minutes of practice. The practice is three Your turn tasks, the Try questions, the check questions and the Apply tasks. Everything **works on a phone**.",
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      "Open the Formula Lab’s practice sheet (link below). If it isn’t empty, tap **Clear the sheet** twice. A status column should hold only Done, Waiting or In progress. Tap A1, type `status` and tap **Enter**; the cell below is selected next. In A2:A7 type `Done`, `Waiting`, `In progress`, `done`, `Wating`, `Done`. (Yes, `Wating` is a typo on purpose.) Then tap C1 and type:",
      {ex:"=COUNTIF(A2:A7,\"Done\")+COUNTIF(A2:A7,\"Waiting\")+COUNTIF(A2:A7,\"In progress\")", label:"Type this in C1", mono:true},
      "Expected: **5**. (`done` is counted with Done, because COUNTIF ignores capitals.) In C2 type `=COUNTA(A2:A7)`, which counts every filled cell. Expected: **6**. The numbers don’t match, so one entry isn’t an allowed value. Fix A6 to `Waiting`. Expected: C1 becomes **6**, the same as C2. Use your browser’s Back button to return.",
      {lab:"practice", t:"Your turn 1: check that every entry is an allowed value (practice sheet)"}
    ]},
    {h:"Column names that travel well", body:[
      "Column names are read by people and by programs. Programs are fussy. A space can split one name into two. A symbol such as `/` or `(` can mean something in a programming language. A name that starts with a digit isn’t allowed as a plain name in R or Python.",
      {table:[
        ["Good","Also fine","Avoid"],
        ["`wall_type`","`WallType`","`wall type` (space)"],
        ["`longitude`","`gps_longitude`","`gps:Longitude` (symbol)"],
        ["`informant_01`","`first_informant`","`1st Inf` (starts with a digit)"],
        ["`weight_kg`","`weight` (unit in the dictionary)","`Weight (kg)` (parentheses, space)"],
        ["`sex`","`respondent_sex`","`M/F` (a slash, and these are values, not a name)"]
      ]},
      "The table is adapted from Data Carpentry’s examples. The guidance behind it:",
      {list:[
        "**Short, but meaningful.** `precmm` is too short to understand in six months; `mean_growth_per_year_in_centimeters` is too long to type.",
        "**No spaces:** use underscores (`wall_type`) or capitals (`WallType`). Pick one style and don’t mix them.",
        "**No special characters** other than the underscore: avoid `$ @ % # & * ( ) ! /`.",
        "**Don’t start with a number:** `age_18`, not `18years`.",
        "**Units in the name or in the data dictionary:** `weight_kg` tells everyone the unit."
      ]},
      {tip:"Lowercase names with underscores are often called [[snake-case|snake_case]]. R, Python and databases all handle them without fuss. Write your naming style in the data dictionary (Lesson 7) and stick to it."},
      {h:"Your turn 2 · works anywhere · about 4 minutes"},
      "Rename these four headers so they follow the guidance: `Weight (kg)`, `Date of visit`, `#children`, `1st language`. Type them into a sheet, or write them on paper. The answer is at the start of the next part, after a Try question."
    ]},
    {h:"Units, notes and comments have their own place", body:[
      "**Answer to Your turn 2:** for example `weight_kg`, `visit_date`, `n_children` (or `children`) and `first_language`. Any answer with no spaces or symbols, not starting with a digit, and still clear to a stranger is fine.",
      "A value cell should hold just the value. Three common habits break this:",
      {table:[
        ["Habit","Problem","Instead"],
        ["`45 g`","Text, so SUM and AVERAGE skip it","`45` in a column named `weight_g`"],
        ["`0 (below threshold)`","Text, and the note is lost to calculations","`0`, plus a `note` column"],
        ["A comment attached to the cell","Most analysis programs can’t see cell comments","A `note` column with consistent phrases"]
      ]},
      "**Keep one unit per column.** Sometimes measurements arrive in different units: some in grams, some in kilograms. Either convert them as you type, or keep the number in one column and the unit in the next. Then convert with a formula.",
      {ex:"A (weight)  B (unit)  C  =IF(B2=\"g\", A2/1000, A2)\n1.2         kg        1.2\n450         g         0.45\n2           kg        2", label:"Worked example: one unit, by formula", mono:true},
      "IF checks the unit in each row (Digital Foundations Unit 9, lesson “Decisions with IF”). If the unit is g, it divides by 1,000 to give kilograms. Otherwise it keeps the number as it is.",
      {h:"Your turn 3 · works on a phone · about 8 minutes"},
      "Type the weight and unit columns above into A1:B4, with the headers `weight` and `unit`. In C1 type `weight_kg`. In C2 type `=IF(B2=\"g\", A2/1000, A2)` and fill it down to C4 (on a phone: copy C2, select C3:C4 and paste, as in Lesson 2). Expected: **1.2, 0.45, 2**. Then `=SUM(C2:C4)` should give **3.65**. (Adding column A instead gives 453.2, which mixes grams and kilograms.)"
    ]},
    {h:"Formatting is not data", body:[
      "It feels natural to color a suspicious value yellow or make excluded rows gray. Digital Foundations Unit 9 showed that formulas can’t count colors. Color is also lost when you save as CSV, and not everyone can see it. Broman and Woo’s advice: add an **[[indicator-column|indicator column]]** that records the decision as a value.",
      {fig:'<svg viewBox="0 0 340 300"><defs><marker id="m322" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><text x="10" y="20">Meaning stored as color</text><rect class="d-panel" x="10" y="30" width="220" height="24" stroke-width="1"/><text x="18" y="47">hh_id</text><text x="118" y="47">members</text><rect class="d-soft" x="10" y="54" width="220" height="72" stroke-width="1"/><rect class="d-gold" x="10" y="78" width="220" height="24" stroke-width="2"/><path class="d-soft" d="M110,30 L110,126 M10,78 L230,78 M10,102 L230,102" stroke-width="1"/><text x="18" y="71">H01</text><text x="222" y="71" text-anchor="end">7</text><text x="18" y="95">H02</text><text x="222" y="95" text-anchor="end">90</text><text x="18" y="119">H03</text><text x="222" y="119" text-anchor="end">5</text><text class="s" x="240" y="88">yellow =</text><text class="s" x="240" y="103">“check this”</text><path class="d-ink" d="M120,134 L120,166" stroke-width="2" marker-end="url(#m322)"/><text x="132" y="155">make it a column</text><text x="10" y="190">Meaning stored as data</text><rect class="d-panel" x="10" y="200" width="320" height="24" stroke-width="1"/><text x="18" y="217">hh_id</text><text x="118" y="217">members</text><text x="238" y="217">flag</text><rect class="d-soft" x="10" y="224" width="320" height="72" stroke-width="1"/><path class="d-soft" d="M110,200 L110,296 M230,200 L230,296 M10,248 L330,248 M10,272 L330,272" stroke-width="1"/><text x="18" y="241">H01</text><text x="222" y="241" text-anchor="end">7</text><text x="238" y="241">ok</text><text x="18" y="265">H02</text><text x="222" y="265" text-anchor="end">90</text><rect class="d-rose" x="234" y="252" width="90" height="16" rx="3" stroke-width="1.5"/><text x="238" y="265">check</text><text x="18" y="289">H03</text><text x="222" y="289" text-anchor="end">5</text><text x="238" y="289">ok</text></svg>', alt:"Top: a small table of household IDs and member counts. The row for H02, with 90 members, is shaded yellow, and a note says yellow means check this. An arrow labeled make it a column points down to a second table with an extra column called flag, holding ok, check and ok. The word check is highlighted.", cap:"Color can be lost or misread; a flag column can be filtered, counted and exported."},
      {table:[
        ["Formatting used as data","Column instead"],
        ["Gray rows = leave out of the analysis","`exclude` = TRUE / FALSE (and an `exclude_reason`)"],
        ["Blue text = interviewed by Priya","`interviewer` = Priya"],
        ["Bold = estimated, not measured","`estimated` = yes / no"],
        ["A merged cell spanning a group of rows","A `group` column filled in on every row"]
      ]},
      "Color can still help people, as long as it comes **from** the column. Conditional formatting with a custom formula such as `=$D2=\"check\"` shades every row whose flag (in column D) is “check”. The `$` keeps the formula looking at column D while it colors the whole row.",
      "**Fill in every row.** People often type a value once and leave the cells below empty to mean “same as above”. A program sees blanks, and once the rows are sorted, nobody can tell which value each blank meant. Fill the value down instead. The same goes for zeros: a count of zero is typed as `0` (Lesson 6)."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“The computer will know that Male and male are the same.”** Some spreadsheet functions ignore capitals; most analysis programs don’t. Pick one spelling.",
        "**“Spaces in column names are fine; the app shows them.”** The app does. R, Python and databases make you quote such names every time. Use underscores.",
        "**“A note in the cell keeps the explanation close to the value.”** It turns the value into text that calculations skip. Put notes in their own column.",
        "**“Leaving repeated values blank saves typing.”** It saves seconds and can cost the data. Fill every row."
      ]}
    ]}
   ],
   try:[
    {id:"t3u2-l2-x2", after:1, type:"sort", q:"Sione is choosing column names for a volunteer survey that will later be analyzed in R. Which names work well, and which should he change?", buckets:["Good name","Change it"], items:[
      {t:"`hours_per_week`", b:0, why:"Lowercase, underscores, meaningful: works everywhere."},
      {t:"`Hours / week`", b:1, why:"Spaces and a slash. In R he’d need special quote marks around it every time; `hours_per_week` is easier."},
      {t:"`2nd_language`", b:1, why:"Names starting with a digit aren’t allowed as plain names in R or Python. Try `second_language` or `language_2`."},
      {t:"`age_years`", b:0, why:"Meaningful, and the unit is in the name."},
      {t:"`x`", b:1, why:"Too short to understand later. Nobody will know what x held. Use a name that says what the column records."},
      {t:"`postal_code`", b:0, why:"Short and clear. (Store the values as text.)"}
    ]},
    {id:"t3u2-l2-x3", after:3, type:"spot", q:"Tomás typed these rows into a food-bank donations sheet. Tap every cell that should be changed so a program can use the data.", ask:"should be changed", mono:true, parts:[
      "Columns: date | donor_id | weight_kg | note\nRow 1: ", {t:"2026-05-04", flag:false, why:"A real date in year-month-day form: fine."}, " | ", {t:"D-017", flag:false, why:"A consistent text ID: fine."}, " | ", {t:"12.5", flag:false, why:"Just the number; the unit is in the header."}, " | mixed cans\nRow 2: ", {t:"(blank: same date as above)", flag:true, why:"A blank meaning “same as above” is read as missing, and is lost if rows are sorted. Fill in 2026-05-04."}, " | ", {t:"D-021", flag:false, why:"Consistent ID: fine."}, " | ", {t:"8 kg", flag:true, why:"The unit makes this text, so SUM skips it. Type 8; the header already says kg."}, " | ", {t:"cans only", flag:false, why:"A note in the note column: fine."}, "\nRow 3: 2026-05-11 | ", {t:"d17", flag:true, why:"The same donor as D-017 written differently. Use exactly `D-017` so counts per donor work."}, " | ", {t:"20 (approx.)", flag:true, why:"A number with a note is text. Type 20, and record “approximate” in the note column (or an `estimated` column)."}, " | rice"
    ]},
    {id:"t3u2-l2-x4", after:3, type:"match", q:"Match each habit with the better way to record the same information.", pairs:[
      ["Rows for excluded samples shaded gray","An `exclude` column (TRUE / FALSE) and an `exclude_reason`","Columns can be filtered and counted, and survive export to CSV; shading doesn’t."],
      ["`0 (below threshold)` in a value cell","`0` in the value cell and “below threshold” in a note column","The value stays a number; the note is kept where people and programs can read it."],
      ["A merged “Site A” cell beside ten rows","A `site` column with “Site A” on each of the ten rows","Every row then carries its own site, and sorting can’t separate rows from their site."],
      ["A cell comment saying “scale B used”","A `scale` column","Most analysis programs can’t see cell comments."]
    ]},
    {id:"t3u2-l2-x7", after:3, type:"explain", q:"A colleague marks the rows to leave out of an analysis by shading them gray. Explain why an indicator column is a better way to record this decision.", model:"Color is formatting, not data. Formulas and analysis programs can’t read it, it disappears when the file is saved as CSV, and some people can’t see it. So the decision could be lost or ignored by the analysis. A column such as `exclude` (TRUE or FALSE), with an `exclude_reason`, can be filtered, counted and read by R or Python, and survives export. If people still want the gray, conditional formatting can shade rows from that column, so the color shows the data rather than being it.", points:["Says formulas and analysis programs can’t read color", "Says color is lost when saving as CSV (and not everyone can see it)", "Proposes an indicator column such as `exclude`, ideally with a reason", "Mentions that conditional formatting can still show the column as color"]}
   ],
   apply:{intro:"Clean a small donations sheet, then let color come from a column. The first task **works on a phone**; the second is easier on a computer.", tasks:[
     {t:"Clean a donations sheet (works on a phone, about 15 minutes)", app:{
       all:["Type this sheet with the headers `date`, `donor`, `weight`, `note`: row 2 `2026-05-04`, `D-017`, `12.5`, `mixed cans`; row 3 (date left blank), `D-021`, `8 kg`, `cans only`; row 4 `2026-05-11`, `d17`, `20 (approx.)`, `rice`.","Fix it: fill in the date in row 3, write the donor in row 4 as `D-017`, rename `weight` to `weight_kg` and type plain numbers (12.5, 8, 20). Add an `estimated` column with `no`, `no`, `yes`.","Check with formulas. `=SUM(C2:C4)` should give **40.5**. `=COUNTIF(B2:B4, \"D-017\")` should give **2**. `=COUNTIF(E2:E4, \"yes\")` should give **1**."]
     }, write:"What did each fix change? Which formula would have given a wrong answer before the fixes?"},
     {t:"Let color come from a column (easier on a computer, about 10 minutes)", app:{
       ms:["Select A2:E4 of your donations sheet. Choose **Home → Conditional Formatting → New Rule → Use a formula to determine which cells to format**.","Type `=$E2=\"yes\"`, pick a fill color, and click **OK**. Expected: only row 4 is shaded.","Change E4 to `no`. Expected: the shading disappears, because the color comes from the data."],
       google:["Select A2:E4 of your donations sheet. Choose **Format → Conditional formatting**. Under **Format cells if**, choose **Custom formula is**.","Type `=$E2=\"yes\"`, pick a fill color, and click **Done**. Expected: only row 4 is shaded. (On a phone the same menu is under the Format button, **A** with lines; menus vary by version.)","Change E4 to `no`. Expected: the shading disappears, because the color comes from the data."],
       libre:["Select A2:E4 of your donations sheet. Choose **Format → Conditional → Condition**.","Change the first box to **Formula is**, type `$E2=\"yes\"`, choose a style such as **Accent**, and click **OK**. Expected: only row 4 is styled.","Change E4 to `no`. Expected: the styling disappears, because it comes from the data."],
       apple:["Select the cells in the `estimated` column. In the **Format** sidebar, click **Cell → Conditional Highlighting → Add a Rule → Text → is**.","Type `yes` and pick a style. Numbers highlights the matching cells (not whole rows).","Change the last row to `no`. Expected: the highlight disappears, because it comes from the data."]
     }}
   ], proof:"A donations sheet with consistent IDs, plain numbers in `weight_kg` (40.5 in total) and an `estimated` column, and shading that follows that column."},
   read:[
    {book:"dcss", where:"Data Organization in Spreadsheets for Social Scientists → “Formatting Data Tables in Spreadsheets”, section “Common Spreadsheet Errors” (formatting, comments and units, more than one piece of information in a cell, problematic field names)"}
   ]
  },
  /* ===================== LESSON 5 · Hidden characters and clean pasting ===================== */
  {id:"t3u2-l8", title:"Hidden characters and clean pasting", minutes:75,
   hook:{q:"A cell shows `Lima`. `=LEN(A2)` counts the characters in it and gives 5. Why?", options:["LEN also counts the = sign","There is a character you can’t see","LEN always adds 1","Spreadsheets count the end of the cell as a character"], answer:1, reveal:"**There is a character you can’t see.** LEN counts every character in a cell, including spaces and other invisible ones. Here a hidden space came along when the text was copied from a web page. Hidden characters make lookups fail and split one category into two. This lesson shows how to find them, remove them, and stop them coming in."},
   goals:[
     "Use LEN to find hidden characters in a cell",
     "Remove ordinary spaces with TRIM, and non-breaking spaces with SUBSTITUTE and CHAR",
     "Paste text as values only",
     "Find variant spellings with a filter list and sorting"
   ],
   learn:[
    {h:"Spaces you can’t see", body:[
      {lead:"An extra space at the start or end of an entry is invisible on screen. To a formula, it makes a different value."},
      "**Time for this lesson:** about 15 minutes of reading and about 60 minutes of practice. The practice is three Your turn tasks, the Try questions, the check questions and the Apply tasks. Everything **works on a phone**.",
      "Digital Foundations Unit 9 showed that `=TRIM(A2)` gives a copy of A2 without spaces at the start and end, and with repeated spaces inside turned into one. One new function helps you see the problem first. `=LEN(A2)` counts the characters in A2, spaces included. If LEN gives more than the letters you can see, something is hidden.",
      {ex:"A2 holds  \"  Coffee \"   (two spaces before, one after)\n=LEN(A2)         → 9\n=LEN(TRIM(A2))   → 6   (C-o-f-f-e-e)", label:"Worked example: LEN shows the hidden spaces", mono:true},
      {h:"Your turn 1 · works on a phone · about 8 minutes"},
      "Open the Formula Lab challenge “Fix: #N/A from hidden spaces”. Its E2 was pasted from an email. The formula bar already holds the challenge’s starting formula, `=XLOOKUP(E2,A2:A5,B2:B5)`. **Delete it first**: tap the bar, then tap ⌫ until it is empty (or touch and hold the text, choose **Select all**, and tap ⌫ once).",
      {ol:[
        "Type `=LEN(E2)` and tap **Check**. The lab says “Not quite yet”. That is expected: you are measuring, not solving yet. Read the answer cell: **9** (shown as 9.00, because that cell is formatted for prices).",
        "Empty the bar again. Type `=LEN(TRIM(E2))` and tap **Check**. Expected: **6** (6.00), and “Not quite yet” again, as expected.",
        "Empty the bar once more and solve the challenge: `=XLOOKUP(TRIM(E2),A2:A5,B2:B5)`. Expected: **2.80**, and the lab says it works."
      ]},
      "Use your browser’s Back button to return.",
      {lab:"fx-trim", t:"Your turn 1: measure hidden spaces with LEN, then fix the lookup"}
    ]},
    {h:"The space that TRIM leaves behind", body:[
      "Web pages often use a **[[non-breaking-space|non-breaking space]]**. It looks like a space but is a different character, number 160 (an ordinary space is number 32). Microsoft’s help says Excel’s TRIM doesn’t remove it, and LibreOffice’s TRIM doesn’t either. So a cell can still fail to match after TRIM.",
      "This formula removes both kinds. Read it from the inside out:",
      {ex:"=TRIM(SUBSTITUTE(A2, CHAR(160), \" \"))", label:"Clean ordinary and non-breaking spaces", mono:true},
      {ol:[
        "`CHAR(160)` makes the hidden character: the non-breaking space.",
        "`SUBSTITUTE(A2, CHAR(160), \" \")` swaps every non-breaking space in A2 for an ordinary space.",
        "`TRIM( … )` then removes the ordinary spaces at the start and end."
      ]},
      {h:"Your turn 2 · works on a phone · about 10 minutes"},
      "Make a test value with a hidden non-breaking space. In A2 type `=\"Lima\"&CHAR(160)`. It shows Lima. (If it gives an error, check that the quotes are straight; see Lesson 1, Your turn 2.) Then type these in B2, C2 and D2:",
      {list:[
        "B2: `=LEN(A2)`. Expected: **5**, so something is hidden.",
        "C2: `=LEN(TRIM(A2))`. Expected in Excel and LibreOffice: **5**, because TRIM left the character. If your app shows 4, its TRIM removes this space too; the next formula works either way.",
        "D2: `=LEN(TRIM(SUBSTITUTE(A2, CHAR(160), \" \")))`. Expected: **4**, in every app."
      ]},
      "Finally, in E2 type `=TRIM(SUBSTITUTE(A2, CHAR(160), \" \"))=\"Lima\"`. Expected: **TRUE**. The cleaned text now matches."
    ]},
    {h:"Other hidden troublemakers, and clean pasting", body:[
      "Text copied from documents, web pages and emails can bring more characters you can’t see. Data Carpentry’s rule of thumb: treat a text cell like a simple web form that holds only text and spaces.",
      {list:[
        "**Line breaks inside a cell** (typed with [[kbd:Alt]] + [[kbd:Enter]] in Excel on Windows): in a CSV, a careless program can read one record as two.",
        "**Tabs:** in a tab-separated file, a tab inside a value shifts every column after it.",
        "**Curly quotes and dashes** from word processors (“ ” ‘ ’ –): they don’t match the straight `\"` and `-` you type when you search or filter."
      ]},
      "When you paste into a data sheet, paste the **values only**, without formatting. Then the cell gets the text, not fonts, links or formulas:",
      {list:[
        "Excel: **Home → Paste → Paste Values**.",
        "Google Sheets on a computer: **Edit → Paste special → Values only**, or [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:V]] ([[kbd:Cmd]] + [[kbd:Shift]] + [[kbd:V]] on a Mac). In the phone app: tap the cell, then tap it again and look for **Paste special → Paste values only** (menu names vary by version).",
        "LibreOffice Calc: **Edit → Paste Special → Paste Unformatted Text** for text from another app. Within Calc, choose **Edit → Paste Special → Paste Special…** and click **Values Only**.",
        "Numbers: **Edit → Paste and Match Style**."
      ]},
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "In the sheet from Your turn 2, type `=TRIM(SUBSTITUTE(A2, CHAR(160), \" \"))` in F2. It shows Lima. Copy F2 and paste it into G2 **as values only**. Expected: when you select G2, the formula bar shows the text **Lima**, not a formula, and `=LEN(G2)` gives **4**. An ordinary paste would copy the formula instead."
    ]},
    {h:"Finding variants in a column", body:[
      "You don’t have to read every row to find odd entries. Two checks work in every app:",
      {list:[
        "**Open the column’s filter list, then sort the column.** The filter list shows each different value once, so `Kibo` and `Kibo ` (with a space) or `Kibu` stand out. Some apps show values that differ only in capitals as one item, and some show `Kibo` and `Kibo ` as one, so sort as well: odd entries such as numbers stored as text collect at the top or bottom.",
        "**Count the categories.** Lesson 4 showed that the COUNTIF counts of the allowed values should add up to the number of filled cells."
      ]},
      "When you find variants, fix them to one spelling in a working copy and note what you changed. A working copy is a copy of the file, so the original stays as it was (Lesson 9 shows how). A dropdown list (Lesson 10) stops most of them coming back. Unit 3 shows tools for cleaning big messy columns, such as [[openrefine|OpenRefine]] ({{facets-clustering}})."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“If two cells look the same, they are the same.”** Hidden spaces and other characters make them different. LEN shows the difference.",
        "**“TRIM removes every kind of space.”** In Excel and LibreOffice it leaves the non-breaking space. Use SUBSTITUTE with CHAR(160) first.",
        "**“An ordinary paste is fine for data.”** It can bring formatting, links and hidden characters. Paste values only.",
        "**“The filter list shows every variant.”** Some apps merge values that differ only in capitals or a trailing space. Sort and count as well."
      ]}
    ]}
   ],
   try:[
    {id:"t3u2-l2-x1", after:0, type:"mcq", q:"Mei’s Team column contains `Blue`, `blue`, `Blue ` (with a trailing space) and `BLUE`. In Google Sheets, `=COUNTIF(C2:C200, \"Blue\")` gives 47, and she has 50 Blue team rows. What is the most likely cause?", options:[
      {t:"Some entries have extra spaces, so they don’t match", ok:true, why:"Right. COUNTIF treats Blue, blue and BLUE as the same, so capitals aren’t the problem. A trailing space (or another hidden character) makes a different value. TRIM the column (or use a dropdown) so every entry is exactly `Blue`."},
      {t:"COUNTIF is case-sensitive, so it missed `blue` and `BLUE`", why:"COUNTIF ignores capitals in Excel, Google Sheets and LibreOffice Calc. The difference must come from something else, such as spaces."},
      {t:"COUNTIF can only count up to 47 cells in a range", why:"There is no such limit; COUNTIF can search millions of cells."},
      {t:"The range C2:C200 is too small", why:"If her 50 rows are inside C2:C200, the range is fine. The mismatch comes from the values, not the range."}
    ]},
    {id:"t3u2-l2-x5", after:1, type:"mcq", q:"Ana copies a list of town names from a web page into Excel. `=XLOOKUP(\"Lagos\", A2:A40, B2:B40)` returns #N/A even though Lagos is clearly in the list. A TRIMmed copy of the list still doesn’t match. What’s the most likely cause?", options:[
      {t:"A non-breaking space from the web page, which Excel’s TRIM doesn’t remove", ok:true, why:"Right. Microsoft’s help says TRIM removes the ordinary space (character 32) but not the non-breaking space (character 160) common on web pages. `=TRIM(SUBSTITUTE(A2, CHAR(160), \" \"))` in a helper column cleans it; pasting as values only helps next time."},
      {t:"XLOOKUP can’t search text", why:"XLOOKUP looks up text all the time. The town names themselves contain something extra."},
      {t:"Lagos is in a merged cell", why:"Merged cells cause sorting and copying problems, but nothing in the story points to them. The data came from a web page, which suggests hidden characters."},
      {t:"The town names are formatted in bold", why:"Formatting doesn’t change a cell’s value, so it can’t stop a match."}
    ]},
    {id:"t3u2-l2-x6", after:3, type:"order", q:"Put Priya’s quick consistency check of a new Category column in a sensible order. She will change some entries, so she protects the original before she does anything else.", items:[
      {t:"Work on a copy of the sheet, not the original", why:"First, protect the original so any mistake can be undone."},
      {t:"Read the column’s filter list, then sort the column, to find the variants", why:"The filter list shows each different entry once, and sorting brings odd entries together."},
      {t:"Fix the variants to one spelling and note what you changed", why:"Fix, and record the change so others know what happened."},
      {t:"Add a dropdown list so new entries stay consistent", why:"Finally, stop the problem coming back (Lesson 10)."}
    ]}
   ],
   apply:{intro:"Find hidden variants in a column, then practice pasting values. Both tasks **work on a phone**; menus are easier to find on a computer.", tasks:[
     {t:"Find inconsistent entries (works on a phone, about 15 minutes)", app:{
       ms:["Type a column called `category` with about 10 entries, including `Food`, `food`, `Food ` (with a space at the end) and `Foods`.","Next to it, type `=LEN(A2)` and fill it down. Expected: **5** for `Food `, 4 for `Food` and `food`, 5 for `Foods`.","Click in the data and choose **Data → Filter**. Open the arrow on the category header and read the list. Then sort the column A to Z. Note which variants the filter list showed, and which only LEN or sorting revealed."],
       google:["Type a column called `category` with about 10 entries, including `Food`, `food`, `Food ` (with a space at the end) and `Foods`.","Next to it, type `=LEN(A2)` and fill it down. Expected: **5** for `Food `, 4 for `Food` and `food`, 5 for `Foods`.","Create a filter (**Data → Create a filter**; on a phone, tap **⋮** and then **Create a filter**). Tap the filter button on the header and read the list. Then sort A to Z. Note which variants the list showed, and which only LEN or sorting revealed."],
       libre:["Type a column called `category` with about 10 entries, including `Food`, `food`, `Food ` (with a space at the end) and `Foods`.","Next to it, type `=LEN(A2)` and fill it down. Expected: **5** for `Food `, 4 for `Food` and `food`, 5 for `Foods`.","Click in the data and choose **Data → AutoFilter**. Open the arrow on the header and read the list. Then sort A to Z. Note which variants the list showed, and which only LEN or sorting revealed."],
       apple:["Type a column called `category` with about 10 entries, including `Food`, `food`, `Food ` (with a space at the end) and `Foods`.","Next to it, type `=LEN(A2)` and fill it down. Expected: **5** for `Food `, 4 for `Food` and `food`, 5 for `Foods`.","Hover over the column letter, click the arrow and choose **Quick Filter** to see the values. Then sort the column. Note which variants the list showed, and which only LEN or sorting revealed."]
     }, write:"Which variants did the filter list show? Which ones did only LEN or sorting reveal?"},
     {t:"Paste text as values only (works on a phone, about 5 minutes)", app:{
       ms:["Copy a sentence with formatting (bold or a link) from a web page or document.","Click a cell and choose **Home → Paste → Paste Values**.","Paste the same sentence normally into another cell, and compare the two."],
       google:["Copy a sentence with formatting (bold or a link) from a web page or document.","On a computer, click a cell and choose **Edit → Paste special → Values only**. On a phone, tap the cell, tap again and choose **Paste special → Paste values only** if your app shows it.","Paste the same sentence normally into another cell, and compare the two."],
       libre:["Copy a sentence with formatting from a web page or document.","Click a cell and choose **Edit → Paste Special → Paste Unformatted Text**.","Paste the same sentence normally into another cell, and compare the two."],
       apple:["Copy a sentence with formatting from a web page or document.","Click a cell and choose **Edit → Paste and Match Style**.","Paste the same sentence normally into another cell, and compare the two."]
     }}
   ], proof:"A LEN check that found a hidden trailing space, a note of which variants the filter list showed, and a cell pasted as plain text."},
   read:[
    {book:"dcss", where:"Data Organization in Spreadsheets for Social Scientists → “Formatting Data Tables in Spreadsheets”, section “Common Spreadsheet Errors” (special characters in data)"}
   ]
  },
  /* ===================== LESSON 6 · Zero, blank or missing? ===================== */
  {id:"t3u2-l3", title:"Zero, blank or missing?", minutes:90,
   hook:{q:"Five people’s ages: 34, 41, (not recorded), 29 and 36. The average of the four known ages is 35. Someone fills the gap with the code −999 to mean “missing”, and `=AVERAGE()` includes it. What does the average become?", options:["35","About 28","About −172","An error"], answer:2, reveal:"**About −172** (exactly −171.8). The spreadsheet can’t know that −999 means “missing”, so it averages it like any other number: (34 + 41 − 999 + 29 + 36) ÷ 5. A missing-value code only works if every program reading the data knows it. This lesson shows which codes are safe and how different programs treat blanks and codes."},
   goals:[
     "Tell a real zero from a value that is unknown, and record each correctly",
     "Predict how AVERAGE, COUNT, COUNTA and arithmetic treat blanks, NA, 0 and −999",
     "Choose one missing-value code and use it everywhere",
     "Record why a value is missing in its own column"
   ],
   learn:[
    {h:"A zero is a measurement", body:[
      {lead:"A zero means you looked and found none. A blank means nobody knows. Mixing them up changes your results without any error message."},
      "Data Carpentry’s example: where most farmers keep goats, the cows column is mostly zeros, and it’s tempting to leave those cells empty. But a program reads an empty cell as a [[missing-value|missing value]]: “we don’t know”. Recording zeros as zeros keeps “none” and “unknown” apart.",
      {ex:"Cow counts: 2, 1, [household 3], 4, 3     (household 3 has no cows)\n\nTyped 0:     =AVERAGE() = (2 + 1 + 0 + 4 + 3) ÷ 5 = 10 ÷ 5 = 2\nLeft blank:  =AVERAGE() = (2 + 1 + 4 + 3) ÷ 4     = 10 ÷ 4 = 2.5", label:"Worked example: zero or blank?", mono:true},
      "The blank version overstates the average, because the household with no cows drops out. The opposite mistake is just as bad: typing 0 for a value nobody measured pulls the average down.",
      {key:"Type 0 only for a real zero. Use your missing-value code only when the value is unknown."},
      "**Time for this lesson:** about 15 minutes of reading and about 75 minutes of practice. The practice is three Your turn tasks, the Try questions, the check questions and the Apply tasks. Everything **works on a phone**.",
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "Open the Formula Lab’s practice sheet (link below). If it isn’t empty, tap **Clear the sheet** twice. Rebuild the cow counts from the worked example: tap A1, type `cows` and tap **Enter**. Type `2` in A2 and `1` in A3, leave A4 empty, then type `4` in A5 and `3` in A6.",
      "Tap A8 and type `=AVERAGE(A2:A6)`. Expected: **2.5**. In A9 type `=COUNT(A2:A6)`. Expected: **4**, so household 3 was left out. Now type `0` in A4, because that household really has no cows. Expected: A8 becomes **2** and A9 becomes **5**. Use your browser’s Back button to return.",
      {lab:"practice", t:"Your turn 1: see how a blank changes an average (practice sheet)"}
    ]},
    {h:"How functions treat blanks and codes", body:[
      "Spreadsheet functions follow fixed rules about blanks and text. Take the ages 34, 41, ?, 29, 36, with the third cell recorded in four different ways. (Checked in LibreOffice Calc; Excel and Google Sheets follow the same rules.)",
      {fig:'<svg viewBox="0 0 340 262"><rect class="d-sage" x="10" y="10" width="155" height="112" rx="8" stroke-width="2"/><text x="87" y="32" text-anchor="middle">left blank</text><text class="s" x="87" y="52" text-anchor="middle">34, 41, _, 29, 36</text><text class="s" x="87" y="74" text-anchor="middle">AVERAGE skips it</text><text x="87" y="102" text-anchor="middle">35</text><rect class="d-sage" x="175" y="10" width="155" height="112" rx="8" stroke-width="2"/><text x="252" y="32" text-anchor="middle">typed NA</text><text class="s" x="252" y="52" text-anchor="middle">34, 41, NA, 29, 36</text><text class="s" x="252" y="74" text-anchor="middle">text: AVERAGE skips it</text><text x="252" y="102" text-anchor="middle">35</text><rect class="d-gold" x="10" y="132" width="155" height="112" rx="8" stroke-width="2"/><text x="87" y="154" text-anchor="middle">typed 0</text><text class="s" x="87" y="174" text-anchor="middle">34, 41, 0, 29, 36</text><text class="s" x="87" y="196" text-anchor="middle">a real number</text><text x="87" y="224" text-anchor="middle">28</text><rect class="d-rose" x="175" y="132" width="155" height="112" rx="8" stroke-width="2"/><text x="252" y="154" text-anchor="middle">typed −999</text><text class="s" x="252" y="174" text-anchor="middle">34, 41, −999, 29, 36</text><text class="s" x="252" y="196" text-anchor="middle">a real number</text><text x="252" y="224" text-anchor="middle">−171.8</text><text class="s" x="170" y="258" text-anchor="middle">=AVERAGE of the five cells</text></svg>', alt:"Four boxes show the same five ages with the third value recorded differently. Left blank: AVERAGE skips it, result 35. Typed NA: it is text, AVERAGE skips it, result 35. Typed 0: a real number, result 28. Typed minus 999: a real number, result minus 171.8.", cap:"Only blanks and text codes are left out of AVERAGE. A number code is averaged like any measurement."},
      {table:[
        ["Third cell holds","COUNT / COUNTA","`=A2+A3` (41 + third cell)"],
        ["Blank","4 / 4","41: the blank counts as 0, with no warning"],
        ["`NA` (text)","4 / 5","#VALUE! error"],
        ["`0`","5 / 5","41"],
        ["`-999`","5 / 5","−958, with no warning"]
      ]},
      "COUNT counts numbers; COUNTA counts every filled cell (Digital Foundations Unit 9, lesson “Functions: SUM, AVERAGE, COUNT, MIN and MAX”). Two things stand out. A blank is skipped by AVERAGE but counts as 0 in direct arithmetic, so `=A2+A3` gives a confident wrong answer. And a text code such as NA is at least loud: arithmetic on it fails with #VALUE!.",
      {h:"Your turn 2 · works on a phone · about 15 minutes"},
      "Run the experiment yourself. In A1:A5 type the ages 34, 41, (leave A3 empty), 29, 36. Copy them to columns B, C and D. (On a phone: select A1:A5 as in Lesson 2, Your turn 3, then tap the selection and choose **Copy**. Tap B1 and paste. Do the same at C1 and D1.) Then type `NA` in B3, `0` in C3 and `-999` in D3.",
      "In row 7, type `=AVERAGE(A1:A5)` and the same for B, C and D. Expected: **35, 35, 28, −171.8**. In row 8, type `=COUNT(A1:A5)` for each column. Expected: **4, 4, 5, 5**. In row 9, `=COUNTA(A1:A5)`. Expected: **4, 5, 5, 5**. Finally type `=A2+A3` and `=B2+B3`. Expected: **41** with no warning, and **#VALUE!**."
    ]},
    {h:"Choosing a missing-value code", body:[
      "Data Carpentry’s table of common codes (adapted):",
      {table:[
        ["Code","Problem","Data Carpentry says"],
        ["`0`","Can’t be told apart from a real zero","Never use"],
        ["Blank","Missing can’t be told from forgotten; a space looks blank","Best option"],
        ["`NA`","Can be a real value (Namibia’s country code); makes a number column text in a spreadsheet","Good option (R reads it)"],
        ["`-999`, `999`","Not read as missing; ends up in calculations","Avoid"],
        ["`N/A`, `None`, `missing`, `-`, `.`","Read as missing by some programs but not others","Avoid"]
      ]},
      "**Where the guides disagree.** Data Carpentry prefers blanks. Broman and Woo prefer to fill every cell, typing [[na-value|NA]] for missing data, so a missing value is clearly a decision and not an accident. Both are reasonable, and both guides insist on three things:",
      {ol:[
        "**One code, used the same way** in the whole dataset.",
        "**Never a number** such as 0, −999 or 999.",
        "**Written down** in the data dictionary (Lesson 7), so every reader knows."
      ]},
      "Programs read codes differently. R (the data language this track teaches in Unit 8) reads `NA` and empty cells as missing. Its average of a list that includes a missing value is itself missing, unless you tell it to skip missing values. Python’s popular table add-on, pandas, reads blank, `NA`, `N/A`, `NULL` and a few more as missing. In a test for this lesson, it kept `na` and `-` as text, which turned the whole age column into text.",
      {warn:"If you use `NA`, check that it can’t be a real value in any column. A list of two-letter country codes includes Namibia as `NA`, and R and pandas would read it as missing."},
      {h:"Your turn 3 · works on a phone · about 7 minutes"},
      "Open the Formula Lab challenge “How many signed up?”. Here a blank Shift means the volunteer didn’t know their shift: a real unknown. You will check how many shifts are missing before analyzing. The formula bar keeps your last attempt, so empty it before each formula. Tap ⌫ until it is empty, or touch and hold the text, choose **Select all** and tap ⌫ once. Then type the formula and tap **Check**.",
      {ol:[
        "`=COUNTA(A2:A9)`. Expected: **7** names, and the lab says this is right.",
        "`=COUNT(B2:B9)`. Expected: **4** shifts recorded. The lab says “Not quite”, because its challenge asks for the names. That is expected: just read the number in B10. So 7 − 4 = **3** volunteers have no shift.",
        "`=COUNTBLANK(B2:B9)`, which counts empty cells. Expected: **4**, because it also counts the empty line in row 6. The lab says “Not quite yet”; that is expected too."
      ]},
      "Use your browser’s Back button to return.",
      {lab:"fl-counta", t:"Your turn 3: count what is missing before you analyze"}
    ]},
    {h:"Why a value is missing matters", body:[
      "Missing isn’t one thing. A blank income could mean the person refused, didn’t know, wasn’t asked (skipped on purpose), or that the answer sheet was lost. These mean different things. “Not asked, because they have no paid work” is an answer. “Refused” is information about the survey.",
      "Broman and Woo’s advice: don’t write the explanation **in** the value cell. Keep the value cell for the value (or the missing code), and add a column for the reason:",
      {ex:"hh_id  income  income_missing_reason\nH01    1200\nH02    NA      refused\nH03    NA      not asked (no paid work)\nH04    850", label:"A value column and a reason column", mono:true},
      "Large surveys often use numbered reason codes instead (for example 1 = refused, 2 = don’t know). That is fine in a **separate** column described in the dictionary. Putting those numbers in the income column itself is what causes −999-style accidents."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“Blank and zero mean the same.”** A zero is a measurement; a blank says “unknown”. They give different averages.",
        "**“−999 is safe because nobody is −999 years old.”** People know that; programs don’t. It gets averaged.",
        "**“NA is understood everywhere.”** R and pandas read it as missing; a spreadsheet sees text; a country list may contain Namibia (NA).",
        "**“There’s one correct missing code.”** Respected guides disagree (blank or NA). Using one code and writing it down matter more than the choice."
      ]}
    ]}
   ],
   try:[
    {id:"t3u2-l3-x1", after:0, type:"sort", q:"Oluwaseun records bird counts at a garden feeder each morning. For each situation, what should go in the count cell?", buckets:["Type 0","Use the missing-value code"], items:[
      {t:"She watched for the full 15 minutes and no robins came", b:0, why:"She observed, and the count was zero. That’s data."},
      {t:"She was away and nobody watched that morning", b:1, why:"Nothing was observed, so the count is unknown, not zero."},
      {t:"She watched for only 2 minutes before rain stopped her, seeing no sparrows", b:1, why:"A 2-minute watch isn’t comparable to the 15-minute method, so the 15-minute count is unknown. Note the reason in a separate column."},
      {t:"She watched the full time and saw no orioles, which are rare there", b:0, why:"Rare or not, she looked and counted zero. Leaving it blank would hide a real observation."},
      {t:"The page with Tuesday’s counts got wet and can’t be read", b:1, why:"The count existed but is lost: unknown. Record the reason (“sheet damaged”) in the notes column."}
    ]},
    {id:"t3u2-l3-x2", after:1, type:"number", q:"A column of wait times (minutes) holds 12, 8, −999, 15 and 10, where −999 means “not recorded”. What does `=AVERAGE()` of the five cells return?", answer:-190.8, tol:0.05, unit:"minutes", why:"AVERAGE treats −999 as a number: (12 + 8 − 999 + 15 + 10) ÷ 5 = −954 ÷ 5 = **−190.8**. A negative average wait is impossible, which is the clue that a code got into the calculation. Without it, the average of the four real times is 45 ÷ 4 = 11.25.", wrongs:[
      {v:11.25, tol:0.01, why:"11.25 is what you’d get if the −999 were blank or text (45 ÷ 4). But −999 is a number, so AVERAGE includes it."},
      {v:9, tol:0.01, why:"9 treats −999 as 0 (45 ÷ 5). The cell holds −999, not 0, so the total is −954."},
      {v:-238.5, tol:0.05, why:"That divides −954 by 4. AVERAGE counts every number in the range, including −999, so it divides by 5."}
    ], hint2:"Add all five numbers, including −999, then divide by how many numbers there are."},
    {id:"t3u2-l3-x3", after:1, type:"match", q:"Each cell is in a range that AVERAGE, COUNT and COUNTA look at. Match what the cell holds with how the functions treat it.", pairs:[
      ["An empty cell","Skipped by AVERAGE, COUNT and COUNTA","Blank cells are ignored by all three (but count as 0 in direct arithmetic such as =A2+A3)."],
      ["The text `NA`","Skipped by AVERAGE and COUNT, counted by COUNTA","Text isn’t a number, so AVERAGE and COUNT leave it out; COUNTA counts anything that isn’t empty."],
      ["The number `0`","Included in all three","Zero is a real number: it lowers an average and is counted."],
      ["The number `-999`","Included in all three, distorting the average","A number code looks like any other number to a function."]
    ]},
    {id:"t3u2-l3-x6", after:2, type:"mcq", q:"Kenji and Lucía are setting up a shared survey sheet. Kenji wants missing answers left blank; Lucía wants `NA` typed in every missing cell. Which statement is most accurate?", options:[
      {t:"Either can work, if they choose one and write it down", ok:true, why:"Right. What matters is choosing one, never using a number like −999, and writing the choice in the data dictionary. Data Carpentry prefers blanks; Broman and Woo prefer NA so missing values are clearly intended."},
      {t:"Blank is always wrong because programs can’t read empty cells", why:"Most programs read empty cells as missing; Data Carpentry calls blanks the best option. The risk is only that a blank can’t show whether it was intended."},
      {t:"NA is always wrong because spreadsheets treat it as text", why:"It is text in a spreadsheet, but that makes arithmetic fail loudly rather than silently, and R reads it as missing. Broman and Woo recommend it."},
      {t:"They should use −999 so the column stays numeric", why:"Both guides say to avoid number codes: they get included in calculations, as the hook showed."}
    ]},
    {id:"t3u2-l3-x4", after:2, type:"mcq", q:"Dmitri shares a CSV of countries with a column `iso2` (two-letter country codes), and uses `NA` for missing values elsewhere. A colleague opens it in Python with pandas and finds Namibia’s code missing. Why?", options:[
      {t:"Namibia’s code is `NA`, which pandas reads as a missing value by default", ok:true, why:"Right. pandas (and R) read the text NA as missing unless told otherwise. The colleague can switch that off for the iso2 column, or Dmitri can choose a different missing code and write it in the dictionary."},
      {t:"pandas can’t read two-letter codes", why:"It reads text of any length. The problem is the specific text `NA`, which is also a common missing-value code."},
      {t:"The CSV was saved in the wrong encoding", why:"Encoding problems garble accented letters; they don’t make a plain two-letter code vanish."},
      {t:"Namibia was deleted when the file was sorted", why:"Sorting moves whole rows; it doesn’t delete values. The row is there with its code read as missing."}
    ]},
    {id:"t3u2-l3-x7", after:3, type:"explain", q:"Four households report 3, 0, 5 and 2 cows. Explain why it matters whether the household with no cows is typed as 0 or left blank, and when a blank is the right choice.", hint:"Work out AVERAGE both ways.", model:"A 0 is a measurement: this household has no cows. A blank means “we don’t know”, and AVERAGE skips it. Typed as 0, the average is 10 ÷ 4 = **2.5**; left blank, the household drops out and the average becomes 10 ÷ 3 ≈ **3.3**, which is too high. Neither gives an error. A blank (or the dataset’s one missing-value code) is right only when nobody recorded the count; typing 0 for an unmeasured value would wrongly pull the average down.", points:["Says 0 is a real value and a blank means unknown", "Shows the two averages differ (2.5 against about 3.3)", "Notes that neither mistake produces an error message", "Says to use the missing code only when the value really wasn’t recorded"]}
   ],
   apply:{intro:"Repair a column that mixes codes, then decide on a rule for your own data. Both tasks **work on a phone**.", tasks:[
     {t:"Repair a column that mixes missing-value codes (works on a phone, about 15 minutes)", app:{
       all:["In A1 type `age`, and in A2:A7 type 34, -999, NA, (leave A5 empty), 29, 36. Three different ways of saying “unknown” are mixed together.","In a spare cell type `=AVERAGE(A2:A7)`. Expected: **−225**, because −999 is averaged and NA and the blank are skipped.","Make one rule: missing = blank. Delete the −999 and the NA. In B1 type `age_missing_reason`, and in B3, B4 and B5 type a reason (for example `refused`, `not asked`, `form lost`).","Expected now: `=AVERAGE(A2:A7)` gives **33**, and `=COUNTBLANK(A2:A7)` gives **3**."]
     }, write:"Which reasons did you record? Why does the reason column help someone reading the data later?"},
     {t:"Choose a missing-value rule for your own data (works anywhere, about 10 minutes)", how:["Pick a sheet you use, or the volunteer table from Lesson 1.","Decide: blank or NA? Check that NA can’t be a real value in any column.","Write the rule in one sentence, as it will appear in your data dictionary (Lesson 7), for example: “Missing values are left blank. The reason is in the column ending _missing_reason.”"], write:"Your one-sentence rule"}
   ], proof:"An age column with one missing-value code (average 33, three blanks) and a reason column, plus a written rule for your own data."},
   read:[
    {book:"dcss", where:"Data Organization in Spreadsheets for Social Scientists → “Formatting Data Tables in Spreadsheets”, sections “Not filling in zeros” and “Using problematic null values”"}
   ]
  },
  /* ===================== LESSON 7 · Data dictionaries and README files ===================== */
  {id:"t3u2-l9", title:"Data dictionaries and README files", minutes:85,
   hook:{q:"You open a shared sheet. A column called `water_use` holds 2, 5 and 3. What does the 3 mean?", options:["3 liters","3 buckets a day","You can’t tell without a description of the column","3 days without water"], answer:2, reveal:"**You can’t tell.** The person who made the sheet knew the question, the unit and the time period. Nobody else does, and in six months the maker may not remember either. A **data dictionary** writes this down for every column. This lesson shows how to write one, how to check data against it, and how to write a README file for the whole project."},
   goals:[
     "Write a data dictionary: one row per column, with its meaning, type, unit, allowed values and missing code",
     "Use the dictionary to check data with MIN, MAX and COUNTIF",
     "Write a short README file for a project",
     "Keep documentation next to the data, not inside it"
   ],
   learn:[
    {h:"A table that describes your table", body:[
      {lead:"Information about your data is called [[metadata]]: data about data. The most useful piece is a description of every column."},
      "A [[data-dictionary|data dictionary]] has one row for each column of your data. Broman and Woo suggest laying it out as a table itself, so a program can read it too:",
      {table:[
        ["variable","description","type and unit","allowed values / missing"],
        ["`hh_id`","Household ID, given at the first visit","text","H01–H99; never missing"],
        ["`members`","People who slept in the house the night before the interview","whole number, people","1–30; blank = not asked"],
        ["`wall_type`","Main material of the outer walls (the interviewer looks)","category","grass, muddaub, burntbricks, sunbricks, cement"],
        ["`interview_date`","Date of the interview","date, YYYY-MM-DD","2026-01-05 to 2026-03-31"]
      ]},
      "Useful things to record for each column:",
      {list:[
        "the exact column name, as it appears in the data",
        "what it means: for a survey, the **exact question wording**",
        "its type (number, whole number, text, category, date) and its unit",
        "the allowed range or list of categories, with what each category means",
        "how missing values are recorded (Lesson 6)"
      ]},
      "**Time for this lesson:** about 15 minutes of reading and about 70 minutes of practice. The practice is three Your turn tasks, the Try questions, the check questions and the Apply tasks. Everything **works on a phone**.",
      {h:"Your turn 1 · works on a phone · about 15 minutes"},
      "Open your households and plots workbook from Lesson 2. Add a sheet and rename it `dictionary` (on a phone: **+** at the bottom, then tap the new tab again → **Rename**; see Lesson 1, Your turn 2). Give it the headers `variable`, `description`, `type`, `unit`, `allowed_values`, `missing_code`. Fill in one row each for `hh_id`, `village` and `members`. Write what a stranger would need to know. A model answer is at the start of the next part, after a Try question."
    ]},
    {h:"A dictionary you can check against", body:[
      "**Answer to Your turn 1** (one good version):",
      {ex:"variable,description,type,unit,allowed_values,missing_code\nhh_id,Household ID given at the first visit,text,,H01-H99,never missing\nvillage,Village where the household lives,category,,Kibo;Mto,blank\nmembers,People who slept in the house last night,whole number,people,1-30,blank", label:"A dictionary, written as a CSV", mono:true},
      "Your wording can differ. Check that each row says what the column means, its type, its unit (if any), its allowed values and its missing code.",
      "The dictionary is also a checklist for the data. If `members` must be 1 to 30, MIN and MAX tell you at once whether every value fits (Digital Foundations Unit 9, lesson “Functions: SUM, AVERAGE, COUNT, MIN and MAX”). COUNTIF with a comparison counts the values outside the range.",
      {ex:"members:  7, 4, 70\n=MIN(C2:C4)            → 4    inside 1–30\n=MAX(C2:C4)            → 70   outside 1–30: check it\n=COUNTIF(C2:C4, \">30\")  → 1    one value to check", label:"Worked example: checking data against the dictionary", mono:true},
      {h:"Your turn 2 · works on a phone · about 8 minutes"},
      "On your households sheet, type `=MIN(C2:C3)` and `=MAX(C2:C3)`. Expected: **4** and **7**, both inside 1–30. Now type `70` in C4, as a typo for 7. Change the formulas to `C2:C4`. Expected: MAX gives **70**, and `=COUNTIF(C2:C4, \">30\")` gives **1**. Delete the 70 afterwards.",
      {tip:"Lesson 10 turns the allowed values into validation rules, so the spreadsheet refuses a 70 as it is typed."}
    ]},
    {h:"Keep it next to the data, not inside it", body:[
      "Data Carpentry recommends keeping notes and explanations **out of the data sheet**. A legend under the table, or a note above the headers, is read as data by programs. Keep the documentation next to the data instead:",
      {list:[
        "**The data dictionary:** a separate sheet in the workbook while you work (not on the data sheet), and a separate file such as `households_dictionary.csv` when you share.",
        "**A [[readme|README]] file:** a short plain-text file in the project folder. It says who collected the data, when, where and how, what each file holds, and which version is current."
      ]},
      {ex:"README.txt\n\nHousehold survey, two villages, January–March 2026.\nCollected by: field team of the community water project.\nFiles:\n  households.csv            one row per household\n  plots.csv                 one row per plot (hh_id links)\n  households_dictionary.csv the columns, units and codes\nMissing values: blank cells (see dictionary).\nDates: YYYY-MM-DD. Encoding: UTF-8.\nVersion: 2026-04-02 (replaces 2026-03-20).", label:"A short README (invented project)", mono:true},
      {h:"Your turn 3 · works on a phone · about 10 minutes"},
      "In a notes app (or Notepad on a computer), write a README for your households and plots workbook, using the example as a pattern. Check that it has all six parts: **what the data is**, **who collected it and when**, **what each file or sheet holds**, **the missing-value code**, **the date format**, and **a version date**."
    ]},
    {h:"Keeping it current and safe", body:[
      "Large surveys publish detailed **codebooks**: long data dictionaries with the exact questions and the meaning of every code. If you reuse survey data, read its codebook first.",
      {list:[
        "**Write it early.** Write the dictionary while you design the sheet, not at the end. It becomes your validation rules (Lesson 10).",
        "**Keep it current.** Add a row when you add a column, and note changes in the README with dates. An out-of-date dictionary misleads more than a missing one.",
        "**Leave out personal details.** Names, phone numbers and addresses rarely need to be in a shared file. Keep them in a separate, protected file linked by ID, and say in the README that they were removed."
      ]}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“The column names explain themselves.”** To you, today. A data dictionary explains them to everyone, later.",
        "**“A legend under the table is close enough.”** Programs read it as rows of data. Put it on its own sheet or in its own file.",
        "**“Documentation can wait until the project is finished.”** By then the details are forgotten. Write it as you go.",
        "**“A README is only for programmers.”** It is a plain note for anyone who opens the folder, including you next year."
      ]}
    ]}
   ],
   try:[
    {id:"t3u2-l3-x5", after:0, type:"spot", q:"Fatima drafted this data dictionary row for her library’s visitor survey. Tap every part that is missing or unclear enough to cause problems later.", ask:"needs fixing", parts:[
      "Variable: ", {t:"visits", flag:false, why:"A short, clear variable name: fine."}, "\nDescription: ", {t:"How often they come", flag:true, why:"Too vague: per week, per month, in the last year? Use the exact survey question wording, such as “How many times did you visit in the last 30 days?”."}, "\nType: ", {t:"whole number", flag:false, why:"Clear: a count."}, "\nUnit: ", {t:"(left empty)", flag:true, why:"A count of visits over what period? The unit (visits in the last 30 days) is what makes the numbers comparable."}, "\nAllowed values: ", {t:"0–60", flag:false, why:"A sensible range that can become a validation rule."}, "\nMissing: ", {t:"sometimes blank, sometimes 99", flag:true, why:"Two codes, and one is a number that will be averaged as 99 visits. Pick one code (blank or NA) and say so."}
    ]},
    {id:"t3u2-l9-x1", after:2, type:"sort", q:"Hana is documenting a bird-count project. Where does each piece of information belong?", buckets:["Data dictionary","README file"], items:[
      {t:"`count` is a whole number of birds seen in 15 minutes", b:0, why:"It describes one column: its meaning, type and unit."},
      {t:"`species` must be one of 12 listed names", b:0, why:"Allowed values for one column belong in its dictionary row."},
      {t:"The data was collected by three volunteers in spring 2026", b:1, why:"Who, when and how describe the whole project: README."},
      {t:"`counts.csv` holds one row per species per morning", b:1, why:"What each file holds is project-level information: README."},
      {t:"This version replaces the one from 2026-05-01", b:1, why:"Versions of the whole dataset go in the README."},
      {t:"`temp_c` is the air temperature in °C at the start", b:0, why:"Meaning and unit of one column: dictionary."}
    ]},
    {id:"t3u2-l9-x2", after:2, type:"mcq", q:"While Kenji is still working on his survey workbook, where should the explanation of each column be kept?", options:[
      {t:"On a separate `dictionary` sheet in the same workbook", ok:true, why:"Right. It stays next to the data but out of the data table. When he shares, he saves it as its own file."},
      {t:"In the first rows of the data sheet, above the headers", why:"Notes above the headers break the table: programs read them as data, and the real headers are no longer in row 1."},
      {t:"In cell comments on each header", why:"Most analysis programs can’t see comments, and they are lost when the sheet is saved as CSV."},
      {t:"Only in his memory until the project ends", why:"Details are forgotten quickly, and nobody else can read his memory. Write the dictionary as you design the sheet."}
    ]}
   ],
   apply:{intro:"Document a small dataset of your own. **Works on a phone**; typing is quicker on a computer.", tasks:[
     {t:"Write a data dictionary and a README (works on a phone, about 25 minutes)", app:{
       all:["Pick a small dataset: your households and plots sheets, the donations sheet from Lesson 4, or a list of your own (books read, plants watered, expenses).","Add a sheet called `dictionary` with the headers `variable`, `description`, `type`, `unit`, `allowed_values`, `missing_code`, and fill in one row per column of your data.","Check one number column against its allowed range with `=MIN( )`, `=MAX( )` and `=COUNTIF( , \">…\")`.","In a plain-text editor, write a short README: Notepad on Windows 10 or 11, TextEdit set to plain text on a Mac, or a notes app on a phone. Include the six parts from Your turn 3."]
     }, write:"Which column was hardest to describe, and why?"}
   ], proof:"A dictionary sheet with one row per column, a MIN/MAX check against one allowed range, and a six-part README."},
   read:[
    {book:"dcss", where:"Data Organization in Spreadsheets for Social Scientists → “Metadata”"}
   ]
  },
  /* ===================== LESSON 8 · Dates that survive the move ===================== */
  {id:"t3u2-l4", title:"Dates that survive the move", minutes:100,
   hook:{q:"Kenji types two dates, meant day first, into a sheet that reads dates month first: `12/07/2026` (12 July) and `13/07/2026` (13 July). What does the sheet store?", options:["Two correct dates in July","Two error messages","7 December, and some text","Two pieces of text"], answer:2, reveal:"**7 December, and some text.** The sheet reads the first number as the month. `12/07` becomes 7 December: a real date, but the wrong one. `13/07` can’t be a date (there is no month 13), so it stays as text. Nothing warns you. This lesson shows why dates break when they move between people, apps and countries, and three ways to record them safely."},
   goals:[
     "Explain why a date typed in one country can be stored as a different date in another",
     "Spot a half-wrong date column",
     "Record dates as year-month-day, as separate year, month and day columns, or as text",
     "Record dates with no year, partial dates and old dates without inventing details"
   ],
   learn:[
    {h:"A date is a count of days", body:[
      {lead:"A spreadsheet stores a date as a [[date-serial|serial number]]: a count of days from a starting day. Digital Foundations Unit 9 showed this in its lesson “Numbers, text and dates”."},
      "**Time for this lesson:** about 30 minutes of reading (it covers several separate date traps, so take it slowly) and about 70 minutes of practice. The practice is three Your turn tasks, the Try questions, the check questions and the Apply tasks. Your turn 2 **needs a computer** (on a phone you read a table instead); everything else **works on a phone**.",
      "Data Carpentry’s example: in Excel, 2 July 2014 is stored as **41822**. Add 90, and you get 41912, which shows as 30 September 2014. The app handles month lengths and the change of year for you, because underneath it is only counting.",
      {ex:"B2   2014-07-02      (stored as 41822)\nC2   =B2+90          → 41912 → 2014-09-30\nD2   =C2+90          → 42002 → 2014-12-29", label:"Worked example: a follow-up visit every 90 days", mono:true},
      "Because the display is only a format, the same stored date can appear as 02/07/2014, 7/2/2014 or 2 July 2014. That is helpful on screen and dangerous when data moves between people, apps and countries.",
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      "Open the Formula Lab’s practice sheet (link below). If it isn’t empty, tap **Clear the sheet** twice. Tap A1, type `2026-10-01` and tap **Enter**. The sheet reads it as a date. In A2 type `2026-12-15`.",
      "Tap B1 and type `=A1+30`. Expected: **46326**. B1 isn’t set to show dates, so you see the day count. Tap B1 again and set **Show as** to **Date**. Expected: **2026-10-31**, 30 days after 1 October. Now tap **Copy down ↓**. Expected in B2: **2027-01-14**. The app handled the month lengths and the new year, because underneath it only counts days. Use your browser’s Back button to return.",
      {lab:"practice", t:"Your turn 1: add days to a date and see the day count (practice sheet)"}
    ]},
    {h:"Day first or month first?", body:[
      "Type `7/12/88`. Someone in the UK reads 7 December 1988. Someone in the US reads 12 July 1988. Your spreadsheet decides using its [[locale]]: the regional settings of the file or computer. Google Sheets: **File → Settings → Locale**. LibreOffice Calc: **Tools → Options → Language Settings → Languages**. Excel follows your computer’s region settings.",
      "The worst case isn’t a column where every date is wrong. It is a column that is **half wrong, silently**. Here are day-first dates typed into a sheet that reads month first:",
      {table:[
        ["Typed (meant as day/month)","What a month-first sheet stores","Alignment"],
        ["`12/07/2026` (12 July)","7 December 2026: a real date, but the wrong one","Right"],
        ["`13/07/2026` (13 July)","Text: there’s no month 13","Left"],
        ["`01/01/2026` (1 January)","1 January 2026: correct, by luck","Right"],
        ["`2026-07-14`","14 July 2026: correct","Right"]
      ]},
      "Days 13 to 31 stay as text, and days 1 to 12 become different real dates (unless the day and month are the same). Sorting, charts and date arithmetic then mix wrong dates with text, with no error message. The same happens when a CSV file is opened: the app reads dates with its own locale unless you tell it otherwise.",
      {tip:"When importing, say what order the dates are in. LibreOffice’s Text Import dialog lets you set a column’s type to **Date (DMY)**, **Date (MDY)** or **Date (YMD)**. In desktop Excel’s Power Query editor, right-click a column → **Change Type → Using Locale**."},
      {h:"Your turn 2 · needs a computer · about 10 minutes"},
      "**On a phone?** Skip the steps below and read the table above instead. The Sheets phone app has no locale setting, and a phone’s browser opens Sheets in a simpler view without it. The result is the same in every app set to read month first.",
      "**On a computer:** in Google Sheets, start a new spreadsheet and set its locale to **United States** (**File → Settings → Locale**). In A1:A3 type `12/07/2026`, `13/07/2026` and `25/07/2026`, meant as day first. In A5 type `=COUNT(A1:A3)`. COUNT counts numbers, and real dates are numbers. Expected: **1**. Only the first became a date (7 December); the other two are text, on the left. Set the locale back afterwards."
    ]},
    {h:"Three safe ways to record dates", body:[
      "Broman and Woo strongly recommend writing dates as [[iso-date|YYYY-MM-DD]], the international [[iso-8601|ISO 8601]] order, and writing them the same way every time. Data Carpentry suggests separate year, month and day columns. Each way has a place:",
      {table:[
        ["Method","Strengths","Watch out for"],
        ["A real date, shown as yyyy-mm-dd","Sorts and subtracts; one reading only","Set the display format; imports can still misread it"],
        ["Separate `year`, `month`, `day` columns","Plain numbers that no app or locale changes; partial dates are easy","Rebuild a date with `=DATE(year, month, day)` before calculating"],
        ["Text, such as `'2026-04-03`","The app keeps it exactly as typed","No date arithmetic until it is converted"]
      ]},
      "To show real dates as year-month-day: Excel, select the cells, press [[kbd:Ctrl]] + [[kbd:1]], choose **Custom** and type `yyyy-mm-dd`. Google Sheets, **Format → Number → Custom date and time**. LibreOffice Calc, **Format → Cells → Numbers**, category **Date**, the 1999-12-31 style.",
      "To split a real date in A2 into parts, use `=YEAR(A2)`, `=MONTH(A2)` and `=DAY(A2)`. They exist in Excel, Google Sheets, LibreOffice Calc and Numbers. `=DATE(B2, C2, D2)` puts the parts back together. If a result looks like a date (2026 can show as 1905-07-18), format that column as a plain number.",
      {h:"Your turn 3 · works on a phone · about 12 minutes"},
      "In A1 type `interview_date`, then three dates in A2:A4: `2026-01-05`, `2026-02-17`, `2026-03-31`. Check they are real dates: they line up on the right. In B1, C1 and D1 type `year`, `month`, `day`. In B2 type `=YEAR(A2)`, in C2 `=MONTH(A2)`, in D2 `=DAY(A2)`, and fill all three down (on a phone: select B2:D2, copy, select B3:D4 and paste). If any of them shows a date instead of a number (2026 as 1905-07-18), format columns B, C and D as plain numbers now.",
      "Expected for row 3: **2026, 2, 17**. Then in E2 type `=DATE(B2, C2, D2)-A2` and fill it down. Expected: **0** in every row, which proves the parts rebuild the same dates. (If Excel shows a date instead of 0, format column E as a number.)"
    ]},
    {h:"Dates that cause trouble", body:[
      {list:[
        "**Dates without a year.** Type `17/11` (or `11/17` in a month-first locale) and the app adds the **current year**. That is wrong for old records typed today. Type the full date.",
        "**Partial dates.** Sometimes you know only the year (“born 1952”) or the year and month. An invented day (1952-01-01) pretends to know more than you do. Use separate columns and leave the unknown parts blank, with the reason in the dictionary.",
        "**Dates before 1900.** Excel can’t store them as real dates and keeps them as text, so a history column ends up half dates, half text. Record them as separate year, month and day numbers.",
        "**Times and time zones.** A time is a fraction of a day (noon is 0.5). Data from several countries should say which time zone it uses, in the dictionary."
      ]},
      "**Two date systems in Excel.** Each Excel workbook counts from 1900 (the normal choice) or from 1904 (used by old Excel for Mac files). Microsoft says the two systems differ by **1,462 days**. 3 April 2026 is 46115 in the 1900 system and 44653 in the 1904 system. Dates copied between two workbooks with different systems can move by four years and a day. Day counts that travel as plain numbers (in a CSV, or pasted as values) are never converted, so they always move.",
      "**Codes that turn into dates.** Digital Foundations Unit 9, lesson “Formats, rounding and codes”, told the story of gene names such as SEPT2 turning into dates. Mandhri Abeysooriya and colleagues tested this in 2021. Excel and Google Sheets turned gene names into dates whether the data was opened, pasted or typed; LibreOffice Calc 6.4 and Gnumeric didn’t. Formatting the column as text first prevented it. Other codes can look like dates too: age bands (`1-2`), product codes (`DEC1`) and scores (`3-1`). Recent Excel (Microsoft 365, Excel 2024) can switch some conversions off, but only for that copy of Excel.",
      {key:"Protect codes before they enter: set the column to Text, or import with column types. Then sort the column and look for dates or numbers where only codes should be."}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“The date looks right, so it is right.”** In a month-first sheet, 12/07 shows as a normal date that is five months off. Check a few values and the alignment.",
        "**“ISO dates can’t be misread.”** People can’t misread them; an import can still be told the wrong type. Say the date format in the data dictionary.",
        "**“A date with no year is still a date.”** The app adds the current year, which may be wrong.",
        "**“All spreadsheets count from the same day.”** Excel’s 1904 system is 1,462 days different."
      ]}
    ]}
   ],
   try:[
    {id:"t3u2-l4-x1", after:0, type:"mcq", q:"In B2 Amara has the date 2026-03-02, stored as 46083. C2 contains `=B2+30`. What happens?", options:[
      {t:"C2 holds 46113, which shows as 2026-04-01", ok:true, why:"Right. Dates are day counts, so adding 30 adds 30 days. March has 31 days, so 2 March + 30 days = 1 April."},
      {t:"C2 shows 2026-03-32, because the day number goes up by 30", why:"There is no 32 March. The app adds days to the serial number, then shows the real date that number stands for: 1 April."},
      {t:"C2 shows #VALUE!, because you can’t add a number to a date", why:"You can: a date is a number underneath, so adding 30 works. #VALUE! would appear if B2 held text that only looked like a date."},
      {t:"C2 adds 30 months, giving a date in 2028", why:"Adding a plain number adds days. Adding months needs a different function."}
    ]},
    {id:"t3u2-l4-x2", after:1, type:"spot", q:"Kenji types these dates, all meant **day first**, into a sheet whose locale reads dates **month first** (as in the United States). Tap every entry that ends up stored wrongly, either as a different date or as text.", ask:"is stored wrongly", mono:true, parts:[
      "", {t:"12/07/2026", flag:true, why:"Read as month 12, day 7: stored as 7 December, not 12 July. A real date, but the wrong one, and it looks normal."}, "\n", {t:"13/07/2026", flag:true, why:"There’s no month 13, so the sheet keeps it as text: it won’t sort or subtract with the dates."}, "\n", {t:"01/01/2026", flag:false, why:"Day and month are the same, so either reading gives 1 January. Correct, by luck."}, "\n", {t:"2026-07-14", flag:false, why:"Year-month-day has one reading: stored correctly as 14 July."}, "\n", {t:"07/08/2026", flag:true, why:"Meant as 7 August; read month first as 8 July."}, "\n", {t:"25/07/2026", flag:true, why:"No month 25, so it stays as text."}
    ]},
    {id:"t3u2-l4-x8", after:1, type:"explain", q:"Dates typed day-first, such as `05/07/2026` (5 July) and `13/07/2026` (13 July), are entered into a sheet whose locale reads dates month-first. Explain what happens to the column and why it is dangerous.", model:"The sheet reads the first number as the month. `05/07/2026` becomes 7 May 2026: a real date, but the wrong one. `13/07/2026` can’t be a date, because there’s no month 13, so it stays as text. The column ends up half wrong dates and half text, with no error message, so sorting, charts and date arithmetic mix them without warning. Typing dates as YYYY-MM-DD, or stating the date order when importing, prevents it.", points:["Says the sheet reads the first number as the month", "Explains that days 1 to 12 become different, wrong dates", "Explains that days 13 to 31 stay as text", "Says there is no warning, so later sorting or arithmetic goes wrong", "Gives a fix: ISO dates or stating the order on import"]},
    {id:"t3u2-l4-x4", after:2, type:"match", q:"Match each way of recording a date with its main drawback.", pairs:[
      ["A real date shown in your local style (03/04/2026)","Readers and imports in other countries may read day and month the other way round","The stored value is fine, but the shown and exported text is ambiguous."],
      ["Separate year, month and day columns","You need DATE() to rebuild a date before calculating with it","The parts are safe numbers, but date arithmetic needs them put back together."],
      ["Text typed with an apostrophe ('2026-04-03)","No date arithmetic or date sorting until it’s converted","The app keeps it exactly, because it treats it as text."],
      ["A real date shown as yyyy-mm-dd","An import into another app may still guess its type","It’s clear to people; say the format in the dictionary so programs read it right too."]
    ]},
    {id:"t3u2-l4-x6", after:2, type:"order", q:"Put Hana’s steps for splitting an interview_date column (real dates in column A) into year, month and day columns in order.", items:[
      {t:"Check that the dates are real dates: they line up on the right", why:"YEAR, MONTH and DAY need real dates; text dates would give errors or wrong results."},
      {t:"Add three columns headed year, month and day", why:"Give each part its own variable, with a clear header."},
      {t:"In row 2 type =YEAR(A2), =MONTH(A2) and =DAY(A2), then fill them down", why:"One formula per part, copied to every row. The columns must exist first."},
      {t:"Format the three new columns as plain numbers", why:"Some apps show a result such as 2026 as a date until the format is changed."},
      {t:"Check with =DATE(B2, C2, D2)-A2, which should give 0 in every row", why:"The last step proves that the parts rebuild the original dates."}
    ]},
    {id:"t3u2-l4-x3", after:3, type:"number", q:"3 April 2026 is day **46115** in Excel’s 1900 date system and day **44653** in the 1904 system. Tomás pastes dates **as plain numbers** from an old 1904-system workbook into a 1900-system workbook, so no conversion happens. By how many days does every date move?", answer:1462, tol:0, unit:"days", why:"Subtract the two day counts: 46115 − 44653 = **1,462** days, the figure Microsoft gives (four years and one day). The same number means a date 1,462 days earlier in the 1900 system, so every pasted date appears four years and one day too early.", wrongs:[
      {v:1461, tol:0, why:"Four years of 365.25 days is 1,461, but subtract the two day counts given: 46115 − 44653 = 1,462."},
      {v:4, tol:0, why:"That’s the difference in years. The question asks for days: 46115 − 44653 = 1,462."},
      {v:-1462, tol:0, why:"The size of the move is 1,462 days; the dates move earlier. Give the number of days without a minus sign."}
    ], hint2:"Subtract the smaller day count from the larger one."},
    {id:"t3u2-l4-x5", after:3, type:"mcq", q:"Priya’s lab sends gene lists to people who use Excel, Google Sheets and LibreOffice Calc. According to the 2021 study by Abeysooriya and colleagues, which statement is accurate?", options:[
      {t:"Excel and Google Sheets converted gene names; text format first prevented it", ok:true, why:"Right. They converted gene names to dates whether the data was opened, pasted or typed. LibreOffice 6.4 and Gnumeric didn’t, and text formatting prevented conversion in Excel and Google Sheets."},
      {t:"Only Excel converts gene names; Google Sheets never does", why:"The study found Google Sheets converted them too, in all three ways of entering data."},
      {t:"The problem was solved in 2020 when the genes were renamed, so it no longer matters", why:"Renaming fixed many human gene symbols (SEPT1 became SEPTIN1), but other species’ genes and other codes can still look like dates."},
      {t:"Making the column bold prevents conversion", why:"Font formatting has no effect on how values are read. Text format (set before entry) does."}
    ]},
    {id:"t3u2-l4-x7", after:3, type:"mcq", q:"Sione is typing up handwritten records from a 1987 community festival. The sheets give dates such as “17 Nov” with no year, so he types `17/11`. What will his spreadsheet store?", options:[
      {t:"17 November of the current year, which is wrong for these records", ok:true, why:"Right. Apps fill in the current year when none is typed. He should type the full date (1987-11-17) or put year, month and day in separate columns."},
      {t:"17 November 1987, because the app can tell the records are old", why:"The app has no way to know; it uses the current year."},
      {t:"An error, because a date needs a year", why:"Apps accept day and month alone and add the current year, which is why the mistake is easy to miss."},
      {t:"The text “17/11”, left exactly as typed", why:"Most apps recognize 17/11 as a date in a day-first locale and add a year. (In a month-first locale it might stay as text, which is a different problem.)"}
    ]}
   ],
   apply:{intro:"See how your own app reads dates, then record partial dates safely. Both tasks **work on a phone**; some settings are only in desktop apps.", tasks:[
     {t:"Find your date settings (about 10 minutes)", app:{
       ms:["Open a blank workbook. Type `7/12/88` in A1 and press [[kbd:Enter]]. Format it as a long date (**Home → Number Format → Long Date**) to see which date Excel chose.","Desktop Excel for Windows 10 or 11: open **File → Options → Advanced** and scroll to **When calculating this workbook**. Make sure **Use 1904 date system** is not checked."],
       google:["Open a blank spreadsheet. Type `7/12/88` in A1. Choose **Format → Number → Custom date and time** and pick a style that writes the month as a word, to see which date Sheets chose.","Open **File → Settings** and look at **Locale**. The setting belongs to this spreadsheet. It is only in Sheets in a browser on a computer, not in the phone app."],
       libre:["Open a new spreadsheet. Type `7/12/88` in A1. Use **Format → Cells → Numbers**, category **Date**, and pick a long style to see which date Calc chose.","Open **Tools → Options → Language Settings → Languages** and look at **Locale setting**."],
       apple:["Open a blank spreadsheet. Type `7/12/88` in a cell. In the **Format** sidebar → **Cell** → **Data Format** → **Date & Time**, choose a style that writes the month as a word.","New spreadsheets follow your device’s region (on a Mac, **System Settings → General → Language & Region**; on an iPhone or iPad, **Settings → General → Language & Region**)."]
     }, write:"Which date did 7/12/88 become in your app: 7 December or 12 July?"},
     {t:"Record partial dates without inventing a day (works on a phone, about 10 minutes)", app:{
       all:["Type the headers `person`, `arrival_year`, `arrival_month`, `arrival_day`.","Row 2: Ana arrived in 2019 (only the year is known). Row 3: Ben arrived in March 2021. Row 4: Chen arrived on 2024-06-15. Type only what is known, and leave the rest blank.","Check: `=COUNT(B2:B4)` should give **3** (every year known), `=COUNT(C2:C4)` **2**, and `=COUNT(D2:D4)` **1**. Write in your dictionary what a blank month or day means."]
     }}
   ], proof:"A note of how your app read 7/12/88, a date column split into year, month and day that rebuilds to the same dates, and partial dates recorded without invented days."},
   read:[
    {book:"dcss", where:"Data Organization in Spreadsheets for Social Scientists → “Dates as Data” (“Dates stored as integers”, “Regional date formatting” and the exercises “Separating dates into components” and “Default year”)"}
   ]
  },
  /* ===================== LESSON 9 · Keep raw data raw ===================== */
  {id:"t3u2-l5", title:"Keep raw data raw", minutes:65,
   hook:{q:"You clean the only copy of a survey file and save it. A week later you find that one cleaning step was wrong. What can you check against?", options:["Everything: Undo keeps every change forever","Nothing reliable, unless a copy or version history exists","The original values, stored in the file’s properties","A raw copy the app made automatically"], answer:1, reveal:"**Nothing reliable**, unless you kept a copy or your app has version history. Undo stops working when the file is closed, and apps don’t keep a hidden original. That is why Data Carpentry’s fourth principle is to leave the raw data raw: never change the original, and work on a copy."},
   goals:[
     "Explain the difference between raw data and data made from it",
     "Keep the original file read-only and backed up, and work on a copy",
     "Compare the original and a cleaned column with EXACT to count changes",
     "Keep a short log of every cleaning step"
   ],
   learn:[
    {h:"Raw data and the files made from it", body:[
      {lead:"[[raw-data|Raw data]] is the data as it was first recorded: the typed-up interview sheets, a device’s export, the form responses."},
      "Everything else (cleaned, reshaped, summarized) is **made from** the raw data. If you clean the only copy and later find a mistake in the cleaning, you can’t tell what the original said. If the raw file is safe, you can always start again.",
      {fig:'<svg viewBox="0 0 340 330"><defs><marker id="m325" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><rect class="d-gold" x="40" y="10" width="260" height="62" rx="10" stroke-width="2"/><text x="170" y="36" text-anchor="middle">Raw: households_raw.xlsx</text><text class="s" x="170" y="56" text-anchor="middle">read-only, backed up, never edited</text><path class="d-ink" d="M170,72 L170,104" stroke-width="2" marker-end="url(#m325)"/><text class="s" x="180" y="93">copy</text><rect class="d-lup" x="40" y="108" width="260" height="78" rx="10" stroke-width="2"/><text x="170" y="134" text-anchor="middle">Working copy</text><text class="s" x="170" y="154" text-anchor="middle">clean, check, validate</text><text class="s" x="170" y="172" text-anchor="middle">+ a notes tab listing each step</text><path class="d-ink" d="M170,186 L170,218" stroke-width="2" marker-end="url(#m325)"/><text class="s" x="180" y="207">export</text><rect class="d-sage" x="40" y="222" width="260" height="62" rx="10" stroke-width="2"/><text x="170" y="248" text-anchor="middle">households.csv</text><text class="s" x="170" y="268" text-anchor="middle">+ dictionary + README</text><text class="s" x="170" y="306" text-anchor="middle">Found a mistake? Go back to the raw</text><text class="s" x="170" y="322" text-anchor="middle">file and redo the steps from your notes.</text></svg>', alt:"A flow from top to bottom. A gold box labeled Raw, households_raw.xlsx, read-only, backed up, never edited. An arrow labeled copy leads to a box, Working copy: clean, check, validate, plus a notes tab listing each step. An arrow labeled export leads to a green box, households.csv plus dictionary plus README. A note says: found a mistake? Go back to the raw file and redo the steps from your notes.", cap:"Raw data flows one way. Every file made from it can be rebuilt from the raw file and the notes."},
      "This applies to data you receive, too. A file a colleague sends, a download from a website or an export from a form is raw data for you. Save it untouched before you start.",
      {key:"Raw data flows one way: raw → working copy → exported file. Never edit backwards."},
      "**Time for this lesson:** about 15 minutes of reading and about 50 minutes of practice. The practice is three Your turn tasks, the Try questions, the check questions and the Apply tasks. Everything **works on a phone** except locking a file, which needs a computer."
    ]},
    {h:"Protect the original", body:[
      "The habits, from Data Carpentry and Broman and Woo:",
      {list:[
        "**Make the raw file read-only.** On Windows 10 or 11, right-click the file in File Explorer → **Properties** → check **Read-only** → **OK**. On a Mac, select it in Finder → **File → Get Info** → check **Locked**. In Google Sheets, **Data → Protect sheets and ranges** (in a browser) can lock the raw sheet.",
        "**Back it up**, in more than one place ({{backup}}). Keep numbered versions (`survey_v01.xlsx`, `survey_v02.xlsx`) rather than one file you keep overwriting ({{version-history}}).",
        "**No formulas or charts in the raw file.** Broman and Woo’s reason: if you keep opening it to calculate, sooner or later something gets typed into the data by accident.",
        "**Work on a copy**, and record every step you take there."
      ]},
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "Pick one of your practice spreadsheets from this unit. In the Google Sheets app, open it, tap **⋮** and choose **Share & export → Make a copy** (on a computer: **File → Make a copy**). Name the copy with `_working` at the end. Expected: two files in your file list, the original and the working copy. From now on, change only the working copy."
    ]},
    {h:"See exactly what changed", body:[
      "Put a raw column and its cleaned version side by side, and let a formula compare them row by row. There is one trap. An ordinary comparison such as `=B2=C2` ignores capital letters, so it says `YES` and `Yes` are the same. `EXACT` compares every character, capitals included:",
      {ex:"     B (raw)              C (cleaned)   =B2=C2   =EXACT(B2,C2)\n2    Yes                  Yes           TRUE     TRUE\n3    \"yes \" (space)       Yes           FALSE    FALSE\n4    Prefer not to say    (blank)       FALSE    FALSE\n5    No                   No            TRUE     TRUE\n6    YES                  Yes           TRUE     FALSE", label:"Worked example: = misses a change that EXACT finds", mono:true},
      "`=COUNTIF(E2:E6, FALSE)` then counts the changed rows: **3**. The same count on the `=` column gives only 2, because it missed the change from YES to Yes.",
      {h:"Your turn 2 · works on a phone · about 10 minutes"},
      "In your working copy (or a new sheet), type the raw values above in B2:B6 and the cleaned values in C2:C6. Leave C4 empty, and type the trailing space after `yes` in B3. In D2 type `=B2=C2` and in E2 type `=EXACT(B2, C2)`, then fill both down to row 6 (on a phone: select D2:E2, copy, select D3:E6 and paste). Expected: **TRUE, FALSE, FALSE, TRUE, TRUE** in D and **TRUE, FALSE, FALSE, TRUE, FALSE** in E. Then `=COUNTIF(E2:E6, FALSE)` should give **3**."
    ]},
    {h:"Write down every step", body:[
      "A cleaning process that exists only as edits in a spreadsheet can’t be checked or repeated. Data Carpentry suggests keeping track of every step, as you would in an experiment: in a notes sheet or a plain-text file.",
      {ex:"date        step                                         rows  why\n2026-05-12  Trimmed spaces in `answer`                    1     \"yes \" didn't match \"Yes\"\n2026-05-12  Changed YES to Yes                            1     one spelling per category\n2026-05-12  \"Prefer not to say\" → blank, reason column    1     missing-value rule (Lesson 6)", label:"A cleaning log", mono:true},
      "Unit 3 builds this into a full cleaning log ({{cleaning-log}}), and Units 8 and 9 do the same work with R, where the code itself is the record.",
      {tip:"A simple folder layout makes the flow clear to everyone: `raw/` for originals, `working/` for copies being cleaned, `output/` for exported files, and the README at the top."},
      {h:"Your turn 3 · works on a phone · about 6 minutes"},
      "Add a sheet called `notes` to your working copy, with the headers `date`, `step`, `rows`, `why`. Record the three changes from Your turn 2, one per row. Expected: three rows, and the `rows` column adds up to **3**, the same number your EXACT count gave."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“I’ll remember what I changed.”** Write it down as you go. In six months you won’t.",
        "**“Version history is the same as a raw copy.”** It helps, but it may expire or be hard to compare. Keep a read-only original.",
        "**“A file someone sent me is already clean, so it isn’t raw.”** For you it is raw. Save it untouched first.",
        "**“Comparing with = shows every change.”** It ignores capital letters. Use EXACT."
      ]}
    ]}
   ],
   try:[
    {id:"t3u2-l5-x1", after:2, type:"mcq", q:"Fatima has cleaned her survey data directly in the original file over two weeks. Her supervisor now asks how many answers she changed from “Prefer not to say” to blank. What is the main problem?", options:[
      {t:"With no untouched original and no record of steps, she can’t compare before and after or show exactly what changed", ok:true, why:"Right. An untouched raw file and a note of each step make cleaning checkable and repeatable. She may be able to recover an earlier version from version history, which is worth trying now."},
      {t:"Nothing: blank is the right code for missing values, so the change is fine", why:"The choice of code may be fine; the problem is that nobody, including her, can now see what the original data said or how many cells changed."},
      {t:"She should have used −999 instead of blank", why:"A number code would make things worse: it gets averaged. The issue is the missing raw copy and record, not the code."},
      {t:"Spreadsheets can’t store “Prefer not to say”", why:"They can store any text. The question is about tracking changes, not storage."}
    ]},
    {id:"t3u2-l5-x9", after:2, type:"mcq", q:"Ana compares a raw column with her cleaned column using `=B2=C2`. Row 7 shows TRUE, but the raw cell says `MALE` and the cleaned cell says `male`. Why?", options:[
      {t:"An ordinary comparison ignores capital letters; EXACT would show FALSE", ok:true, why:"Right. Spreadsheet comparisons treat capitals and small letters as equal. `=EXACT(B7, C7)` compares every character and shows the change."},
      {t:"The cleaning didn’t happen in row 7", why:"The two cells differ (MALE and male). The formula just can’t see that kind of difference."},
      {t:"The formula needs quotes around B2 and C2", why:"With quotes, it would compare the letters “B2” and “C2”, not the cells."},
      {t:"TRUE means the row was changed", why:"TRUE means the comparison found the two values equal. Here it is fooled by capitals."}
    ]},
    {id:"t3u2-l5-x8", after:3, type:"explain", q:"Explain why you should keep the raw data file untouched and do all your cleaning on a copy, recording each step as you go.", model:"The raw file is the only record of what was first collected. Suppose you clean that only copy and later find a mistake in your cleaning. You can’t tell what the original said or undo the damage. Instead, keep the raw file read-only and backed up. Work on a copy, with a note of every step. Then you can fix any error by going back to the raw file and redoing the steps. The notes also let others check exactly how the clean file was made.", points:["Says the raw file is the only record of the original values", "Explains that editing it makes mistakes impossible to undo", "Describes working on a copy and recording every step", "Says the steps can be redone or checked by others"]}
   ],
   apply:{intro:"Lock an original and set up folders for a small project. Locking a file **needs a computer**; on a phone, the copy and folders still work.", tasks:[
     {t:"Protect your raw data (about 10 minutes)", how:{
       win:["Windows 10 or 11: make a folder called `raw` and save your original workbook there.","In File Explorer, right-click the file → **Properties** → check **Read-only** → **OK**.","Open the file and try to save a change. Expected: the app says the file is read-only and offers to save a copy. Make your copy in a folder called `working`."],
       mac:["Make a folder called `raw` and save your original workbook there.","Select it in Finder, choose **File → Get Info**, and check **Locked**.","Duplicate it (**File → Duplicate**), move the copy to a folder called `working`, and do all further work there."],
       chromeos:["Open the original in Google Sheets and choose **File → Make a copy**; add `_working` to the name.","In the original, choose **Data → Protect sheets and ranges**, add the sheet, and set who can edit it to only you (or **Show a warning when editing this range**).","Do all further work in the copy."],
       phone:["In the Google Sheets app, open the original, tap **⋮** and choose **Share & export → Make a copy**. Add `_working` to the name.","Protecting a sheet (**Data → Protect sheets and ranges**) needs a browser. Until then, never edit the original.","**Phone only?** That is enough for now: the copy is where all changes go."]
     }},
     {t:"Set up a project folder (works on a phone, about 10 minutes)", how:["In Google Drive (or File Explorer on a computer), make a folder for one small project with three folders inside: `raw`, `working`, `output`.","Put the original in `raw`, the working copy in `working`, and leave `output` empty for Lesson 11.","Add your README from Lesson 7 at the top of the project folder."], write:"Your folder names, and which file is in each"}
   ], proof:"A read-only (or untouched) original, a working copy, an EXACT comparison that found 3 changes, and a three-line cleaning log."},
   read:[
    {book:"dcss", where:"Data Organization in Spreadsheets for Social Scientists → “Formatting Data Tables in Spreadsheets”, section “Keeping track of your analyses”"}
   ]
  },
  /* ===================== LESSON 10 · Validation rules from the dictionary ===================== */
  {id:"t3u2-l10", title:"Validation rules from the dictionary", minutes:95,
   hook:{q:"A members column has a validation rule: whole numbers from 1 to 30 only. Someone copies a cell holding 45 and pastes it into that column. What happens?", options:["The app refuses the paste","The app shows a warning","The 45 goes in with no warning","The 45 becomes 30"], answer:2, reveal:"**The 45 goes in with no warning**, in Excel and LibreOffice at least. Validation checks what is **typed**. A paste gets around it, and an ordinary paste can even replace the rule in that cell. This lesson turns your data dictionary into rules, and then shows how to find the values that slipped past them."},
   goals:[
     "Turn lines of a data dictionary into validation rules: ranges, lists and unique IDs",
     "Choose how strict a rule should be, and explain it with an input message",
     "Explain what validation can’t stop",
     "Find values that break a rule with a check column"
   ],
   learn:[
    {h:"From dictionary to rule", body:[
      {lead:"Your data dictionary (Lesson 7) already says what each column may hold. [[data-validation|Data validation]] makes the spreadsheet check it while people type."},
      "**Time for this lesson:** about 15 minutes of reading and about 80 minutes of practice. The practice is three Your turn tasks, the Try questions, the check questions and the Apply tasks. The Your turn tasks **work on a phone** in Google Sheets; the Apply tasks are easier on a computer.",
      "Digital Foundations Unit 9, lesson “Sort, filter, freeze and validate”, showed a dropdown list. Here are the other rules a dictionary suggests. Data Carpentry’s examples: household members must be a **whole number from 1 to 30** (a typed 90 is probably a slipped 9), and wall type must come **from a list**.",
      {table:[
        ["Dictionary says","Rule"],
        ["members: whole number, 1–30","Whole number between 1 and 30"],
        ["interview_date: 2026-01-05 to 2026-03-31","Date between those two dates"],
        ["wall_type: one of five","List taken from a range on a `lists` sheet"],
        ["hh_id: H and two digits","Text length equal to 3"],
        ["hh_id: unique","Custom formula: `=COUNTIF($A$2:$A$500, A2)=1`"]
      ]},
      {table:[
        ["App","Where"],
        ["Excel","**Data → Data Validation** (Settings, Input Message, Error Alert)"],
        ["Google Sheets","**Data → Data validation → Add rule** (phone app: **⋮ → Data validation**)"],
        ["LibreOffice Calc","**Data → Validity** (Criteria, Input Help, Error Alert)"]
      ]},
      {h:"Your turn 1 · works on a phone · about 15 minutes"},
      "In Google Sheets, type `members` in C1. Select C2:C20 (on a phone: tap C2 and drag the blue dot at its corner down to C20) and add a validation rule: **Is between** 1 and 30. Under **Advanced options** (or **If the data is invalid**), choose **Reject the input**. Then type `31` in C2. Expected: **refused**. Type `12`: **accepted**. Type `2.5`: **accepted**, because “between 1 and 30” allows decimals. The next part fixes that.",
      "In Excel or LibreOffice, choose **Whole number** (LibreOffice: **Whole Numbers**) between 1 and 30 instead, and the 2.5 is refused too.",
      "**Is an option missing on your phone?** This lesson uses Data validation, Reject the input, Custom formula is and Dropdown from a range. Menus differ between phones and app versions. If your app doesn’t offer one of them, read the steps and the Expected results now. Do the task later on a computer."
    ]},
    {h:"Lists, unique IDs and helpful messages", body:[
      "**Whole numbers in Google Sheets.** Sheets has no whole-number option, so use **Custom formula is** with `=AND(C2>=1, C2<=30, C2=INT(C2))`. `INT(C2)` drops the decimal part of C2, so `C2=INT(C2)` is TRUE only for whole numbers. `AND( … )` is TRUE only when all three tests are TRUE.",
      "**Lists from a range.** Keep the allowed values on a separate sheet called `lists`, and point the rule at it: Excel `=lists!$A$2:$A$6`, LibreOffice Cell range `$lists.$A$2:$A$6`, Google Sheets **Dropdown (from a range)** `lists!A2:A6`. Adding a category then means editing one list.",
      "**Unique IDs.** Select the ID cells starting from A2, then use a custom formula: `=COUNTIF($A$2:$A$500, A2)=1`. It is the duplicate check from Lesson 2, turned into a rule: an ID may appear only once.",
      "**How strict?** Excel’s error alert has three styles. **Stop** refuses the entry, **Warning** asks whether to continue, and **Information** just tells you. LibreOffice has the same three. Google Sheets either **rejects the input** or **shows a warning** and marks the cell. Use Stop for values that are always wrong (a member count of 0). Use Warning for values that are only unusual (a household of 25), so real cases can still be recorded.",
      "**Explain the rule.** An input message (Excel’s **Input Message** tab, LibreOffice’s **Input Help**) appears when someone selects the cell: “Whole number from 1 to 30: people who slept in the house last night.” It puts the dictionary in front of the person typing.",
      {h:"Your turn 2 · works on a phone · about 18 minutes"},
      "Add a sheet and rename it `lists` (as in Lesson 1, Your turn 2). The rule finds the list by this name, so check the spelling. Type `grass`, `muddaub`, `burntbricks`, `sunbricks`, `cement` in A2:A6. On your data sheet, type `wall_type` in D1, select D2:D20 and add a **Dropdown (from a range)** rule with `lists!A2:A6`, rejecting other input. Type `brick` in D2. Expected: **refused**. Choose `burntbricks` from the list instead: **accepted**.",
      "Then type `hh_id` in A1, select A2:A20, and add a **Custom formula is** rule: `=COUNTIF($A$2:$A$20, A2)=1`, rejecting other input. Type `H01` in A2 and `H01` again in A3. Expected: the second H01 is **refused**."
    ]},
    {h:"What validation misses", body:[
      "Microsoft’s help is clear: validation shows messages and stops invalid entries **only when data is typed** into a cell. It doesn’t stop values that arrive by **copying or filling**, values made by **formulas**, or values a **macro** (a recorded program) enters. And a rule added later doesn’t check data that is **already** in the cells.",
      "An ordinary paste can do more damage: it copies the source cell’s settings too, so it can **replace the rule itself** in the cells it is pasted into. Then the invalid-data marker has nothing to check. Paste values only (Lesson 5), and keep a check column as the test that always works.",
      "After setting rules on existing data, or after any paste, look for what slipped through:",
      {list:[
        "**Excel (desktop):** **Data → Data Validation** arrow → **Circle Invalid Data** draws red circles around every cell that breaks its rule.",
        "**LibreOffice Calc:** **Tools → Detective → Mark Invalid Data**.",
        "**Google Sheets:** cells that break a rule set to “show a warning” are marked in the corner.",
        "**Any app:** a check column, as below."
      ]},
      {ex:"=AND(ISNUMBER(C2), C2>=1, C2<=30, C2=INT(C2))", label:"A check column for members in column C", mono:true},
      "`ISNUMBER(C2)` is TRUE only if C2 holds a number, so a blank gives FALSE. The other three parts test the range and whole numbers, as in the rule. Fill it down: every row that isn’t TRUE needs a look. (A text entry such as NA makes this formula show #VALUE!, which also needs a look.)",
      {h:"Your turn 3 · works on a phone · about 10 minutes"},
      "On a new sheet, type `members` in C1 and these values in C2:C6: `7`, `45`, `2.5`, (leave C5 empty), `12`. No rule this time: this is data that arrived some other way. In D2 type the check formula above and fill it down to D6 (on a phone: copy D2, select D3:D6 and paste). Expected: **TRUE, FALSE, FALSE, FALSE, TRUE**. Then `=COUNTIF(D2:D6, FALSE)` should give **3** rows to check.",
      "**Extra practice · works on a phone · about 4 minutes.** Open the practice sheet (link below) and clear it if needed. Type `7`, `45`, `2.5`, `12` and `30` in A1:A5. In B1 type `=COUNTIF(A1:A5,\">30\")`. Expected: **1** (only 45 is above the limit). In B2 type `=COUNTIF(A1:A5,\">=30\")`. Expected: **2**, because 30 itself now counts. Your rule allows 30, so `\">30\"` is the right test.",
      {lab:"practice", t:"Extra practice: count values above a limit (practice sheet)"},
      {key:"Validation is a seatbelt, not a guarantee. Set rules before entry, and check after every paste or import."}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“Validation means my data is clean.”** It checks typing only. Pasted, filled and older values need checking.",
        "**“A new rule checks the old data.”** It doesn’t. Circle or mark invalid data, or use a check column.",
        "**“The strictest rule is always best.”** Too strict a rule pushes people to type a wrong value that the rule allows. Use Warning for unusual values.",
        "**“Between 1 and 30 means whole numbers.”** In many apps it allows 2.5. Use a whole-number rule or `C2=INT(C2)`."
      ]}
    ]}
   ],
   try:[
    {id:"t3u2-l5-x2", after:1, type:"match", q:"Match each line of a data dictionary with the validation rule that enforces it.", pairs:[
      ["`rooms`: whole number, 1 to 20","Whole number between 1 and 20","A range rule refuses 0, 1.5, −3 and a slipped 100."],
      ["`visit_date`: during fieldwork, 2026-06-01 to 2026-08-31","Date between 2026-06-01 and 2026-08-31","A date rule catches typos in the year and dates outside the study."],
      ["`roof`: thatch, metal, tile or concrete","List from a range on a lists sheet","A dropdown limits entries to the four spellings."],
      ["`site_code`: exactly 4 characters","Text length equal to 4","A length rule catches missing or extra characters."],
      ["`sample_id`: unique","Custom formula with COUNTIF(…)=1","COUNTIF counts how often the ID appears; exactly 1 means unique."]
    ]},
    {id:"t3u2-l5-x3", after:2, type:"mcq", q:"Tomás set a rule in Excel allowing whole numbers from 1 to 30 in the members column. A week later he finds 45 and 0 in the column. How could they have got in?", options:[
      {t:"They were pasted, filled in, or there before the rule was set", ok:true, why:"Right. Validation only checks values as they are typed. Microsoft’s help says it doesn’t stop data entered by copying or filling, and rules don’t check existing data. Circle Invalid Data (desktop Excel) will show them, as long as the rule is still on those cells."},
      {t:"Excel’s validation only works on text, not on whole numbers like these", why:"Whole number and decimal rules are standard validation types. The rule works for typing; the values arrived another way."},
      {t:"The rule must have been deleted", why:"Not necessarily. An ordinary paste can replace the rule in the cells it is pasted into, but it doesn’t have to: values filled in, pasted as values, or there before the rule get past a rule that is still in place."},
      {t:"Someone chose “Yes” on a Stop alert", why:"A Stop alert has no option to accept the entry. (A Warning alert does, which is another possible route if he had chosen that style.)"}
    ]},
    {id:"t3u2-l10-x1", after:2, type:"spot", q:"The rule for `members` is “whole number from 1 to 30”. A check column with `=AND(ISNUMBER(C2), C2>=1, C2<=30, C2=INT(C2))` runs down these values. Tap every value whose check result is FALSE.", ask:"gives FALSE", mono:true, parts:[
      "members: ", {t:"7", flag:false, why:"A whole number from 1 to 30: TRUE."}, " | ", {t:"0", flag:true, why:"0 is below 1, so C2>=1 is FALSE."}, " | ", {t:"30", flag:false, why:"30 is allowed: C2<=30 includes 30. TRUE."}, " | ", {t:"4.5", flag:true, why:"Not a whole number: 4.5 isn’t equal to INT(4.5), which is 4."}, " | ", {t:"(blank)", flag:true, why:"ISNUMBER of an empty cell is FALSE, so the row is flagged as missing."}, " | ", {t:"19", flag:false, why:"A whole number from 1 to 30: TRUE."}
    ]}
   ],
   apply:{intro:"Add rules to a small dataset, then find what slipped past them. Rules are **easier on a computer**; the phone app can use them once they exist. **Phone only?** Your turn 1 and 2 already practiced the main rules in the Sheets app.", tasks:[
     {t:"Turn your dictionary into validation rules (about 20 minutes)", app:{
       ms:["Add a sheet called `lists` with the allowed wall types in A2:A6.","On the data sheet, select the members cells (C2:C200). Choose **Data → Data Validation**. **Allow: Whole number**, **Data: between**, Minimum 1, Maximum 30.","On the **Input Message** tab, type a short help message. On the **Error Alert** tab, choose **Stop** and write a clear message. Click **OK**.","Select the wall-type cells. **Data → Data Validation** → **Allow: List**, **Source:** `=lists!$A$2:$A$6`.","Select the ID cells (A2:A200, starting from A2). **Allow: Custom**, **Formula:** `=COUNTIF($A$2:$A$200, A2)=1`. Try typing a duplicate ID: expected, refused."],
       google:["Add a sheet called `lists` with the allowed wall types in A2:A6.","On the data sheet, select C2:C200 and choose **Data → Data validation → Add rule**. Choose **Custom formula is** and enter `=AND(C2>=1, C2<=30, C2=INT(C2))`. Under **Advanced options**, choose **Reject the input**, add help text, then **Done**.","Select the wall-type cells, **Add rule**, choose **Dropdown (from a range)** and enter `lists!A2:A6`.","Select A2:A200, **Add rule**, choose **Custom formula is** and enter `=COUNTIF($A$2:$A$200, A2)=1`. Try typing a duplicate ID: expected, refused."],
       libre:["Add a sheet called `lists` with the allowed wall types in A2:A6.","On the data sheet, select C2:C200 and choose **Data → Validity**. On **Criteria**: **Allow: Whole Numbers**, **Data: valid range**, Minimum 1, Maximum 30.","On **Input Help**, add a title and message. On **Error Alert**, check **Show error message when invalid values are entered**, set **Action: Stop** and write a message. Click **OK**.","Select the wall-type cells. **Data → Validity** → **Allow: Cell range**, **Source:** `$lists.$A$2:$A$6`."],
       apple:["Numbers has no general validation rules, but its cell controls limit entries.","Select the wall-type cells. In the **Format** sidebar → **Cell**, set **Data Format** to **Pop-Up Menu** and enter the five wall types.","Select the members cells and set **Data Format** to **Stepper**, with **Minimum** 1, **Maximum** 30 and **Increment** 1. For unique IDs, use the COUNTIF helper column from Lesson 2."]
     }, write:"Which rules did you add, and which dictionary lines do they enforce?"},
     {t:"Find what validation missed (about 10 minutes)", app:{
       ms:["Type 45 in a spare cell, copy it, and paste it into a members cell **as values only** (**Home → Paste → Paste Values**). No error appears. (An ordinary paste would replace the rule in that cell, and then nothing gets circled.)","Desktop Excel: choose **Data → Data Validation** (click the small arrow) → **Circle Invalid Data**. Expected: the pasted 45 gets a red circle.","Fix it, then choose **Clear Validation Circles**."],
       google:["Type 45 in a spare cell, copy it, and paste it into a members cell with **Edit → Paste special → Values only**. Depending on your rule and version, Sheets may refuse it or mark it as invalid.","For a rule set to **Show a warning**, look for the marker in the cell’s corner.","Add the check column from the lesson in the next empty column, fill it down, and filter for FALSE. Expected: the 45 is flagged."],
       libre:["Type 45 in a spare cell, copy it, and paste it into a members cell with **Edit → Paste Special → Paste Only Numbers**. (An ordinary paste would replace the rule in that cell, and then nothing gets marked.)","Choose **Tools → Detective → Mark Invalid Data**. Expected: the 45 is circled.","Fix it, then choose **Tools → Detective → Remove All Traces**."],
       apple:["Add a check column with `=IF(AND(C2>=1, C2<=30), \"ok\", \"check\")`, filled down.","Type 45 in a members cell of a row without a stepper, or paste it there.","Use the **Organize** sidebar → **Filter** to show only “check” rows. Expected: the 45 appears."]
     }}
   ], proof:"Rules for a range, a list and unique IDs (where your app allows), and an invalid value found by your app’s checker or a check column."},
   read:[
    {book:"dcss", where:"Data Organization in Spreadsheets for Social Scientists → “Quality Assurance” (“Validating data on input”, “Restricting data to a numeric range”, “Restricting data to entries from a list”)"},
    {book:"wss", where:"Chapter 11, Section 11.1 “Understanding Data, Data Validation, and Data Tables”"}
   ]
  },
  /* ===================== LESSON 11 · Exporting a CSV that says what you mean ===================== */
  {id:"t3u2-l11", title:"Exporting a CSV that says what you mean", minutes:85,
   hook:{q:"A cell holds 1.26 but is formatted to show one decimal place, so it shows 1.3. You save the sheet as a CSV file in LibreOffice Calc with the default settings. What number is written in the file?", options:["1.26","1.3","1","Both, separated by a space"], answer:1, reveal:"**1.3.** LibreOffice’s CSV export has an option, “Save cell content as shown”, that is on by default, so it writes what the cell shows, not the full value. Excel’s CSV export also writes values as they are shown. The precision you hid is gone from the file. This lesson shows how to export a CSV that contains exactly what you mean, and how to check it."},
   goals:[
     "Explain why a CSV file holds what the cells show",
     "Set number, date and code columns before exporting",
     "Choose UTF-8, and know what a byte-order mark is",
     "Check an exported file against a checklist and the data dictionary"
   ],
   learn:[
    {h:"Why export to plain text", body:[
      {lead:"Data Carpentry’s fifth principle is to export cleaned data to a plain-text format. Digital Foundations Unit 9, lesson “Sharing data: CSV files and live sheets”, showed what a [[csv|CSV]] file keeps and loses."},
      "**Time for this lesson:** about 15 minutes of reading and about 70 minutes of practice. The practice is three Your turn tasks, the Try questions, the check questions and the Apply tasks. Your turn 2 and the Apply task **need a computer**; the rest works on a phone.",
      "Why plain text? Other programs may not open a spreadsheet app’s own format, or may read it differently. Different versions of one app can treat the same file differently. Many data archives, journals and funders ask for open formats. And a plain-text file can be opened with any text editor today and in decades to come.",
      {table:[
        ["Format","Between values","Good to know"],
        ["CSV","Comma (a semicolon in some countries)","The most widely read; values that contain a comma are wrapped in double quotes"],
        ["[[tsv|TSV]]","Tab","Useful where the comma is the decimal mark (62,5)"]
      ]},
      "Both hold one table, values only: no formulas, formatting, comments, validation rules or extra sheets. That is why your dictionary and README travel with them."
    ]},
    {h:"The file holds what the cell shows", body:[
      "A CSV holds **text**. When an app writes one, it turns each value into characters, and the usual choice is the text the cell **shows**. LibreOffice Calc calls this **Save cell content as shown**, and it is on by default. Excel’s CSV export also writes values as they are shown. So the format you chose for the screen becomes the data:",
      {ex:"Cell holds    Shown as        CSV contains\n1.26          1.3             1.3\n2026-04-03    03/04/2026      03/04/2026\n2026-04-03    2026-04-03      2026-04-03\n0412555019    0412555019      0412555019   (stored as text)", label:"Exported with LibreOffice Calc’s default settings", mono:true},
      "Digital Foundations Unit 9, lesson “Formats, rounding and codes”, showed that a format changes only the look, while ROUND changes the value. For export, decide on purpose: show all the decimals that were measured, or round the value itself.",
      {h:"Your turn 1 · works on a phone · about 7 minutes"},
      "Open the Formula Lab challenge “Round, don’t just hide”. If the formula bar already holds a formula, empty it first (tap ⌫ until it is empty, or touch and hold the text, choose **Select all** and tap ⌫ once). Type `=AVERAGE(B2:B7)` and tap **Check**. The lab says “Not quite”, because the challenge wants a rounded value. That is expected: read the answer cell, **4.166666667**. Empty the bar again, then solve the challenge with `=ROUND(AVERAGE(B2:B7),1)`. Expected: **4.2**, and the lab says it works. A CSV written from the first cell holds whatever the cell shows; from the second, it holds 4.2 because the value itself is 4.2. Use your browser’s Back button to return.",
      {lab:"fl-round", t:"Your turn 1: round the value itself"},
      {h:"Your turn 2 · needs a computer · about 12 minutes"},
      "In LibreOffice Calc or Excel on your computer, type `1.26` in A1 and format it to show one decimal. Type `2026-04-03` in B1 and format it as day/month/year. In C1 type `'0412` (the apostrophe keeps it as text). Save a copy as CSV (Apply task 1 gives the steps), then open the file in Notepad (Windows 10 or 11: press the Windows key and type Notepad) or in TextEdit on a Mac.",
      "Expected: **1.3,03/04/2026,0412**. Now change A1 to show two decimals and B1 to yyyy-mm-dd, save again, and look. Expected: **1.26,2026-04-03,0412**. (Google Sheets may write the file differently; note what yours wrote.)",
      "**Phone only?** Read the worked example above instead. It shows what LibreOffice wrote in the same test."
    ]},
    {h:"Before you export", body:[
      {ol:[
        "**Show full precision** in number columns, or as many decimals as were measured.",
        "**Format date columns as yyyy-mm-dd**, so the file holds dates that can be read only one way (Lesson 8).",
        "**Keep codes as text**, so leading zeros are written out.",
        "**Export one sheet per file:** a CSV holds only the sheet you are on."
      ]},
      "**Separators and decimal marks.** Where the decimal mark is a comma, Excel for Windows writes semicolons between values, following the region settings. A comma-separated file opened on such a computer may end up all in column A. Neither file is broken: choose the separator when you import, and say which one you used in the README.",
      "**Encoding.** A text file stores letters as bytes, and the encoding is the code that links them. Choose [[utf-8|UTF-8]], which can store every script: in desktop Excel, **CSV UTF-8 (Comma delimited)**; in LibreOffice, the **Unicode (UTF-8)** character set. Excel’s older **CSV (Comma delimited)** option uses a region-based encoding, so names in other scripts can be damaged. A UTF-8 file read with the wrong encoding shows garbled text, such as `SÃ¸ren` for Søren.",
      {tip:"Excel’s CSV UTF-8 starts the file with an invisible marker called a [[byte-order-mark|byte-order mark]] (BOM). Most programs ignore it. If your first column name arrives as `ï»¿hh_id`, that marker is the reason: import the file again and choose UTF-8."},
      {h:"Your turn 3 · works on a phone · about 8 minutes"},
      "Write a small CSV by hand, in a notes app. The dictionary says: comma between values, a dot as the decimal mark, dates as YYYY-MM-DD, missing = NA. Write a header line `hh_id,name,weight_kg,interview_date` and two rows: H01, Zoë, 62.5 kg, interviewed 3 April 2026; and H02, Søren, weight not recorded, interviewed 5 April 2026. The answer is at the start of the next part, after two Try questions."
    ]},
    {h:"Before you share: a checklist", body:[
      "**Answer to Your turn 3:**",
      {ex:"hh_id,name,weight_kg,interview_date\nH01,Zoë,62.5,2026-04-03\nH02,Søren,NA,2026-04-05", label:"Model answer", mono:true},
      "Check yours: no spaces after the commas, no unit in 62.5, a dot (not a comma) as the decimal mark, NA for the missing weight, and ISO dates.",
      "Open every exported file in a plain-text editor before you share it. Notepad on Windows 10 or 11, TextEdit in plain-text mode on a Mac, or the Text app on a Chromebook all work. Check:",
      {ol:[
        "One header row of short names without spaces, then one row per observation.",
        "The separator you meant, and quotes only around values that contain it.",
        "Numbers with the decimals you meant; dates as YYYY-MM-DD; codes with their leading zeros.",
        "One missing-value code, as written in the dictionary.",
        "Accented letters and other scripts are readable, with no garbled text such as `Ã©` (often called [[encoding-mojibake|mojibake]]).",
        "The dictionary and README go with the file. They say the separator, decimal mark, encoding, date format and missing code."
      ]},
      "That is the end of the path this unit started. You now have a table of consistent values. It is documented, protected and checked, and saved in a form any person or program can read."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“A CSV stores the real value, whatever the cell shows.”** Spreadsheet exports usually write what is shown. Set formats before exporting.",
        "**“A semicolon CSV is broken.”** It is the normal output where the decimal mark is a comma. Import it with the right separator.",
        "**“Garbled names mean the data is lost.”** Usually the file was read with the wrong encoding. Import it again as UTF-8.",
        "**“Saving as .xlsx is the safest way to share data.”** It is fine for working. For sharing and archiving, plain text plus a dictionary can be read by everyone."
      ]}
    ]}
   ],
   try:[
    {id:"t3u2-l5-x6", after:1, type:"number", q:"Three cells hold 1.26, 2.34 and 3.48, each formatted to show one decimal place (1.3, 2.3 and 3.5). The sheet is exported to CSV with values written as shown. A colleague adds up the three numbers in the CSV. What total do they get?", answer:7.1, tol:0.001, unit:"", why:"The CSV holds the shown values: 1.3 + 2.3 + 3.5 = **7.1**. The true total of the stored values is 1.26 + 2.34 + 3.48 = 7.08. A small difference here, but rounded values in thousands of rows, or in a ratio, can change results.", wrongs:[
      {v:7.08, tol:0.001, why:"7.08 is the total of the values stored in the spreadsheet. The CSV was written as shown, so the colleague sees 1.3, 2.3 and 3.5: 7.1."},
      {v:7, tol:0.001, why:"That rounds the total itself. The colleague adds the three one-decimal values in the file: 1.3 + 2.3 + 3.5 = 7.1."}
    ]},
    {id:"t3u2-l5-x4", after:2, type:"sort", q:"Mei is about to export her cleaned sheet to CSV for a colleague using R. Which steps are worth doing first, and which make no difference to the CSV?", buckets:["Do it before exporting","Makes no difference to the CSV"], items:[
      {t:"Format the date columns as yyyy-mm-dd", b:0, why:"The CSV gets what cells show, so this writes ISO dates."},
      {t:"Show all the decimals that were measured", b:0, why:"Values are written as shown; a one-decimal format would round the file’s numbers."},
      {t:"Make the header row bold and centered", b:1, why:"CSV keeps no formatting, so this is lost anyway (harmless, but pointless)."},
      {t:"Choose the UTF-8 CSV option", b:0, why:"Keeps accented names and other scripts readable."},
      {t:"Delete the chart on the sheet", b:1, why:"Charts aren’t written to a CSV, so deleting it changes nothing in the file. (Keep it in your working copy if it’s useful.)"},
      {t:"Make sure the sheet you are on is the one with the data", b:0, why:"A CSV holds only that one sheet."}
    ]},
    {id:"t3u2-l5-x5", after:2, type:"spot", q:"Dmitri opened his exported CSV in a text editor. The dictionary says: comma separator, dot decimal mark, dates YYYY-MM-DD, missing = NA, UTF-8. Tap every value that doesn’t match it.", ask:"doesn’t match the dictionary", mono:true, parts:[
      "hh_id,name,weight_kg,interview_date\n", {t:"H01", flag:false, why:"A text ID, as expected."}, ",", {t:"Zoë", flag:false, why:"Correct UTF-8 text: the ë is readable."}, ",", {t:"\"62,5\"", flag:true, why:"A decimal comma. The quotes keep it in one column, but a program expecting a dot will read it as text. The dictionary says dot decimals: 62.5."}, ",", {t:"03/04/2026", flag:true, why:"Not YYYY-MM-DD, and ambiguous (3 April or 4 March?). Format the column as yyyy-mm-dd before exporting."}, "\n", {t:"H02", flag:false, why:"A text ID, as expected."}, ",", {t:"SÃ¸ren", flag:true, why:"Garbled text: UTF-8 bytes were read with another encoding at some point (Søren). Import the source again as UTF-8 before exporting."}, ",", {t:"NA", flag:false, why:"The documented missing-value code: fine."}, ",", {t:"2026-04-05", flag:false, why:"An ISO date, as the dictionary says."}
    ]},
    {id:"t3u2-l5-x7", after:3, type:"order", q:"Put Ana’s steps for sharing her cleaned survey data in order.", items:[
      {t:"Confirm the raw file is untouched and backed up", why:"Before anything else, make sure the original is safe."},
      {t:"In the working copy, set date columns to yyyy-mm-dd and show full decimals", why:"Formats decide what the CSV contains, so fix them before exporting."},
      {t:"Export the data sheet as CSV UTF-8", why:"Export once the shown values are what you want in the file."},
      {t:"Open the CSV in a text editor and run through the checklist", why:"See exactly what was written: separator, decimals, dates, codes, accents."},
      {t:"Send it with the data dictionary and README", why:"The documentation tells the reader the codes, units, separator and encoding."}
    ]}
   ],
   apply:{intro:"Export a CSV from your working copy and check it. This task **needs a computer**, because you open the file in a text editor. **Phone only?** In the Google Sheets app, tap **⋮ → Share & export → Save as** and look for CSV (menu names vary by version). Then compare your file list with the checklist items you can see.", tasks:[
     {t:"Export a CSV that says what you mean (needs a computer, about 20 minutes)", app:{
       ms:["In the working copy, format dates as `yyyy-mm-dd` ([[kbd:Ctrl]] + [[kbd:1]] → **Custom**) and show full decimals.","Desktop: **File → Save a Copy** (or **Save As**) → **CSV UTF-8 (Comma delimited)**. Excel for the web: **File → Export → Download this sheet as CSV**.","Open the file in Notepad and run through the lesson’s checklist. Save it in your `output` folder from Lesson 9."],
       google:["Format dates with **Format → Number → Custom date and time** as year-month-day, and show full decimals.","Choose **File → Download → Comma Separated Values (.csv)** (or **Tab Separated Values (.tsv)**).","Open the file in Notepad (or another plain-text editor) and run through the lesson’s checklist. Save it in your `output` folder from Lesson 9."],
       libre:["Format dates with **Format → Cells → Numbers → Date** (the 1999-12-31 style) and show full decimals.","**File → Save As**, choose **Text CSV (.csv)** and check **Edit filter settings**. Keep the format, then choose **Unicode (UTF-8)**, the field delimiter, and notice **Save cell content as shown**.","Open the file in Notepad (or another plain-text editor) and run through the lesson’s checklist. Save it in your `output` folder from Lesson 9."],
       apple:["Format dates with a custom year-month-day format and show full decimals.","**File → Export To → CSV**, open **Advanced Options** and choose UTF-8 as the text encoding.","Open the file in TextEdit (**Format → Make Plain Text** if needed) and run through the lesson’s checklist."]
     }, write:"Which checklist items passed first time? What did you have to fix?"}
   ], proof:"A CSV file you opened in a text editor, with ISO dates, the decimals you meant, readable names and one missing-value code, saved next to its dictionary and README."},
   read:[
    {book:"dcss", where:"Data Organization in Spreadsheets for Social Scientists → “Exporting Data”"}
   ]
  }
  ],
  checkpoint:["t3u2-q02","t3u2-q09","t3u2-q06","t3u2-q18","t3u2-q16","t3u2-q21","t3u2-q25","t3u2-q30","t3u2-q37","t3u2-q40","t3u2-q43","t3u2-q45"],
  cpBank:[
   {id:"t3u2-cp01", lesson:"t3u2-l1", level:1, q:"A furniture charity’s sheet has a column `size` with entries such as `120 x 60 cm`. Volunteers want to filter for tables under 100 cm long. What is the best fix?", options:[
     {t:"Make the column wider so the whole entry is easy to read", why:"Width only changes the display. The cell still holds two numbers and a unit as one piece of text, so it can’t be filtered by length."},
     {t:"Color the rows of short tables so they stand out", why:"Color is invisible to formulas and lost in a CSV. The real problem is that one cell holds several facts."},
     {t:"Split it into `length_cm` and `width_cm` columns of plain numbers", ok:true, why:"Each fact gets its own column, and the unit goes in the name. Now “length under 100” is a simple filter."},
     {t:"Retype every entry as `120x60cm` without spaces, so it is consistent", why:"Consistent text is still text holding two numbers. You still can’t filter or average the length on its own."}]},
   {id:"t3u2-cp02", lesson:"t3u2-l7", level:2, q:"A long table has the columns `stall`, `week` and `sales`, and 96 data rows. Every stall has one row for each week of a 12-week season. Reshaped to wide (one row per stall, one column per week), what do you get?", options:[
     {t:"12 rows and 8 week columns", why:"This swaps the two. In the wide table each stall is a row, so the rows count stalls (96 ÷ 12 = 8), and the 12 weeks become columns."},
     {t:"8 rows and 12 week columns", ok:true, why:"96 rows ÷ 12 weeks = 8 stalls. Wide puts one row per stall and one column per week: 8 rows, 12 week columns."},
     {t:"96 rows and 12 week columns", why:"Reshaping doesn’t add values; it rearranges them. 96 values fit into 8 rows × 12 columns."},
     {t:"96 rows and 3 columns, because the data doesn’t change", why:"That describes the long table you started with. Going wide moves the weeks into columns, so the row count drops."}]},
   {id:"t3u2-cp03", lesson:"t3u2-l7", level:3, q:"A youth center’s workbook has a tab for each month (Jan, Feb, Mar …), each with a “Total” row at the bottom. The manager wants a yearly pivot table of visits by activity. What is the best restructure?", options:[
     {t:"Keep the monthly tabs and add a 13th tab that adds up the totals", why:"Totals can’t be split by activity, and every tab still drifts out of step. The data needs to be in one rectangle first."},
     {t:"Put the monthly tabs side by side on one sheet, keeping each Total row", why:"Tables side by side make each row hold unrelated records, and Total rows get read as data. Neither suits a pivot table."},
     {t:"Color each month’s rows differently on one sheet so months stay visible", why:"Color isn’t data: a pivot table can’t group by it. The month needs to be a value in its own column."},
     {t:"One table with a `month` column and no Total rows; the pivot makes totals", ok:true, why:"A tab per month hides a variable. One rectangle with a month column fixes that, and totals belong in the summary, not the data."}]},
   {id:"t3u2-cp04", lesson:"t3u2-l2", level:1, q:"A colleague names a column `Total $` in a sheet that will be analyzed in R and Python. Why is it worth renaming?", options:[
     {t:"The space and `$` cause trouble in code; `total_usd` works without fuss", ok:true, why:"Spaces split names and symbols can mean something in code, so such names must be quoted every time. Underscores avoid this."},
     {t:"Column names must be written in capital letters to be read by R", why:"R doesn’t need capitals. Lowercase with underscores is a common, safe choice."},
     {t:"It isn’t: R and Python read any name exactly as it appears", why:"The spreadsheet shows any name, but code makes you quote names with spaces and symbols every time you use them."},
     {t:"Names must be at least ten letters long to be meaningful", why:"There is no length rule. Names should be short but meaningful, and free of spaces and special characters."}]},
   {id:"t3u2-cp05", lesson:"t3u2-l2", level:2, q:"A walking club’s `distance` column holds entries such as `5 km`, `3.2 km` and `800 m`. `=SUM()` of the column gives 0. What is the best fix?", options:[
     {t:"Format the cells as Number; the sum will then work", why:"Changing the format doesn’t turn text such as `5 km` into a number, and `800 m` would still be in the wrong unit."},
     {t:"Delete the letters, leaving 5, 3.2 and 800 in the same column", why:"Now the entries are numbers, but 800 is meters among kilometers. One unit per column must hold, or the sum is wrong."},
     {t:"One `distance_km` column of plain numbers: 5, 3.2 and 0.8", ok:true, why:"Text like `5 km` is skipped by SUM. Plain numbers in one unit add up correctly; the unit goes in the name and the data dictionary."},
     {t:"Add a comment to each cell explaining its unit", why:"Most analysis software can’t see cell comments, and the values are still text that SUM skips."}]},
   {id:"t3u2-cp06", lesson:"t3u2-l3", level:2, q:"A shop records daily visitors: 14, 0, (blank), 22, 9. The shop was open with no visitors on the day typed 0. The counter broke on the blank day. What does `=AVERAGE()` of the five cells return?", options:[
     {t:"9", why:"9 divides by 5 (45 ÷ 5), treating the blank as a zero. AVERAGE skips blank cells, so it divides by 4."},
     {t:"15", why:"15 divides by 3, as if the 0 were skipped too. A 0 is a real value, and AVERAGE includes it."},
     {t:"An error, because one cell is empty", why:"AVERAGE doesn’t fail on blanks; it skips them silently. That is why blank and 0 must be used carefully."},
     {t:"11.25", ok:true, why:"AVERAGE skips the blank but counts the real zero: (14 + 0 + 22 + 9) ÷ 4 = 45 ÷ 4 = 11.25."}]},
   {id:"t3u2-cp07", lesson:"t3u2-l3", level:1, q:"A weather volunteer types 0 whenever a temperature reading is missing. Why is this an especially poor code here?", options:[
     {t:"Because 0 makes the column text, so calculations fail", why:"0 is a number, so calculations run without any warning. That silence is part of the problem."},
     {t:"Because 0 °C is a real temperature, so a gap looks like a reading", ok:true, why:"A missing code must never be a possible value. Every 0 now could mean “freezing” or “unknown”, and averages include them all."},
     {t:"It isn’t poor: 0 is the standard missing code in most guides", why:"Data Carpentry lists 0 as “never use”. The unit’s rule is that a missing code is never a number, because it can be mistaken for a real value."},
     {t:"Because spreadsheets delete zeros when the file is saved", why:"Spreadsheets keep zeros. The problem is meaning: 0 looks exactly like a real reading."}]},
   {id:"t3u2-cp08", lesson:"t3u2-l4", level:2, q:"In a library sheet, C2 holds a loan date and D2 holds `=C2+21` for the due date. D2 shows `46077`. What is the most likely explanation?", options:[
     {t:"Adding 21 to a date gives nonsense; a date function is needed", why:"Adding days to a date is ordinary date arithmetic: a date is stored as a count of days, so +21 moves it 21 days on."},
     {t:"46077 is how many days the book has been on loan so far", why:"That would need today’s date minus the loan date. C2 + 21 is itself a date, stored as its day count."},
     {t:"The result is right, but D2 is formatted as a number, not a date", ok:true, why:"Dates are stored as day counts and the display is only a format. Format D2 as a date and it shows the due date (24 February 2026 here)."},
     {t:"The 1904 date system is on, and it shows every date as a number", why:"Both date systems store dates as day counts; they differ by 1,462 days in where they start. Neither decides whether a cell shows a number or a date."}]},
   {id:"t3u2-cp09", lesson:"t3u2-l11", level:3, q:"Ines works in a day-first locale. Her dates display as `04/03/2026` (4 March). She exports to CSV with values as shown, and a colleague opens it in a month-first app. What happens, and how could she prevent it?", options:[
     {t:"Nothing goes wrong: a CSV stores the real date, whatever the cell shows", why:"Spreadsheet exports usually write what is displayed, so the CSV holds the text `04/03/2026`, which the next app must guess about."},
     {t:"The colleague’s app shows an error for every date; she should send an .xlsx instead", why:"Days 1–12 don’t cause errors: they become real but wrong dates. Fixing the date format before export solves it for CSV too."},
     {t:"All dates become text; she should split them into year, month and day after export", why:"Only days 13–31 stay as text; days 1–12 turn into real dates, which are wrong unless the day and month happen to match. And the fix belongs before export."},
     {t:"Days 1–12 become wrong dates (3 April); she should export dates as yyyy-mm-dd", ok:true, why:"The CSV holds the displayed text, and the other app reads it month first. ISO dates in the file can’t be read the wrong way round."}]},
   {id:"t3u2-cp10", lesson:"t3u2-l10", level:3, q:"Yusuf’s `village` column has a dropdown rule allowing only `Kibo` or `Mto`. After a volunteer pastes 200 rows from another file, the filter list shows `kibo ` and `MTO` too. Why, and what should Yusuf do?", options:[
     {t:"The dropdown rule was deleted by the paste; he should add it again and trust it", why:"The paste may well have replaced the rule in those cells. But re-adding the rule doesn’t check values already in the cells, so he can’t just trust it. He still needs to find and fix what slipped in."},
     {t:"Validation checks only typing; he should mark the invalid data and fix it", ok:true, why:"Validation doesn’t stop pasted values, and an ordinary paste can even replace the rule. He checks the rule is still there (and adds it again if not). Then Circle Invalid Data, Mark Invalid Data or a check column finds the bad values, and he harmonizes the spellings."},
     {t:"Nothing is wrong: COUNTIF ignores capitals, so `MTO` and `Mto` count the same", why:"Some spreadsheet functions ignore capitals, but R and Python don’t, and the trailing space breaks matching everywhere."},
     {t:"The other file used a different encoding; he should save the sheet as UTF-8", why:"Encoding affects letters from other scripts, not capitals or spaces. These are inconsistent entries that bypassed the rule."}]},
   {id:"t3u2-cp11", lesson:"t3u2-l11", level:2, q:"A cell holds 0.4567 and is formatted as a percentage with no decimals, so it shows `46%`. The sheet is exported to CSV with values written as shown. What will a colleague’s R script find in that cell?", options:[
     {t:"0.4567, because the CSV keeps the stored value", why:"Exports usually write what the cell displays. To keep 0.4567, show full precision before exporting."},
     {t:"0.46, because CSV rounds to two decimals", why:"CSV has no rounding rule of its own. It writes the displayed text, which here is `46%`."},
     {t:"The text `46%`, which R reads as text, not a number", ok:true, why:"The display becomes the data: rounded, with a % sign, so R reads it as text. Set number columns to plain numbers with full precision before export."},
     {t:"An empty value, because CSV can’t store percentages", why:"A CSV holds any text. The trouble is that the text `46%` is rounded and won’t be read as a number."}]},
   {id:"t3u2-cp12", lesson:"t3u2-l4", level:3, q:"In a community history survey, some people remember the exact day they arrived; others remember only the year (such as 2019). How should arrival dates be recorded?", options:[
     {t:"Type 2019-07-01 for year-only answers, as a fair middle-of-year guess", why:"An invented day pretends to know more than you do, and later analysis can’t tell guessed dates from real ones."},
     {t:"Type `about 2019` in the date column for year-only answers", why:"A text note in a date column mixes text with dates, so sorting and arithmetic break. Notes belong in their own column."},
     {t:"Separate year, month and day columns, leaving unknown parts blank", ok:true, why:"Separate parts allow partial dates without inventing a day. The data dictionary should say what a blank month or day means."},
     {t:"Leave the whole date blank for anyone who knows only the year", why:"That throws away the year, which is real information. Separate columns can keep the year and leave only the day blank."}]},
  ],
  codex:[
   {id:"tidy-data-principles", title:"Tidy data principles in depth", aka:["variables in columns","observations in rows","one rectangle","long format","wide format","unpivot","observational unit","Data Carpentry spreadsheet rules"], tags:["data","spreadsheets"],
    summary:"Decide what one row is, give every variable its own column and every fact its own cell, use one rectangle per kind of observation, and store long when in doubt.",
    levels:{
     starter:[
      "A spreadsheet is read by two kinds of reader: people, who understand context, color and position, and programs, which see only the values in cells. Tidy data works for both.",
      "Data Carpentry’s spreadsheet lesson lists five principles:",
      {ol:["Variables in columns.","Each observation in its own row.","One piece of information per cell.","Leave the raw data raw.","Export the cleaned data to a text format such as CSV."]},
      "The question that unlocks most layouts is **“one row = one what?”**: one household, one plot, one sale, one reading. If a sheet mixes two answers, it probably needs to be two tables, linked by an ID column.",
      {key:"If you would ever want to sort, filter or count by a piece of information, give it its own column."},
      "Track 1’s {{tidy-data}} entry covers the everyday rules (headers, no merged cells, no totals in the data)."
     ],
     builder:[
      "**Variables and values.** A variable is a property recorded for every unit (village, members, wall type); its column holds values of one kind, in one unit. A cell such as `3, (oxen , cows)` or `13-A01` holds several facts and should be split.",
      "**Observations.** An observation is one unit at one time. When data exists at two levels (households, and the plots each household farms), Broman and Woo recommend a set of rectangles: one table per kind of observation, each with an ID, linked by that ID. Household facts are written once, not on every plot row.",
      "**One rectangle per sheet.** Avoid tables side by side (a program reads each row as one observation), a tab per day or site (add a column instead), repeated header rows (freeze the header), and two header rows (use names such as `weight_4`, or a long layout).",
      {table:[["Layout","Holds","Grows by"],["Wide","One column per repeated measurement (jan_mm, feb_mm)","Adding columns"],["Long","A column for what varies (month) and one for the value","Adding rows"]]},
      "**Which is tidy?** It depends on the observation. Long suits filtering, grouping, pivot tables and most charting and analysis tools; wide suits reading and typing a few fixed measurements. Store long when in doubt; a pivot table makes a wide summary on demand ({{pivot-tables}}).",
      "**Rows after reshaping:** wide to long gives units × measured columns rows (40 households × 4 livestock columns = 160 rows)."
     ],
     pro:[
      "**Wickham’s framing.** Hadley Wickham’s 2014 paper “Tidy Data” defines tidy data as each variable a column, each observation a row and each type of observational unit a table. Data Carpentry’s spreadsheet rules are the practical version; its lesson cites Wickham, the Lowndes and Horst illustrations, and Broman and Woo (2018).",
      "**Entry layout versus analysis layout.** Data Carpentry notes the best layouts for entering and analyzing data may differ, and recommends automating the conversion. A wide form can be quicker to type; convert it to long with a repeatable method.",
      "**Reshaping tools.** Long to wide: pivot tables in every major app. Wide to long: desktop Excel’s Power Query (**Data → From Table/Range**, select the ID column, **Transform → Unpivot Other Columns**; the new columns are named Attribute and Value by default), or code: `pivot_longer()` in R’s tidyr ({{reshaping-data}}), `melt()` in Python’s pandas. Broman and Woo advise against hand copy-and-paste rearrangement of existing data where possible, because it introduces errors and leaves no record.",
      "**Keys.** Each table needs a key column whose values are unique and stable. Check with a helper column `=COUNTIF($A$2:$A$500, A2)` (values above 1 are duplicates) or enforce it with a custom validation rule `=COUNTIF($A$2:$A$500, A2)=1`. Store keys with leading zeros or letters as text. In a database the same idea is a primary key, and the linking column in the second table is a foreign key (Unit 10).",
      "**When it doesn’t fit.** Broman and Woo: some data fit no set of rectangles, and then a spreadsheet may not be the right tool. Nested or hierarchical records may belong in a database or a format such as JSON."
     ]
    },
    related:["tidy-data","spreadsheet-data-entry","raw-data-raw","pivot-tables","reshaping-data","data-dictionaries"],
    read:[{book:"dcss", where:"Data Organization in Spreadsheets for Social Scientists → “Formatting Data Tables in Spreadsheets”"}],
    sources:[{t:"Data Carpentry: Data Organization in Spreadsheets for Social Scientists (lesson source on GitHub)", url:"https://github.com/datacarpentry/spreadsheets-socialsci"},{t:"Broman & Woo (2018), Data Organization in Spreadsheets, The American Statistician 72:2–10 (manuscript source on GitHub)", url:"https://github.com/kbroman/Paper_DataOrg"},{t:"Microsoft Support: Unpivot columns (Power Query)", url:"https://support.microsoft.com/en-us/office/unpivot-columns-power-query-0f7bad4b-9ea1-49c1-9d95-f588221c7098"}], checked:"2026-11"},

   {id:"spreadsheet-data-entry", title:"Entering data consistently", aka:["consistency","column names","field names","units in cells","comments in cells","formatting as data","highlighting","special characters","non-breaking space","paste values"], tags:["data","spreadsheets"],
    summary:"One code per category, one form per ID, names without spaces, units and notes in their own columns, meaning in columns rather than color, and no invisible characters.",
    levels:{
     starter:[
      "Broman and Woo call it the first rule of data organization: **be consistent**. Whatever you do, do it the same way every time.",
      {list:["One spelling for each category: not `M`, `male` and `Male`.","One form for each ID: not `153` and `mouse153`.","Short column names without spaces: `wall_type`, not `wall type`.","Just the value in a cell: `45` in a column called `weight_g`, not `45 g`.","A column, not a color, for anything that matters: `flag = check`, not a yellow cell."]},
      "Spreadsheets can hide inconsistencies: COUNTIF ignores capital letters, so `Male` and `male` look the same to it, but a leading or trailing space makes a different value, and analysis programs such as R treat every variant as a separate category.",
      {tip:"Open a column’s filter list: it shows each distinct value once, so variants stand out."}
     ],
     builder:[
      "**Column names.** Data Carpentry: descriptive, but no spaces, numbers at the start, or special characters; underscores are a good alternative to spaces. Broman and Woo: short but meaningful, pick underscores or hyphens and don’t mix them, avoid `$ @ % # & * ( ) ! /`. Put units in the name (`weight_kg`) or the data dictionary.",
      "**Values with extras.** `0 (below threshold)` should be `0` plus a note column; `20 (approx.)` should be `20` plus an `estimated` column. Data Carpentry notes most analysis software can’t see cell comments, so notes belong in a column.",
      "**Formatting as data.** Highlighting excluded rows, coloring groups or bolding estimates stores meaning where formulas and CSV files can’t reach it. Add an indicator column (`exclude` TRUE/FALSE) instead; conditional formatting can then color rows *from* the column.",
      "**Fill every row.** Leaving a cell blank to mean “same as above” turns it into a missing value, and once sorted the link may be lost. Record zeros as zeros.",
      "**Pasting.** Paste values only: Excel **Paste Values**, Google Sheets **Paste special → Values only**, LibreOffice **Paste Unformatted Text**, Numbers **Paste and Match Style**.",
      "**Finding variants.** Open the column’s filter list (each distinct value appears once), sort the column so odd entries collect at one end, or count each allowed value with COUNTIF and check the counts add up to the number of rows."
     ],
     pro:[
      "**Invisible characters.** Line breaks inside cells, tabs, curly quotes, dashes and non-breaking spaces copied from documents and web pages cause trouble downstream: records split in two, columns shift in a TSV, searches for a straight quote miss curly ones. Data Carpentry’s rule of thumb is to treat a text cell like a simple web form containing only text and spaces.",
      "**TRIM’s limits.** Excel’s TRIM removes the ordinary space (character 32) at the ends and squeezes repeated spaces, but Microsoft’s help says it doesn’t remove the non-breaking space (character 160). `=TRIM(SUBSTITUTE(A2, CHAR(160), \" \"))` handles both. Other apps’ TRIM functions may differ; test on your data.",
      "**Case sensitivity differs by tool.** COUNTIF, SUMIF and lookups in Excel, Google Sheets and LibreOffice Calc ignore case; `EXACT()` compares exactly. R and Python compare text case-sensitively, and so do many databases (it depends on the database and its settings), so inconsistencies a spreadsheet tolerated reappear as extra categories later.",
      "**Detecting variants at scale.** Filter lists, sorting, a pivot table of counts, or a COUNTIF against a list of allowed values reveal variants. For large messy columns, OpenRefine’s clustering finds near-identical spellings ({{facets-clustering}}).",
      "**Prevention beats cleaning.** Dropdown lists (validation) remove most spelling variation at entry; a data dictionary fixes the allowed values and the naming style for everyone ({{data-validation-rules}}).",
      "**Consistency across files.** Same column names, same order, same codes and a file-naming pattern (`serum_batch1_2026-01-30.csv`) let batches be combined automatically ({{file-naming}})."
     ]
    },
    related:["tidy-data-principles","data-dictionaries","data-validation-rules","tidy-data","file-naming","data-cleaning","facets-clustering"],
    read:[{book:"dcss", where:"Data Organization in Spreadsheets for Social Scientists → “Formatting Data Tables in Spreadsheets”, section “Common Spreadsheet Errors”"}],
    sources:[{t:"Data Carpentry: Data Organization in Spreadsheets for Social Scientists (lesson source on GitHub)", url:"https://github.com/datacarpentry/spreadsheets-socialsci"},{t:"Broman & Woo (2018), Data Organization in Spreadsheets (manuscript source on GitHub)", url:"https://github.com/kbroman/Paper_DataOrg"},{t:"Microsoft Support: TRIM function", url:"https://support.microsoft.com/en-us/office/trim-function-410388fa-c5df-49c6-b16c-9e5630b479f9"}], checked:"2026-11"},

   {id:"missing-values", title:"Missing values: zeros, blanks and codes", aka:["null values","NA","blank cells","-999","missing data codes","N/A","na.rm","not applicable","refused"], tags:["data","spreadsheets","statistics"],
    summary:"Type 0 only for a real zero, use one non-numeric missing code (blank or NA) consistently, record why a value is missing in another column, and document the code.",
    levels:{
     starter:[
      "A **zero** is a measurement: you counted and found none. A **missing value** means you don’t know. Mixing them up changes results with no error message.",
      {ex:"Cow counts 2, 1, ?, 4, 3 (household 3 has none)\nTyped 0:     average = 10 ÷ 5 = 2\nLeft blank:  average = 10 ÷ 4 = 2.5", label:"Zero or blank?", mono:true},
      "Never use a number such as −999 for “missing”: spreadsheets average it like any other number. The ages 34, 41, −999, 29, 36 average to −171.8.",
      "Choose **one** code, use it everywhere, and write it in your data dictionary. Data Carpentry recommends leaving the cell blank; Broman and Woo prefer typing NA. Both work if you’re consistent.",
      {key:"Zero is data. Missing is the absence of data. Record them differently."}
     ],
     builder:[
      {table:[["Cell holds","AVERAGE","COUNT / COUNTA","=A2+A3 arithmetic"],["Blank","Skipped","Not counted / not counted","Treated as 0"],["`NA` (text)","Skipped","Not counted / counted","#VALUE!"],["`0`","Included","Counted / counted","0"],["`-999`","Included","Counted / counted","−999"]]},
      "(Tested in LibreOffice Calc; Excel and Google Sheets follow the same rules.)",
      "**Data Carpentry’s verdicts:** 0, never use; blank, best option; NA, good option (R); −999 or 999, avoid; N/A, None, “missing”, “No data”, `-`, `+`, `.`, avoid; NULL, good option for SQL. It follows White and colleagues’ 2013 advice on null values.",
      "**Broman and Woo’s view:** fill every cell, using NA or a hyphen, so a missing value is visibly intended rather than possibly forgotten.",
      "**Why it’s missing.** Refused, don’t know, not asked, lost: these mean different things. Keep the value cell for the value or the missing code, and put the reason in its own column (`income_missing_reason`), as Broman and Woo recommend for notes.",
      "**Watch for silent blanks.** A blank is skipped by AVERAGE and COUNT, but direct arithmetic such as `=B4-B3` treats it as 0, so a difference calculated from a missing value looks like a real result. Text codes such as NA fail loudly instead (#VALUE!), which is one argument for them.",
      "**Check before analyzing.** `=COUNTBLANK(range)` counts empty cells, and comparing COUNT with COUNTA shows how many entries in a number column are text. A quick filter on the column shows which codes are actually in use; anything not in the dictionary needs fixing."
     ],
     pro:[
      "**What analysis tools assume.** R: `mean()` returns NA if any value is NA, unless `na.rm = TRUE`; `read.csv()` treats `\"NA\"` as missing by default (`na.strings`), and blank fields in number columns too; readr’s `read_csv()` treats `\"\"` and `\"NA\"` as missing. Python’s pandas treats a default list as missing, including blank, `NA`, `N/A`, `n/a`, `NULL`, `null`, `None`, `NaN` and `#N/A`; in a test for this unit, `na` and `-` were kept as text, which turned a whole number column into text. SQL’s AVG ignores NULLs, much like a spreadsheet ignores blanks.",
      "So Data Carpentry’s remark that an average including a null is always null is true of R’s `mean()` by default, but not of spreadsheet AVERAGE, pandas’ `mean()` (which skips missing values by default) or SQL AVG. Know your destination.",
      "**Collisions.** `NA` is also Namibia’s ISO country code and an abbreviation for North America; a missing-value code must never be a legitimate value in any column. Override the reader’s defaults for such columns, or choose another code and document it.",
      "**Survey codes.** Large surveys often use numeric reason codes (for example 1 = refused). Keep them in a separate reason column, or make sure every user converts them to missing before analysis; numeric codes inside a value column are how −999-style errors happen.",
      "**Missingness is information.** Whether values are missing at random or for a reason (people with high incomes refusing, say) affects what conclusions are safe; Track 4’s survey material and later statistics units return to this ({{survey-design}}).",
      {tip:"Write the missing-value rule in three places: the dictionary, the README, and the code that reads the data."}
     ]
    },
    related:["data-dictionaries","spreadsheet-data-entry","tidy-data-principles","descriptive-statistics","common-functions"],
    read:[{book:"dcss", where:"Data Organization in Spreadsheets for Social Scientists → “Formatting Data Tables in Spreadsheets”, sections “Not filling in zeros” and “Using problematic null values”"}],
    sources:[{t:"Data Carpentry: Data Organization in Spreadsheets for Social Scientists (lesson source on GitHub)", url:"https://github.com/datacarpentry/spreadsheets-socialsci"},{t:"Broman & Woo (2018), Data Organization in Spreadsheets (manuscript source on GitHub)", url:"https://github.com/kbroman/Paper_DataOrg"}], checked:"2026-11"},

   {id:"data-dictionaries", title:"Data dictionaries and README files", aka:["metadata","codebook","variable list","data documentation","README","DDI"], tags:["data","documentation"],
    summary:"A data dictionary describes every column (name, meaning, type, unit, allowed values, missing code); a README describes the project and files. Keep both next to the data, not inside it.",
    levels:{
     starter:[
      "Data Carpentry calls documentation about your data **metadata**: data about data. You know your dataset well while you’re working on it, but in six months you won’t remember exactly what question produced the `water_use` column, and nobody else ever knew.",
      "A **data dictionary** has one row per column of your data, with:",
      {list:["the exact column name","what it means (for a survey, the exact question)","its type and unit","the allowed values or range","how missing values are recorded"]},
      "A **README** is a short plain-text file for the whole project: who collected the data, when, where and how, what each file holds, and which version is current.",
      "Keep both **next to** the data, not inside it: a separate sheet while you work, and separate files when you share.",
      {tip:"Write the dictionary while you design the sheet, not at the end. It becomes your validation rules too."}
     ],
     builder:[
      "**Make it a rectangle.** Broman and Woo suggest laying the dictionary out like data (one row per variable), so programs can use it: for example to label charts or check ranges. Their suggested columns: the variable name as in the file, a readable version for charts, a longer explanation, the units, and expected minimum and maximum values. Allowed values help find entry errors.",
      {ex:"variable,description,type,unit,allowed,missing\nhh_id,Household identifier,text,,H01-H99,never\nmembers,People who slept in the house last night,integer,people,1-30,blank\nwall_type,Main outer wall material,category,,grass;muddaub;burntbricks;sunbricks;cement,blank", label:"A dictionary as a CSV", mono:true},
      "**Keep it separate.** Data Carpentry: metadata should not be in the data file, because legends and notes disrupt how programs read it. Store it as a separate file in the same folder, with a name that ties it to the data (`households_dictionary.csv`).",
      "**What to define.** Data Carpentry’s exercise list: exact question wording, the type of data allowed in each column (range, list, whole or decimal), definitions of categories (what counts as “burntbricks”?), and definitions of units of observation (what counts as a “room” or a “plot”?).",
      "**The README** describes the files and how they relate, formats (separator, decimal mark, date format, encoding), the missing-value code, the version date, and any license. Data Carpentry calls a folder-level readme.txt the classic way to account for all the files and folders in a project."
     ],
     pro:[
      "**Codebooks and standards.** Survey datasets usually ship with codebooks describing how each variable was constructed, the prompt behind it and the meaning of each value; Data Carpentry points to the General Social Survey’s online codebook. For social, behavioral and health data, the Data Documentation Initiative (DDI) is a widely used metadata standard; research librarians can help choose one. (Note that in qualitative research, a “codebook” means something different: a list of themes used to code text.)",
      "**Project-level metadata.** A folder-level README accounts for every file, says which files supersede others, and records provenance (how the data was produced). Data repositories add their own metadata, such as a title, creators, dates, a license and a persistent identifier (Unit 11, {{fair-data}}).",
      "**Using the dictionary.** The allowed values become validation rules ({{data-validation-rules}}); the missing code becomes the `na` argument when reading the data in R or Python; the readable labels become chart axis titles. A dictionary that is a CSV can be checked against the data automatically: every column documented, every value allowed.",
      "**Keep it current.** Add a row when you add a column, and note changes in the README with dates. An out-of-date dictionary misleads more than a missing one.",
      "**Sensitive details.** Documentation should explain how data was collected and anonymized without revealing what it protects (Track 4’s {{anonymisation}})."
     ]
    },
    related:["missing-values","tidy-data-principles","data-validation-rules","raw-data-raw","data-management-plan","fair-data"],
    read:[{book:"dcss", where:"Data Organization in Spreadsheets for Social Scientists → “Metadata”"}],
    sources:[{t:"Data Carpentry: Data Organization in Spreadsheets for Social Scientists, episode “Metadata” (lesson source on GitHub)", url:"https://github.com/datacarpentry/spreadsheets-socialsci"},{t:"Broman & Woo (2018), Data Organization in Spreadsheets (manuscript source on GitHub)", url:"https://github.com/kbroman/Paper_DataOrg"}], checked:"2026-11"},

   {id:"dates-in-data", title:"Dates in data: systems, locales and safe formats", aka:["1900 date system","1904 date system","ISO 8601","YYYY-MM-DD","date serial number","day-month order","automatic data conversion","gene names to dates","YEAR MONTH DAY"], tags:["data","spreadsheets","dates"],
    summary:"Dates are day counts whose starting day differs between systems; typed and imported dates are read using a locale; record them as ISO dates, as separate year, month and day columns, or as text, and protect codes from becoming dates.",
    levels:{
     starter:[
      "Spreadsheets store a date as a count of days: in Excel, 2 July 2014 is 41822. That’s why adding 90 to it gives 30 September 2014.",
      "Three things go wrong:",
      {list:["**Day or month first?** `7/12/88` is 7 December in the UK and 12 July in the US. Your app decides using its regional settings.","**Different counting systems.** Old Excel for Mac workbooks may count from 1904; the same number then means a date four years away.","**Things that aren’t dates become dates.** Codes like SEPT2, 1-2 or DEC1 can be converted automatically."]},
      "Safe habits: type dates as year-month-day (`2026-04-03`), or put year, month and day in three columns; set code columns to Text **before** typing; check after any paste or import.",
      {key:"Write dates YYYY-MM-DD, and say so in the data dictionary."}
     ],
     builder:[
      "**Date systems.** Microsoft: the 1900 system is the default in Excel for Windows and in Excel for Mac 2011 and later; earlier Excel for Mac versions defaulted to 1904. The systems differ by 1,462 days (3 April 2026 is 46115 in one, 44653 in the other). Each workbook has its own setting (Windows: File → Options → Advanced → Use 1904 date system). Google Sheets counts days since 30 December 1899; LibreOffice Calc uses 1899-12-30 as day zero by default (Tools → Options → LibreOffice Calc → Calculate), so modern dates match Excel’s 1900 system.",
      "**Locales.** A month-first sheet turns day-first `12/07/2026` into 7 December and leaves `13/07/2026` as text: a half-wrong column with no error. When importing, set the date order (LibreOffice: column type Date (DMY), (MDY) or (YMD); Excel Power Query: Change Type → Using Locale).",
      {table:[["Method","Strength","Cost"],["Real date shown as yyyy-mm-dd","Sorts and calculates; unambiguous","Imports may still guess"],["Year, month, day columns","Plain numbers nothing changes; partial dates easy","DATE() to recombine"],["Text ('2026-04-03 or 20260403)","Kept exactly","No arithmetic until converted"]]},
      "`=YEAR(B2)`, `=MONTH(B2)`, `=DAY(B2)` split a date; `=DATE(y, m, d)` rebuilds it. Format the parts as numbers.",
      "**Missing years.** Typing `17/11` adds the current year (Data Carpentry’s “Default year” exercise). **Partial dates** (only a year, or a year and month) fit naturally into separate columns, with the unknown parts left blank and explained in the dictionary, rather than an invented first of the month."
     ],
     pro:[
      "**Edge cases.** Excel treats 1900 as a leap year for compatibility, so serial numbers before 1 March 1900 differ from LibreOffice and Google Sheets. Excel’s 1900 system starts on 1 January 1900, and Data Carpentry notes Excel leaves earlier dates as text, so historical columns can become mixed; Excel’s and Google Sheets’ DATE() also read a year from 0 to 1899 as years after 1900. Microsoft warns that copying dates, or linking, between workbooks with different systems can shift them by four years and a day (Excel for Mac has an option to convert them automatically); serial numbers in exported or combined files are not protected at all.",
      "**Formatting existing dates as Text** shows their serial numbers (Broman and Woo). Set the format before typing text dates.",
      "**Automatic conversion of identifiers.** Abeysooriya and colleagues (2021) found gene-name errors in 30.9% of 11,117 articles with Excel gene lists (2014–2020). In their tests Excel and Google Sheets converted gene names to dates whether data was opened from a file, pasted or typed; LibreOffice Calc 6.4 and Gnumeric did not; text formatting prevented it. They recommend importing with columns set as text, sharing flat text files, and sorting gene columns to expose dates and numbers.",
      "**Excel’s Automatic Data Conversion.** A first version, with three options, reached Windows Insiders in July 2022; Microsoft’s October 2023 update (Windows version 2309, Mac 16.77 or later) brought them to Mac and added letters-plus-numbers to dates, so the options cover leading zeros, 15-digit truncation, E notation and letters-plus-numbers. Microsoft lists them for Excel for Microsoft 365 and Excel 2024 (File → Options → Data; Mac: Excel → Preferences → Edit). Conversions stay on by default, and the settings don’t directly affect Power Query imports. They protect only that copy of Excel.",
      {tip:"In CSV exports, dates are written as displayed. Format them yyyy-mm-dd before exporting."}
     ]
    },
    related:["cell-data-types","csv-files","missing-values","spreadsheet-data-entry","raw-data-raw"],
    read:[{book:"dcss", where:"Data Organization in Spreadsheets for Social Scientists → “Dates as Data”"}],
    sources:[{t:"Microsoft Support: Date systems in Excel", url:"https://support.microsoft.com/en-us/office/date-systems-in-excel-e7fe7167-48a9-4b96-bb53-5612a800b487"},{t:"LibreOffice Help: Calculate (date settings)", url:"https://help.libreoffice.org/latest/en-US/text/shared/optionen/01060500.html"},{t:"Abeysooriya et al. (2021), Gene name errors: lessons not learned, PLOS Computational Biology", url:"https://journals.plos.org/ploscompbiol/article?id=10.1371/journal.pcbi.1008984"}], checked:"2026-11"},

   {id:"raw-data-raw", title:"Keeping raw data raw", aka:["raw data","original data","read-only","write-protect","working copy","cleaning notes","derived data","backups"], tags:["data","research"],
    summary:"Keep an untouched, backed-up, read-only copy of the original data; do all cleaning in a copy, record every step, and export the result as plain text.",
    levels:{
     starter:[
      "**Raw data** is the data as it was first recorded. Data Carpentry’s advice is short: leave the raw data raw. Don’t change it. Make a copy and work on that.",
      "Why? If you clean the only copy and later find a mistake (yours or the data’s), you can’t see what the original said. With the raw file safe, you can always start again.",
      {ol:["Save the original and make it read-only.","Back it up, in more than one place.","Make a working copy and do everything there.","Write down each step you take (a notes tab is enough)."]},
      "This applies to data you receive, too: a file sent by a colleague, downloaded from a website or exported from a form is raw data for you. Save it untouched before you start.",
      {key:"Raw data flows one way: raw → working copy → exported file. Never edit backwards."}
     ],
     builder:[
      "**Write-protect.** Windows: right-click the file → Properties → Read-only. Mac: Finder → File → Get Info → Locked. Google Sheets: **Data → Protect sheets and ranges** for the raw tab, or keep the raw file in a folder only you can edit.",
      "**No calculations in raw files.** Broman and Woo: the primary data file should hold just the data, with no calculations or graphs. If you keep opening it to type formulas, sooner or later something gets typed into the data by accident. Do analysis in a copy.",
      "**Versions.** Keep numbered versions (`file_v1.xlsx`, `file_v2.xlsx`) and back them up in several places ({{backup}}); cloud version history helps but isn’t a substitute ({{version-history}}).",
      "**Record steps.** Data Carpentry: create a new file or tab for cleaned data, and keep track of the steps you took, as you would any step of an experiment, in a text file or a notes tab so notes and data stay together.",
      "**Export.** Save the cleaned result as CSV or TSV, with the dictionary and README alongside.",
      "**A simple folder layout** makes the flow obvious to everyone: `raw/` for originals, `working/` for copies being cleaned, `output/` for exported files, plus the README at the top. Track 1’s file-organization unit shows naming patterns that sort well ({{file-naming}})."
     ],
     pro:[
      "**Reproducibility.** A cleaning process that exists only as edits in a spreadsheet can’t be checked or repeated. Data Carpentry’s introduction notes that the drag-and-drop nature of spreadsheets makes steps very hard to replicate; Broman and Woo advise doing rearrangement with code so “you never lose the record of what you did to the data”. Track 3’s Units 3, 8 and 9 build that up: a cleaning log, OpenRefine’s operation history, and R scripts ({{cleaning-log}}).",
      "**Derived files are disposable.** If every derived file can be rebuilt from the raw data plus documented steps, mistakes are cheap: fix the step and rebuild. This is the same idea as version control for code.",
      "**Inherited data.** Data Carpentry notes we often receive spreadsheets built by others; treat what you receive as raw, save it untouched, and record its source and date in the README.",
      "**Sensitive raw data.** Raw files may contain names or contact details that later versions remove. Store them under stricter access, and follow the data management plan and ethics approval ({{data-management-plan}}, {{anonymisation}}).",
      "**What counts as raw.** For typed paper forms, the typed file is the first digital raw copy; keep the paper too, if the plan allows, so typing errors can be checked. For data from instruments or online forms, the first export is the raw copy: save it before any app opens and re-saves it, since opening a CSV in a spreadsheet can already change codes and dates."
     ]
    },
    related:["data-dictionaries","tidy-data-principles","data-validation-rules","backup","version-history","cleaning-log"],
    read:[{book:"dcss", where:"Data Organization in Spreadsheets for Social Scientists → “Formatting Data Tables in Spreadsheets”, section “Keeping track of your analyses”"}],
    sources:[{t:"Data Carpentry: Data Organization in Spreadsheets for Social Scientists (lesson source on GitHub)", url:"https://github.com/datacarpentry/spreadsheets-socialsci"},{t:"Broman & Woo (2018), Data Organization in Spreadsheets (manuscript source on GitHub)", url:"https://github.com/kbroman/Paper_DataOrg"}], checked:"2026-11"},

   {id:"data-validation-rules", title:"Validation rules in practice", aka:["data validation","Validity","input message","error alert","Stop Warning Information","Circle Invalid Data","Mark Invalid Data","dropdown from a range","custom formula validation","stepper","pop-up menu"], tags:["spreadsheets","data"],
    summary:"Turn the data dictionary into rules (ranges, dates, lists, lengths, unique IDs), choose how strict each is, explain it with an input message, and check afterwards for values that bypassed it.",
    levels:{
     starter:[
      "Data validation makes a spreadsheet check entries as they are typed. Data Carpentry’s examples: household members must be a whole number from 1 to 30, and wall type must come from a list. Track 1 showed the basics ({{sort-filter}}).",
      "Good rules come straight from your data dictionary:",
      {list:["a **range** for numbers (1–30)","a **date window** for dates (during the fieldwork)","a **list** for categories (a dropdown)","a **length** for codes (exactly 3 characters)"]},
      "Each rule can show a short **input message** when someone clicks the cell, and an **error alert** when they type something outside the rule. Some apps let you choose whether a bad entry is refused or just warned about.",
      "A **dropdown list** also makes typing faster: people pick “burntbricks” instead of remembering how to spell it, which is one of Data Carpentry’s arguments for lists.",
      {warn:"Validation only checks what is **typed**. Pasted values, filled values, formula results and data already in the cells get through. An ordinary paste can even replace the rule itself. Check afterwards."}
     ],
     builder:[
      {table:[["App","Where","Strictness"],["Excel","Data → Data Validation (Settings, Input Message, Error Alert)","Stop, Warning or Information"],["Google Sheets","Data → Data validation → Add rule","Reject the input, or Show a warning"],["LibreOffice Calc","Data → Validity (Criteria, Input Help, Error Alert)","Stop, Warning, Information or Macro"]]},
      "Excel’s **Allow** options: Whole Number, Decimal, List, Date, Time, Text Length and Custom. LibreOffice has the same ideas (Whole Numbers, Decimal, Date, Time, Cell range, List, Text length, Custom). Google Sheets offers criteria such as dropdowns (typed or from a range), number and date comparisons, text tests and custom formulas.",
      "**Lists from a range.** Keep allowed values on a `lists` sheet and point the rule at it (Excel `=lists!$A$2:$A$6`; LibreOffice Cell range `$lists.$A$2:$A$6`; Google Sheets Dropdown from a range). Editing the list updates every rule.",
      "**Unique IDs.** Custom formula `=COUNTIF($A$2:$A$500, A2)=1` (select the range starting at A2 first, so the relative A2 adjusts for each row). Google Sheets accepts the same formula under **Custom formula is**.",
      "**Set rules before entry.** Data Carpentry recommends setting validation for every column when you set up the sheet, before any data goes in, because rules added later don’t check what is already there.",
      "**Numbers** has no general rules, but **Format → Cell → Data Format** offers a pop-up menu (up to 250 items), a checkbox, a star rating, and a stepper or slider with minimum, maximum and increment."
     ],
     pro:[
      "**Known gaps.** Microsoft states validation displays messages and prevents invalid entries only when data is typed; copying, filling, formulas and macros can put invalid data in. Data Carpentry adds that rules aren’t applied to data already present.",
      "**Finding invalid data.** Desktop Excel: **Data → Data Validation → Circle Invalid Data** (red circles, cleared with Clear Validation Circles; Microsoft says it may not be available on the web). LibreOffice: **Tools → Detective → Mark Invalid Data**. Google Sheets marks cells that break a warning-style rule. Everywhere: a check column such as `=AND(ISNUMBER(C2), C2>=1, C2<=30, C2=INT(C2))` filtered for FALSE (a text entry shows #VALUE!, which also needs a look).",
      "**Choosing strictness.** Stop (or reject) for impossible values; Warning for unusual ones, so real [[outlier|outliers]] can still be recorded and flagged. Too strict a rule pushes people to type a wrong-but-allowed value instead.",
      "**Messages.** Data Carpentry recommends informative error alerts and input messages (“Please enter a whole number between 1 and 30”). They put the dictionary in front of the person typing.",
      "**Type protection is separate.** Validation doesn’t stop automatic type conversion of codes; set code columns to Text before entry, or turn off Excel’s automatic conversions where available ({{dates-in-data}}).",
      "**Forms.** For many people entering data, a form tool (such as Google Forms, Microsoft Forms or survey software) can validate each answer before it reaches the sheet ({{online-survey-tools}})."
     ]
    },
    related:["data-dictionaries","spreadsheet-data-entry","raw-data-raw","sort-filter","dates-in-data"],
    read:[{book:"dcss", where:"Data Organization in Spreadsheets for Social Scientists → “Quality Assurance”"},{book:"wss", where:"Chapter 11, Section 11.1 “Understanding Data, Data Validation, and Data Tables”"}],
    sources:[{t:"Microsoft Support: Apply data validation to cells", url:"https://support.microsoft.com/en-us/office/apply-data-validation-to-cells-29fecbcc-d1b9-42c1-9d76-eff3ce5f7249"},{t:"Microsoft Support: Display or hide circles around invalid data", url:"https://support.microsoft.com/en-us/office/display-or-hide-circles-around-invalid-data-69144e43-fc71-48e0-8d4f-0b9f1ea96c03"},{t:"Apple Support: Numbers User Guide for Mac, Add checkboxes and other controls to cells", url:"https://support.apple.com/guide/numbers/add-checkboxes-and-other-controls-to-cells-tan2a2aa073d/mac"}], checked:"2026-11"}
  ],
  terms:[
   {id:"observation-row", term:"Observation", def:"One unit you studied at one time, such as one household interview, one plot or one sale. In a tidy table, each observation has its own row.", codex:"tidy-data-principles"},
   {id:"variable-column", term:"Variable", def:"One property recorded for every observation, such as village, age or wall type. In a tidy table, each variable has its own column, holding values of one kind.", codex:"tidy-data-principles"},
   {id:"long-format", term:"Long format", def:"A layout where the thing that varies (such as month or test) has its own column and each measurement gets its own row. It grows by adding rows.", codex:"tidy-data-principles"},
   {id:"wide-format", term:"Wide format", def:"A layout where each repeated measurement has its own column (jan_mm, feb_mm …), giving one row per unit. Easy to read; grows by adding columns.", codex:"tidy-data-principles"},
   {id:"primary-key-sheet", term:"Key column (ID)", def:"A column whose value is unique for every row and never changes, such as hh_id, used to identify records and link tables. Databases call it a primary key.", codex:"tidy-data-principles"},
   {id:"indicator-column", term:"Indicator column", def:"A column that records a yes/no fact about each row, such as exclude = TRUE or flag = check, instead of using color or formatting.", codex:"spreadsheet-data-entry"},
   {id:"missing-value", term:"Missing value", def:"A value that is unknown: not recorded, refused, lost or not asked. Different from zero, which is a real measurement.", codex:"missing-values"},
   {id:"na-value", term:"NA", def:"A common code for a missing value, short for “not available”. R and pandas read it as missing; a spreadsheet sees it as text.", codex:"missing-values"},
   {id:"data-dictionary", term:"Data dictionary", def:"A table describing each column of a dataset: its name, meaning, type, unit, allowed values and how missing values are recorded.", codex:"data-dictionaries"},
   {id:"iso-date", term:"ISO date", def:"A date written year-month-day with hyphens, such as 2026-04-03, following ISO 8601. Unambiguous, and sorts in time order even as text.", codex:"dates-in-data"},
   {id:"date-system", term:"Date system", def:"The starting day a spreadsheet counts dates from. Excel workbooks use the 1900 or the 1904 system, whose serial numbers differ by 1,462 days.", codex:"dates-in-data"},
   {id:"raw-data", term:"Raw data", def:"Data as it was first recorded, before any cleaning or rearranging. Keep it untouched and work on a copy.", codex:"raw-data-raw"},
   {id:"tsv", term:"TSV", def:"Tab-separated values: a plain-text table like a CSV, but with tabs between values. Useful where the comma is the decimal mark.", codex:"csv-files"},
   {id:"byte-order-mark", term:"Byte-order mark (BOM)", def:"An invisible marker some programs put at the start of a UTF-8 text file. Excel’s CSV UTF-8 adds one; a program that doesn’t expect it may show ï»¿ before the first column name.", codex:"csv-files"}
  ],
  bank:[
   /* ---- Lesson 1 · One row = one what? ---- */
   {id:"t3u2-q01", lesson:"t3u2-l1", level:1, q:"Which habit matches one of the five principles listed at the start of this unit?", options:[
     {t:"Leave the raw data raw: don’t change the original", ok:true, why:"It’s the fourth of the five principles: work on a copy so you always know where you started."},
     {t:"Use a separate tab for each day of data collection", why:"The principles say the opposite: one table, with a date column, rather than a tab per day."},
     {t:"Combine related facts in one cell to keep the sheet compact", why:"The third principle is the opposite: don’t combine several pieces of information in one cell."},
     {t:"Save analysis-ready data in the spreadsheet’s own format", why:"The fifth principle is to export cleaned data to a text format such as CSV."}
   ]},
   {id:"t3u2-q02", lesson:"t3u2-l1", level:2, q:"A cell in a livestock survey reads `3, (oxen , cows)`. What is the best fix?", options:[
     {t:"Give each kind of livestock its own count column (oxen, cows, goats …)", ok:true, why:"One fact per cell: each count becomes a number you can sum, average and filter, and the total is just the sum of the row."},
     {t:"Keep it, but use a semicolon instead of a comma", why:"Changing the punctuation still leaves three facts in one text cell that no function can use."},
     {t:"Move the text into a cell comment", why:"Analysis programs can’t see cell comments, and the counts still wouldn’t be numbers."},
     {t:"Color the cell to show it contains cows", why:"Color isn’t data that formulas or CSV files can use."}
   ]},
   {id:"t3u2-q03", lesson:"t3u2-l1", level:1, q:"In a tidy table, what is an observation?", options:[
     {t:"One thing studied at one time, stored as one row", ok:true, why:"An example is one household interview. Each observation gets its own row, and you should be able to say “one row = one what?”."},
     {t:"One property recorded for every thing studied, stored as a column", why:"That’s a variable. Variables are columns; observations are rows."},
     {t:"A note an interviewer writes about a household", why:"Notes may be recorded, in their own column, but an observation is the whole row about one thing."},
     {t:"A summary such as a total", why:"Totals are calculated from observations and don’t belong among them."}
   ]},
   {id:"t3u2-q07", lesson:"t3u2-l1", level:3, q:"Tomás inherits a sheet where the header row is repeated every 40 rows so it stays visible when printed. He’ll analyze the data in R. What should he do?", options:[
     {t:"Delete the repeated headers and freeze the top row instead", ok:true, why:"Repeated headers become fake records for any program. Freezing the header (and the print setting that repeats title rows) keeps headers visible without putting them in the data."},
     {t:"Leave them in; R will skip any row that looks like a header row", why:"R will read them as data rows, often turning number columns into text."},
     {t:"Color the repeated headers gray so R ignores them", why:"Color is invisible to R. The rows are still in the data."},
     {t:"Merge each repeated header across the columns", why:"Merging makes things worse: it breaks the table and sorting."}
   ]},
   {id:"t3u2-q46", lesson:"t3u2-l1", level:2, q:"A sheet has two header rows: a merged cell “week 4” above the names `date`, `weight` and `glucose`. What is the best fix?", options:[
     {t:"One header row, with names such as `date_4` and `weight_4`, or a `week` column", ok:true, why:"Programs expect exactly one row of names. Putting the week into the names, or into its own column, keeps that information."},
     {t:"Keep both rows and freeze them so they stay visible", why:"Freezing changes only what you see. A program still reads the second header row as data."},
     {t:"Color the “week 4” row so it stands out", why:"Color doesn’t change what a program reads: it still finds two header rows."},
     {t:"Delete the “week 4” row and keep the rest as it is", why:"Then the information about which week each measurement belongs to is lost."}
   ]},
   {id:"t3u2-q47", lesson:"t3u2-l1", level:3, q:"Hana keeps one tab per site (North, South, East), each with the columns `date`, `visitors`. She wants total visitors per site. What is the best layout?", options:[
     {t:"One table with a `site` column; one SUMIF per site gives each total", ok:true, why:"The site becomes a value in its own column, so one formula pattern answers the question for any site, and new sites need no new tab."},
     {t:"Keep the tabs and add a fourth tab that adds up each tab’s total", why:"That works today, but every new question needs work on every tab, and the tabs drift apart."},
     {t:"Put the three tables side by side on one sheet", why:"Then each row mixes three unrelated records, which programs can’t read."},
     {t:"Split each site’s tab into one tab per month as well", why:"More tabs make combining and analyzing harder. A column holds the site (and the date) instead."}
   ]},
   /* ---- Lesson 2 · Linked tables and ID columns ---- */
   {id:"t3u2-q04", lesson:"t3u2-l6", level:3, q:"Priya records each café visit (date, table, number of customers) and, separately, each item ordered on that visit. She currently types all ordered items into one cell per visit. What structure is best?", options:[
     {t:"A visits table with a `visit_id`, and an orders table with one row per item, using the same `visit_id`", ok:true, why:"Two kinds of observation, two tables, linked by an ID. Visit facts are written once; each item is its own row."},
     {t:"One row per visit with columns `item_1`, `item_2` … up to `item_20`", why:"That spreads one variable (item) across many columns and leaves most cells blank. One row per item is easier to count and filter."},
     {t:"Keep the items in one cell but separate them with line breaks", why:"Line breaks inside cells cause trouble in CSV files, and the items still can’t be counted."},
     {t:"A new tab for every day’s visits", why:"Tabs per day make combining and analyzing harder; a date column does the job."}
   ]},
   {id:"t3u2-q08", lesson:"t3u2-l6", level:1, q:"What makes a good ID column?", options:[
     {t:"Unique, never reused, and it doesn’t change", ok:true, why:"These let the ID name each record, link tables and survive sorting and export. Store it as text if it has leading zeros or letters."},
     {t:"The row number, because it’s always unique", why:"Row numbers change whenever rows are sorted, inserted or deleted."},
     {t:"The person’s last name, because it’s meaningful", why:"Last names repeat and change; an ID should be unique and stable."},
     {t:"Any column, as long as it’s the first one", why:"Position doesn’t matter; uniqueness and stability do."}
   ]},
   {id:"t3u2-q09", lesson:"t3u2-l6", level:3, q:"Kenji’s helper column `=COUNTIF($A$2:$A$800, A2)` shows 1 on every row except two, which show 2. Both rows have the ID S-114 but different dates and sites. What should he do?", options:[
     {t:"Check the records, then give one of the two samples a new ID", ok:true, why:"Different dates and sites suggest two real samples given the same label. Deleting one would lose data; check the paper records or the person who labeled them, then make the IDs unique."},
     {t:"Delete either row, since one of them is a duplicate", why:"Different dates and sites mean the rows describe different things. Deleting would lose a real sample."},
     {t:"Rewrite the formula, because COUNTIF can’t handle the hyphen", why:"COUNTIF matches text with hyphens perfectly well. The result is correct."},
     {t:"Leave both, since an ID that appears twice is normal in any key column", why:"In a table where each row is one sample, the ID must be unique. (It can repeat in a linked table, such as one listing several tests per sample.)"}
   ]},
   {id:"t3u2-q48", lesson:"t3u2-l6", level:2, q:"On the plots sheet, `=XLOOKUP(B2, households!$A$2:$A$3, households!$B$2:$B$3)` brings each plot’s village across. What does `households!$B$2:$B$3` do?", options:[
     {t:"It is the column to bring back: the villages on the households sheet", ok:true, why:"XLOOKUP’s third part is what to return. `households!` names the sheet, and the `$` signs keep the range fixed when the formula is filled down."},
     {t:"It is the value to find", why:"The value to find is the first part, `B2`: this plot’s household ID."},
     {t:"It is where the answer will be written", why:"The answer appears in the cell that holds the formula. The ranges say where to look and what to bring back."},
     {t:"It counts how many households there are", why:"Nothing here counts. COUNTA or COUNTIF would do that."}
   ]},
   {id:"t3u2-q49", lesson:"t3u2-l6", level:2, q:"A plots table holds the household ID H09, but the households table has no H09. What does the XLOOKUP for that plot show?", options:[
     {t:"#N/A, a sign that an ID is missing or mistyped", ok:true, why:"XLOOKUP couldn’t find H09, so it shows #N/A. That is often how a typo in an ID is found: check the plot’s ID against the households table."},
     {t:"0", why:"A failed lookup doesn’t give 0; it shows the #N/A error."},
     {t:"The village of the nearest ID, H08", why:"XLOOKUP does an exact match by default, so it doesn’t take a nearby ID."},
     {t:"An empty cell", why:"It shows #N/A, which is easier to spot than an empty cell."}
   ]},
   {id:"t3u2-q50", lesson:"t3u2-l6", level:1, q:"Households and plots are kept in two tables, both with an `hh_id` column. In which table must `hh_id` be unique?", options:[
     {t:"In the households table, where one row is one household", ok:true, why:"Each household appears once there. In the plots table, the same ID repeats once for every plot the household farms."},
     {t:"In the plots table", why:"A household can farm several plots, so its ID appears on several plot rows. That is correct."},
     {t:"In both tables", why:"Then a household could farm only one plot. The plots table has its own unique ID, `plot_id`."},
     {t:"In neither table", why:"Without a unique ID in the households table, a lookup can’t tell which household a plot belongs to."}
   ]},
   /* ---- Lesson 3 · Long and wide tables ---- */
   {id:"t3u2-q05", lesson:"t3u2-l7", level:2, q:"A wide table has 25 students as rows and 6 quiz columns, plus a `student_id` column. Reshaped to long (`student_id`, `quiz`, `score`), how many data rows will it have?", options:[
     {t:"150", ok:true, why:"Each student-and-quiz pair becomes a row: 25 × 6 = 150."},
     {t:"25", why:"That’s the wide table’s row count. In long form each student has 6 rows."},
     {t:"31", why:"That adds 25 and 6. Each student gets a row for every quiz: multiply."},
     {t:"175", why:"That multiplies by 7, counting student_id as a quiz. Only the 6 quiz columns become rows."}
   ]},
   {id:"t3u2-q06", lesson:"t3u2-l7", level:2, q:"Which statement about long and wide layouts is accurate?", options:[
     {t:"Either can be tidy, depending on what one observation is", ok:true, why:"Tidiness depends on the observation. Long is usually easier for filtering, SUMIF and pivot tables, and a pivot table can make a wide summary from it."},
     {t:"Wide is always untidy and should never be used", why:"Wide layouts are fine for reading and for a few fixed measurements per unit, such as counts of each livestock type."},
     {t:"Long is only for databases, not spreadsheets", why:"Pivot tables, filters and SUMIF work best on long spreadsheet data."},
     {t:"Converting long to wide always loses some of the data for good", why:"A pivot table builds a wide summary while the long data stays untouched underneath."}
   ]},
   {id:"t3u2-q51", lesson:"t3u2-l7", level:1, q:"A long rainfall table has the columns `station`, `month`, `rain_mm`. How do you add April’s readings?", options:[
     {t:"Add one row per station for April", ok:true, why:"A long table grows by adding rows. The month is a value in the `month` column."},
     {t:"Add a new column called `apr_mm`", why:"That is how a wide table grows. In the long table, April is a value, not a column."},
     {t:"Start a new table for April", why:"Then the months are split across tables and have to be combined again."},
     {t:"Add a new tab for April", why:"A tab per month splits the data. One table with a month column holds them all."}
   ]},
   {id:"t3u2-q52", lesson:"t3u2-l7", level:2, q:"Mei reshaped a wide table to long by hand. The long table’s value column adds up to 395, but all the values in the wide table add up to 407. What does that tell her?", options:[
     {t:"A value was missed or mistyped while copying; she should find it before using the table", ok:true, why:"Reshaping moves values without changing them, so the two totals must match. A difference of 12 points to a missed or wrong value."},
     {t:"Long tables always add up to less, because of the repeated labels", why:"Labels aren’t added. The same values in a different shape give the same total."},
     {t:"Nothing: small differences are normal after reshaping", why:"Any difference means the data changed. The totals must be equal."},
     {t:"The wide table must be wrong, because it has fewer rows", why:"The number of rows doesn’t change the total. The wide table is the original; the copy is where the error is."}
   ]},
   {id:"t3u2-q53", lesson:"t3u2-l7", level:2, q:"Lucía stores her data long, but a report needs a wide summary with one column per month. What should she do?", options:[
     {t:"Build a pivot table from the long data", ok:true, why:"A pivot table makes the wide summary on demand and leaves the long data untouched underneath."},
     {t:"Retype the data as a wide table by hand and delete the long one", why:"Retyping invites copying mistakes, and deleting the long table throws away the layout that is easiest to analyze."},
     {t:"Sort the long table by month", why:"Sorting changes the order of rows, not the shape of the table."},
     {t:"Color each month’s rows differently", why:"Color changes the look only. The table is still long."}
   ]},
   {id:"t3u2-q54", lesson:"t3u2-l7", level:3, q:"A market tracks sales for 25 stalls over 12 weeks and wants to add 4 more weeks. In a long table (`stall`, `week`, `sales`), what changes?", options:[
     {t:"100 rows are added (25 stalls × 4 weeks), and no columns", ok:true, why:"A long table grows by rows: one row per stall per new week. Formulas such as SUMIF keep working if their ranges cover the new rows."},
     {t:"4 new columns are added", why:"That is how the wide table (one column per week) would grow."},
     {t:"4 rows are added, one per week", why:"Each week needs a row for every stall: 25 × 4 = 100."},
     {t:"Nothing can be added without starting a new table", why:"Long tables are easy to extend: just add rows."}
   ]},
   /* ---- Lesson 4 · Consistent codes and column names ---- */
   {id:"t3u2-q10", lesson:"t3u2-l2", level:2, q:"Four volunteers record the same answer as `Yes`, `yes`, `Y` and `YES`. The data will go to R. What fixes the problem at its source?", options:[
     {t:"Agree on one code, such as `Yes`, and use it every time", ok:true, why:"Consistency is the first rule. R treats each spelling as a different category, so one agreed code (ideally from a dropdown list) prevents the split."},
     {t:"Nothing: R treats them all as the same answer", why:"R compares text exactly, capitals included, so these are four categories."},
     {t:"Color each variant so people can see them", why:"Color doesn’t change the values, and R can’t see it."},
     {t:"Give each volunteer their own tab", why:"Separate tabs keep the variants and add the work of combining tabs."}
   ]},
   {id:"t3u2-q11", lesson:"t3u2-l2", level:1, q:"Which column name follows this lesson’s advice best?", options:[
     {t:"`max_temp_c`", ok:true, why:"Short, meaningful, no spaces or symbols, and the unit is in the name."},
     {t:"`Maximum Temp (°C)`", why:"Spaces, parentheses and a symbol make it awkward in R, Python and databases."},
     {t:"`1st_temp`", why:"Names starting with a digit cause problems in many programs."},
     {t:"`mt`", why:"Too short to understand later. Short, but not too short."}
   ]},
   {id:"t3u2-q13", lesson:"t3u2-l2", level:2, q:"Where should the note “below detection limit” go for a measurement recorded as 0?", options:[
     {t:"In a separate note column, with 0 in the value cell", ok:true, why:"The value stays a number and the note is kept where people and programs can read it."},
     {t:"In the value cell: `0 (below detection limit)`", why:"That turns the value into text, which calculations skip."},
     {t:"In a cell comment", why:"Most analysis programs can’t see cell comments."},
     {t:"As red text color on the 0", why:"Color is lost in CSV files and invisible to formulas."}
   ]},
   {id:"t3u2-q14", lesson:"t3u2-l2", level:3, q:"Aoi has a survey sheet in which suspicious rows were highlighted in yellow. She needs to leave them out of an analysis in R. What should she do in the spreadsheet first?", options:[
     {t:"Add a `suspect` column marking the highlighted rows TRUE", ok:true, why:"The other rows get FALSE. R can filter on a column; it can’t see highlighting. Conditional formatting can then keep the yellow for people."},
     {t:"Save as CSV; the color will be kept as a code", why:"CSV keeps no formatting, so the information would be lost."},
     {t:"Nothing; R reads cell colors automatically", why:"Standard ways of reading data in R don’t read cell colors."},
     {t:"Delete the yellow rows from the original file before sharing it", why:"That loses data and changes the original. Flag them in a column and decide in the analysis."}
   ]},
   {id:"t3u2-q15", lesson:"t3u2-l2", level:2, q:"Why is leaving cells blank to mean “same as the row above” risky?", options:[
     {t:"Programs read them as missing, and sorting can lose what they meant", ok:true, why:"After sorting, there may be no way to tell which value each blank meant. Fill the value in every row."},
     {t:"Blank cells make the file much larger", why:"Blanks take almost no space; the problem is meaning, not size."},
     {t:"Spreadsheets refuse to sort or filter a column that has blanks in it", why:"They sort and filter them fine, which is what separates the blanks from the rows they belonged with."},
     {t:"Blanks are turned into zeros when the file is saved as CSV", why:"Blanks stay blank in a saved file; the issue is that they read as missing."}
   ]},
   {id:"t3u2-q18", lesson:"t3u2-l2", level:3, q:"Lucía’s team uses the codes `S01`, `s1`, `Site 1` and `site-01` for the same site across four monthly files. What will happen when the files are combined for analysis?", options:[
     {t:"It will look like four different sites until the codes are made the same", ok:true, why:"Programs treat each spelling as a separate value. Consistent IDs and layouts across files save this work."},
     {t:"Analysis programs will recognize that all four codes mean the same site", why:"Programs compare characters exactly (R and Python even tell capitals apart); they can’t know these mean the same."},
     {t:"Only the first file’s code will be kept", why:"Combining files keeps every value as written."},
     {t:"Nothing, as long as the files are CSV", why:"File format doesn’t change the values; the inconsistency travels with them."}
   ]},
   /* ---- Lesson 5 · Hidden characters and clean pasting ---- */
   {id:"t3u2-q12", lesson:"t3u2-l8", level:2, q:"In Excel, Google Sheets and LibreOffice Calc, a column holds `Yes`, `yes`, `YES` and `yes ` (with a trailing space). What does `=COUNTIF(B2:B5, \"yes\")` return?", options:[
     {t:"3", ok:true, why:"COUNTIF ignores capitals, so Yes, yes and YES match. The trailing space makes `yes ` a different value."},
     {t:"4", why:"The trailing space makes one entry different; COUNTIF doesn’t trim spaces."},
     {t:"1", why:"COUNTIF isn’t case-sensitive, so it matches all three capitalizations."},
     {t:"0", why:"There are exact and case-variant matches; only the spaced one is missed."}
   ]},
   {id:"t3u2-q16", lesson:"t3u2-l8", level:3, q:"Dmitri pastes a column of city names from a web page into Excel. `=LEN(A2)` gives 5 for a cell that shows Lima, and `=TRIM(A2)=\"Lima\"` gives FALSE. Which formula gives clean text he can match?", options:[
     {t:"`=TRIM(SUBSTITUTE(A2, CHAR(160), \" \"))`", ok:true, why:"Web pages often contain non-breaking spaces (character 160), which Excel’s TRIM doesn’t remove. SUBSTITUTE swaps them for ordinary spaces first, then TRIM removes them."},
     {t:"`=TRIM(A2)`", why:"He has already seen that TRIM alone leaves the hidden character in Excel."},
     {t:"`=LEN(A2)-1`", why:"That gives a number (4), not clean text, and it would be wrong for cells without the hidden character."},
     {t:"`=UPPER(A2)`", why:"UPPER changes letters to capitals; the hidden space is still there."}
   ]},
   {id:"t3u2-q17", lesson:"t3u2-l8", level:1, q:"Which is the best way to paste text from a word processor into a data sheet?", options:[
     {t:"Paste values only", ok:true, why:"Apps call it Paste Values, Values only, Paste Unformatted Text, or Paste and Match Style. It brings in the text without fonts, links and other formatting."},
     {t:"An ordinary paste, then delete the formatting cell by cell", why:"Slow and easy to miss something; paste values only does it at once."},
     {t:"Take a screenshot and insert it", why:"An image isn’t data; nothing in it can be sorted or calculated."},
     {t:"Paste into a cell comment", why:"Comments aren’t data that analysis programs can read."}
   ]},
   {id:"t3u2-q55", lesson:"t3u2-l8", level:2, q:"`=LEN(A2)` gives 6 for a cell that shows `Oslo`. What does that suggest?", options:[
     {t:"The cell holds two characters you can’t see, such as spaces", ok:true, why:"Oslo has 4 letters. LEN counts every character, so 2 extra ones are hidden. TRIM (or SUBSTITUTE for non-breaking spaces) removes them."},
     {t:"LEN counts the first and last letters twice", why:"LEN counts each character once."},
     {t:"Oslo is stored as a number", why:"Oslo is text. The extra count comes from hidden characters."},
     {t:"The cell is formatted in bold", why:"Formatting doesn’t change the characters in the cell, so LEN ignores it."}
   ]},
   {id:"t3u2-q56", lesson:"t3u2-l8", level:2, q:"A notes cell contains a line break typed with Alt + Enter. Why can it cause trouble later?", options:[
     {t:"In a CSV file, a careless program can read the one record as two", ok:true, why:"A CSV uses a new line to start a new row. Values with line breaks must be handled carefully, and not every program does."},
     {t:"It deletes the text after the break", why:"The text is kept; it is shown on a second line inside the cell."},
     {t:"It turns the cell into a date", why:"Line breaks have nothing to do with dates."},
     {t:"It makes COUNTIF case-sensitive", why:"COUNTIF ignores capitals whatever the cell contains."}
   ]},
   {id:"t3u2-q57", lesson:"t3u2-l8", level:3, q:"Kenji searches a notes column for `don't`, typed with a straight apostrophe. Rows that clearly say “don’t” are not found. What is the likely reason?", options:[
     {t:"Those rows have a curly apostrophe from a word processor, which doesn’t match the straight one", ok:true, why:"Curly quotes and apostrophes are different characters from the straight ones you type. Paste text as values only, and search for both forms when cleaning."},
     {t:"The search ignores words with apostrophes", why:"Searches find apostrophes; it just has to be the same character."},
     {t:"The rows are hidden by a filter", why:"Nothing in the story points to a filter. The rows are visible, so the characters must differ."},
     {t:"Search only works on numbers", why:"Searching text is a normal spreadsheet task."}
   ]},
   /* ---- Lesson 6 · Zero, blank or missing? ---- */
   {id:"t3u2-q19", lesson:"t3u2-l3", level:1, q:"What is the difference between a 0 and a blank in a count column?", options:[
     {t:"0 means you counted none; a blank means the value is unknown", ok:true, why:"A zero is data (you counted and found none); a blank is read as missing. Record zeros as zeros."},
     {t:"There is no difference; both mean that none were found", why:"Programs treat them differently: AVERAGE skips a blank but includes a 0."},
     {t:"A blank means you counted none; 0 means the value is unknown", why:"It’s the other way round."},
     {t:"Blanks are for text columns and zeros for number columns", why:"Both kinds of column can have missing values; zero is only for real zeros."}
   ]},
   {id:"t3u2-q20", lesson:"t3u2-l3", level:2, q:"Five scores are 6, 8, (blank), 7, 9. What does `=AVERAGE()` of the five cells return?", options:[
     {t:"7.5", ok:true, why:"AVERAGE skips the blank: (6 + 8 + 7 + 9) ÷ 4 = 30 ÷ 4 = 7.5."},
     {t:"6", why:"That divides 30 by 5, treating the blank as 0. AVERAGE leaves blanks out."},
     {t:"30", why:"30 is the total of the four scores. AVERAGE divides it by the number of values, 4."},
     {t:"#VALUE!", why:"AVERAGE skips blanks; it doesn’t give an error."}
   ]},
   {id:"t3u2-q21", lesson:"t3u2-l3", level:2, q:"Lucía’s team is choosing a missing-value code for an age column. Which choice breaks a rule that both guides in this lesson agree on?", options:[
     {t:"−999", ok:true, why:"Both guides say never to use a number: −999 isn’t read as missing and gets included in averages."},
     {t:"A blank cell", why:"Data Carpentry calls blanks the best option; Broman and Woo prefer NA but don’t forbid blanks."},
     {t:"NA", why:"Data Carpentry calls NA a good option, and Broman and Woo prefer it."},
     {t:"Blank, written down in the data dictionary", why:"That follows all three shared rules: one code, not a number, and written down."}
   ]},
   {id:"t3u2-q22", lesson:"t3u2-l3", level:1, q:"In a spreadsheet, what does `=A2+A3` give if A2 is 10 and A3 contains the text NA?", options:[
     {t:"#VALUE!", ok:true, why:"Arithmetic on text fails visibly, which is one advantage of a text missing code."},
     {t:"10", why:"That’s what you’d get if A3 were blank: blanks count as 0 in arithmetic."},
     {t:"NA", why:"Spreadsheets don’t pass the text through; they report an error."},
     {t:"0", why:"The calculation can’t be done, so it gives an error rather than a number."}
   ]},
   {id:"t3u2-q23", lesson:"t3u2-l3", level:3, q:"Sione’s survey has an income column. Some people refused to answer; some weren’t asked because they have no paid work. How should he record this?", options:[
     {t:"The missing code in the income column, and the reason in a separate column", ok:true, why:"The value cell holds the value or the code; the reason (refused / not asked) is information of its own, kept in its own column."},
     {t:"Type “refused” or “not asked” in the income column instead of a number", why:"That makes the column text and mixes values with notes. Use a separate reason column."},
     {t:"Type 0 for both, since neither person gave an income", why:"Zero would claim these people have no income, which isn’t what was recorded."},
     {t:"Leave both blank, since the reasons don’t matter for analysis", why:"The reasons mean different things and would be lost."}
   ]},
   {id:"t3u2-q24", lesson:"t3u2-l3", level:2, q:"Ana’s CSV uses `-` for missing ages. Her colleague opens it in Python with the pandas add-on, using the default settings. What is likely to happen?", options:[
     {t:"The `-` isn’t read as missing, so the ages become text", ok:true, why:"pandas reads codes such as blank, NA and N/A as missing, but not a lone hyphen. One code it doesn’t know turns the whole column into text."},
     {t:"pandas replaces each `-` with 0 and keeps the column as numbers", why:"pandas doesn’t invent zeros; it keeps the hyphen as text."},
     {t:"pandas deletes the rows with `-`", why:"Rows are kept; the column’s type is what changes."},
     {t:"Nothing: every program treats `-` as missing", why:"Data Carpentry lists `-` among the codes to avoid because many programs don’t."}
   ]},
   {id:"t3u2-q27", lesson:"t3u2-l3", level:3, q:"Fatima’s country list uses two-letter codes, and her team types NA for missing values. A colleague says Namibia vanished when the file was read in R. What is the best fix?", options:[
     {t:"Tell R not to read NA as missing for that column, and write it down", ok:true, why:"NA is Namibia’s code and also R’s usual missing value. Changing that for the column (or using a different missing code), and writing it down, fixes it."},
     {t:"Delete Namibia’s rows from the dataset to avoid the clash", why:"That loses real data to work around a coding clash."},
     {t:"Switch to −999 for missing values in every column of the data", why:"That creates a worse problem: number codes get included in calculations."},
     {t:"Convert the file to .xlsx", why:"The clash is between a value and a code, whatever the file format."}
   ]},
   /* ---- Lesson 7 · Data dictionaries and README files ---- */
   {id:"t3u2-q25", lesson:"t3u2-l9", level:1, q:"What does a data dictionary describe?", options:[
     {t:"Each column’s name, meaning, type, unit and allowed values", ok:true, why:"It also gives each column’s missing-value code. It describes the variables, so others (and future you) can understand and check the data."},
     {t:"The meanings of everyday words used in the survey questions", why:"A data dictionary is about the dataset’s columns, not a language dictionary."},
     {t:"Every row of the data, with a comment", why:"It describes columns, not individual rows."},
     {t:"The formulas used in the workbook", why:"Formulas may be noted in cleaning notes; a dictionary describes the variables."}
   ]},
   {id:"t3u2-q26", lesson:"t3u2-l9", level:2, q:"Tomás writes notes explaining each column in rows 1–5 of his data sheet, above the headers. What is the problem, and the fix?", options:[
     {t:"Programs read the notes as data; move them to a dictionary sheet or file", ok:true, why:"Notes above the headers break the table: the real headers are no longer in row 1. A separate dictionary sheet (or file) keeps both usable."},
     {t:"There is no problem, as long as the notes are short", why:"Even one note row above the headers is read as data by programs."},
     {t:"The notes should be in cell comments instead", why:"Comments aren’t seen by most analysis programs and are lost in CSV."},
     {t:"The notes should be colored gray so programs skip them", why:"Programs don’t see color; the rows are still read as data."}
   ]},
   {id:"t3u2-q58", lesson:"t3u2-l9", level:1, q:"Which of these belongs in a README file rather than in the data dictionary?", options:[
     {t:"Who collected the data, and when", ok:true, why:"A README describes the whole project: who, when, where, how, which files there are and which version is current."},
     {t:"The unit of the `weight_kg` column", why:"That describes one column, so it belongs in the dictionary."},
     {t:"The allowed values of `wall_type`", why:"Allowed values for one column belong in its dictionary row."},
     {t:"The exact question behind the `members` column", why:"The meaning of one column belongs in its dictionary row."}
   ]},
   {id:"t3u2-q59", lesson:"t3u2-l9", level:2, q:"A dictionary describes `members` only as “household size”. Why is that weak?", options:[
     {t:"It doesn’t say exactly who counts, such as people who slept in the house last night", ok:true, why:"Two interviewers could count differently (relatives who visit, workers who stay). The exact question or rule makes the numbers comparable."},
     {t:"It is too long", why:"It is short. The problem is what it leaves out."},
     {t:"Dictionaries should list values, not descriptions", why:"A good dictionary has both: a description and the allowed values."},
     {t:"Column names should never be explained", why:"Explaining each column is the whole point of a dictionary."}
   ]},
   {id:"t3u2-q60", lesson:"t3u2-l9", level:3, q:"Fatima’s dictionary row for `visits` has no unit. Two volunteers record visits per week; a third records visits per month. What goes wrong?", options:[
     {t:"The numbers can’t be compared, and nobody can tell which rows used which period", ok:true, why:"A unit (such as visits in the last 30 days) makes every value mean the same thing. Without it, an average mixes weeks and months."},
     {t:"Nothing, because visits are whole numbers either way", why:"Whole numbers can still measure different things. 4 a week and 4 a month are very different."},
     {t:"The spreadsheet shows an error", why:"Spreadsheets can’t know the units, so no error appears. That is why it is dangerous."},
     {t:"The values turn into text", why:"They stay numbers; their meaning is what differs."}
   ]},
   {id:"t3u2-q61", lesson:"t3u2-l9", level:2, q:"Kenji adds a column `water_source` halfway through a project. What should he do with the documentation?", options:[
     {t:"Add a dictionary row for it, and note the change, with the date, in the README", ok:true, why:"An up-to-date dictionary and a dated note tell readers what changed and when."},
     {t:"Nothing until the project ends", why:"By then the details may be forgotten, and others may be using an out-of-date dictionary."},
     {t:"Explain it in a note above the column header", why:"A note above the header breaks the table. The dictionary is the place."},
     {t:"Start a new dictionary file for the new column", why:"One dictionary for the dataset is easier to keep correct than several."}
   ]},
   /* ---- Lesson 8 · Dates that survive the move ---- */
   {id:"t3u2-q28", lesson:"t3u2-l4", level:1, q:"In Excel, 2 July 2014 is stored as 41822. What does `=B2+90` give if B2 holds that date?", options:[
     {t:"41912, shown as 30 September 2014", ok:true, why:"Dates are day counts, so adding 90 adds 90 days; the app handles month lengths."},
     {t:"2 October 2014, because 90 days is three months", why:"Three months from 2 July is 2 October, but 90 days is 30 September."},
     {t:"An error, because you can’t add to a date", why:"You can: underneath, the date is a number."},
     {t:"2 July 2104, because 90 is added to the year", why:"Adding a number adds days, not years."}
   ]},
   {id:"t3u2-q29", lesson:"t3u2-l4", level:2, q:"Dates arrive in your workbook as 2 April 2022 where the sender meant 3 April 2026. They were sent as plain day counts. What most likely happened?", options:[
     {t:"Day counts from a 1904-system workbook were read in the 1900 system", ok:true, why:"The two systems are 1,462 days apart (four years and a day). 44653 means 3 April 2026 in the 1904 system but 2 April 2022 in the 1900 system."},
     {t:"Day and month were swapped by the locale", why:"A day/month swap would give a date in the same year. A shift of four years and a day points to the date systems."},
     {t:"The year was typed wrongly in every row", why:"A typo wouldn’t move every date by exactly four years and a day."},
     {t:"The dates were rounded when exported", why:"Rounding doesn’t move dates by years."}
   ]},
   {id:"t3u2-q30", lesson:"t3u2-l4", level:3, q:"Kenji’s spreadsheet reads dates month first. A colleague in a day-first country needs to type 3 May, 14 May and 28 May 2026 into it. How should she type them so all three are stored correctly?", options:[
     {t:"`2026-05-03`, `2026-05-14`, `2026-05-28`", ok:true, why:"Year-month-day has only one reading, so every locale stores the right dates."},
     {t:"`03/05/2026`, `14/05/2026`, `28/05/2026`", why:"In a month-first sheet, the first becomes 5 March and the other two stay as text: a half-wrong column."},
     {t:"The same as above, but in bold", why:"Bold changes the look, not how the date is read."},
     {t:"`03/05/26`, `14/05/26`, `28/05/26`, with two-digit years", why:"A shorter year doesn’t fix the order of day and month."}
   ]},
   {id:"t3u2-q31", lesson:"t3u2-l4", level:2, q:"Mei will share a date column with people in several countries. Which way of writing the dates can be read only one way?", options:[
     {t:"YYYY-MM-DD, such as 2026-04-03", ok:true, why:"Year-month-day (ISO 8601) has only one reading and sorts in time order."},
     {t:"DD/MM/YYYY, such as 03/04/2026", why:"Day-first dates are misread in month-first locales."},
     {t:"MM/DD/YY, such as 04/03/26", why:"Two-digit years and month-first order add confusion."},
     {t:"Whatever her computer shows by default", why:"Defaults differ between computers, which is exactly the problem."}
   ]},
   {id:"t3u2-q32", lesson:"t3u2-l4", level:2, q:"What is the main advantage of separate year, month and day columns?", options:[
     {t:"The parts are plain numbers that no app or locale changes, and partial dates are easy", ok:true, why:"Separate numbers avoid day/month confusion and date-system differences. A missing day can simply be blank."},
     {t:"It makes date arithmetic easier", why:"You need DATE() to rebuild a date before subtracting, so arithmetic is slightly harder."},
     {t:"It saves space in the file", why:"Three columns take more space, not less; the benefit is safety."},
     {t:"Spreadsheets can’t store dates in one column", why:"They can; the issue is how reliably dates survive moves between apps and countries."}
   ]},
   {id:"t3u2-q33", lesson:"t3u2-l4", level:3, q:"Amara types a list of age bands (`1-2`, `3-5`, `6-12`) into a new Excel sheet with default settings. What is likely, and how can she prevent it?", options:[
     {t:"Some become dates; she should format the column as Text first", ok:true, why:"Number-dash-number looks like a date, such as 1 February or 2 January. Text format set beforehand keeps each band as typed."},
     {t:"They become subtraction results (−1, −2, −6); she should add an equals sign", why:"Without an equals sign, nothing is calculated; the risk is date conversion."},
     {t:"Nothing changes; Excel never converts entries with hyphens", why:"Entries such as 1-2 are typical date conversions."},
     {t:"They become text automatically, so no action is needed", why:"With the default General format, Excel guesses, and 1-2 looks like a date."}
   ]},
   {id:"t3u2-q34", lesson:"t3u2-l4", level:2, q:"Priya sends a list of gene names to a colleague who uses Google Sheets. Is it safe for the colleague to paste it into a new sheet?", options:[
     {t:"No: in the 2021 tests Google Sheets turned gene names into dates; format the column as text first", ok:true, why:"Abeysooriya and colleagues found Excel and Google Sheets converted gene names whether the data was opened, pasted or typed. Text format set first prevented it."},
     {t:"Yes: only Excel ever converts gene names", why:"The study found Google Sheets converted them too."},
     {t:"Yes: pasting never converts anything", why:"Pasting was one of the three ways that caused conversion."},
     {t:"No, and nothing can prevent it", why:"Formatting the column as text before pasting prevented conversion in the tests."}
   ]},
   {id:"t3u2-q35", lesson:"t3u2-l4", level:2, q:"Kenji switched off some of Excel’s automatic conversions. He sends a file of codes such as `JAN1` to Hana, who uses another app. Is the file now protected?", options:[
     {t:"No: the setting changes only Kenji’s copy of Excel, not the file or Hana’s app", ok:true, why:"The conversions happen when an app reads the data. Hana’s app uses its own settings, so the codes should be stored as text or imported with column types."},
     {t:"Yes: the setting is saved inside the file", why:"It is a setting of Kenji’s Excel, not of the file."},
     {t:"Yes: no app converts codes once Excel stops", why:"Each app decides for itself how to read what it opens."},
     {t:"No, because the setting only works in Excel for the web", why:"The setting is in desktop Excel. The point is that it affects only that copy of Excel."}
   ]},
   {id:"t3u2-q36", lesson:"t3u2-l4", level:3, q:"Mei is typing a family history with dates from 1871 to 1950 into Excel. What problem should she expect, and what is a safe approach?", options:[
     {t:"Dates before 1900 stay as text; record year, month and day as separate numbers", ok:true, why:"Excel can’t store dates before 1900 as real dates, so the column will be mixed. Separate number columns treat every year the same way in every app."},
     {t:"Excel changes all dates before 1900 into the year 1900", why:"It leaves them as text rather than changing them, which makes a mixed column."},
     {t:"There is no problem; Excel handles any date in history", why:"Excel’s date system starts in 1900, so earlier dates aren’t real dates there."},
     {t:"She should type only the years and invent 1 January for every date", why:"Inventing days records more than she knows; separate columns let the day and month be blank when unknown."}
   ]},
   /* ---- Lesson 9 · Keep raw data raw ---- */
   {id:"t3u2-q37", lesson:"t3u2-l5", level:1, q:"What does “keep raw data raw” mean in practice?", options:[
     {t:"Keep the original file untouched and clean a copy, noting each step", ok:true, why:"Ideally the original is read-only and backed up. Then any mistake in cleaning can be found and redone from the original."},
     {t:"Never clean data at all", why:"Cleaning is fine and often needed; it just happens in a copy."},
     {t:"Store data only on paper", why:"Raw data can be digital; the point is not editing the original."},
     {t:"Delete the original once the clean version is ready, to avoid confusion", why:"That removes the only way to check or redo the cleaning."}
   ]},
   {id:"t3u2-q38", lesson:"t3u2-l5", level:2, q:"Lucía keeps adding formulas and a chart to her raw data file “just for a quick look”. What is the risk?", options:[
     {t:"Opening the file often to work in it makes it likely that something gets typed into the data by accident", ok:true, why:"That is Broman and Woo’s reason for keeping the raw file free of calculations: do them in a copy."},
     {t:"Spreadsheets can’t store data and formulas in the same file", why:"They can; the concern is protecting the raw data."},
     {t:"Charts make the file too large to open", why:"Size isn’t the problem; accidental changes are."},
     {t:"Formulas stop working in raw files", why:"They work; the risk is to the data, not the formulas."}
   ]},
   {id:"t3u2-q62", lesson:"t3u2-l5", level:2, q:"B2 holds `YES` (raw) and C2 holds `Yes` (cleaned). Which formula shows that the value was changed?", options:[
     {t:"`=EXACT(B2, C2)`, which gives FALSE", ok:true, why:"EXACT compares every character, capitals included, so it finds the change."},
     {t:"`=B2=C2`, which gives FALSE", why:"An ordinary comparison ignores capitals, so it gives TRUE here and misses the change."},
     {t:"`=LEN(B2)=LEN(C2)`, which gives FALSE", why:"Both have 3 characters, so this gives TRUE and misses the change."},
     {t:"`=COUNTIF(B2, C2)`, which gives 0", why:"COUNTIF also ignores capitals, so it gives 1 and misses the change."}
   ]},
   {id:"t3u2-q63", lesson:"t3u2-l5", level:1, q:"A colleague emails you a spreadsheet they say is already clean. Is it raw data for you?", options:[
     {t:"Yes: save it untouched first, and work on a copy", ok:true, why:"Whatever happened before, this file is your starting point. If your own cleaning goes wrong, you can go back to it."},
     {t:"No: only data you collected yourself is raw", why:"Data you receive is raw for you, too."},
     {t:"No: a cleaned file can be edited directly", why:"Editing it directly leaves you nothing to go back to."},
     {t:"Only if it is a CSV file", why:"The file format doesn’t matter; what matters is keeping an untouched starting copy."}
   ]},
   {id:"t3u2-q64", lesson:"t3u2-l5", level:2, q:"What should a cleaning log record for each step?", options:[
     {t:"The date, what changed, how many rows, and why", ok:true, why:"With these, anyone can check the cleaning, or redo it from the raw file."},
     {t:"Only the final number of rows", why:"That doesn’t say what was done, so nobody could repeat or check it."},
     {t:"Screenshots of the sheet before and after", why:"Pictures can’t easily be compared or repeated. A short written step can."},
     {t:"Nothing, if the steps were simple", why:"Simple steps are the easiest to forget. Write every one down."}
   ]},
   {id:"t3u2-q65", lesson:"t3u2-l5", level:3, q:"Mei saves over `survey.xlsx` every evening as she cleans it. Which habit would protect her data best?", options:[
     {t:"A read-only original, plus numbered working versions such as `survey_v01.xlsx`", ok:true, why:"The original can never be changed by accident, and each version shows where she was on a given day."},
     {t:"Saving more often during the day", why:"Saving more often just overwrites more often. The original is still lost."},
     {t:"Turning on bold for the cells she changed", why:"Formatting isn’t a record, and it doesn’t keep the original values."},
     {t:"Emailing the file to herself once at the end", why:"That keeps only the final version, not the original."}
   ]},
   /* ---- Lesson 10 · Validation rules ---- */
   {id:"t3u2-q39", lesson:"t3u2-l10", level:2, q:"In desktop Excel, which data validation error style refuses an invalid entry outright?", options:[
     {t:"Stop", ok:true, why:"Stop doesn’t allow the entry; Warning asks whether to continue; Information only tells you."},
     {t:"Warning", why:"Warning lets the person choose to keep the value."},
     {t:"Information", why:"Information shows a message but accepts the value."},
     {t:"Input Message", why:"An input message is the help shown when a cell is selected, not an error style."}
   ]},
   {id:"t3u2-q40", lesson:"t3u2-l10", level:3, q:"Oluwaseun added a 1–30 rule to the members column after the data was entered. How can she find values that already break the rule?", options:[
     {t:"Use Circle Invalid Data, or a check column filtered for FALSE", ok:true, why:"Circle Invalid Data is in desktop Excel; LibreOffice calls it Mark Invalid Data. Rules don’t check existing data; these tools find every cell that breaks the rule."},
     {t:"Nothing is needed: a new rule fixes the old values too", why:"Rules never change existing values, and they don’t check them either."},
     {t:"Delete and retype the whole column", why:"Slow and error-prone; marking invalid cells finds just the ones to check."},
     {t:"Sort by color", why:"Invalid values aren’t colored unless you use a marking tool or a check."}
   ]},
   {id:"t3u2-q41", lesson:"t3u2-l10", level:2, q:"A column has a validation rule. Which of these can still put an invalid value into it?", options:[
     {t:"Copying, filling, formulas and macros", ok:true, why:"Validation acts only on typing; these routes get around it. An ordinary paste can even replace the rule."},
     {t:"Only values typed in capital letters", why:"Capital letters have nothing to do with it."},
     {t:"Only values typed on a Mac", why:"Validation works the same on Windows and Mac."},
     {t:"Nothing can get past it", why:"Microsoft’s help says copying, filling, formulas and macros can."}
   ]},
   {id:"t3u2-q66", lesson:"t3u2-l10", level:3, q:"A household of 25 people is unusual but possible in Fatima’s survey. Which error alert suits a rule that questions members above 20?", options:[
     {t:"Warning, so a real large household can still be recorded", ok:true, why:"Warning asks the person to confirm. Stop would refuse a true value and push people to type a wrong one."},
     {t:"Stop, so nobody can type 25", why:"Stop is for values that are always wrong. 25 is possible, so refusing it loses real data."},
     {t:"No rule at all, since rules can’t handle large numbers", why:"Rules handle any range; the question is how strict to be."},
     {t:"A dropdown list of every number from 1 to 30", why:"A dropdown is for categories. A number range rule is simpler and does the job."}
   ]},
   {id:"t3u2-q67", lesson:"t3u2-l10", level:2, q:"Why keep a dropdown list’s allowed values on a separate `lists` sheet?", options:[
     {t:"Editing the list once updates every cell that uses it", ok:true, why:"The rule points at the range, so adding a category means editing one list."},
     {t:"Dropdowns can’t hold more than five items otherwise", why:"Dropdowns can be long. The benefit is one place to edit."},
     {t:"It makes the values case-sensitive", why:"Where the list is kept doesn’t change how values are compared."},
     {t:"It stops pasted values getting in", why:"No rule stops pasted values. The benefit is easier editing."}
   ]},
   {id:"t3u2-q68", lesson:"t3u2-l10", level:2, q:"In Google Sheets, a rule “is between 1 and 30” on a members column accepts 2.5. How can Hana allow only whole numbers?", options:[
     {t:"Use a custom formula: `=AND(C2>=1, C2<=30, C2=INT(C2))`", ok:true, why:"INT drops the decimal part, so `C2=INT(C2)` is TRUE only for whole numbers. AND requires all three tests to be TRUE."},
     {t:"Format the column to show no decimals", why:"Formatting hides the decimal but the value 2.5 is still stored."},
     {t:"Change “between” to “greater than 1”", why:"That still allows 2.5, and it removes the upper limit."},
     {t:"Use a dropdown from a range", why:"A dropdown suits categories. A custom formula is the way to require whole numbers."}
   ]},
   /* ---- Lesson 11 · Exporting a CSV ---- */
   {id:"t3u2-q42", lesson:"t3u2-l11", level:2, q:"A cell holds 0.123456 formatted to show two decimals. You export the sheet to CSV in LibreOffice Calc with default settings. What does the CSV contain for that cell?", options:[
     {t:"0.12", ok:true, why:"“Save cell content as shown” is on by default, so the shown value is written."},
     {t:"0.123456", why:"That would need “Save cell content as shown” to be switched off."},
     {t:"12%", why:"Only if the cell were formatted as a percentage."},
     {t:"Nothing: formatted cells are skipped", why:"Every cell’s value is written, as shown."}
   ]},
   {id:"t3u2-q43", lesson:"t3u2-l11", level:3, q:"Lucía in Spain sends a “CSV” from Excel for Windows. Her colleague’s app puts each whole line into column A. What’s the likely cause and fix?", options:[
     {t:"Excel used semicolons; import with semicolon as the separator", ok:true, why:"Her region uses a decimal comma, so Excel writes semicolons between values. Import dialogs let you choose the separator."},
     {t:"The file was damaged when it was sent and must be made again", why:"The data is fine; it’s separated by a different character."},
     {t:"CSV files made in one country can’t be opened in other countries", why:"They can, once the separator is set correctly."},
     {t:"The colleague needs a newer computer", why:"The issue is the separator setting, not the hardware."}
   ]},
   {id:"t3u2-q44", lesson:"t3u2-l11", level:1, q:"Which encoding should you choose when exporting a CSV that contains names in several languages?", options:[
     {t:"UTF-8", ok:true, why:"UTF-8 can store every writing system and is the web’s standard."},
     {t:"An older region-based encoding", why:"Older region-based encodings can’t store many scripts, so names can be damaged."},
     {t:"Whichever option is first in the list", why:"The first option is often an older encoding. Choose UTF-8 on purpose."},
     {t:"Encoding doesn’t matter for CSV", why:"A CSV is text, so its encoding decides whether names survive."}
   ]},
   {id:"t3u2-q45", lesson:"t3u2-l11", level:3, q:"Priya will share a cleaned dataset with a partner organization. Which package best follows this unit’s advice?", options:[
     {t:"A checked UTF-8 CSV with a dictionary and README; the raw file stays with her", ok:true, why:"Plain text that any program reads, documented codes and formats, and an untouched original."},
     {t:"Her working .xlsx file with color-coded rows and a notes tab", why:"Color isn’t data, and the partner may read the file differently; a CSV plus documentation is clearer."},
     {t:"A CSV only, since tidy data explains itself", why:"Without a dictionary and README, the partner can’t know units, codes, separator or date format."},
     {t:"Screenshots of the spreadsheet in a PDF", why:"Nobody can analyze data from screenshots."}
   ]},
   {id:"t3u2-q69", lesson:"t3u2-l11", level:2, q:"A colleague opens your CSV and the first column name shows as `ï»¿hh_id`. What is the likely cause?", options:[
     {t:"A byte-order mark at the start of a UTF-8 file, read without choosing UTF-8", ok:true, why:"Excel’s CSV UTF-8 adds this invisible marker. Importing the file as UTF-8 makes it disappear."},
     {t:"Someone typed those letters into the header", why:"The characters come from an invisible marker, not from typing."},
     {t:"The file uses semicolons", why:"A separator problem puts whole lines into one column; it doesn’t add letters to the first name."},
     {t:"The header is formatted in bold", why:"CSV files hold no formatting at all."}
   ]},
   {id:"t3u2-q70", lesson:"t3u2-l11", level:2, q:"Lucía’s numbers use a decimal comma (62,5). Which file type avoids a clash between the decimal mark and the separator?", options:[
     {t:"A TSV file, with tabs between values", ok:true, why:"Tabs never appear inside a number, so 62,5 stays one value. Say the separator and decimal mark in the README."},
     {t:"A CSV with commas between values and no quotes", why:"Then 62,5 would be read as two values, 62 and 5."},
     {t:"A CSV saved in bold", why:"CSV files can’t hold formatting, and bold wouldn’t change the separator."},
     {t:"Any file type, because programs know which comma is which", why:"Programs can’t tell a decimal comma from a separator comma without quotes or another separator."}
   ]}
  ]
});

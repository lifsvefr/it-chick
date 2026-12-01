/* Track 1 · Unit 9 · Spreadsheets from scratch */
ICA.addUnit({id:"t1u9", track:"t1", n:9, title:"Spreadsheets from scratch", icon:"📊",
  apps:{ms:"Excel", google:"Google Sheets", libre:"LibreOffice Calc", apple:"Numbers"},
  blurb:"How a spreadsheet really thinks, from the first tap. You learn what a cell holds, how formulas and references work when you copy them, and the functions people use every day. Then you keep data tidy enough to sort and filter safely, chart it honestly and share it without losing anything. Almost everything works on a phone, in the Formula Lab and the free Google Sheets or Excel app.",
  goals:[
    "Find your way around a spreadsheet on a phone or a computer: cells, addresses, ranges and the formula bar",
    "Write formulas that follow the order of operations, and use relative, absolute and mixed references so that copies stay correct",
    "Tell numbers, text, dates and blanks apart, and keep codes such as phone numbers and postal codes from being changed",
    "Use SUM, AVERAGE, COUNT, COUNTA, MIN, MAX, ROUND, IF, COUNTIF, SUMIF, XLOOKUP and VLOOKUP, and read the error values they produce",
    "Organize data as a tidy table, then sort, filter, freeze headers and add data validation without scrambling rows",
    "Choose a chart that answers the question honestly, and share data as CSV or as a live sheet without losing anything"
  ],
  read:[
    {book:"wss",
      where:"Chapter 9, “Working with Spreadsheets”, Sections 9.1–9.8 (Excel in 9.1–9.4, Google Sheets in 9.5–9.8)",
      note:"The book’s basic spreadsheet chapter, with screenshots of both apps. Menus have moved a little since 2023; the lessons say where."
    },
    {book:"wss",
      where:"Chapter 10, “Advanced Excel Formulas, Functions, and Techniques”, Section 10.2 “More About Formulas”, Section 10.3 “Using Arithmetic, Statistical, and Logical Functions” and Section 10.5 “Auditing Formulas and Fixing Errors”",
      note:"References, order of operations, IF, COUNTIF and SUMIF, and the error values."
    },
    {book:"wss",
      where:"Chapter 11, “Advanced Excel Spreadsheets: Statistical and Data Analysis”, Section 11.1 “Understanding Data, Data Validation, and Data Tables” and Section 11.5 “Data Analysis Charts”",
      note:"Data validation, filtering, and choosing charts, including a short piece on misleading graphs."
    }
  ],
  lessons:[
    {id:"t1u9-l1", title:"Cells, addresses and first moves", minutes:70,
      hook:{
        q:"Cell B2 of a sheet shows 3.5. Can you be sure that B2 holds the number 3.5?",
        options:[
          "Yes: a cell always shows exactly what it holds",
          "No: the cell may hold more decimals, or a calculation, and show only part of it",
          "Only if the app is Excel",
          "Only if the number is on the left of the cell"
        ],
        answer:1,
        reveal:"**No.** A cell can hold 3.456 and show 3.5, because it is set to show one decimal place. It can also hold a calculation and show only the answer. The **formula bar** always shows what the cell really holds. This lesson covers the parts of a spreadsheet, how to write a cell’s address, and your first moves on a phone or a computer."
      },
      goals:[
        "Name the parts of a spreadsheet: workbook, worksheet, cell, cell reference and range",
        "Write a cell’s address and a range, and count the cells in a range",
        "Select, type, change, empty and undo on a phone or a computer",
        "Use the formula bar to see what a cell really holds, and open the Formula Lab"
      ],
      learn:[
        {h:"A grid that calculates",
          body:[
            {
              lead:"A spreadsheet is squared paper where every square can hold a value, or a small calculation that updates itself when the values change."
            },
            "**Time for this lesson:** about 20 minutes of reading and about 50 minutes of practice. The practice is three Your turn tasks, the Try questions, the check questions and the Apply tasks. Everything **works on a phone**. The times in this unit allow for typing on a phone, which is slower than on a keyboard.",
            "This unit teaches spreadsheets from the first tap. Each lesson has short **Your turn** tasks. You do most of them in the **Formula Lab**, a practice spreadsheet inside this app that checks your work. You do the others in a real spreadsheet app on your phone or computer.",
            "A [[spreadsheet]] app (Microsoft Excel, Google Sheets, LibreOffice Calc and Apple Numbers are the common ones) stores information in a grid. People use spreadsheets for household budgets, class scores, a bakery’s price list, a sports club’s membership, research data and much more.",
            {h:"Words you will see"},
            "The words are the same in every app:",
            {
              table:[
                ["Word", "What it means"],
                ["[[workbook|Workbook]]", "The whole file. In Google Sheets it’s called a spreadsheet; in Numbers, a spreadsheet document."],
                [
                  "[[worksheet|Worksheet]] (sheet)",
                  "One page of the grid, shown as a tab at the bottom (or the top in Numbers). A workbook can hold many."
                ],
                ["[[cell|Cell]]", "One box of the grid, where a column meets a row."],
                ["[[cell-reference|Cell reference]]", "A cell’s address: column letter then row number, such as `B2`."],
                ["[[range|Range]]", "A rectangular block of cells, written first cell, colon, last cell: `A2:A4` or `B2:D10`."]
              ]
            },
            "Columns have letters (A, B, … Z, then AA, AB …) and rows have numbers. Where a column meets a row, there is a cell.",
            {
              fig:'<svg viewBox="0 0 340 300"><rect class="d-panel" x="10" y="10" width="48" height="28" rx="4" stroke-width="1.5"/><text x="34" y="29" text-anchor="middle">B2</text><rect class="d-panel" x="64" y="10" width="266" height="28" rx="4" stroke-width="1.5"/><text x="74" y="29">2026-03-02</text><text class="s" x="34" y="54" text-anchor="middle">name box</text><text class="s" x="197" y="54" text-anchor="middle">formula bar: what the cell holds</text><rect class="d-panel" x="10" y="64" width="26" height="24" stroke-width="1"/><rect class="d-panel" x="36" y="64" width="90" height="24" stroke-width="1"/><rect class="d-panel" x="126" y="64" width="102" height="24" stroke-width="1"/><rect class="d-panel" x="228" y="64" width="102" height="24" stroke-width="1"/><text x="81" y="81" text-anchor="middle">A</text><text x="177" y="81" text-anchor="middle">B</text><text x="279" y="81" text-anchor="middle">C</text><rect class="d-panel" x="10" y="88" width="26" height="112" stroke-width="1"/><text x="23" y="107" text-anchor="middle">1</text><text x="23" y="135" text-anchor="middle">2</text><text x="23" y="163" text-anchor="middle">3</text><text x="23" y="191" text-anchor="middle">4</text><rect class="d-soft" x="36" y="88" width="294" height="112" stroke-width="1"/><path class="d-soft" d="M36,116 L330,116 M36,144 L330,144 M36,172 L330,172 M126,88 L126,200 M228,88 L228,200" stroke-width="1"/><rect class="d-lup" x="36" y="116" width="90" height="84" stroke-width="2"/><rect class="d-rose" x="126" y="116" width="102" height="28" stroke-width="2.5"/><text x="42" y="107">Book</text><text x="134" y="107">Borrowed</text><text x="236" y="107">Returned</text><text x="42" y="135">Atlas</text><text x="222" y="135" text-anchor="end">2026-03-02</text><text x="324" y="135" text-anchor="end">2026-03-23</text><text x="42" y="163">Poems</text><text x="222" y="163" text-anchor="end">2026-03-05</text><text x="324" y="163" text-anchor="end">2026-03-19</text><text x="42" y="191">Recipes</text><text x="222" y="191" text-anchor="end">2026-03-09</text><text x="324" y="191" text-anchor="end">2026-03-30</text><rect class="d-rose" x="10" y="214" width="16" height="14" stroke-width="2"/><text x="34" y="226">cell B2: column B, row 2</text><rect class="d-lup" x="10" y="238" width="16" height="14" stroke-width="2"/><text x="34" y="250">range A2:A4: a block of three cells</text><text class="s" x="10" y="274">Text lines up on the left;</text><text class="s" x="10" y="290">dates and numbers line up on the right.</text></svg>',
              alt:"A small spreadsheet. At the top, the name box shows B2 and the formula bar shows 2026-03-02. Below, a grid with column letters A, B, C and row numbers 1 to 4. Row 1 has the headings Book, Borrowed, Returned. Rows 2 to 4 list Atlas, Poems and Recipes with borrowed and returned dates. Cell B2 is outlined in rose; the range A2 to A4 is shaded lupine. A note says text lines up on the left and dates and numbers line up on the right.",
              cap:"A library-loan sheet. Each cell has an address: its column letter, then its row number."
            },
            {
              tip:"Numbers works a little differently: each sheet can hold several separate tables floating on a canvas, and each table has its own A1. A reference to another table looks like `Table 2::B2`."
            }
          ]
        },
        {h:"Addresses and ranges",
          body:[
            "A [[cell-reference|cell reference]] is a cell’s address: the column letter first, then the row number. `B2` is column B, row 2. `C4` is column C, row 4. There is no space between the letter and the number.",
            "A [[range]] is a rectangular block of cells. You write the first cell (top left), a colon, and the last cell (bottom right). `A2:A4` means A2, A3 and A4. `B2:C3` means four cells: B2, C2, B3 and C3.",
            {
              ex:"How many cells are in A2:C4?\n\nColumns: A, B, C   →  3 columns\nRows:    2, 3, 4   →  3 rows\nCells:   3 × 3     =  9",
              label:"Worked example: counting the cells in a range",
              mono:true
            },
            "Count both ends. From row 2 to row 4 is 3 rows (2, 3 and 4), not 4 − 2 = 2.",
            {h:"Your turn 1 · works anywhere · about 3 minutes"},
            "Work these out on paper or in your head. (a) How many cells are in `B2:B7`? (b) How many are in `A1:D2`? The answers are at the start of the next part, after two Try questions."
          ]
        },
        {h:"First moves on a phone or a computer",
          body:[
            "**Answers to Your turn 1:** (a) 6 cells: one column, rows 2 to 7. (b) 8 cells: 4 columns (A to D) × 2 rows.",
            "Now open a real spreadsheet. On a phone, the free **Google Sheets** app is the easiest start; you need a Google account. The free **Microsoft Excel** app also works, with a free Microsoft account. On a computer, type `sheets.new` (Google Sheets) or `excel.new` (Excel for the web) in your browser’s address bar, or use LibreOffice Calc or Numbers.",
            {
              table:[
                ["What you want", "Phone (Google Sheets app)", "Computer"],
                ["Select a cell", "Tap it", "Click it"],
                ["Type into an empty cell", "Tap it, type, then tap ✓ or the Enter key", "Click it, type, press Enter"],
                ["Change part of what a cell holds", "Double-tap it, then move the cursor", "Double-click it, then move the cursor"],
                ["Empty a cell", "Tap it, tap it again, and choose Delete (some versions say Clear)", "Click it and press Delete"],
                [
                  "Select a range",
                  "Tap the first cell, then drag the blue dot at its corner",
                  "Drag across the cells, or click the first and Shift + click the last"
                ],
                ["Undo a mistake", "Tap the Undo arrow at the top", "[[kbd:Ctrl]] + [[kbd:Z]] ([[kbd:Cmd]] + [[kbd:Z]] on a Mac)"],
                ["Make a column wider", "Tap the column letter, then drag its edge", "Drag the line between two column letters"]
              ]
            },
            "Menu names change a little between app versions and phone makers. If you can’t find a word from this table, tap the cell again to open its menu, or look for an icon that means the same thing.",
            {
              warn:"Typing into a selected cell **replaces** everything in it. To change only part, double-tap (or double-click) first. If you replace something by mistake, Undo right away."
            },
            {h:"Your turn 2 · works on a phone · about 10 minutes"},
            {
              ol:[
                "Open Google Sheets (or Excel) and make a new, blank spreadsheet.",
                "In A1 type `Thing` and in B1 type `Cost`. In A2, A3 and A4 type `Seeds`, `Soil` and `Tools`. In B2, B3 and B4 type `12`, `30` and `18`.",
                "Select the range `B2:B4`. Many apps then show a quick total at the bottom of the screen, such as **Sum: 60**. If yours doesn’t, skip this step.",
                "Change B3 from 30 to 35. The quick total changes to **65**.",
                "Undo once. B3 holds 30 again.",
                "Make column A wider, then check that every word fits."
              ]
            },
            "Keep this sheet. You use it again in the next lesson."
          ]
        },
        {h:"What a cell shows, and what it holds",
          body:[
            "Above the grid, most apps have two small boxes. The **name box** shows the address of the selected cell. The [[formula-bar|formula bar]] shows what the cell really holds. On a phone, the formula bar is the box where you type, near the top or the bottom of the screen.",
            "What a cell **shows** is not always what it **holds**. A cell can hold 3.456 but show 3.5, because it is set to show one decimal place. A cell can also hold a calculation, such as `=B2+B3+B4`, and show only its answer, 60. The formula bar shows the real contents.",
            {
              ex:"Cell B5 shows:      60\nFormula bar shows:  =B2+B3+B4\n\nB5 holds a calculation.\nThe cell shows its answer.",
              label:"Worked example: what a cell shows and what it holds",
              mono:true
            },
            {key:"The cell shows a result. The formula bar shows what the cell really holds. Check the formula bar whenever a number surprises you."},
            "This is the most useful habit in this unit. Lessons 5 and 6 show several ways a cell can look like one thing and hold another."
          ]
        },
        {h:"Meet the Formula Lab",
          body:[
            "The **Formula Lab** is a small practice spreadsheet inside this app. It works on a phone, needs no account and checks your work. Here is how to use it:",
            {
              ol:[
                "Tap a **Practice in the Formula Lab** link. A challenge opens with a small sheet. The gold cell is where your answer goes.",
                "Type in the box marked **fx**. It is the lab’s formula bar. You can type a cell’s address, or **tap a cell** in the sheet to add its address.",
                'Under the box is a row of symbol keys, such as `=` `(` `)` `:` `,` `$` `"` and `+` `-` `*` `/`. They are easier than your phone keyboard’s symbol pages. The ⌫ key deletes one character.',
                "Tap **Check**. The gold cell shows what your entry gives. A green message means you solved the challenge. Otherwise the lab says what your entry gave and what may be wrong.",
                "To come back to the lesson, use your browser’s **Back** button."
              ]
            },
            "You can also use any challenge as a **practice sheet**: type anything, tap Check and see what it gives. A “Not quite yet” message only means that it isn’t that challenge’s answer. A ✓ you have earned stays, whatever you type there later.",
            {h:"Your turn 3 · works on a phone · about 5 minutes"},
            "Open the challenge below. Its sheet has the same costs as yours: Seeds 12, Soil 30, Tools 18, in B2 to B4.",
            {lab:"fl-add", t:"Your turn 3: open “Your first formula” as a practice sheet"},
            {
              ol:[
                "Tap the `=` key, then tap cell **B3**. The box now says `=B3`.",
                "Tap **Check**. The gold cell B5 shows **30.00**, the value in B3 (this column shows costs with two decimal places). The lab says “Not quite yet”, because this challenge wants a total. That’s fine for now.",
                "Delete what is in the box. Type `=A3` and tap Check. B5 shows **Soil**.",
                "Now try `=B4`. Say what you expect to see before you tap Check."
              ]
            },
            "An `=` followed by an address tells the spreadsheet: show what is in that cell. It is the simplest possible formula. The next lesson builds real calculations from it, and you solve this challenge there."
          ]
        },
        {h:"Common misconceptions",
          body:[
            {
              list:[
                "**“C4 means row C, column 4.”** The letter is always the column, and the number is the row.",
                "**“A2:A4 is two cells.”** A range includes both ends and everything between them: here, three cells.",
                "**“What I see in a cell is what it holds.”** The look can hide decimals or a calculation. Check the formula bar.",
                "**“If I type over a cell by mistake, it’s gone.”** Undo brings it back, if you notice soon. For older mistakes, use the file’s version history ({{version-history}} in Unit 2)."
              ]
            }
          ]
        }
      ],
      try:[
        {id:"t1u9-l1-x9", after:1, type:"number", q:"How many cells are in the range `A3:C7`?", answer:15, tol:0, unit:"cells",
          why:"Columns A, B and C are 3 columns. Rows 3, 4, 5, 6 and 7 are 5 rows. A range is a rectangle, so multiply: 3 × 5 = **15** cells.",
          wrongs:[
            {v:8, tol:0, why:"That adds the columns and the rows (3 + 5). A range is a rectangle, so multiply them: 3 × 5 = 15."},
            {v:12, tol:0, why:"That uses 4 rows (7 − 3). Count both ends: rows 3, 4, 5, 6 and 7 are 5 rows, so 3 × 5 = 15."},
            {v:10, tol:0, why:"That uses 2 columns (C − A). Count both ends: A, B and C are 3 columns, so 3 × 5 = 15."}
          ],
          hint2:"Count the columns from A to C and the rows from 3 to 7, including both ends. Then multiply."
        },
        {id:"t1u9-l1-x10", after:1, type:"mcq",
          q:"Hana wants to point at the costs in column B, from row 2 down to row 6. How does she write that range?",
          options:[
            {t:"`B2:B6`", ok:true, why:"Right. First cell, colon, last cell. It includes B2, B3, B4, B5 and B6."},
            {t:"`B2-B6`", why:"A minus sign means subtract. A spreadsheet would read this as B2 minus B6. A range needs a colon."},
            {t:"`2B:6B`", why:"An address always starts with the column letter, then the row number: B2, not 2B."},
            {t:"`B2,B6`", why:"A comma lists separate cells, so this means only B2 and B6, not the cells between them. A range uses a colon."}
          ]
        },
        {id:"t1u9-l1-x11", after:3, type:"match", q:"Match each word with what it means.",
          pairs:[
            ["Workbook", "The whole spreadsheet file", "A workbook is the file. Google Sheets calls it a spreadsheet."],
            ["Worksheet", "One page of the file, shown as a tab", "A workbook can hold several worksheets (sheets), each with its own tab."],
            ["Cell", "One box where a column meets a row", "Each cell holds one value or one formula."],
            ["Range", "A rectangular block of cells, such as A2:C4", "A range is written as first cell, colon, last cell."],
            [
              "Formula bar",
              "The box that shows what the selected cell really holds",
              "The cell may show a rounded number or an answer; the formula bar shows the real contents."
            ]
          ]
        },
        {id:"t1u9-l1-x12", after:3, type:"mcq",
          q:"Cell B5 shows 60. When Kenji taps it, the formula bar shows `=B2+B3+B4`. What does B5 hold?",
          options:[
            {t:"A calculation that adds B2, B3 and B4; 60 is its answer", ok:true,
              why:"Right. The formula bar shows the calculation. The cell shows its result."
            },
            {t:"The number 60, which someone typed in", why:"Then the formula bar would show 60. It shows a calculation instead."},
            {t:"The text “=B2+B3+B4”", why:"If it were text, the cell would show those characters, not 60."},
            {t:"Three numbers stored in one cell", why:"A cell holds one thing. Here it holds one calculation that uses three other cells."}
          ]
        }
      ],
      apply:{
        intro:"Set up the spreadsheet app you will use for this unit, and practice the first moves until they feel easy. Everything here **works on a phone**. A computer helps later in the unit, for a few tasks with files.",
        tasks:[
          {t:"Make a practice sheet (works on a phone, about 10 minutes)",
            app:{
              google:[
                "**Phone:** install the free **Google Sheets** app if you don’t have it. Open it, tap **+** and choose **New spreadsheet**.",
                "**Computer:** type `sheets.new` in your browser’s address bar (or go to sheets.google.com and choose **Blank spreadsheet**).",
                "Type a short list of your own with a header row: for example `Day` and `Minutes walked` in A1 and B1, and five days below.",
                "Select the five numbers and read the quick total at the bottom of the screen, if your app shows one.",
                "Give the file a name, such as `Practice`. On a computer, click “Untitled spreadsheet” at the top. In the phone app, look for **Rename** in the file’s menu. Google Sheets saves by itself."
              ],
              ms:[
                "**Phone:** install the free **Microsoft Excel** app (or use the Microsoft 365 app), sign in with a free Microsoft account and create a **Blank workbook**.",
                "**Computer:** type `excel.new` in your browser’s address bar, or go to office.com, sign in and choose Excel, then **Blank workbook**. In desktop Excel: **File → New → Blank workbook**.",
                "Type a short list of your own with a header row: for example `Day` and `Minutes walked` in A1 and B1, and five days below.",
                "Select the five numbers and read the quick total at the bottom of the screen, if your app shows one.",
                "Name the file, such as `Practice`. Excel for the web and the phone app save to OneDrive by themselves."
              ],
              libre:[
                "Open LibreOffice and choose **Calc Spreadsheet**.",
                "Type a short list of your own with a header row: for example `Day` and `Minutes walked` in A1 and B1, and five days below.",
                "Select the five numbers. The status bar at the bottom of the window shows their sum.",
                "Choose **File → Save As**, name the file `Practice` and keep the .ods type."
              ],
              apple:[
                "Open **Numbers** (free on iPhone, iPad and Mac) and start a **Blank** spreadsheet.",
                "Type a header row, for example `Day` and `Minutes walked`, and five days below it.",
                "Select the five numbers. On a Mac, Numbers shows their sum at the bottom of the window.",
                "Give the file a name, such as `Practice`."
              ]
            }
          },
          {t:"Practice the first moves (works on a phone, about 10 minutes)",
            app:{
              all:[
                "Type over one of your numbers, then **Undo**. The old number comes back.",
                "Change one digit of a number without retyping it: double-tap (or double-click) the cell, move the cursor, change the digit and confirm.",
                "Empty a cell, then Undo.",
                "Select a range of 2 columns and 3 rows. Count its cells (6).",
                "Make column B wider, then narrower again."
              ]
            },
            write:"Which move was hardest on your device? Write down how you did it, in your own words."
          }
        ],
        proof:"A named practice sheet with a header row and five numbers, and each first move done at least once: select, type, change, empty, undo and widen."
      },
      read:[
        {book:"wss",
          where:"Chapter 9, Section 9.1 “Microsoft Excel Basics” and Section 9.5 “Google Sheets Basics”",
          note:"Screenshots from 2023: menus have moved a little since then."
        }
      ]
    },
    {id:"t1u9-l2", title:"Your first formulas", minutes:80,
      hook:{
        q:"You type 2+2 into an empty spreadsheet cell and press Enter. What does the cell show?",
        options:["4", "2+2", "An error message", "22"],
        answer:1,
        reveal:"**2+2.** Without an equals sign at the start, the app treats what you typed as plain text, not a calculation. Type `=2+2` and you get 4. This lesson starts there. Then it shows the order calculations follow, and how a formula that points at cells updates by itself when those cells change."
      },
      goals:[
        "Write formulas that start with = and use the operators + - * / and ^",
        "Point formulas at cells, so the results update when the numbers change",
        "Predict a result with the order of operations, and use parentheses to change it",
        "Calculate with percentages, which a spreadsheet stores as decimals"
      ],
      learn:[
        {h:"Every formula starts with =",
          body:[
            {lead:"A formula is an instruction you leave in a cell: “work this out, and keep it up to date.”"},
            "**Time for this lesson:** about 15 minutes of reading and about 65 minutes of practice. The practice is five Your turn tasks, the Try questions, the check questions and the Apply task. Everything **works on a phone**.",
            "A [[formula]] begins with an equals sign. Without it, the app stores what you typed as text or a number. With it, the app calculates and shows the **result** in the cell. The formula bar keeps showing the **instruction**.",
            {h:"The operators"},
            "Formulas use [[operator|operators]], the symbols for each kind of calculation:",
            {
              table:[
                ["Operator", "Meaning", "Example", "Result"],
                ["`+`  `-`", "add, subtract", "`=10-4`", "6"],
                ["`*`", "multiply", "`=3*2.5`", "7.5"],
                ["`/`", "divide", "`=12/4`", "3"],
                ["`^`", "to the power of", "`=2^3` (2 × 2 × 2)", "8"],
                ["`%`", "percent (divides by 100)", "`=200*10%`", "20"]
              ]
            },
            "The multiplication sign is `*` (an asterisk), not × or x. Division is `/`, not ÷. In the Formula Lab, `*` and `/` are on the symbol row. For `^` and `%`, use your phone keyboard’s symbol page (tap **?123** or **123**)."
          ]
        },
        {h:"Point at cells, don’t retype numbers",
          body:[
            "You could type `=12+30+18` to add the garden costs from Lesson 1. But `=B2+B3+B4` is better: it adds **whatever is in** those cells. Change a cost, and the total updates by itself.",
            {
              ex:"B2  12           (Seeds)\nB3  30           (Soil)\nB4  18           (Tools)\nB5  =B2+B3+B4    →  60\n\nChange B3 to 35:\nB5 now shows 65. Nobody retyped it.",
              label:"Worked example: a total that updates itself",
              mono:true
            },
            "To build a formula by pointing, type `=`, tap (or click) the first cell, type the operator, tap the next cell, and confirm. The app writes the [[cell-reference|references]] for you. Many apps also color each reference and outline its cell in the same color, so you can see what the formula uses.",
            {key:"Put each input in its own cell once. Formulas refer to it; they don’t repeat it."},
            "A number typed inside a formula is called **hard-coded**. A tax rate hard-coded into fifty formulas is a trap: when the rate changes, you have to find and fix all fifty. Put the rate in one labeled cell instead, and point the formulas at that cell. (Lesson 3 shows how to keep such a pointer fixed when you copy a formula.)",
            {h:"Your turn 1 · works on a phone · about 5 minutes"},
            "Open “Your first formula” again, and this time solve it. Tap `=`, tap **B2**, tap `+`, tap **B3**, tap `+`, tap **B4**, then **Check**. You should see **60.00** in B5 and a green message.",
            {lab:"fl-add", t:"Your turn 1: add the three costs in B5"},
            "Then type `=12+30+18` and tap Check. The answer is 60 again, but the lab doesn’t accept it. It tried your formula on a hidden copy with different costs, and a typed-in number didn’t follow. Read its message.",
            {h:"Your turn 2 · works on a phone · about 3 minutes"},
            "A bakery sold 18 rye loaves at 4.50 each. In D2, multiply the price by the number sold. Expected: **81.00**.",
            {lab:"fl-mult", t:"Your turn 2: multiply two cells"}
          ]
        },
        {h:"Order of operations",
          body:[
            "When a formula has several operators, the app doesn’t just work from left to right. It follows an order, like the one taught in school math (some people remember it as PEMDAS or BODMAS):",
            {
              ol:[
                "**Parentheses** ( ) first, the innermost first",
                "**Powers** `^`",
                "**Multiply and divide** `*` `/`, from left to right",
                "**Add and subtract** `+` `-`, from left to right"
              ]
            },
            "Excel’s full list has a few more steps. Percent `%` comes just before powers, and a minus sign in front of a number, as in `-1`, comes even earlier. Comparisons come last; Lesson 7 uses them.",
            "Microsoft’s own example: `=5+2*3` is **11** (multiply first), but `=(5+2)*3` is **21**.",
            "The classic mistake is the average:",
            {
              ex:"Scores: A2 = 70, B2 = 80, C2 = 90\n\n=A2+B2+C2/3    →  70 + 80 + (90 ÷ 3) = 180\n=(A2+B2+C2)/3  →  240 ÷ 3 = 80",
              label:"Worked example: parentheses change the answer",
              mono:true
            },
            "The first formula divides only C2 by 3. Nothing warns you; 180 just looks like a big average. When you aren’t sure, add parentheses: they never hurt, and they make your intention clear to the next reader.",
            {h:"Your turn 3 · works on a phone · about 6 minutes"},
            "Open the practice sheet below (B2 = 12, B3 = 30). For each formula, write down what you expect **before** you tap Check. Then type it and check. (a) `=B2+B3*2` (b) `=(B2+B3)*2` (c) `=B3/B2+1`. The gold cell shows two decimal places (72 appears as 72.00), and the lab’s message gives the plain number.",
            {lab:"fl-add", t:"Your turn 3: predict, then check, on the practice sheet"},
            "The answers and the working are at the start of the next part, after two Try questions.",
            {h:"Your turn 4 · works on a phone · about 5 minutes"},
            "Hana buys 4 concert tickets. Each costs the price **plus** a booking fee. Write one formula for the total. Expected: **54**. (The lab’s messages call parentheses “brackets”.)",
            {lab:"fl-order", t:"Your turn 4: use parentheses so the addition happens first"}
          ]
        },
        {h:"Percentages",
          body:[
            "**Answers to Your turn 3:** (a) **72**: multiply first, 30 × 2 = 60, then 12 + 60. (b) **84**: the parentheses come first, 12 + 30 = 42, then 42 × 2. (c) **3.5**: divide first, 30 ÷ 12 = 2.5, then 2.5 + 1.",
            "A percent is a number out of 100. A spreadsheet stores 15% as **0.15**. The cell can show it as 15%, but every calculation uses 0.15. (Lesson 6 explains how the look of a cell and its value can differ.)",
            {
              ex:"Price 80. Discount 15% (stored as 0.15).\n\nDiscount amount:  =80*0.15      →  12\nSale price:       =80-80*0.15   →  68\nThe same, shorter: =80*(1-0.15) →  68\n\nIn a sheet, use the cells: =B2*(1-B3)",
              label:"Worked example: 15% off",
              mono:true
            },
            "Paying 85% of the price is the same as taking 15% off, so `B2*(1-B3)` works. The parentheses make the subtraction happen first.",
            {
              tip:"Percent change follows the same rule: `=(B2-A2)/A2` gives the change from A2 to B2 as a fraction (format it as Percent). Without the parentheses, `=B2-A2/A2` is B2 minus 1."
            },
            {h:"Your turn 5 · works on a phone · about 5 minutes"},
            "A jacket costs 80, and the discount in B3 shows 15%. In B4, work out the sale price with the cells. Expected: **68.00**. If you also divide by 100, the lab explains why that is one step too many.",
            {lab:"fl-pct", t:"Your turn 5: take off a percentage"}
          ]
        },
        {h:"Common misconceptions",
          body:[
            {
              list:[
                "**“Spreadsheets calculate left to right.”** They multiply and divide before they add and subtract. Use parentheses to be sure.",
                "**“No error message means the formula is right.”** A missing pair of parentheses gives a wrong number, not an error. Check one result by hand.",
                "**“Typing numbers into formulas is faster.”** It is, once. Inputs in their own cells are faster every time something changes.",
                "**“A cell showing 15% holds the number 15.”** It holds 0.15. Don’t divide by 100 again."
              ]
            }
          ]
        }
      ],
      try:[
        {id:"t1u9-l2-x9", after:1, type:"number",
          q:"In the garden sheet, B2 = 12, B3 = 30 and B4 = 18, and B5 holds `=B2+B3+B4`. Sione changes B4 to 25. What does B5 show now?",
          answer:67,
          tol:0,
          unit:"",
          why:"The formula adds whatever is in the three cells now: 12 + 30 + 25 = **67**. Nobody has to retype it.",
          wrongs:[
            {v:60, tol:0, why:"60 was the old total. A formula that points at cells recalculates when a cell changes: 12 + 30 + 25 = 67."},
            {v:25, tol:0, why:"25 is the new value of B4 alone. B5 adds all three cells: 12 + 30 + 25 = 67."}
          ]
        },
        {id:"t1u9-l2-x11", after:1, type:"mcq",
          q:"Fatima’s sheet has an exchange rate in E1 and amounts in column B. Which formula in C2 will still be right after she updates E1?",
          options:[
            {t:"`=B2*E1`", ok:true, why:"Right. It points at the rate cell, so it uses whatever rate E1 holds."},
            {t:"`=B2*0.92`", why:"The rate is typed into the formula (hard-coded). When E1 changes, this formula doesn’t notice."},
            {t:'`=B2*"E1"`', why:"Quotes turn E1 into the letters E and 1, not the cell. The app can’t multiply by text, so this gives an error."},
            {t:"`B2*E1`", why:"Without the = at the start, the app stores this as text and doesn’t calculate."}
          ]
        },
        {id:"t1u9-l2-x1", after:2, type:"order",
          q:"Put the steps in the order a spreadsheet uses to calculate `=(10+2)*3-8/4`.",
          items:[
            {t:"Parentheses: 10 + 2 = 12", why:"Anything in parentheses is calculated first."},
            {t:"Multiply: 12 × 3 = 36", why:"Multiplication and division come next, working left to right, so 12 × 3 is done before 8 ÷ 4."},
            {t:"Divide: 8 ÷ 4 = 2", why:"Still at the multiply-and-divide level, next from the left."},
            {t:"Subtract: 36 − 2 = 34", why:"Addition and subtraction come last. The result is 34."}
          ]
        },
        {id:"t1u9-l2-x2", after:2, type:"number",
          q:"Fatima wants the average of three scores: A2 = 70, B2 = 80, C2 = 90. She types `=A2+B2+C2/3`. What does the cell actually show?",
          answer:180,
          tol:0,
          unit:"",
          why:"Division happens before addition, so only C2 is divided: 70 + 80 + 90 ÷ 3 = 70 + 80 + 30 = **180**. The formula she needs is `=(A2+B2+C2)/3`, which gives 80, or simply `=AVERAGE(A2:C2)`.",
          wrongs:[
            {v:80, tol:0,
              why:"80 is the real average, and what she meant. But without parentheses the app divides only C2 by 3, giving 70 + 80 + 30 = 180."
            },
            {v:240, tol:0, why:"240 is the sum of all three. The formula does divide something: C2 by 3, so the result is 70 + 80 + 30 = 180."},
            {v:50, tol:0, why:"That would be dividing the first two only. Precedence applies to the operator right next to the division: C2/3."}
          ],
          hint2:"Which part of the formula does the / apply to?"
        },
        {id:"t1u9-l2-x10", after:3, type:"number",
          q:"B2 holds a price of 40. B3 shows a discount of 25%, so it holds 0.25. What does `=B2*(1-B3)` give?",
          answer:30,
          tol:0.001,
          unit:"",
          why:"The parentheses come first: 1 − 0.25 = 0.75. Then 40 × 0.75 = **30**. That is the price after 25% off.",
          wrongs:[
            {v:10, tol:0.001,
              why:"10 is the discount amount, `=B2*B3`. The formula multiplies by (1 − 0.25), which gives the price after the discount: 30."
            },
            {v:39.75, tol:0.001, why:"That subtracts 0.25 from 40. The formula multiplies 40 by (1 − 0.25) = 0.75, which gives 30."},
            {v:50, tol:0.001, why:"That adds 25% (40 × 1.25). The formula has a minus sign: 40 × (1 − 0.25) = 30."}
          ],
          hint2:"Work out the parentheses first: 1 − 0.25."
        }
      ],
      apply:{
        intro:"Turn your practice sheet from Lesson 1 into a small model that updates itself. This task **works on a phone**.",
        tasks:[
          {t:"Formulas that point at cells (works on a phone, about 15 minutes)",
            app:{
              all:[
                "Open your practice sheet (or type `Thing`/`Cost` with Seeds 12, Soil 30, Tools 18 in A1:B4).",
                "In A5 type `Total`. In B5 build `=B2+B3+B4` by pointing: type `=`, tap or click B2, type `+`, and so on. Expected: **60**.",
                "In A7 type `Discount` and in B7 type `10%`. In A8 type `After discount`. In B8 type `=B5*(1-B7)`. Expected: **54**.",
                "Change B3 from 30 to 40. Expected: B5 shows **70** and B8 shows **63**.",
                "Change B7 to `20%`. Expected: B8 shows **56**.",
                "Tap B8 and read its formula in the formula bar."
              ]
            },
            write:"Which cells did you change, and which results changed by themselves?"
          }
        ],
        proof:"A sheet with a total and a discounted total that both update when you change a cost or the discount."
      },
      read:[
        {book:"wss",
          where:"Chapter 9, Section 9.3 “Calculations and Basic Formulas in Microsoft Excel” and Section 9.7 “Calculations and Basic Formulas in Google Sheets”"
        }
      ]
    },
    {id:"t1u9-l7", title:"Copying formulas: relative and absolute references", minutes:105,
      hook:{
        q:"D2 holds `=B2*C2`. You copy D2 into D3, the cell below. What formula does D3 hold?",
        options:["`=B2*C2`, an exact copy", "`=B3*C3`", "`=C3*D3`", "An error, because D3 is a different cell"],
        answer:1,
        reveal:"**=B3*C3.** When you copy a formula, ordinary references move with it. One row down, B2 becomes B3 and C2 becomes C3. That is what lets one formula serve a whole column. This lesson shows how it works, and how a $ sign stops a reference from moving when you don’t want it to."
      },
      goals:[
        "Predict how relative references change when a formula is copied or filled",
        "Copy a formula with the fill handle, or with copy and paste on a phone",
        "Lock a reference with $ so that every copy uses the same cell",
        "Use mixed references, and know what moving, inserting and deleting do to references"
      ],
      learn:[
        {h:"One formula, a whole column",
          body:[
            {lead:"Type a formula once, copy it down, and every row gets its own correct version."},
            "**Time for this lesson:** about 20 minutes of reading and about 85 minutes of practice. The practice is five Your turn tasks, the Try questions, the check questions and the Apply tasks. Everything **works on a phone**. This is a long lesson, so plan two sittings. A good place to stop is after Your turn 2, before the part about the $ sign.",
            {h:"Copy one formula down a column"},
            "Here is the idea that makes spreadsheets powerful. Amara keeps a budget for her community garden. She types one formula in D2 and copies it down:",
            {
              fig:'<svg viewBox="0 0 340 246"><defs><marker id="m91" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><rect class="d-panel" x="10" y="10" width="22" height="22" stroke-width="1"/><rect class="d-panel" x="32" y="10" width="72" height="22" stroke-width="1"/><rect class="d-panel" x="104" y="10" width="42" height="22" stroke-width="1"/><rect class="d-panel" x="146" y="10" width="54" height="22" stroke-width="1"/><rect class="d-panel" x="200" y="10" width="126" height="22" stroke-width="1"/><text x="68" y="26" text-anchor="middle">A</text><text x="125" y="26" text-anchor="middle">B</text><text x="173" y="26" text-anchor="middle">C</text><text x="263" y="26" text-anchor="middle">D</text><rect class="d-panel" x="10" y="32" width="22" height="112" stroke-width="1"/><text x="21" y="51" text-anchor="middle">1</text><text x="21" y="79" text-anchor="middle">2</text><text x="21" y="107" text-anchor="middle">3</text><text x="21" y="135" text-anchor="middle">4</text><rect class="d-soft" x="32" y="32" width="294" height="112" stroke-width="1"/><path class="d-soft" d="M32,60 L326,60 M32,88 L326,88 M32,116 L326,116 M104,32 L104,144 M146,32 L146,144 M200,32 L200,144" stroke-width="1"/><rect class="d-rose" x="200" y="60" width="126" height="28" stroke-width="2"/><rect class="d-gold" x="200" y="88" width="126" height="56" stroke-width="2"/><path class="d-gold" d="M200,116 L326,116" stroke-width="1"/><text x="38" y="51">Item</text><text x="110" y="51">Qty</text><text x="152" y="51">Price</text><text x="206" y="51">Cost</text><text x="38" y="79">Seeds</text><text x="140" y="79" text-anchor="end">3</text><text x="194" y="79" text-anchor="end">2.50</text><text x="206" y="79">=B2*C2</text><text x="320" y="79" text-anchor="end">7.50</text><text x="38" y="107">Compost</text><text x="140" y="107" text-anchor="end">2</text><text x="194" y="107" text-anchor="end">6.00</text><text x="206" y="107">=B3*C3</text><text x="320" y="107" text-anchor="end">12.00</text><text x="38" y="135">Gloves</text><text x="140" y="135" text-anchor="end">4</text><text x="194" y="135" text-anchor="end">3.25</text><text x="206" y="135">=B4*C4</text><text x="320" y="135" text-anchor="end">13.00</text><rect class="d-inkf" x="322" y="84" width="8" height="8"/><path class="d-ink" d="M334,94 L334,140" stroke-width="2" marker-end="url(#m91)"/><text x="10" y="170">1. Type =B2*C2 in D2 (rose).</text><text x="10" y="192">2. Drag the fill handle (the small square)</text><text x="10" y="210">down to D4.</text><text x="10" y="232">3. Each copy (gold) uses its own row.</text></svg>',
              alt:"A grid with columns Item, Qty, Price and Cost. Row 2: Seeds, 3, 2.50, and D2 contains =B2*C2 showing 7.50, highlighted in rose. Rows 3 and 4, highlighted in gold, show Compost 2 times 6.00 with =B3*C3 giving 12.00, and Gloves 4 times 3.25 with =B4*C4 giving 13.00. A small square at the bottom-right corner of D2 has an arrow pointing down: the fill handle.",
              cap:"Filling a formula down. The app adjusts each copy so it uses the quantity and price in its own row."
            },
            "Why does D3 say `=B3*C3` and not `=B2*C2`? Because ordinary references are [[relative-reference|relative]]. The app doesn’t really remember “B2”; it remembers “the cell two columns to my left, in my row”. Copy the formula one row down and that description now points one row down.",
            "The rule works in every direction. Copy `=B2*C2` from D2 to F5, which is two columns right and three rows down, and every reference shifts the same way: `=D5*E5`."
          ]
        },
        {h:"How to copy a formula",
          body:[
            "The [[fill-handle|fill handle]] is the quickest way on a computer. On a phone, copy and paste does the same job:",
            {
              list:[
                "**Excel, Google Sheets and LibreOffice Calc on a computer:** select the cell and drag the small square at its bottom-right corner. In Excel, double-clicking the square fills down as far as the data next to it goes.",
                "**Numbers:** select the cell, move the pointer over the selection’s border until a yellow dot appears, and drag the dot.",
                "**Google Sheets on a phone:** tap the cell, tap it again and choose **Copy**. Select the cells to fill (drag the blue dot), tap the selection and choose **Paste**.",
                "**Excel on a phone:** tap the cell and look for **Fill** in its menu, then drag the arrow. Copy and paste also works.",
                "**Any app:** copy ([[kbd:Ctrl]] + [[kbd:C]], or [[kbd:Cmd]] + [[kbd:C]] on a Mac) and paste. Pasting adjusts relative references in exactly the same way as filling."
              ]
            },
            "The Formula Lab copies for you. When a task says “it will be copied down to D6”, the lab puts your formula in the rows below, just as dragging the fill handle would.",
            {h:"Your turn 1 · works on a phone · about 4 minutes"},
            "Write one formula in D2 for the takings (price × sold). The lab copies it to D6. Expected: **81.00, 48.00, 62.00, 39.60, 54.00**. After you tap Check, read the lab’s list of what each copy became.",
            {lab:"fl-filldown", t:"Your turn 1: write one formula and fill it down a column"},
            {h:"Your turn 2 · works on a phone · about 6 minutes"},
            "Open your practice sheet from Lessons 1 and 2 (Seeds 12, Soil 30, Tools 18 in B2:B4). In C1 type `Double`. In C2 type `=B2*2`. Copy C2 and paste it into C3 and C4.",
            "Expected: C2 shows **24**, C3 **60** and C4 **36**. Tap C4 and read the formula bar: it says `=B4*2`."
          ]
        },
        {h:"Locking a reference with $",
          body:[
            "Sometimes a formula should keep pointing at one particular cell. Mei runs a small bakery and wants to raise every price by the percentage in D2:",
            {
              fig:'<svg viewBox="0 0 340 250"><rect class="d-panel" x="10" y="10" width="22" height="22" stroke-width="1"/><rect class="d-panel" x="32" y="10" width="64" height="22" stroke-width="1"/><rect class="d-panel" x="96" y="10" width="50" height="22" stroke-width="1"/><rect class="d-panel" x="146" y="10" width="138" height="22" stroke-width="1"/><rect class="d-panel" x="284" y="10" width="46" height="22" stroke-width="1"/><text x="64" y="26" text-anchor="middle">A</text><text x="121" y="26" text-anchor="middle">B</text><text x="215" y="26" text-anchor="middle">C</text><text x="307" y="26" text-anchor="middle">D</text><rect class="d-panel" x="10" y="32" width="22" height="112" stroke-width="1"/><text x="21" y="51" text-anchor="middle">1</text><text x="21" y="79" text-anchor="middle">2</text><text x="21" y="107" text-anchor="middle">3</text><text x="21" y="135" text-anchor="middle">4</text><rect class="d-soft" x="32" y="32" width="298" height="112" stroke-width="1"/><path class="d-soft" d="M32,60 L330,60 M32,88 L330,88 M32,116 L330,116 M96,32 L96,144 M146,32 L146,144 M284,32 L284,144" stroke-width="1"/><rect class="d-gold" x="284" y="60" width="46" height="28" stroke-width="2.5"/><text x="38" y="51">Item</text><text x="102" y="51">Price</text><text x="152" y="51">New price</text><text x="290" y="51">Rise</text><text x="38" y="79">Bread</text><text x="140" y="79" text-anchor="end">4.00</text><text class="s" x="152" y="79">=B2*(1+$D$2)</text><text x="278" y="79" text-anchor="end">4.60</text><text x="324" y="79" text-anchor="end">15%</text><text x="38" y="107">Rolls</text><text x="140" y="107" text-anchor="end">2.00</text><text class="s" x="152" y="107">=B3*(1+$D$2)</text><text x="278" y="107" text-anchor="end">2.30</text><text x="38" y="135">Buns</text><text x="140" y="135" text-anchor="end">1.80</text><text class="s" x="152" y="135">=B4*(1+$D$2)</text><text x="278" y="135" text-anchor="end">2.07</text><text x="10" y="170">$D$2 is locked: every copy still uses D2</text><text x="10" y="188">(gold), while B2 moves to B3 and B4.</text><rect class="d-rose" x="10" y="200" width="320" height="42" rx="6" stroke-width="1.5"/><text x="20" y="218">Without the $ signs, C3 would get</text><text x="20" y="235">=B3*(1+D3). D3 is empty: no rise, no error.</text></svg>',
              alt:"A grid with columns Item, Price, New price and Rise. D2 holds 15 percent, highlighted in gold. C2 contains =B2*(1+$D$2) giving 4.60 for Bread at 4.00; C3 contains =B3*(1+$D$2) giving 2.30 for Rolls at 2.00; C4 contains =B4*(1+$D$2) giving 2.07 for Buns at 1.80. A note says $D$2 is locked so every copy uses D2. A rose box warns that without the dollar signs C3 would get =B3*(1+D3), and D3 is empty, so there would be no rise and no error.",
              cap:"An absolute reference keeps pointing at the rate cell while the price reference moves."
            },
            "A dollar sign in front of a column letter or row number **locks** that part. `$D$2` is an [[absolute-reference|absolute reference]]: copied anywhere, it still means D2. Check the numbers: 4.00 × 1.15 = 4.60, 2.00 × 1.15 = 2.30, 1.80 × 1.15 = 2.07.",
            "Forgetting the `$` is one of the most common spreadsheet mistakes, and it’s dangerous because it often gives **no error**. The copied formula points at an empty cell, which counts as 0, so the prices simply don’t rise.",
            {h:"Your turn 3 · works on a phone · about 6 minutes"},
            "The tax rate is in E2. First, type `=C2*E2` in D2 and tap Check. Look at the rows below: the copies show **0.00**, because they point at E3, E4 and E5, which are empty. Then lock the rate: `=C2*$E$2`. Expected: **3.20, 9.60, 0.76, 6.00**.",
            {lab:"fl-abs", t:"Your turn 3: lock a rate cell with $ so every copy uses it"},
            {h:"Your turn 4 · works on a phone · about 5 minutes"},
            "Each fund’s share is its amount divided by the total in B6. The total must stay fixed when the formula is copied down. Expected: **22.5%, 45%, 15%, 17.5%**.",
            {lab:"fl-share", t:"Your turn 4: share of the total, with a locked total"}
          ]
        },
        {h:"Mixed references",
          body:[
            "A dollar sign can lock only one part of a reference:",
            {
              table:[
                ["You write", "Copied one row down and one column right, it becomes", "Locked part"],
                ["`D2`", "`E3`", "nothing (relative)"],
                ["`$D$2`", "`$D$2`", "column and row (absolute)"],
                ["`$D2`", "`$D3`", "column only (mixed)"],
                ["`D$2`", "`E$2`", "row only (mixed)"]
              ]
            },
            "The last two rows are [[mixed-reference|mixed references]]. They are useful in grids. A price table has quantities 1, 2, 3 down column A (from A2) and item prices across row 1 (from B1). One formula in B2, `=$A2*B$1`, can be filled across and down to complete the whole table. Every copy takes its quantity from column A and its price from row 1.",
            {h:"Shortcuts for the $ sign"},
            "You can always type the `$` yourself; the Formula Lab has a `$` key. On a computer there are also shortcuts. Put the cursor on a reference in the formula and press a key to cycle through the four types:",
            {
              list:[
                "**Excel:** [[kbd:F4]] on Windows; on a Mac, [[kbd:Cmd]] + [[kbd:T]] (or [[kbd:Fn]] + [[kbd:F4]]).",
                "**Google Sheets:** [[kbd:F4]] on Windows, [[kbd:Fn]] + [[kbd:F4]] on a Mac, [[kbd:Search]] + [[kbd:4]] on a Chromebook.",
                "**LibreOffice Calc:** [[kbd:F4]], or **Sheet → Cycle Cell Reference Types**.",
                "**Numbers:** click the small arrow on a reference in the formula editor and choose **Preserve Row** and/or **Preserve Column**."
              ]
            },
            {h:"Your turn 5 · works on a phone · about 8 minutes · a stretch"},
            "Build a times table with one formula in B2. The numbers down column A must stay in column A, and the numbers across row 1 must stay in row 1. Expected first row: **10, 15, 20**; last row: **14, 21, 28**. Use Hint if you get stuck: that is what it is for. This task is a stretch: if you are tired, skip it and come back to it later.",
            {lab:"fl-mixed", t:"Your turn 5: fill a times table with one mixed-reference formula"}
          ]
        },
        {h:"Other things that change references",
          body:[
            {
              list:[
                "**Moving (cut and paste) is different from copying.** A moved formula keeps pointing at the same cells. Only copies adjust.",
                "**Inserting rows or columns** moves references automatically. For example, `=SUM(B2:B6)` becomes `=SUM(B2:B7)` if you insert a row inside the range. (SUM adds up a range; the next lesson teaches it.)",
                "**Deleting a cell that a formula uses** breaks the formula. It shows `#REF!`, which means the reference no longer exists. Lesson 10 covers these error values.",
                "**Other sheets** are referenced with the sheet name: `Sheet2!B4` in Excel and Google Sheets, `$Sheet2.B4` in LibreOffice Calc’s usual style."
              ]
            },
            {
              tip:"To see every formula at once instead of results: Excel’s **Formulas → Show Formulas**; Google Sheets’ **View → Show → Formulas**; LibreOffice’s **View → Show Formula**. Turn it off the same way."
            }
          ]
        },
        {h:"Common misconceptions",
          body:[
            {
              list:[
                "**“A formula remembers exact cells.”** Ordinary references are directions, such as “two cells to my left”. Copies adjust unless you lock them with $.",
                "**“No error message means the copies are right.”** A missing $ usually gives wrong numbers or zeros, not an error. Check the last copy by hand.",
                "**“$ has something to do with money.”** In a reference, $ only means “don’t move this part”. It works the same in any currency.",
                "**“On a phone I can’t fill a column.”** Copy and paste adjusts references exactly as the fill handle does."
              ]
            }
          ]
        }
      ],
      try:[
        {id:"t1u9-l2-x3", after:2, type:"number",
          q:"In Mei’s bakery sheet, B3 holds the price `2.00` and D2 holds the rise `15%`. D3 is empty. C2 contains `=B2*(1+D2)` **without** dollar signs, and she fills it down to C3. What does C3 show?",
          answer:2,
          tol:0.001,
          unit:"",
          why:"Filling down turns `=B2*(1+D2)` into `=B3*(1+D3)`. D3 is empty, which counts as 0, so C3 = 2.00 × (1 + 0) = **2.00**. No error appears, which is why this mistake is easy to miss. `=B2*(1+$D$2)` would give 2.30.",
          wrongs:[
            {v:2.3, tol:0.001,
              why:"2.30 is what Mei wanted, and what `$D$2` would give. Without the $ the copy points at D3, which is empty, so the price stays 2.00."
            },
            {v:0, tol:0.001, why:"An empty cell counts as 0 inside (1+D3), which makes the bracket 1, not 0. The result is 2.00 × 1 = 2.00."},
            {v:0.3, tol:0.001,
              why:"That’s just the size of the rise on 2.00. The formula multiplies the price by (1 + rate); with D3 empty the rate is 0."
            }
          ]
        },
        {id:"t1u9-l2-x4", after:3, type:"match",
          q:"Each formula below is in C1 and is copied to D2 (one column right, one row down). Match each reference with what it becomes.",
          pairs:[
            ["`A1`", "`B2`", "Fully relative: both the column and the row shift by one."],
            ["`$A$1`", "`$A$1`", "Fully absolute: the $ locks both parts, so it doesn’t change."],
            ["`$A1`", "`$A2`", "The column is locked, so only the row shifts."],
            ["`A$1`", "`B$1`", "The row is locked, so only the column shifts."]
          ]
        },
        {id:"t1u9-l2-x8", after:2, type:"explain",
          q:"Mei writes `=B2*(1+D2)` in C2 to raise a price by the percentage in D2. When she fills it down, the prices in the rows below don’t rise at all, and there is no error. Explain why, and how to fix it.",
          hint:"What does `D2` become one row down? What is in that cell?",
          model:"Ordinary references are relative: the app remembers “the cell one to my right in this row”, not “D2”. So when the formula is filled down, `B2` becomes `B3` (which is right) but `D2` becomes `D3`, `D4` and so on. Those cells are empty, and an empty cell counts as 0, so the price is multiplied by 1 and doesn’t rise, with no error to warn her. The fix is to lock the rate cell with dollar signs: `=B2*(1+$D$2)`. Now every copy still points at D2 while the price reference moves.",
          points:[
            "Says ordinary references are relative and shift when copied",
            "Says D2 turns into D3, D4… which are empty",
            "Says an empty cell counts as 0, so there’s no rise and no error",
            "Gives the fix: an absolute reference such as $D$2"
          ]
        },
        {id:"t1u9-l2-x5", after:3, type:"spot",
          q:"Sione’s volunteer sheet should give each person’s total hours (B + C) in column D, their share of all hours in column E, and the grand total in D7. (`=SUM(D2:D6)` adds up the cells D2 to D6. The next lesson teaches SUM.) Tap every formula that is wrong.",
          ask:"is wrong",
          mono:true,
          parts:[
            "D2: ",
            {t:"=B2+C2", flag:false, why:"Correct: adds Saturday and Sunday hours for row 2."},
            "\nD3: ",
            {t:"=B3+C3", flag:false, why:"Correct: the filled-down copy uses row 3."},
            "\nD4: ",
            {t:"=B3+C4", flag:true,
              why:"Mixed-up rows: it adds Saturday from row 3 to Sunday from row 4. Probably a typed edit. Each row should use only its own row: =B4+C4."
            },
            "\nD7: ",
            {t:"=SUM(D2:D6)", flag:false, why:"Correct: totals the five people in rows 2 to 6."},
            "\nE2: ",
            {t:"=D2/$D$7", flag:false, why:"Correct: the total is locked with $ so copies keep dividing by D7."},
            "\nE3: ",
            {t:"=D3/D8", flag:true,
              why:"The grand total isn’t locked here. This is what filling down an unlocked =D2/D7 produces: the copy divides by D8, which is empty, so it shows #DIV/0!. It should be =D3/$D$7, like E2 and E4."
            },
            "\nE4: ",
            {t:"=D4/$D$7", flag:false, why:"Correct, locked total."}
          ]
        },
        {id:"t1u9-l2-x6", after:3, type:"mcq",
          q:"Oluwaseun is building a times-table grid: 1 to 10 down column A (from A2) and 1 to 10 across row 1 (from B1). B2 contains `=$A2*B$1`, filled across and down. What formula is in D5?",
          options:[
            {t:"`=$A5*D$1`", ok:true,
              why:"Column A is locked ($A) and row 1 is locked (B$1). Moving to D5, the row part of $A2 moves to row 5 and the column part of B$1 moves to D. So D5 multiplies A5 (4) by D1 (3): 12."
            },
            {t:"`=$A2*B$1`", why:"That would be true only if both references were fully absolute. Here each has one unlocked part, which moves."},
            {t:"`=$D5*A$1`", why:"The $ in $A locks the column to A, so it can’t become D. And B$1’s column moves from B to D, not to A."},
            {t:"`=A5*D1`", why:"The dollar signs stay in the copied formula; only the unlocked parts change."}
          ]
        }
      ],
      apply:{
        intro:"Build a small budget that uses relative and absolute references, then break it on purpose to see what a missing $ does. Both tasks **work on a phone**: where a step says drag, copy and paste instead. The F4 key needs a keyboard; on a phone, type the $ signs yourself.",
        tasks:[
          {
            t:"Build a budget and fill a formula down (works on a phone, about 15 minutes)",
            app:{
              ms:[
                "In a blank workbook, type the headings `Item`, `Qty`, `Price`, `Cost` in A1:D1. Then add three items with quantities and prices in rows 2 to 4 (for example Seeds 3 2.50, Compost 2 6.00, Gloves 4 3.25).",
                "In D2 type `=`, click B2, type `*`, click C2 and press [[kbd:Enter]].",
                "Select D2 and drag the small square at its bottom-right corner down to D4 (or double-click the square in desktop Excel).",
                "**Phone:** tap D2, tap it again and choose **Fill** (some versions), then drag the arrow down to D4. Or copy D2 and paste it into D3:D4.",
                "Click D3 and D4 and read their formulas in the formula bar. In B6 type `=SUM(D2:D4)`, which adds up D2 to D4 (the next lesson teaches SUM): 32.50 with the example values."
              ],
              google:[
                "In a blank spreadsheet, type the headings `Item`, `Qty`, `Price`, `Cost` in A1:D1, and three items with quantities and prices in rows 2 to 4.",
                "In D2 type `=`, click B2, type `*`, click C2 and press [[kbd:Enter]].",
                "Select D2 and drag the small blue square at its bottom-right corner down to D4. (Google Sheets may also offer to fill the column for you: an “Autofill” suggestion you can accept.)",
                "**Phone:** instead of dragging, copy and paste. Tap the cell, tap it again and choose **Copy**. Select the cells below it (drag the blue dot), tap the selection and choose **Paste**.",
                "Click D3 and D4 and read their formulas. In B6 type `=SUM(D2:D4)`, which adds up D2 to D4 (the next lesson teaches SUM)."
              ],
              libre:[
                "In a new spreadsheet, type the headings `Item`, `Qty`, `Price`, `Cost` in A1:D1, and three items in rows 2 to 4.",
                "In D2 type `=`, click B2, type `*`, click C2 and press [[kbd:Enter]].",
                "Select D2 and drag the small square at its bottom-right corner down to D4, or select D2:D4 and choose **Sheet → Fill Cells → Fill Down**.",
                "Click D3 and D4 and read their formulas in the formula bar. In B6 type `=SUM(D2:D4)`, which adds up D2 to D4 (the next lesson teaches SUM)."
              ],
              apple:[
                "In a blank spreadsheet, type `Item`, `Qty`, `Price`, `Cost` in the header row, and three items in the rows below.",
                "Click the first Cost cell, type `=`, click the Qty cell, type `*`, click the Price cell, and press [[kbd:Return]].",
                "Select that cell, hover over its border until a yellow dot appears, and drag the dot down over the other Cost cells.",
                "Click each Cost cell to see its formula. Numbers may show references by header name, such as Qty and Price, instead of letters."
              ]
            }
          },
          {
            t:"Lock a rate with $, then break it on purpose (works on a phone, about 15 minutes)",
            app:{
              ms:[
                "In F1 type `Rise` and in F2 type `10%`.",
                "In E1 type `New price`. In E2 type `=C2*(1+$F$2)` and fill it down to E4. Check: 2.50 becomes 2.75.",
                "**Phone:** fill with **Fill** in the cell’s menu, or copy and paste. Skip the F4 step below and type the $ signs yourself.",
                "Now in G2 type `=C2*(1+F2)` (no $) and fill it down. G3 and G4 show the old prices, because their copies point at F3 and F4, which are empty.",
                "Click inside the F2 reference in E2’s formula. Press [[kbd:F4]] a few times to watch it cycle: $F$2, F$2, $F2, F2 (on a Mac: [[kbd:Cmd]] + [[kbd:T]], or [[kbd:Fn]] + [[kbd:F4]]). If the key does nothing in your browser, type the $ signs yourself."
              ],
              google:[
                "In F1 type `Rise` and in F2 type `10%`.",
                "In E1 type `New price`. In E2 type `=C2*(1+$F$2)` and fill it down to E4. Check: 2.50 becomes 2.75.",
                "**Phone:** instead of dragging, copy and paste. Tap the cell, tap it again and choose **Copy**. Select the cells below it (drag the blue dot), tap the selection and choose **Paste**.",
                "In G2 type `=C2*(1+F2)` (no $) and fill it down. G3 and G4 show the old prices, because their copies point at empty cells.",
                "Click inside the F2 reference in E2’s formula. Press [[kbd:F4]] a few times to watch the $ signs cycle ([[kbd:Fn]] + [[kbd:F4]] on a Mac, [[kbd:Search]] + [[kbd:4]] on a Chromebook)."
              ],
              libre:[
                "In F1 type `Rise` and in F2 type `10%`.",
                "In E1 type `New price`. In E2 type `=C2*(1+$F$2)` and fill it down to E4. Check: 2.50 becomes 2.75.",
                "In G2 type `=C2*(1+F2)` (no $) and fill it down. G3 and G4 show the old prices.",
                "Put the cursor inside a reference in the formula bar and press [[kbd:F4]] (or choose **Sheet → Cycle Cell Reference Types**) to watch the $ signs change."
              ],
              apple:[
                "Add a new column (or a small second table) with a cell holding `10%` as the rise.",
                "In a New price cell type `=`, click the price cell, type `*(1+`, click the rise cell, type `)`.",
                "Before pressing Return, click the small arrow on the rise reference token and choose **Preserve Row** and **Preserve Column**, then press [[kbd:Return]].",
                "Autofill the formula down with the yellow dot and check each result. Then repeat without preserving and compare."
              ]
            },
            write:"Which cells showed the wrong price without the $? Why didn’t the app show an error?"
          }
        ],
        proof:"A budget sheet where one formula was filled down, a rate cell used through an absolute reference, and a short note on what happened without the $."
      },
      read:[{book:"wss", where:"Chapter 10, Section 10.2 “More About Formulas”: “Cell References in Formulas” (relative, absolute and mixed)"}]
    },
    {id:"t1u9-l3", title:"Functions: SUM, AVERAGE, COUNT, MIN and MAX", minutes:80,
      hook:{q:"Which formula adds up every number from B2 to B7?",
        options:["`=SUM(B2:B7)`", "`=ADD(B2-B7)`", "`=B2:B7`", "`=TOTAL(B2,B7)`"],
        answer:0,
        reveal:"**=SUM(B2:B7).** SUM is a **function**: a ready-made calculation with a name. You give it a range, and it adds every number in it. It is shorter than `=B2+B3+B4+B5+B6+B7` and harder to get wrong. This lesson covers SUM and five other functions that people use every day."
      },
      goals:[
        "Read and write a function: its name, parentheses and arguments",
        "Choose between SUM, AVERAGE, COUNT, COUNTA, MIN and MAX",
        "Explain how these functions treat blank cells and text, and why a blank is not a zero",
        "Fix a formula that fails because your region uses semicolons"
      ],
      learn:[
        {h:"What a function is",
          body:[
            {lead:"A function is a ready-made formula with a name. You hand it some inputs; it hands back an answer."},
            "**Time for this lesson:** about 15 minutes of reading and about 65 minutes of practice. The practice is five Your turn tasks, the Try questions, the check questions and the Apply task. Everything **works on a phone**.",
            "Instead of `=B2+B3+B4+B5+B6+B7`, you can write `=SUM(B2:B7)`. Every [[function]] has the same shape: the equals sign (when the function starts the formula), the function’s **name**, and then its inputs in parentheses. The inputs are called [[argument|arguments]].",
            {ex:"=SUM(B2:B7)", label:"The parts of a function", mono:true},
            {
              list:[
                "`=` starts the formula.",
                "`SUM` is the function’s **name**.",
                "The parentheses `( )` hold the inputs.",
                "`B2:B7` is the **argument**: the range to add up."
              ]
            },
            "Some functions take more than one argument. You separate them with commas. `=SUM(B2:B4, B7)` adds B2, B3, B4 and B7, but not B5 or B6.",
            "When you start typing a function name, every app shows a list of matching functions, and then a reminder of the arguments. Read that reminder: it prevents most mistakes. Function names aren’t case-sensitive (`=sum(b2:b7)` works), and spaces after commas are allowed.",
            {h:"Your turn 1 · works on a phone · about 4 minutes"},
            "In B8, add up the monthly costs with SUM. Type `=SUM(`, then tap B2, type `:`, tap B7 and type `)`. Expected: **386.00**. Then try `=SUM(B2:B6)` and read what the lab says about a range that stops one row short.",
            {lab:"fl-sum", t:"Your turn 1: SUM a column"}
          ]
        },
        {h:"Six everyday functions",
          body:[
            "Sione’s community group records volunteer hours. One person was away and one cell was left empty:",
            {
              ex:"   A      B\n1  Name   Hours\n2  Ana    4\n3  Ben    6\n4  Chen   (blank)\n5  Dina   3\n6  Eli    away\n7  Fern   5",
              label:"The volunteer-hours table",
              mono:true
            },
            {
              table:[
                ["Formula", "Result", "Why"],
                ["`=SUM(B2:B7)`", "18", "Adds the numbers: 4 + 6 + 3 + 5. Text and blanks are skipped."],
                ["`=COUNT(B2:B7)`", "4", "Counts cells that hold **numbers** (dates count too, since they’re numbers)."],
                ["`=COUNTA(B2:B7)`", "5", "Counts cells that are **not empty**: the four numbers plus “away”."],
                ["`=AVERAGE(B2:B7)`", "4.5", "SUM ÷ COUNT: 18 ÷ 4. Blanks and text are left out."],
                ["`=MIN(B2:B7)`", "3", "Smallest number"],
                ["`=MAX(B2:B7)`", "6", "Largest number"]
              ]
            },
            "Notice what AVERAGE did with Chen’s blank: it ignored it. If Chen really did zero hours and someone types `0`, the average changes to 18 ÷ 5 = **3.6**. So a blank and a zero mean different things to a spreadsheet, and you should choose deliberately.",
            {key:"COUNT counts numbers. COUNTA counts anything that isn’t empty. When they differ, some cells hold text."},
            {h:"Your turn 2 · works on a phone · about 4 minutes"},
            "Six people timed their walk to the station. In B8, find the average time. Expected: **14**. Then try `=SUM(B2:B7)/7` and read the lab’s message.",
            {lab:"fl-average", t:"Your turn 2: an average"},
            {h:"Your turn 3 · works on a phone · about 4 minutes"},
            "In B9, find how much the temperature varied in a week: the highest minus the lowest. One formula can use two functions. Expected: **8**.",
            {lab:"fl-minmax", t:"Your turn 3: highest minus lowest"}
          ]
        },
        {h:"COUNT or COUNTA?",
          body:[
            "COUNT counts cells that hold **numbers**. COUNTA counts cells that are **not empty**, whatever they hold. Use COUNT for “how many numbers”, such as how many people paid an amount. Use COUNTA for “how many entries”, such as how many names are on a list. A blank cell counts for neither.",
            {
              tip:'COUNTA also counts a cell that only *looks* empty because a formula returned empty text `""`, or because someone typed a space. If COUNTA seems one too high, look for those.'
            },
            {h:"Your turn 4 · works on a phone · about 8 minutes"},
            "Two short challenges. In the first, blank means “not paid yet”: count who has paid. Expected: **5** (the lab shows 5.00, because that column is set to show money). In the second, count the names, and skip the empty row. Expected: **7**.",
            {lab:"fl-count", t:"Your turn 4a: how many have paid? (COUNT)"},
            {lab:"fl-counta", t:"Your turn 4b: how many signed up? (COUNTA)"},
            {h:"Your turn 5 · works on a phone · about 3 minutes"},
            "Someone wrote `=SUM(B2-B6)` to add up five donations, and the total is −5. Fix it. Expected: **145.00**. The broken formula is already in the formula box. The gold cell shows **?** until you tap Check, so tap Check once first to see the wrong total.",
            {lab:"fx-range", t:"Your turn 5: fix a minus that should be a colon"}
          ]
        },
        {h:"Commas or semicolons",
          body:[
            "A formula copied from a website can fail on your device, and the reason has nothing to do with you. The reason is the [[locale]]: the regional settings that decide how numbers and dates are written.",
            {
              list:[
                "In many countries the decimal mark is a comma: two and a half is `2,5`. A comma can’t then also separate a function’s arguments, so these locales use a **semicolon**: `=SUM(A1;B1)` instead of `=SUM(A1,B1)`.",
                "**Excel** follows your device’s regional settings. Desktop Excel in some languages also translates function names: German Excel writes SUMME for SUM. Files still work across languages; only what you type and see differs.",
                "**Google Sheets** follows the spreadsheet’s locale, set in **File → Settings → Locale** (on a computer). Function names stay in English unless you change a setting.",
                "**LibreOffice Calc** lets you choose the separators and English function names in **Tools → Options → LibreOffice Calc → Formula**.",
                "**Numbers:** Apple’s help says to use semicolons between arguments when your settings use a decimal comma."
              ]
            },
            {
              key:"If a correct-looking formula from a tutorial gives an error, try semicolons instead of commas. This course writes formulas with commas, and the Formula Lab accepts both."
            }
          ]
        },
        {h:"Common misconceptions",
          body:[
            {
              list:[
                "**“SUM adds everything I can see.”** SUM adds numbers. It skips text, even text that looks like a number (Lesson 5 shows how that happens).",
                "**“A blank cell counts as zero in an average.”** AVERAGE leaves blanks out. A typed 0 is counted and pulls the average down.",
                "**“COUNT counts names.”** COUNT counts numbers only. For names, use COUNTA.",
                "**“A formula from a website must be wrong for my app.”** It may only need semicolons instead of commas."
              ]
            }
          ]
        }
      ],
      try:[
        {id:"t1u9-l3-x10", after:0, type:"mcq", q:"Which cells does `=SUM(B2:B4, B7)` add up?",
          options:[
            {t:"B2, B3, B4 and B7", ok:true, why:"Right. The comma separates two arguments: the range B2:B4, and the single cell B7."},
            {t:"Every cell from B2 to B7", why:"That would be `=SUM(B2:B7)`. Here B5 and B6 are not included."},
            {t:"Only B4 and B7", why:"B2:B4 is a range, so it includes B2 and B3 as well."},
            {t:"B2 to B4, multiplied by B7", why:"SUM only adds. The comma separates the things to add."}
          ]
        },
        {id:"t1u9-l3-x1", after:1, type:"number",
          q:"Hours in B2:B8 are 7, (blank), 2, “sick”, 5, 6 and 3. What does `=COUNTA(B2:B8)` return?",
          answer:6,
          tol:0,
          unit:"",
          why:"COUNTA counts every cell that isn’t empty: the five numbers (7, 2, 5, 6, 3) plus the text “sick” = **6**. Only the blank cell is skipped.",
          wrongs:[
            {v:5, tol:0, why:"5 is what COUNT gives, counting only numbers. COUNTA also counts text, so “sick” is included: 6."},
            {v:7, tol:0, why:"There are seven cells in B2:B8, but one is empty, and COUNTA skips empty cells: 6."},
            {v:23, tol:0, why:"23 is the SUM of the hours. COUNTA counts cells; it doesn’t add their values."}
          ]
        },
        {id:"t1u9-l3-x2", after:1, type:"number",
          q:"Same hours: 7, (blank), 2, “sick”, 5, 6 and 3 in B2:B8. What does `=AVERAGE(B2:B8)` return?",
          answer:4.6,
          tol:0.001,
          unit:"hours",
          why:"AVERAGE adds the numbers and divides by how many numbers there are: (7 + 2 + 5 + 6 + 3) ÷ 5 = 23 ÷ 5 = **4.6**. The blank and the text are left out of both the total and the count.",
          wrongs:[
            {v:3.833, tol:0.01,
              why:"That divides by 6, as if the blank were a 0. AVERAGE skips blank cells. It divides by the 5 cells holding numbers: 4.6."
            },
            {v:3.286, tol:0.01, why:"That divides by all 7 cells (23 ÷ 7). AVERAGE divides only by the number of cells holding numbers: 5."}
          ]
        },
        {id:"t1u9-l3-x8", after:1, type:"explain",
          q:"A teacher’s quiz scores include one blank cell for a student who was absent. Explain how `AVERAGE` treats that blank, what changes if someone types 0 there, and which is right.",
          hint:"AVERAGE is SUM ÷ COUNT. What does COUNT count?",
          model:"`AVERAGE` adds up the numbers and divides by how many numbers there are, and blanks and text are left out of both. So with the blank, the result is the average of the students who sat the quiz. If someone types 0, the cell now holds a number: it is counted, and it pulls the average down, as if the student had scored nothing. A blank means “no result” and 0 means “scored zero”, so for an absent student the blank is honest. Type 0 only for a real zero.",
          points:[
            "Says AVERAGE leaves blanks out (it divides by the count of numbers)",
            "Says typing 0 makes it count and lowers the average",
            "Says a blank and a zero mean different things",
            "Chooses blank for the absent student (0 only for a real zero)"
          ]
        },
        {id:"t1u9-l3-x9", after:2, type:"match", q:"Match each function with what it gives for a range.",
          pairs:[
            ["SUM", "The total of the numbers", "SUM adds every number in the range and skips text and blanks."],
            ["AVERAGE", "The total divided by how many numbers there are", "AVERAGE is SUM ÷ COUNT, so blanks and text are left out of both."],
            ["COUNT", "How many cells hold numbers", "COUNT ignores text and blanks."],
            ["COUNTA", "How many cells are not empty", "COUNTA counts numbers, text and anything else that isn’t blank."],
            ["MAX", "The largest number", "MIN gives the smallest; MAX gives the largest."]
          ]
        }
      ],
      apply:{
        intro:"Practice the six functions on a small table in your own app. This task **works on a phone**.",
        tasks:[
          {
            t:"Summarize a small table with six functions (works on a phone, about 15 minutes)",
            app:{
              all:[
                "Type the volunteer table from this lesson: `Name` and `Hours` in A1:B1, then Ana 4, Ben 6, Chen (leave blank), Dina 3, Eli `away`, Fern 5 in rows 2 to 7.",
                "In D2:D7 type the labels Sum, Count, CountA, Average, Min, Max. In E2:E7 type `=SUM(B2:B7)`, `=COUNT(B2:B7)`, `=COUNTA(B2:B7)`, `=AVERAGE(B2:B7)`, `=MIN(B2:B7)`, `=MAX(B2:B7)`.",
                "Check your results: 18, 4, 5, 4.5, 3, 6.",
                "Type `0` in B4 and watch which results change (Count becomes 5, CountA 6, Average 3.6 and Min 0). Then delete it again.",
                "In Numbers, cells in a table may be referenced by header names in the formula editor; the results are the same."
              ]
            }
          }
        ]
      },
      read:[{book:"wss", where:"Chapter 10, Section 10.3 “Using Arithmetic, Statistical, and Logical Functions” (SUM, AVERAGE, COUNT, MIN and MAX)"}]
    },
    {id:"t1u9-l6", title:"Numbers, text and dates", minutes:80,
      hook:{
        q:"Spreadsheets store dates as numbers: a count of days from a fixed starting day. So how is the time 12:00 noon stored?",
        options:["12", "0.5", "1200", "720"],
        answer:1,
        reveal:"**0.5.** A whole day counts as 1, and a time is a fraction of a day, so noon, halfway through the day, is 0.5. Dates are [[date-serial|day counts]] too, which is why you can subtract one date from another. This lesson covers the kinds of values a cell can hold: numbers, text, dates and blanks."
      },
      goals:[
        "Tell numbers, text, dates and blanks apart, and use alignment as a clue",
        "Explain why dates are stored as numbers, and subtract one date from another",
        "Type dates so that every app reads them the same way",
        "Find and fix numbers stored as text, and join text with &"
      ],
      learn:[
        {h:"What a cell can hold",
          body:[
            {lead:"A 7 can be an amount you add up, or part of a house number. The spreadsheet has to decide which."},
            "**Time for this lesson:** about 15 minutes of reading and about 65 minutes of practice. The practice is five Your turn tasks, the Try questions, the check questions and the Apply tasks. Everything **works on a phone**.",
            "Each cell holds one thing. When you type, the app decides what kind of thing it is. The kind matters, because it decides what calculations work.",
            {
              table:[
                ["Kind", "Examples", "What the app can do with it"],
                ["Number", "`42`, `3.5`, `-12`, `25%`", "Add, average, compare, chart"],
                ["Text", "`Ana Souza`, `Paid`, `Room 4B`", "Sort alphabetically, count, match"],
                ["Date or time", "`2026-03-02`, `14:30`", "Subtract to get days, sort by date, group by month"],
                ["Blank", "an empty cell", "Usually ignored by functions, but counts as 0 in arithmetic"],
                ["Formula", "`=B2*C2`", "Shows a result; recalculates when the inputs change"]
              ]
            },
            "There are also two **logical values**, `TRUE` and `FALSE`. Formulas produce them when they compare things; Lesson 7 uses them."
          ]
        },
        {h:"The alignment clue",
          body:[
            "Unless someone changed the alignment by hand, every app lines **text up on the left** of its cell (in left-to-right languages) and **numbers and dates up on the right**. Suppose a column of prices has one value on the left. That value is probably text that only looks like a number, and calculations treat it differently. The part “Numbers stored as text” below shows what goes wrong.",
            "You can make a number into text on purpose: type an apostrophe first, as in `'15`. Excel, Google Sheets and LibreOffice Calc then store the text 15 and don’t show the apostrophe in the cell.",
            {h:"Your turn 1 · works on a phone · about 5 minutes"},
            "In your practice sheet, in an empty column, type these four entries in four cells, one under another: `Ana`, `42`, `2026-03-02` and `'15` (with the apostrophe).",
            "Expected: **Ana** and **15** are on the left (text). **42** and the date are on the right (a number and a date). Tap each cell and compare what it shows with the formula bar."
          ]
        },
        {h:"Dates are numbers in disguise",
          body:[
            "Here is the surprise that explains a lot of spreadsheet behavior: **a date is stored as a number**, a count of days from a fixed starting day. That number is called a [[date-serial|date serial number]]. Times are fractions of a day, so 12:00 noon is 0.5.",
            "Microsoft’s own example: in Excel’s usual 1900 date system, **5 July 2011 is stored as 40729**. Google Sheets counts days since 30 December 1899, and LibreOffice Calc uses that same starting day by default, so for any date after March 1900 all three give the same number. Numbers treats dates as their own date-and-time type rather than showing you a serial number, but it still calculates with them.",
            "Because dates are numbers, you can do arithmetic with them:",
            {
              ex:"Sheet: library loans (from the diagram)\nB2  2026-03-02   (borrowed)\nC2  2026-03-23   (returned)\nD2  =C2-B2\n\nResult: 21 (days on loan)\nBehind the scenes: 46104 − 46083 = 21",
              label:"Worked example: days between two dates",
              mono:true
            },
            "If the answer appears as a strange date such as 21/01/1900, the app has guessed the wrong format for the result. The value is right (21); change the cell’s format to Number. (In Numbers, the result of subtracting two dates is a duration, which may be shown as something like 3w or 21d: the same length of time, written differently.)",
            {
              warn:"`03/04/2026` means 3 April in most of the world and March 4 in the United States. A spreadsheet reads typed dates using its locale (Lesson 4), so the same keystrokes can become different dates. Typing dates as year-month-day, such as `2026-04-03` (the ISO 8601 style from Unit 2), is unambiguous and recognized as a date by the major apps."
            },
            {h:"Your turn 2 · works on a phone · about 4 minutes"},
            "The lab has its own list of library loans, with dates in October, not the March dates of the example above. The method is the same. In D2, work out how many days the first loan lasted: returned date minus borrowed date. The lab repeats your formula in the rows below, as Lesson 3 showed. Expected: **21, 1, 28**.",
            {lab:"fl-days", t:"Your turn 2: subtract two dates to get the days between them"},
            "If you also want to count the first day, you would add 1 (`=C2-B2+1` gives 22). This task asks for the gap between the dates, so the lab expects 21.",
            {h:"Your turn 3 · works on a phone · about 6 minutes"},
            "In your own sheet, type `2026-03-02` in one cell and `2026-03-23` in the cell to its right. In a third cell, subtract the first from the second. Expected: **21**. Then change the second date to `2026-04-02`. Expected: **31**."
          ]
        },
        {h:"Numbers stored as text",
          body:[
            "Sometimes a cell **looks** like a number but holds text. Common causes are data copied from a web page or PDF, a hidden space before or after the digits, a leading apostrophe, or an imported file. Another cause is a column that was formatted as Text before the numbers were typed.",
            "It matters because most functions skip text. Priya records her bakery’s cake sales: `12`, `15` and `9`. But the `15` was pasted from an email and is text. `=SUM(B2:B4)` returns **21**, not 36, with no error message.",
            {
              list:[
                "**The clue:** the 15 is on the left of its cell, while 12 and 9 are on the right.",
                "**Desktop Excel** puts a small green triangle in the corner of such cells. Select the cell, click the warning icon and choose **Convert to Number**.",
                "**LibreOffice Calc** has **View → Value Highlighting**, which shows text in black, numbers in blue and formulas in green until you turn it off.",
                "**Any app:** retype the value. Or use `=VALUE(B3)` in a spare cell: the VALUE function turns text that looks like a number into a real number."
              ]
            },
            {
              tip:"After pasting data, select the column and glance at the alignment, or at a quick SUM in the status bar at the bottom of the window. A total that’s too small is often a number stored as text."
            },
            {h:"Your turn 4 · works on a phone · about 6 minutes"},
            "In your own sheet, type `12` in B2, `'15` in B3 (with the apostrophe) and `9` in B4. In B5 type `=SUM(B2:B4)`. Expected: **21**, because SUM skips the text 15.",
            "Now retype B3 as `15`, without the apostrophe. Expected: B5 shows **36**, and the 15 moves to the right of its cell."
          ]
        },
        {h:"Joining text with &",
          body:[
            "Text can be used in formulas too. The `&` sign joins pieces of text into one. Text that you type **inside** a formula goes in straight double quotes.",
            {
              ex:'="Room "&4          →  Room 4\n=A2&" "&B2          →  Mei Lin\n   (A2 holds Mei, B2 holds Lin;\n    " " is a space, in quotes)',
              label:"Worked example: joining text",
              mono:true
            },
            'Use the Formula Lab’s own `"` key. Some phone keyboards change `"` into curly quotes (“ ”), and spreadsheets don’t accept curly quotes in formulas.',
            {h:"Your turn 5 · works on a phone · about 4 minutes"},
            "In C2, join the first name and the family name with a space between them. The lab copies your formula down to C4. Expected: **Mei Lin, Tomás García, Amara Okafor**.",
            {lab:"fl-join", t:"Your turn 5: join text with &"}
          ]
        },
        {h:"Common misconceptions",
          body:[
            {
              list:[
                "**“A number on the left of its cell is fine.”** It is probably text, and SUM and AVERAGE will skip it.",
                "**“A blank cell and 0 are the same.”** In plain arithmetic they often behave the same, but functions such as AVERAGE and COUNT skip blanks. A blank can mean “not recorded”, which is different from zero.",
                "**“Dates are stored as text.”** Real dates are numbers underneath. That is why you can subtract them and sort them.",
                "**“If a total is wrong, the app made a mistake.”** Far more often, a value is text or a date was read the wrong way."
              ]
            }
          ]
        }
      ],
      try:[
        {id:"t1u9-l6-x1", after:1, type:"sort",
          q:"Kenji types each of these into an empty cell with the usual automatic format. Which ones does the app store as a number (or a date), and which as text?",
          buckets:["A number or a date", "Text"],
          items:[
            {t:"42", b:0, why:"Plain digits become a number, shown on the right of the cell."},
            {t:"2026-03-02", b:0, why:"Year-month-day is recognized as a date, which is a number underneath."},
            {t:"Room 4B", b:1, why:"Letters make it text."},
            {t:"'15", b:1, why:"The apostrophe tells the app to store 15 as text. The apostrophe doesn’t show in the cell."},
            {t:"15 kg", b:1, why:"The letters “kg” make it text, so SUM would skip it. Put the unit in the header instead."},
            {t:"3.5", b:0, why:"A decimal number. (In a locale with a decimal comma you would type 3,5.)"}
          ]
        },
        {id:"t1u9-l1-x2", after:2, type:"number",
          q:"A library-loan sheet has the borrowed date `2026-03-02` in B2 and the returned date `2026-03-23` in C2. D2 contains `=C2-B2` and is formatted as a Number. What does D2 show?",
          answer:21,
          tol:0,
          unit:"days",
          why:"Dates are stored as day counts (46083 and 46104 in Excel’s 1900 system), so the subtraction gives 46104 − 46083 = **21** days.",
          wrongs:[
            {v:22, tol:0,
              why:"That counts both the first and the last day. Subtracting dates gives the gap between them: from 2 March to 23 March is 21 days. If you need to count both days, add 1 yourself."
            },
            {v:20, tol:0, why:"That’s one too few. 23 − 2 = 21 days, and both dates are in March, so no month lengths are involved."}
          ],
          hint2:"Subtract the day numbers: both dates are in the same month."
        },
        {id:"t1u9-l1-x7", after:2, type:"mcq",
          q:"Hana types `03/04/2026` for a meeting on 3 April. Her colleague in another country opens the shared sheet and sees March 4. What’s the most reliable way to avoid this?",
          options:[
            {t:"Enter dates as year-month-day, such as 2026-04-03", ok:true,
              why:"Year-month-day has only one reading, and the major apps recognize it as a date. Check the stored date in the formula bar. Each person can then choose a display format they like; the stored date stays the same."
            },
            {t:"Make the text bold so people read it carefully",
              why:"Formatting the look doesn’t change which date was stored. The problem happened when 03/04 was read using one locale’s order."
            },
            {t:"Type the date as text so the app can’t change it",
              why:"The display would stay the same, but you could no longer sort by date or calculate days, and readers would still disagree about what 03/04 means."
            },
            {t:"Nothing can be done, because the colleague’s app is wrong",
              why:"Neither app is wrong: they read day/month order differently. An unambiguous format solves it."
            }
          ]
        },
        {id:"t1u9-l1-x3", after:3, type:"mcq",
          q:"Kenji’s column of cake sales shows 12, 15 and 9, but `=SUM(B2:B4)` shows 21. He notices the 15 is on the left of its cell. What is the most likely cause?",
          options:[
            {t:"The 15 is stored as text, so SUM skips it", ok:true,
              why:"Right. Text lines up on the left by default, and SUM ignores text. 12 + 9 = 21. Converting the 15 to a real number fixes the total."
            },
            {t:"SUM can’t add more than two cells",
              why:"SUM can add thousands of cells. The total is exactly 12 + 9, which points to the 15 being skipped."
            },
            {t:"The cells are formatted with no decimal places",
              why:"Formats change only how values look; they can’t drop a whole value from a total."
            },
            {t:"The spreadsheet needs to be restarted to recalculate",
              why:"Spreadsheets recalculate automatically. The alignment clue shows the 15 is a different kind of value."
            }
          ]
        },
        {id:"t1u9-l6-x2", after:4, type:"mcq", q:"A2 holds `Mei` and B2 holds `Lin`. What does `=A2&B2` show?",
          options:[
            {t:"MeiLin", ok:true,
              why:'Right. & joins exactly what is in the cells, with nothing between them. To add a space, join one in quotes: `=A2&" "&B2`.'
            },
            {t:"Mei Lin", why:'That needs a space joined in the middle: `=A2&" "&B2`. & doesn’t add spaces by itself.'},
            {t:"A2B2", why:"Without quotes, A2 and B2 are cell addresses, so the formula uses what is in those cells."},
            {t:"An error, because you can’t add text", why:"& doesn’t add; it joins text, so there is no error."}
          ]
        }
      ],
      apply:{
        intro:"Watch how your app reads what you type, and calculate with dates. Both tasks **work on a phone**.",
        tasks:[
          {
            t:"See how the app reads what you type (works on a phone, about 10 minutes)",
            app:{
              google:[
                "In an empty column, type `Ana`, `42`, `2026-03-02` and `'15` in four cells, one under another.",
                "Notice which entries are on the left of their cells and which are on the right. Tap or click each cell and compare it with the formula bar.",
                "Optional: type `15 ` (with a space after it) in another cell. Some apps keep it as text; others change it into a number.",
                "Select the date cell and change its format to **Number**. **Computer:** Format → Number → Number. **Phone:** tap the Format button (the letter A with short lines) and look for the number format. The date shows **46083** (perhaps as 46,083.00). Undo."
              ],
              ms:[
                "In an empty column, type `Ana`, `42`, `2026-03-02` and `'15` in four cells, one under another.",
                "Notice which entries are on the left of their cells and which are on the right. Tap or click each cell and compare it with the formula bar.",
                "Optional: type `15 ` (with a space after it) in another cell. Some apps keep it as text; others change it into a number.",
                "Select the date cell and open the **Number Format** box on the **Home** tab (on a phone, open the Home tab from the menu first). Choose **Number**. The date shows **46083** (perhaps 46083.00). Undo."
              ],
              libre:[
                "In an empty column, type `Ana`, `42`, `2026-03-02` and `'15` in four cells, one under another.",
                "Choose **View → Value Highlighting**: text turns black and numbers blue. Which cells are text? Turn it off again from the same menu.",
                "Select the date cell, choose **Format → Cells → Numbers**, pick the **Number** category and click **OK**. The date shows 46083. Undo."
              ],
              apple:[
                "Type `Ana`, `42`, `2026-03-02` and `15` in four cells, one under another.",
                "Notice which entries are on the left and which are on the right.",
                "Select the date cell and open the **Format** sidebar (the paintbrush) → **Cell**. The **Data Format** menu shows Date & Time. Numbers keeps dates as their own type and doesn’t show a serial number."
              ]
            }
          },
          {
            t:"Count the days of a trip or a loan (works on a phone, about 5 minutes)",
            app:{
              all:[
                "Type two real dates from your life as year-month-day, such as the start and end of a trip, in two cells next to each other.",
                "In a third cell, subtract the earlier date from the later one. Check the answer with a calendar.",
                "If the answer appears as a strange date, change the cell’s format to Number."
              ]
            },
            write:"Which entries became text, numbers or dates? What did your date subtraction give?"
          }
        ],
        proof:"A sheet showing a name, a number, a date and the text '15 lined up in different ways, and a date subtraction you checked against a calendar."
      },
      read:[{book:"wss", where:"Chapter 9, Section 9.2 “Text and Numbers in Microsoft Excel” and Section 9.6 “Text and Numbers in Google Sheets”"}]
    },
    {id:"t1u9-l8", title:"Formats, rounding and codes", minutes:90,
      hook:{
        q:"You type the postal code `02134` into a new, empty spreadsheet cell and confirm. What does the cell show?",
        options:["02134", "2134", "An error message", "2,134"],
        answer:1,
        reveal:"**2134.** The app decides that 02134 is a number, and a number has no leading zero, so the zero is dropped. A postal code is a label, not an amount. This lesson shows how formats change the look of a value, how ROUND changes the value itself, and how to keep codes such as postal codes and phone numbers safe."
      },
      goals:[
        "Change how a number looks with a number format, and read scientific notation",
        "Explain why a format doesn’t change the value, and use ROUND when the value itself must change",
        "Keep leading zeros and long codes safe by storing them as text",
        "Explain how automatic conversion damaged gene names in research"
      ],
      learn:[
        {h:"Formats change the look, not the value",
          body:[
            {lead:"Two cells can hold the same number and look completely different."},
            "**Time for this lesson:** about 15 minutes of reading and about 75 minutes of practice. The practice is four Your turn tasks, the Try questions, the check questions and the Apply tasks. Most of it **works on a phone**; one task is easier on a computer.",
            "A [[number-format|number format]] controls how a value is **displayed**: decimal places, a currency symbol, a percent sign, a date style. It does not change the value the cell holds.",
            {
              table:[
                ["The cell holds", "Format", "The cell shows"],
                ["`0.25`", "Percent", "25%"],
                ["`0.25`", "Fraction", "1/4"],
                ["`1234.5`", "Currency, 2 decimals", "$1,234.50 or 1.234,50 € (depends on the locale)"],
                ["`46083`", "Date", "2026-03-02, 02/03/2026 or 3/2/2026"],
                ["`1.26`", "Number, 1 decimal", "1.3"],
                ["`300000`", "Scientific", "3.00E+05"]
              ]
            },
            "The last row uses [[scientific-notation|scientific notation]], a short way to write very large or very small numbers. `3.00E+05` means 3 × 100,000 = 300,000: move the decimal point 5 places to the right. `2.50E-01` means 0.25: move it 1 place to the left.",
            "The 1.26 row can fool you. Suppose A1 and A2 both hold `1.26`, formatted to show one decimal place. They both display **1.3**. A3 holds `=A1+A2`, also showing one decimal. You might expect 2.6, but A3 shows **2.5**, because the real total is 2.52. Nothing is broken: the display is rounded, the values are not.",
            {key:"The cell shows the format. The formula bar shows the value. Calculations always use the value."},
            "Where the menus are: Excel uses the **Number Format** box on the Home tab ([[kbd:Ctrl]] + [[kbd:1]] opens all the options on a computer). Google Sheets uses **Format → Number** on a computer; in the phone app, tap the **Format** button (the letter A with short lines) and look for the number format. LibreOffice Calc uses **Format → Cells → Numbers**. Numbers uses the **Format** sidebar → **Cell** tab → **Data Format**.",
            {h:"Your turn 1 · easiest on a computer · about 8 minutes"},
            "In your own sheet, type `1.26` in A1 and in A2, and `=A1+A2` in A3. Set all three cells to show **one** decimal place (the Apply task says where the decimal buttons are). Expected: they show **1.3, 1.3 and 2.5**. Tap each cell: the formula bar shows 1.26, 1.26 and the formula. The value in A3 is 2.52."
          ]
        },
        {h:"ROUND changes the value",
          body:[
            "A number format only changes the display. The `ROUND` function changes the **value**. It takes two arguments: the number, and how many decimal places to keep. `=ROUND(number, places)`.",
            {
              table:[
                ["Formula", "Result"],
                ["`=ROUND(12.3456, 2)`", "12.35"],
                ["`=ROUND(12.3456, 0)`", "12"],
                ["`=ROUND(1234.5, -2)`", "1200 (negative digits round to tens, hundreds…)"]
              ]
            },
            "Which should you use? **Format** when you only want a tidy display and later calculations should use full precision. **ROUND** when the rounded amount is the real-world amount, such as money that will actually be paid.",
            {
              ex:"Three friends split a bill.\nB2: 100\nC2, D2, E2: =$B$2/3\nEach holds 33.333…\nFormatted to 2 decimals: 33.33\nF2: =SUM(C2:E2) shows 100.00\n\nBut three payments of 33.33 = 99.99.\n\nWith =ROUND($B$2/3, 2) in C2:E2,\neach share really is 33.33 and F2\nshows 99.99: one person\nmust pay 0.01 more.",
              label:"Worked example: when the display hides a cent",
              mono:true
            },
            {h:"Your turn 2 · works on a phone · about 5 minutes"},
            "Open the practice sheet (B3 holds 30). Type each formula and tap Check. (a) `=B3/7` (b) `=ROUND(B3/7,2)` (c) `=ROUND(B3/7,0)`. The gold cell shows **4.29**, **4.29** and **4.00**, because this column is set to show two decimal places. The lab’s message shows the real values: **4.285714286**, **4.29** and **4**. The first one only looks rounded; ROUND really changed the other two.",
            {lab:"fl-add", t:"Your turn 2: ROUND on the practice sheet"},
            {h:"Your turn 3 · works on a phone · about 5 minutes"},
            "Give the average rating rounded to 1 decimal place. A function can go inside another one: `ROUND(AVERAGE(…), 1)`. Expected: **4.2**. If you try ROUNDUP, the lab’s message mentions 4.33. That number comes from one of its hidden test copies, not from the sheet you see.",
            {lab:"fl-round", t:"Your turn 3: round, don’t just hide"}
          ]
        },
        {h:"Codes that look like numbers",
          body:[
            "Phone numbers, postal codes, product codes, student IDs and bank account numbers are made of digits, but they are **labels**, not quantities. Nobody adds two phone numbers together. Treating them as numbers causes two kinds of damage:",
            {
              list:[
                "**[[leading-zero|Leading zeros]] vanish.** Type the postal code `02134` or the phone number `0412555019` into a cell with the usual automatic format, and the app stores 2134 and 412555019.",
                "**Long numbers lose digits.** Excel keeps at most 15 significant digits. Microsoft’s support article explains that digits after the 15th become zeros, so a 16-digit card or account number is changed without warning.",
                "**Some codes become dates or other numbers.** A code such as `1-2` (a size or an age band) can become a date, such as 2 January. A code such as `3E5` can become 300000 in scientific notation."
              ]
            },
            {key:"If you’ll never do arithmetic on it, store it as text."},
            {h:"Keep a code exactly as typed"},
            "There are two ways to do it:",
            {
              ol:[
                "**Format the cells as Text before you type or paste.** Excel: Number Format box → Text. Google Sheets: Format → Number → Plain text (on a phone, look for Plain text under the Format button). LibreOffice Calc: Format → Cells → Numbers → Text. Numbers: Format sidebar → Cell → Data Format → Text. Changing the format afterwards doesn’t bring back zeros that are already gone.",
                "**Type an apostrophe first**, as in `'02134`. Excel, Google Sheets and LibreOffice Calc store the entry as text and don’t show the apostrophe in the cell."
              ]
            },
            {h:"Your turn 4 · works on a phone · about 6 minutes"},
            "In your own sheet, type `02134` in one cell. Expected: **2134**. In the next cell, type `'02134`. Expected: **02134**, on the left of the cell. Then set an empty cell to Text (Plain text) first and type `0412555019`. Expected: the zero stays."
          ]
        },
        {h:"A cautionary tale: genes that turned into dates",
          body:[
            "Human genes have short symbols, and some of them look like dates to a spreadsheet: `SEPT2` (a gene named Septin 2) or `MARCH1`. Excel, with its default settings, turns them into dates such as 2-Sep and 1-Mar. Long gene identifiers containing an E, such as `2310009E13`, can become numbers in scientific notation.",
            "In 2016, researchers Mark Ziemann, Yotam Eren and Assam El-Osta checked the supplementary spreadsheet files of published genomics papers. They found these errors in **about one-fifth** of the papers with gene lists in Excel files. A follow-up study in 2021 found the problem had grown. It found errors in about **31%** of the articles it checked (3,436 of 11,117 published from 2014 to 2020).",
            {h:"After the study"},
            "Two things changed afterwards:",
            {
              list:[
                "The HUGO Gene Nomenclature Committee names human genes. It renamed the affected symbols (the change was widely reported in 2020): `SEPT1` became `SEPTIN1` and `MARCH1` became `MARCHF1`.",
                "Microsoft added **Automatic Data Conversion** settings to Excel for Microsoft 365 and Excel 2024. You can stop Excel removing leading zeros, shortening long numbers to 15 digits, turning digits around an E into scientific notation, and turning letters-plus-numbers such as `JAN1` into dates. On Windows they’re in **File → Options → Data**; on a Mac, **Excel → Preferences → Edit** (called **Settings** in newer versions). They also apply when you open a .csv file."
              ]
            },
            "The lesson isn’t “Excel is bad”. Every spreadsheet app guesses what you meant, and guesses can be wrong. Scientists with years of training lost data this way, so it’s nothing to be embarrassed about. The protective habits are the same everywhere: set codes to Text **before** entering them, and look at your data after any paste or import."
          ]
        },
        {h:"Common misconceptions",
          body:[
            {
              list:[
                "**“What I see in the cell is what’s stored.”** The format may hide decimals or show a date for a number. Check the formula bar.",
                "**“Rounding with a format and with ROUND is the same.”** A format changes the look. ROUND changes the value that later formulas use.",
                "**“Phone numbers are numbers.”** They are codes. Store them as text, so zeros and plus signs survive.",
                "**“Changing the format will bring back a lost zero.”** A format can’t restore digits that were removed when the value was stored."
              ]
            }
          ]
        }
      ],
      try:[
        {id:"t1u9-l1-x4", after:0, type:"number",
          q:"A1 and A2 both contain `1.26`. A1, A2 and A3 are all formatted to show **one** decimal place, so A1 and A2 both display 1.3. A3 contains `=A1+A2`. What does A3 display?",
          answer:2.5,
          tol:0.001,
          unit:"",
          why:"The formula adds the stored values: 1.26 + 1.26 = 2.52. Shown with one decimal place, 2.52 displays as **2.5**. The display rounds the result; it doesn’t add the rounded displays.",
          wrongs:[
            {v:2.6, tol:0.001,
              why:"That adds what the cells **show** (1.3 + 1.3). Formulas use the stored values, 1.26 + 1.26 = 2.52, which displays as 2.5."
            },
            {v:2.52, tol:0.001,
              why:"2.52 is the value A3 holds, and the formula bar would show it. But A3 is formatted to one decimal place, so the cell displays 2.5."
            }
          ]
        },
        {id:"t1u9-l1-x5", after:0, type:"match",
          q:"Every one of these cells holds the same value, `0.25`. Match each number format with what the cell displays.",
          pairs:[
            ["Percent, no decimals", "25%", "Percent multiplies the displayed value by 100 and adds a % sign. The stored value is still 0.25."],
            ["Fraction", "1/4", "A fraction format shows 0.25 as a quarter."],
            [
              "Number, 0 decimal places",
              "0",
              "0.25 rounded to a whole number is 0 for display, but the cell still holds 0.25, so a formula using it gets 0.25."
            ],
            ["Scientific, 2 decimals", "2.50E-01", "Scientific notation shows 2.50 × 10⁻¹, which is 0.25."],
            ["Number, 2 decimal places", "0.25", "Two decimal places show the value exactly."]
          ]
        },
        {id:"t1u9-l1-x8", after:0, type:"explain",
          q:"Cells B2 and B3 both show 0.3. B4 holds `=B2+B3` and shows 0.5, not 0.6. Explain what is going on, and how you could check.",
          size:"2–3 sentences",
          hint:"What does a number format change: the value or the look?",
          model:"A number format changes only how a value looks, not the value the cell holds. Here B2 and B3 probably each hold 0.25, set to show one decimal place, so they display 0.3. The formula adds the real values, 0.25 + 0.25 = 0.5, which displays as 0.5. Nothing is broken: the display is rounded, the values are not. Tapping a cell and looking at the formula bar shows the real value.",
          points:[
            "Says a format changes the look, not the stored value",
            "Says the cells hold more decimals than they show (such as 0.25)",
            "Says calculations use the real values",
            "Says the formula bar shows the real value"
          ]
        },
        {id:"t1u9-l3-x6", after:1, type:"mcq",
          q:"Ana splits a 100.00 bill between three people with `=B2/3` in three cells, formatted to two decimals. Each shows 33.33 and their SUM shows 100.00. Each person then pays exactly 33.33. What’s going on?",
          options:[
            {t:"The cells hold 33.333…; the format hides the extra digits", ok:true,
              why:"Right. The stored shares add to exactly 100, but real payments of 33.33 add to 99.99. Formatting changes the display, not the value, so the SUM adds the unrounded shares. If the rounded amount is what people actually pay, use =ROUND(B2/3, 2), and the SUM will show 99.99."
            },
            {
              t:"Formatting to two decimals rounds the stored values, so the SUM is wrong",
              why:"Formatting doesn’t change stored values; that’s why the SUM still shows 100.00. ROUND is the function that changes values."
            },
            {t:"Spreadsheets can’t divide by 3 accurately",
              why:"The division is as accurate as it needs to be. The mismatch comes from rounding real payments while the sheet uses unrounded values."
            },
            {t:"The SUM function adds an extra cent to round totals", why:"SUM adds the stored values exactly. Three times 33.333… is 100."}
          ]
        },
        {id:"t1u9-l2-x7", after:1, type:"mcq",
          q:"Dmitri copies `=ROUND(B2,2)` from an English tutorial into a spreadsheet whose locale uses a comma as the decimal mark. The app says the formula has an error. What’s the most likely fix?",
          options:[
            {t:"Use a semicolon between the arguments: `=ROUND(B2;2)`", ok:true,
              why:"In locales where the comma is the decimal mark, it can’t also separate arguments, so apps expect semicolons there. The formula itself is fine."
            },
            {t:"Reinstall the spreadsheet app", why:"Nothing is broken. The app is following its locale’s rules for writing formulas."},
            {t:"Remove the parentheses: `=ROUND B2,2`", why:"Functions always need parentheses around their arguments. The separator is the problem."},
            {t:"Write the number of decimals as a word: `=ROUND(B2,two)`",
              why:"Arguments must be numbers or references; a word would cause a #NAME? error. The comma separator is what doesn’t fit this locale."
            }
          ]
        },
        {id:"t1u9-l1-x1", after:2, type:"sort",
          q:"Lucía is setting up a sheet for her community choir. For each column, should the values be stored as numbers or as text?",
          buckets:["Store as a number", "Store as text"],
          items:[
            {t:"Phone numbers, such as 0412 555 019", b:1,
              why:"A phone number is a label. As a number it would lose its leading zero and its spaces, and adding phone numbers means nothing."
            },
            {t:"Age in years", b:0, why:"You might average ages or count members over 60, so this is a real quantity."},
            {t:"Postal codes, such as 02134", b:1,
              why:"A postal code is a code. As a number, 02134 becomes 2134, which is a different (or invalid) postal code."
            },
            {t:"Annual fee paid, such as 45.00", b:0,
              why:"You’ll add up fees and check who paid how much, so it must be a number. A currency format can show the symbol."
            },
            {t:"Membership card number with 16 digits", b:1,
              why:"Excel keeps only 15 significant digits, so the 16th would become 0. It’s a label anyway."
            },
            {t:"Number of concerts attended", b:0, why:"A count you might total or average: a real number."}
          ]
        },
        {id:"t1u9-l1-x6", after:3, type:"spot",
          q:"Tomás is about to paste this list into a new Excel sheet with the default settings. Tap every entry whose **stored value** Excel is likely to change.",
          ask:"will probably have its value changed",
          mono:true,
          parts:[
            "Gene: ",
            {t:"SEPT2", flag:true,
              why:"Letters followed by a number that look like a month and day: Excel turns this into a date, 2-Sep. That’s exactly the gene-name problem."
            },
            "\nPostal code: ",
            {t:"02134", flag:true, why:"In the automatic format the leading zero is removed and 2134 is stored."},
            "\nName: ",
            {t:"Ana Souza", flag:false, why:"Ordinary text stays as typed."},
            "\nAmount: ",
            {t:"12.50", flag:false,
              why:"A real number. It may be shown as 12.5, but the stored number is still what Tomás meant: only the look changes."
            },
            "\nAge band: ",
            {t:"1-2", flag:true,
              why:"Two numbers with a hyphen look like a day and month, so Excel stores a date (such as 2 January or 1 February, depending on locale)."
            },
            "\nBatch code: ",
            {t:"3E5", flag:true,
              why:"Digits around an E are read as scientific notation: 3 × 10⁵, shown as 3.00E+05. Microsoft’s Automatic Data Conversion page lists this conversion."
            },
            "\nCity: ",
            {t:"Lagos", flag:false, why:"Plain text; nothing to convert."}
          ]
        }
      ],
      apply:{
        intro:"Keep codes safe and watch display rounding in your own app. The first task **works on a phone**. The second is easiest on a computer, where the decimal buttons are easy to find.",
        tasks:[
          {t:"Keep a leading zero (works on a phone, about 10 minutes)",
            app:{
              ms:[
                "In B1 type `02134` and press [[kbd:Enter]]. The zero disappears.",
                "In B2 type `'02134` (apostrophe first). The zero stays, and desktop Excel may show a small green triangle saying the number is stored as text. That’s what you want here.",
                "Select C1:C5, set the **Number Format** box to **Text**, then type `0412555019` in C1. The zero stays.",
                "Desktop Excel only: look at **File → Options → Data → Automatic Data Conversion** (on a Mac, **Excel → Preferences → Edit**, or **Settings** in newer versions). Read the options; you don’t need to change them."
              ],
              google:[
                "In B1 type `02134`. The zero disappears.",
                "In B2 type `'02134`. The zero stays.",
                "Select C1:C5, choose **Format → Number → Plain text**, then type `0412555019` in C1. The zero stays.",
                "**Phone:** to set a column to text, select the cells, tap the Format button (the letter A with short lines) and look for **Plain text** among the number formats."
              ],
              libre:[
                "In B1 type `02134`. The zero disappears.",
                "In B2 type `'02134`. The zero stays.",
                "Select C1:C5, choose **Format → Cells → Numbers**, pick the **Text** category, click **OK**, then type `0412555019` in C1."
              ],
              apple:[
                "In an empty cell type `02134`. The zero disappears.",
                "Select a few empty cells, open **Format → Cell → Data Format** and choose **Text**.",
                "Type `02134` and `0412555019` into those cells. The zeros stay."
              ]
            }
          },
          {t:"Watch display rounding (easiest on a computer, about 10 minutes)",
            app:{
              all:[
                "In two cells type `1.26`. In a third cell type `=` followed by the two cell references joined with `+`, for example `=D1+D2`.",
                "Format all three cells to show one decimal place. In Excel, use **Decrease Decimal** on the Home tab. In Google Sheets on a computer, use the **.0←** button on the toolbar. In LibreOffice, use **Format → Cells → Numbers**, decimal places 1. In Numbers, use **Format → Cell → Data Format → Number**, decimals 1. Phone apps may have decimal buttons too; if you can’t find them, do this task on a computer.",
                "The cells show 1.3, 1.3 and 2.5. Click each one and read the real value in the formula bar."
              ]
            },
            write:"Which values did the formula bar show? Why did the third cell show 2.5?"
          }
        ],
        proof:"A code with its leading zero kept, and a note of the stored and displayed values in the rounding test."
      },
      read:[
        {book:"wss",
          where:"Chapter 9, Section 9.2 “Text and Numbers in Microsoft Excel” (Table 9.1 lists the number formats)",
          note:"One slip in 9.2: its scientific-notation example says 644362623 “would be 6.44E+9”; it’s 6.44E+08 (about 644 million)."
        }
      ]
    },
    {id:"t1u9-l9", title:"Decisions with IF", minutes:70,
      hook:{
        q:'A bakery sheet flags flour with `=IF(C2<10, "Reorder", "OK")`. There are exactly 10 bags left, so C2 holds 10. What does the cell show?',
        options:["Reorder", "OK", "An error", "10"],
        answer:1,
        reveal:"**OK.** The condition asks whether C2 is less than 10, and 10 isn’t less than 10, so IF gives its second answer. Boundaries like this catch everyone out: decide whether exactly 10 should count, then test that exact value. This lesson covers comparisons and the IF function."
      },
      goals:[
        "Write comparisons with = < > <= >= and <>, and read their TRUE or FALSE result",
        "Write IF formulas that give text or numbers",
        "Test the boundary value, and choose between < and <=",
        "Read an IF inside another IF, with three possible results"
      ],
      learn:[
        {h:"Comparisons give TRUE or FALSE",
          body:[
            {lead:"A spreadsheet can answer yes-or-no questions about your data."},
            "**Time for this lesson:** about 10 minutes of reading and about 60 minutes of practice. The practice is four Your turn tasks, the Try questions, the check questions and the Apply task. Everything **works on a phone**.",
            {h:"The comparison operators"},
            "A [[comparison-operator|comparison]] checks two values and gives one of the two logical values: `TRUE` or `FALSE`. These are the comparison operators, with B2 holding 50:",
            {
              table:[
                ["Operator", "Means", "Example", "Result"],
                ["`=`", "equal to", "`=B2=50`", "TRUE"],
                ["`<>`", "not equal to", "`=B2<>50`", "FALSE"],
                ["`>`", "greater than", "`=B2>50`", "FALSE"],
                ["`<`", "less than", "`=B2<60`", "TRUE"],
                ["`>=`", "greater than or equal to", "`=B2>=50`", "TRUE"],
                ["`<=`", "less than or equal to", "`=B2<=49`", "FALSE"]
              ]
            },
            "Type `>=` as two characters, `>` and then `=`. The order matters: `=>` and `=<` are not operators, so a formula that uses them doesn’t work. Signs such as ≥ don’t work in formulas either. In `=B2=50`, the first `=` starts the formula and the second one compares.",
            {h:"Your turn 1 · works on a phone · about 5 minutes"},
            "Open the practice sheet (B2 = 12, B3 = 30, B4 = 18). Type each comparison and tap Check. (a) `=B3>20` (b) `=B4>20` (c) `=B2=12` (d) `=B2<>12`. Expected: **TRUE, FALSE, TRUE, FALSE**. The lab adds a note that the challenge needs a value, not TRUE or FALSE. You can ignore it here.",
            {lab:"fl-add", t:"Your turn 1: comparisons on the practice sheet"}
          ]
        },
        {h:"IF chooses between two results",
          body:[
            "`IF` turns a comparison into a result you choose: `=IF(condition, value_if_true, value_if_false)`. It has three arguments: the test, what to show if the test is TRUE, and what to show if it is FALSE.",
            {
              ex:'Bakery stock: C2 holds how many bags of flour are left.\n\n=IF(C2<10, "Reorder", "OK")\n\nC2 = 6   →  Reorder\nC2 = 14  →  OK\nC2 = 10  →  OK   (10 is not less than 10)',
              label:"Worked example: a reorder flag",
              mono:true
            },
            {
              list:[
                "Text results go in straight double quotes. Without them, `=IF(C2<10, Reorder, OK)` gives an error called `#NAME?`, because the app looks for something named Reorder.",
                "Watch the boundary: `<` or `<=`? Should exactly 10 bags trigger a reorder? Decide, then test that exact value.",
                'Phone keyboards sometimes type curly quotes (“ ”). Formulas need straight ones ("). The Formula Lab’s `"` key always types a straight quote.'
              ]
            },
            {h:"Your turn 2 · works on a phone · about 5 minutes"},
            "The passing score is 50. In C2, show **Pass** for a score of 50 or more, and otherwise **Try again**. The lab copies your formula down to C6. Expected: **Pass, Try again, Pass, Pass, Try again**. Priya’s score is exactly 50, so she must get Pass.",
            {lab:"fl-if", t:"Your turn 2: Pass or Try again, and check the boundary"}
          ]
        },
        {h:"Numbers as results",
          body:[
            "The results of IF can also be numbers or calculations. Numbers go **without** quotes, so you can add them up later.",
            {
              ex:"A 10% bonus for sales of 50 or more:\n\n=IF(B2>=50, B2*0.1, 0)\n\nB2 = 64  →  6.4   (64 × 0.1)\nB2 = 40  →  0",
              label:"Worked example: a calculation as the result",
              mono:true
            },
            {h:"Your turn 3 · works on a phone · about 5 minutes"},
            "Shipping is free for orders of 40 or more; otherwise it costs 5. In C2, show the shipping cost for the order in B2. Expected for the five orders: **5.00, 0.00, 0.00, 5.00, 0.00**. The order of exactly 40 ships free.",
            {lab:"fl-ifcalc", t:"Your turn 3: IF with numbers"}
          ]
        },
        {h:"More than two results",
          body:[
            "One IF gives two results. For three, put a second IF in the place of the “false” result. This is called **nesting**.",
            {
              ex:'=IF(B2>=80, "A", IF(B2>=65, "B", "C"))\n\nB2 = 85  →  A   (85 ≥ 80)\nB2 = 70  →  B   (not ≥ 80, but ≥ 65)\nB2 = 50  →  C   (neither)',
              label:"Worked example: three grades",
              mono:true
            },
            "The app checks the tests in order and stops at the first TRUE one. So start with the highest band. More than two or three levels become hard to read and check; Lesson 9 shows a lookup table that does the same job more simply.",
            {h:"Your turn 4 · works on a phone · about 5 minutes"},
            "Open the Pass challenge again and use it as a practice sheet. Type the three-grade formula above in C2 and tap Check. The lab copies it down for the scores 72, 44, 50, 91 and 38. Expected: **B, C, C, A, C**. (The lab says “Not quite yet”, because that challenge wants Pass or Try again.)",
            {lab:"fl-if", t:"Your turn 4: a nested IF on the practice sheet"}
          ]
        },
        {h:"Common misconceptions",
          body:[
            {
              list:[
                "**“Words in IF don’t need quotes.”** Text results always need straight double quotes. Numbers don’t.",
                "**“`>` and `>=` are nearly the same.”** They differ at exactly one value, the boundary, and that is where most IF mistakes are.",
                '**“Quotes around numbers are harmless.”** `"0"` is text, so you can’t add it up later.',
                "**“≥ is fine in a formula.”** Type `>=` as two characters."
              ]
            }
          ]
        }
      ],
      try:[
        {id:"t1u9-l9-x1", after:0, type:"mcq", q:"B2 holds 49. What does `=B2>=50` show?",
          options:[
            {t:"FALSE", ok:true, why:"Right. 49 is not greater than or equal to 50, so the comparison is FALSE."},
            {t:"TRUE", why:"49 is less than 50, so “greater than or equal to 50” is not true."},
            {t:"49", why:"A comparison doesn’t show the value. It shows TRUE or FALSE."},
            {t:"An error", why:"Comparing two numbers is fine. The result is TRUE or FALSE."}
          ]
        },
        {id:"t1u9-l9-x2", after:1, type:"mcq",
          q:"A library charges a late fee when a book is out for **more than** 21 days. C2 holds the number of days. Which formula shows “On time” for exactly 21 days?",
          options:[
            {t:'`=IF(C2>21, "Late", "On time")`', ok:true,
              why:"Right. 21 is not more than 21, so the test is FALSE and the formula shows On time. 22 days or more shows Late."
            },
            {t:'`=IF(C2>=21, "Late", "On time")`', why:"With `>=`, exactly 21 days counts as Late. The rule says “more than 21”."},
            {t:'`=IF(C2<21, "Late", "On time")`', why:"This reverses the results: short loans would be Late."},
            {t:"`=IF(C2>21, Late, On time)`", why:"The test is right, but the words have no quotes, so the app shows #NAME?."}
          ]
        },
        {id:"t1u9-l9-x3", after:2, type:"number", q:"B2 holds 64. What does `=IF(B2>=50, B2*0.1, 0)` show?", answer:6.4, tol:0.001, unit:"", why:"64 ≥ 50 is TRUE, so IF gives its second argument: 64 × 0.1 = **6.4**.",
          wrongs:[
            {v:0, tol:0.001, why:"0 is the result when the test is FALSE. 64 is at least 50, so the test is TRUE."},
            {v:64, tol:0.001, why:"The TRUE result is B2*0.1, a calculation, not B2 itself: 64 × 0.1 = 6.4."},
            {v:5, tol:0.001, why:"That is 50 × 0.1. The formula multiplies B2, which holds 64: 6.4."}
          ]
        },
        {id:"t1u9-l9-x4", after:3, type:"spot",
          q:"Each formula should show Pass for a score in B2 of 50 or more, and Retake otherwise. Tap every formula that won’t work.",
          ask:"won’t work",
          mono:true,
          parts:[
            {t:'=IF(B2>=50,"Pass","Retake")', flag:false, why:"Correct: the test, then the two text results in straight quotes."},
            "\n",
            {t:'=IF(B2=>50,"Pass","Retake")', flag:true, why:"`=>` is not an operator. Greater than or equal to is written `>=`."},
            "\n",
            {t:"=IF(B2>=50,Pass,Retake)", flag:true,
              why:"The words have no quotes, so the app looks for names called Pass and Retake and shows #NAME?."
            },
            "\n",
            {t:'=IF(B2<50,"Retake","Pass")', flag:false, why:"Correct, written the other way round: under 50 gives Retake, anything else gives Pass."},
            "\n",
            {t:"=IF(B2>=50,“Pass”,“Retake”)", flag:true,
              why:'These are curly quotes (“ ”), often typed by phone keyboards. Formulas need straight quotes (").'
            }
          ]
        }
      ],
      apply:{
        intro:"Use IF on a small stock list of your own. This task **works on a phone**.",
        tasks:[
          {t:"Flag what to reorder (works on a phone, about 15 minutes)",
            app:{
              all:[
                "Type a short list: `Item` in A1 and `In stock` in B1, then five items with the numbers 3, 12, 10, 0 and 25 in B2:B6.",
                'In C1 type `Status`. In C2 type `=IF(B2<10, "Reorder", "OK")` and copy it down to C6. Expected: **Reorder, OK, OK, Reorder, OK**.',
                "In D1 type `Order`. In D2 type `=IF(B2<10, 20-B2, 0)` and copy it down: how many to order to bring each item up to 20. Expected: **17, 0, 0, 20, 0**.",
                "Change the 10 in B4 to 9. Expected: C4 shows Reorder and D4 shows 11.",
                "Decide whether exactly 10 should trigger a reorder. If yes, change `<` to `<=` in C2 and D2 and copy them down again."
              ]
            },
            write:"Which boundary did you choose for a reorder, and why?"
          }
        ],
        proof:"A stock list where IF shows Reorder or OK and how many to order, and a boundary you chose on purpose."
      },
      read:[{book:"wss", where:"Chapter 10, Section 10.3 “Using Arithmetic, Statistical, and Logical Functions”: “Logical Functions” (IF)"}]
    },
    {id:"t1u9-l10", title:"Counting and adding with conditions", minutes:70,
      hook:{
        q:'`=COUNTIF(B2:B9, "Done")` counts the cells that say Done. Does it also count a cell that says “done”, with a small d?',
        options:[
          "Yes: COUNTIF ignores capital letters",
          "No: COUNTIF matches capital letters exactly",
          "Only in Excel",
          "Only if the cell is formatted as text"
        ],
        answer:0,
        reveal:"**Yes.** COUNTIF ignores the difference between capital and small letters. It does **not** ignore extra spaces: “Done ” with a space at the end doesn’t match. This lesson shows how to count and add up only the rows that meet a condition."
      },
      goals:[
        "Count matching cells with COUNTIF, using text and comparison criteria",
        "Add up matching rows with SUMIF and its sum range",
        "Take a criterion from a cell, so one formula answers many questions",
        "Know when to use COUNTIFS and SUMIFS"
      ],
      learn:[
        {h:"COUNTIF: count what matches",
          body:[
            {lead:"Often you want a count or a total for just some rows: how many tasks are done, how much was spent on food."},
            "**Time for this lesson:** about 10 minutes of reading and about 60 minutes of practice. The practice is five Your turn tasks, the Try questions, the check questions and the Apply task. Everything **works on a phone**.",
            "`COUNTIF(range, criterion)` has two arguments: **where to look**, and **what to look for**. The thing to look for is called the [[criterion]] (the condition). COUNTIF counts the cells in the range that meet it.",
            "The Okafor family is sharing the costs of a reunion:",
            {
              ex:"   A      B          C\n1  Date   Category   Amount\n2  06-01  Food       120\n3  06-01  Venue      300\n4  06-02  Food       80\n5  06-02  Transport  45\n6  06-03  Food       60",
              label:"The reunion costs table",
              mono:true
            },
            {ex:'=COUNTIF(B2:B6, "Food")   →  3\n(rows 2, 4 and 6 say Food)', label:"Worked example: how many Food items?", mono:true},
            {
              list:[
                'Text criteria go in straight double quotes: `"Food"`.',
                'Capital letters don’t matter: `"food"` matches Food.',
                "Spaces do matter: an entry “Food ” with a space at the end doesn’t match. Lesson 11 shows how to keep entries consistent."
              ]
            },
            {h:"Your turn 1 · works on a phone · about 4 minutes"},
            'In B9, count the tasks with the status **Done**. Expected: **3**. Then try `=COUNTIF(B2:B8,"Done ")`, with a space before the closing quote, and read the lab’s message.',
            {lab:"fl-countif", t:"Your turn 1: count the done tasks"}
          ]
        },
        {h:"Comparisons as criteria",
          body:[
            "A criterion can also be a comparison. Write the comparison sign and the number together, **inside** the quotes:",
            {
              table:[
                ["Criterion", "Matches"],
                ['`">100"`', "numbers over 100"],
                ['`">=100"`', "numbers of 100 or more"],
                ['`"<50"`', "numbers under 50"],
                ['`"<>Food"`', "anything except Food"]
              ]
            },
            {
              ex:'Amounts in C2:C6: 120, 300, 80, 45, 60\n\n=COUNTIF(C2:C6, ">100")   →  2\n(only 120 and 300)',
              label:"Worked example: how many amounts are over 100?",
              mono:true
            },
            {h:"Your turn 2 · works on a phone · about 4 minutes"},
            "In B10, count the orders of **100 or more**. One order is exactly 100, and it must be counted. Expected: **4** (the lab shows 4.00, because that column is set to show money).",
            {lab:"fl-countifnum", t:"Your turn 2: COUNTIF with a comparison"}
          ]
        },
        {h:"SUMIF: add what matches",
          body:[
            "`SUMIF(range, criterion, [sum_range])` checks the condition in the first range, and adds the matching rows from the **sum range**. Help pages show optional arguments in square brackets, like `[sum_range]`. If you leave the sum range out, SUMIF adds the checked cells themselves.",
            {
              table:[
                ["Question", "Formula", "Result"],
                ["How many Food items?", '`=COUNTIF(B2:B6, "Food")`', "3"],
                ["How much on Food?", '`=SUMIF(B2:B6, "Food", C2:C6)`', "260"],
                ["How many amounts over 100?", '`=COUNTIF(C2:C6, ">100")`', "2"],
                ["Total of amounts over 100?", '`=SUMIF(C2:C6, ">100")`', "420"]
              ]
            },
            {
              ex:'=SUMIF(B2:B6, "Food", C2:C6)\n\nRow 2: Food  →  add 120\nRow 3: Venue →  skip\nRow 4: Food  →  add 80\nRow 5: Transport → skip\nRow 6: Food  →  add 60\n\nTotal: 260',
              label:"Worked example: SUMIF row by row",
              mono:true
            },
            {h:"Your turn 3 · works on a phone · about 5 minutes"},
            "In C10, add up the hours worked by **Amara**. Names are in column A and hours in column C. Expected: **11**.",
            {lab:"fl-sumif", t:"Your turn 3: add up one person’s hours with SUMIF"}
          ]
        },
        {h:"Criteria from a cell",
          body:[
            "Instead of typing a name into the formula, you can point at a cell that holds it. Then one formula answers many questions: change the cell, and the answer changes.",
            {
              ex:"E2 holds a name, such as Amara.\n\n=SUMIF(A2:A6, E2, C2:C6)\n\nNo quotes around E2: it is a cell address.",
              label:"Worked example: the name comes from a cell",
              mono:true
            },
            'Don’t put quotes around E2. Quotes mean “this exact text”, so `"E2"` makes SUMIF look for someone whose name is the two characters E2. Nobody has that name, so the answer is 0.',
            'To combine a comparison with a cell, join them with `&` (Lesson 5): `">="&E2`. With 60 in E2, this becomes the criterion `">=60"`. Writing `">=E2"` doesn’t work: inside quotes, E2 is just two letters.',
            {h:"Your turn 4 · works on a phone · about 4 minutes"},
            "In E3, add up the hours for whoever’s name is in E2. Expected with Amara in E2: **5.5**.",
            {lab:"fl-sumifcell", t:"Your turn 4: SUMIF from a cell"},
            {h:"Your turn 5 · works on a phone · about 5 minutes · a stretch"},
            "The passing score is in E2. In E3, count the scores at or above it. Expected with 60 in E2: **4**.",
            {lab:"fl-countifcell", t:"Your turn 5: a criterion with an operator and a cell"}
          ]
        },
        {h:"Two or more conditions",
          body:[
            "COUNTIFS and SUMIFS take several pairs of range and criterion. A row is counted, or added, only when it meets **all** the conditions.",
            {
              ex:'=COUNTIFS(B2:B6, "Food", C2:C6, ">100")   →  1\n(only the Food row with 120)\n\n=SUMIFS(C2:C6, B2:B6, "Food", C2:C6, ">50")  →  260',
              label:"Worked example: two conditions on the reunion table",
              mono:true
            },
            "Note the order in SUMIFS: the sum range comes **first**, unlike SUMIF. All of these functions work in Excel, Google Sheets, LibreOffice Calc and Numbers."
          ]
        },
        {h:"Common misconceptions",
          body:[
            {
              list:[
                "**“COUNTIF is case-sensitive.”** It ignores capital letters. It doesn’t ignore spaces.",
                '**“The comparison sign goes outside the quotes.”** Write `">100"`, with the sign inside.',
                '**“A cell address in quotes still points at the cell.”** `"E2"` is the text E2. Leave the quotes off, or join with `&`.',
                "**“SUMIF without a sum range adds the other column.”** Without the third argument, it adds the cells it checked."
              ]
            }
          ]
        }
      ],
      try:[
        {id:"t1u9-l10-x1", after:1, type:"number",
          q:'Scores in B2:B8 are 45, 70, 50, 88, 50, 39 and 61. What does `=COUNTIF(B2:B8, ">=50")` return?',
          answer:5,
          tol:0,
          unit:"",
          why:"Scores of 50 or more: 70, 50, 88, 50 and 61. That is **5**. Both 50s count, because the criterion is “greater than or equal to”.",
          wrongs:[
            {v:3, tol:0, why:'That leaves out the two scores of exactly 50, as `">50"` would. `">=50"` includes them: 5.'},
            {v:2, tol:0, why:"2 is the number of scores **under** 50 (45 and 39). The criterion counts 50 or more: 5."},
            {v:7, tol:0, why:"7 is the number of cells. COUNTIF counts only the ones that meet the criterion: 5."}
          ]
        },
        {id:"t1u9-l3-x3", after:2, type:"number",
          q:'Category in B2:B7: Bus, Food, Bus, Rent, Bus, Food. Amount in C2:C7: 12, 40, 8, 300, 15, 25. What does `=SUMIF(B2:B7, "Bus", C2:C7)` return?',
          answer:35,
          tol:0,
          unit:"",
          why:"SUMIF checks B2:B7 for “Bus” (rows 2, 4 and 6) and adds the matching amounts in C: 12 + 8 + 15 = **35**.",
          wrongs:[
            {v:400, tol:0, why:"400 is the total of every amount. SUMIF adds only the rows where the category is Bus."},
            {v:3, tol:0, why:"3 is how many Bus rows there are: that is COUNTIF. SUMIF adds their amounts: 35."},
            {v:20, tol:0, why:"That adds only 12 and 8. The Bus row with 15 also matches: 35."}
          ]
        },
        {id:"t1u9-l10-x2", after:4, type:"spot",
          q:"Names are in A2:A9 and hours in C2:C9. E2 holds the name Kenji. Tap every formula that will **not** give Kenji’s total hours.",
          ask:"won’t give Kenji’s total",
          mono:true,
          parts:[
            {t:"=SUMIF(A2:A9,E2,C2:C9)", flag:false, why:"Correct: look in the names, match the name in E2, add the hours."},
            "\n",
            {t:'=SUMIF(A2:A9,"E2",C2:C9)', flag:true, why:'With quotes, `"E2"` is the text E2, so it looks for someone called E2 and finds nobody.'},
            "\n",
            {t:"=SUMIF(A2:A9,E2)", flag:true, why:"Without the sum range, SUMIF adds the checked cells themselves: the names, which gives 0."},
            "\n",
            {t:"=SUMIF(C2:C9,E2,A2:A9)", flag:true, why:"The ranges are swapped. The first range is where to look for the name, A2:A9."},
            "\n",
            {t:"=SUMIFS(C2:C9,A2:A9,E2)", flag:false, why:"Correct: SUMIFS puts the sum range first, then the range to check and the criterion."}
          ]
        },
        {id:"t1u9-l10-x3", after:4, type:"mcq",
          q:"Using the reunion table (Category in B2:B6, Amount in C2:C6), which formula counts the Food rows with an amount over 100?",
          options:[
            {t:'`=COUNTIFS(B2:B6, "Food", C2:C6, ">100")`', ok:true,
              why:"Right. Two pairs of range and criterion. A row is counted only if both are true: here, 1 row."
            },
            {t:'`=COUNTIF(B2:B6, "Food", C2:C6, ">100")`', why:"COUNTIF takes one range and one criterion. For two conditions, use COUNTIFS."},
            {t:"`=COUNTIFS(B2:B6, Food, C2:C6, >100)`", why:'The criteria need quotes: `"Food"` and `">100"`.'},
            {t:'`=SUMIFS(C2:C6, B2:B6, "Food", C2:C6, ">100")`', why:"SUMIFS adds the amounts (120). The question asks how many rows."}
          ]
        }
      ],
      apply:{
        intro:"Ask questions of a small table with conditions. This task **works on a phone**.",
        tasks:[
          {t:"Count and add with conditions (works on a phone, about 15 minutes)",
            app:{
              all:[
                "Type the reunion table: `Date`, `Category`, `Amount` in A1:C1, then the five rows from this lesson (Food 120, Venue 300, Food 80, Transport 45, Food 60).",
                'Type `=COUNTIF(B2:B6, "Food")` (expected **3**), `=SUMIF(B2:B6, "Food", C2:C6)` (expected **260**) and `=COUNTIF(C2:C6, ">100")` (expected **2**) in three empty cells below the table, such as A8, A9 and A10.',
                "In E1 type `Food`. In E2 type `=SUMIF(B2:B6, E1, C2:C6)`. Expected: **260**. Change E1 to `Venue`. Expected: **300**.",
                'Type `=COUNTIFS(B2:B6, "Food", C2:C6, ">100")`. Expected: **1**.',
                "Change one Food entry to `food ` (with a space at the end). Which results change? Undo afterwards."
              ]
            },
            write:"What happened when you added a space to one entry? Why?"
          }
        ],
        proof:"A small table with working COUNTIF, SUMIF and COUNTIFS formulas, and a criterion taken from a cell."
      },
      read:[
        {book:"wss",
          where:"Chapter 10, Section 10.3 “Using Arithmetic, Statistical, and Logical Functions” (COUNTIF and SUMIF under “Logical Functions”)"
        }
      ]
    },
    {id:"t1u9-l11", title:"Looking things up", minutes:70,
      hook:{
        q:"Mei’s price list has 200 products. She types a product code in F2 and wants its price to appear next to it. What does she need?",
        options:[
          "A lookup function, such as XLOOKUP or VLOOKUP",
          "To sort the list and scroll down to the code",
          "An IF for each of the 200 products",
          "COUNTIF with the code as the criterion"
        ],
        answer:0,
        reveal:"**A lookup.** A lookup finds the code in one column and brings back the value from the same row of another column, like finding a name in a phone book and reading across to the number. This lesson covers XLOOKUP and VLOOKUP, and the difference between an exact match and an approximate one."
      },
      goals:[
        "Explain what a lookup does, and write one with XLOOKUP",
        "Show your own message when a lookup finds nothing",
        "Write VLOOKUP with the right column number and FALSE for an exact match",
        "Explain what an approximate match returns, and use one for bands on purpose"
      ],
      learn:[
        {h:"What a lookup does",
          body:[
            {lead:"Type a product code, and the sheet finds its price for you."},
            "**Time for this lesson:** about 10 minutes of reading and about 60 minutes of practice. The practice is four Your turn tasks, the Try questions, the check questions and the Apply task. Everything **works on a phone**.",
            "A [[lookup]] finds a value in one column. Then it returns the matching value from another column in the same row. It is like finding a name in a phone book and reading across to the number.",
            {
              fig:'<svg viewBox="0 0 340 292"><rect class="d-panel" x="10" y="10" width="320" height="32" rx="6" stroke-width="1.5"/><text x="170" y="31" text-anchor="middle">=XLOOKUP(F2, A2:A5, C2:C5)</text><text class="s" x="170" y="60" text-anchor="middle">F2 (the order form) holds the code to find: B03</text><rect class="d-panel" x="10" y="72" width="24" height="22" stroke-width="1"/><rect class="d-panel" x="34" y="72" width="70" height="22" stroke-width="1"/><rect class="d-panel" x="104" y="72" width="126" height="22" stroke-width="1"/><rect class="d-panel" x="230" y="72" width="100" height="22" stroke-width="1"/><text x="69" y="88" text-anchor="middle">A</text><text x="167" y="88" text-anchor="middle">B</text><text x="280" y="88" text-anchor="middle">C</text><rect class="d-panel" x="10" y="94" width="24" height="130" stroke-width="1"/><text x="22" y="111" text-anchor="middle">1</text><text x="22" y="137" text-anchor="middle">2</text><text x="22" y="163" text-anchor="middle">3</text><text x="22" y="189" text-anchor="middle">4</text><text x="22" y="215" text-anchor="middle">5</text><rect class="d-soft" x="34" y="94" width="296" height="130" stroke-width="1"/><path class="d-soft" d="M34,120 L330,120 M34,146 L330,146 M34,172 L330,172 M34,198 L330,198 M104,94 L104,224 M230,94 L230,224" stroke-width="1"/><rect class="d-lup" x="34" y="120" width="70" height="104" stroke-width="1.5"/><rect class="d-lup" x="34" y="172" width="70" height="26" stroke-width="3"/><rect class="d-sage" x="230" y="172" width="100" height="26" stroke-width="3"/><text x="40" y="111">Code</text><text x="110" y="111">Item</text><text x="236" y="111">Price</text><text x="40" y="137">B01</text><text x="110" y="137">Bread</text><text x="324" y="137" text-anchor="end">3.20</text><text x="40" y="163">B02</text><text x="110" y="163">Croissant</text><text x="324" y="163" text-anchor="end">1.80</text><text x="40" y="189">B03</text><text x="110" y="189">Muffin</text><text x="324" y="189" text-anchor="end">2.50</text><text x="40" y="215">B04</text><text x="110" y="215">Bagel</text><text x="324" y="215" text-anchor="end">1.50</text><rect class="d-lup" x="10" y="238" width="16" height="14" stroke-width="2"/><text x="34" y="250">1. Search A2:A5 for B03: found in row 4</text><rect class="d-sage" x="10" y="262" width="16" height="14" stroke-width="2"/><text x="34" y="274">2. Return C2:C5 from that row: 2.50</text></svg>',
              alt:"At the top, the formula =XLOOKUP(F2, A2:A5, C2:C5), with a note that F2 holds the code to find, B03. Below, a price list with columns Code, Item and Price: B01 Bread 3.20, B02 Croissant 1.80, B03 Muffin 2.50, B04 Bagel 1.50. The code column A2 to A5 is shaded lupine with B03 outlined; the price 2.50 in the same row is outlined in sage. Step 1: search A2:A5 for B03, found in row 4. Step 2: return the value from C2:C5 in that row, 2.50.",
              cap:"A lookup searches one column and returns the value from the same row of another column."
            },
            "**XLOOKUP(what to find, where to look, what to bring back)** has three arguments. It searches the “where to look” range and brings back the value in the same position from the “bring back” range.",
            {
              ex:"=XLOOKUP(F2, A2:A5, C2:C5)     (F2 holds B03)\n\n1. Look down A2:A5 for B03:\n   found in the 3rd place (row 4).\n2. Bring back the 3rd value of C2:C5:\n   2.50",
              label:"Worked example: XLOOKUP step by step",
              mono:true
            },
            "XLOOKUP looks for an **exact match** by default, and it doesn’t care whether capital letters match: `b03` finds B03.",
            {h:"Your turn 1 · works on a phone · about 4 minutes"},
            "In E3, find the price of the fruit named in E2. Look in A2:A7 and bring back from B2:B7. Expected with Mango in E2: **1.80**.",
            {lab:"fl-xlookup", t:"Your turn 1: XLOOKUP a price"}
          ]
        },
        {h:"When nothing is found",
          body:[
            "If the value isn’t in the list, a lookup shows the error value `#N/A`, which means “not available”: nothing was found. XLOOKUP has an optional fourth argument for your own message:",
            {
              ex:'=XLOOKUP(F2, A2:A5, C2:C5, "Not found")\n\nF2 = B03  →  2.50\nF2 = B09  →  Not found',
              label:"Worked example: a friendlier message",
              mono:true
            },
            {
              table:[
                ["Where XLOOKUP works", "Where it doesn’t"],
                [
                  "Excel for Microsoft 365, Excel 2021 and 2024, Excel for the web and the phone app; Google Sheets; LibreOffice Calc 24.8 and later; current Numbers",
                  "Excel 2019 and Excel 2016, which show `#NAME?`. Use VLOOKUP if a file must work there."
                ]
              ]
            },
            "Microsoft’s help page states that XLOOKUP isn’t available in Excel 2016 and Excel 2019. LibreOffice’s help says the function has been included since version 24.8. When you share a workbook, find out which app and version the other person uses.",
            {h:"Your turn 2 · works on a phone · about 4 minutes"},
            "In E3, look up the price of the drink in E2. If it isn’t on the menu, show **Not on the menu**. Expected with Cocoa in E2: **Not on the menu**.",
            {lab:"fl-notfound", t:"Your turn 2: when it isn’t there"}
          ]
        },
        {h:"VLOOKUP and its column number",
          body:[
            "VLOOKUP is older and works in almost every version of every app. It has four arguments: **VLOOKUP(what to find, table, column number, FALSE)**.",
            {
              list:[
                "It always searches the **leftmost** column of the table.",
                "It brings back the value from the column number you give. The table’s leftmost column is number 1, whatever its letter on the sheet.",
                "The last argument, **FALSE** (or 0), asks for an exact match. Help pages write it as `[range_lookup]`, in square brackets, because it is optional. Leaving it out is a common and silent mistake: the next part shows why."
              ]
            },
            {
              ex:"=VLOOKUP(F2, A2:C5, 3, FALSE)\n\nTable A2:C5:\n  column 1 = Code\n  column 2 = Item\n  column 3 = Price\nF2 = B03  →  2.50",
              label:"Worked example: counting the columns",
              mono:true
            },
            {h:"Your turn 3 · works on a phone · about 5 minutes"},
            "In E3, use VLOOKUP to find the **room** of the person named in E2. The table is A2:C7, and Room is its third column. Expected with Lucía in E2: **3**. Then try it once without FALSE and read what the lab says.",
            {lab:"fl-vlookup", t:"Your turn 3: VLOOKUP with an exact match (FALSE)"}
          ]
        },
        {h:"Exact or approximate match",
          body:[
            "Without FALSE (or with TRUE), VLOOKUP does an [[approximate-match|approximate match]]. It expects the first column to be sorted from smallest to largest. It then returns the row with the **largest value that is not bigger than** the value you look for.",
            {
              ex:"Band table (sorted):\n  From  Band\n     0  Not yet\n    50  Pass\n    65  Merit\n    80  Distinction\n\nScore 72 → largest From not above 72 is 65 → Merit\nScore 49 → 0  → Not yet\nScore 80 → 80 → Distinction",
              label:"Worked example: an approximate match on purpose",
              mono:true
            },
            "That is exactly what you want for bands, tax brackets and price breaks. With a list of names or codes, it is dangerous: on an unsorted list it can return the wrong row, with no error. So end VLOOKUP with FALSE, **unless** you want bands on purpose. (XLOOKUP can do bands too, with an extra argument; the Codex entry shows how.)",
            {h:"Your turn 4 · works on a phone · about 8 minutes · a stretch"},
            "Find the band for each score with VLOOKUP and TRUE. The band table is D2:E5, and your formula is copied down to B6, so lock the table with $ (Lesson 3). Expected: **Merit, Not yet, Merit, Distinction, Distinction**.",
            {lab:"fl-bands", t:"Your turn 4 (stretch): approximate match for grade bands"}
          ]
        },
        {h:"Tips and common misconceptions",
          body:[
            {
              list:[
                "**Filling a lookup down a column?** Lock the ranges: `=XLOOKUP(F2, $A$2:$A$5, $C$2:$C$5)`.",
                "**A lookup returns the first match only.** If a code appears twice, the second row is never found. Keep codes unique.",
                "**“#N/A means the formula is broken.”** It means “not found”. Check the spelling, extra spaces, and whether a code is text in one place and a number in the other (Lesson 10).",
                "**“VLOOKUP’s column number is the sheet’s column.”** It counts from the table’s first column.",
                "**“Leaving out FALSE is fine because it works today.”** An approximate match can give the wrong answer later, with no error."
              ]
            }
          ]
        }
      ],
      try:[
        {id:"t1u9-l3-x7", after:1, type:"mcq",
          q:"Mei builds an order form with XLOOKUP in Google Sheets. A colleague opens the file in Excel 2019 and every lookup cell shows `#NAME?`. Why?",
          options:[
            {
              t:"Excel 2019 doesn’t have the XLOOKUP function, so it doesn’t recognize the name",
              ok:true,
              why:"Microsoft says XLOOKUP isn’t available in Excel 2016 or 2019. An unknown function name produces #NAME?. Options: the colleague uses Excel for the web or a newer version, or Mei uses VLOOKUP with FALSE."
            },
            {t:"Mei misspelled XLOOKUP", why:"It works in Google Sheets, so the spelling is fine. The problem is the colleague’s older version."},
            {t:"The codes being looked up aren’t in the list",
              why:"A missing code gives #N/A, not #NAME?. #NAME? means the app doesn’t recognize a name in the formula."
            },
            {t:"Google Sheets files can never be opened in Excel",
              why:"They can be downloaded as .xlsx and opened in Excel. Most functions carry over; newer ones need a version that has them."
            }
          ]
        },
        {id:"t1u9-l11-x1", after:2, type:"number",
          q:"A table in A2:D20 has the columns Name, Team, Phone and Room. Which column number does VLOOKUP need to bring back the Phone?",
          answer:3,
          tol:0,
          unit:"",
          why:"Count from the table’s first column: Name = 1, Team = 2, Phone = **3**, Room = 4.",
          wrongs:[
            {v:4, tol:0, why:"Column 4 of the table is Room. Phone is the third column: 3."},
            {v:1, tol:0, why:"Column 1 is the Name column, where VLOOKUP searches. Phone is column 3."},
            {v:2, tol:0, why:"Column 2 is Team. Count again: Name 1, Team 2, Phone 3."}
          ]
        },
        {id:"t1u9-l3-x5", after:3, type:"spot",
          q:"Priya is checking formulas from three small sheets. One has a price list in A2:C5 (Code, Item, Price) with an order code in F2. One has quiz scores in B2:B7. One has amounts in C2:C6. Tap every formula with a mistake.",
          ask:"has a mistake",
          mono:true,
          parts:[
            {t:"=XLOOKUP(F2, A2:A5, C2:C5)", flag:false, why:"Correct: exact match by default, returns the price."},
            "\n",
            {t:"=VLOOKUP(F2, A2:C5, 3)", flag:true,
              why:"The last argument is missing, so VLOOKUP does an approximate match. It may happen to work on this sorted list. On an unsorted list it can return the wrong price without an error. A code that isn’t in the list can return a neighboring row’s price instead of #N/A. Add FALSE: =VLOOKUP(F2, A2:C5, 3, FALSE)."
            },
            "\n",
            {t:'=IF(B2>=50, Pass, "Retake")', flag:true,
              why:'Pass needs quotes. Without them the app looks for something named Pass and shows #NAME?. Write "Pass".'
            },
            "\n",
            {t:'=COUNTIF(C2:C6, ">100")', flag:false, why:"Correct: the comparison sign goes inside the quotes."},
            "\n",
            {t:"=AVERAGE(B2:B7)", flag:false, why:"Correct: averages the numbers in B2:B7."},
            "\n",
            {t:"=VLOOKUP(F2, A2:C5, 4, FALSE)", flag:true,
              why:"A2:C5 has only 3 columns, so asking for column 4 is an error: #REF! in Excel and Google Sheets, Err:502 in LibreOffice Calc. Price is column 3."
            }
          ]
        },
        {id:"t1u9-l11-x2", after:3, type:"mcq",
          q:"Using the band table in this lesson (From 0 Not yet, 50 Pass, 65 Merit, 80 Distinction), what does an approximate match give for a score of 64?",
          options:[
            {t:"Pass", ok:true, why:"Right. The largest “From” value that is not bigger than 64 is 50, so the band is Pass."},
            {t:"Merit", why:"Merit starts at 65, and 64 is below 65."},
            {t:"Not yet", why:"64 is above 50, so it is at least Pass."},
            {t:"#N/A", why:"An approximate match doesn’t need 64 to be in the table. It finds the band 64 falls into."}
          ]
        }
      ],
      apply:{
        intro:"Build a small price list and look things up in it. This task **works on a phone**.",
        tasks:[
          {t:"Look up prices (works on a phone, about 15 minutes)",
            app:{
              all:[
                "Type the price list: `Code`, `Item`, `Price` in A1:C1, then B01 Bread 3.20, B02 Croissant 1.80, B03 Muffin 2.50 and B04 Bagel 1.50 below.",
                "In F2 type `B03`. In G2 type `=VLOOKUP(F2, A2:C5, 3, FALSE)`. Expected: **2.50**.",
                'If your app has XLOOKUP (see the table in this lesson), type `=XLOOKUP(F2, A2:A5, C2:C5, "Not found")` in G3. Expected: **2.50**.',
                "Change F2 to `B09`. Expected: G2 shows **#N/A** (Numbers shows a warning triangle instead), and G3 shows **Not found**.",
                "Change F2 to `b02`, with a small b. Expected: **1.80** in both, because lookups ignore capital letters."
              ]
            },
            write:"What did each formula show for B09? Which message would you rather show to someone else?"
          }
        ],
        proof:"A price list where VLOOKUP (and XLOOKUP, if your app has it) finds a price from a code, and shows #N/A or your own message for a missing code."
      },
      read:[
        {book:"wss",
          where:"Background reading: Chapter 10, Section 10.3 “Using Arithmetic, Statistical, and Logical Functions”",
          note:"The book doesn’t cover VLOOKUP or XLOOKUP; this lesson and the Codex entry on lookups do."
        }
      ]
    },
    {id:"t1u9-l12", title:"When formulas go wrong: error values", minutes:65,
      hook:{
        q:"A cell shows `####` instead of a number. What is the most likely reason?",
        options:["The column is too narrow to show the number", "The formula has a mistake in it", "The number is negative", "The file is damaged"],
        answer:0,
        reveal:"**The column is too narrow.** In Excel and LibreOffice Calc, `####` isn’t an error at all: widen the column and the number appears. Real error values also start with `#`, such as `#DIV/0!` and `#N/A`, and each one points to a different cause. This lesson shows how to read them and fix the cause."
      },
      goals:[
        "Read the common error values and name the likely cause of each",
        "Fix #NAME?, #DIV/0!, #REF! and #N/A",
        "Clean extra spaces with TRIM before a lookup",
        "Decide when IFERROR or IFNA is safe to use"
      ],
      learn:[
        {h:"An error value is a clue",
          body:[
            {lead:"When a formula can’t produce an answer, the cell tells you why, in a short code."},
            "**Time for this lesson:** about 10 minutes of reading and about 55 minutes of practice. The practice is four Your turn tasks, the Try questions, the check questions and the Apply task. Everything **works on a phone**.",
            {h:"The error values"},
            "An [[error-value|error value]] is the app’s way of saying “I couldn’t calculate this”. It isn’t a judgment of you; it’s a clue. Each one points to a different cause:",
            {
              table:[
                ["You see", "What it means", "Typical cause and fix"],
                ["`#DIV/0!`", "Division by zero", "Dividing by an empty or 0 cell, often a missing $ (Lesson 3). Check the divisor."],
                [
                  "`#NAME?`",
                  "A name it doesn’t recognize",
                  "A misspelled function (`=SUMM(…)`), text without quotes, a missing colon in a range, or a function your app or version doesn’t have."
                ],
                ["`#VALUE!`", "Wrong kind of value", "Arithmetic on text, such as `=B2+C2` when C2 holds “n/a”. (SUM would skip the text instead.)"],
                [
                  "`#REF!`",
                  "A reference that no longer exists",
                  "You deleted a row, column or sheet the formula used, or (in Excel and Google Sheets) VLOOKUP’s column number is larger than the table. Undo, or rewrite the reference."
                ],
                [
                  "`#N/A`",
                  "Not available: nothing found",
                  "A lookup found no match: a typo, an extra space, or a code stored as text in one place and a number in the other."
                ],
                ["`####`", "Not an error", "In Excel and LibreOffice Calc: the column is too narrow to show the number or date. Widen it."]
              ]
            },
            "Apps differ a little. Google Sheets shows `#ERROR!` when it can’t understand the formula at all. LibreOffice Calc uses the same codes for these errors but shows others as numbered codes such as `Err:502` (an invalid argument), explained in its help. Numbers shows a small warning triangle in the cell instead of a code; click it to read the message."
          ]
        },
        {h:"#NAME? and #VALUE!",
          body:[
            "`#NAME?` means the app met a word it doesn’t know. The usual causes are a misspelled function, such as `=SUMM(B2:B4)`, text without quotes, such as `=IF(B2>=18, Adult, Child)`, or a function that your app or version doesn’t have.",
            "`#VALUE!` means the wrong kind of value: arithmetic on text. `=A2+B2` gives `#VALUE!` when A2 holds the word Seeds. (SUM behaves differently: it skips text.)",
            {h:"Your turn 1 · works on a phone · about 5 minutes"},
            "The lab puts the broken formula in the formula box for you. The gold cell shows **?** until you tap Check; tap Check once to see the error. This formula gives `#NAME?`. Fix it so C2 shows **Adult** for ages 18 and over, and otherwise **Child**. Expected: **Adult, Child, Adult, Child**. Hana is exactly 18, so she is an Adult.",
            {lab:"fx-name", t:"Your turn 1: fix #NAME?"}
          ]
        },
        {h:"#DIV/0!",
          body:[
            "Dividing by zero has no answer, so the app shows `#DIV/0!`. An empty cell counts as 0, so dividing by an empty cell gives the same error. A common cause is a copied formula whose total wasn’t locked with $ (Lesson 3).",
            "When a zero is expected, test for it first with IF:",
            {
              ex:"Cost per person: =B2/C2\nWith 0 people in C2  →  #DIV/0!\n\n=IF(C2=0, 0, B2/C2)\n0 people   →  0\n8 people   →  B2 ÷ 8",
              label:"Worked example: test the divisor first",
              mono:true
            },
            {h:"Your turn 2 · works on a phone · about 5 minutes"},
            "Some events have 0 people so far. Tap Check once to see the `#DIV/0!` (the gold cell shows **?** until you do). Change the formula so it shows **0** when there are no people. The lab copies it down to D5. Expected: **15.00, 0.00, 5.00, 0.00**.",
            {lab:"fx-div0", t:"Your turn 2: fix #DIV/0!"}
          ]
        },
        {h:"#REF!",
          body:[
            "`#REF!` means a reference points at something that doesn’t exist. You deleted a row, a column or a sheet that the formula used. Or, in Excel and Google Sheets, VLOOKUP asks for a column beyond the table (LibreOffice Calc shows `Err:502` for that). Undo, or rewrite the reference.",
            {h:"Your turn 3 · works on a phone · about 3 minutes"},
            "This VLOOKUP gives `#REF!`. Tap Check once to see it (the gold cell shows **?** until you do). Fix it so E3 shows the price of the drink in E2. Expected with Juice in E2: **3.20**.",
            {lab:"fx-col", t:"Your turn 3: fix #REF! in a VLOOKUP"}
          ]
        },
        {h:"#N/A and TRIM",
          body:[
            "`#N/A` means a lookup found nothing. Often the value **is** there, but it doesn’t match exactly: a typo, a code stored as text in one place and as a number in another, or an invisible space at the start or end.",
            "The `TRIM` function removes spaces at the start and the end of a text, and turns runs of spaces in the middle into one. `=TRIM(E2)` gives a cleaned copy of E2. It also works inside another formula: `=XLOOKUP(TRIM(E2), A2:A5, B2:B5)` cleans the value before looking it up.",
            {h:"Your turn 4 · works on a phone · about 5 minutes"},
            "E2 was pasted from an email and has spaces around the word that you can’t see. Tap Check once to see the `#N/A` (the gold cell shows **?** until you do). Fix the lookup so it ignores them. Expected with Coffee in E2: **2.80**.",
            {lab:"fx-trim", t:"Your turn 4: fix #N/A caused by hidden spaces"}
          ]
        },
        {h:"Hiding errors: IFERROR and IFNA",
          body:[
            "`=IFERROR(formula, value)` shows your value instead of **any** error. `=IFNA(formula, value)` replaces only `#N/A`. Both are useful for display, such as showing “Not found” after a lookup.",
            "But IFERROR also hides errors caused by real mistakes, such as `#REF!` after a deleted column or `#NAME?` from a typo. Fix the cause first. Then, for a lookup, prefer IFNA or XLOOKUP’s fourth argument.",
            {
              tip:"Tap or click an error cell to see a hint. Excel shows a small warning icon with an explanation; Google Sheets shows the message when you hover on a computer. If a whole column shows the same error, fix the first cell: the rest are usually copies of it."
            }
          ]
        },
        {h:"Common misconceptions",
          body:[
            {
              list:[
                "**“An error value means I broke the file.”** It is a message about one formula. Read it, fix the cause and the file is fine.",
                "**“`####` is an error.”** It only means the column is too narrow.",
                "**“IFERROR fixes errors.”** It hides them. The cause is still there.",
                "**“No error value means the formula is right.”** The dangerous mistakes, such as a wrong range or a missing $, give normal-looking wrong numbers."
              ]
            }
          ]
        }
      ],
      try:[
        {id:"t1u9-l3-x4", after:0, type:"match", q:"Match each error value with its most likely cause.",
          pairs:[
            ["`#DIV/0!`", "The formula divides by an empty cell", "Empty cells count as 0, and nothing can be divided by 0."],
            ["`#NAME?`", "The function name is misspelled, as in =AVERGE(B2:B7)", "The app doesn’t recognize AVERGE as a function or a name."],
            ["`#VALUE!`", "=B2*C2 where C2 contains the word “none”", "Arithmetic operators can’t multiply text."],
            ["`#REF!`", "A column the formula used was deleted", "The reference points at something that no longer exists."],
            ["`#N/A`", "XLOOKUP can’t find the code in the list", "N/A means not available: no matching value was found."]
          ]
        },
        {id:"t1u9-l12-x1", after:1, type:"mcq",
          q:"B2 holds 40 and C2 holds the text “n/a”. What does `=B2+C2` show, and what would `=SUM(B2:C2)` show?",
          options:[
            {t:"`#VALUE!`, and SUM shows 40", ok:true,
              why:"Right. The + sign can’t add text, so it gives #VALUE!. SUM skips text in a range and adds the 40."
            },
            {t:"40 for both", why:"SUM skips the text, but the + sign tries to use it and fails with #VALUE!."},
            {t:"`#NAME?` for both",
              why:"#NAME? is for words in the formula that the app doesn’t know. Here the formula is fine; the value in C2 is text."
            },
            {t:"`#VALUE!` for both", why:"SUM is more forgiving: it skips text in a range, so it shows 40."}
          ]
        },
        {id:"t1u9-l12-x3", after:4, type:"mcq",
          q:"Hana’s `=XLOOKUP(E2, A2:A20, B2:B20)` shows `#N/A`. She can see the same name in the list. What should she try first?",
          options:[
            {t:"Look up `TRIM(E2)` instead, in case E2 has hidden spaces", ok:true,
              why:"Right. Invisible spaces at the start or end are a common reason a lookup finds nothing. TRIM removes them."
            },
            {t:"Widen column E", why:"Width only changes what you see. #N/A means the lookup didn’t find a match."},
            {t:"Sort the list from A to Z", why:"XLOOKUP matches exactly by default and doesn’t need a sorted list."},
            {t:"Change the name in E2 to capital letters",
              why:"Lookups ignore the difference between capital and small letters. Spaces are a likelier cause."
            }
          ]
        },
        {id:"t1u9-l12-x2", after:5, type:"mcq",
          q:"Dmitri wraps every formula in his budget in `IFERROR(…, 0)`. Last week he deleted a column by mistake. What is the risk?",
          options:[
            {
              t:"Formulas that now show `#REF!` show 0 instead, so the mistake is hidden",
              ok:true,
              why:"Right. IFERROR replaces every error, including ones caused by real mistakes. His totals now look normal but are wrong."
            },
            {t:"There is no risk: IFERROR fixes the deleted column", why:"IFERROR doesn’t fix anything. It only changes what the cell shows."},
            {t:"IFERROR makes the file much larger", why:"Size isn’t the problem. Hidden mistakes are."},
            {t:"IFERROR only works in Excel",
              why:"IFERROR works in Excel, Google Sheets, LibreOffice Calc and Numbers. The risk is that it hides real errors."
            }
          ]
        }
      ],
      apply:{
        intro:"Make each error value appear on purpose, so you recognize it later. This task **works on a phone**.",
        tasks:[
          {t:"Meet the error values (works on a phone, about 15 minutes)",
            app:{
              all:[
                'Make each error on purpose in empty cells: `=5/0` (#DIV/0!), `=SUMM(1,2)` (#NAME?), `="abc"+1` (#VALUE!). Also make a VLOOKUP that asks for column 4 of a 3-column table. It shows #REF! in Excel and Google Sheets. LibreOffice Calc shows Err:502, an invalid argument.',
                "Tap or click each error cell and read the hint the app gives. Excel shows a warning icon to click. LibreOffice shows the message in the status bar at the bottom. Google Sheets shows it when you hover on a computer, or when you tap the cell on a phone. Numbers shows a warning triangle to click.",
                "Fix each one and note the fix."
              ]
            },
            write:"Which error did you find hardest to understand? Write its cause in your own words."
          }
        ]
      },
      read:[{book:"wss", where:"Chapter 10, Section 10.5 “Auditing Formulas and Fixing Errors” (the table of error values)"}]
    },
    {id:"t1u9-l4", title:"Tidy data", minutes:75,
      hook:{
        q:"A spending sheet’s Category column holds “Food”, “Food ” (with a space at the end) and “Foods”. How many different categories does the spreadsheet treat them as?",
        options:["One: they all mean food", "Two: only “Foods” is different", "Three: each one is different"],
        answer:2,
        reveal:"**Three.** To a spreadsheet, an invisible space at the end or one extra letter makes an entry different. COUNTIF, lookups and pivot tables treat them as three different things, so totals miss the odd ones out. A filter list may even show “Food” and “Food ” as one item, which makes the problem harder to spot. This lesson shows how to lay data out tidily and keep entries consistent. The next lesson shows how to sort and filter it."
      },
      goals:[
        "Lay data out as a tidy table: one row per record, one column per variable, one value per cell",
        "Spot layouts that break counting, sorting and filtering, such as merged cells and totals in the middle",
        "Keep entries consistent, and know why stray spaces and units in cells cause trouble",
        "Explain what a pivot table does with tidy data"
      ],
      learn:[
        {h:"A sheet for reading, or a sheet for working?",
          body:[
            {
              lead:"Many spreadsheets are made to look nice when printed. The same choices that make them pretty often make them impossible to sort, filter or count."
            },
            "**Time for this lesson:** about 15 minutes of reading and about 60 minutes of practice. The practice is three Your turn tasks, the Try questions, the check questions and the Apply tasks. Most of it **works on a phone**. The optional pivot-table task takes about 15 minutes more and is easier on a computer.",
            "Look at this harvest record from a community garden. It’s easy for a person to read, but hard for a spreadsheet to work with:",
            {
              ex:"HARVEST 2026 (merged A1:C1)\n        June        July\nPlot 1  2kg tomato  3kg beans\nPlot 2  1.5kg\nTOTAL   3.5kg       3kg\nPlot 3  4kg beans   n/a\n\nPlot 2’s June cell has a yellow fill,\nwhich means “sold”.",
              label:"A sheet made for reading",
              mono:true
            },
            "The problems are a merged title row and months spread across columns. Numbers, units and crop names are squashed into one cell (“2kg tomato”). A color carries meaning, and a total row is in the middle of the data. Also, “n/a” does not show whether nothing grew or nobody weighed it.",
            "None of this is “wrong” for a printout. But you can’t ask this sheet “how many kilograms of beans this year?” without retyping it. The fix is to keep **one sheet for the data**, laid out for the computer, and build any pretty summary separately from it."
          ]
        },
        {h:"Tidy data: three rules",
          body:[
            "Statisticians and data scientists use a simple standard called [[tidy-data|tidy data]]. The statistician Hadley Wickham described it in a 2014 paper of that name:",
            {
              ol:[
                "**Each row is one record**: one observation, such as one harvest weighing, one sale or one volunteer shift.",
                "**Each column is one variable**: one kind of information, such as Plot, Month, Crop or Kg.",
                "**Each cell holds one value**: one number, one date or one piece of text, never “2 kg tomatoes”."
              ]
            },
            {
              ex:"Plot   Month  Crop      Kg\n1      June   Tomatoes  2\n1      July   Beans     3\n2      June   Tomatoes  1.5\n3      June   Beans     4",
              label:"The same harvest, tidy",
              mono:true
            },
            'It looks longer and plainer, but that is what makes it work. Now `=SUMIF(C2:C5, "Beans", D2:D5)` gives 7 kg of beans, a filter shows only June, and a sort puts the biggest harvests first. Units go in the header (“Kg”), not in every cell. “Sold” becomes its own column with Yes or No, instead of a color.',
            {
              table:[
                ["Habit", "Instead"],
                ["Color means something (yellow = sold)", "Add a column: Sold = Yes/No. Color can then highlight it, as a bonus."],
                ["Units typed in cells (“5 kg”)", "Put the unit in the header (Kg) and just the number in the cell."],
                ["Blank rows to separate groups", "Add a column for the group, and use sorting or filters."],
                ["Totals mixed in with the data", "Put totals above the table, on another sheet, or use a table’s total row."],
                ["“n/a”, “-”, “?”, 0 used interchangeably", "Decide on one rule: leave unknown values blank, and use 0 only for a real zero."]
              ]
            },
            {h:"Your turn 1 · works on a phone · about 8 minutes"},
            "In your own app, type the tidy harvest table above: the headers `Plot`, `Month`, `Crop` and `Kg` in A1:D1, and the four rows below. Then type two formulas in empty cells:",
            {list:['`=SUMIF(C2:C5, "Beans", D2:D5)`. Expected: **7** (3 + 4).', '`=SUMIF(B2:B5, "June", D2:D5)`. Expected: **7.5** (2 + 1.5 + 4).']},
            {h:"Your turn 2 · works anywhere · about 5 minutes"},
            "A wide table has one row per plot and one column per month. Plot 1: June 2, July 3. Plot 2: June 1.5, July 2.5. Write it as a tidy table with the columns Plot, Month and Kg, on paper or in your app. How many data rows does it have? The answer is at the start of the next part, after two Try questions."
          ]
        },
        {h:"Consistent entries",
          body:[
            "**Answer to Your turn 2:** 4 rows: 1 June 2, 1 July 3, 2 June 1.5, 2 July 2.5. Each plot-and-month pair becomes one row.",
            "A tidy table has **one [[header-row|header row]]** with a short, unique name for each column. Above the data there is nothing else, except perhaps a title that is separated by a blank row.",
            "**Consistent entries** matter more than people expect. To COUNTIF, lookups and pivot tables, “Food”, “Food ” (with a space at the end) and “Foods” are three different things. A filter list may even show “Food” and “Food ” as one item, which hides the problem. Capital letters are different: COUNTIF and lookups ignore them, but a tidy table still uses one spelling.",
            "Stray spaces are invisible, so they are easy to miss. Lesson 10’s `TRIM` function removes them: `=TRIM(A2)` gives a cleaned copy of A2. The rules from Lessons 5 and 6 apply too: dates should be real dates, numbers real numbers, and codes stored as text.",
            {h:"Your turn 3 · works on a phone · about 4 minutes"},
            'Open the COUNTIF challenge as a practice sheet. Type each formula and tap Check: (a) `=COUNTIF(B2:B8,"Done")` (b) `=COUNTIF(B2:B8,"done")` (c) `=COUNTIF(B2:B8,"Done ")`, with a space before the closing quote. Expected: **3, 3 and 0**. Capital letters don’t matter; the space does.',
            {lab:"fl-countif", t:"Your turn 3: capitals and spaces in COUNTIF"}
          ]
        },
        {h:"No merged cells, no meaning in color",
          body:[
            "**Avoid merged cells inside data.** Merging joins several cells into one big one. It’s fine for a title on a printout, but in a data range it breaks sorting, filtering and copying. Apple’s Numbers help says plainly that you can’t sort rows with merged cells, and filtering may be unavailable until you unmerge them. Other apps refuse or behave unpredictably too.",
            {
              tip:"Want a title centered over several columns without merging? Excel has **Center Across Selection**, a horizontal alignment option in the Format Cells dialog. In any app you can simply put the title in A1, left-aligned, with a blank row between it and the headers."
            },
            "Color has the same problem. A yellow fill that means “sold” is clear to a person, but COUNTIF, SUMIF and filters can’t read it reliably. Put the meaning in a column, such as Sold = Yes or No. You can still add color as well, to make the column easy to see."
          ]
        },
        {h:"A first look at pivot tables",
          body:[
            "Once data is tidy, a [[pivot-table|pivot table]] can summarize it in seconds: total kilograms by crop, sales by month, volunteers by team, without writing a single SUMIF. You choose which column becomes the rows, which the columns, and which values to add up or count. Excel (**Insert → PivotTable**), Google Sheets (**Insert → Pivot table**), LibreOffice Calc (**Insert → Pivot Table**) and Numbers (**Table → Create Pivot Table** on a Mac, then the **Organize** sidebar’s **Pivot Options** tab) all have them. The {{pivot-tables}} entry in the Codex explains more. They only work well on tidy data, which is one more reason to keep it that way.",
            "A tidy sheet is a [[flat-file|flat file]]: one big table. When the same customer or plot starts appearing in hundreds of rows, or several people need to edit at once, a database usually works better. Unit 12, Lesson 6 compares the two ({{flat-files-vs-databases}})."
          ]
        },
        {h:"Common misconceptions",
          body:[
            {
              list:[
                "**“A tidy table is ugly, so it’s wrong.”** It is made for working. Pretty summaries are built from it.",
                "**“A space at the end of an entry doesn’t matter.”** To COUNTIF and lookups, “Food ” is a different word from “Food”.",
                "**“Merging cells makes things neat.”** In data, it blocks sorting and filtering. Use alignment instead.",
                "**“Color is a fine way to record information.”** Functions can’t count colors reliably. Record it in a column."
              ]
            }
          ]
        }
      ],
      try:[
        {id:"t1u9-l4-x1", after:3, type:"sort",
          q:"Hana is cleaning up her running club’s attendance sheet. Does each feature follow the tidy-data rules, or break one?",
          buckets:["Follows the rules", "Breaks a rule"],
          items:[
            {t:"One row for each person at each session", b:0, why:"Each row is one record: one person attending one session."},
            {t:"A cell saying “5 km, 31 min”", b:1,
              why:"Two values (distance and time) in one cell, with units. Split them into a Km column and a Minutes column."
            },
            {t:"A merged cell “MARCH” spanning the four March columns", b:1,
              why:"Merged cells block sorting and filtering, and months spread across columns break “one column per variable”. Use a Date column instead."
            },
            {t:"A Date column holding real dates", b:0, why:"One variable per column, stored as dates, so you can sort and filter by date."},
            {t:"Members who paid are shaded green", b:1, why:"Color isn’t a value functions can count reliably. Add a Paid column with Yes or No."},
            {t:"A total row in the middle, after the March sessions", b:1,
              why:"A total isn’t a record. Sorting would move it among the data, and SUM of the column would count it twice."
            },
            {t:"A single header row with short names: Name, Date, Km, Minutes", b:0,
              why:"One header row with unique names is exactly what sorting, filters and tables expect."
            }
          ]
        },
        {id:"t1u9-l4-x2", after:1, type:"number",
          q:"A garden sheet has 5 plots as rows and 3 month columns (June, July, August) holding harvest weights. Tomás reshapes it into a tidy table with the columns Plot, Month and Kg. How many data rows (not counting the header) will the tidy table have?",
          answer:15,
          tol:0,
          unit:"rows",
          why:"Each plot-and-month combination becomes one record: 5 plots × 3 months = **15** rows, each holding one weight.",
          wrongs:[
            {v:5, tol:0, why:"That’s the number of rows in the original, wide layout. In tidy form each month becomes its own row too: 5 × 3 = 15."},
            {v:8, tol:0, why:"That adds plots and months (5 + 3). Each plot needs one row per month, so multiply: 15."},
            {v:3, tol:0, why:"That’s the number of month columns. Each of the 5 plots has a row for each of the 3 months: 15."}
          ]
        },
        {id:"t1u9-l4-x8", after:1, type:"explain",
          q:"A community garden logs harvests with months spread across columns and entries like “2kg tomato” in single cells. Explain why that makes the sheet hard to work with, and how a tidy layout fixes it.",
          hint:"Remember the three rules: rows, columns, cells.",
          model:"The sheet is easy for a person to read but not for the spreadsheet. A crop name, a number and a unit are squashed into one cell, so functions can’t add the kilograms or count the crops. Months are spread across columns, so you can’t filter or sort by month. A tidy layout follows three rules. Each row is one record (one harvest weighing). Each column is one variable (Plot, Month, Crop, Kg). Each cell holds one value, with the unit in the header. Then SUMIF, filters and sorting just work.",
          points:[
            "Says mixed cells like “2kg tomato” stop functions from adding or counting",
            "States the tidy rules: one record per row, one variable per column, one value per cell",
            "Says the unit belongs in the header",
            "Says tidy data makes SUMIF, filtering or sorting work"
          ]
        },
        {id:"t1u9-l4-x7", after:3, type:"spot",
          q:"Here is the top of a shared club sheet. Tap every feature that will cause trouble when sorting, filtering or counting.",
          ask:"will cause trouble",
          mono:true,
          parts:[
            "Row 1: ",
            {t:"CLUB MEMBERS 2026 (merged A1:E1)", flag:true,
              why:"A merged title directly on top of the data gets in the way of sorting and filtering. Put the title elsewhere or unmerge it and leave a blank row before the headers."
            },
            "\nRow 2: ",
            {t:"Name | Joined | Fee | Paid | Team", flag:false, why:"A single header row with short, unique names: fine."},
            "\nRow 3: ",
            {t:"Ana Souza | 2026-01-14 | 45 | Yes | Blue", flag:false, why:"One record, one value per cell, a real date: fine."},
            "\nRow 4: ",
            {t:"Ben Ito | 14 Jan | 45 | yes  | blue", flag:true,
              why:"“yes ” has a trailing space and different capitals, and the date may be text in a different style. A dropdown and real dates would keep entries consistent."
            },
            "\nRow 5: ",
            {t:"Chen Wu | 2026-02-03 | 45 EUR | Yes | Red", flag:true,
              why:"“45 EUR” is text, so SUM and AVERAGE will skip it. Put the currency in the header or its own column and just 45 in the cell."
            },
            "\nRow 6: ",
            {t:"Dina Haddad | 2026-02-10 | 45 | No | Red", flag:false, why:"A clean record: fine."}
          ]
        }
      ],
      apply:{
        intro:"Tidy a real messy list, then try a pivot table if you have a computer. The first task **works on a phone**.",
        tasks:[
          {t:"Tidy a messy list (works on a phone, about 20 minutes)",
            app:{
              all:[
                "Here is a messy club list, as someone might type it. A merged title, CLUB MEMBERS 2026, is above four rows: `Ana Souza | 2026-01-14 | 45 | Yes`, `Ben Ito | 14 Jan | 45 | yes ` (with a space at the end), `Chen Wu | 2026-02-03 | 45 EUR | Yes` and `Dina Haddad | 2026-02-10 | 45 | No`.",
                "Retype it as a tidy table: one header row, `Name`, `Joined`, `Fee`, `Paid`, and one row per member. Type every date as year-month-day (Ben joined on 2026-01-14), every fee as a plain number, and Paid as exactly `Yes` or `No`. No merged title.",
                'Check with two formulas: `=SUM(C2:C5)` should give **180**, and `=COUNTIF(D2:D5, "Yes")` should give **3**.',
                "Optional: type `45 EUR` and `yes ` back into their cells. Expected: the SUM drops to **135** and the count drops to **2**. Undo afterwards."
              ]
            },
            write:"Which messy habits did the original list have? What did you change, and why?"
          },
          {t:"Make a pivot table (easiest on a computer, about 15 minutes)",
            app:{
              google:[
                "Type the tidy harvest table from this lesson (Plot, Month, Crop, Kg, with four rows) and select it, including the header row.",
                "Choose **Insert → Pivot table** and **Create**.",
                "In the pivot table editor, add **Crop** under **Rows** and **Kg** under **Values** (summarized by SUM).",
                "Expected: Beans **7**, Tomatoes **3.5**, and a grand total of **10.5**."
              ],
              ms:[
                "Type the tidy harvest table from this lesson and click a cell inside it.",
                "Choose **Insert → PivotTable** and **OK** (a new sheet is fine).",
                "In the field list, drag **Crop** to **Rows** and **Kg** to **Values**.",
                "Expected: Beans **7**, Tomatoes **3.5**, and a grand total of **10.5**."
              ],
              libre:[
                "Type the tidy harvest table from this lesson and click a cell inside it.",
                "Choose **Insert → Pivot Table**, keep **Current selection** and click **OK**.",
                "Drag **Crop** to **Row Fields** and **Kg** to **Data Fields** (Sum), then click **OK**.",
                "Expected: Beans **7**, Tomatoes **3.5**, and a total of **10.5**."
              ],
              apple:[
                "Type the tidy harvest table from this lesson and select it.",
                "On a Mac, choose **Table → Create Pivot Table** and pick where to put it (on an iPhone or iPad, look for **Create Pivot Table** when the cells are selected). The **Organize** sidebar then opens at **Pivot Options**.",
                "Add **Crop** as a row and **Kg** as a value (Sum).",
                "Expected: Beans **7**, Tomatoes **3.5**, and a total of **10.5**."
              ]
            }
          }
        ],
        proof:"A tidy version of the club list with one header row, real dates, plain numbers and consistent Yes/No entries, checked with SUM and COUNTIF."
      },
      read:[
        {book:"wss",
          where:"Chapter 11, Section 11.1 “Understanding Data, Data Validation, and Data Tables”",
          note:"In this book, “Data Table” in Section 10.1 means Excel’s What-If Analysis tool, which is different from the tidy tables in this lesson."
        },
        {book:"wss", where:"Background reading: Chapter 10, Section 10.4 “PivotTables”"}
      ]
    },
    {id:"t1u9-l13", title:"Sort, filter, freeze and validate", minutes:85,
      hook:{
        q:"Kenji filters his expense list to show only the Food rows. What happens to the other rows?",
        options:["They are hidden, and come back when he clears the filter", "They are deleted", "They move to a new sheet", "They are sorted to the bottom"],
        answer:0,
        reveal:"**They are hidden.** A filter changes what you see, not the data. Clear it, and every row comes back. But hidden rows still count in most totals. This lesson covers sorting without scrambling rows, filtering, freezing the header row, and stopping bad entries before they happen."
      },
      goals:[
        "Sort whole rows safely, and restore the original order",
        "Filter rows without deleting them, and total only what is visible",
        "Freeze the header row while you scroll",
        "Add a dropdown list to keep entries consistent"
      ],
      learn:[
        {h:"Sorting without scrambling rows",
          body:[
            "**Time for this lesson:** about 15 minutes of reading and about 70 minutes of practice. The practice is three Your turn tasks, the Try questions, the check questions and the Apply tasks. Everything **works on a phone**, but the menus are easier to find on a computer.",
            "To [[sort]] is to reorder rows by the values in one or more columns: A to Z, smallest to largest, oldest to newest. The rule that keeps you safe: **a whole row moves together**.",
            {
              fig:'<svg viewBox="0 0 340 330"><defs><marker id="m94" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><text x="170" y="20" text-anchor="middle">Before</text><rect class="d-panel" x="95" y="30" width="150" height="24" stroke-width="1"/><text x="103" y="47">Name</text><text x="237" y="47" text-anchor="end">Hours</text><rect class="d-soft" x="95" y="54" width="150" height="72" stroke-width="1"/><path class="d-soft" d="M95,78 L245,78 M95,102 L245,102 M185,30 L185,126" stroke-width="1"/><text x="103" y="71">Ana</text><text x="237" y="71" text-anchor="end">4</text><text x="103" y="95">Ben</text><text x="237" y="95" text-anchor="end">6</text><text x="103" y="119">Chen</text><text x="237" y="119" text-anchor="end">3</text><path class="d-ink" d="M140,132 L90,156" stroke-width="2" marker-end="url(#m94)"/><path class="d-ink" d="M200,132 L250,156" stroke-width="2" marker-end="url(#m94)"/><text x="85" y="176" text-anchor="middle">Only the Hours</text><text x="85" y="193" text-anchor="middle">column sorted</text><text x="255" y="176" text-anchor="middle">Whole rows</text><text x="255" y="193" text-anchor="middle">sorted together</text><rect class="d-panel" x="10" y="204" width="150" height="24" stroke-width="1"/><text x="18" y="221">Name</text><text x="152" y="221" text-anchor="end">Hours</text><rect class="d-rose" x="10" y="228" width="150" height="72" stroke-width="1.5"/><path class="d-rose" d="M10,252 L160,252 M10,276 L160,276 M100,204 L100,300" stroke-width="1"/><text x="18" y="245">Ana</text><text x="152" y="245" text-anchor="end">3</text><text x="18" y="269">Ben</text><text x="152" y="269" text-anchor="end">4</text><text x="18" y="293">Chen</text><text x="152" y="293" text-anchor="end">6</text><rect class="d-panel" x="180" y="204" width="150" height="24" stroke-width="1"/><text x="188" y="221">Name</text><text x="322" y="221" text-anchor="end">Hours</text><rect class="d-sage" x="180" y="228" width="150" height="72" stroke-width="1.5"/><path class="d-sage" d="M180,252 L330,252 M180,276 L330,276 M270,204 L270,300" stroke-width="1"/><text x="188" y="245">Chen</text><text x="322" y="245" text-anchor="end">3</text><text x="188" y="269">Ana</text><text x="322" y="269" text-anchor="end">4</text><text x="188" y="293">Ben</text><text x="322" y="293" text-anchor="end">6</text><text class="s" x="85" y="320" text-anchor="middle">names no longer match</text><text class="s" x="255" y="320" text-anchor="middle">every row still true</text></svg>',
              alt:"At the top, a table labeled Before: Ana 4, Ben 6, Chen 3. Two arrows lead down. On the left, in rose, only the Hours column has been sorted: Ana 3, Ben 4, Chen 6, labeled names no longer match. On the right, in sage, whole rows have been sorted together: Chen 3, Ana 4, Ben 6, labeled every row still true.",
              cap:"Sorting one column on its own breaks the link between a name and its hours. Sorting whole rows keeps every record intact."
            },
            "The danger is selecting **only one column** and sorting it. The hours get reordered but the names don’t, and every row is now false. If many columns are involved, it may not be obvious until much later.",
            {
              ol:[
                "**Click a single cell inside the table** (or select the whole table, headers included). Don’t select just one column.",
                "Open the sort command. In Excel, use **Data → Sort**. In Google Sheets, use **Data → Sort range → Advanced range sorting options**. In LibreOffice Calc, use **Data → Sort**. In Numbers, use the **Organize** sidebar → **Sort**.",
                "Tell the app the first row is headers (“My data has headers”, “Data has header row”, “Range contains column labels”), so the header stays on top.",
                "Choose the column and the order. Add a second level if needed (by Month, then by Kg).",
                "Check two or three rows against what you know is true."
              ]
            },
            "If desktop Excel sees you selected one column inside a larger table, it shows a **Sort Warning** asking whether to **Expand the selection**. Choose expand.",
            {
              tip:"Before a big sort, add a column called ID with 1, 2, 3 … down the rows (type 1 and 2, then fill down). Sorting by ID puts the original order back. And if a sort goes wrong, Undo immediately, or restore an earlier version ({{version-history}} in Unit 2)."
            },
            "**On a phone:** freeze the header row first (see “Freeze the header” below). Then, in the Google Sheets app, tap a column’s letter and choose **Sort A–Z** or **Sort Z–A**. For numbers, A–Z means smallest first and Z–A means largest first. This sorts whole rows of the sheet and keeps frozen rows at the top. Menu names vary between versions, so check two rows afterwards.",
            {h:"Your turn 1 · works on a phone · about 10 minutes"},
            "In a new sheet, type this table: `ID`, `Name`, `Category`, `Amount` in A1:D1, then 1 Ana Food 40, 2 Ben Bus 15, 3 Chen Food 70, 4 Dina Bus 25, 5 Eli Rent 55, 6 Fern Bus 10. Sort the whole table by Amount, largest first. On a phone, tap the letter D and choose **Sort Z–A**.",
            "Expected order of names: **Chen, Eli, Ana, Dina, Ben, Fern**. Check that Chen still has 70 and Food. Then sort by ID, smallest first: the original order comes back."
          ]
        },
        {h:"Filters: hiding, not deleting",
          body:[
            "A [[filter]] shows only the rows that match what you choose, such as Category = Food or Amount over 100, and hides the rest. Nothing is deleted; clear the filter and every row comes back.",
            {
              list:[
                "Excel: click in the table, then **Data → Filter**. Arrow buttons appear in the header row.",
                "Google Sheets: select the range, then **Data → Create a filter** (on a phone, in the **⋮** menu). **Data → Create filter view** makes a personal view that doesn’t change what other people see.",
                "LibreOffice Calc: **Data → AutoFilter**.",
                "Numbers: hover over a column letter, click the arrow and choose **Quick Filter**, or use the **Organize** sidebar → **Filter** → **Add a Filter**."
              ]
            },
            "A hidden row is still part of the data. `SUM` and most other functions still include rows that a filter hides. For a total of the visible rows only, Excel and Google Sheets have `SUBTOTAL`: `=SUBTOTAL(109, D2:D7)` adds only the rows you can see (the code 109 means “sum, leaving out hidden rows”). SUMIF gives a condition’s total whether or not a filter is on.",
            {warn:"In a shared sheet, an ordinary filter changes the view for everyone. This is why Google Sheets offers filter views."},
            {h:"Your turn 2 · works on a phone · about 10 minutes"},
            'In the same sheet, leave row 8 empty. In D9 type `=SUM(D2:D7)`, in D10 `=SUBTOTAL(109, D2:D7)` and in D11 `=SUMIF(C2:C7, "Food", D2:D7)`. Without a filter, expected: **215, 215, 110**.',
            "Now select **A1:D7** (the header and the six rows, not the formulas below them) and create a filter. On a computer, use **Data → Create a filter**. In the Google Sheets phone app, tap **⋮** and then **Create a filter**. Tap the filter button in C1 and leave only Food checked. If you filter the whole column instead, the filter can hide rows 9 to 11 too, because their Category cell is empty.",
            "With the filter on, expected: SUM still shows **215**, SUBTOTAL shows **110** and SUMIF shows **110**. Clear the filter. (In LibreOffice Calc, use `=SUBTOTAL(9, D2:D7)`, which also leaves out filtered rows.)"
          ]
        },
        {h:"Freeze the header, and make it a table",
          body:[
            "In a long list, the header row scrolls out of sight. To [[freeze-panes|freeze]] it so it stays visible:",
            {
              list:[
                "Excel: **View → Freeze Panes → Freeze Top Row**.",
                "Google Sheets: **View → Freeze → 1 row**. On a phone, tap row number 1, tap it again and choose **Freeze**.",
                "LibreOffice Calc: **View → Freeze Cells → Freeze First Row**.",
                "Numbers: click the table, then **Format** sidebar → **Table** → the **Headers & Footer** menus → **Freeze Header Rows**."
              ]
            },
            "Several apps can also turn a range into a formal **table**. A table has a header, banded rows, filter buttons and formulas that extend themselves as rows are added. In Excel, click in the data and choose **Insert → Table** ([[kbd:Ctrl]] + [[kbd:T]]). In Google Sheets, select the data and choose **Format → Convert to table**. Then pick a type for each column (Number, Text, Date, Dropdown and so on). Sheets then warns about entries that don’t match. In Numbers, everything is already in tables with header rows."
          ]
        },
        {h:"Data validation: stopping mistakes at the door",
          body:[
            "The best way to keep data consistent is to make inconsistent entries hard to type. [[data-validation|Data validation]] sets rules for what a cell may hold: a dropdown list of allowed values, whole numbers between 0 and 100, dates after a certain day.",
            {
              list:[
                "Excel: select the cells, then go to **Data → Data Validation**. Choose what to **Allow**. For a dropdown, choose List and type the options separated by commas.",
                "Google Sheets: **Insert → Dropdown**, or **Data → Data validation → Add rule** (on a phone, **Data validation** is in the **⋮** menu). Under **Advanced options** you choose what happens to an entry that isn’t on the list: the app rejects it, or it only shows a warning.",
                "LibreOffice Calc: **Data → Validity**, then the **Criteria** tab (Allow: List, Whole Numbers, Date and more).",
                "Numbers has no general validation rules. But you can turn cells into a **Pop-Up Menu** (**Format** sidebar → **Cell** → **Data Format**). It limits entries to the choices you list."
              ]
            },
            "Validation guards new typing. It doesn’t fix data that was already there. In some apps, pasting over a cell can bring in values that break the rule. So it’s a seatbelt, not a guarantee.",
            {h:"Your turn 3 · works on a phone · about 8 minutes"},
            "In the Category column of your table (C2:C7), add a dropdown list with the items `Food`, `Bus`, `Rent` and `Other`. Then type `Fod` into one of those cells. Expected: the app refuses it or shows a warning, depending on the app and its settings. Choose Food from the list instead."
          ]
        },
        {h:"Common misconceptions",
          body:[
            {
              list:[
                "**“Sorting one column is fine if it’s the only one I care about.”** Every row is a record. Sort whole rows, or the records become false.",
                "**“Filtering deletes the rows I don’t want.”** It only hides them, and most totals still count them.",
                "**“A dropdown cleans up the old entries.”** Validation checks new typing only. Clean the old entries yourself.",
                "**“Freezing changes the data.”** It only keeps rows on screen while you scroll."
              ]
            }
          ]
        }
      ],
      try:[
        {id:"t1u9-l4-x3", after:0, type:"mcq",
          q:"Amara selects only column B (Hours) of her volunteer table and sorts it largest to smallest. Excel shows a warning, and she chooses “Continue with the current selection”. What has happened?",
          options:[
            {t:"The hours moved but the names didn’t, so records are mixed up", ok:true,
              why:"Right. Only the selected column moved, so most names now have someone else’s hours. She should Undo right away, then sort again with “Expand the selection” (or by clicking a single cell in the table first)."
            },
            {t:"The whole table was sorted, because Excel always keeps rows together",
              why:"Excel warned her because it would not keep rows together if she continued with only column B selected."
            },
            {t:"Nothing changed, because you can’t sort numbers",
              why:"Numbers sort largest to smallest perfectly well; that part worked. The problem is what it did to the records."
            },
            {t:"The hours were deleted and replaced with ranks",
              why:"Sorting never deletes or replaces values; it only moves them. Here it moved them without their names."
            }
          ]
        },
        {id:"t1u9-l4-x4", after:0, type:"order",
          q:"Put Kenji’s steps for safely sorting a 300-row sales table by Amount in a sensible order.",
          items:[
            {
              t:"Add an ID column numbered 1, 2, 3 … so the original order can be restored",
              why:"First, a way back. If anything goes wrong, sorting by ID restores the order."
            },
            {t:"Click a single cell inside the table (not one whole column)",
              why:"Next, tell the app which table to sort. A single cell lets it find the whole table; selecting one column risks sorting it alone."
            },
            {t:"Open the sort command (Data → Sort, or the app’s equivalent)",
              why:"Then open the sort options rather than a one-click sort, so you can set the header and the column."
            },
            {t:"Check “has header row” and choose Amount, largest to smallest",
              why:"Marking the header keeps it on top; then choose the column and direction."
            },
            {t:"Check a few rows against the original receipts", why:"Finally, verify. A couple of known records tell you the rows stayed together."}
          ]
        },
        {id:"t1u9-l4-x5", after:1, type:"mcq",
          q:"Rodrigo keeps track of his money in a sheet. He filters his expense table to show only Category = Food. Below the table, a cell with `=SUM(C2:C40)` still shows the total of all categories. Why?",
          options:[
            {t:"A filter only hides rows; SUM still includes hidden rows", ok:true,
              why:"Right. Filters change the view, not the data. For a total of just the visible rows, Excel and Google Sheets have SUBTOTAL (for example =SUBTOTAL(109, C2:C40)). Or use SUMIF on the category."
            },
            {t:"The filter deleted the other rows, but SUM remembers old values",
              why:"Filters don’t delete anything; clear the filter and all rows return. SUM is simply adding rows that are hidden."
            },
            {t:"SUM is broken when a filter is on", why:"SUM is working as designed: it adds every cell in the range, visible or not."},
            {t:"He needs to press Enter to recalculate", why:"Spreadsheets recalculate automatically. The result is what SUM is supposed to give."}
          ]
        },
        {id:"t1u9-l4-x6", after:3, type:"match", q:"Match each problem with the feature that solves it.",
          pairs:[
            [
              "When you scroll down a long list, you can’t see which column is which",
              "Freeze the header row",
              "Freezing keeps the header visible while the rows scroll."
            ],
            [
              "People type “Yes”, “yes ”, “Y” and “yep” in the Paid column",
              "Data validation with a dropdown list",
              "A dropdown limits entries to the allowed values, so they stay consistent."
            ],
            ["You want to see only July’s rows for a moment", "A filter", "A filter hides non-matching rows without deleting them."],
            ["You want the biggest donations at the top", "Sort, largest to smallest", "Sorting reorders whole rows by a column’s values."],
            [
              "You want total sales for every month in a few clicks",
              "A pivot table",
              "A pivot table groups and summarizes tidy data without writing formulas."
            ]
          ]
        }
      ],
      apply:{
        intro:"Sort, filter, freeze and add a dropdown to a small table of your own (a reading log, household expenses, a team list). All three tasks **work on a phone**, though the menus are easier to find on a computer. Phone menus differ between app versions; look for the same words.",
        tasks:[
          {
            t:"Sort safely, then restore the order (works on a phone, about 15 minutes)",
            app:{
              ms:[
                "Type a small table with a header row and 6–10 records, using one value per cell (for example Name, Date, Category, Amount).",
                "Add an **ID** column: type 1 and 2 in the first two rows, select both and fill down.",
                "Click a single cell in the table and choose **Data → Sort**. Check **My data has headers**, choose Amount, **Largest to Smallest**, and click **OK**.",
                "Check two rows. Then sort by ID, **Smallest to Largest**, to restore the original order.",
                "**Phone:** the Excel app has **Sort & Filter** in its Home menu. Check two rows after sorting."
              ],
              google:[
                "Type a small table with a header row and 6–10 records, using one value per cell.",
                "Add an **ID** column: type 1 and 2 in the first two rows, select both and drag the fill handle down.",
                "Select the whole table, then **Data → Sort range → Advanced range sorting options**. Check **Data has header row**, choose Amount and **Z → A**, and click **Sort**.",
                "Check two rows, then sort by ID A → Z to restore the order.",
                "**Phone:** freeze the header row first (task 2). Then tap the Amount column’s letter and choose **Sort Z–A**. This sorts whole rows and keeps frozen rows at the top. Check two rows, then sort the ID column A–Z."
              ],
              libre:[
                "Type a small table with a header row and 6–10 records, using one value per cell.",
                "Add an **ID** column: type 1 and 2, select both and fill down.",
                "Click a cell in the table and choose **Data → Sort**. On the **Sort Criteria** tab, under **Sort Options**, check that **Range contains column labels** is checked. Sort by Amount, **Descending**, and click **OK**.",
                "Check two rows, then sort by ID ascending to restore the order."
              ],
              apple:[
                "Type a small table with one header row and 6–10 records, using one value per cell.",
                "Add an **ID** column: type 1 and 2, select both and drag the yellow autofill dot down.",
                "Click the table and open the **Organize** sidebar → **Sort**. Choose **Sort Entire Table**, click **Add a Column**, and choose Amount and **Descending**. Then choose **Sort Now** if it appears.",
                "Check two rows, then sort by ID ascending to restore the order."
              ]
            }
          },
          {t:"Filter and freeze (works on a phone, about 10 minutes)",
            app:{
              ms:[
                "Click in the table and choose **Data → Filter**. Use the arrow on the Category header to show one category, then **Clear Filter**.",
                "Choose **View → Freeze Panes → Freeze Top Row** and scroll down: the headers stay.",
                "Optional: click in the data and press [[kbd:Ctrl]] + [[kbd:T]] to make it a table. Notice the filter buttons and banded rows."
              ],
              google:[
                "Select the table and choose **Data → Create a filter**. Use the filter icon on the Category header to show one category, then **Data → Remove filter**.",
                "Choose **View → Freeze → 1 row** and scroll down.",
                "Optional: select the data and choose **Format → Convert to table**, then look at the column-type options.",
                "**Phone:** to freeze, tap row number 1, tap it again and choose **Freeze**. To filter, select a cell in the table, open the **⋮** (More) menu and choose **Create a filter**."
              ],
              libre:[
                "Click in the table and choose **Data → AutoFilter**. Use the arrow on the Category header to show one category, then turn AutoFilter off the same way.",
                "Choose **View → Freeze Cells → Freeze First Row** and scroll down."
              ],
              apple:[
                "Hover over the Category column letter, click the arrow and choose **Quick Filter**. Untick some values, then check them again (or remove the filter in the **Organize** sidebar → **Filter**).",
                "Click the table, open **Format** → **Table**, and in the **Headers & Footer** menu choose **Freeze Header Rows**. Scroll down to check."
              ]
            }
          },
          {t:"Add a dropdown list (works on a phone, about 10 minutes)",
            app:{
              ms:[
                "Select the Category cells below the header.",
                "Choose **Data → Data Validation**. Under **Allow**, choose **List**; in **Source** type `Food,Transport,Venue,Other`. Click **OK**.",
                "Click a cell: a dropdown arrow appears. Try typing a value that isn’t on the list and read the message."
              ],
              google:[
                "Select the Category cells below the header.",
                "Choose **Insert → Dropdown**. Add the options Food, Transport, Venue, Other and click **Done**.",
                "Try typing a value that isn’t on the list and see what happens.",
                "**Phone:** select the cells, open the **⋮** (More) menu and choose **Data validation**, then add the list items."
              ],
              libre:[
                "Select the Category cells below the header.",
                "Choose **Data → Validity**. On the **Criteria** tab, set **Allow** to **List** and type one entry per line: Food, Transport, Venue, Other. Click **OK**.",
                "Try typing a value that isn’t on the list and read the message."
              ],
              apple:[
                "Select the Category cells below the header.",
                "Open **Format** → **Cell**, set **Data Format** to **Pop-Up Menu**, and edit the list to Food, Transport, Venue, Other.",
                "Click a cell and choose from the menu."
              ]
            },
            write:"Which of these features will you use most, and for what?"
          }
        ],
        proof:"A table with four things: an ID column that you sorted and restored, a filter you applied and cleared, a frozen header, and a dropdown list on one column."
      },
      read:[
        {book:"wss", where:"Chapter 9, Section 9.4 “Formatting and Templates in Microsoft Excel”: “Freezing Columns and Rows”"},
        {book:"wss",
          where:"Chapter 11, Section 11.1 “Understanding Data, Data Validation, and Data Tables” (data validation and the filter buttons on a table)"
        }
      ]
    },
    {id:"t1u9-l5", title:"Charts that tell the truth", minutes:75,
      hook:{
        q:"A scatter chart shows that on days when more ice cream is sold, more people get sunburnt. Does that prove ice cream causes sunburn?",
        options:[
          "Yes: the dots clearly rise together",
          "No: the pattern shows the two move together, not that one causes the other",
          "Yes, if the chart has more than 100 dots",
          "Only if the axes start at zero"
        ],
        answer:1,
        reveal:"**No.** A scatter chart shows whether two measures move together. A pattern shows a relationship, not that one causes the other. (Here, as Unit 6 showed with a similar example, hot sunny days could drive both.) This lesson is about choosing the right chart for your question and reading it honestly. It covers bar and line charts, and axes that tell the truth."
      },
      goals:[
        "Choose a chart type that answers the question being asked",
        "Make a column chart and a line chart in your own app",
        "Set the value axis so that a chart doesn’t exaggerate or hide differences",
        "Label a chart so it stands on its own, with a legend only when it is needed"
      ],
      learn:[
        {h:"Start with the question",
          body:[
            {lead:"A chart is an answer to a question. Pick the question first, and the chart type usually picks itself."},
            "**Time for this lesson:** about 15 minutes of reading and about 60 minutes of practice. The practice is three Your turn tasks, the Try questions, the check questions and the Apply tasks. Everything **works on a phone**, though charts are easier to adjust on a computer.",
            {h:"Which chart for which question"},
            "A [[chart]] turns numbers into shapes we can compare at a glance: lengths, heights, positions, angles. Different shapes suit different questions:",
            {
              table:[
                ["The question", "A good chart", "Notes"],
                [
                  "How do these categories compare?",
                  "Bar or column chart",
                  "Bars are compared by length, so the value axis starts at zero. Sorting bars by size helps."
                ],
                ["How did this change over time?", "Line chart", "Time runs left to right. A few lines at most, each labeled."],
                [
                  "How is one whole split into parts?",
                  "Pie chart (only a few parts) or a stacked bar",
                  "Angles are hard to compare; with more than a few parts, a sorted bar chart is usually clearer."
                ],
                [
                  "Do two measures move together?",
                  "Scatter chart",
                  "Each dot is one record. A pattern shows a relationship, not that one causes the other."
                ],
                ["How are values spread out?", "Histogram", "Each bar counts how many values fall in a range (a “bin”)."]
              ]
            },
            "OpenStax’s section on data analysis charts matches each chart type to a kind of data. It notes several times that flat 2D charts are easier to read than 3D ones.",
            "Two examples: Priya wants to know which of her five cakes sells best. That’s a comparison of categories, so a bar chart sorted from best to worst seller. Kenji wants to know whether his electricity use is rising through the year. That’s change over time, so a line chart with months along the bottom.",
            "Two words appear in every chart editor. A [[data-series|series]] is one set of values drawn together, such as one line, or all the bars of one color. The [[chart-legend|legend]] is the small key that says which color or line is which series."
          ]
        },
        {h:"Make a chart",
          body:[
            "In every app the steps are similar. Select the data **including the header row**, insert a chart, and check that the app put the right things on each axis. Then edit the title and the axes.",
            {
              list:[
                "**Excel:** **Insert**, then a chart type (desktop Excel also has **Recommended Charts**).",
                "**Google Sheets:** **Insert → Chart** on a computer, with the **Chart editor** panel. In the phone app, tap **+** and choose **Chart**, then tap the chart and its edit (pencil) button.",
                "**LibreOffice Calc:** **Insert → Chart**.",
                "**Numbers:** the **Chart** button in the toolbar."
              ]
            },
            {h:"Your turn 1 · works on a phone · about 10 minutes"},
            "In a new sheet, type `Cake` and `Sold` in A1:B1, then Lemon 52, Chocolate 48, Carrot 30, Apple 41 and Cheese 25. Select A1:B6 and insert a column chart.",
            "Expected: five columns, with Lemon the tallest and Cheese the shortest. Find the lowest number on the value axis (the axis with the numbers). For these values it should be **0**. If it isn’t, the next part explains why that matters."
          ]
        },
        {h:"Axes that tell the truth",
          body:[
            "Unit 6 showed how true numbers can give false impressions ({{misleading-numbers}}). Your own charts can do the same by accident. The biggest trap is the starting point of the value axis. When it doesn’t start at zero, it is called a **truncated axis**.",
            {
              fig:'<svg viewBox="0 0 340 274"><text x="100" y="22" text-anchor="middle">Axis starts at 0</text><text x="265" y="22" text-anchor="middle">Axis starts at 45</text><path class="d-soft" d="M40,40 L160,40 M40,120 L160,120 M210,40 L330,40 M210,120 L330,120" stroke-width="1"/><path class="d-ink" d="M40,36 L40,200 L160,200 M210,36 L210,200 L330,200" stroke-width="1.5" fill="none"/><text class="s" x="34" y="204" text-anchor="end">0</text><text class="s" x="34" y="124" text-anchor="end">30</text><text class="s" x="34" y="44" text-anchor="end">60</text><text class="s" x="204" y="204" text-anchor="end">45</text><text class="s" x="204" y="124" text-anchor="end">50</text><text class="s" x="204" y="44" text-anchor="end">55</text><rect class="d-lup" x="55" y="61" width="40" height="139" stroke-width="1.5"/><rect class="d-gold" x="110" y="72" width="40" height="128" stroke-width="1.5"/><rect class="d-lup" x="225" y="88" width="40" height="112" stroke-width="1.5"/><rect class="d-gold" x="280" y="152" width="40" height="48" stroke-width="1.5"/><text x="75" y="55" text-anchor="middle">52</text><text x="130" y="66" text-anchor="middle">48</text><text x="245" y="82" text-anchor="middle">52</text><text x="300" y="146" text-anchor="middle">48</text><text x="75" y="218" text-anchor="middle">A</text><text x="130" y="218" text-anchor="middle">B</text><text x="245" y="218" text-anchor="middle">A</text><text x="300" y="218" text-anchor="middle">B</text><text x="10" y="246">Same numbers. On the right, A looks more</text><text x="10" y="264">than twice B; really it’s about 8% bigger.</text></svg>',
              alt:"Two bar charts of the same data: A is 52 and B is 48. In the left chart the axis starts at 0 and the bars are nearly the same height. In the right chart the axis starts at 45, so bar A is more than twice as tall as bar B. A caption says A is really only about 8 percent bigger.",
              cap:"The same two values with two different axis starting points."
            },
            {
              list:[
                "**Bar and column charts: start the value axis at zero.** We read bars by their length. The UK Office for National Statistics’ chart guidance says a bar chart’s axis should always start at zero. If that won’t work, it suggests a different chart, such as a dot plot (a dot at each value instead of a bar).",
                "**Line charts can start above zero**, because we read a line’s position and slope, not a length. The same guidance allows cropping the axis for line and scatter charts when needed. It also asks for a visible gap between the start of the axis and the first data point. If you crop, make the axis labels obvious.",
                "**When you compare charts side by side, use the same scale** on each. Apps choose each chart’s axis automatically, and two automatic axes can make a small change look as big as a large one.",
                "**Watch what the app chose for you.** Spreadsheet apps sometimes start the axis above zero by themselves when all the values are large. Check the lowest number on the axis every time."
              ]
            },
            {key:"Before sharing a chart, read its axis: where does it start, and is the scale even?"},
            {h:"Your turn 2 · works on a phone · about 5 minutes"},
            "Use the practice sheet as a calculator to measure the trick in the figure. Type each formula and tap Check. (a) `=(52-45)/(48-45)`: how many times taller bar A **looks** with the axis starting at 45. (b) `=52/48`: how many times bigger A really is. Expected in the lab’s message: **2.333333333** and **1.083333333** (the gold cell rounds them to 2.33 and 1.08). A looks more than twice as big; it is about 8% bigger.",
            {lab:"fl-add", t:"Your turn 2: measure a truncated axis on the practice sheet"}
          ]
        },
        {h:"Labels that let a chart stand on its own",
          body:[
            "Someone should understand your chart without you there to explain it. A short checklist:",
            {
              list:[
                "**A title that says what it shows**, such as “Cake sales by type, October 2026”, rather than “Chart 1”.",
                "**Axis titles with units**: kg, minutes, euros, number of members, % of members.",
                "**Readable categories**: long names fit better on a horizontal bar chart than under columns.",
                "**A legend only when it is needed**: with one series, delete it. With a few lines, a label at the end of each line is easier to read than a legend.",
                "**Color that isn’t the only clue**: many people see some colors differently, and charts are often printed in black and white. So labels, positions or patterns should carry the meaning too.",
                "**The source and date of the data**, in a note under the chart."
              ]
            }
          ]
        },
        {h:"Change over time: a line chart",
          body:[
            "For “how did this change over time?”, use a line chart. Time runs from left to right, and the line joins the values in order.",
            {h:"Your turn 3 · works on a phone · about 10 minutes"},
            "Kenji wants to see whether his electricity use rises through the year. Type `Month` and `kWh` in A1:B1, then Jan 310, Feb 290, Mar 260, Apr 230, May 220 and Jun 240. Select the table and insert a line chart. Give it the title “Electricity use by month, 2026 (kWh)”.",
            "Expected: the line falls from January to May and rises again in June. Now read the lowest number on the value axis. Some apps start it above zero for values like these, such as at 200; others start at 0. For a line chart that is acceptable, as long as the axis labels show it clearly. (kWh, kilowatt-hours, is the unit on an electricity bill.)"
          ]
        },
        {h:"Common misconceptions",
          body:[
            {
              list:[
                "**“Any chart will do; the numbers are right.”** The chart type and the axis decide what people see. Pick for the question, and check the axis.",
                "**“Bars can start wherever makes the difference visible.”** For bars, a start above zero exaggerates differences. Use a dot plot or a line instead, or state the change in words.",
                "**“Every chart needs a legend.”** With one series, a legend only repeats the title. Delete it.",
                "**“3D makes a chart clearer.”** 3D effects make values harder to read."
              ]
            }
          ]
        }
      ],
      try:[
        {id:"t1u9-l5-x1", after:0, type:"match", q:"Match each question with the chart that answers it best.",
          pairs:[
            [
              "Which of five cakes sold the most last month?",
              "Bar chart, sorted by size",
              "Comparing categories: bars sorted by length make the ranking obvious."
            ],
            ["How has the club’s membership changed each month since 2023?", "Line chart", "Change over time: time along the bottom, one line."],
            ["Do people who sleep longer report less stress?", "Scatter chart", "A relationship between two measures: one dot per person."],
            ["How are the finishing times of 300 runners spread out?", "Histogram", "A distribution: bars count how many times fall in each range."],
            [
              "What share of a small budget goes to each of three costs?",
              "Pie chart or stacked bar",
              "Parts of one whole, with only a few parts, is where a pie can work."
            ]
          ]
        },
        {id:"t1u9-l5-x2", after:2, type:"number",
          q:"A bar chart shows two values: A = 52 and B = 48. Its value axis starts at **45**. How many times taller does bar A **look** than bar B? (Round to two decimal places.)",
          answer:2.33,
          tol:0.02,
          unit:"times",
          why:"Each bar is drawn from 45 upwards: A is 52 − 45 = 7 units tall, B is 48 − 45 = 3 units tall. 7 ÷ 3 ≈ **2.33**, so A looks more than twice as big. In reality 52 ÷ 48 ≈ 1.08: A is only about 8% bigger.",
          wrongs:[
            {v:1.08, tol:0.02,
              why:"1.08 is the true ratio (52 ÷ 48). The question asks how it looks: drawn from 45, the bars are 7 and 3 units tall, so A looks 7 ÷ 3 ≈ 2.33 times taller."
            },
            {v:4, tol:0, why:"4 is the difference between the values (52 − 48), not a ratio. The visible bar heights are 7 and 3: 7 ÷ 3 ≈ 2.33."},
            {v:1.75, tol:0.02, why:"That divides 7 by 4. Bar B’s visible height is 48 − 45 = 3, so 7 ÷ 3 ≈ 2.33."}
          ],
          hint2:"Bars are drawn from the axis start, not from zero. How tall is each bar above 45?"
        },
        {id:"t1u9-l5-x3", after:2, type:"mcq",
          q:"Sione makes a column chart of donations: 1,020 this year and 980 last year. The app automatically starts the axis at 960, so this year’s column looks three times taller. What should he do?",
          options:[
            {
              t:"Set the value axis minimum to 0, or show the change as a number or a line chart",
              ok:true,
              why:"Column lengths should be honest, so the axis starts at zero. If the small change is the point, say it directly (“up 4%”) or use a line chart with a clearly labeled axis."
            },
            {t:"Keep it: the chart makes the growth easier to see",
              why:"It makes a 4% rise look like a tripling. That’s exactly the truncated-axis problem: true numbers, false impression."
            },
            {t:"Switch to a 3D column chart so the difference looks smaller",
              why:"3D effects make values harder to read, and don’t fix the misleading axis start."
            },
            {t:"Remove the axis labels so nobody can tell where it starts",
              why:"That hides the problem rather than fixing it, and makes the chart harder to read honestly."
            }
          ]
        },
        {id:"t1u9-l5-x9", after:3, type:"mcq",
          q:"Sione’s column chart shows one series: the donations for five months. The app added a legend that just says “Amount”. What should he do?",
          options:[
            {t:"Delete the legend, and give the chart a clear title and axis titles", ok:true,
              why:"Right. With one series, the legend repeats what the title and axis title should say."
            },
            {t:"Keep the legend, because every chart needs one", why:"A legend helps only when there are several series to tell apart."},
            {t:"Color each column differently so the legend has more to explain",
              why:"Different colors would suggest different series. They are all one series: donations."
            },
            {t:"Switch to a 3D chart so the legend stands out", why:"3D makes values harder to read and doesn’t help the legend."}
          ]
        }
      ],
      apply:{
        intro:"Make an honest column chart and a line chart from small tables. Both tasks **work on a phone**; checking and changing the axis is easier on a computer.",
        tasks:[
          {
            t:"Make a column chart and check its axis (works on a phone; easier on a computer, about 15 minutes)",
            app:{
              ms:[
                "Type a small table: five categories in A2:A6 (for example cake types) and values in B2:B6, with headers in row 1.",
                "**Phone:** select the cells and look for **Insert → Chart** in the app’s menu. Not every setting below is in the phone app.",
                "Select A1:B6 and choose **Insert**, then a **2-D Bar** or **Column** chart (desktop Excel: **Insert → Recommended Charts** is also available).",
                "Click the chart title and type a clear one. Add axis titles from the **+** (Chart Elements) button on desktop, or the chart options in Excel for the web.",
                "Check the value axis starts at 0. On desktop, right-click the axis → **Format Axis** → **Bounds**, **Minimum**."
              ],
              google:[
                "Type a small table: five categories in A2:A6 and values in B2:B6, with headers in row 1.",
                "**Phone:** select the cells, tap **+** and choose **Chart**. Tap the chart, then the edit (pencil) button to change its type and titles. Not every setting below is in the phone app.",
                "Select A1:B6 and choose **Insert → Chart**. In the **Chart editor**, **Setup** tab, choose **Bar chart** or **Column chart**.",
                "On the **Customize** tab, edit **Chart & axis titles**.",
                "Under **Customize → Vertical axis** (or **Horizontal axis** for a bar chart), check that **Min** is 0 or empty."
              ],
              libre:[
                "Type a small table: five categories in A2:A6 and values in B2:B6, with headers in row 1.",
                "Select A1:B6 and choose **Insert → Chart**. Pick **Bar** or **Column** and click **Finish**.",
                "With the chart in edit mode, use **Insert → Titles** to add a title and axis titles.",
                "Right-click the value axis → **Format Axis** → **Scale**: the minimum should be 0 (or **Automatic** with 0 shown)."
              ],
              apple:[
                "Type a small table: five categories and their values, with a header row.",
                "Select the cells and click **Chart** in the toolbar, then choose a 2D **Bar** or **Column** chart.",
                "With the chart selected, use the **Format** sidebar → **Chart** to show and edit the title.",
                "On the **Axis** tab, check the value axis scale starts at 0."
              ]
            }
          },
          {t:"Make a line chart over time (works on a phone, about 10 minutes)",
            app:{
              all:[
                "Type six months of something you track (steps, spending, minutes of practice), or use Kenji’s electricity table from this lesson.",
                "Select the table, including the header row, and insert a **Line** chart.",
                "Give it a title that says what and when, and an axis title with the unit.",
                "Read the lowest number on the value axis. If it isn’t 0, check that the axis labels make the start clear."
              ]
            },
            write:"What question does each chart answer? Where did each value axis start?"
          }
        ],
        proof:"A column chart with a clear title, axis titles and a value axis starting at zero, and a line chart over time with a labeled axis."
      },
      read:[{book:"wss", where:"Chapter 11, Section 11.5 “Data Analysis Charts” (including “Misleading Graphs” and the advice on 2D charts)"}]
    },
    {id:"t1u9-l14", title:"Sharing data: CSV files and live sheets", minutes:90,
      hook:{
        q:"You save a workbook with three sheets as a CSV file. How many sheets does the CSV file hold?",
        options:["One: only the sheet you were on", "All three", "None: CSV files can’t hold tables", "All three, but without their names"],
        answer:0,
        reveal:"**One.** A CSV file is a plain-text table. It holds the values of one sheet only: no formulas, no formatting and no other sheets. This lesson shows what a CSV keeps and loses, how to open one without losing zeros or accents, and how to share a live sheet instead."
      },
      goals:[
        "Explain what a CSV file is, what it keeps and what it loses",
        "Export a CSV and read it in a text editor",
        "Import a CSV with its code columns as text, and fix garbled accents with UTF-8",
        "Share a live sheet with the right permission, and without personal data by mistake"
      ],
      learn:[
        {h:"CSV: the plain-text table",
          body:[
            {lead:"The simplest way to move a table from one app to another is a plain text file."},
            "**Time for this lesson:** about 15 minutes of reading and about 75 minutes of practice. The practice is four Your turn tasks, the Try questions, the check questions and the Apply tasks. Two tasks **need a computer**, because they open files in a text editor; the others work on a phone.",
            "When data moves between apps, websites and people, it very often travels as a [[csv|CSV]] file: comma-separated values. A CSV is a plain text file in which each line is one row and commas separate the cells:",
            {
              ex:'Name,Town,Amount\n"Okafor, Ada",Lagos,25.00\nKenji Sato,Osaka,40.50\nLin Mei,Taipei,12',
              label:"A CSV file opened in a text editor",
              mono:true
            },
            "Notice the quotes around “Okafor, Ada”: because the value contains a comma, it’s wrapped in double quotes so the comma isn’t read as a new column. Spreadsheet apps add these quotes for you when they save.",
            {h:"Your turn 1 · works on a phone · about 4 minutes"},
            'Build CSV rows yourself. In the “Join text” challenge, type `=A2&","&B2` and tap Check. The lab copies it down. Expected: **Mei,Lin**, **Tomás,García** and **Amara,Okafor**. Each result is exactly what one line of a CSV file looks like. (The lab says “Not quite yet”, because that challenge wants a space.)',
            {lab:"fl-join", t:"Your turn 1: build CSV rows with &"}
          ]
        },
        {h:"What a CSV keeps and loses",
          body:[
            "CSV is popular because it’s simple: almost every program can read and write it, and it’s an open, text-based format (Unit 2’s {{file-formats}}). But simplicity has a price. A CSV keeps **only the values**:",
            {
              table:[
                ["Kept", "Lost"],
                ["The values in each cell, written as text", "Formulas (only their results are saved)"],
                ["The order of rows and columns", "Number formats, fonts, colors, column widths"],
                ["Text with commas (inside quotes)", "Every sheet except the one you’re on"],
                ["Accented letters and other scripts (if saved as UTF-8)", "Charts, comments, filters, data validation, merged cells"]
              ]
            },
            "Excel’s help says each CSV format “saves only the active sheet”, and Excel for the web’s command is **Download this sheet as CSV**. Google Sheets downloads the current sheet. LibreOffice Calc saves the active sheet. Numbers asks whether to make one file per table or combine the tables.",
            {key:"Save your working copy in the app’s own format (.xlsx, .ods, .numbers or a Google Sheet). Export a CSV as a copy, for sharing."},
            {h:"Your turn 2 · needs a computer · about 10 minutes"},
            "Open your practice sheet in a browser or desktop app and make sure one cell holds a formula, such as `=B2+B3+B4`. Download or save the sheet as CSV (Apply task 1 gives the steps for each app). Open the CSV in a text editor, such as Notepad on Windows 11.",
            "Expected: one line per row, commas between the values, and **60** where the formula was, not `=B2+B3+B4`. Any bold or colors are gone."
          ]
        },
        {h:"Encoding: why names turn into gibberish",
          body:[
            "A text file is stored as bytes, and a **text encoding** is the code that says which bytes mean which letters. Plain English letters are the same in almost every encoding, but accented letters and other scripts are not. The modern standard, used across the web, is [[utf-8|UTF-8]], which can store every script: é, ñ, ø, ü, Arabic, Chinese, Devanagari, emoji.",
            "Sometimes a file saved in UTF-8 is opened as if it were in an older encoding. Then names are garbled: “José” becomes “JosÃ©”. This happens because the two bytes that make é in UTF-8 are read as two separate letters. The data isn’t lost. It is being read with the wrong code.",
            {
              list:[
                "When saving, choose a UTF-8 option where you see one. Desktop Excel lists **CSV UTF-8 (Comma delimited)** among its file types. LibreOffice Calc’s CSV export lets you pick **Unicode (UTF-8)** as the character set. Numbers has the text encoding under **Advanced Options** when you export.",
                "When importing, look for a character-set or encoding setting and choose UTF-8. Excel’s import window often calls it 65001: Unicode (UTF-8)."
              ]
            }
          ]
        },
        {h:"Importing a CSV without losing zeros",
          body:[
            "The type guessing from Lesson 6 comes back when you open a CSV. Double-clicking a CSV opens it in your spreadsheet app, which **guesses** each column’s type. Postal codes and phone numbers lose their leading zeros. Codes such as SEPT2 or 1-2 become dates. Long IDs are cut to 15 digits. Saving the file again then makes the damage permanent.",
            "The safer route is to **import** the file and tell the app which columns are text:",
            {
              list:[
                "**Google Sheets** (easiest on a computer): **File → Import → Upload**, choose the file, an import location and the separator, then **Import data**. If the dialog offers to convert text to numbers, dates and formulas, uncheck it, so codes stay exactly as written.",
                "**LibreOffice Calc:** open the CSV and the **Text Import** dialog appears. Choose the character set (UTF-8) and the separator, click a code column in the preview and set **Column type** to **Text**. Untick **Detect special numbers** if dates are being guessed.",
                "**Desktop Excel** (Windows 11 or Mac): on Windows, **Data → From Text/CSV**, choose the file, then **Transform Data**. Select each code column and set **Data Type → Text** (choose **Replace current**), then **Close & Load**. On a Mac, the import is under **Data → Get Data**. Excel’s **Automatic Data Conversion** options (Lesson 6) also apply when you open CSV files.",
                "**Excel for the web with a free account** may not offer an import with column types. Use Google Sheets or LibreOffice Calc for this.",
                "**Numbers:** open the CSV with **File → Open**, then check the code columns right away. If zeros are already gone, reformatting won’t bring them back; you would need to fix the source or retype them."
              ]
            },
            "Separators vary too. In countries that use a decimal comma, many programs write CSV files with semicolons between values. Import dialogs let you choose the separator, and Google Sheets can detect it automatically.",
            {
              warn:"Never “fix” a CSV by opening and saving it repeatedly in a spreadsheet app. Each round trip can apply the same guesses again. Keep the original file untouched, and work on a copy."
            },
            {h:"Your turn 3 · needs a computer · about 10 minutes"},
            "Make a tiny CSV file with two lines, `Name,PostalCode` and `Ana,02134`, and import it with the PostalCode column set to Text (Apply task 2 gives the steps). Expected: the cell shows **02134**, with its zero."
          ]
        },
        {h:"Sharing a live sheet instead",
          body:[
            "Often you don’t need a CSV at all. Google Sheets, Excel for the web and Numbers (with iCloud) can share a **link** to the live sheet, so everyone sees the latest version. Choose what the other person may do:",
            {
              table:[
                ["Permission", "What they can do"],
                ["Viewer (Can view)", "Look, and in many apps download a copy"],
                ["Commenter", "Look and add comments"],
                ["Editor (Can edit)", "Change anything, including formulas"]
              ]
            },
            "Give Editor only to people who need it. If someone needs a copy that won’t change, send a PDF, or download an .xlsx copy and send that.",
            {
              warn:"Before you share, look for personal data: phone numbers, addresses, birthdays. Make a copy without the columns the other person doesn’t need. Hiding a column isn’t enough: anyone who can edit, or download a copy, can unhide it."
            },
            {h:"Your turn 4 · works on a phone · about 5 minutes"},
            "Open your practice sheet and tap or click **Share**. Find who can open the link now. Expected for a new file: only you (in Google Sheets, General access is **Restricted**). Don’t share it yet unless you want to; just find where you would choose Viewer, Commenter or Editor."
          ]
        },
        {h:"Common misconceptions",
          body:[
            {
              list:[
                "**“CSV is a spreadsheet format.”** It is plain text: values only, one sheet, no formulas or formatting.",
                "**“The file is damaged: the names are gibberish.”** Usually it is an encoding mismatch. Import again as UTF-8.",
                "**“Opening a CSV is harmless.”** Opening it is when the app guesses types. Import with code columns as Text, and keep the original.",
                "**“A hidden column is private.”** Anyone who can edit or download the sheet can unhide it. Share a copy without it."
              ]
            }
          ]
        }
      ],
      try:[
        {id:"t1u9-l5-x4", after:1, type:"sort",
          q:"Tomás saves his club’s workbook (two sheets, formulas, bold headers, a chart) as a CSV. Which things survive in the CSV, and which are lost?",
          buckets:["Kept in the CSV", "Lost"],
          items:[
            {t:"The values shown in the current sheet’s cells", b:0, why:"A CSV is exactly that: the values, as text, row by row."},
            {t:"The formula =SUM(C2:C40)", b:1, why:"Only the formula’s result is saved. Open the CSV and the cell holds a plain number."},
            {t:"The second sheet", b:1,
              why:"CSV holds one table. Excel’s help says each CSV format saves only the active sheet; export each sheet separately if you need them."
            },
            {t:"Bold headers and colored cells", b:1, why:"A CSV is plain text, so it has no formatting."},
            {t:"A name containing a comma, such as “Okafor, Ada”", b:0,
              why:"Kept: the app wraps the value in double quotes so the comma stays inside one cell."
            },
            {t:"The chart", b:1, why:"Charts are objects in the workbook, not cell values, so they aren’t part of a CSV."}
          ]
        },
        {id:"t1u9-l5-x8", after:1, type:"explain",
          q:"Explain why you should keep your working copy of a budget as a spreadsheet file (such as .xlsx) and export a CSV only as a copy for sharing.",
          size:"2–3 sentences",
          hint:"What does a CSV keep, and what does it lose?",
          model:"A CSV is plain text that keeps only the values: each line is a row and commas separate the cells. It loses formulas (only their results are saved), number formats, colors, charts, comments and every sheet except the one you’re on. If the CSV became the working copy, the budget would no longer recalculate, and opening it again lets the app re-guess the column types. So you keep the app’s own format for working, and export a CSV as a copy when someone else needs the data.",
          points:[
            "Says a CSV keeps only the values as plain text",
            "Says formulas are lost (only results are kept)",
            "Mentions losing formats, charts or other sheets",
            "Concludes the working copy stays in the app’s own format"
          ]
        },
        {id:"t1u9-l5-x7", after:2, type:"mcq",
          q:"Fatima emails a CSV of her choir’s members. A colleague replies that names like “Zoë” and “Søren” look like “ZoÃ«” and “SÃ¸ren”. What’s the most likely explanation?",
          options:[
            {
              t:"The file is in UTF-8 but was opened with a different encoding; re-importing as UTF-8 should fix it",
              ok:true,
              why:"Right. Accented letters take two bytes in UTF-8. Read with an older encoding, each byte shows as a separate odd character. The data is intact; it was read with the wrong code."
            },
            {t:"The file is corrupted and must be recreated",
              why:"Each accented letter becomes Ã plus another character. This pattern is the signature of an encoding mismatch, not corruption."
            },
            {t:"CSV files can’t store accented letters",
              why:"They can: a CSV saved as UTF-8 can hold any script. The two programs just need to agree on the encoding."
            },
            {t:"The colleague’s spreadsheet has the wrong number format",
              why:"Number formats affect how numbers display, not how letters are decoded."
            }
          ]
        },
        {id:"t1u9-l5-x5", after:3, type:"spot",
          q:"Dmitri opened a CSV export in his spreadsheet app and copied some rows here. Tap every value that shows a problem caused by encoding or by type guessing.",
          ask:"shows a problem",
          mono:true,
          parts:[
            "Name: ",
            {t:"JosÃ© Ruiz", flag:true, why:"Mojibake: UTF-8 bytes for é read with the wrong encoding. Re-import the file as UTF-8."},
            "\nPostal code: ",
            {t:"2134", flag:true,
              why:"The original was 02134; the leading zero was dropped when the column was guessed to be numbers. Import the column as Text."
            },
            "\nTown: ",
            {t:"Osaka", flag:false, why:"Fine: plain text, unchanged."},
            "\nGene: ",
            {t:"2-Sep", flag:true, why:"This was SEPT2, turned into a date by type guessing: the same problem that affected published research."},
            "\nAmount: ",
            {t:"40.5", flag:false, why:"Fine: 40.50 and 40.5 are the same number; only the display differs."},
            "\nName: ",
            {t:"Ana Souza", flag:false, why:"Fine: no special letters, nothing to garble."}
          ]
        },
        {id:"t1u9-l5-x6", after:3, type:"order",
          q:"Put Amara’s steps for importing a member list CSV, keeping the phone numbers’ leading zeros, in order. They work in any app that can import with column types.",
          items:[
            {t:"Keep the original CSV untouched and work with a copy", why:"First, protect the source. If anything goes wrong, you can start again."},
            {
              t:"Open a blank sheet and use the app’s import command, not a double-click",
              why:"Importing, rather than double-clicking, lets her control how each column is read."
            },
            {
              t:"Choose the file, and check the separator and the character set (UTF-8)",
              why:"The app needs to split the columns correctly and read accented letters correctly."
            },
            {t:"Set the Phone column’s type to Text", why:"Text keeps every character, including leading zeros."},
            {t:"Finish the import, then check a few phone numbers", why:"Load the data into the sheet, then check that the zeros survived."}
          ]
        },
        {id:"t1u9-l14-x1", after:4, type:"mcq",
          q:"Mei wants her club’s treasurer to check the budget sheet but not change it. What should she share?",
          options:[
            {t:"A link with Viewer (or Commenter) access", ok:true,
              why:"Right. The treasurer can look, and with Commenter also leave notes, but can’t change anything."
            },
            {t:"A link with Editor access", why:"Editors can change everything, including formulas. Mei only wants the sheet checked."},
            {t:"Her account password, so the treasurer can sign in as her",
              why:"Never share a password. Sharing settings exist so that each person uses their own account."
            },
            {t:"A link posted on the club’s public social media page", why:"Anyone could then open it. Share with the treasurer only."}
          ]
        }
      ],
      apply:{
        intro:"Send data on a round trip through CSV and see exactly what survives, then check how to share a live sheet. The CSV tasks **need a computer**; the sharing task **works on a phone**.",
        tasks:[
          {t:"Export a CSV and look inside it (needs a computer, about 15 minutes)",
            app:{
              ms:[
                "Add a second sheet and a formula such as `=SUM(B2:B6)` in B7, and make the header bold.",
                "Desktop Excel: **File → Save a Copy** (or **Save As**) and choose **CSV UTF-8 (Comma delimited) (*.csv)**. Excel for the web: **File → Export → Download this sheet as CSV**.",
                "Open the CSV in a text editor. On Windows 11, right-click the file and choose **Open with → Notepad**. On a Mac, use TextEdit; on a Chromebook, the Text app.",
                "Look for: the result of the SUM instead of the formula, no bold, and no second sheet."
              ],
              google:[
                "Add a second sheet and a formula such as `=SUM(B2:B6)` in B7, and make the header bold.",
                "Choose **File → Download → Comma-separated values (.csv)**. Only the current sheet is downloaded.",
                "Open the CSV in a text editor. On Windows 11, right-click the file and choose **Open with → Notepad**. On a Mac, use TextEdit; on a Chromebook, the Text app.",
                "Look for: the result of the SUM instead of the formula, no bold, and no second sheet."
              ],
              libre:[
                "Add a second sheet and a formula such as `=SUM(B2:B6)` in B7, and make the header bold.",
                "Choose **File → Save As**, set the file type to **Text CSV (.csv)** and check **Edit filter settings**. When asked, keep the CSV format, then choose **Unicode (UTF-8)** as the character set and comma as the field delimiter.",
                "Open the CSV in a text editor and look for: the SUM’s result, no bold, and only one sheet."
              ],
              apple:[
                "Add a second table and a formula such as a SUM in a footer row, and make the header bold.",
                "Choose **File → Export To → CSV**. Choose whether to make one file per table, and open **Advanced Options** to see the text encoding.",
                "Open the CSV in TextEdit (Format → Make Plain Text if needed) and look for: the SUM’s result and no formatting."
              ]
            }
          },
          {t:"Import a CSV and keep its zeros (needs a computer, about 15 minutes)",
            app:{
              ms:[
                "In a text editor, make a file with two lines: `Name,PostalCode` and `Ana,02134`. In Notepad on Windows 11, choose **File → Save as**, type the name `test.csv` and set **Save as type** to **All files**, so it isn’t saved as .txt.",
                "Double-click test.csv to open it in desktop Excel. The postal code probably shows 2134. Close without saving.",
                "**Desktop Excel:** in a blank workbook choose **Data → From Text/CSV**, pick the file and choose **Transform Data**. Set the PostalCode column’s **Data Type** to **Text** (**Replace current**), then **Close & Load**. The zero stays. On a Mac, the import is under **Data → Get Data**.",
                "**Excel for the web with a free account** may not offer an import with column types. Use Google Sheets or LibreOffice Calc for this task instead."
              ],
              google:[
                "In a text editor, make a file with two lines: `Name,PostalCode` and `Ana,02134`, and save it as test.csv.",
                "In Google Sheets choose **File → Import → Upload**, pick the file, choose **Create new spreadsheet** and **Import data**.",
                "Check the postal code. If the zero is gone, import again. Uncheck any option to convert text to numbers and dates. Or set the column to **Plain text** first and import into the existing sheet."
              ],
              libre:[
                "In a text editor, make a file with two lines: `Name,PostalCode` and `Ana,02134`, and save it as test.csv.",
                "In LibreOffice choose **File → Open** and pick the file. The **Text Import** dialog appears.",
                "Set the character set to UTF-8 and the separator to Comma. Click the PostalCode column in the preview, set **Column type** to **Text**, and click **OK**. The zero stays."
              ]
            },
            appNote:"Numbers opens CSV files directly but doesn’t offer per-column import types like the other apps. Open test.csv in Numbers and see whether the zero survived, then try the same import in Google Sheets or LibreOffice Calc for comparison.",
            write:"What changed between your workbook and the CSV? Did the zero survive each way of opening?"
          },
          {t:"Check how a sheet is shared (works on a phone, about 10 minutes)",
            app:{
              google:[
                "Open your practice sheet and tap or click **Share** (on a phone, it may be in the **⋮** menu as **Share & export**).",
                "Look at **General access**: **Restricted** means only people you add can open it.",
                "Find where you would add a person as **Viewer**, **Commenter** or **Editor**.",
                "Before you share any real sheet, check it for personal data, and remove what the other person doesn’t need, in a copy."
              ],
              ms:[
                "Open your workbook and choose **Share**.",
                "Look at who the link works for, and whether people can edit or only view.",
                "Find the setting that turns editing off (Can view).",
                "Before you share any real sheet, check it for personal data, and remove what the other person doesn’t need, in a copy."
              ],
              libre:[
                "LibreOffice saves files on your computer and has no sharing link. To share, send a copy: **File → Export as PDF** for a fixed copy, or attach the .ods or .xlsx file to an email.",
                "Before you send any real sheet, check it for personal data, and remove what the other person doesn’t need, in a copy."
              ],
              apple:[
                "In Numbers, choose **Share** (or **Collaborate**) to share through iCloud, or send a copy with **File → Export To → PDF** or **Excel**.",
                "Look at who can access the file and whether they can make changes.",
                "Before you share any real sheet, check it for personal data, and remove what the other person doesn’t need, in a copy."
              ]
            },
            write:"Who can open your practice sheet now? Which permission would you give a person who only needs to check it?"
          }
        ],
        proof:"A CSV you exported and read in a text editor, a CSV imported with its leading zero kept, and a note of how your practice sheet is shared."
      },
      read:[
        {book:"wss", where:"Chapter 9, Section 9.6 “Text and Numbers in Google Sheets” (copying and pasting, number and text formats)"},
        {book:"wss", where:"Background reading: Chapter 13, Section 13.4 “Maintaining Records in a Database” (comma-delimited files)"}
      ]
    }
  ],
  checkpoint:["t1u9-q11", "t1u9-q14", "t1u9-q19", "t1u9-q05", "t1u9-q27", "t1u9-q22", "t1u9-q24", "t1u9-q25", "t1u9-q34", "t1u9-q30", "t1u9-q39", "t1u9-q43"],
  cpBank:[
    {id:"t1u9-cp01", lesson:"t1u9-l1", level:1, q:"How many cells are in the range `B2:D5`?",
      options:[
        {t:"7", why:"This adds 3 columns and 4 rows. A range is a rectangle, so multiply them instead."},
        {t:"16", why:"This counts 4 columns and 4 rows. B, C and D make only 3 columns."},
        {t:"12", ok:true, why:"Columns B, C and D are 3 columns; rows 2 to 5 are 4 rows. 3 × 4 = 12 cells."},
        {t:"9", why:"This counts 3 rows (5 − 2). Count both ends: rows 2, 3, 4 and 5 make 4 rows."}
      ]
    },
    {id:"t1u9-cp02", lesson:"t1u9-l2", level:1, q:"Which formula multiplies the value in B3 by the value in C3?",
      options:[
        {t:"`=B3xC3`", why:"The letter x isn’t an operator. Spreadsheets use `*` for multiply."},
        {t:"`B3*C3`", why:"Without the equals sign, the app treats this as text, not a formula."},
        {t:"`=B3×C3`", why:"The × sign isn’t used in formulas. Multiplication is `*`."},
        {t:"`=B3*C3`", ok:true, why:"A formula starts with `=`, and `*` is the multiplication operator."}
      ]
    },
    {id:"t1u9-cp03", lesson:"t1u9-l3", level:1,
      q:"Column B holds the daily temperatures for a month, in B2:B31. Which formula finds the highest temperature?",
      options:[
        {t:"`=MAX(B2:B31)`", ok:true, why:"MAX returns the largest number in the range."},
        {t:"`=COUNT(B2:B31)`", why:"COUNT tells you how many cells hold numbers, not which number is biggest."},
        {t:"`=SUM(B2:B31)`", why:"SUM adds all the temperatures together. That isn’t the highest one."},
        {t:"`=MIN(B2:B31)`", why:"MIN returns the smallest number, the opposite of what is needed."}
      ]
    },
    {id:"t1u9-cp04", lesson:"t1u9-l6", level:2,
      q:"B2 holds the order date `2026-05-28` and C2 holds the delivery date `2026-06-04`. D2 contains `=C2-B2` and is formatted as a Number. What does D2 show?",
      options:[
        {t:"6", why:"Count again: May has 31 days, so 28 May to 31 May is 3 days, plus 4 days into June."},
        {t:"7", ok:true, why:"Dates are stored as day numbers, so subtracting gives the days between: 3 days to the end of May plus 4 in June = 7."},
        {t:"-7", why:"The later date minus the earlier date gives a positive number. It would be −7 only the other way round."},
        {t:"An error, because dates can’t be subtracted", why:"Dates are numbers in disguise (date serial numbers), so subtraction works."}
      ]
    },
    {id:"t1u9-cp05", lesson:"t1u9-l7", level:2,
      q:"D2 contains `=B2+C2`. You copy D2 to F4, which is two columns to the right and two rows down. What formula is in F4?",
      options:[
        {t:"`=B4+C4`", why:"This shifts only the rows. The columns move two to the right too."},
        {t:"`=B2+C2`", why:"Only absolute references (with `$`) stay the same. These are relative, so they shift."},
        {t:"`=D2+E2`", why:"This shifts only the columns. The rows move two down as well."},
        {t:"`=D4+E4`", ok:true, why:"Relative references move the same way as the copy: two columns right (B→D, C→E) and two rows down (2→4)."}
      ]
    },
    {id:"t1u9-cp06", lesson:"t1u9-l9", level:2,
      q:'A shop gives a discount on orders of 50 or more. Ines writes `=IF(B2>50, "Discount", "None")`. What happens for an order of exactly 50, and what is the fix?',
      options:[
        {t:"It shows “Discount”; the formula is correct", why:"50 is not greater than 50, so the condition is FALSE. The formula shows “None”."},
        {t:"It shows an error, because 50 is on the boundary", why:"IF works fine on the boundary. It simply follows the comparison you wrote."},
        {t:"It shows “None”; use `>=` so that an order of 50 counts", ok:true,
          why:"`>` excludes 50 itself. `B2>=50` includes it. Always test the exact boundary value."
        },
        {t:"It shows “None”; put quotes around 50", why:"Quotes would turn 50 into text. The problem is the comparison sign."}
      ]
    },
    {id:"t1u9-cp07", lesson:"t1u9-l4", level:2,
      q:'Joon can see 45 cells saying “Paid” in column B, but `=COUNTIF(B2:B100, "Paid")` returns 41. What is the most likely cause, and what helps?',
      options:[
        {t:"COUNTIF is case-sensitive; make every entry capital letters",
          why:"COUNTIF ignores capital letters. Case is not why some entries are missed."
        },
        {t:"Some entries have stray spaces, such as “Paid ”", ok:true,
          why:"COUNTIF won’t match an entry with a trailing space. TRIM removes the spaces, and a dropdown list keeps new entries consistent."
        },
        {t:"COUNTIF can only count up to 41 cells", why:"There is no such limit. The function is missing entries that don’t match exactly."},
        {t:"Four of the cells are colored, and COUNTIF skips colored cells", why:"Color doesn’t affect COUNTIF. It compares the text in each cell."}
      ]
    },
    {id:"t1u9-cp08", lesson:"t1u9-l5", level:2,
      q:"For 30 students, Ama has the hours each one studied and their quiz score. She wants to see whether the two go together. Which chart fits best?",
      options:[
        {t:"A pie chart", why:"A pie chart shows how one whole splits into a few parts. It can’t show two measures together."},
        {t:"A line chart", why:"A line chart shows change over time. These are separate students, not a time series."},
        {t:"A bar chart of the 30 quiz scores, in order",
          why:"Bars compare categories on one measure. They don’t show whether two measures move together."
        },
        {t:"A scatter chart, with one dot for each student", ok:true,
          why:"A scatter chart places each record by two measures. A pattern shows a relationship, though not that one causes the other."
        }
      ]
    },
    {id:"t1u9-cp09", lesson:"t1u9-l10", level:3,
      q:"Category names are in E2:E5. F2 contains `=SUMIF(B2:B20, E2, C2:C20)`. Malik fills it down to F5, but the totals in F3:F5 are too small. What is the fix?",
      options:[
        {t:"Lock all three references: `=SUMIF($B$2:$B$20, $E$2, $C$2:$C$20)`",
          why:"Locking E2 makes every row use the first category, so all four totals would be the same."
        },
        {t:"Use `=SUMIF($B$2:$B$20, E2, $C$2:$C$20)`", ok:true,
          why:"Filled down, the unlocked ranges slid to B3:B21, B4:B22 and so on, missing the top rows. Lock the ranges but keep E2 relative so each row reads its own category."
        },
        {t:"Replace SUMIF with COUNTIF", why:"COUNTIF counts matching rows; it doesn’t add amounts. The problem is the moving ranges."},
        {t:"Format F3:F5 to show more decimal places",
          why:"Formatting changes only the display. The values themselves are wrong because the ranges moved."
        }
      ]
    },
    {id:"t1u9-cp10", lesson:"t1u9-l3", level:3,
      q:"Five ratings in B2:B6 are 4, 0, 5, 0 and 3, and `=AVERAGE(B2:B6)` shows 2.4. The two 0s are people who didn’t answer. What is the real average, and what should change?",
      options:[
        {t:"2.4; a 0 and a blank cell mean the same thing to AVERAGE",
          why:"AVERAGE skips blank cells but counts zeros as real values. That is why the 0s pull the result down to 12 ÷ 5 = 2.4."
        },
        {t:"4; clear the two 0s so that AVERAGE skips them", ok:true,
          why:"The real ratings are 4, 5 and 3: 12 ÷ 3 = 4. A blank means “not recorded”, and AVERAGE leaves blanks out. Use 0 only for a real zero."
        },
        {t:"2.4; AVERAGE already ignores zeros, so nothing should change",
          why:"AVERAGE ignores blanks, not zeros. The two 0s are counted, so the result is 12 ÷ 5 = 2.4 instead of 4."
        },
        {t:"3.6; replace the 0s with 3, the middle rating, to fill the gaps",
          why:"Typing a guessed rating invents data: (4 + 3 + 5 + 3 + 3) ÷ 5 = 3.6 isn’t anyone’s real answer. Leave unknown values blank."
        }
      ]
    },
    {id:"t1u9-cp11", lesson:"t1u9-l4", level:3,
      q:"In Mateus’s attendance sheet, “March” is one merged cell covering A2:A9. Names are in column B. When he tries to sort by name, it fails. What is the best fix?",
      options:[
        {t:"Select only column B and sort it", why:"Sorting one column scrambles the rows: names would no longer match their other values."},
        {t:"Color the March rows and delete column A", why:"Color isn’t data that functions can use, and deleting the column loses the month."},
        {t:"Add blank rows between the months so that each month stays separate",
          why:"Blank rows break up the table, which makes sorting and filtering worse."
        },
        {t:"Unmerge it and put “March” in the Month column of each row", ok:true,
          why:"Merged cells block sorting. In tidy data, each row is one record with its own month."
        }
      ]
    },
    {id:"t1u9-cp12", lesson:"t1u9-l14", level:3,
      q:"A colleague double-clicked Kwesi’s CSV of product codes, such as `00451`, and saved it. The codes now read `451`. Can formatting the column as Text bring the zeros back?",
      options:[
        {t:"Yes, formatting as Text restores the original digits",
          why:"A format only changes the display. The zeros were removed when the value was stored, so they are gone from that file."
        },
        {t:"No; re-import the untouched original CSV with codes set to Text", ok:true,
          why:"Opening it let the app guess the codes were numbers, and saving made that permanent. Importing the original with Text columns keeps the zeros."
        },
        {t:"Yes, if he re-saves the file as UTF-8", why:"UTF-8 is about how letters are encoded. It has nothing to do with lost zeros."},
        {
          t:"No, and the codes never had zeros, because a CSV file can’t store them",
          why:"CSV is plain text and stores `00451` perfectly. The zeros were lost when a spreadsheet app guessed the type."
        }
      ]
    },
    {id:"t1u9-cp13", lesson:"t1u9-l11", level:3,
      q:"Rosa’s price list has its codes in no particular order. Her `=VLOOKUP(F2, A2:C50, 3)` sometimes shows the price of a different product, with no error. What is the fix?",
      options:[
        {t:"Add FALSE as the last argument: `=VLOOKUP(F2, A2:C50, 3, FALSE)`", ok:true,
          why:"Without FALSE, VLOOKUP does an approximate match, which expects a sorted first column. FALSE asks for an exact match, and a missing code then shows #N/A instead of a wrong price."
        },
        {t:"Change the column number from 3 to 2",
          why:"If the prices are in the third column of the table, 3 is right. The missing FALSE is the problem."
        },
        {t:"Wrap the formula in IFERROR", why:"There is no error to catch: the wrong price looks like a normal result. FALSE fixes the cause."},
        {t:"Format column C as Currency", why:"A format changes how the price looks, not which row VLOOKUP finds."}
      ]
    }
  ],
  codex:[
    {id:"spreadsheet-basics", title:"Spreadsheet basics",
      aka:["workbook", "worksheet", "cell", "range", "Excel", "Google Sheets", "LibreOffice Calc", "Numbers"],
      tags:["spreadsheets", "basics"],
      summary:"A spreadsheet is a grid of cells that hold values and formulas; files are workbooks, pages are sheets, and every cell has an address.",
      levels:{
        starter:[
          "A spreadsheet is like squared paper where each square can hold a number, a word, a date, or a small calculation that keeps itself up to date. People use them for budgets, price lists, class scores, schedules and research data.",
          {
            list:[
              "The whole file is a **workbook** (Google Sheets calls it a spreadsheet).",
              "Each page is a **worksheet**, or sheet, with a tab of its own.",
              "Each box is a **cell**. Its address is its column letter and row number: B2 is column B, row 2.",
              "A **range** is a block of cells, written like `A2:A10` (from A2 to A10)."
            ]
          },
          "The common apps are Microsoft Excel, Google Sheets, LibreOffice Calc and Apple Numbers. Free options exist for all of them: Excel for the web with a free Microsoft account, Google Sheets with a Google account, LibreOffice (free and open source) and Numbers on Apple devices.",
          "On a phone, the free Google Sheets app and the free Excel app can do almost everything in this unit: typing, formulas, copying with copy and paste, sorting and filtering. A computer is easier for charts, file import and long tables.",
          {key:"The cell shows a result; the formula bar shows what the cell really holds."}
        ],
        builder:[
          "Every app has the same core parts. The **name box** shows the selected cell’s address, the **formula bar** shows its real contents, and the sheet tabs switch between worksheets.",
          {
            table:[
              ["Idea", "Written as", "Example"],
              ["One cell", "column + row", "`C4`"],
              ["A range", "first:last", "`B2:D10`"],
              ["A whole column or row", "letter:letter, number:number", "`B:B`, `3:3`"],
              ["A cell on another sheet", "sheet name + cell", "`Sheet2!B4` (Excel, Google Sheets); `$Sheet2.B4` (LibreOffice’s usual style)"]
            ]
          },
          "Apple Numbers is organized differently: a sheet is a canvas that can hold several separate tables, charts and text boxes. Each table has its own A1, header rows and footer rows, and a reference to another table looks like `Table 2::B2`. Numbers can also refer to cells by their header names.",
          "Spreadsheets recalculate automatically: change an input and every formula that depends on it updates. That’s what makes them useful for “what if?” questions: what if the price rises 10%, what if three more people come?",
          {tip:"Keep each input in one clearly labeled cell, and let formulas refer to it. Then a change is made once, in one place."},
          "**Undo is your friend.** [[kbd:Ctrl]] + [[kbd:Z]] ([[kbd:Cmd]] + [[kbd:Z]] on a Mac) reverses most actions, including sorts and deletions, as long as you notice soon. For older mistakes, use the file’s version history."
        ],
        pro:[
          "Sizes differ by app. Desktop Excel worksheets have 1,048,576 rows and 16,384 columns (to column XFD); Google Sheets and Numbers have their own limits on cells per spreadsheet or table, which are far below what a database can hold. For data in the millions of rows, a database or a data tool is the better home.",
          "File formats matter when sharing. Excel saves .xlsx, LibreOffice saves the open .ods format (OpenDocument), Numbers saves .numbers, and Google Sheets lives online but downloads as .xlsx, .ods, .pdf or .csv. Each app can open the others’ main formats, with some loss of features that only one app has. See Unit 2’s {{file-formats}} and this unit’s {{csv-files}}.",
          "Professional habits that prevent most problems:",
          {
            list:[
              "**Separate inputs, calculations and outputs**, ideally on different sheets or clearly labeled areas.",
              "**Never type a number into a formula if it might change**; reference a labeled input cell.",
              "**Document assumptions** in a notes sheet: where the data came from, what each column means, units, date of last update.",
              "**Check one or two results by hand.** Most spreadsheet errors give plausible-looking numbers, not error messages.",
              "**Keep version history** (built into Microsoft 365, Google Sheets and iCloud) so a bad edit can be undone later."
            ]
          },
          "OpenStax’s *Workplace Software and Skills* calls the habit of tracing and checking formulas “auditing” (Section 10.5), and includes “Excel horror stories” in Section 10.2: real costly mistakes made with spreadsheets."
        ]
      },
      related:["cell-data-types", "formulas-operators", "cell-references", "tidy-data", "csv-files", "file-formats"],
      read:[{book:"wss", where:"Chapter 9, Section 9.1 “Microsoft Excel Basics” and Section 9.5 “Google Sheets Basics”"}],
      sources:[
        {
          t:"Apple Support: Numbers User Guide for Mac, Calculate values using data in table cells",
          url:"https://support.apple.com/guide/numbers/tan727173a8/mac"
        },
        {t:"LibreOffice Help: Formula Options (reference syntax and separators)",
          url:"https://help.libreoffice.org/latest/is/text/shared/optionen/01060900.html"
        }
      ],
      checked:"2026-11"
    },
    {id:"cell-data-types", title:"What a cell holds: data types, dates and formats",
      aka:["data types", "number stored as text", "leading zeros", "date serial number", "number format", "automatic data conversion", "gene names"],
      tags:["spreadsheets", "data"],
      summary:"Cells hold numbers, text, dates or formulas; dates are numbers underneath, formats change only the look, and codes with leading zeros belong in text.",
      levels:{
        starter:[
          "When you type into a cell, the app decides what kind of thing it is: a **number** you can calculate with, **text**, a **date**, or a **formula**. By default text lines up on the left and numbers and dates on the right, which is a handy clue.",
          "Three surprises to know:",
          {
            list:[
              "**Dates are stored as numbers**: a count of days. That’s why you can subtract two dates to get the days between them.",
              "**Formats only change the look.** A cell holding 0.25 can show 25%, 1/4 or 0.3; formulas still use 0.25.",
              "**Codes aren’t numbers.** Phone numbers, postal codes and IDs lose leading zeros if stored as numbers. Format the cells as Text first, or type an apostrophe before the code."
            ]
          },
          {
            warn:"Spreadsheets guess. Some gene names, such as SEPT2, have been turned into dates in thousands of research files. Check your data after pasting or importing."
          }
        ],
        builder:[
          "**Dates.** In Excel’s 1900 date system, Microsoft’s example is that 5 July 2011 is stored as 40729. Google Sheets counts days since 30 December 1899, and LibreOffice Calc uses that starting day by default, so modern dates get the same numbers. Times are fractions of a day (noon = 0.5). Numbers keeps dates as a separate date-and-time type. Type dates as year-month-day (`2026-04-03`) to avoid day/month confusion between locales.",
          "**Formats.** Excel: Home → Number Format (or [[kbd:Ctrl]] + [[kbd:1]]). Google Sheets: Format → Number. LibreOffice Calc: Format → Cells → Numbers. Numbers: Format sidebar → Cell → Data Format. Because formats only change the display, a column can look as if it adds up wrongly (1.3 + 1.3 showing 2.5, because the values are 1.26).",
          "**Numbers stored as text.** Signs: left alignment, a green triangle in desktop Excel (choose **Convert to Number**), or black instead of blue under LibreOffice’s **View → Value Highlighting**. SUM and AVERAGE skip them, so totals come out too small. Fix by converting, retyping, or `=VALUE(cell)`.",
          "**Codes.** Format as Text before typing (Excel: Text; Google Sheets: Plain text; LibreOffice: Text; Numbers: Text), or type `'02134`. Microsoft’s help notes Excel’s 15-digit precision: digits past the 15th become zeros, so 16-digit card or account numbers must be text."
        ],
        pro:[
          "**Automatic data conversion in Excel.** Excel for Microsoft 365 and Excel 2024 (Windows: File → Options → Data; Mac: Excel → Preferences → Edit) let you switch off four conversions: removing leading zeros from numeric text, keeping only the first 15 digits of long numbers and showing them in scientific notation, converting digits around an E to scientific notation (123E5 → 1.23E+07), and converting letters-plus-digits to dates (JAN1 → 1 January). Microsoft notes they apply when you add data to a workbook, such as by opening a .csv file, but don’t directly affect data imported with Power Query, which has its own column types.",
          "**The gene-name case.** Ziemann, Eren and El-Osta (2016) found that about one-fifth of genomics papers with supplementary Excel gene lists contained conversion errors. Abeysooriya and colleagues (2021) scanned PubMed Central supplements from 2014–2020 and found errors in about 31% of articles with Excel gene lists (3,436 of 11,117), including dates appearing as five-digit serial numbers. The HUGO Gene Nomenclature Committee changed the affected symbols (SEPT# to SEPTIN#, MARCH# to MARCHF#, DEC1 to DELEC1).",
          "**Date edge cases.** Older Excel for Mac versions defaulted to a 1904 date system; the two systems differ by 1,462 days, so dates copied between workbooks using different systems shift by about four years (File → Options → Advanced → “Use 1904 date system”). Excel also treats 1900 as a leap year, for compatibility with an older program, so serial numbers before 1 March 1900 differ from Google Sheets and LibreOffice.",
          "**Floating point.** Spreadsheets store numbers in binary, so some decimals can’t be stored exactly. A calculation that should give exactly 0 can sometimes give a tiny number such as −2.78E-17 instead. Apps automatically tidy some of these cases (LibreOffice Calc returns 0 for `=0.1+0.2-0.3`), but not all, so ROUND before comparing values that should be equal.",
          {
            tip:"For data that must survive exactly (identifiers, codes, lab results), keep an untouched copy of the original file and record every cleaning step."
          }
        ]
      },
      related:["spreadsheet-basics", "csv-files", "common-functions", "tidy-data"],
      read:[{book:"wss", where:"Chapter 9, Section 9.2 “Text and Numbers in Microsoft Excel” (Table 9.1, number formats)"}],
      sources:[
        {t:"Microsoft Support: Date systems in Excel", url:"https://support.microsoft.com/en-us/Excel/date-systems-in-excel"},
        {t:"Microsoft Support: Set automatic data conversions", url:"https://support.microsoft.com/en-us/excel/set-automatic-data-conversions"},
        {t:"Microsoft Support: Keeping leading zeros and large numbers",
          url:"https://support.microsoft.com/en-US/Excel/keeping-leading-zeros-and-large-numbers"
        }
      ],
      checked:"2026-11"
    },
    {id:"formulas-operators", title:"Formulas and operators",
      aka:["formula", "operators", "order of operations", "precedence", "PEMDAS", "BODMAS", "locale separators"],
      tags:["spreadsheets", "formulas"],
      summary:"A formula starts with =, uses operators such as + − * / ^ & and comparisons, and follows a fixed order of operations.",
      levels:{
        starter:[
          "A formula is an instruction that starts with an equals sign, such as `=B2*C2`. The cell shows the answer; the formula bar shows the instruction. When B2 or C2 changes, the answer updates by itself.",
          {
            table:[
              ["Symbol", "Means"],
              ["`+` `-`", "add, subtract"],
              ["`*`", "multiply"],
              ["`/`", "divide"],
              ["`^`", "power (2^3 is 8)"],
              ["`&`", "join text"]
            ]
          },
          "Spreadsheets do multiplication and division before addition and subtraction, just as in school math. So `=5+2*3` is 11, while `=(5+2)*3` is 21. When in doubt, add parentheses.",
          {key:"Point formulas at cells (=B2*C2) rather than typing the numbers in (=3*2.5), so they keep working when the numbers change."},
          "Two habits help from the start. Build formulas by **clicking** cells rather than typing addresses: the app writes the references and colors them so you can see what the formula uses. And **check one result** with a quick mental estimate before trusting a whole column.",
          {
            tip:"If a formula copied from the internet doesn’t work, your region may use semicolons between the parts of a function: `=ROUND(B2;2)` instead of `=ROUND(B2,2)`."
          }
        ],
        builder:[
          "Microsoft’s order of precedence for Excel, from first to last: reference operators (`:` for ranges, `,` for unions, a space for intersections), negation (−1), percent (%), exponent (^), multiply and divide, add and subtract, join (&), then comparisons (= < > <= >= <>). Operators at the same level work left to right. Other apps follow the same everyday order.",
          {
            ex:'=A2+B2+C2/3     with 70, 80, 90 →  180\n=(A2+B2+C2)/3   →  80\n=(B2-A2)/A2     →  change as a fraction\n=200*10%        →  20\n="Total: "&D7   →  Total: 32.5',
            label:"Common formulas",
            mono:true
          },
          "Comparisons produce TRUE or FALSE, which IF and other functions use (see {{if-function}}). Text inside formulas goes in straight double quotes.",
          "**Locales.** Where the decimal mark is a comma, formulas use semicolons between arguments: `=ROUND(B2;2)`. Excel follows the computer’s regional list separator, and desktop Excel translates function names in some languages. Google Sheets follows the spreadsheet’s locale (File → Settings); its function names stay in English unless your account uses one of its supported languages and you uncheck Always use English function names. LibreOffice Calc lets you choose separators and English function names in Tools → Options → LibreOffice Calc → Formula. Apple’s Numbers help says to use semicolons when your settings use a decimal comma.",
          "**Editing.** Double-click a cell (or click in the formula bar) to edit its formula; each reference is shown in a color, and the same color outlines the cell it points to. Press [[kbd:Esc]] to cancel an edit, [[kbd:Enter]] to accept it. Watch for a formula you meant to type being stored as text: if the cell shows `=B2*C2` instead of a result, the cell was probably formatted as Text before you typed. Set it to a number format and re-enter the formula."
        ],
        pro:[
          "**Negation binds tightly.** In Excel’s precedence, negation comes before exponentiation, so `=-3^2` returns 9, not −9 as a math textbook would give (LibreOffice Calc also returns 9). Write `=-(3^2)` when you mean −9, and check your app before relying on either reading.",
          "**Percent is an operator.** `=50%` is 0.5, and `=B2*(1+10%)` adds 10%. A cell formatted as Percent that shows 10% holds 0.1.",
          "**Hard-coded constants** are the most common source of silent errors in shared models: a 0.15 tax rate typed into dozens of formulas becomes wrong in all of them when the rate changes. Professionals keep constants in labeled input cells (or named ranges) and refer to them with absolute references.",
          '**Text versus numbers in arithmetic.** In Excel, `="3"+1` returns 4 because the text can be read as a number, but `="abc"+1` returns #VALUE!. Functions such as SUM skip text in ranges instead of converting it. Relying on automatic conversion makes formulas fragile; store numbers as numbers.',
          "**Auditing.** To see every formula at once: Excel Formulas → Show Formulas; Google Sheets View → Show → Formulas; LibreOffice View → Show Formula. Desktop Excel’s Trace Precedents and Trace Dependents draw arrows between cells (OpenStax Section 10.5 walks through these).",
          {tip:"Write long formulas in steps across helper columns first, check each step, then combine them if you want to. Readable beats clever."}
        ]
      },
      related:["cell-references", "common-functions", "if-function", "spreadsheet-errors"],
      read:[{book:"wss", where:"Chapter 10, Section 10.2 “More About Formulas”: “Order of Operations” and “Comparison Operators”"}],
      sources:[
        {t:"Microsoft Support: Calculation operators and precedence in Excel",
          url:"https://support.microsoft.com/en-us/excel/calculation-operators-and-precedence-in-excel"
        },
        {t:"Google Docs Editors Help: Set a spreadsheet’s location & calculation settings", url:"https://support.google.com/docs/answer/58515"},
        {t:"Apple Support: Formulas and Functions Help, Functions overview", url:"https://support.apple.com/en-kg/guide/functions/ffa083bef0c/web"}
      ],
      checked:"2026-11"
    },
    {id:"cell-references", title:"Relative, absolute and mixed references",
      aka:["$", "dollar sign", "absolute reference", "relative reference", "mixed reference", "fill handle", "F4", "Preserve Row", "Preserve Column"],
      tags:["spreadsheets", "formulas"],
      summary:"References adjust when a formula is copied unless you lock them with $: A1 moves, $A$1 stays, $A1 and A$1 lock one part.",
      levels:{
        starter:[
          "When you copy a formula, the app adjusts its cell references. Type `=B2*C2` in D2 and copy it down, and D3 gets `=B3*C3`. This is called a **relative reference**: it really means “the cells to my left, in my row”.",
          "Sometimes a formula should always use one particular cell, such as a tax rate or an exchange rate. Put dollar signs in the reference to lock it: `$F$1` is an **absolute reference** and stays the same wherever it’s copied.",
          {ex:"C2: =B2*(1+$D$2)   copied down →\nC3: =B3*(1+$D$2)\nC4: =B4*(1+$D$2)", label:"Locking the rate cell", mono:true},
          {
            warn:"Forget the $ and the copies point at the wrong, often empty, cells. You usually get a wrong number, not an error, so check a few results."
          }
        ],
        builder:[
          {
            table:[
              ["Reference", "Copied 1 row down, 1 column right", "Type"],
              ["`A1`", "`B2`", "relative"],
              ["`$A$1`", "`$A$1`", "absolute"],
              ["`$A1`", "`$A2`", "mixed: column locked"],
              ["`A$1`", "`B$1`", "mixed: row locked"]
            ]
          },
          "**Mixed references** fill grids: with quantities down column A and prices across row 1, `=$A2*B$1` in B2 can be filled across and down to complete the table.",
          "**Ways to copy:** drag the fill handle (a small square at the bottom-right of the selection in Excel, Google Sheets and LibreOffice Calc; a yellow dot on the selection border in Numbers), or copy and paste. Both adjust relative references. **Moving** (cut and paste, or dragging the cell border) keeps the formula pointing at the same cells.",
          "**Shortcuts for adding $** (with the cursor on the reference; each press cycles through the four types): Excel, [[kbd:F4]] on Windows and [[kbd:Cmd]] + [[kbd:T]] (or [[kbd:Fn]] + [[kbd:F4]]) on a Mac; Google Sheets, [[kbd:F4]] on Windows, [[kbd:Fn]] + [[kbd:F4]] on a Mac and [[kbd:Search]] + [[kbd:4]] on a Chromebook; LibreOffice Calc, [[kbd:F4]] or **Sheet → Cycle Cell Reference Types**; Numbers, click the arrow on the reference token and choose **Preserve Row** or **Preserve Column**. Typing the $ yourself works everywhere.",
          "Inserting rows or columns updates references automatically; deleting a cell a formula uses gives #REF!.",
          {ex:"D2: =B2*C2\nCopy to F5 (2 columns right, 3 rows down):\nF5: =D5*E5", label:"Every reference shifts by the same amount", mono:true},
          "Numbers adjusts references in the same way when you autofill, and Apple’s guide notes that autofilled cells aren’t linked afterwards, so each copy can be edited on its own."
        ],
        pro:[
          "**Why it works this way.** Internally, a relative reference is stored as an offset from the formula’s own cell (Excel’s R1C1 notation shows this: `=RC[-2]*RC[-1]` means “two columns left times one column left, same row”). Every copy of the formula is literally the same R1C1 formula, which is why consistent formulas are easy to audit: an inconsistent one stands out. Desktop Excel flags a formula that differs from its neighbors with a small green triangle (“Inconsistent formula”).",
          "**Absolute references and inserted rows.** `$D$2` is absolute with respect to copying, not to inserting: insert a row above row 2 and the reference becomes `$D$3`, still pointing at the same rate. That’s usually what you want.",
          "**Named ranges** are a readable alternative: name D2 “Rise” and write `=B2*(1+Rise)`. Names behave like absolute references and make formulas self-explaining. Excel (Formulas → Name Manager), Google Sheets (Data → Named ranges) and LibreOffice Calc (Sheet → Named Ranges and Expressions) support them.",
          "**Structured references.** In an Excel table, formulas can refer to columns by name, such as `=[@Qty]*[@Price]`, and fill themselves down as rows are added. Google Sheets tables also allow references by table and column name.",
          "**References across sheets and files** follow the same rules but break more easily when sheets are renamed, moved or deleted. Keep links within one workbook when you can.",
          {
            tip:"After filling a formula, click the last cell of the range and read its formula: if the references still point where you expect, the middle ones almost certainly do too."
          }
        ]
      },
      related:["formulas-operators", "spreadsheet-errors", "common-functions", "lookup-functions"],
      read:[{book:"wss", where:"Chapter 10, Section 10.2 “More About Formulas”: “Cell References in Formulas”"}],
      sources:[
        {t:"Apple Support: Numbers User Guide for Mac, Autofill cells", url:"https://support.apple.com/guide/numbers/tan0e1129cf6/mac"},
        {
          t:"OpenStax Workplace Software and Skills, Section 10.2 More About Formulas",
          url:"https://openstax.org/books/workplace-software-skills/pages/10-2-more-about-formulas"
        }
      ],
      checked:"2026-11"
    },
    {id:"common-functions", title:"Everyday functions: SUM to ROUND",
      aka:["SUM", "AVERAGE", "COUNT", "COUNTA", "MIN", "MAX", "ROUND", "function", "argument"],
      tags:["spreadsheets", "functions"],
      summary:"SUM, AVERAGE, COUNT, COUNTA, MIN, MAX and ROUND, and how each treats blanks, text and the difference between rounding and formatting.",
      levels:{
        starter:[
          "A function is a named calculation: `=SUM(B2:B7)` adds everything in B2 to B7. The inputs inside the parentheses are called **arguments**.",
          {
            table:[
              ["Function", "What it gives"],
              ["SUM", "the total"],
              ["AVERAGE", "the mean (total ÷ how many numbers)"],
              ["COUNT", "how many cells hold numbers"],
              ["COUNTA", "how many cells aren’t empty"],
              ["MIN / MAX", "the smallest / largest number"],
              ["ROUND", "a number rounded to the decimals you choose"]
            ]
          },
          "Blank cells and text are skipped by SUM, AVERAGE, COUNT, MIN and MAX. So a blank and a 0 give different averages: decide which you mean.",
          {key:"COUNT counts numbers; COUNTA counts anything that isn’t empty."},
          {
            tip:"For a quick total without writing a formula, select some cells and look at the bottom of the window: Excel and LibreOffice Calc show the sum (and more) in the status bar, Google Sheets shows a sum box at the bottom right, and Numbers shows sums and averages at the bottom of the window."
          }
        ],
        builder:[
          {
            ex:"B2:B7 = 4, 6, (blank), 3, away, 5\n=SUM(B2:B7)      18\n=COUNT(B2:B7)    4\n=COUNTA(B2:B7)   5\n=AVERAGE(B2:B7)  4.5   (18 ÷ 4)\n=MIN(B2:B7)      3\n=MAX(B2:B7)      6",
            label:"One table, six functions",
            mono:true
          },
          "If the blank becomes a typed 0, COUNT becomes 5, COUNTA 6, AVERAGE 3.6 (18 ÷ 5) and MIN 0.",
          "**ROUND versus formatting.** `=ROUND(number, digits)` changes the value: `=ROUND(12.3456, 2)` is 12.35, `=ROUND(1234.5, -2)` is 1200. A number format changes only the display. Use formatting for display; use ROUND when the rounded value is the real one, such as money that will be paid. Splitting 100.00 three ways: formatted shares show 33.33 but sum to 100.00; ROUNDed shares sum to 99.99.",
          "Related functions: ROUNDUP and ROUNDDOWN (always up or down), COUNTBLANK (empty cells), MEDIAN (the middle value, less affected by extremes than the mean), and SUMPRODUCT. All of these exist in Excel, Google Sheets, LibreOffice Calc and Numbers.",
          "Typing a function name shows a list of matches and then the argument names. Optional arguments appear in square brackets in help pages.",
          "**Writing ranges.** Drag across the cells while typing the formula, or type them (`B2:B7`). A whole column such as `B:B` includes rows added later, but also the header and anything else in that column, so a precise range or a formal table is usually safer."
        ],
        pro:[
          '**What counts.** COUNT counts numbers, including dates and times, because they’re numbers underneath. COUNTA counts any non-empty cell, including text, logical values, error values and empty text `""` returned by a formula, which can make a column of formulas look full to COUNTA even when it shows nothing.',
          '**Text in ranges versus text as arguments.** Functions skip text found in a range, but text typed directly as an argument may be converted or cause #VALUE! (for example in Excel, `=SUM("3",1)` returns 4; in LibreOffice Calc the result depends on its text-to-number setting; and in both, `=SUM(B2:B3)` ignores a text “3” in B2). Clean data avoids depending on this.',
          "**Averages can mislead.** The mean is pulled by extreme values; MEDIAN shows the middle. Averaging averages is also a trap: the average of two class averages isn’t the average of all students unless the classes are the same size. OpenStax Section 10.3 has a short “Spotlight on Ethics” on this.",
          "**Rounding rules.** Excel, Google Sheets and LibreOffice round halves away from zero in ROUND (2.5 → 3, −2.5 → −3). Because of binary floating point, a value that displays as 2.345 may be stored as 2.34499999…, so rounding exactly at a half can surprise you occasionally. Some fields require other methods (such as banker’s rounding); check the rules for money or statistics you report.",
          "**Precision as displayed.** Desktop Excel has an option to permanently round stored values to their displayed format (File → Options → Advanced, “Set precision as displayed”). It changes data irreversibly, so most people should use ROUND in formulas instead."
        ]
      },
      related:["formulas-operators", "if-function", "countif-sumif", "spreadsheet-errors", "cell-data-types"],
      read:[{book:"wss", where:"Chapter 10, Section 10.3 “Using Arithmetic, Statistical, and Logical Functions”"}],
      sources:[
        {
          t:"Apple Support: Formulas and Functions Help, List of functions by category",
          url:"https://support.apple.com/guide/functions/list-of-functions-by-category-ffa148e9cd0/web"
        },
        {t:"OpenStax Workplace Software and Skills, Section 10.3",
          url:"https://openstax.org/books/workplace-software-skills/pages/10-3-using-arithmetic-statistical-and-logical-functions"
        }
      ],
      checked:"2026-11"
    },
    {id:"if-function", title:"The IF function",
      aka:["IF", "conditions", "logical test", "TRUE", "FALSE", "nested IF", "IFERROR"],
      tags:["spreadsheets", "functions"],
      summary:'IF returns one value when a condition is TRUE and another when it’s FALSE: =IF(C2<10, "Reorder", "OK").',
      levels:{
        starter:[
          "IF lets a cell make a decision. It has three parts: a test, what to show if the test is true, and what to show if it’s false.",
          {ex:'=IF(C2<10, "Reorder", "OK")\n\nC2 = 6   →  Reorder\nC2 = 14  →  OK', label:"A stock check", mono:true},
          "The test uses a comparison: `<` less than, `>` greater than, `<=` and `>=` for “or equal”, `=` equal, `<>` not equal. Words you want to show go in straight double quotes.",
          {tip:"Test the boundary: with `C2<10`, exactly 10 shows OK. If 10 should reorder, use `<=`."},
          'Another example: `=IF(B2>=50, "Pass", "Retake")` marks scores of 50 and above as Pass. IF works the same way in Excel, Google Sheets, LibreOffice Calc and Numbers.',
          'Comparisons can check text too: `=IF(D2="Yes", 45, 0)` gives the 45 fee only for members marked Yes.'
        ],
        builder:[
          "Syntax: `IF(logical_test, value_if_true, value_if_false)`. The results can be text, numbers, other cells or formulas.",
          {
            list:[
              '`=IF(B2>=50, "Pass", "Retake")` text results',
              "`=IF(B2>=50, B2*0.1, 0)` a 10% bonus from 50 upwards, else nothing",
              '`=IF(D2="", "Missing", "OK")` checks for an empty cell',
              '`=IF(AND(B2>=50, C2="Yes"), "Eligible", "No")` two conditions at once (OR is similar)'
            ]
          },
          "**Common mistakes:** text without quotes (`Pass` gives #NAME?); typographic quotes “ ” pasted from a document instead of straight ones; comparing a number stored as text (the test may be FALSE unexpectedly); and the wrong boundary sign.",
          '**Nesting** puts an IF inside another for more outcomes: `=IF(B2>=80, "A", IF(B2>=65, "B", "C"))`. Order the tests from the most restrictive. Beyond two or three levels, consider a lookup table instead (see {{lookup-functions}}).',
          '**IF with dates.** `TODAY()` returns today’s date and updates every day, so `=IF(C2<TODAY(), "Overdue", "")` flags library books whose due date in C2 has passed and leaves the others blank.',
          "**Checking an IF.** Fill it down, then look at rows just either side of the boundary (49, 50 and 51 for a passing score of 50). A filter on the result column makes this quick. Most IF mistakes are at the boundary or in the quotes, not in the idea."
        ],
        pro:[
          '**IFS and SWITCH.** Excel for Microsoft 365, Excel 2019 and later, Google Sheets and LibreOffice Calc have IFS (a list of test–result pairs) and SWITCH (match one value against several options). Numbers has IFS too. They avoid deep nesting but behave differently from IF when nothing matches: IFS returns #N/A, so end with a catch-all test such as `TRUE, "Other"`.',
          "**IFERROR** (`=IFERROR(formula, value_if_error)`) replaces any error with your value. It’s useful for display, such as showing “Not found” after a lookup, but it hides every error, including real mistakes like a misspelled range. IFNA, which only catches #N/A, is safer for lookups.",
          "**Lookup tables beat long IF chains** for grade bands, price tiers and tax brackets: put the thresholds in a small table and use an approximate-match lookup (XLOOKUP with match mode −1, or VLOOKUP with TRUE on a sorted table). The rules are then visible and easy to change.",
          "**TRUE and FALSE are values.** A comparison such as `=B2>=50` returns TRUE or FALSE on its own, and in arithmetic TRUE counts as 1 and FALSE as 0 in Excel, Google Sheets and LibreOffice, which is how some counting formulas work.",
          {tip:"When an IF gives an unexpected result, put the test alone in a spare cell (for example `=C2<10`) to see whether it’s TRUE or FALSE."}
        ]
      },
      related:["common-functions", "countif-sumif", "lookup-functions", "spreadsheet-errors"],
      read:[{book:"wss", where:"Chapter 10, Section 10.3 “Using Arithmetic, Statistical, and Logical Functions”: “Logical Functions”"}],
      sources:[
        {t:"OpenStax Workplace Software and Skills, Section 10.3",
          url:"https://openstax.org/books/workplace-software-skills/pages/10-3-using-arithmetic-statistical-and-logical-functions"
        },
        {
          t:"Apple Support: Formulas and Functions Help, List of functions by category",
          url:"https://support.apple.com/guide/functions/list-of-functions-by-category-ffa148e9cd0/web"
        }
      ],
      checked:"2026-11"
    },
    {id:"countif-sumif", title:"COUNTIF and SUMIF",
      aka:["COUNTIF", "SUMIF", "COUNTIFS", "SUMIFS", "AVERAGEIF", "criteria", "conditional sum"],
      tags:["spreadsheets", "functions"],
      summary:"COUNTIF counts cells that meet a condition; SUMIF adds the matching values from another column.",
      levels:{
        starter:[
          "Often you want a total or a count for just some rows: how much was spent on food, how many members paid.",
          {
            ex:'B2:B6  Food, Venue, Food, Transport, Food\nC2:C6  120, 300, 80, 45, 60\n\n=COUNTIF(B2:B6, "Food")          3\n=SUMIF(B2:B6, "Food", C2:C6)     260',
            label:"Reunion costs",
            mono:true
          },
          "COUNTIF needs two things: where to look, and what to look for. SUMIF needs three: where to look, what to look for, and what to add up.",
          {key:"SUMIF checks one column and adds another, row by row."},
          'Text conditions go in straight double quotes. Capital letters don’t matter, but stray spaces do: “Food ” with a space after it won’t match “Food”. Another everyday example: `=COUNTIF(D2:D40, "Yes")` counts how many members have Yes in the Paid column.'
        ],
        builder:[
          "Syntax: `COUNTIF(range, criterion)` and `SUMIF(range, criterion, [sum_range])`. Without the sum range, SUMIF adds the checked cells themselves.",
          {
            table:[
              ["Criterion", "Matches"],
              ['`"Food"`', "exactly Food (capitals ignored)"],
              ['`">100"`', "numbers over 100"],
              ['`"<>Food"`', "anything except Food"],
              ['`">="&E1`', "at least the number in E1"],
              ['`"*bus*"`', "text containing “bus” (wildcards; see Pro)"]
            ]
          },
          {ex:'=COUNTIF(C2:C6, ">100")   2    (120 and 300)\n=SUMIF(C2:C6, ">100")     420', label:"Number conditions", mono:true},
          "Comparison signs go inside the quotes. Text matching ignores capitals but not spaces, so “Food ” with a trailing space won’t match; consistent data entry (dropdown lists, {{tidy-data}}) avoids this.",
          'For two or more conditions use COUNTIFS and SUMIFS, which take pairs of range and criterion: `=SUMIFS(C2:C6, B2:B6, "Food", A2:A6, ">="&E1)`. Note that SUMIFS puts the sum range **first**, unlike SUMIF. AVERAGEIF and AVERAGEIFS work the same way. All exist in Excel, Google Sheets, LibreOffice Calc and Numbers.',
          {
            ex:'=AVERAGEIF(B2:B6, "Food", C2:C6)          86.67  (260 ÷ 3)\n=COUNTIFS(B2:B6, "Food", C2:C6, ">100")  1      (only the 120)',
            label:"More conditional functions on the reunion table",
            mono:true
          },
          '**Checking completeness.** `COUNTBLANK(range)` counts empty cells, and in Excel and Google Sheets `=COUNTIF(range, "<>")` counts cells that aren’t empty. Comparing the two with the number of records quickly shows how many values are missing in a column.'
        ],
        pro:[
          '**Wildcards.** In Excel and Google Sheets, `*` stands for any characters and `?` for one character in text criteria; `~*` means a literal asterisk. LibreOffice Calc supports wildcards (or, alternatively, regular expressions) depending on a setting in Tools → Options → LibreOffice Calc → Calculate. Apple’s help lists COUNTIF, SUMIF, COUNTIFS, SUMIFS and AVERAGEIF among the Numbers functions that accept wildcards in conditions, for example `=COUNTIF(B,"a*")`.',
          "**Ranges must line up.** In SUMIF and SUMIFS the check range and sum range should be the same size and shape. Mismatched ranges can give wrong totals without any error in some apps, so write them with the same rows.",
          '**Dates in criteria.** Join a comparison to a date cell rather than typing a date in text: `">="&E1` where E1 holds a real date. Typed dates in criteria are read using the locale, with the usual day/month risk.',
          '**Numbers stored as text** don’t match numeric criteria such as `">100"`, and a code stored as a number won’t match the same code stored as text in another table. Clean the types first ({{cell-data-types}}).',
          "**When to move on.** If you find yourself writing many SUMIFS for a summary grid (each category by each month), a {{pivot-tables|pivot table}} does the same job in a few clicks and updates when refreshed.",
          {tip:"Check a SUMIF with a filter: filter the table to the same condition and compare with the status-bar sum of the visible cells."}
        ]
      },
      related:["common-functions", "if-function", "pivot-tables", "tidy-data"],
      read:[
        {book:"wss",
          where:"Chapter 10, Section 10.3 “Using Arithmetic, Statistical, and Logical Functions” (COUNTIF and SUMIF under “Logical Functions”)"
        }
      ],
      sources:[
        {
          t:"Apple Support: Formulas and Functions Help, Functions that accept conditions and wildcards as arguments",
          url:"https://support.apple.com/en-mz/guide/functions/ffac131919b/web"
        },
        {t:"OpenStax Workplace Software and Skills, Section 10.3",
          url:"https://openstax.org/books/workplace-software-skills/pages/10-3-using-arithmetic-statistical-and-logical-functions"
        }
      ],
      checked:"2026-11"
    },
    {id:"lookup-functions", title:"Lookups: XLOOKUP and VLOOKUP",
      aka:["XLOOKUP", "VLOOKUP", "HLOOKUP", "INDEX MATCH", "lookup", "exact match", "approximate match"],
      tags:["spreadsheets", "functions"],
      summary:"Find a value in one column and return the matching value from another: XLOOKUP matches exactly by default; VLOOKUP needs FALSE for an exact match.",
      levels:{
        starter:[
          "A lookup works like a phone book: find the name, then read across to the number. In a spreadsheet you give it the value to find (such as a product code), where to search, and which column to bring back.",
          {
            ex:"Price list: codes in A2:A5, prices in C2:C5\nF2 holds the code B03\n\n=XLOOKUP(F2, A2:A5, C2:C5)\n=VLOOKUP(F2, A2:C5, 3, FALSE)\n\nBoth give 2.50",
            label:"Looking up a price",
            mono:true
          },
          "XLOOKUP is newer and simpler. VLOOKUP works almost everywhere, including older versions of Excel, but always end it with **FALSE** so it only accepts an exact match.",
          {
            tip:"If a lookup shows #N/A, the value wasn’t found. Check for typos, extra spaces, or a code stored as text in one place and as a number in the other."
          }
        ],
        builder:[
          '**XLOOKUP(lookup_value, lookup_array, return_array, [if_not_found], [match_mode], [search_mode])**. The lookup and return ranges are separate, so the result can be left or right of the search column. Microsoft’s help says exact match is the default and #N/A is returned if nothing is found, unless you give an if_not_found value such as `"Not found"`.',
          "**VLOOKUP(lookup_value, table_array, col_index_num, [range_lookup])** searches the leftmost column of the table and returns from the column number you give (leftmost = 1). If range_lookup is omitted it does an **approximate** match in Excel, Google Sheets (where the argument is called is_sorted), LibreOffice Calc and Numbers (close-match). Approximate matching expects the first column sorted ascending; on unsorted data it can return the wrong row silently.",
          "**What an approximate match returns.** With a first column sorted from smallest to largest, an approximate match returns the row with the largest value that is not bigger than the value you look for. With the band limits 0, 50, 65 and 80, a score of 72 finds the row for 65. That is right for bands and brackets, and wrong for names and codes.",
          {
            table:[
              ["", "XLOOKUP", "VLOOKUP"],
              ["Default match", "exact", "approximate (add FALSE)"],
              ["Return column left of search column?", "yes", "no"],
              ["Breaks if a column is inserted in the table?", "no", "yes: the column number doesn’t update"],
              [
                "Available in",
                "Excel for Microsoft 365, 2021, 2024 and the web; Google Sheets; LibreOffice 24.8+; Numbers",
                "all four apps and older Excel"
              ]
            ]
          },
          "When filling a lookup down a column, lock the ranges: `=XLOOKUP(F2, $A$2:$A$5, $C$2:$C$5)`.",
          "Lookups return the **first** match only. If the search column has duplicates (two rows for B03), later ones are ignored, so keep codes unique."
        ],
        pro:[
          "**Availability.** Microsoft’s XLOOKUP page states it isn’t available in Excel 2016 and Excel 2019; a workbook using it shows #NAME? there. LibreOffice’s help says XLOOKUP has been included since version 24.8, with match modes 0 (exact), −1 (exact or next smaller), 1 (exact or next larger), 2 (wildcard) and 3 (regular expression in Calc). Google Sheets’ XLOOKUP defaults to exact match with #N/A as the missing value. Numbers’ XLOOKUP also defaults to an exact match; Apple’s help says wildcards (and REGEX) work when match-type is 2, the wildcard mode.",
          "**INDEX and MATCH** is the classic portable alternative: `=INDEX(C2:C5, MATCH(F2, A2:A5, 0))`. MATCH with 0 finds the exact position; INDEX returns the item at that position. It works in every version of every app and, like XLOOKUP, can return from any column.",
          "**Deliberate approximate matches** are useful for bands such as tax brackets or grade boundaries: a sorted table of lower limits, and `=VLOOKUP(B2, $H$2:$I$6, 2, TRUE)` or `=XLOOKUP(B2, $H$2:$H$6, $I$2:$I$6, , -1)`. Sort the limits ascending and test values exactly on each boundary.",
          "**Why lookups fail.** Trailing spaces (fix with TRIM), different types (a code 731 as a number versus “0731” as text), non-breaking spaces from web pages, and duplicates (lookups return the first match only, so duplicates in the key column hide data). A lookup key column should be unique: check with COUNTIF(key_range, key) > 1.",
          "**Performance.** On very large sheets, thousands of exact-match lookups over whole columns can slow recalculation; restrict ranges to the data or use tables."
        ]
      },
      related:["cell-references", "spreadsheet-errors", "if-function", "tidy-data"],
      sources:[
        {t:"Microsoft Support: XLOOKUP function", url:"https://support.microsoft.com/en-us/excel/get-started/xlookup-function"},
        {t:"Google Docs Editors Help: XLOOKUP function", url:"https://support.google.com/docs/answer/12405947/"},
        {t:"Apple Support: Formulas and Functions Help, VLOOKUP", url:"https://support.apple.com/en-au/guide/functions/ffa5997050/web"}
      ],
      checked:"2026-11"
    },
    {id:"spreadsheet-errors", title:"Error values: #DIV/0!, #NAME?, #VALUE!, #REF!, #N/A",
      aka:["#DIV/0!", "#NAME?", "#VALUE!", "#REF!", "#N/A", "####", "#ERROR!", "Err:502", "IFERROR"],
      tags:["spreadsheets", "troubleshooting"],
      summary:"Each error value names a different problem: dividing by zero, an unknown name, the wrong type of value, a missing reference, or nothing found.",
      levels:{
        starter:[
          "When a formula can’t produce an answer, the cell shows an error value instead. It’s a clue, not a judgment of you.",
          {
            table:[
              ["Error", "Usually means"],
              ["#DIV/0!", "dividing by zero or an empty cell"],
              ["#NAME?", "a misspelled function, or text without quotes"],
              ["#VALUE!", "doing arithmetic on text"],
              ["#REF!", "a cell the formula used was deleted"],
              ["#N/A", "a lookup found nothing"],
              ["####", "not an error: widen the column"]
            ]
          },
          "Click the cell: most apps show a hint about what went wrong. Fix the cause rather than hiding the message.",
          {key:"Errors you can see are the easy ones. The dangerous mistakes give normal-looking wrong numbers."},
          {tip:"If a whole column shows the same error, fix the first cell: the rest are usually copies of the same formula and will update."}
        ],
        builder:[
          {
            list:[
              '**#DIV/0!** `=B2/C2` with C2 empty or 0. Common after filling a formula with a relative reference to a total (=D2/D7 copied down becomes =D3/D8). Fix the reference ($D$7), or guard: `=IF(C2=0, "", B2/C2)`.',
              "**#NAME?** Misspelled function (`=SUMM`), text without quotes, missing colon in a range (`B2B6`), an undefined name, or a function the app or version doesn’t have (XLOOKUP in Excel 2019).",
              "**#VALUE!** `=B2+C2` where C2 holds text such as “n/a”, or a date typed as text. SUM(B2:C2) would skip the text instead.",
              "**#REF!** A deleted row, column or sheet that a formula used; VLOOKUP asking for a column beyond the table (in Excel and Google Sheets; LibreOffice Calc shows Err:502); pasting over cells a formula referenced.",
              "**#N/A** A lookup value not found: typos, extra spaces, text-versus-number codes, or a missing FALSE in VLOOKUP on unsorted data (which may instead return a wrong value)."
            ]
          },
          "Apps differ: Google Sheets shows #ERROR! for a formula it can’t parse at all. LibreOffice Calc shows #NAME?, #REF!, #DIV/0! and #VALUE! like the others, but many other problems appear as Err: followed by a number, such as Err:502 (invalid argument) or Err:522 (circular reference); its help lists them all. Numbers shows an error icon in the cell; click it to read the message.",
          "OpenStax Section 10.5 adds a good habit called check and tie: check totals against an independent source."
        ],
        pro:[
          "**Circular references** happen when a formula refers to its own cell, directly or through other cells. Excel warns and may show 0; LibreOffice shows Err:522; Google Sheets shows #REF! with a circular-dependency message. Unless you deliberately use iterative calculation, find and break the loop.",
          "**Error propagation.** Errors spread: a SUM over a range containing #N/A is itself #N/A. That’s useful (problems can’t hide), but it means one bad cell can blank out a whole report. Fix at the source.",
          "**IFERROR and IFNA.** `=IFERROR(x, alt)` replaces any error; `=IFNA(x, alt)` replaces only #N/A. Wrap lookups in IFNA to show “Not found”, but avoid wrapping whole calculations in IFERROR, which also hides #REF! and #NAME? caused by genuine mistakes.",
          "**Tracing.** Desktop Excel’s Formulas tab has Trace Precedents, Trace Dependents, Error Checking and Evaluate Formula (step through a calculation). LibreOffice Calc has Tools → Detective. In Google Sheets and Numbers, clicking a formula highlights the cells it uses in color.",
          "**Silent errors are the real risk.** Wrong ranges, missing $ signs, hard-coded numbers and wrong signs produce plausible numbers rather than error values, so nothing flags them. Build in checks: a total that should equal another total, a count that should equal the number of records, conditional formatting that highlights negatives where none should be."
        ]
      },
      related:["formulas-operators", "cell-references", "lookup-functions", "common-functions"],
      read:[{book:"wss", where:"Chapter 10, Section 10.5 “Auditing Formulas and Fixing Errors”"}],
      sources:[
        {t:"Microsoft Support: How to correct a #NAME? error", url:"https://support.microsoft.com/en-us/excel/how-to-correct-a-name-error"},
        {t:"LibreOffice Help: Error Codes in LibreOffice Calc", url:"https://help.libreoffice.org/latest/eo/text/scalc/05/02140000.html"},
        {t:"OpenStax Workplace Software and Skills, Section 10.5",
          url:"https://openstax.org/books/workplace-software-skills/pages/10-5-auditing-formulas-and-fixing-errors"
        }
      ],
      checked:"2026-11"
    },
    {id:"tidy-data", title:"Tidy data",
      aka:["tidy table", "data layout", "one row per record", "long format", "merged cells", "data hygiene"],
      tags:["spreadsheets", "data"],
      summary:"Lay data out with one row per record, one column per variable and one value per cell, so it can be sorted, filtered, counted and charted.",
      levels:{
        starter:[
          "A table that’s easy for people to read isn’t always easy for a spreadsheet to work with. **Tidy data** follows three rules:",
          {
            ol:[
              "Each **row** is one record (one sale, one visit, one measurement).",
              "Each **column** is one kind of information (Date, Name, Amount).",
              "Each **cell** holds one value (not “5 kg, 2 bags”)."
            ]
          },
          "Also: one header row, no merged cells in the data, no colors that carry meaning on their own, and no totals mixed in with the records.",
          {key:"Keep one tidy sheet as the data. Build pretty summaries from it, not instead of it."},
          {
            ex:"Date        Item     Amount\n2026-10-01  Flour    12.50\n2026-10-01  Sugar    4.20\n2026-10-03  Flour    12.50",
            label:"A tidy expense list",
            mono:true
          },
          "Tidy tables look plain because they’re for working with, not for printing."
        ],
        builder:[
          "The name and the three rules come from the statistician Hadley Wickham’s 2014 paper “Tidy Data”. In spreadsheet terms:",
          {
            table:[
              ["Untidy", "Tidy"],
              ["Months as columns (June, July, August)", "A Month column and a value column"],
              ["“2 kg tomatoes” in one cell", "Kg = 2, Crop = Tomatoes"],
              ["Yellow fill means paid", "Paid = Yes / No"],
              ["Units in cells (“5 kg”)", "Unit in the header: Kg"],
              ["Blank rows between groups", "A Group column"],
              ["Totals between the records", "Totals elsewhere, or a table’s total row"]
            ]
          },
          "Consistency matters as much as layout: the same spelling for each category (dropdown lists help), real dates, numbers stored as numbers, codes as text, and a clear rule for missing values (usually blank, never a mix of blank, 0, “n/a” and “-”).",
          "Tidy data is what sorting, filters, COUNTIF and SUMIF, pivot tables and charts all expect. A wide table of 5 plots × 3 months becomes 15 tidy rows, one per plot and month.",
          "**Reshaping.** To turn a wide table into a tidy one by hand, copy each month’s column under the previous one and fill in a Month column beside it. For large tables, desktop Excel’s Power Query has an **Unpivot Columns** command that does it in one step."
        ],
        pro:[
          "**Why merged cells hurt.** Apple’s Numbers help states that rows with merged cells can’t be sorted, and filtering may be unavailable until cells are unmerged; Excel refuses to sort ranges with differently sized merged cells. Use Center Across Selection in Excel, or simply left-align a title.",
          "**Wide versus long.** “Long” (tidy) layout suits analysis; “wide” layout (one column per month) suits reading and some charts. Pivot tables turn long data into wide summaries on demand, so store long and present wide.",
          "**A data dictionary.** On a separate sheet, list each column: name, meaning, unit, allowed values, and how missing values are recorded. It costs ten minutes and saves hours for the next person (often you).",
          "**Keep raw data raw.** Store the original import untouched; do cleaning in a copy or with formulas in new columns, and note each step. If a mistake is found later, you can redo the cleaning instead of guessing what changed.",
          "**Identifiers.** Give each record a unique ID that never changes. It lets you restore the original order, join tables reliably with lookups, and spot duplicates (COUNTIF(ID column, ID) > 1).",
          "Tidy spreadsheets move easily into statistics and data tools later, which is one reason research data guidance (for example from data-skills training programs such as the Carpentries) teaches these habits first."
        ]
      },
      related:["sort-filter", "pivot-tables", "countif-sumif", "cell-data-types", "csv-files"],
      read:[{book:"wss", where:"Chapter 11, Section 11.1 “Understanding Data, Data Validation, and Data Tables”"}],
      sources:[
        {
          t:"Apple Support: Numbers User Guide for Mac, Sort data alphabetically or numerically in a table",
          url:"https://support.apple.com/guide/numbers/tanb46cee2b1/mac"
        },
        {t:"Google Docs Editors Help: Use tables in Google Sheets", url:"https://support.google.com/docs/answer/14239833?hl=en"}
      ],
      checked:"2026-11"
    },
    {id:"sort-filter", title:"Sorting, filtering, freezing and validation",
      aka:["sort", "filter", "AutoFilter", "filter view", "freeze panes", "freeze header rows", "data validation", "dropdown list", "Format as Table"],
      tags:["spreadsheets", "data"],
      summary:"Sort whole rows, filter to hide (not delete), freeze the header row, and use validation and tables to keep entries consistent.",
      levels:{
        starter:[
          "**Sort** puts rows in order (A to Z, smallest to largest). The rule: whole rows move together. Click one cell inside the table, not one whole column, before you sort, and tell the app the first row is a header.",
          "**Filter** shows only the rows you choose and hides the rest. Nothing is deleted.",
          "**Freeze** keeps the header row on screen while you scroll.",
          "**Data validation** limits what can be typed, for example a dropdown of allowed choices.",
          {warn:"Sorting a single selected column breaks every record: names stay put while their numbers move. Undo right away if it happens."},
          "Numbers sort smallest to largest, text A to Z, dates oldest to newest. A column that mixes numbers and text sorts in an odd order, another reason to keep one kind of value per column."
        ],
        builder:[
          {
            table:[
              ["Task", "Excel", "Google Sheets"],
              ["Sort", "Data → Sort (My data has headers)", "Data → Sort range → Advanced range sorting options (Data has header row)"],
              ["Filter", "Data → Filter", "Data → Create a filter; Data → Create filter view"],
              ["Freeze header", "View → Freeze Panes → Freeze Top Row", "View → Freeze → 1 row"],
              ["Validation", "Data → Data Validation", "Insert → Dropdown, or Data → Data validation"],
              ["Table", "Insert → Table (Ctrl+T)", "Format → Convert to table"]
            ]
          },
          {
            table:[
              ["Task", "LibreOffice Calc", "Numbers"],
              ["Sort", "Data → Sort (Sort Criteria: Range contains column labels)", "Organize sidebar → Sort → Sort Entire Table"],
              ["Filter", "Data → AutoFilter", "Column arrow → Quick Filter, or Organize → Filter"],
              ["Freeze header", "View → Freeze Cells → Freeze First Row", "Format → Table → Headers & Footer → Freeze Header Rows"],
              ["Validation", "Data → Validity", "Format → Cell → Data Format → Pop-Up Menu"]
            ]
          },
          "Before a big sort, add an ID column (1, 2, 3 …) so you can restore the original order. Desktop Excel’s **Sort Warning** offers to **Expand the selection** when you’ve selected one column of a larger table: accept it.",
          "Filters hide rows but SUM still includes them; use SUBTOTAL (for example `=SUBTOTAL(109, C2:C40)` in Excel and Google Sheets) for a total of visible rows only.",
          "**Ties.** Add a second sort rule for rows with the same value (Excel: **Add Level**; Google Sheets: **Add another sort column**; LibreOffice Calc: **Sort Key 2**; Numbers: **Add a Column** in the Sort rules)."
        ],
        pro:[
          "**Shared files.** In Google Sheets an ordinary filter changes what every collaborator sees; filter views (Data → Create filter view) are personal and can be saved and named.",
          "**Multi-level and custom sorts.** Sort by more than one column (Team, then Surname), or by a custom order (Mon, Tue, Wed rather than alphabetical). Dates sort correctly only if they’re real dates; text dates sort alphabetically (“10 Jan” before “2 Jan”).",
          "**Validation is a seatbelt.** It checks new typing, not existing values; in some apps pasted values can bypass it. Excel can circle invalid data already present (Data → Data Validation → Circle Invalid Data on desktop). For a Google Sheets dropdown, Advanced options set whether an entry that isn’t on the list is rejected or only gets a warning.",
          "**Tables (Excel and Google Sheets).** A formal table extends formulas and formatting to new rows, keeps a header with filter buttons, and can be referred to by name in formulas. Google Sheets tables also give each column a type (Number, Text, Date, Dropdown, Checkbox and others) and flag entries that don’t match.",
          "**Merged cells and hidden rows.** Numbers can’t sort rows with merged cells, and Apple notes that hidden rows are still sorted with the rest. In every app, check for hidden rows and columns before trusting a sort or a copy.",
          {tip:"Sort a copy of an important sheet the first time you try a complicated sort, and compare a few records afterwards."}
        ]
      },
      related:["tidy-data", "pivot-tables", "countif-sumif", "version-history"],
      read:[
        {book:"wss",
          where:"Chapter 9, Section 9.4 “Formatting and Templates in Microsoft Excel” (“Freezing Columns and Rows”) and Chapter 11, Section 11.1 (data validation)"
        }
      ],
      sources:[
        {t:"Google Docs Editors Help: Sort & filter your data", url:"https://support.google.com/docs/answer/3540681"},
        {t:"Apple Support: Numbers User Guide for Mac, Filter data", url:"https://support.apple.com/guide/numbers/tan28bd63a8a/mac"},
        {t:"LibreOffice Help: Freeze Cells", url:"https://help.libreoffice.org/latest/is/text/scalc/01/07090100.html"}
      ],
      checked:"2026-11"
    },
    {id:"pivot-tables", title:"Pivot tables",
      aka:["PivotTable", "pivot", "summary table", "crosstab"],
      tags:["spreadsheets", "data"],
      summary:"A pivot table summarizes a tidy table in a few clicks: totals, counts or averages grouped by the categories you choose.",
      levels:{
        starter:[
          "Imagine a table of 500 sales, each with a date, a product and an amount. You want total sales for each product. You could write a SUMIF for every product, or you could make a **pivot table**: tell the app “products down the side, add up the amounts”, and it builds the summary for you.",
          "You choose:",
          {
            list:[
              "**Rows**: the categories to list down the side (Product)",
              "**Columns** (optional): categories across the top (Month)",
              "**Values**: what to calculate (Sum of Amount, or Count of sales)",
              "**Filters** (optional): only include some records (one shop)"
            ]
          },
          "Pivot tables don’t change your data; they’re a separate summary you can rearrange freely.",
          {tip:"They only work well on tidy data: one header row, one record per row, no totals or blank rows inside."}
        ],
        builder:[
          "**Where to find them:** Excel, Insert → PivotTable; Google Sheets, Insert → Pivot table; LibreOffice Calc, Insert → Pivot Table; Numbers, Table → Create Pivot Table on a Mac, then arrange it in the Organize sidebar’s Pivot Options.",
          {
            ex:"Data (tidy): Date | Category | Amount\n\nPivot: Rows = Category, Values = SUM of Amount\nFood        260\nTransport    45\nVenue       300\nGrand total 605",
            label:"The reunion costs as a pivot table",
            mono:true
          },
          "A pivot table is a snapshot: when the source data changes, **refresh** it (Excel: PivotTable Analyze → Refresh; LibreOffice: Data → Pivot Table → Refresh; Google Sheets updates automatically; in Numbers, use the refresh control in the Organize sidebar’s Pivot Options tab). New rows added below the source range may not be included unless the source is a table or a whole-column range.",
          "Values can be summarized as sum, count, average, minimum, maximum and more. Count is useful for “how many records per category”.",
          "**The steps in brief:** click inside the tidy table, insert a pivot table (usually on a new sheet), then add fields: Category to Rows and Amount to Values. Change the summary from Sum to Count or Average in the value settings, and add Month to Columns for a category-by-month grid."
        ],
        pro:[
          "**Honest limits.** A pivot table is only as good as its source. Inconsistent categories (“Food”, “food ”) appear as separate rows; text in a number column is counted but not summed; blank category cells form a “(blank)” group. Clean first.",
          "**Grouping dates.** Excel and LibreOffice can group a date field by month, quarter or year; Google Sheets offers date-group rules. This only works if the dates are real dates.",
          "**Calculated fields and percentages.** Values can be shown as percentage of a row, column or grand total, and Excel and Google Sheets allow calculated fields (OpenStax Section 11.4 shows Excel’s). Check the denominator: a percentage of the column total answers a different question from a percentage of the grand total.",
          "**Slicers and timelines** (Excel; slicers also in Google Sheets) add clickable filters, covered in OpenStax Section 11.4.",
          "**Reproducibility.** A pivot table’s layout is a set of clicks, which is hard to document. For a report you’ll repeat, note the settings (rows, columns, values, filters) next to it, or use formulas such as SUMIFS for the key figures so they can be checked.",
          "**Drill down to check.** In desktop Excel, double-clicking a value in a pivot table lists the records behind it on a new sheet: a quick way to check a surprising number before you report it."
        ]
      },
      related:["tidy-data", "countif-sumif", "sort-filter", "choosing-charts"],
      read:[{book:"wss", where:"Chapter 10, Section 10.4 “PivotTables” and Chapter 11, Section 11.4 “PivotTables/Charts”"}],
      sources:[
        {t:"Apple Support: Numbers User Guide for Mac, Intro to pivot tables", url:"https://support.apple.com/guide/numbers/tan7ce76e776/mac"},
        {
          t:"OpenStax Workplace Software and Skills, Section 11.4 PivotTables/Charts",
          url:"https://openstax.org/books/workplace-software-skills/pages/11-4-pivottables-charts"
        }
      ],
      checked:"2026-11"
    },
    {id:"choosing-charts", title:"Choosing and checking a chart",
      aka:["chart types", "bar chart", "line chart", "pie chart", "scatter chart", "histogram", "axis", "truncated axis"],
      tags:["spreadsheets", "charts", "data"],
      summary:"Pick the chart for the question (compare, change over time, parts of a whole, relationship, spread), start bar axes at zero, and label everything.",
      levels:{
        starter:[
          "Decide what question the chart answers, then choose:",
          {
            list:[
              "**Comparing categories:** bar or column chart",
              "**Change over time:** line chart",
              "**Parts of one whole:** pie chart with only a few parts, or a stacked bar",
              "**Two measures together:** scatter chart",
              "**How values are spread:** histogram"
            ]
          },
          "Then check three things: the value axis of a bar chart starts at **zero**, the title says what the chart shows, and the axes have labels with units.",
          {key:"A chart is an answer to a question. Start with the question."},
          "Two examples: Priya wants to know which of her five cakes sells best, so a bar chart sorted from best to worst seller. Kenji wants to see whether his electricity use is rising through the year, so a line chart with months along the bottom.",
          {warn:"An axis that starts above zero can make 52 look twice the size of 48 in a bar chart. Check where the axis starts."}
        ],
        builder:[
          "**Axes.** The UK Office for National Statistics’ guidance says bar chart axes should always start at zero, because we compare bars by length; line and scatter charts may crop the axis if needed. A bar chart with an axis starting at 45 makes 52 versus 48 look like more than double (7 versus 3 units above the axis), when 52 is only about 8% bigger than 48. Unit 6 covers this and other tricks in {{misleading-numbers}}.",
          "**Making a chart.** Select the data with its header row, then: Excel, Insert → a chart type (desktop: Recommended Charts); Google Sheets, Insert → Chart, then the Chart editor’s Setup and Customize tabs; LibreOffice Calc, Insert → Chart; Numbers, the Chart button in the toolbar. Check the app put the categories and series the right way round, and switch rows and columns if not.",
          "**Labels.** A specific title, axis titles with units, direct labels instead of a legend where possible, a note of the source and date, and colors that aren’t the only way to tell series apart.",
          "**Avoid** 3D effects (OpenStax Section 11.5 notes they make charts harder to read), pie charts with many slices, and two different value axes on one chart unless you label them very clearly."
        ],
        pro:[
          "**Order and sorting.** Sort bar charts by value unless the categories have a natural order (age bands, months). The ONS bar chart guidance suggests ordering categories logically, typically largest to smallest.",
          "**Same scales for comparisons.** Small multiples (several small charts side by side) need identical axes, or readers will compare shapes that mean different things. Apps choose each axis automatically, so set them by hand.",
          "**Cropped line axes.** If a line chart’s axis doesn’t start at zero, ONS asks for a gap between the start of the axis and the first data point (around a quarter to a third of the chart’s space), so readers don’t mistake the bottom of the chart for zero.",
          "**Aggregation choices.** A chart of averages hides spread; a chart of totals rewards bigger groups. Consider showing counts alongside percentages, and say what each bar or point represents.",
          "**Accessibility.** Give charts a text alternative that states the main finding, rather than only “chart of sales”. Use more than color to separate series, and check contrast. Keep the underlying table available for screen-reader users and for anyone who wants exact values.",
          "**Reproducibility.** Charts linked to tidy data update when the data changes, which is good, but also means a chart in a shared file can silently change. Export a dated image or PDF for reports that must stay fixed."
        ]
      },
      related:["misleading-numbers", "pivot-tables", "tidy-data", "csv-files"],
      read:[{book:"wss", where:"Chapter 11, Section 11.5 “Data Analysis Charts”"}],
      sources:[
        {t:"ONS Service Manual: Axes and gridlines", url:"https://service-manual.ons.gov.uk/data-visualisation/guidance/axes-and-gridlines"},
        {t:"ONS Service Manual: Bar charts", url:"https://service-manual.ons.gov.uk/data-visualisation/chart-types/bar-charts"},
        {
          t:"OpenStax Workplace Software and Skills, Section 11.5 Data Analysis Charts",
          url:"https://openstax.org/books/workplace-software-skills/pages/11-5-data-analysis-charts"
        }
      ],
      checked:"2026-11"
    },
    {id:"csv-files", title:"CSV files",
      aka:["comma-separated values", ".csv", "text import", "UTF-8", "encoding", "semicolon CSV", "mojibake"],
      tags:["spreadsheets", "files", "data"],
      summary:"CSV is plain text with one row per line and commas between values: it keeps values, loses formulas, formatting and extra sheets, and needs care with encoding and type guessing.",
      levels:{
        starter:[
          "A CSV file (comma-separated values) is a table written as plain text. Each line is a row; commas separate the cells. Almost every program can read it, which makes it the usual way to move data between apps and websites.",
          {ex:'Name,Town,Amount\n"Okafor, Ada",Lagos,25.00\nKenji Sato,Osaka,40.50', label:"A small CSV", mono:true},
          "It keeps only the **values** of **one sheet**. Formulas (only their results are saved), formatting, charts and other sheets are lost. So save your working file in the app’s own format, and export a CSV as a copy.",
          {
            warn:"Opening a CSV lets the app guess each column’s type: leading zeros can vanish and some codes become dates. Import with code columns set to Text."
          },
          "You can open a CSV in any text editor, such as Notepad or TextEdit, to see exactly what’s inside."
        ],
        builder:[
          "**Exporting.** Excel: File → Save As or Save a Copy → CSV UTF-8 (Comma delimited); Microsoft’s help says each CSV format saves only the active sheet. Excel for the web: File → Export → Download this sheet as CSV. Google Sheets: File → Download → Comma-separated values (current sheet). LibreOffice Calc: File → Save As → Text CSV, with Edit filter settings for character set and separator. Numbers: File → Export To → CSV, one file per table or combined, with text encoding under Advanced Options.",
          "**Importing.** Desktop Excel (Windows or Mac): Data → From Text/CSV on Windows, or Data → Get Data on a Mac, then Transform Data and set code columns to Text. Excel for the web with a free account may not offer an import with column types, so use Google Sheets or LibreOffice Calc. Google Sheets: File → Import, choosing the separator (or Detect automatically) and the import location, and unchecking the conversion of text to numbers and dates. LibreOffice Calc: the Text Import dialog, with character set, separator, a column type per column (Text keeps leading zeros) and the Detect special numbers option.",
          "**Encoding.** UTF-8 can store every script. A UTF-8 file read with an older encoding shows “JosÃ©” for “José”; re-import choosing UTF-8.",
          "**Separators.** Where the decimal mark is a comma, many programs write CSVs with semicolons. Import dialogs let you pick the separator.",
          "**Dates in CSVs** are just text, written in whatever format the exporting app used. The importing app has to guess the day/month order, so exporting dates as year-month-day (ISO 8601, such as 2026-11-05) avoids the guess."
        ],
        pro:[
          '**Quoting rules.** Values containing the separator, a double quote or a line break are wrapped in double quotes, and a quote inside a value is doubled: `"Mei ""Mimi"" Lin"`. Apps write this correctly; hand-edited CSVs often break it, shifting columns.',
          "**Excel’s guessing on open.** Microsoft states its Automatic Data Conversion options (leading zeros, 15-digit numbers, E notation, letters-plus-numbers as dates) apply when data is added to a workbook, such as by opening a .csv file, but don’t directly affect Power Query imports, where you set column types yourself. Either route can protect codes; double-clicking with defaults doesn’t.",
          "**Round trips.** Each open-edit-save cycle can apply type guessing again. Keep the original file read-only and treat the spreadsheet copy as derived data.",
          "**What CSV can’t say.** There’s no standard way to mark a column’s type, units or meaning inside a CSV, so share a short data dictionary with it (column names, units, codes for missing values, date format such as ISO 8601). There is also no single CSV standard followed by every program; RFC 4180 describes the common format but many tools differ in details such as line endings and encodings.",
          "**Large files.** CSVs can hold more rows than a spreadsheet sheet allows. Excel stops at 1,048,576 rows and warns that the rest wasn’t loaded; a data tool or database is better for bigger files.",
          {
            tip:"Open an unfamiliar CSV in a plain text editor first: you’ll see the separator, quoting, encoding problems and leading zeros exactly as stored."
          }
        ]
      },
      related:["cell-data-types", "file-formats", "tidy-data", "spreadsheet-basics"],
      read:[{book:"wss", where:"Background reading: Chapter 13, Section 13.4 “Maintaining Records in a Database” (comma-delimited files)"}],
      sources:[
        {t:"Microsoft Support: Save a workbook to text format (.txt or .csv)",
          url:"https://support.microsoft.com/en-us/excel/save-a-workbook-to-text-format-txt-or-csv"
        },
        {t:"Google Docs Editors Help: Import data sets & spreadsheets", url:"https://support.google.com/docs/answer/40608?hl=en"},
        {t:"LibreOffice Help: Text Import", url:"https://help.libreoffice.org/latest/is/text/shared/00/00000208.html"}
      ],
      checked:"2026-11"
    }
  ],
  terms:[
    {id:"spreadsheet", term:"Spreadsheet",
      def:"An app or file that stores information in a grid of cells and can calculate with it, such as Excel, Google Sheets, LibreOffice Calc or Numbers.",
      codex:"spreadsheet-basics"
    },
    {id:"workbook", term:"Workbook",
      def:"A whole spreadsheet file, which can contain several worksheets. Google Sheets calls it a spreadsheet.",
      codex:"spreadsheet-basics"
    },
    {id:"worksheet", term:"Worksheet", def:"One page of a workbook’s grid, shown as a tab. Also called a sheet.", codex:"spreadsheet-basics"},
    {id:"cell", term:"Cell",
      def:"One box in a spreadsheet grid, where a column meets a row. It holds one value or one formula.",
      codex:"spreadsheet-basics"
    },
    {id:"cell-reference", term:"Cell reference",
      def:"A cell’s address, written as its column letter and row number, such as B2. Formulas use references to point at cells.",
      codex:"cell-references"
    },
    {id:"range", term:"Range",
      def:"A rectangular block of cells, written as the first and last cell with a colon between them, such as A2:A10.",
      codex:"spreadsheet-basics"
    },
    {id:"formula-bar", term:"Formula bar",
      def:"The strip above the grid that shows what the selected cell really contains: the value or formula, not the formatted result.",
      codex:"spreadsheet-basics"
    },
    {id:"formula", term:"Formula",
      def:"An instruction in a cell that starts with = and calculates a result, such as =B2*C2. It updates when its inputs change.",
      codex:"formulas-operators"
    },
    {id:"function", term:"Function",
      def:"A named, ready-made calculation used in formulas, such as SUM or IF, with its inputs in parentheses.",
      codex:"common-functions"
    },
    {id:"argument", term:"Argument",
      def:"One of the inputs you give a function, separated by commas (or semicolons in some locales), as in ROUND(B2, 2).",
      codex:"common-functions"
    },
    {id:"operator", term:"Operator",
      def:"A symbol for an operation in a formula: + − * / ^ for arithmetic, & to join text, and = < > for comparisons.",
      codex:"formulas-operators"
    },
    {id:"relative-reference", term:"Relative reference",
      def:"An ordinary reference such as B2 that adjusts when the formula is copied, keeping the same position relative to the formula’s cell.",
      codex:"cell-references"
    },
    {id:"absolute-reference", term:"Absolute reference",
      def:"A reference locked with dollar signs, such as $D$2, that stays the same wherever the formula is copied.",
      codex:"cell-references"
    },
    {id:"mixed-reference", term:"Mixed reference",
      def:"A reference with only the column or only the row locked, such as $A2 or A$1, so one part changes when copied and the other doesn’t.",
      codex:"cell-references"
    },
    {id:"fill-handle", term:"Fill handle",
      def:"The small square (or, in Numbers, a yellow dot) on a selected cell that you drag to copy its contents or formula into neighboring cells.",
      codex:"cell-references"
    },
    {id:"number-format", term:"Number format",
      def:"A setting that controls how a value is displayed (decimals, currency, percent, date style) without changing the value itself.",
      codex:"cell-data-types"
    },
    {id:"date-serial", term:"Date serial number",
      def:"The number a spreadsheet stores for a date: a count of days from a starting day. In Excel’s usual system, 5 July 2011 is 40729.",
      codex:"cell-data-types"
    },
    {id:"leading-zero", term:"Leading zero",
      def:"A zero at the start of a code, as in the postal code 02134. Spreadsheets drop it if the code is stored as a number, so store codes as text.",
      codex:"cell-data-types"
    },
    {id:"locale", term:"Locale",
      def:"Regional settings that decide how dates, numbers and currency are written, such as a decimal comma, and which separator formulas use.",
      codex:"formulas-operators"
    },
    {id:"error-value", term:"Error value",
      def:"A code such as #DIV/0!, #NAME?, #VALUE!, #REF! or #N/A that a formula shows when it can’t calculate a result. Each points to a different cause.",
      codex:"spreadsheet-errors"
    },
    {id:"lookup", term:"Lookup",
      def:"Finding a value in one column and returning the matching value from another column in the same row, as XLOOKUP and VLOOKUP do.",
      codex:"lookup-functions"
    },
    {id:"tidy-data", term:"Tidy data",
      def:"Data laid out with one row per record, one column per variable and one value per cell, so it can be sorted, filtered and counted.",
      codex:"tidy-data"
    },
    {id:"header-row", term:"Header row",
      def:"The first row of a data table, holding a short name for each column. Sorting and filters treat it differently from the data.",
      codex:"tidy-data"
    },
    {id:"sort", term:"Sort", def:"To reorder rows by the values in one or more columns, keeping each whole row together.", codex:"sort-filter"},
    {id:"filter", term:"Filter",
      def:"A tool that shows only the rows matching your choices and hides the others, without deleting anything.",
      codex:"sort-filter"
    },
    {id:"freeze-panes", term:"Freeze panes",
      def:"Keeping chosen rows or columns, usually the header row, on screen while the rest of the sheet scrolls.",
      codex:"sort-filter"
    },
    {id:"data-validation", term:"Data validation",
      def:"Rules that limit what can be typed in cells, such as a dropdown list of choices or numbers within a range.",
      codex:"sort-filter"
    },
    {id:"pivot-table", term:"Pivot table",
      def:"A summary table built from tidy data in a few clicks, grouping records by categories and calculating totals, counts or averages.",
      codex:"pivot-tables"
    },
    {id:"chart", term:"Chart",
      def:"A picture of data, such as a bar, line, pie or scatter chart, chosen to answer a particular question.",
      codex:"choosing-charts"
    },
    {id:"csv", term:"CSV",
      def:"Comma-separated values: a plain-text table with one row per line and commas between values. It keeps values only, for one sheet.",
      codex:"csv-files"
    },
    {id:"utf-8", term:"UTF-8",
      def:"The standard text encoding used across the web, able to store letters and symbols from every writing system. Choose it when saving or importing CSVs.",
      codex:"csv-files"
    },
    {id:"comparison-operator", term:"Comparison operator",
      def:"A sign that compares two values and gives TRUE or FALSE: = (equal), < (less than), > (greater than), <=, >= and <> (not equal).",
      codex:"if-function"
    },
    {id:"criterion", term:"Criterion",
      def:'The condition that COUNTIF, SUMIF and similar functions check, such as "Food" or ">100". The plural is criteria.',
      codex:"countif-sumif"
    },
    {id:"approximate-match", term:"Approximate match",
      def:"A lookup in a sorted list that returns the row with the largest value not bigger than the one you look for. Useful for bands and brackets; risky for names and codes.",
      codex:"lookup-functions"
    },
    {id:"scientific-notation", term:"Scientific notation",
      def:"A short way to write very large or very small numbers: 3.00E+05 means 3 × 100,000 = 300,000, and 2.50E-01 means 0.25.",
      codex:"cell-data-types"
    },
    {id:"data-series", term:"Series (in a chart)",
      def:"One set of values drawn together in a chart, such as one line, or all the bars of one color.",
      codex:"choosing-charts"
    },
    {id:"chart-legend", term:"Legend",
      def:"The key on a chart that says which color or line belongs to which series. With only one series, it isn’t needed.",
      codex:"choosing-charts"
    }
  ],
  bank:[
    {id:"t1u9-q01", lesson:"t1u9-l1", level:1, q:"What does the cell reference C4 mean?",
      options:[
        {t:"The cell in column C, row 4", ok:true, why:"References give the column letter first, then the row number."},
        {t:"The cell in row C, column 4", why:"Columns are lettered and rows are numbered, so C is the column and 4 the row."},
        {t:"The fourth sheet of workbook C", why:"Sheets are referred to by name, such as Sheet2!C4. C4 alone is a cell on the current sheet."},
        {t:"A range of four cells starting at C", why:"A range is written with a colon, such as C1:C4. C4 is a single cell."}
      ]
    },
    {id:"t1u9-q02", lesson:"t1u9-l8", level:1, q:"Which statement about number formats is true?",
      options:[
        {t:"They change how a value looks, not the value itself", ok:true,
          why:"Formulas still use the stored value: a cell holding 1.26 shown with one decimal displays 1.3, but formulas use 1.26."
        },
        {t:"They round the stored value to the number of decimals shown",
          why:"That’s what the ROUND function does. A format only changes the display."
        },
        {t:"They convert text into numbers",
          why:"Changing the format of text that looks like a number usually doesn’t convert it; you need to re-enter it or use VALUE."
        },
        {t:"They only work on dates", why:"Formats apply to numbers too: decimals, currency, percent, fractions, scientific notation."}
      ]
    },
    {id:"t1u9-q03", lesson:"t1u9-l6", level:1, q:"Why can you subtract one date from another in a spreadsheet?",
      options:[
        {t:"Dates are stored as numbers counting days from a starting day", ok:true,
          why:"Each date is a serial number, so subtracting gives the number of days between them."
        },
        {t:"Spreadsheets have a special subtract-dates button",
          why:"You don’t need a special tool. Ordinary subtraction works because dates are numbers underneath."
        },
        {t:"Dates are stored as text and the app reads the words",
          why:"Text can’t be subtracted. Real dates are numbers; dates stored as text would give #VALUE!."
        },
        {t:"Only Excel can do this", why:"Google Sheets, LibreOffice Calc and Numbers all calculate with dates."}
      ]
    },
    {id:"t1u9-q04", lesson:"t1u9-l8", level:2, q:"Which entry should be stored as text rather than as a number?",
      options:[
        {t:"A staff ID such as 00731", ok:true,
          why:"It’s a label with a leading zero. As a number it becomes 731, and nobody does arithmetic on IDs."
        },
        {t:"The number of hours someone worked", why:"Hours are a quantity you’ll add or average, so a number is right."},
        {t:"A price of 4.50", why:"Prices are added and multiplied; store them as numbers with a currency format if you like."},
        {t:"A temperature reading of 21.5", why:"A measurement you might average or chart: a number."}
      ]
    },
    {id:"t1u9-q05", lesson:"t1u9-l6", level:2,
      q:"A column of amounts has one value on the left edge of its cell while the others are on the right. What does this most likely mean?",
      options:[
        {t:"That value is stored as text, so SUM will skip it", ok:true,
          why:"By default text aligns left and numbers right. SUM and AVERAGE skip a number stored as text, a common cause of totals that are too small."
        },
        {t:"That value is negative", why:"Negative numbers still align right; they show a minus sign or brackets."},
        {t:"That value is the largest or smallest number in the column", why:"Alignment doesn’t depend on size."},
        {t:"Nothing: alignment is random", why:"Default alignment follows the type of value, which is why it’s a useful clue."}
      ]
    },
    {id:"t1u9-q06", lesson:"t1u9-l8", level:3,
      q:"Amara pastes 200 customer phone numbers into a sheet. Later she notices they all lost their first 0. What would have prevented it?",
      options:[
        {t:"Formatting the column as Text before pasting", ok:true,
          why:"Text cells keep every character, including leading zeros. Changing the format afterwards can’t bring the zeros back."
        },
        {t:"Formatting the column as Currency", why:"Currency is a number format, so the zeros would still be dropped."},
        {t:"Making the column wider", why:"Width affects display only; the zero was removed when the value was stored as a number."},
        {t:"Sorting the column afterwards", why:"Sorting changes order, not values. The zeros were already gone."}
      ]
    },
    {id:"t1u9-q07", lesson:"t1u9-l8", level:3,
      q:"A researcher’s list of gene symbols includes SEPT2 and MARCH1. After pasting into Excel with default settings, some appear as 2-Sep and 1-Mar. What happened, and what’s a good habit?",
      options:[
        {t:"Excel guessed they were dates; set the column to Text first", ok:true,
          why:"Set the column to Text before pasting, and check data after importing. This automatic conversion affected about a fifth of genomics papers with Excel gene lists in a 2016 study. Text format, or Excel’s Automatic Data Conversion settings, prevents it."
        },
        {t:"The file was corrupted during copying",
          why:"The pattern (gene names becoming specific dates) is the app’s type guessing, not corruption."
        },
        {t:"Gene symbols can’t be stored in spreadsheets", why:"They can, as text. The problem is letting the app guess the type."},
        {t:"Bold formatting on the column would have stopped the conversion", why:"Font formatting doesn’t affect how a value is interpreted."}
      ]
    },
    {id:"t1u9-q08", lesson:"t1u9-l8", level:2,
      q:"A1 and A2 both hold 3.14 and are formatted to show no decimals, so each shows 3. A3 holds =A1+A2, also with no decimals. What does A3 show?",
      options:[
        {t:"6", ok:true, why:"The formula adds the stored values: 3.14 + 3.14 = 6.28, displayed with no decimals as 6."},
        {t:"7", why:"The sum is 6.28, which rounds to 6 for display, not 7."},
        {t:"6.28", why:"That’s the stored value, visible in the formula bar, but the cell is formatted to show no decimals."},
        {t:"5", why:"Nothing here rounds down to 5; the sum is 6.28."}
      ]
    },
    {id:"t1u9-q09", lesson:"t1u9-l8", level:3,
      q:"Lucía’s 16-digit membership numbers end in 0 after she types them into Excel, even though many should end in other digits. Why?",
      options:[
        {t:"Excel keeps only 15 digits; store them as text", ok:true,
          why:"Excel keeps only 15 significant digits for numbers, so the 16th becomes 0. Microsoft’s support article explains the limit. Long codes must be text (format as Text first, or type an apostrophe)."
        },
        {t:"The column is too narrow to show all sixteen digits",
          why:"A narrow column shows #### or scientific notation, but the stored value is changed by the 15-digit limit."
        },
        {t:"She typed them wrong", why:"The consistent 0 in the 16th place is the precision limit, not typing errors."},
        {t:"Excel rounds all numbers to the nearest 10", why:"Only digits beyond the 15th are affected."}
      ]
    },
    {id:"t1u9-q10", lesson:"t1u9-l2", level:1, q:"What must a formula start with?",
      options:[
        {t:"An equals sign =", ok:true, why:"Without =, the app treats the entry as text or a number."},
        {t:"A dollar sign $", why:"$ locks a reference inside a formula; it doesn’t start one."},
        {t:"An apostrophe '", why:"An apostrophe makes an entry text, the opposite of a formula."},
        {t:"Parentheses ( )", why:"Parentheses group parts of a formula, but the formula still starts with =."}
      ]
    },
    {id:"t1u9-q11", lesson:"t1u9-l2", level:2, q:"What does =10+6/2 return?",
      options:[
        {t:"13", ok:true, why:"Division comes before addition: 6 ÷ 2 = 3, then 10 + 3 = 13."},
        {t:"8", why:"That’s (10 + 6) ÷ 2, which needs parentheses: =(10+6)/2."},
        {t:"16", why:"That ignores the division altogether."},
        {t:"11", why:"6 ÷ 2 is 3, so the result is 13."}
      ]
    },
    {id:"t1u9-q12", lesson:"t1u9-l7", level:1, q:"D2 contains =B2*C2. You copy D2 to D5. What formula does D5 contain?",
      options:[
        {t:"=B5*C5", ok:true,
          why:"A relative reference keeps its position relative to the formula. So if the formula moves three rows down, each reference moves three rows down."
        },
        {t:"=B2*C2", why:"That would need absolute references ($B$2*$C$2). Ordinary references adjust when copied."},
        {t:"=E5*F5", why:"The columns don’t change, because D5 is in the same column as D2."},
        {t:"=B3*C3", why:"D5 is three rows below D2, so the references move three rows, to row 5."}
      ]
    },
    {id:"t1u9-q13", lesson:"t1u9-l7", level:1,
      q:"Which reference stays exactly the same wherever the formula is copied?",
      options:[
        {t:"$F$1", ok:true, why:"Dollar signs lock both the column and the row."},
        {t:"F1", why:"A relative reference adjusts when copied."},
        {t:"$F1", why:"Only the column is locked; the row changes when copied up or down."},
        {t:"F$1", why:"Only the row is locked; the column changes when copied sideways."}
      ]
    },
    {id:"t1u9-q14", lesson:"t1u9-l7", level:3,
      q:"Kenji puts an exchange rate in E1 and writes =B2*E1 in C2, then fills it down. C2 is right, but C3 onwards show 0. What’s wrong?",
      options:[
        {t:"The copies point at empty cells; he needs =B2*$E$1", ok:true,
          why:"Without $, E1 moves down with each copy to E2, E3 and so on, which are empty. Empty cells count as 0, so the results are 0. Locking E1 fixes every copy."
        },
        {t:"The exchange rate in E1 is formatted as a percentage",
          why:"Formatting wouldn’t make some rows 0 and others right. The pattern (only the first row works) points to the reference moving."
        },
        {t:"Fill down only copies values, not formulas",
          why:"Filling copies formulas and adjusts their references. That is exactly what happened here."
        },
        {t:"The B column contains text", why:"Then C2 would be affected too. Only the copies are wrong, so the copied reference is the problem."}
      ]
    },
    {id:"t1u9-q15", lesson:"t1u9-l7", level:2, q:"B2 contains =$A2*B$1. It is copied to C3. What does C3 contain?",
      options:[
        {t:"=$A3*C$1", ok:true, why:"The locked column A stays, but its row moves to 3; the locked row 1 stays, but its column moves to C."},
        {t:"=$A2*B$1", why:"Each reference has one unlocked part, which changes when copied."},
        {t:"=$B3*C$2", why:"$A can’t become B, and $1 can’t become 2: those parts are locked."},
        {t:"=A3*C1", why:"Copying keeps the dollar signs; only the unlocked parts change."}
      ]
    },
    {id:"t1u9-q16", lesson:"t1u9-l2", level:3,
      q:"Fatima wants the percentage change from last year (A2 = 200) to this year (B2 = 250). Which formula, formatted as Percent, gives 25%?",
      options:[
        {t:"=(B2-A2)/A2", ok:true, why:"(250 − 200) ÷ 200 = 0.25, which shows as 25%."},
        {t:"=B2-A2/A2", why:"Division first: 250 − (200 ÷ 200) = 249, shown as 24900%."},
        {t:"=(B2-A2)/B2", why:"That divides by this year: 50 ÷ 250 = 20%. Change is measured against the starting value."},
        {t:"=B2/A2", why:"That gives 1.25 (125%), the ratio, not the change."}
      ]
    },
    {id:"t1u9-q17", lesson:"t1u9-l3", level:3,
      q:"Tomás copies =SUM(A1,B1) from an English tutorial into his spreadsheet, which uses a decimal comma, and gets an error. What should he try first?",
      options:[
        {t:"Use a semicolon between the arguments: =SUM(A1;B1)", ok:true,
          why:"In decimal-comma locales, apps use semicolons to separate arguments. The function is fine; only the comma needs replacing."
        },
        {t:"Change his computer’s language to English permanently", why:"That’s drastic and unnecessary; the formula just needs the local separator."},
        {t:"Use =ADD(A1,B1) instead", why:"There’s no ADD function in these apps, so it would give #NAME?. The separator is the issue."},
        {t:"Type the formula without the =", why:"Without = it becomes text and won’t calculate at all."}
      ]
    },
    {id:"t1u9-q18", lesson:"t1u9-l7", level:2,
      q:"A formula refers to a cell, and you delete the whole row containing that cell. What does the formula show?",
      options:[
        {t:"#REF!", ok:true, why:"The cell it pointed to no longer exists, so the reference is broken."},
        {t:"0", why:"Deleting a referenced cell breaks the reference rather than making it 0. (An empty cell that still exists would count as 0.)"},
        {t:"The value the deleted cell used to have", why:"Formulas don’t remember old values; they recalculate from live references."},
        {t:"#N/A", why:"#N/A means a lookup found no match. A broken reference is #REF!."}
      ]
    },
    {id:"t1u9-q19", lesson:"t1u9-l3", level:1, q:"What is the difference between COUNT and COUNTA?",
      options:[
        {t:"COUNT counts numbers; COUNTA counts all non-empty cells", ok:true,
          why:"COUNTA includes text, so a column with words in it gives a bigger COUNTA than COUNT."
        },
        {t:"COUNT counts all the cells; COUNTA counts only the numbers", why:"It’s the other way round: the A is for “all non-empty”."},
        {t:"COUNTA adds the values; COUNT counts them", why:"Neither adds; SUM adds."},
        {t:"There’s no difference; COUNTA is the old name", why:"They give different results whenever cells hold text."}
      ]
    },
    {id:"t1u9-q20", lesson:"t1u9-l3", level:2, q:"B2:B5 hold 10, 20, (blank) and 30. What does =AVERAGE(B2:B5) return?",
      options:[
        {t:"20", ok:true, why:"AVERAGE skips the blank: (10 + 20 + 30) ÷ 3 = 20."},
        {t:"15", why:"That treats the blank as 0 (60 ÷ 4). AVERAGE ignores empty cells."},
        {t:"60", why:"60 is the SUM."},
        {t:"30", why:"30 is the MAX."}
      ]
    },
    {id:"t1u9-q21", lesson:"t1u9-l9", level:2,
      q:"Which formula shows “Late” when C2 is greater than 7, and “On time” otherwise?",
      options:[
        {t:'=IF(C2>7, "Late", "On time")', ok:true,
          why:"The test, then the result if true, then the result if false, with text in straight double quotes."
        },
        {t:"=IF(C2>7, Late, On time)", why:"Without quotes the app looks for names called Late and On time, giving #NAME?."},
        {t:'=IF("Late", C2>7, "On time")', why:"The test must come first."},
        {t:'=IF(C2<7, "Late", "On time")', why:"That reverses the logic: values under 7 would be marked Late."}
      ]
    },
    {id:"t1u9-q22", lesson:"t1u9-l10", level:2,
      q:'Amounts in C2:C6 are 120, 300, 80, 45 and 60. What does =COUNTIF(C2:C6, ">100") return?',
      options:[
        {t:"2", ok:true, why:"Only 120 and 300 are greater than 100."},
        {t:"420", why:"420 is the SUMIF of those values. COUNTIF counts them."},
        {t:"3", why:"80, 45 and 60 aren’t over 100; only two values are."},
        {t:"5", why:"5 is the number of cells, not the number meeting the condition."}
      ]
    },
    {id:"t1u9-q23", lesson:"t1u9-l10", level:1, q:'In =SUMIF(B2:B6, "Food", C2:C6), what does C2:C6 do?',
      options:[
        {t:"It holds the values to add up for the Food rows", ok:true,
          why:"SUMIF checks the first range (B2:B6) for Food and adds the matching rows from this sum range."
        },
        {t:"It’s where the condition is checked", why:"The condition is checked in the first range, B2:B6."},
        {t:"It’s the cell range where the answer will be written", why:"The answer appears in the cell holding the formula."},
        {t:"It lists the allowed categories", why:'The criterion is the second argument, "Food".'}
      ]
    },
    {id:"t1u9-q24", lesson:"t1u9-l11", level:3,
      q:"Mei’s VLOOKUP, =VLOOKUP(F2, A2:C50, 3), sometimes returns a price for the wrong product, with no error. Why?",
      options:[
        {t:"Without FALSE, it does an approximate match", ok:true,
          why:"An approximate match needs a sorted first column. All four apps default to approximate matching. Add FALSE for an exact match, or use XLOOKUP, which is exact by default."
        },
        {t:"VLOOKUP can only search 10 rows", why:"It can search thousands of rows. The missing last argument is the problem."},
        {t:"Column 3 should be column 2",
          why:"If prices are in the third column of A2:C50, 3 is right. Wrong products come from approximate matching."
        },
        {t:"The prices in column C are formatted as currency", why:"Formatting doesn’t change which row is matched."}
      ]
    },
    {id:"t1u9-q25", lesson:"t1u9-l12", level:2, q:"A cell shows #DIV/0!. What is the most likely cause?",
      options:[
        {t:"The formula divides by a cell that is empty or 0", ok:true, why:"Dividing by zero is undefined; empty cells count as 0."},
        {t:"A function name is misspelled", why:"That gives #NAME?."},
        {t:"A lookup didn’t find its value", why:"That gives #N/A."},
        {t:"The column is too narrow", why:"A narrow column shows ####, which isn’t an error."}
      ]
    },
    {id:"t1u9-q26", lesson:"t1u9-l11", level:3,
      q:"Sione’s =XLOOKUP(F2, A2:A40, C2:C40) shows #N/A for code 0731, but he can see 0731 in the list. What should he check?",
      options:[
        {t:"Whether one 0731 is text and the other a number", ok:true,
          why:"Lookups need an exact match, including type and spaces, so also check for an extra space. A code typed into a General-format cell becomes the number 731, which doesn’t equal the text “0731”."
        },
        {t:"Whether XLOOKUP exists in his app", why:"If it didn’t, he’d see #NAME?, not #N/A."},
        {t:"Whether the list is sorted", why:"XLOOKUP matches exactly by default and doesn’t need sorted data."},
        {t:"Whether the result column is too narrow to show it", why:"A narrow column shows ####, not #N/A."}
      ]
    },
    {id:"t1u9-q27", lesson:"t1u9-l8", level:3,
      q:"Oluwaseun’s club treasurer pays out 25.00 ÷ 3 to each of three helpers, using =B2/3 formatted to two decimals (8.33 each). The sheet’s total shows 25.00, but the bank says 24.99 was paid. Which change makes the sheet match reality?",
      options:[
        {t:"Use =ROUND(B2/3, 2) so each share really is 8.33", ok:true,
          why:"ROUND changes the stored value, so the total of the three shares becomes 24.99, matching what was paid."
        },
        {t:"Increase the decimals shown to four", why:"That shows 8.3333, but the sheet still totals 25.00 while the payments were 8.33."},
        {t:"Format the total as Currency", why:"Currency formatting changes the look of 25.00, not the mismatch."},
        {t:"Use COUNT instead of SUM for the total", why:"COUNT would give 3, the number of shares."}
      ]
    },
    {id:"t1u9-q28", lesson:"t1u9-l4", level:1, q:"Which is one of the three tidy-data rules?",
      options:[
        {t:"Each cell holds one value", ok:true, why:"The rules are one record per row, one variable per column and one value per cell."},
        {t:"Each sheet holds one row", why:"A sheet holds many records, one per row."},
        {t:"Use color to show categories", why:"Color isn’t a value functions can count reliably; categories belong in a column."},
        {t:"Merge cells to group related records", why:"Merged cells block sorting and filtering."}
      ]
    },
    {id:"t1u9-q29", lesson:"t1u9-l13", level:1, q:"What does a filter do to the rows that don’t match?",
      options:[
        {t:"Hides them; they come back when the filter is cleared", ok:true, why:"Filters change the view, not the data."},
        {t:"Deletes them permanently", why:"Nothing is deleted. Clear the filter and every row returns."},
        {t:"Moves them to another sheet", why:"They stay where they are, just hidden."},
        {t:"Sorts them to the bottom", why:"That would be sorting. Filtering hides."}
      ]
    },
    {id:"t1u9-q30", lesson:"t1u9-l13", level:2,
      q:"Before sorting a table of 500 orders, why add an ID column numbered 1, 2, 3 …?",
      options:[
        {t:"So you can restore the original order by sorting on ID", ok:true, why:"The original order is lost after a sort unless something records it."},
        {t:"Because sorting needs a numbered column to work", why:"Sorting works without one; the ID is a safety net."},
        {t:"To make the table look tidier", why:"Its purpose is practical: getting the original order back."},
        {t:"So the app knows where the header is", why:"You tell the app about the header with a “has header row” option."}
      ]
    },
    {id:"t1u9-q31", lesson:"t1u9-l13", level:2,
      q:"Which feature keeps the header row visible while you scroll down a long list?",
      options:[
        {t:"Freeze panes, such as Freeze Top Row", ok:true,
          why:"Depending on the app it’s called Freeze Top Row, Freeze 1 row, Freeze First Row or Freeze Header Rows. Freezing pins rows or columns in place on screen."
        },
        {t:"Data validation", why:"Validation limits what can be typed; it doesn’t affect scrolling."},
        {t:"A filter", why:"A filter hides rows; it doesn’t pin the header."},
        {t:"Merging all the header cells into one", why:"Merging joins cells; it doesn’t keep them on screen, and it causes sorting problems."}
      ]
    },
    {id:"t1u9-q32", lesson:"t1u9-l13", level:3,
      q:"Ana’s team logs expenses with categories typed freely, and COUNTIF misses many entries. What’s the best long-term fix?",
      options:[
        {t:"Add a dropdown list for categories, then clean old entries", ok:true,
          why:"Data validation stops new entries that don’t match. A one-time clean-up fixes the old ones (validation doesn’t fix existing data)."
        },
        {t:"Color-code the categories", why:"Colors don’t make typed text consistent, and functions can’t reliably count colors."},
        {t:"Ask everyone on the team to type the category names more carefully",
          why:"Good intentions don’t stop stray spaces and spelling variants; a dropdown does."
        },
        {t:"Merge cells with the same category", why:"Merging breaks sorting and filtering and doesn’t fix spellings."}
      ]
    },
    {id:"t1u9-q33", lesson:"t1u9-l13", level:3,
      q:"Dmitri sorts a table and notices row 1, his header row, has moved into the middle of the data. What went wrong?",
      options:[
        {t:"The sort treated the header as data", ok:true,
          why:"He should check the “has header row” option (My data has headers, Data has header row, Range contains column labels) so the header stays on top."
        },
        {t:"The header row was too long", why:"Length doesn’t matter; the app needs to know it’s a header."},
        {t:"Sorting always moves headers", why:"Only when the app thinks they’re data."},
        {t:"He should have merged the header cells", why:"Merging causes sorting problems rather than solving them."}
      ]
    },
    {id:"t1u9-q34", lesson:"t1u9-l4", level:3, q:"Which harvest record is laid out as tidy data?",
      options:[
        {
          t:"Columns Plot, Month, Crop, Kg, with one row for each plot-month-crop weighing",
          ok:true,
          why:"One record per row, one variable per column, one value per cell."
        },
        {
          t:"One row per plot, with columns June, July and August containing “2 kg tomatoes”",
          why:"Months as columns and several values in one cell break two rules."
        },
        {t:"One row per plot, with sold crops shaded yellow", why:"Color carries information that should be a column."},
        {t:"A table with a TOTAL row after each month’s records", why:"Totals mixed with records break sorting and double-count in sums."}
      ]
    },
    {id:"t1u9-q35", lesson:"t1u9-l13", level:2,
      q:"Hana filters her sales table to show one month. She wants the total of only the rows she can see. In Excel or Google Sheets, which formula gives it?",
      options:[
        {t:"`=SUBTOTAL(109, C2:C200)`", ok:true, why:"SUBTOTAL with 109 adds only the visible rows, leaving out the ones a filter hides."},
        {t:"`=SUM(C2:C200)`", why:"SUM also adds the hidden rows, so it still shows the whole year."},
        {t:"`=SUM(C2:C200)/12`", why:"That is the average month, not the total of the month she is looking at."},
        {t:"`=COUNT(C2:C200)`", why:"COUNT counts cells with numbers. It doesn’t add amounts, and it includes hidden rows too."}
      ]
    },
    {id:"t1u9-q36", lesson:"t1u9-l4", level:1, q:"What is a pivot table for?",
      options:[
        {t:"Summarizing tidy data by categories, like sales per month", ok:true,
          why:"You choose rows, columns and values, and the app builds the summary in a few clicks."
        },
        {t:"Rotating a chart or table by 90 degrees so it fits on the page", why:"“Pivot” here means rearranging a summary, not rotating a picture."},
        {t:"Locking the header row", why:"That’s freezing panes."},
        {t:"Checking spelling in a column", why:"Pivot tables summarize; data validation and filters help with spelling problems."}
      ]
    },
    {id:"t1u9-q37", lesson:"t1u9-l5", level:1,
      q:"Which chart best shows how a value changed month by month over two years?",
      options:[
        {t:"A line chart", ok:true, why:"Line charts show change over time, with time along the horizontal axis."},
        {t:"A pie chart", why:"Pie charts show parts of one whole, not change over time."},
        {t:"A scatter chart", why:"Scatter charts show the relationship between two measures."},
        {t:"A histogram", why:"Histograms show how values are spread across ranges."}
      ]
    },
    {id:"t1u9-q38", lesson:"t1u9-l5", level:1, q:"Where should the value axis of a bar chart start?",
      options:[
        {t:"At zero", ok:true, why:"Bars are compared by length. ONS guidance says bar chart axes should always start at zero."},
        {t:"Just below the smallest value", why:"That exaggerates differences: small gaps look huge."},
        {t:"Wherever makes the chart look most dramatic", why:"Drama at the cost of accuracy misleads readers."},
        {t:"At the average value", why:"Bars would then grow from the average, which isn’t how readers interpret them."}
      ]
    },
    {id:"t1u9-q39", lesson:"t1u9-l5", level:3,
      q:"Priya’s sales were 200 last month and 205 this month. She wants to show this small rise honestly. Which is the best choice?",
      options:[
        {t:"A bar chart with the axis starting at zero, plus the words “up 2.5%”", ok:true,
          why:"Bars starting at zero show the real, small difference, and the words make the change clear."
        },
        {t:"A bar chart with the axis starting at 195, so the rise is easy to see",
          why:"Above 195 the bars are 10 and 5 units tall, so this month looks twice as big. That exaggerates a 2.5% rise."
        },
        {t:"A pie chart of the two months", why:"A pie shows parts of one whole. Two months of sales aren’t parts of a whole."},
        {t:"A 3D bar chart, so the bars look more solid", why:"3D makes values harder to read and doesn’t fix anything."}
      ]
    },
    {id:"t1u9-q40", lesson:"t1u9-l14", level:1, q:"What is a CSV file?",
      options:[
        {t:"A plain-text table with commas between the values", ok:true,
          why:"One row per line, with commas between the values: CSV stands for comma-separated values."
        },
        {t:"Excel’s own file format", why:"Excel’s own format is .xlsx. CSV is plain text that any app can read."},
        {t:"A compressed folder that holds several spreadsheets", why:"That describes a .zip file, not CSV."},
        {t:"An image of a spreadsheet", why:"CSV is text, not an image."}
      ]
    },
    {id:"t1u9-q41", lesson:"t1u9-l14", level:2,
      q:"You save a workbook with three sheets, formulas and colored headers as CSV. What does the CSV contain?",
      options:[
        {t:"The values of the current sheet only, as plain text", ok:true,
          why:"CSV keeps values for one sheet. Formulas become their results; formatting and other sheets are lost."
        },
        {t:"All three sheets, with formulas",
          why:"CSV holds a single table of values. Excel’s help says each CSV format saves only the active sheet."
        },
        {t:"Everything, including colors and charts", why:"CSV is plain text, so it has no formatting or charts."},
        {t:"Only the formulas, not their results", why:"It’s the other way round: results are saved, formulas are not."}
      ]
    },
    {id:"t1u9-q42", lesson:"t1u9-l14", level:2, q:"Why does “José” sometimes appear as “JosÃ©” after a CSV is opened?",
      options:[
        {t:"It was read with a different text encoding", ok:true,
          why:"The file is UTF-8. é takes two bytes in UTF-8; read with an older encoding, they show as two separate characters. Re-import as UTF-8."
        },
        {t:"CSV files can’t store accented letters correctly", why:"They can, in UTF-8. The reader just has to use the same encoding."},
        {t:"The cell’s number format is wrong", why:"Number formats affect numbers and dates, not how letters are decoded."},
        {t:"Someone typed the name incorrectly", why:"The same pattern (Ã plus another character) is the signature of an encoding mismatch."}
      ]
    },
    {id:"t1u9-q43", lesson:"t1u9-l14", level:3,
      q:"Kenji receives a CSV of customer postal codes, several starting with 0. What’s the safest way to bring it into his spreadsheet?",
      options:[
        {t:"Import it and set the postal code column to Text", ok:true,
          why:"For example with Data → From Text/CSV or a Text Import dialog. Importing lets him choose column types, so leading zeros are kept. Double-clicking lets the app guess and drop them."
        },
        {t:"Double-click it, then format the column as Text", why:"By then the zeros are already gone; formatting afterwards can’t restore them."},
        {t:"Open and save it a few times so the app learns the format",
          why:"Each round trip can apply the same guessing again. Keep the original untouched."
        },
        {t:"Rename the file from .csv to .xlsx", why:"Renaming doesn’t convert the file and may stop it opening at all."}
      ]
    },
    {id:"t1u9-q44", lesson:"t1u9-l14", level:3,
      q:"Lucía downloads a CSV from a European website and every row appears in a single column, with semicolons between the values. What should she do?",
      options:[
        {t:"Import it again and choose semicolon as the separator", ok:true,
          why:"In countries that use a decimal comma, CSVs often use semicolons. Import dialogs let you choose the separator (Google Sheets can detect it automatically)."
        },
        {t:"Delete the semicolons by hand", why:"That would merge all the values together. The semicolons are the separators."},
        {t:"Assume the file is damaged and ask for a new one", why:"The file is fine; it just uses a different separator."},
        {t:"Change the column’s number format", why:"Number formats don’t split text into columns."}
      ]
    },
    {id:"t1u9-q45", lesson:"t1u9-l5", level:2, q:"Which title and labels make a chart understandable on its own?",
      options:[
        {t:"A specific title, axis titles and the data source", ok:true,
          why:"For example “Cake sales by type, October 2026”, with axis titles such as “Number sold” and the source noted. These let readers understand the chart without you."
        },
        {t:"“Chart 1”, with the default legend", why:"A generic title tells readers nothing about what they’re looking at."},
        {t:"No title or labels at all, so the chart looks cleaner", why:"Without a title readers have to guess the question the chart answers."},
        {t:"A 3D effect to draw attention", why:"3D makes values harder to read and adds no information."}
      ]
    },
    {id:"t1u9-q46", lesson:"t1u9-l1", level:1, q:"Which cells does the range `A2:A5` include?",
      options:[
        {t:"A2, A3, A4 and A5", ok:true, why:"A range includes the first cell, the last cell and every cell between them."},
        {t:"Only A2 and A5", why:"The colon means “from … to”, so the cells between are included too. Only A2 and A5 would be written A2,A5."},
        {t:"Rows 2 to 5 in every column", why:"A range of whole rows would be written 2:5. A2:A5 stays in column A."},
        {t:"Columns A to E, in row 2", why:"The numbers are rows, not columns. A2:A5 goes down column A, from row 2 to row 5."}
      ]
    },
    {id:"t1u9-q47", lesson:"t1u9-l1", level:2, q:"How many cells are in the range `A1:B10`?",
      options:[
        {t:"20", ok:true, why:"2 columns (A and B) × 10 rows (1 to 10) = 20 cells."},
        {t:"12", why:"That adds 2 columns and 10 rows. A range is a rectangle, so multiply: 2 × 10 = 20."},
        {t:"18", why:"That uses 9 rows (10 − 1). Count both ends: rows 1 to 10 are 10 rows, so 2 × 10 = 20."},
        {t:"10", why:"That counts one column. The range covers columns A and B: 2 × 10 = 20."}
      ]
    },
    {id:"t1u9-q48", lesson:"t1u9-l1", level:1,
      q:"Which part of the screen shows what the selected cell really holds, such as a formula?",
      options:[
        {t:"The formula bar", ok:true, why:"The cell shows a result or a rounded number. The formula bar shows the real contents."},
        {t:"The name box", why:"The name box shows the cell’s address, such as B5, not what it holds."},
        {t:"The sheet tabs", why:"The tabs switch between worksheets in the file."},
        {t:"The cell itself", why:"The cell shows the result, which may be rounded or the answer to a hidden formula."}
      ]
    },
    {id:"t1u9-q49", lesson:"t1u9-l1", level:2,
      q:"Lucía taps a cell that holds a long street address and starts typing a new house number. The whole address disappears. What happened, and what should she do?",
      options:[
        {
          t:"Typing into a selected cell replaces it; she should Undo, then double-tap the cell to change only the number",
          ok:true,
          why:"A selected cell is replaced by whatever you type. Undo brings the address back, and double-tapping lets her edit part of it."
        },
        {t:"The phone deleted the whole column; she must retype the column", why:"Only that one cell changed, and Undo can bring it back."},
        {t:"Phones can’t change cells; she needs a computer", why:"Phone apps can edit cells. Double-tap to change part of a cell."},
        {t:"The address was too long for the cell; she should widen the column",
          why:"Width only changes how much is visible. The address disappeared because her typing replaced it."
        }
      ]
    },
    {id:"t1u9-q50", lesson:"t1u9-l1", level:1,
      q:"Ana’s spreadsheet file has three tabs at the bottom: Budget, Shopping and Notes. What are they?",
      options:[
        {t:"Three worksheets in one workbook", ok:true, why:"A workbook (the file) can hold several worksheets, each with its own tab."},
        {t:"Three separate files", why:"Tabs at the bottom are sheets inside the same file."},
        {t:"Three cells", why:"Cells are the boxes in the grid. Tabs are whole pages."},
        {t:"Three ranges", why:"A range is a block of cells on one sheet, written like A2:C4."}
      ]
    },
    {id:"t1u9-q51", lesson:"t1u9-l2", level:1, q:"Which formula divides the value in B2 by the value in C2?",
      options:[
        {t:"`=B2/C2`", ok:true, why:"A formula starts with =, and `/` is the division sign."},
        {t:"`=B2÷C2`", why:"The ÷ sign isn’t used in formulas. Spreadsheets divide with `/`."},
        {t:"`=B2\\C2`", why:"That is a backslash. Division uses the forward slash `/`."},
        {t:"`B2/C2`", why:"Without = at the start, the app stores this as text and doesn’t calculate."}
      ]
    },
    {id:"t1u9-q52", lesson:"t1u9-l2", level:2,
      q:"Cell B3 shows 15%. What number does a formula use when it refers to B3?",
      options:[
        {t:"0.15", ok:true, why:"A spreadsheet stores a percent as a decimal. 15% is 15 ÷ 100 = 0.15."},
        {t:"15", why:"The cell shows 15%, but it holds 0.15. Dividing by 100 again would be a mistake."},
        {t:"1.5", why:"15% is 15 out of 100, which is 0.15, not 1.5."},
        {t:"0.0015", why:"That would be 15% divided by 100 again. The cell holds 0.15."}
      ]
    },
    {id:"t1u9-q53", lesson:"t1u9-l2", level:3,
      q:"Kenji typed a tax rate of 0.08 into 40 different formulas. Now the rate has changed to 0.09. What would have saved him work?",
      options:[
        {t:"Putting the rate in one labeled cell and pointing every formula at it", ok:true, why:"Then he would change one cell, and all 40 formulas would update."},
        {t:"Rounding every result to whole numbers", why:"Rounding doesn’t change the rate inside the formulas. He would still have to edit all 40."},
        {t:"Writing the formulas without the = sign", why:"Without = they wouldn’t calculate at all."},
        {t:"Using a bigger font for the rate", why:"How the rate looks makes no difference. It is typed into 40 formulas, so all 40 need editing."}
      ]
    },
    {id:"t1u9-q54", lesson:"t1u9-l7", level:2,
      q:"D2 holds `=B2*C2`. Mei **cuts** D2 and pastes it into F5, so the formula moves. What does F5 hold?",
      options:[
        {t:"`=B2*C2`", ok:true, why:"Moving a formula (cut and paste) keeps it pointing at the same cells. Only copies adjust."},
        {t:"`=D5*E5`", why:"That is what a **copy** would become, two columns right and three rows down. A moved formula doesn’t adjust."},
        {t:"`=B5*C5`", why:"A moved formula keeps every reference as it was, so the rows don’t change either."},
        {t:"`#REF!`", why:"Nothing was deleted. The cells B2 and C2 still exist, so the moved formula still works."}
      ]
    },
    {id:"t1u9-q55", lesson:"t1u9-l3", level:1, q:"Which function gives the smallest number in a range?",
      options:[
        {t:"MIN", ok:true, why:"MIN gives the smallest number, and MAX the largest."},
        {t:"MAX", why:"MAX gives the largest number, the opposite of what is needed."},
        {t:"COUNT", why:"COUNT tells you how many cells hold numbers, not which number is smallest."},
        {t:"AVERAGE", why:"AVERAGE gives the middle value in the sense of the mean, not the smallest."}
      ]
    },
    {id:"t1u9-q56", lesson:"t1u9-l3", level:2, q:"B2:B6 hold 4, 8, (blank), 6 and 2. What does `=COUNT(B2:B6)` return?",
      options:[
        {t:"4", ok:true, why:"COUNT counts the cells holding numbers: 4, 8, 6 and 2. The blank is skipped."},
        {t:"5", why:"There are five cells, but one is blank, and COUNT skips blanks."},
        {t:"20", why:"20 is the SUM of the numbers. COUNT counts cells."},
        {t:"8", why:"8 is the MAX. COUNT counts how many numbers there are."}
      ]
    },
    {id:"t1u9-q57", lesson:"t1u9-l3", level:3,
      q:"A club records fees in B2:B30. Members who haven’t paid have a blank cell. Lin wants to know **how many** members have paid. Which formula should she use?",
      options:[
        {t:"`=COUNT(B2:B30)`", ok:true, why:"COUNT counts the cells holding numbers, which are the people who paid. Blanks are skipped."},
        {t:"`=SUM(B2:B30)`", why:"SUM adds up the money paid. Lin wants how many people paid."},
        {t:"`=COUNTA(A2:A30)`", why:"That counts the names in column A, so it includes everyone, paid or not."},
        {t:"`=MAX(B2:B30)`", why:"MAX gives the largest fee, not how many people paid."}
      ]
    },
    {id:"t1u9-q58", lesson:"t1u9-l6", level:2,
      q:"A spreadsheet stores a whole day as 1. What number does it store for the time 06:00 (six in the morning)?",
      options:[
        {t:"0.25", ok:true, why:"6 hours is a quarter of 24 hours, so 06:00 is 0.25 of a day."},
        {t:"6", why:"6 would mean six whole days. Times are fractions of one day."},
        {t:"0.6", why:"That treats the time as a decimal number. 6 hours out of 24 is 6 ÷ 24 = 0.25."},
        {t:"600", why:"Times aren’t stored as the digits you type. They are fractions of a day: 6 ÷ 24 = 0.25."}
      ]
    },
    {id:"t1u9-q59", lesson:"t1u9-l6", level:2,
      q:"A club shares one sheet with members in several countries. Which way of typing dates avoids day/month confusion?",
      options:[
        {t:"Year-month-day, such as 2026-04-03", ok:true, why:"Year-month-day has only one reading, and the major apps recognize it as a date."},
        {t:"Day/month, such as 03/04", why:"In the United States, 03/04 means March 4; in most other countries, 3 April."},
        {t:"Month/day, such as 04/03", why:"This is just as ambiguous: readers elsewhere would read it as 4 March."},
        {t:"Typing every date as text", why:"Text dates can’t be sorted by date or subtracted, and readers still disagree about the order."}
      ]
    },
    {id:"t1u9-q60", lesson:"t1u9-l6", level:2, q:'B5 holds the number 60. What does `="Total: "&B5` show?',
      options:[
        {t:"Total: 60", ok:true, why:"& joins the text in quotes (including its space) with the value of B5."},
        {t:"Total: B5", why:"B5 is outside the quotes, so it is a cell address. The formula uses the value in B5."},
        {t:"Total:60", why:"The text in quotes ends with a space, so there is a space before 60."},
        {t:"An error, because text and numbers can’t be joined", why:"& can join text and numbers. The result is text."}
      ]
    },
    {id:"t1u9-q61", lesson:"t1u9-l6", level:3,
      q:"Tomás pastes 10, 20 and 30 into B2:B4 from a web page. `=SUM(B2:B4)` shows 30, and the 10 and 20 are on the left of their cells. What is the most likely cause?",
      options:[
        {t:"The 10 and 20 were pasted as text, so SUM skips them", ok:true,
          why:"Text lines up on the left by default, and SUM skips text. Only the 30 was added. Retype them or convert them to numbers."
        },
        {t:"SUM only adds the last cell of a range",
          why:"SUM adds every number in the range. The left alignment shows that two of the values are text."
        },
        {t:"The cells are formatted to hide decimals", why:"A format can’t remove a value from a total. Text values are skipped."},
        {t:"The sheet needs to be saved before it recalculates", why:"Spreadsheets recalculate by themselves. The values are the problem."}
      ]
    },
    {id:"t1u9-q62", lesson:"t1u9-l9", level:1, q:"What does `<>` mean in a comparison?",
      options:[
        {t:"Not equal to", ok:true, why:"`=B2<>50` is TRUE for any value except 50."},
        {t:"Less than or equal to", why:"That is written `<=`."},
        {t:"Greater than or equal to", why:"That is written `>=`."},
        {t:"Join two values", why:"Joining text uses `&`."}
      ]
    },
    {id:"t1u9-q63", lesson:"t1u9-l9", level:2, q:'C2 holds 10. What does `=IF(C2<=10, "Reorder", "OK")` show?',
      options:[
        {t:"Reorder", ok:true, why:"10 is less than or equal to 10, so the test is TRUE and IF shows its first result."},
        {t:"OK", why:"That would be the result with `<`. With `<=`, exactly 10 counts."},
        {t:"10", why:"IF shows one of its two results, not the value it tested."},
        {t:"TRUE", why:"The comparison is TRUE, but IF turns that into its first result: Reorder."}
      ]
    },
    {id:"t1u9-q64", lesson:"t1u9-l9", level:2, q:'B2 holds 70. What does `=IF(B2>=80, "A", IF(B2>=65, "B", "C"))` show?',
      options:[
        {t:"B", ok:true, why:"70 is not 80 or more, so the second IF runs. 70 is 65 or more, so it shows B."},
        {t:"A", why:"A needs 80 or more. 70 fails the first test."},
        {t:"C", why:"C is shown only if both tests fail. 70 passes the second test (65 or more)."},
        {t:"An error, because IF can’t contain another IF", why:"An IF can go inside another IF. This is called nesting."}
      ]
    },
    {id:"t1u9-q65", lesson:"t1u9-l9", level:3,
      q:"Ana types `=IF(B2>=50,“Pass”,“Retake”)` on her phone, and the app refuses it. The test and the words are right. What is the most likely cause?",
      options:[
        {t:"Her keyboard typed curly quotes; formulas need straight quotes", ok:true,
          why:'Many phone keyboards change " into “ ”. Retype the quotes, or use a straight-quote key such as the Formula Lab’s.'
        },
        {t:"IF doesn’t work on phones", why:"IF works the same way in phone apps. The quote marks are the problem."},
        {t:"The words Pass and Retake are too long", why:"Text results can be long. The curly quotes are what the app can’t read."},
        {t:"`>=` must be written as ≥", why:"It is the other way round: formulas need `>=`, not ≥."}
      ]
    },
    {id:"t1u9-q66", lesson:"t1u9-l9", level:2,
      q:'Column C holds `=IF(B2>=40,"0","5")` for shipping. Why does a SUM of column C give 0?',
      options:[
        {t:"The quotes make the results text, and SUM skips text", ok:true,
          why:'"0" and "5" are text. Leave numbers without quotes: `=IF(B2>=40,0,5)`.'
        },
        {t:"IF results can never be added up", why:"Number results can be added. These results are text because of the quotes."},
        {t:"SUM can’t add a column of formulas", why:"SUM adds the results of formulas, as long as they are numbers."},
        {t:"The boundary should be `>` instead of `>=`",
          why:"The boundary decides which result each row gets. It doesn’t explain why the total is 0."
        }
      ]
    },
    {id:"t1u9-q67", lesson:"t1u9-l10", level:2,
      q:"Amounts are in C2:C9. Which formula counts the amounts of **at least** 100?",
      options:[
        {t:'`=COUNTIF(C2:C9, ">=100")`', ok:true, why:"“At least 100” includes 100 itself, so use `>=`, inside the quotes."},
        {t:'`=COUNTIF(C2:C9, ">100")`', why:"`>100` leaves out amounts of exactly 100."},
        {t:"`=COUNTIF(C2:C9, >=100)`", why:'A comparison criterion needs quotes: `">=100"`.'},
        {t:'`=SUMIF(C2:C9, ">=100")`', why:"SUMIF adds the amounts. The question asks how many."}
      ]
    },
    {id:"t1u9-q68", lesson:"t1u9-l10", level:3,
      q:"E1 holds a minimum score, 60. Which criterion makes COUNTIF count the scores at or above the value in E1?",
      options:[
        {t:'`">="&E1`', ok:true, why:'The operator is text in quotes, and & joins it to the value in E1, making `">=60"`.'},
        {t:'`">=E1"`', why:"Inside quotes, E1 is just two letters, so the app compares the scores with the text E1."},
        {t:"`>=E1`", why:'Without quotes the operator can’t stand on its own. Join the quoted operator to the cell: `">="&E1`.'},
        {t:'`"E1"`', why:"That is the text E1, not the cell. It also has no comparison sign."}
      ]
    },
    {id:"t1u9-q69", lesson:"t1u9-l10", level:2,
      q:'A2:A9 hold names and C2:C9 hold hours. What does `=SUMIF(A2:A9, "Amara")` give?',
      options:[
        {t:"0, because without a sum range it adds the names", ok:true,
          why:"Without the third argument, SUMIF adds the cells it checked. Names are text, so the result is 0."
        },
        {t:"Amara’s total hours", why:"The hours column isn’t in the formula. Add it as the third argument: C2:C9."},
        {t:"How many rows are Amara’s", why:"Counting rows is COUNTIF. SUMIF adds."},
        {t:"An error, because SUMIF needs three arguments", why:"The third argument is optional, so there is no error, just a total of 0."}
      ]
    },
    {id:"t1u9-q70", lesson:"t1u9-l10", level:1, q:"What two things does COUNTIF need?",
      options:[
        {t:"Where to look, and what to look for", ok:true, why:"COUNTIF(range, criterion): the range to check and the condition to meet."},
        {t:"Where to look, what to look for and what to add up", why:"Those are SUMIF’s three arguments. COUNTIF only counts."},
        {t:"Only a range", why:"Without a criterion, COUNTIF wouldn’t know what to count."},
        {t:"A range and a column number", why:"A column number is an argument of VLOOKUP, a lookup function."}
      ]
    },
    {id:"t1u9-q71", lesson:"t1u9-l11", level:1, q:"In `=XLOOKUP(F2, A2:A40, C2:C40)`, what is A2:A40?",
      options:[
        {t:"Where to look for the value in F2", ok:true, why:"XLOOKUP’s arguments are: what to find, where to look, what to bring back."},
        {t:"What to bring back", why:"That is the third argument, C2:C40."},
        {t:"The value to find", why:"That is the first argument, F2."},
        {t:"The message to show if nothing is found", why:'That would be an optional fourth argument, such as "Not found".'}
      ]
    },
    {id:"t1u9-q72", lesson:"t1u9-l11", level:2,
      q:"A table is in C2:F30, and the price is in column E of the sheet. What column number does VLOOKUP need?",
      options:[
        {t:"3", ok:true, why:"Count from the table’s first column: C = 1, D = 2, E = 3."},
        {t:"5", why:"E is the 5th column of the sheet, but VLOOKUP counts from the table’s first column, C."},
        {t:"E", why:"VLOOKUP needs a number, counted from the table’s first column."},
        {t:"4", why:"C = 1, D = 2, E = 3. Column F would be 4."}
      ]
    },
    {id:"t1u9-q73", lesson:"t1u9-l11", level:3,
      q:"A tax table lists the start of each bracket, sorted: 0, 10000, 40000. Which formula finds the bracket for an income of 25000 in B2? (The table is in H2:I4.)",
      options:[
        {t:"`=VLOOKUP(B2, H2:I4, 2, TRUE)`", ok:true,
          why:"An approximate match finds the largest start value not above 25000, which is 10000. That is what brackets need."
        },
        {t:"`=VLOOKUP(B2, H2:I4, 2, FALSE)`", why:"An exact match looks for exactly 25000, which isn’t in the table, so it shows #N/A."},
        {t:"`=VLOOKUP(B2, H2:I4, 3, TRUE)`", why:"The table H2:I4 has only two columns, so column 3 gives #REF!."},
        {t:"`=COUNTIF(H2:H4, B2)`", why:"COUNTIF counts matches. It doesn’t bring back a bracket."}
      ]
    },
    {id:"t1u9-q74", lesson:"t1u9-l11", level:2,
      q:"Kenji fills `=XLOOKUP(A2, D2:D5, E2:E5)` down a column. The first rows work, but lower rows show #N/A. What should he change?",
      options:[
        {t:"Lock the lookup ranges: `$D$2:$D$5` and `$E$2:$E$5`", ok:true,
          why:"Unlocked, the ranges slide down with each copy and leave out the top rows of the table. A2 stays relative so each row looks up its own value."
        },
        {t:"Add FALSE at the end", why:"XLOOKUP already matches exactly. The moving ranges are the problem."},
        {t:"Lock A2 as $A$2", why:"Then every row would look up the same value. The table ranges are the ones that must stay fixed."},
        {t:"Sort the table", why:"XLOOKUP doesn’t need a sorted table. The ranges move when copied."}
      ]
    },
    {id:"t1u9-q75", lesson:"t1u9-l12", level:1, q:"A cell shows `#NAME?`. What is a likely cause?",
      options:[
        {t:"A misspelled function name, such as SUMM", ok:true,
          why:"#NAME? means the app met a word it doesn’t know. Text without quotes causes it too."
        },
        {t:"Dividing by zero", why:"That gives #DIV/0!."},
        {t:"A lookup that found nothing", why:"That gives #N/A."},
        {t:"A column that is too narrow", why:"That shows ####, which isn’t an error."}
      ]
    },
    {id:"t1u9-q76", lesson:"t1u9-l12", level:2, q:"Which formula gives `#VALUE!` when C2 holds the word “none”?",
      options:[
        {t:"`=B2*C2`", ok:true, why:"The * sign can’t multiply text, so the result is #VALUE!."},
        {t:"`=SUM(B2:C2)`", why:"SUM skips text in a range, so it adds the numbers and shows no error."},
        {t:"`=COUNTA(B2:C2)`", why:"COUNTA counts non-empty cells, text included. No error."},
        {t:"`=COUNT(B2:C2)`", why:"COUNT counts the numbers and ignores the text. No error."}
      ]
    },
    {id:"t1u9-q77", lesson:"t1u9-l12", level:3,
      q:"Codes pasted from an email make every lookup show `#N/A`, though the codes look right. Which change is most likely to help?",
      options:[
        {t:"Look up `TRIM(` of the code `)`, or clean the codes with TRIM first", ok:true,
          why:"Pasted text often has spaces at the start or end. TRIM removes them, and the codes then match."
        },
        {t:"Use IFERROR to show 0 instead", why:"That hides the message but the lookups still find nothing."},
        {t:"Make the column wider", why:"Width changes only the display, not whether the codes match."},
        {t:"Change the lookup to an approximate match",
          why:"An approximate match on codes can return the wrong row. The spaces are the real problem."
        }
      ]
    },
    {id:"t1u9-q78", lesson:"t1u9-l12", level:3, q:"Why is `IFNA` usually a safer wrapper for a lookup than `IFERROR`?",
      options:[
        {
          t:"IFNA replaces only “not found”, so real mistakes such as #REF! still show",
          ok:true,
          why:"IFERROR hides every error, including the ones you need to see and fix."
        },
        {t:"IFNA is faster than IFERROR", why:"Speed isn’t the reason. IFNA hides less."},
        {t:"IFERROR doesn’t work with lookups", why:"It does work, but it hides too much."},
        {t:"IFNA fixes the lookup so it finds the value", why:"IFNA only changes what is shown when nothing is found."}
      ]
    },
    {id:"t1u9-q79", lesson:"t1u9-l12", level:1, q:"In Excel, a cell with a date shows `########`. What should you do?",
      options:[
        {t:"Make the column wider", ok:true, why:"#### means the value doesn’t fit. It isn’t an error."},
        {t:"Retype the date", why:"The date is fine. It just doesn’t fit in the column."},
        {t:"Wrap the formula in IFERROR", why:"There is no error to hide. Widen the column."},
        {t:"Delete the column", why:"That would delete the data. Widening the column shows it."}
      ]
    },
    {id:"t1u9-q80", lesson:"t1u9-l4", level:2,
      q:'A Category column holds “Food” 10 times and “Food ” (with a space at the end) 3 times. What does `=COUNTIF(B2:B14, "Food")` return?',
      options:[
        {t:"10", ok:true, why:"The three entries with a trailing space don’t match “Food”, so they aren’t counted."},
        {t:"13", why:"Spaces matter to COUNTIF. “Food ” is a different entry from “Food”."},
        {t:"3", why:"3 is the number of entries with the extra space. COUNTIF counts the exact matches: 10."},
        {t:"0", why:"The ten plain “Food” entries match, so the count is 10."}
      ]
    },
    {id:"t1u9-q81", lesson:"t1u9-l4", level:2,
      q:"In a tidy harvest table, nobody weighed one plot in July. How should that cell be recorded?",
      options:[
        {t:"Left blank, following one rule for missing values used everywhere", ok:true,
          why:"A blank means “not recorded”. Use 0 only for a real zero, and never mix blank, 0, “n/a” and “-”."
        },
        {t:"0", why:"0 means the plot really produced nothing. That is a different fact from “not weighed”."},
        {t:"“n/a” in this cell, “-” in others", why:"Mixing markers makes counting unreliable, and text in a number column is skipped by SUM."},
        {t:"Colored red", why:"Functions can’t read color reliably. Missing values need a clear rule in the data itself."}
      ]
    },
    {id:"t1u9-q82", lesson:"t1u9-l4", level:1, q:"In a tidy table of weights, where does the unit “kg” belong?",
      options:[
        {t:"In the column header, such as Kg", ok:true, why:"Then each cell holds just a number, which SUM and AVERAGE can use."},
        {t:"In every cell, such as “5 kg”", why:"“5 kg” is text, so SUM and AVERAGE skip it."},
        {t:"In a merged cell above the table", why:"Merged cells get in the way of sorting and filtering. The header is the place."},
        {t:"Nowhere: units don’t matter", why:"Readers need the unit. Put it in the header."}
      ]
    },
    {id:"t1u9-q83", lesson:"t1u9-l5", level:1, q:"In a chart, what is the legend?",
      options:[
        {t:"The key that says which color or line is which series", ok:true, why:"A legend is needed when there are several series to tell apart."},
        {t:"The title above the chart", why:"The title says what the chart shows. The legend explains the colors or lines."},
        {t:"The line with numbers along the side", why:"That is the value axis."},
        {t:"The note about where the data came from", why:"That is the source note, usually under the chart."}
      ]
    },
    {id:"t1u9-q84", lesson:"t1u9-l5", level:2,
      q:"Kenji’s line chart of monthly electricity use starts its value axis at 200, not 0. Is that acceptable?",
      options:[
        {t:"Yes, for a line chart, if the axis labels make the start clear", ok:true,
          why:"We read a line by its position and slope, not its length, so a cropped axis can be fine when it is clearly labeled."
        },
        {t:"No: every chart’s axis must start at zero", why:"That rule is for bar and column charts, which we read by length."},
        {t:"Yes, and bar charts can do the same", why:"Bars are read by length, so a bar chart’s axis should start at zero."},
        {t:"No: line charts shouldn’t have a value axis", why:"A line chart needs a labeled value axis, so readers know where it starts."}
      ]
    },
    {id:"t1u9-q85", lesson:"t1u9-l14", level:3,
      q:"Tomás will share a sheet of volunteer hours with a sponsor. It also holds every volunteer’s phone number. What should he do?",
      options:[
        {t:"Share a copy without the phone number column", ok:true,
          why:"The sponsor doesn’t need phone numbers. Removing them from a copy keeps them private."
        },
        {t:"Share it as it is, because the sponsor is trusted", why:"Trust doesn’t make it necessary. Share only the data the other person needs."},
        {t:"Hide the phone column and share the live sheet with Editor access", why:"An editor can unhide the column in seconds."},
        {t:"Color the phone numbers white so they can’t be seen",
          why:"The numbers are still in the cells, and anyone can select them or change the color."
        }
      ]
    }
  ]
});

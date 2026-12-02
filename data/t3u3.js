/* Track 3 · Unit 3 · Cleaning messy data
   Redone Dec 2026: 10 lessons (5 old ids keep their first halves; l6–l10 are new). Shown order:
   l1 dirt · l2 spaces · l6 case and replace · l7 split and numbers · l3 OpenRefine start · l8 facets ·
   l4 clustering · l9 GREL · l5 duplicates · l10 history and log. Phone path: spreadsheet app + Formula Lab. */
ICA.addUnit({
  id:"t3u3", track:"t3", n:3, title:"Cleaning messy data", icon:"🧽",
  apps:{ms:"Excel", google:"Google Sheets", libre:"LibreOffice Calc", apple:"Numbers"},
  blurb:"Real data arrives with stray spaces, five spellings of one town, numbers that are secretly text, and people listed twice. Learn to spot the dirt and clean it with spreadsheet formulas, which work on a phone. Then, on a computer, use OpenRefine: facets, clustering, short GREL expressions and a history you can replay. Find duplicates without merging the wrong people, and keep a cleaning log so anyone can check what you did.",
  goals:[
    "Recognize the common kinds of dirty data, see what each one does to counts and totals, and decide whether to fix it with a rule, fix it with evidence, or flag it",
    "Clean text in a spreadsheet with TRIM, LEN, SUBSTITUTE, CLEAN, UPPER, LOWER and PROPER in helper columns, so the raw data stays raw",
    "Split one cell into several, turn numbers stored as text into real numbers, and deal with missing-value codes",
    "Start OpenRefine on a computer, create a project, and explore a column with facets",
    "Use clustering and short GREL expressions to standardize values, and explain why every merge needs a human decision",
    "Find exact and near duplicates safely, reuse a cleaning history, and keep a cleaning log that someone else could follow"
  ],
  read:[
    {book:"dcss", where:"OpenRefine for Social Science Data: episodes “Introduction”, “Working with OpenRefine”, “Filtering and Sorting with OpenRefine”, “Examining Numbers in OpenRefine”, “Using scripts” and “Exporting and Saving Data from OpenRefine”", note:"A hands-on lesson with a deliberately messed-up farm survey. A few button names have changed in OpenRefine 3.10; the lessons here say where."}
  ],
  lessons:[
  /* ===================== LESSON 1 · What dirty data looks like ===================== */
  {id:"t3u3-l1", title:"What dirty data looks like", minutes:77,
   hook:{q:"A volunteer list has a Town column. It contains “Port Ellis”, “port ellis”, “Port Ellis ” (with a space at the end) and “PORT ELLIS”. To a person that’s one town. How many different values does an exact, character-by-character comparison see?", options:["1","2","3","4"], answer:3, reveal:"**4.** An exact comparison checks every character. A capital P is a different character from a small p, and a space at the end is a character too. Some spreadsheet tools, such as COUNTIF, ignore capitals. But they don’t ignore the hidden space, so even they see two values. This lesson is a field guide to that kind of dirt, and to the habits that let you clean it safely."},
   goals:[
     "Name the common kinds of dirty data, such as hidden spaces, different spellings, numbers stored as text, codes for missing values and duplicates",
     "Explain what each problem does to counts, totals and lookups",
     "List the distinct values in a column with UNIQUE, to find problems before you count",
     "Decide whether to fix a problem with a rule, fix it with evidence, or flag it",
     "Follow a cleaning order that keeps the raw data untouched"
   ],
   learn:[
    {h:"Same thing, many spellings", body:[
      {lead:"Data is typed by people, copied between systems and merged from different sources. Every step adds small differences that a person reads past and a computer doesn’t."},
      "**Time for this lesson:** about 20 minutes of reading and about 57 minutes of practice. The practice is three Your turn tasks, the Try questions, the check questions and a short Apply task. Everything **works on a phone**. Typing formulas on a phone keyboard is slow, so allow extra time for that.",
      "The data in this unit is **invented** for teaching, but every problem in it is a real, common one.",
      {h:"A food bank’s Town column"},
      "Imagine a food bank that collected volunteer sign-ups on paper, on a web form and by phone. Here is part of the Town column. Next to each value is how many rows hold exactly that value, character by character:",
      {table:[["Value as stored","Rows"],["Port Ellis","41"],["port ellis","6"],["Port Ellis␣ (space at the end)","3"],["PORT ELLIS","2"],["Pt. Ellis","4"],["Port Elis","1"],["Kerrow","22"],["Kerrow␣","2"]]},
      "In this unit, **␣** marks a space you can’t see. There are really two towns here. An exact comparison sees eight different values. These are called [[distinct-value|distinct values]]: each different value counted once.",
      "So a chart built from this column would show eight bars. A list that keeps only rows written exactly “Port Ellis” would miss people. Spreadsheet tools such as COUNTIF ignore capitals, so `port ellis` and `PORT ELLIS` would join `Port Ellis`. But the hidden spaces, the short form `Pt.` and the typo would still split the count.",
      "That is what **dirty data** means in practice. The values don’t say the same thing in the same way, so tools give wrong answers without any error message. [[data-cleaning-term|Data cleaning]] is the work of finding and fixing these problems. The goal is one spelling per town, one row per person, and numbers that are real numbers.",
      {key:"Computers compare characters, not meanings. Cleaning makes things that mean the same thing look the same."},
      {h:"Your turn 1 · works anywhere · about 4 minutes"},
      "Use the table above, with paper or your phone’s calculator. (a) How many volunteers live in Port Ellis, once every spelling is written the same way? (b) How many live in Kerrow? (c) An exact count found 41 for Port Ellis. How many people did it miss? The answers are at the start of the next part."
    ]},
    {h:"A field guide to dirt", body:[
      "**Answers to Your turn 1:** (a) 41 + 6 + 3 + 2 + 4 + 1 = **57**. (b) 22 + 2 = **24**. (c) 57 − 41 = **16** people were missed. Same data, same people: the only change is that each town is now written one way.",
      "Most messy data has a few familiar problems. Learn to recognize them and you can clean almost anything. The lessons after this one show how to fix each of them.",
      {table:[["Problem","Looks like","What goes wrong"],
        ["Hidden characters","`Kerrow␣`, a line break inside a cell, a special space copied from a web page","Lookups fail; one value is counted as two"],
        ["Different case and spelling","`port ellis`, `Pt. Ellis`, `Port Elis`","One group splits into several"],
        ["Several values in one cell","`Mon; Wed`, `5 km, 31 min`","You can’t count or filter by one of them"],
        ["Mixed formats","`03/04/2026` next to `2026-04-03`","Sorting and math go wrong"],
        ["Numbers stored as text","`4 hrs`, `€30`, `12␣`","SUM and AVERAGE skip them"],
        ["Codes for missing values","blank, `n/a`, `-`, `999`","A 999 gets averaged as if it were real"],
        ["Duplicates","the same person on two rows","Totals are too high"],
        ["Impossible values","age 214, a date in 2062","Averages and charts are wrong"],
        ["Broken letters","`cafÃ©` instead of `café`","Names become unreadable and won’t match"]]},
      "[[whitespace-trim|Whitespace]] means spaces, tabs and line breaks. Problems with whitespace and spelling are the most common of all. The last row, broken letters, looks the scariest, but it usually has a simple fix: open the file again with the right setting (Lesson 5 shows how).",
      "Some problems are about **structure** rather than values: a cell holding two facts, or a title row above the headers. Unit 2 of this track covers tidy tables ({{tidy-data-principles}}). Usually you fix the structure first, then clean the values."
    ]},
    {h:"Four ways dirt changes answers", body:[
      "Dirty data rarely causes an error message. It causes a **wrong answer that looks right**. Four examples from the food bank list:",
      {ol:[
        "**Counts split.** An exact count shows 41 volunteers in Port Ellis instead of 57.",
        "**Totals skip values.** Hours are added up, but cells typed as `4 hrs` are text, so SUM ignores them and the total is too low ({{cell-data-types}}).",
        "**Lookups fail.** A lookup for `Kerrow` finds nothing (`#N/A`) for the two entries with a hidden space ({{lookup-functions}}).",
        "**Duplicates inflate.** Fatima signed up on paper and online, so she is counted twice and gets two reminder calls."
      ]},
      "You can see the first three problems in a spreadsheet’s comparisons. In a formula, `=` at the start means “calculate”. A second `=` between two values asks “are these the same?” and gives TRUE or FALSE. Text inside a formula goes in double quotes.",
      {h:"Your turn 2 · works on a phone · about 8 minutes"},
      "Open the Formula Lab’s practice sheet (link below). If it isn’t empty, tap **Clear the sheet** twice. In A1:A4 type `Kerrow`, `kerrow`, `Kerrow` followed by one space, and `KERROW`. Tap **Enter** after each; the cell below is selected for you. For the formulas below, use the `=` and `\"` keys under the bar.",
      "Now tap C1 and type each formula below, tapping **Enter** after each, so they fill C1 to C4:",
      {ol:[
        "`=A1=A2`. Expected: **TRUE**. In this lab, Excel and Google Sheets, `=` ignores capitals.",
        "`=EXACT(A1,A2)`. Expected: **FALSE**. EXACT compares every character, so a capital K and a small k differ.",
        "`=A1=A3`. Expected: **FALSE**. The hidden space counts. (If you get TRUE, A3 lost its space: tap A3, type `Kerrow` and one space again, and tap **Enter**.)",
        "`=COUNTIF(A1:A4,\"Kerrow\")`. Expected: **3**. COUNTIF ignores capitals, but it misses A3 because of the space."
      ]},
      {lab:"practice", t:"Your turn 2: compare four ways of writing Kerrow (practice sheet)"},
      "When you’re done, use your browser’s **Back** button to return here."
    ]},
    {h:"Look first: list the distinct values", body:[
      "Before you trust any count, look at the list of distinct values in the column. It takes a minute and shows most spelling and space problems at once.",
      "Many spreadsheet apps have a function for this. `UNIQUE(range)` lists each distinct value in a range once. A **range** is a block of cells, such as `A2:A7` (A2 to A7). You type the formula in one cell, and the results fill the cells below it. UNIQUE works in Google Sheets, in Excel for Microsoft 365 and the web, and in recent LibreOffice Calc. If your app shows `#NAME?`, it doesn’t know UNIQUE. Numbers doesn’t have it: sort the column instead, and read down the list.",
      "Apps don’t all agree about capitals. Excel’s UNIQUE treats `Paid` and `paid` as the same value. Google Sheets’ UNIQUE keeps them apart. In every app, a value with a hidden space gets its own line. That makes UNIQUE a good space detector.",
      {warn:"A filter list (the little arrow on a column heading) is less useful here. In Excel and LibreOffice it merges values that differ only in capitals, so it can hide problems. Use UNIQUE when you can."},
      {h:"Your turn 3 · works on a phone · about 10 minutes"},
      "Open a new, empty spreadsheet in the Google Sheets or Excel app (both are free on Android and iPhone). Type this Fee status column, one value per cell:",
      {list:["A1: `Fee status`","A2: `Paid`","A3: `paid`","A4: `Paid` followed by one space","A5: `PAID`","A6: `Unpaid`","A7: `Paid`"]},
      "The space in A4 is easy to lose, because the keyboard’s word suggestions can replace it. To check it, type `=LEN(A4)` in an empty cell such as E1. LEN counts the characters in a cell (Lesson 2 shows more). Expected: **5**, the four letters and the space. If you see 4, type A4 again.",
      "In cell C1, type `=UNIQUE(A2:A7)` and press Enter (✓). Expected: **Google Sheets lists 5 values** (Paid, paid, Paid␣, PAID, Unpaid). **Excel lists 3** (Paid, Paid␣, Unpaid). In both, `Paid␣` has its own line, even though it looks like `Paid`. If your app shows `#NAME?`, do this task in Google Sheets instead.",
      {tip:"If your keyboard turns `paid` into `Paid` by itself, tap the word and choose the small-letter version, or undo the change. The phone keyboard’s automatic capitals are a common source of dirty data too."}
    ]},
    {h:"Fix, flag or leave: cleaning is not making things up", body:[
      "The Data Carpentry OpenRefine lesson uses a farm survey. In it, one village name is recorded as `49`. That is clearly wrong, but you can’t fix it by guessing. In the lesson, learners sort by GPS position and interview date. They find that the row is among interviews from one village (only that village was interviewed on that date). Only then do they correct it. The evidence justified the change.",
      {h:"Three choices"},
      "That gives three honest choices for each problem:",
      {table:[["Choice","When","Example"],
        ["Fix with a rule","The right value is certain, and you can write the rule down","Remove spaces at the ends; write every town in one agreed spelling"],
        ["Fix with evidence","Another source shows the true value","Village `49` corrected using GPS and interview date; a typo checked against the paper form"],
        ["Flag and leave","You can’t know the true value","Age 214: mark it as a problem, set it to missing in the clean copy, and note why"]]},
      "Never delete awkward rows without a note, or change values just because they are unusual. A volunteer aged 92 is unusual, not wrong. Removing real but surprising values makes results show what people expected instead of what is true.",
      {warn:"“Cleaning” that changes meaning is not cleaning. If you aren’t sure two values mean the same thing (`Kerrow` and `Kerrow North` may be two different places), ask someone who knows, or keep them separate."}
    ]},
    {h:"Keep raw data raw, and clean in order", body:[
      "Two habits make cleaning safe: never edit the original, and write down every step.",
      {fig:'<svg viewBox="0 0 340 380"><defs><marker id="t3u3a1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-lup" x="20" y="10" width="300" height="56" rx="8" stroke-width="2"/><text x="170" y="34" text-anchor="middle">Raw file (never edited)</text><text class="s" x="170" y="54" text-anchor="middle">volunteers_raw.csv, kept read-only</text><path class="d-ink" d="M170 66V96" stroke-width="2" marker-end="url(#t3u3a1)"/><text class="s" x="180" y="86">copy</text><rect class="d-soft" x="20" y="100" width="300" height="150" rx="8" stroke-width="2"/><text x="170" y="122" text-anchor="middle">Working copy</text><rect class="d-panel" x="36" y="134" width="268" height="30" rx="6"/><text x="170" y="154" text-anchor="middle">1. Trim spaces</text><rect class="d-panel" x="36" y="170" width="268" height="30" rx="6"/><text x="170" y="190" text-anchor="middle">2. One spelling per town</text><rect class="d-panel" x="36" y="206" width="268" height="30" rx="6"/><text x="170" y="226" text-anchor="middle">3. Remove duplicate people</text><path class="d-ink" d="M170 250V280" stroke-width="2" marker-end="url(#t3u3a1)"/><text class="s" x="180" y="270">export</text><rect class="d-sage" x="20" y="284" width="140" height="56" rx="8" stroke-width="2"/><text x="90" y="308" text-anchor="middle">Clean file</text><text class="s" x="90" y="326" text-anchor="middle">for analysis</text><rect class="d-gold" x="180" y="284" width="140" height="56" rx="8" stroke-width="2"/><text x="250" y="308" text-anchor="middle">Cleaning log</text><text class="s" x="250" y="326" text-anchor="middle">what, why, how many</text><text class="s" x="170" y="366" text-anchor="middle">Raw + log can always rebuild the clean file</text></svg>', alt:"A raw file at the top is copied into a working copy where three cleaning steps happen in order: trim spaces, one spelling per town, remove duplicate people. The working copy is exported to a clean file, and a cleaning log records each step. Raw file plus log can rebuild the clean file.", cap:"The raw file is never touched. Cleaning happens in a copy, and the log records each step so the clean file can be rebuilt or checked."},
      "[[raw-data|Raw data]] is data as it was first recorded. Keep the raw file untouched and work on a copy. If you find a mistake in your cleaning next month, the raw file plus your notes let you redo it properly. Unit 2 of this track explains this rule in detail ({{raw-data-raw}}). Lesson 10 of this unit shows what a good [[cleaning-script|cleaning log]] contains.",
      {h:"A steady order"},
      "Cleaning goes best in a steady order, from the big problems to the small ones:",
      {ol:[
        "**Look first.** Count the rows. For each important column, list the distinct values and note the blanks. Looking changes nothing, so it can come before the copy.",
        "**Make a copy** and keep the raw file untouched.",
        "**Fix the structure**: one value per cell, one row per record, one header row.",
        "**Fix spaces and capitals**, the easy, rule-based problems.",
        "**Make spellings the same**, checking each change.",
        "**Fix types**: make numbers real numbers, and decide what a missing value looks like ({{missing-values}}).",
        "**Find duplicates** and decide which to merge or remove.",
        "**Check again**: row counts, distinct values and totals, compared with what you expected.",
        "**Write down each step** as you go, not afterwards from memory."
      ]},
      "Spaces come before spelling because a hidden space makes `Kerrow␣` look like a separate value. Trim first, and many “spelling” problems disappear. Duplicates come late, because two rows only look the same once their values are written the same way.",
      {key:"Look, copy, clean in order, check, and write it down."}
    ]}
   ],
   try:[
    {id:"t3u3-l1-x1", after:0, type:"mcq", q:"Amara lists the distinct values of a Fee status column with a tool that compares exactly, character by character. The column holds `Paid`, `paid`, `Paid ` (space at the end), `PAID` and `Unpaid`. How many distinct values does the tool list?", options:[
      {t:"5", ok:true, why:"Right. Each different string of characters is a different value: case and the trailing space count, so the four versions of “paid” plus “Unpaid” make five."},
      {t:"2", why:"That’s how many *meanings* there are. An exact comparison checks characters, so the case differences and the space make separate values until you clean them."},
      {t:"3", why:"That’s what you’d get if capitals were ignored (as COUNTIF does) but the trailing space still counted. Her tool compares exactly, so case counts too. Only cleaning (trimming and choosing one case) brings “paid” down to one value."},
      {t:"4", why:"“Paid ” with a trailing space is a different value from “Paid” in an exact comparison, even though it looks the same on screen."}]},
    {id:"t3u3-l1-x2", after:2, type:"match", q:"Match each symptom in Kenji’s club spreadsheet to its most likely cause.", pairs:[
      ["SUM of the Hours column is lower than it should be","Some hours are stored as text, like `4 hrs`","SUM skips text. Cells such as `4 hrs` look like numbers to a person but are text to the spreadsheet."],
      ["A name appears as `JosÃ©`","The file was opened with the wrong setting for letters","That pattern (Ã plus another character) is a sign of broken letters: the file was read with the wrong rule for turning stored data into letters. Opening it again with the right setting fixes every name at once (Lesson 5 shows how)."],
      ["A lookup for `Kerrow` shows #N/A, though `Kerrow` is clearly in the list","A hidden space at the end of one of the values","Invisible spaces make two values different. TRIM fixes it."],
      ["The club appears to have 212 members, but the treasurer knows it has about 190","Some people are listed more than once","Duplicates inflate counts. Look for the same person on several rows."]]},
    {id:"t3u3-l1-x5", after:2, type:"spot", q:"Mei received this sign-up list. Tap the entries that need cleaning before she can count volunteers by town or total their hours.", ask:"needs cleaning", mono:true, parts:[
      "Name | Town | Hours\n",{t:"Mei Tanaka | Port Ellis | 4", flag:false, why:"One value per cell, the town in the agreed spelling, a number for hours: fine."},"\n",{t:"Sione Fifita | port ellis | 3", flag:true, why:"Lowercase “port ellis” would count as a different town from “Port Ellis”."},"\n",{t:"Hana Kim | Kerrow | 2", flag:false, why:"Clean: agreed spelling, numeric hours."},"\n",{t:"Dmitri Orlov | Kerrow | 4 hrs", flag:true, why:"“4 hrs” is text, so SUM would skip it. Store 4 and put the unit in the column name."},"\n",{t:"Priya Nair | Pt. Ellis | 5", flag:true, why:"“Pt. Ellis” is another spelling of Port Ellis and would be counted separately."},"\n",{t:"Tomás Reyes | Kerrow | 1", flag:false, why:"Clean."}]},
    {id:"t3u3-l1-x3", after:4, type:"sort", q:"Lucía is cleaning a survey. For each problem, should she fix it with a written rule, or flag it and check the source first?", buckets:["Fix with a rule","Flag and check first"], items:[
      {t:"`Kerrow ` with a space at the end", b:0, why:"Spaces at the ends never carry meaning in a town name. “Trim leading and trailing spaces” is a safe, written rule."},
      {t:"`PORT ELLIS` in capitals among `Port Ellis` entries", b:0, why:"Same letters, different case. Choosing one agreed form is a rule you can record."},
      {t:"An age of 214", b:1, why:"It’s impossible, but you can’t know the real age. Flag it, set it to missing in the clean copy, and note why; check the paper form if there is one."},
      {t:"`Kerrow North` next to `Kerrow`", b:1, why:"These might be two different places. Merging them could be wrong; ask someone who knows the area."},
      {t:"A blank, `n/a` and `-` all meaning “no phone number”", b:0, why:"Once you’ve confirmed they all mean “not given”, recording them one way (for example, an empty cell) is a clear rule."},
      {t:"Two rows for “Ana Silva” with different email addresses", b:1, why:"They could be one person with two emails or two different people. Check more fields before merging."}]},
    {id:"t3u3-l1-x4", after:4, type:"mcq", q:"A farm survey has a village column with the value `49` in one row. What is the best next step?", options:[
      {t:"Look for evidence in other columns before changing it", ok:true, why:"Right. Check columns such as GPS position or interview date. This is what the Data Carpentry lesson does: the row sits among interviews from one village, so the correction is justified and can be recorded."},
      {t:"Change it to the most common village name in the column", why:"That is a guess. The most common value is not evidence about this row."},
      {t:"Delete the row", why:"The rest of the row may be perfectly good data. Deleting it loses information and can bias results."},
      {t:"Leave it and say nothing", why:"Leaving it unexplained means anyone counting by village gets a fake village called 49. If you can’t fix it, at least flag it and note it in the log."}]},
    {id:"t3u3-l1-x8", after:4, type:"explain", q:"A volunteer list contains one person aged 214 and another aged 92. Explain how you would treat each value, and why cleaning must never change values just because they look unusual.", model:"Age 214 is impossible, but I can’t know the true age. Unless the paper form or another source shows it, I’d flag it, set it to missing in the clean copy and note why. Age 92 is unusual but possible, so it stays. Deleting or “fixing” values just because they surprise you makes the data say what you expected rather than what is true. Every change needs a written rule or evidence, recorded in the cleaning log.", points:["Flags 214 and sets it to missing, or fixes it only with evidence", "Keeps 92 because it is unusual but possible", "Explains that changing surprising values biases the results", "Says each change needs a rule or evidence, written down"]},
    {id:"t3u3-l1-x6", after:5, type:"order", q:"Put Oluwaseun’s cleaning steps in a sensible order.", items:[
      {t:"Look at the distinct values and counts in each column", why:"Looking first shows what needs fixing and gives “before” numbers to compare with."},
      {t:"Make a working copy and keep the raw file untouched", why:"Before any change, protect the original."},
      {t:"Trim spaces and standardize case", why:"Easy rule-based fixes first; they make many “different” values identical."},
      {t:"Standardize spellings, reviewing each change", why:"Now the remaining variants are real spelling differences, which need judgment."},
      {t:"Find and resolve duplicate records", why:"Duplicates are easiest to see once values are written the same way."},
      {t:"Check counts against the “before” numbers and finish the log", why:"Checking last confirms nothing was lost by accident."}]},
   ],
   apply:{intro:"Look at a real or invented dataset with fresh eyes. Any spreadsheet works: a club list, household spending, a class register, or the food bank list from this lesson typed into a sheet.", tasks:[
     {t:"List the distinct values in one text column (works on a phone, about 10 minutes)", how:["Open the sheet and pick a column of words, such as Town, Category or Status.","In an empty cell to the right, type `=UNIQUE(` then the column’s range, such as `B2:B40`, then `)`. Press Enter.","Read the list. Note every pair of values that look like the same thing written differently, and any value with a hidden space (it looks like another value but has its own line).","Numbers app, or no UNIQUE in your app: sort the column from A to Z and read down it instead."], write:"Which values look like the same thing written differently?"},
     {t:"Write a “fix, flag or leave” list (works anywhere, about 10 minutes)", how:["For each problem you found, write one line. Say what the problem is and how many rows it affects. Then say whether you would fix it with a rule, fix it with evidence, or flag it.","For each “fix with a rule”, write the rule in one sentence. For example: “Write every town with a capital first letter and no spaces at the ends.”"], write:"Your problem list and rules"}
   ], proof:"A list of the distinct values in one column, and a short list of its problems, each marked fix with a rule, fix with evidence, or flag, with the rule written out."},
   read:[{book:"dcss", where:"OpenRefine for Social Science Data → “Introduction” (why record every step, and working on a copy), then “Working with OpenRefine” → “Using Facets” → “Finding (potential) errors”", note:"The `49` village example is in “Filtering and Sorting with OpenRefine”, in the exercise “Finding village 49”."}]
  },

  /* ===================== LESSON 2 · Hidden spaces and invisible characters ===================== */
  {id:"t3u3-l2", title:"Hidden spaces and invisible characters", minutes:86,
   hook:{q:"Cell A2 shows `Port Ellis`. `=LEN(A2)` counts the characters in a cell, and it gives 12. How many characters can you not see?", options:["0","1","2","10"], answer:2, reveal:"**2.** `Port Ellis` has 10 characters: 9 letters and the space between the words. LEN says 12, so 2 more characters are hiding, usually spaces at the start or end. This lesson shows how to find hidden characters like these and remove them, without touching the original data."},
   goals:[
     "Clean in a helper column, so the raw column stays as it was",
     "Count hidden spaces with LEN and TRIM",
     "Remove non-breaking spaces with SUBSTITUTE, and line breaks without gluing words together",
     "Turn finished formulas into plain values with paste values"
   ],
   learn:[
    {h:"Clean beside, not on top: helper columns", body:[
      {lead:"In a spreadsheet, the safest way to clean is to put a formula in a new column next to the messy one. The original stays, and the cleaned version appears beside it."},
      "**Time for this lesson:** about 20 minutes of reading and about 66 minutes of practice. The practice is five Your turn tasks, the Try questions, the check questions and a short Apply task. Everything **works on a phone**, in the Formula Lab and the Google Sheets or Excel app. Typing formulas on a phone takes longer than you expect, so take your time.",
      "Say column A holds town names typed by volunteers. In B2 you type `=TRIM(A2)` and fill it down. **TRIM** removes spaces at the start and end of a text, and turns runs of spaces in the middle into one space. Column B now shows a cleaned town for every row, and column A is unchanged. This extra column is a [[helper-column]].",
      {fig:'<svg viewBox="0 0 340 330"><defs><marker id="t3u3a2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><text x="90" y="22" text-anchor="middle">A: Town (raw)</text><text x="250" y="22" text-anchor="middle">B: Town (clean)</text><rect class="d-lup" x="20" y="32" width="140" height="30"/><text x="30" y="52">␣port ellis</text><rect class="d-lup" x="20" y="62" width="140" height="30"/><text x="30" y="82">PORT ELLIS␣</text><rect class="d-lup" x="20" y="92" width="140" height="30"/><text x="30" y="112">kerrow</text><rect class="d-sage" x="180" y="32" width="140" height="30"/><text x="190" y="52">Port Ellis</text><rect class="d-sage" x="180" y="62" width="140" height="30"/><text x="190" y="82">Port Ellis</text><rect class="d-sage" x="180" y="92" width="140" height="30"/><text x="190" y="112">Kerrow</text><text class="s" x="250" y="142" text-anchor="middle">B2: =PROPER(TRIM(A2))</text><path class="d-ink" d="M170 156V186" stroke-width="2" marker-end="url(#t3u3a2)"/><rect class="d-soft" x="20" y="190" width="300" height="56" rx="8" stroke-width="2"/><text x="170" y="214" text-anchor="middle">Check: compare A and B row by row</text><text class="s" x="170" y="234" text-anchor="middle">look at the distinct values in B</text><path class="d-ink" d="M170 246V276" stroke-width="2" marker-end="url(#t3u3a2)"/><rect class="d-gold" x="20" y="280" width="300" height="44" rx="8" stroke-width="2"/><text x="170" y="307" text-anchor="middle">Copy B, paste values only</text></svg>', alt:"Column A holds three raw town values with stray spaces and mixed case. Column B uses the formula =PROPER(TRIM(A2)) to show Port Ellis, Port Ellis and Kerrow. Arrows lead to checking the two columns, then copying column B and pasting values only.", cap:"Clean in a helper column, check, then paste values. The raw column (or a raw copy of the sheet) stays as evidence."},
      "A helper column lets you compare the raw value and the cleaned value row by row. If a formula gets something wrong, you see it at once, and nothing is lost. The picture shows two more steps you will learn in this unit: PROPER, which fixes capitals (Lesson 3), and paste values, at the end of this lesson."
    ]},
    {h:"Counting hidden spaces with LEN", body:[
      "Spaces at the end of a cell are invisible. **LEN** makes them visible as a number: `LEN(text)` counts the characters in a text, and spaces count too. `=LEN(\"Kerrow\")` gives 6, and `=LEN(\"Kerrow \")` gives 7.",
      "So compare the length before and after TRIM. If the numbers differ, the cell has extra spaces:",
      {ex:"A2: ␣␣Port␣␣Ellis␣        (14 characters)\n=TRIM(A2)                →  Port Ellis\n=LEN(TRIM(A2))           →  10\n=LEN(A2)-LEN(TRIM(A2))   →  4 extra spaces", label:"Worked example: counting hidden spaces", mono:true},
      "Read the last formula from the inside out. `TRIM(A2)` cleans the text. `LEN(TRIM(A2))` counts the cleaned text: 10. `LEN(A2)` counts the original: 14. The minus sign gives the difference: 4 spaces that TRIM removes (2 at the start, 1 extra in the middle, 1 at the end).",
      {warn:"Phone keyboards often turn two spaces in a row into a period and a space. For this lesson, switch that off. **Gboard (most Android phones):** tap ⚙ on the keyboard → **Text correction** → turn off **Double-space period**. **iPhone:** **Settings → General → Keyboard** → turn off **“.” Shortcut**. **Samsung Keyboard:** look in the keyboard’s settings for a similar switch; the name varies. Switch it back on later if you like it. **iPhone, one more setting:** formulas need straight quotes (`\"`). If a formula with quotes shows an error in the Sheets or Excel app, the keyboard may have typed curly ones (“ ”). Turn off **Settings → General → Keyboard → Smart Punctuation**."},
      {h:"Your turn 1 · works on a phone · about 10 minutes"},
      "Open the Formula Lab’s practice sheet (link below). If it isn’t empty, tap **Clear the sheet** twice. Type these four values, with the spaces exactly as described. Tap **Enter** after each cell; the cell below is selected for you.",
      {ol:["A1: `Kerrow`","A2: `Kerrow` followed by one space","A3: two spaces, then `Port`, two spaces, `Ellis`, and one space at the end","A4: `Port Ellis`"]},
      "Tap B1, type `=LEN(A1)` and tap **Enter**. Tap B1 again and tap **Copy down ↓** three times, so the formula fills B2:B4. Expected in B1:B4: **6, 7, 14, 10**. Then tap C1, type `=LEN(A1)-LEN(TRIM(A1))`, tap **Enter**, and copy it down to C4 the same way. Expected in C1:C4: **0, 1, 4, 0**, the extra spaces in each cell. Last, tap D3 and type `=TRIM(A3)`. Expected: **Port Ellis**.",
      {lab:"practice", t:"Your turn 1: count hidden spaces with LEN (practice sheet)"},
      "If B3 doesn’t show 14, look at A3: a period has probably appeared where you typed two spaces. Tap A3, fix it with ⌫, type the spaces again and tap **Enter**. Use your browser’s **Back** button to return here.",
      {h:"Your turn 2 · works on a phone · about 4 minutes"},
      "Open the “Fix: #N/A from hidden spaces” challenge (link below). Cell E2 looks like `Coffee`, but it was pasted from an email, so it has hidden spaces like A3 in Your turn 1. (The same challenge is also in Digital Foundations Unit 9.) The lookup in E3 gives `#N/A`, as the text above the grid says. (E3 shows **?** until you tap **Check**.) The **fx** box already holds the broken lookup, `=XLOOKUP(E2,A2:A5,B2:B5)`. Delete everything in the box first. Then type `=XLOOKUP(TRIM(E2),A2:A5,B2:B5)` and tap **Check**. (Or just add `TRIM(` before `E2` and `)` after it.) Expected: **2.80** and a green ✓. TRIM cleaned the value before the lookup used it.",
      {lab:"fx-trim", t:"Your turn 2: fix the lookup with TRIM"}
    ]},
    {h:"Your practice sheet", body:[
      "Now clean a small list in a real spreadsheet. You will keep adding to this sheet in the next two lessons, so give it a clear name, such as **Cleaning practice**.",
      {h:"Your turn 3 · works on a phone · about 12 minutes"},
      "In the Google Sheets or Excel app, make a new spreadsheet. Type these values in column A, one per cell. Type real spaces where you see ␣ (with the double-space shortcut switched off):",
      {list:["A1: `Town (raw)`","A2: `␣port ellis` (one space first)","A3: `PORT ELLIS␣` (one space at the end)","A4: `Kerrow`","A5: `kerrow␣␣` (two spaces at the end)","A6: `Pt. Ellis`","A7: `Port␣␣Ellis` (two spaces in the middle)"]},
      "In B1 type `Spaces`. In B2 type `=LEN(A2)-LEN(TRIM(A2))`. Then copy B2 down to B7: tap and hold B2 and choose **Copy**. Select B3 to B7: tap B3, then drag the blue dot at the corner of the cell down to B7 (in the Excel app, drag the round handle). Then tap and hold and choose **Paste**. The formula changes to match each row (B3 uses A3, and so on). In C1 type `Town (trimmed)`, and in C2 type `=TRIM(A2)`. Copy it down to C7 in the same way.",
      {ex:"Row   B (Spaces)   C (Town, trimmed)\n2     1            port ellis\n3     1            PORT ELLIS\n4     0            Kerrow\n5     2            kerrow\n6     0            Pt. Ellis\n7     1            Port Ellis", label:"Expected result", mono:true},
      "If a row shows 0 where you expected 1 or 2, the app or the keyboard dropped the space as you typed. Retype the cell, check it with `=LEN(A2)`, and carry on. If your keyboard turned `port` into `Port`, that’s fine: the next lesson fixes capitals anyway."
    ]},
    {h:"The space TRIM can’t see: non-breaking spaces", body:[
      "Text copied from web pages often contains a [[non-breaking-space|non-breaking space]]. It is a different character that looks exactly like a space. Web pages use it to keep two words on the same line.",
      "Every character has a number, its **character code**. An ordinary space is code 32. A non-breaking space is code 160. Microsoft’s help says Excel’s TRIM removes only code 32, so code 160 stays. Other apps may differ, so test your own app with LEN.",
      "To fix it, you need two new tools:",
      {list:[
        "`UNICHAR(160)` gives the character with code 160. It works in Excel, Google Sheets and LibreOffice Calc.",
        "`SUBSTITUTE(text, old, new)` replaces every `old` in the text with `new`. `=SUBSTITUTE(\"Pt. Ellis\", \"Pt.\", \"Port\")` gives `Port Ellis`."
      ]},
      "Together they turn every non-breaking space into an ordinary space. Then TRIM can do its job:",
      {ex:"=TRIM(SUBSTITUTE(A2, UNICHAR(160), \" \"))", label:"Catch non-breaking spaces (Excel, Google Sheets, LibreOffice Calc)", mono:true},
      "Read it from the inside out: `SUBSTITUTE` swaps code 160 for `\" \"` (an ordinary space in quotes), then `TRIM` removes the spaces at the ends.",
      {h:"Your turn 4 · works on a phone · about 8 minutes"},
      "In your practice sheet, use empty cells away from your columns, such as J1 to J3. `&` joins two texts into one, so `\"Kerrow\"&UNICHAR(160)` makes `Kerrow` followed by a non-breaking space. Type:",
      {ol:[
        "`=LEN(\"Kerrow\"&UNICHAR(160))`. Expected: **7**.",
        "`=LEN(TRIM(\"Kerrow\"&UNICHAR(160)))`. Write down what you get. **7** means your app’s TRIM left the non-breaking space, as Excel’s does. **6** means your app’s TRIM removes it.",
        "`=LEN(TRIM(SUBSTITUTE(\"Kerrow\"&UNICHAR(160), UNICHAR(160), \" \")))`. Expected: **6** in every app."
      ]}
    ]},
    {h:"Line breaks inside a cell: CLEAN and SUBSTITUTE", body:[
      "A cell can also hold a **line break**, a hidden character that starts a new line inside the cell. People add one with a key combination while typing. It is [[kbd:Alt]] + [[kbd:Enter]] in Excel on Windows, [[kbd:Option]] + [[kbd:Return]] in Excel on a Mac (in some versions [[kbd:Control]] + [[kbd:Option]] + [[kbd:Return]]), and [[kbd:Ctrl]] + [[kbd:Enter]] in Google Sheets and LibreOffice Calc. Line breaks also arrive in data copied from forms and emails. A line break is character code 10, so `CHAR(10)` produces it in a formula.",
      "**CLEAN** removes non-printing characters, such as the line break. But it removes the line break without putting anything in its place. So `Port⏎Ellis` (⏎ marks the line break) becomes `PortEllis`, a new wrong spelling. To keep the words apart, swap the line break for a space instead:",
      {ex:"A2: Port⏎Ellis\n=CLEAN(A2)                            →  PortEllis   (glued)\n=TRIM(SUBSTITUTE(A2, CHAR(10), \" \"))  →  Port Ellis  (kept apart)", label:"Worked example: removing a line break", mono:true},
      {h:"Your turn 5 · works on a phone · about 5 minutes"},
      "In two more empty cells of your practice sheet, such as J4 and J5, type `=CLEAN(\"Port\"&CHAR(10)&\"Ellis\")` and `=SUBSTITUTE(\"Port\"&CHAR(10)&\"Ellis\", CHAR(10), \" \")`. Expected: **PortEllis** in the first cell and **Port Ellis** in the second."
    ]},
    {h:"Freeze the result: paste values", body:[
      "Your trimmed column still depends on column A: delete column A, and the formulas break with an error. When you’re happy with a cleaned column, turn its formulas into plain values. Copy the column, then paste **values only** into a new column:",
      {table:[["App","Paste values"],["Excel (computer)","**Home → Paste → Paste Values**"],["Google Sheets (computer)","Right-click → **Paste special → Values only**"],["LibreOffice Calc","**Edit → Paste Special → Paste Only Text**"],["Numbers","**Edit → Paste Formula Results**"],["Google Sheets app (Android, iPhone)","Copy the cells. Tap the first cell where you paste, tap it again, and choose **Paste special → Paste values only**"],["Excel app","Copy the cells, tap and hold where you paste, and look for **Paste Values** among the paste options. The names vary between app versions"]]},
      "Keep the raw column, or a copy of the whole raw sheet, so you can always check what changed.",
      {tip:"Some apps also have one-tap tools that clean in place, such as Google Sheets’ **Data → Data cleanup → Trim whitespace** on a computer. They are quick, but they overwrite the original. Use them on a copy of the sheet."},
      {key:"Clean in a helper column, check it with LEN, then paste values. The raw column stays as evidence."}
    ]}
   ],
   try:[
    {id:"t3u3-l2-x1", after:1, type:"number", q:"Cell A2 contains `␣␣Port␣␣Ellis␣` (two spaces, Port, two spaces, Ellis, one space), which is 14 characters. How many characters does `=TRIM(A2)` remove?", answer:4, tol:0, unit:"characters", why:"TRIM removes the 2 leading spaces and the 1 trailing space, and squeezes the double space in the middle to a single one (removing 1 more): 2 + 1 + 1 = 4. The result, “Port Ellis”, has 10 characters.", wrongs:[{v:3, tol:0, why:"That counts only the spaces at the ends. TRIM also reduces runs of spaces between words to one, which removes one more."},{v:5, tol:0, why:"That would remove every space, including the one between Port and Ellis. TRIM keeps single spaces between words."},{v:10, tol:0, why:"10 is the length of the result, not the number removed: 14 − 10 = 4."}]},
    {id:"t3u3-l2-x8", after:3, type:"number", q:"In Excel, cell A2 holds `Kerrow` followed by one non-breaking space (code 160). What does `=LEN(TRIM(A2))` give?", answer:7, tol:0, unit:"characters", why:"Excel’s TRIM removes only the ordinary space (code 32). The non-breaking space stays, so the length is still 6 letters + 1 = 7. To remove it, use `=TRIM(SUBSTITUTE(A2, UNICHAR(160), \" \"))`, which gives a length of 6.", wrongs:[{v:6, tol:0, why:"That would be right if TRIM removed the non-breaking space. Excel’s TRIM doesn’t: it removes only code 32. Swap code 160 for a normal space with SUBSTITUTE first."},{v:8, tol:0, why:"`Kerrow` has 6 letters and there is one hidden character: 7. TRIM never adds characters."}]},
    {id:"t3u3-l2-x2", after:3, type:"mcq", q:"Priya pasted product names from a supplier’s web page into Excel. `=LEN(A2)` is 12 and `=LEN(TRIM(A2))` is still 12, yet there seems to be a space at the end. What should she try?", options:[
      {t:"`=TRIM(SUBSTITUTE(A2, UNICHAR(160), \" \"))`", ok:true, why:"Right. Text from web pages often contains non-breaking spaces (character 160), which Excel’s TRIM doesn’t remove. Turning them into ordinary spaces first lets TRIM do its job."},
      {t:"`=CLEAN(A2)`", why:"CLEAN removes control characters (codes 0–31), such as line breaks. A non-breaking space is code 160, so CLEAN leaves it."},
      {t:"`=PROPER(A2)`", why:"PROPER only changes letter case; it doesn’t touch spaces."},
      {t:"Format the cell as Text", why:"Formatting changes how a value is displayed or entered, not the characters it already contains."}]},
    {id:"t3u3-l2-x9", after:4, type:"mcq", q:"Cell A2 holds `Kerrow`, a line break, then `North`. What does `=CLEAN(A2)` give?", options:[
      {t:"`KerrowNorth`", ok:true, why:"Right. CLEAN deletes the line break and puts nothing in its place, so the two words are glued together. `=TRIM(SUBSTITUTE(A2, CHAR(10), \" \"))` keeps them apart."},
      {t:"`Kerrow North`", why:"That is what you get when you swap the line break for a space with SUBSTITUTE. CLEAN only deletes it."},
      {t:"`Kerrow` (the part after the line break is deleted)", why:"CLEAN removes only the hidden character. All the letters stay."},
      {t:"An error, because CLEAN can’t handle line breaks", why:"Removing line breaks and other non-printing characters is what CLEAN is for. The problem is what it leaves behind."}]},
    {id:"t3u3-l2-x7", after:5, type:"explain", q:"Explain why it is safer to clean a messy Town column with `=PROPER(TRIM(A2))` in a new helper column. Compare this with a one-click tool that cleans the column in place.", model:"The helper column leaves the original values untouched in column A, with the cleaned version right beside them. You can compare the two row by row and catch anything the formula got wrong, such as a name PROPER capitalized badly. Only when you’re happy do you copy the results and paste them as values. A one-click tool overwrites the original, so mistakes are harder to spot and to undo; if you use one, run it on a copy of the sheet.", points:["Says the original column stays unchanged", "Says you can compare raw and cleaned values side by side", "Mentions pasting values only once the result is checked", "Notes that in-place tools overwrite the original, so use them on a copy"]},
   ],
   apply:{intro:"Use a real column of text, or the Town column in your Cleaning practice sheet.", tasks:[
     {t:"Find the hidden spaces in a real column (works on a phone, about 10 minutes)", how:["Pick a text column that came from other people: a sign-up list, a contacts export or a downloaded table.","In a new column next to it, type `=LEN(A2)-LEN(TRIM(A2))` (change A to your column’s letter) and copy it down.","Count the rows that show a number above 0. Those cells have extra spaces.","In the next column, type `=TRIM(A2)` and copy it down. Compare the two columns row by row."], write:"How many cells had extra spaces? Did any cell still look wrong after TRIM?"},
     {t:"Freeze the trimmed column (works on a phone in the Google Sheets app, about 5 minutes)", how:["**Phone (Google Sheets app):** select the column of TRIM formulas: tap the first cell, then drag the blue dot at its corner down to the last one. Tap the selection and choose **Copy**.","Tap the first cell of an empty column, tap it again, and choose **Paste special → Paste values only**.","Tap a pasted cell: the bar at the top now shows plain text, not a formula that starts with `=`.","**On a computer:** follow the next steps for your app (choose it with the app buttons above)."], app:{
       ms:["Select the column of TRIM formulas and copy it ([[kbd:Ctrl]] + [[kbd:C]]).","Click the first cell of an empty column and choose **Home → Paste → Paste Values**.","Click a pasted cell: the formula bar now shows plain text, not a formula."],
       google:["Select the column of TRIM formulas and copy it.","Right-click the first cell of an empty column and choose **Paste special → Values only**.","Click a pasted cell: the formula bar now shows plain text."],
       libre:["Select the column of TRIM formulas and copy it.","Click the first cell of an empty column and choose **Edit → Paste Special → Paste Only Text**.","Click a pasted cell to check that it holds text, not a formula."],
       apple:["Select the column of TRIM formulas and copy it.","Select the first cell of an empty column and choose **Edit → Paste Formula Results**.","Click a pasted cell to check that it holds text, not a formula."]},
      write:"Does the pasted column still change if you edit a raw cell? (It shouldn’t.)"}
   ], proof:"A column whose hidden spaces you counted with LEN, a trimmed helper column, and a frozen copy of it made with paste values."},
   read:[{book:"dcss", where:"OpenRefine for Social Science Data → “Working with OpenRefine” → “Trim Leading and Trailing Whitespace”", note:"Background reading: the same whitespace problem, met in OpenRefine (Lessons 5 to 8 of this unit)."}]
  },

  /* ===================== LESSON 3 · Capitals and find and replace (new id l6) ===================== */
  {id:"t3u3-l6", title:"Capitals, and replacing text safely", minutes:72,
   hook:{q:"`PROPER` gives each word a capital first letter. What does `=PROPER(\"mcdonald\")` give?", options:["McDonald","Mcdonald","MCDONALD","mcdonald"], answer:1, reveal:"**Mcdonald.** PROPER follows one simple rule: a capital at the start of each word, and small letters for the rest. It can’t know that a family writes McDonald. Functions like this are fast and safe for categories such as towns, but names need a person’s check. This lesson covers capitals, and how to replace text without damaging other values."},
   goals:[
     "Put text in one agreed case with UPPER, LOWER and PROPER",
     "Explain when PROPER gets names wrong, and check its results",
     "Use find and replace with settings that protect other values",
     "Replace text in a helper column with SUBSTITUTE, and check the result with UNIQUE"
   ],
   learn:[
    {h:"Changing case: UPPER, LOWER and PROPER", body:[
      {lead:"Capitals are the easiest dirt to fix, because the rule is simple: choose one way of writing each value, and apply it to every row."},
      "Three functions change letter case. Each takes one text and gives back a new one:",
      {table:[["Formula","Result","What it does"],["`=UPPER(\"port ellis\")`","PORT ELLIS","Every letter a capital"],["`=LOWER(\"PORT ELLIS\")`","port ellis","Every letter small"],["`=PROPER(\"pORT eLLIS\")`","Port Ellis","A capital at the start of each word, the rest small"]]},
      "**Time for this lesson:** about 15 minutes of reading and about 57 minutes of practice. The practice is three Your turn tasks, the Try questions, the check questions and an Apply task. Everything **works on a phone**.",
      "They combine with TRIM from the last lesson. `=PROPER(TRIM(A2))` removes the extra spaces first, then fixes the capitals. Read it from the inside out, as before.",
      "LibreOffice Calc can also change case with a menu: select the cells and choose **Format → Text → UPPERCASE** (or lowercase). A menu command like this changes the selected cells themselves, as the one-tap trim tool in the last lesson does. The original text is gone, so use it only on a copy. A formula leaves the original where it is and puts the result in another cell.",
      "For **categories**, such as towns, teams or yes/no answers, choosing one case is a safe rule. COUNTIF already ignores capitals, but other tools, such as Google Sheets’ UNIQUE, don’t. So `Kerrow` and `KERROW` can still appear as two groups in a list or a chart.",
      {h:"Your turn 1 · works on a phone · about 8 minutes"},
      "Open the Formula Lab’s practice sheet (link below). If it isn’t empty, tap **Clear the sheet** twice. In A1:A4 type `port ellis`, then two spaces followed by `PORT ELLIS`, then `KERROW` and `Kerrow`. Tap **Enter** after each. (Keep the double-space shortcut switched off, as in the last lesson.)",
      "Tap B1, type `=PROPER(TRIM(A1))` and tap **Enter**. Tap B1 again and tap **Copy down ↓** three times. Expected in B1:B4: **Port Ellis**, **Port Ellis**, **Kerrow**, **Kerrow**. Four spellings are now two values. Then type these in C1, C2 and C3, and tap **Enter** after each:",
      {ol:["`=UPPER(A1)`. Expected: **PORT ELLIS**.","`=EXACT(A3,A4)`. Expected: **FALSE**. EXACT compares every character, so `KERROW` and `Kerrow` differ.","`=EXACT(B3,B4)`. Expected: **TRUE**. After PROPER they are the same text."]},
      {lab:"practice", t:"Your turn 1: trim and fix capitals (practice sheet)"},
      "Use your browser’s **Back** button to return here."
    ]},
    {h:"When PROPER gets names wrong", body:[
      "For **people’s names**, PROPER can make things worse. Microsoft documents its rule: a capital for the first letter, and for any letter that comes after a character that isn’t a letter. Every other letter becomes small. So:",
      {table:[["Typed","PROPER gives","Problem?"],["o'neill","O'Neill","Fine"],["ana-maría lópez","Ana-María López","Fine"],["women's shelter","Women'S Shelter","A capital after the apostrophe"],["mcdonald","Mcdonald","The family may write McDonald"],["van der berg","Van Der Berg","Many families write van der Berg"],["2nd street","2Nd Street","A capital after the digit"]]},
      "Names follow rules that a function can’t know. When names arrive in all capitals, PROPER gets most of them right, but check every result. Where possible, ask people how they write their own names. Never “correct” a name someone typed carefully.",
      {h:"Your turn 2 · works on a phone · about 8 minutes"},
      "In your Cleaning practice sheet, add a new sheet (tap **+** at the bottom). In A1 to A4, type `mcdonald`, `o'neill`, `women's shelter` and `van der berg`. Use the straight apostrophe from your keyboard. In B1, type `=PROPER(A1)` and copy it down to B4.",
      "Expected in Excel: **Mcdonald**, **O'Neill**, **Women'S Shelter**, **Van Der Berg**. Other apps usually give the same. If your app gives something different for one of them, write down which: it shows why you check PROPER’s results by eye."
    ]},
    {h:"Find and replace, carefully", body:[
      "**Find and replace** is the fastest way to change one spelling everywhere. On a computer, most apps open it with [[kbd:Ctrl]] + [[kbd:H]] (on a Mac, use the **Edit** menu). In the Google Sheets phone app it is in the **⋮** menu. It is also the easiest way to damage data, because it changes text **inside** other values too.",
      {ex:"Goal: change the short form St to Street.\nReplace St → Street, Match case off:\nHigh St       →  High Street      (wanted)\nStella Road   →  Streetella Road  (damage!)\nWest Lane     →  WeStreet Lane    (damage!)", label:"Worked example: a replacement that goes too far", mono:true},
      "Three settings make replacements safer:",
      {list:[
        "**Search only the column you mean.** Select it first. In Google Sheets, set Search to “Specific range”. In LibreOffice Calc, check “Current selection only”.",
        "**Match the whole cell** when the whole value is what you’re replacing, such as a Status column where a cell holds only `Y`. The option is called “Match entire cell contents” in Excel and Google Sheets, and “Entire cells” in LibreOffice Calc.",
        "**Match case** when capitals matter. With it on, `St` no longer matches the `st` inside `West`."
      ]},
      "Even with these settings, `Stella Road` still contains `St` with a capital S. So before you replace, use **Find** to look at every matching cell. If any of them shouldn’t change, make the search more exact first, for example `␣St` at the end of the text."
    ]},
    {h:"Safer: replace in a helper column", body:[
      "For anything more than a quick one-off, use SUBSTITUTE in a helper column instead. You met it in the last lesson: `SUBSTITUTE(text, old, new)`. The difference from find and replace is that you can see every result before you keep it.",
      "Write down your **agreed spellings** first: a short list of each wrong form and the form that replaces it, such as `Pt. Ellis` → `Port Ellis`. That list becomes part of your cleaning notes.",
      {h:"Your turn 3 · works on a phone · about 12 minutes"},
      "Go back to the first sheet of your Cleaning practice spreadsheet, where column C holds the trimmed towns from the last lesson. Then:",
      {ol:[
        "In D1 type `Town (case)`. In D2 type `=PROPER(C2)` and copy it down to D7.",
        "In E1 type `Town (clean)`. In E2 type `=SUBSTITUTE(D2, \"Pt. Ellis\", \"Port Ellis\")` and copy it down to E7.",
        "In G1 type `=UNIQUE(E2:E7)`."
      ]},
      "Expected: column D shows **Port Ellis**, **Port Ellis**, **Kerrow**, **Kerrow**, **Pt. Ellis**, **Port Ellis**. Column E is the same, but row 6 now says **Port Ellis**. UNIQUE lists exactly **two towns: Port Ellis and Kerrow**. Six messy values became two clean ones, and column A is unchanged.",
      {key:"Choose one form, write it down, apply it in a helper column, and check the result with UNIQUE."}
    ]}
   ],
   try:[
    {id:"t3u3-l6-x1", after:0, type:"match", q:"Match each formula to what it gives.", pairs:[
      ["`=UPPER(\"kerrow\")`","KERROW","UPPER makes every letter a capital."],
      ["`=LOWER(\"PORT ELLIS\")`","port ellis","LOWER makes every letter small."],
      ["`=PROPER(\"pORT eLLIS\")`","Port Ellis","PROPER gives each word a capital first letter and makes the rest small."],
      ["`=LOWER(TRIM(\"  Kerrow \"))`","kerrow (with no spaces)","TRIM runs first and removes the spaces, then LOWER makes the letters small."]]},
    {id:"t3u3-l2-x3", after:1, type:"mcq", q:"Oluwaseun’s membership list has names typed in capitals, such as `MCKENZIE` and `VAN DER BERG`. He wants to apply `=PROPER(A2)` to every name. What’s the best advice?", options:[
      {t:"It will fix most names, but check the results", ok:true, why:"Right. It gives “Mckenzie” and “Van Der Berg”, which may not be how those families write their names. PROPER follows a simple rule (capital after any non-letter, small letters elsewhere), but names have their own conventions. Review the results, and ask people where it matters."},
      {t:"PROPER is always correct for names, so apply it everywhere", why:"PROPER can’t know that a family writes McKenzie or van der Berg; it makes those Mckenzie and Van Der Berg."},
      {t:"Use UPPER instead, because capitals are always correct", why:"Leaving names in capitals avoids errors but doesn’t solve the readability problem; and it’s a choice, not a correction."},
      {t:"PROPER will delete the spaces in VAN DER BERG", why:"PROPER doesn’t remove spaces; it only changes letter case."}]},
    {id:"t3u3-l2-x4", after:2, type:"spot", q:"Hana plans to replace every `Rd` with `Road` across her whole address sheet, with “Match case” off and “Match entire cell contents” off. Which of these cells would be changed wrongly?", ask:"would be damaged", mono:true, parts:[
      {t:"12 Mill Rd", flag:false, why:"This is the change Hana wants: “12 Mill Road”."},"\n",{t:"Ford Close", flag:true, why:"“Ford” contains “rd”. With case ignored it becomes “FoRoad Close”."},"\n",{t:"7 Hill Street", flag:false, why:"No “rd” anywhere in it, so it stays as it is."},"\n",{t:"Birdsong Lane", flag:true, why:"“Birdsong” contains “rd”, so it would become “BiRoadsong Lane”."},"\n",{t:"4 Station Rd", flag:false, why:"Wanted: “4 Station Road”."}]},
    {id:"t3u3-l6-x2", after:2, type:"mcq", q:"Kenji’s Status column holds `Y`, `N`, `Yes`, `y` and `Yesterday?`. He turns on **Match entire cell contents** and replaces `Y` with `Yes`. Match case is off. Which cells change?", options:[
      {t:"The cells holding exactly `Y` or `y`", ok:true, why:"Right. With Match entire cell contents, a cell changes only if its whole value is `Y`. With Match case off, `y` counts too. `Yes` and `Yesterday?` contain a Y, but they aren’t only Y, so they stay."},
      {t:"Every cell that contains a Y anywhere", why:"That is what happens with Match entire cell contents switched **off**. Switched on, only cells whose whole value matches change."},
      {t:"Only the cells holding exactly `Y`, not `y`", why:"That would need Match case as well. Kenji left it off, so `y` matches too."},
      {t:"No cells: replace can’t change a whole cell", why:"It can. Matching the whole cell is exactly what this setting is for."}]},
    {id:"t3u3-l6-x3", after:3, type:"number", q:"A Town column has 120 rows: 70 say `Port Ellis`, 30 say `port ellis`, 12 say `Pt. Ellis` and 8 say `Kerrow`. A helper column uses `=SUBSTITUTE(PROPER(TRIM(A2)), \"Pt. Ellis\", \"Port Ellis\")`. How many rows of the helper column say `Port Ellis`?", answer:112, tol:0, unit:"rows", why:"PROPER turns the 30 `port ellis` into `Port Ellis`, and SUBSTITUTE turns the 12 `Pt. Ellis` into `Port Ellis`: 70 + 30 + 12 = 112. The 8 Kerrow rows stay Kerrow, and 112 + 8 = 120, so no row was lost.", wrongs:[{v:70, tol:0, why:"That counts only the rows already written the agreed way. The formula also fixes the 30 small-letter rows and the 12 short forms."},{v:100, tol:0, why:"You added the `port ellis` rows but not the 12 `Pt. Ellis` rows, which SUBSTITUTE changes."},{v:120, tol:0, why:"That counts every row, including the 8 Kerrow rows, which stay Kerrow."}]}
   ],
   apply:{intro:"Use a real list of categories or names, or the towns in your Cleaning practice sheet.", tasks:[
     {t:"Agree one form for each value (works on a phone, about 15 minutes)", how:["Pick a column of categories, such as Town, Team or Status. List its distinct values with `=UNIQUE(` and the column’s range `)`.","Write your agreed spellings: each wrong form, an arrow, and the form that replaces it.","In helper columns, apply them: `=PROPER(TRIM(A2))` for case and spaces, then one `=SUBSTITUTE(` for each short form or typo.","Run UNIQUE on the last helper column. Every value should now be one of your agreed forms."], write:"Your agreed spellings, and how many distinct values you had before and after"},
     {t:"Try find and replace on a copy (a computer is easier, about 10 minutes)", app:{
       ms:["Duplicate the sheet: right-click its tab → **Move or Copy…** → check **Create a copy**.","On the copy, select the column and press [[kbd:Ctrl]] + [[kbd:H]].","Type the text to find and its replacement. Click **Options** and check **Match case** and **Match entire cell contents** if they fit your data.","Click **Find All** first and read every match. Then click **Replace All** and read how many replacements were made."],
       google:["Duplicate the sheet: right-click its tab → **Duplicate**.","On the copy, select the column and press [[kbd:Ctrl]] + [[kbd:H]] (or **Edit → Find and replace**).","Set **Search** to **Specific range**. Check **Match case** and **Match entire cell contents** if they fit your data.","Click **Find** a few times to see the matches, then **Replace all**, and read how many were changed."],
       libre:["Duplicate the sheet: right-click its tab → **Move or Copy Sheet…** → **Copy**.","On the copy, select the column and press [[kbd:Ctrl]] + [[kbd:H]].","Check **Current selection only**, and **Match case** and **Entire cells** if they fit your data.","Click **Find All** to see the matches, then **Replace All**."],
       apple:["Duplicate the sheet: click its tab’s arrow → **Duplicate**.","On the copy, choose **Edit → Find → Find and Replace**.","Open the options (the gear or the pop-up menu) and choose **Match Case** and **Whole Words** if they fit your data.","Step through the matches with the arrows, then click **Replace All**."]},
      write:"How many replacements were made? Did any change a value you didn’t mean to change?"}
   ], proof:"A column where every value is written in one agreed form, your written list of agreed spellings, and a check with UNIQUE."},
   read:[{book:"dcss", where:"Background reading: Data Organization in Spreadsheets for Social Scientists → “Quality Control”", note:"Ways to keep categories consistent from the start, so there is less to clean later."}]
  },

  /* ===================== LESSON 4 · Splitting cells and numbers stored as text (new id l7) ===================== */
  {id:"t3u3-l7", title:"Splitting cells, and numbers stored as text", minutes:80,
   hook:{q:"A volunteer’s hours are typed as 3, 4, `2 hrs` and 5. What does `=SUM()` of the four cells give?", options:["14","12","An error","0"], answer:1, reveal:"**12.** `2 hrs` looks like a number to a person, but the letters make the whole cell text. SUM skips text without any warning, so it adds only 3 + 4 + 5. This lesson shows how to turn text like this into real numbers, and how to split cells that hold two facts."},
   goals:[
     "Split one cell into several columns at a delimiter, with a menu or a formula",
     "Spot numbers stored as text, and turn them into numbers with SUBSTITUTE and VALUE",
     "Explain why a decimal comma needs care before you remove commas",
     "Turn codes for missing values, such as 999, into blanks, and check totals before and after"
   ],
   learn:[
    {h:"One cell, two facts: splitting", body:[
      {lead:"When one cell holds two facts, such as `Kerrow, Mon` or `5 km, 31 min`, you can’t count or sort by either of them. Split it into two columns."},
      "Every split needs a [[delimiter]]: the character between the parts, such as the comma in `Kerrow, Mon`. You can split with a menu command or with a formula:",
      {table:[["App","Menu","Formula"],["Excel","**Data → Text to Columns**","`=TEXTSPLIT(A2, \", \")` in Microsoft 365 and Excel for the web"],["Google Sheets","**Data → Split text to columns**","`=SPLIT(A2, \",\")`"],["LibreOffice Calc","**Data → Text to Columns**","Use the menu"]]},
      "**Time for this lesson:** about 20 minutes of reading and about 60 minutes of practice. The practice is three Your turn tasks, the Try questions, the check questions and an Apply task. Everything **works on a phone**, in the Google Sheets or Excel app.",
      "A split formula fills the cell you type it in and the cells to its right, so keep those cells empty. A menu command overwrites the columns to the right of the one you split, so insert empty columns first.",
      {warn:"Google Sheets’ `SPLIT` treats **each character** of the delimiter as a separate delimiter. `=SPLIT(A2, \", \")` splits at every comma **and** every space, so `Port Ellis, Mon` becomes three cells: Port, Ellis and Mon. Add `FALSE` as a third input to split only at the whole `\", \"`: `=SPLIT(A2, \", \", FALSE)`. Excel’s TEXTSPLIT always uses the whole delimiter."},
      {h:"Your turn 1 · works on a phone · about 10 minutes"},
      "In your Cleaning practice spreadsheet, add a new sheet. In A1 type `Port Ellis, Mon`. Then:",
      {list:[
        "**Google Sheets:** in A3 type `=SPLIT(A1, \", \")`. Expected: **three cells**, Port | Ellis | Mon. In A5 type `=SPLIT(A1, \", \", FALSE)`. Expected: **two cells**, Port Ellis | Mon.",
        "**Excel:** in A3 type `=TEXTSPLIT(A1, \", \")`. Expected: **two cells**, Port Ellis | Mon. If Excel shows `#NAME?`, your version doesn’t have TEXTSPLIT: read the expected results and go on to Your turn 2."
      ]},
      "Last, check the second part for a hidden space. Type `=LEN(B5)` (Google Sheets) or `=LEN(B3)` (Excel) in an empty cell. Expected: **3**, the three letters of Mon. If you split at `\",\"` alone, that part would be ` Mon` with a space, and LEN would say 4."
    ]},
    {h:"Splitting can change what a value is", body:[
      "After a split, the app guesses the type of each new part. A part like `0731` (a postal code) may become the number 731, and the zero at the start is lost for good. Postal codes, phone numbers and ID codes should stay text ({{cell-data-types}}). The Text to Columns dialogs let you choose **Text** for a column before you finish. Otherwise, check the results afterwards.",
      "Be careful when you split people’s names at spaces. `Ana María López` has three parts, and in many cultures the family name comes first. If you need given and family names separately, collect them in separate columns from the start. Don’t guess afterwards."
    ]},
    {h:"Numbers stored as text", body:[
      "A number stored as text looks like a number but behaves like a word. SUM and AVERAGE skip it. Sorting may put `100` before `25`. A lookup for the number 30 won’t find the text `30`. Many apps show text at the left of a cell and numbers at the right, which is a useful clue.",
      "**VALUE** turns text that looks like a number into a real number: `=VALUE(\"30\")` gives the number 30.",
      {h:"Removing symbols first"},
      "When the text has extra symbols, remove them first with SUBSTITUTE. A substitute with `\"\"` (two quotes with nothing between them) means “replace with nothing”, so it deletes the text:",
      {table:[["Typed","Why it’s text","Formula fix"],["`12␣`","A space at the end","`=VALUE(TRIM(A2))`"],["`€30`","A currency symbol","`=VALUE(SUBSTITUTE(A2, \"€\", \"\"))`"],["`4 hrs`","A unit","`=VALUE(SUBSTITUTE(A2, \" hrs\", \"\"))`"]]},
      "Watch the commas. In many countries the comma is the decimal mark, so `1,5` means one and a half. If you remove every comma before converting, `1,5` becomes 15. Your app’s [[locale]] (its regional settings) decides how typed numbers are read. Know which convention your data uses before you change separators.",
      {h:"Your turn 2 · works on a phone · about 10 minutes"},
      "On the same new sheet, type this column, one value per cell: D1 `Hours`, D2 `3`, D3 `4`, D4 `2 hrs`, D5 `5`. Then:",
      {ol:[
        "In D6 type `=SUM(D2:D5)`. Expected: **12**. The `2 hrs` cell was skipped.",
        "In E2 type `=VALUE(SUBSTITUTE(D2, \" hrs\", \"\"))` and copy it down to E5. Expected: **3, 4, 2, 5**. Note the space before `hrs` inside the quotes.",
        "In E6 type `=SUM(E2:E5)`. Expected: **14**."
      ]},
      "The difference, 14 − 12 = 2, is exactly the hours that were hidden in the text cell."
    ]},
    {h:"Codes for missing values", body:[
      "Some datasets use a code instead of a blank when a value is unknown: `n/a`, `-`, `999` or `-1`. Text codes such as `n/a` are skipped by SUM and AVERAGE. Number codes are worse, because they are averaged as if they were real ({{missing-values}}).",
      {ex:"Ages: 34, 41, 999, 28, 37   (999 means “not asked”)\nAVERAGE with 999:   (34+41+999+28+37) ÷ 5 = 227.8\nAVERAGE with blank: (34+41+28+37) ÷ 4     = 35\nAVERAGE skips a blank cell, so it divides by 4.", label:"Worked example: one code, a wrong average", mono:true},
      "So decide what each code means, turn it into a true blank in your clean copy, and write the rule in your notes. Don’t turn it into 0: zero is a real value, and it would pull the average down instead.",
      {h:"Your turn 3 · works on a phone · about 8 minutes"},
      "On the same sheet, type the five ages from the worked example in G2 to G6, with `999` in G4. In G7 type `=AVERAGE(G2:G6)`. Expected: **227.8**. Now delete the 999, so G4 is empty. Expected: G7 changes to **35**."
    ]},
    {h:"Check before and after", body:[
      "Every change to types and codes should leave a trace you can check. Before you start, write down the row count, the SUM of each number column and how many cells are blank. Afterwards, compare.",
      {list:[
        "Converting text to numbers should **raise** a total by exactly the hidden amounts, as in Your turn 2.",
        "Turning a code into a blank should leave a SUM the same for text codes (`n/a` was skipped anyway), and lower it for number codes (999 was being added).",
        "Fixing spellings should change **no** totals at all. If a total moves when you only fixed towns, something went wrong."
      ]},
      {key:"Clean the text, then convert the type, then check: a SUM or a count before and after shows whether anything slipped through."}
    ]}
   ],
   try:[
    {id:"t3u3-l2-x5", after:0, type:"mcq", q:"In Google Sheets, A2 holds `Kerrow, 4`. Tomás writes `=SPLIT(A2, \", \")`. What happens?", options:[
      {t:"It splits at the comma and the space separately", ok:true, why:"Right. By default SPLIT treats each character in the delimiter as its own separator. Here it still gives `Kerrow` and `4`, but `Port Ellis, 4` would become three cells. `Kerrow, 4` survives by luck; any value with a space in it gets cut up. Use `\",\"` plus TRIM, or set the third argument to FALSE."},
      {t:"It splits only where the exact two characters comma-space appear", why:"That’s what you might expect, but SPLIT’s third argument (split_by_each) is TRUE by default, so each character is a separator on its own."},
      {t:"It returns an error because SPLIT needs a single character", why:"SPLIT accepts longer delimiters; but how it treats them matters."},
      {t:"It changes A2 itself into two cells", why:"A formula never changes its source cell. The results appear in the formula’s cell and the cells to its right."}]},
    {id:"t3u3-l7-x1", after:2, type:"spot", q:"Kenji’s Hours column will be added up with SUM. Tap every entry that SUM would skip.", ask:"would be skipped", mono:true, parts:[
      {t:"4", flag:false, why:"A plain number: SUM adds it."},"\n",
      {t:"4 hrs", flag:true, why:"The unit makes it text. Remove it with SUBSTITUTE, then use VALUE."},"\n",
      {t:"3.5", flag:false, why:"A number with a decimal point: SUM adds it (with US settings)."},"\n",
      {t:"two", flag:true, why:"A word, so it’s text. Only a person can decide it means 2, and the change goes in the notes."},"\n",
      {t:"7", flag:false, why:"A plain number."},"\n",
      {t:"n/a", flag:true, why:"A code for a missing value. SUM skips it, which is right, but turn it into a blank so the meaning is clear."}]},
    {id:"t3u3-l2-x6", after:2, type:"sort", q:"Which tool fits each job best?", buckets:["TRIM","SUBSTITUTE","Split to columns","VALUE"], items:[
      {t:"Remove spaces before and after names typed on a form", b:0, why:"Spaces at the ends (and repeated spaces) are exactly what TRIM is for."},
      {t:"Change every “Pt. Ellis” to “Port Ellis” in a helper column", b:1, why:"SUBSTITUTE replaces one piece of text with another, and you can see every result before committing."},
      {t:"Turn “Kerrow; Mon” into a Town column and a Day column", b:2, why:"Two facts in one cell: split at the semicolon."},
      {t:"Turn the text “250” (left-aligned, ignored by SUM) into a number", b:3, why:"VALUE converts text that looks like a number into a real number."},
      {t:"Remove the “ hrs” from “4 hrs”", b:1, why:"SUBSTITUTE removes the unit text; wrap VALUE around it to get a number."}]},
    {id:"t3u3-l7-x2", after:3, type:"number", q:"A sheet of hours holds 2, 3, 999 and 4, where 999 means “not recorded”. Lucía turns the 999 into a blank cell. What does AVERAGE give now?", answer:3, tol:0, unit:"hours", why:"AVERAGE skips the blank cell, so it adds 2 + 3 + 4 = 9 and divides by 3: 9 ÷ 3 = 3. With the 999 still in it, the average was (2 + 3 + 999 + 4) ÷ 4 = 252.", wrongs:[{v:252, tol:0, why:"That is the average with the 999 still in it: 1008 ÷ 4. The code was averaged as if it were real hours."},{v:2.25, tol:0, why:"That divides 9 by 4, as if the blank were a 0. AVERAGE skips blank cells and divides by 3. (If you typed 0 instead of leaving it blank, you would get 2.25: another reason not to use 0 for missing.)"}]},
    {id:"t3u3-l7-x3", after:4, type:"number", q:"Before cleaning, the SUM of an Hours column was 212. Six cells were text: `4 hrs`, `2 hrs`, `3 hrs`, `1.5 hrs`, `2 hrs` and `5 hrs`. After converting them to numbers, what should the new SUM be?", answer:229.5, tol:0, unit:"hours", why:"The six text cells hide 4 + 2 + 3 + 1.5 + 2 + 5 = 17.5 hours. SUM skipped them before, so the new total is 212 + 17.5 = 229.5. If your new total is different, some cells didn’t convert.", wrongs:[{v:212, tol:0, why:"That is the total before cleaning, when SUM skipped the six text cells."},{v:218, tol:0, why:"That adds 6, the number of cells. Add the hours inside them instead: 17.5."},{v:229, tol:0, why:"Check the 1.5: the hidden hours add up to 17.5, so the total is 229.5."}]}
   ],
   apply:{intro:"Use a real column that has numbers mixed with text or codes, or the Hours column from Your turn 2.", tasks:[
     {t:"Turn a text column into numbers, and prove it (works on a phone, about 15 minutes)", how:["Write down the column’s SUM and its number of cells before you start: `=SUM(D2:D40)` and `=COUNTA(D2:D40)` (change the range to yours).","In a helper column, remove units or symbols with SUBSTITUTE and convert with VALUE. Use TRIM for stray spaces.","Some cells may show `#VALUE!`. That means VALUE couldn’t read the text. Look at each one and decide by hand.","Write down the new SUM. The difference should match the values that were hidden in text."], write:"SUM before, SUM after, and which cells you fixed by hand"},
     {t:"Split one column at a delimiter (a computer makes the menu easier, about 10 minutes)", app:{
       ms:["Insert two empty columns to the right of the column you will split.","Select the column and choose **Data → Text to Columns** → **Delimited** → **Next**.","Check the delimiter (for example **Comma**) and look at the preview. Click **Next**.","Click any column of codes in the preview and choose **Text**, so leading zeros stay. Click **Finish**."],
       google:["Insert two empty columns to the right of the column you will split.","Select the column and choose **Data → Split text to columns**.","In the small **Separator** box that appears, choose the delimiter, such as **Comma**.","Check the new columns for a space at the start of each part, and use TRIM in a helper column if needed."],
       libre:["Insert two empty columns to the right of the column you will split.","Select the column and choose **Data → Text to Columns…**.","Check the separator (for example **Comma**) and look at the preview.","Click any column of codes in the preview and set **Column type** to **Text**. Click **OK**."]},
      appNote:"Numbers has no Text to Columns command. Use a formula in another app, or split by hand for a short list.",
      write:"Which delimiter did you use, and did any part need TRIM or Text?"}
   ], proof:"A column of real numbers whose new total you checked against the old one, and one column split into two at a delimiter."},
   read:[{book:"dcss", where:"Background reading: Data Organization in Spreadsheets for Social Scientists → “Formatting Data Tables in Spreadsheets”, section “Common Spreadsheet Errors” (more than one piece of information in a cell; units in cells)"}]
  },

  /* ===================== LESSON 5 · OpenRefine: start it and make a project (old id l3) ===================== */
  {id:"t3u3-l3", title:"OpenRefine: start it and make a project", minutes:85,
   hook:{q:"OpenRefine opens in your web browser, at an address like `http://127.0.0.1:3333`. Where is your data while you work on it?", options:["On OpenRefine’s servers on the internet","In your browser’s history","On your own computer: OpenRefine runs a small server there, and the browser is just its screen","In a cloud spreadsheet linked to your account"], answer:2, reveal:"**On your own computer.** `127.0.0.1` (also called `localhost`) always means “this computer”. OpenRefine runs as a small web server on your machine, and your browser talks to it there. No internet connection is needed, and your data stays on your computer unless you use a feature that contacts a web service. This lesson explains how that works and how to get started."},
   goals:[
     "Explain what OpenRefine is for, and how it differs from a spreadsheet",
     "Describe how it runs: a small server on your own computer, used through a browser",
     "Install and start OpenRefine on a computer, or prepare the phone version of the practice data",
     "Create a project from pasted text, choosing sensible import options",
     "Recognize broken letters (mojibake) and fix them by choosing the right encoding on import"
   ],
   learn:[
    {h:"A tool built for cleaning", body:[
      {lead:"[[openrefine|OpenRefine]] is a free program for exploring and cleaning messy tables. It looks a bit like a spreadsheet, but it’s built for a different job."},
      "In a spreadsheet you build calculations in cells. OpenRefine has no cell formulas. Instead it gives you tools that work on a **whole column at once**. You can see every distinct value and its count. You can find values that are probably the same thing spelled differently. You can change thousands of cells with one short rule, and you can undo any step.",
      "Three features make it popular with researchers, librarians, journalists and anyone who cleans data more than once:",
      {list:["**It works on a copy.** Importing a file makes an OpenRefine **project**, its own copy of the data. Your original file is never changed.","**It records every step.** Each change goes into a history, which you can save and replay on another file (Lesson 10).","**It handles more than a screenful.** The Data Carpentry lesson describes it as working with “large-ish” datasets of around 100,000 rows, and more with extra memory."]},
      "**Time for this lesson:** about 20 minutes of reading and about 65 minutes of practice. Installing and using OpenRefine **needs a computer** (Windows, Mac, Linux or a Chromebook): it has no phone version. Every task here has a **Phone only?** line that says what to do instead, and you can answer every Try and check question on a phone. The later OpenRefine lessons work the same way.",
      "OpenRefine is **open source**: its program code is public, and volunteers can check and improve it. It began as Freebase Gridworks, became Google Refine in 2010, and has been a community project called OpenRefine since 2012. The current series is **3.10**; check the download page for the latest version."
    ]},
    {h:"A server on your own computer", body:[
      "When you start OpenRefine, it starts a small **web server** on your computer: a program that answers a browser’s requests. Then it opens your browser at `http://127.0.0.1:3333/`. The browser is just the screen; the work happens in the program.",
      {fig:'<svg viewBox="0 0 340 360"><defs><marker id="t3u3a3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-panel" x="10" y="10" width="320" height="290" rx="12" stroke-width="2"/><text x="170" y="32" text-anchor="middle">Your computer</text><rect class="d-lup" x="30" y="46" width="280" height="56" rx="8" stroke-width="2"/><text x="170" y="70" text-anchor="middle">Web browser tab</text><text class="s" x="170" y="90" text-anchor="middle">http://127.0.0.1:3333 (localhost)</text><path class="d-ink" d="M150 102V138" stroke-width="2" marker-end="url(#t3u3a3)"/><path class="d-ink" d="M190 138V102" stroke-width="2" marker-end="url(#t3u3a3)"/><text class="s" x="200" y="124">clicks, results</text><rect class="d-soft" x="30" y="142" width="280" height="56" rx="8" stroke-width="2"/><text x="170" y="166" text-anchor="middle">OpenRefine server</text><text class="s" x="170" y="186" text-anchor="middle">a Java program, port 3333</text><path class="d-ink" d="M170 198V230" stroke-width="2" marker-end="url(#t3u3a3)"/><rect class="d-gold" x="30" y="234" width="280" height="56" rx="8" stroke-width="2"/><text x="170" y="258" text-anchor="middle">Workspace folder</text><text class="s" x="170" y="278" text-anchor="middle">projects: data copy + history</text><path class="d-ink" d="M170 300V330" stroke-width="2" stroke-dasharray="5 4"/><text class="s" x="170" y="348" text-anchor="middle">Internet only if you choose (e.g. reconciling)</text></svg>', alt:"Inside your computer, a browser tab at http://127.0.0.1:3333 sends clicks to the OpenRefine server, a Java program on port 3333, and shows its results. The server stores projects, with a copy of the data and its history, in a workspace folder. A dashed line leaves the computer, labeled: internet only if you choose, for example reconciling.", cap:"The browser is only the screen. The program, and your data, stay on your computer."},
      "[[localhost]] (the address `127.0.0.1`) always means “this same computer”. `3333` is the [[network-port|port]] number: a numbered door that one program on a computer listens at, so the browser knows which program to talk to. OpenRefine’s manual says that, for security, it only accepts connections from your own computer.",
      "OpenRefine is written in **Java**, a programming language whose programs need a helper called a Java runtime. The Windows and Mac downloads include one. The Linux download needs Java installed separately (version 11 or later).",
      {warn:"Most of OpenRefine works offline. A few features send data out on purpose: importing from a web address, fetching web pages into a column, and **reconciling**, which matches your values against online lists such as Wikidata. Think twice before using those on confidential data."}
    ]},
    {h:"Installing and starting it", body:[
      "Get OpenRefine only from its official site, `openrefine.org/download`. Here are the steps for a Windows 10 or Windows 11 laptop. Apply, at the end of this lesson, has steps for a Mac and a Chromebook.",
      {h:"Your turn 1 · needs a computer · about 20 minutes"},
      {ol:[
        "In a browser on the computer, go to **openrefine.org/download** and download the Windows version. Choose the installer (an .exe file) or the zip file that includes Java.",
        "Installer: open it and follow the steps. Zip file: right-click it → **Extract All…**, and extract it to a folder of its own, such as `C:\\OpenRefine`.",
        "Start **OpenRefine** from the Start menu, or open `openrefine.exe` in the extracted folder. If a black console window opens, leave it open: closing it stops OpenRefine.",
        "Wait. The first start can take a minute or more. If no browser tab opens, type `http://127.0.0.1:3333/` in the browser’s address bar yourself."
      ]},
      "Expected: a browser tab with the OpenRefine logo and a menu on the left that starts with **Create project**. If Windows shows a security question about the network, OpenRefine only needs your own computer, so you can choose the most private option.",
      "To quit later, close the browser tab, then close OpenRefine: click the console window and press [[kbd:Ctrl]] + [[kbd:C]], or close it from the taskbar. OpenRefine saves projects automatically as you work.",
      "**Phone only?** Instead, prepare the phone version of the practice data. In the Google Sheets or Excel app, start a new spreadsheet named **Sign-ups**. Type the six sign-ups from Your turn 2 below in columns A to C, with the headings `name`, `town` and `hours` in row 1. Expected: 7 filled rows. You will use this sheet in the next lessons, where OpenRefine tasks have a spreadsheet version."
    ]},
    {h:"Creating a project", body:[
      "On the start screen, choose **Create project**. Then pick where the data comes from under **Get data from**: **This Computer** (a file), **Web Addresses (URLs)**, **Clipboard** (pasted text) and others. OpenRefine reads CSV files, Excel and other spreadsheet files, and more. Click **Next »**.",
      "The preview screen shows how OpenRefine has understood the data. Check it carefully; choices here save work later:",
      {table:[["Option","What to check"],["Character encoding","Accented letters look right (see the next part)"],["Columns are separated by","Comma, tab or another character, matching the data"],["Parse next … line(s) as column headers","Usually 1"],["Trim leading & trailing whitespace from strings","Checked by default for CSV and pasted text: it removes spaces at the ends of every cell as the data is read. Uncheck it if you want to see and count the spaces first"],["Attempt to parse cell text into numbers","Off: everything stays text, the safest start"]]},
      "Give the project a meaningful name, then click **Create project »**. The data appears in a grid. The numbers in the first column show the original row order, even after you sort.",
      {h:"Your turn 2 · needs a computer · about 10 minutes"},
      "Open this lesson on the computer, so you can copy from it there. Copy these seven lines exactly, including the space after `Kerrow` in the fourth line. (This sign-up list is invented.)",
      {ex:"name,town,hours\nMei Tanaka,Port Ellis,4\nSione Fifita,port ellis,3\nHana Kim,Kerrow ,2\nPriya Nair,Pt. Ellis,5\nTomás Reyes,Kerrow,1\nAna Silva,PORT ELLIS,n/a", label:"Practice data: sign-ups", mono:true},
      {ol:[
        "In OpenRefine, choose **Create project → Clipboard**, paste the lines into the box, and click **Next »**.",
        "Check the preview: three columns (name, town, hours) and six rows of data. **Uncheck** “Trim leading & trailing whitespace from strings”, so the space after Kerrow stays for the next lesson. Make sure “Attempt to parse cell text into numbers” is **unchecked** too.",
        "Name the project `Sign-ups practice` and click **Create project »**."
      ]},
      "Expected: a grid with **6 rows**, and the heading “6 rows” above it. The next lesson explores this project.",
      "**Phone only?** Your Sign-ups sheet from Your turn 1 is your copy of this data. Check that `Kerrow` in the Hana Kim row has a space after it: `=LEN(B4)` should give **7**.",
      {tip:"Everything you do is saved automatically. **Open project** on the start screen lists your projects. Inside a project, don’t use the browser’s Back button: the manual warns it can close the project and lose your current view."}
    ]},
    {h:"Broken letters: choosing the right encoding", body:[
      "Sometimes names arrive looking like `SÃ£o TomÃ©` or `MÃ¼ller`. This is [[encoding-mojibake|mojibake]], garbled text. A computer stores each letter as numbers called **bytes**. An [[text-encoding|encoding]] is the rule that turns letters into bytes and back. The most common one is [[utf-8|UTF-8]]. In UTF-8, an accented letter such as é takes two bytes. If the file is opened with a different rule (often one called Windows-1252), each byte shows as a separate character.",
      {table:[["Should be","Shows as"],["café","cafÃ©"],["São Tomé","SÃ£o TomÃ©"],["Müller","MÃ¼ller"]]},
      "Don’t fix mojibake with find and replace, one letter at a time. Go back to the file and **import it again, telling the app it is UTF-8**. In OpenRefine, use the Character encoding box on the preview screen. In Excel on a computer, use **Data → From Text/CSV** and set **File Origin** to **65001: Unicode (UTF-8)**. In LibreOffice Calc, use the **Character set** list in the import window ({{csv-files}}). The bytes were never damaged. Only the reading was wrong.",
      "The opposite mistake shows a different sign: a diamond with a question mark, as in `caf�`. Then the file really is in another encoding, such as Windows-1252, and you choose that encoding on import instead.",
      {h:"Your turn 3 · works anywhere · about 5 minutes"},
      "A list arrives with these three names: `JosÃ©`, `FranÃ§ois` and `MÃ¼ller`. On paper or in your notes app, write what each name should be. Use the table above: `Ã©` is é, `Ã¼` is ü, and `Ã§` is ç. Then write one sentence: what should you do with the file? The answer is in the next part, after two Try questions."
    ]},
    {h:"Answer to Your turn 3", body:[
      "The names are **José**, **François** and **Müller**. What to do: **import the original file again and choose UTF-8 as the encoding**, instead of editing the names one by one. Every accented letter in the file is then read correctly at once.",
      "Notice that each broken letter became exactly two characters. That pattern, an `Ã` followed by one more character, is the sign of UTF-8 text read with the wrong rule.",
      {key:"Mojibake is a reading problem, not a data problem. Fix the reading, not the letters."}
    ]}
   ],
   try:[
    {id:"t3u3-l3-x1", after:1, type:"mcq", q:"Sione starts OpenRefine and his browser opens `http://127.0.0.1:3333`. His internet connection then drops. What happens to his project?", options:[
      {t:"Nothing: OpenRefine runs on his own computer", ok:true, why:"Right. The browser is talking to it there. 127.0.0.1 (localhost) means this computer. Only features that deliberately contact web services, such as reconciliation or fetching URLs, need the internet."},
      {t:"The project is lost because the server is unreachable", why:"The server is on his own computer, so the internet isn’t involved in reaching it."},
      {t:"It switches to a read-only copy stored in the browser", why:"There’s no such mode; the browser never held the data. The OpenRefine program keeps working as before."},
      {t:"He must reinstall OpenRefine", why:"Nothing has changed on his computer; he can carry on working."}]},
    {id:"t3u3-l3-x2", after:3, type:"order", q:"Put the steps for creating an OpenRefine project from a CSV file in order.", items:[
      {t:"Start OpenRefine and wait for the browser to open the start screen", why:"The program must be running first; start-up can take a while."},
      {t:"Choose Create project → This Computer, pick the file and click Next »", why:"You choose the source and upload it to your own OpenRefine."},
      {t:"Check the preview: encoding, separator, header rows and trim/parse options", why:"Fix import problems here, before the project exists."},
      {t:"Name the project and click Create project »", why:"OpenRefine now makes its own copy of the data. The original file is untouched."},
      {t:"Look through the grid and check the number of rows", why:"With the project created, start by looking."}]},
    {id:"t3u3-l3-x5", after:4, type:"sort", q:"Which import option would Hana choose for each situation?", buckets:["Character encoding","Trim whitespace on import","Attempt to parse into numbers"], items:[
      {t:"The preview shows `MÃ¼ller` where the file should say Müller", b:0, why:"That’s mojibake: the file is UTF-8 but being read in another encoding. Pick UTF-8."},
      {t:"She knows the form system adds spaces after every answer", b:1, why:"Trimming on import removes spaces at both ends of every cell in one go."},
      {t:"She wants ages and counts to be numbers straight away, and has no codes like 007 to protect", b:2, why:"Parsing converts number-like text to numbers. Leave it off if leading zeros matter."},
      {t:"Accented place names show odd symbols in the preview", b:0, why:"Another encoding problem: change the encoding until the preview looks right."}]},
    {id:"t3u3-l3-x8", after:4, type:"number", q:"`São Tomé` has 8 characters, including the space. The file is opened with the wrong encoding, so each of its 2 accented letters shows as two characters. How many characters does the broken name have?", answer:10, tol:0, unit:"characters", why:"Each accented letter (ã and é) becomes two characters, so the name grows by 2: 8 + 2 = 10. That is `SÃ£o TomÃ©`.", wrongs:[{v:8, tol:0, why:"That is the length of the correct name. Each accented letter shows as two characters, so it grows."},{v:16, tol:0, why:"Only the 2 accented letters change. Plain letters such as S, o and T are one byte in UTF-8 and look the same in both encodings."},{v:12, tol:0, why:"Each accented letter adds one extra character, not two: it becomes 2 characters instead of 1."}]},
    {id:"t3u3-l1-x7", after:5, type:"mcq", q:"A list of names shows `NgÃ´ Thá»‹` and `MÃ¼ller`. What’s the best fix?", options:[
      {t:"Import the original file again as UTF-8", ok:true, why:"Right. This is mojibake: the bytes are fine, they were just read with the wrong encoding. Re-reading them correctly fixes every name at once."},
      {t:"Use find and replace to change each `Ã¼` to `ü`", why:"That might fix some letters, but there are many patterns and it’s easy to miss or damage some. Fix the reading, not the symptoms."},
      {t:"Retype the names by hand", why:"Slow and error-prone, and unnecessary: the original file still holds the right bytes."},
      {t:"Remove the accents so everything is plain A–Z", why:"That changes people’s names. Accents are part of the correct spelling, and UTF-8 can store them."}]},
   ],
   apply:{intro:"Installing OpenRefine needs a computer. If you can’t install it (on a phone, a locked work computer or a shared device), do the **Phone only?** steps in this lesson instead, and read these steps for later.", tasks:[
     {t:"Install and start OpenRefine (needs a computer, about 20 minutes)", how:{
       win:["Follow Your turn 1 in this lesson. It is written for Windows 10 and Windows 11."],
       mac:["Go to **openrefine.org/download** and download the Mac version (a .dmg file; Java is included).","Open the .dmg and drag **OpenRefine** into **Applications**.","Open OpenRefine from Applications. The first time, macOS may ask whether you want to open an app downloaded from the internet. Click **Open**. If it says instead that the app can’t be opened or verified, go to **System Settings → Privacy & Security**, scroll down and click **Open Anyway**.","Wait for the browser to open. If it doesn’t, go to `http://127.0.0.1:3333/`.","To quit, close the tab and quit OpenRefine from the Dock."],
       chromeos:["These steps are for a Chromebook. On another Linux computer, skip step 1 and use your own terminal.","Turn on Linux: **Settings → About ChromeOS → Developers → Linux development environment → Set up**. (On some versions it’s under **Settings → Advanced → Developers**.)","Open the **Terminal** app. Install Java: type `sudo apt update`, press Enter, then type `sudo apt install default-jre` and press Enter. (`sudo` runs a command with administrator rights inside Linux; only use it for commands you understand.)","Download the **Linux** version from **openrefine.org/download**. Use the Files app to move the .tar.gz file from Downloads into **Linux files**.","In Terminal, extract and start it, changing 3.10.0 to the version you downloaded: `tar xzf openrefine-linux-3.10.0.tar.gz`, then `cd openrefine-3.10.0`, then `./refine`.","In Chrome, go to `http://localhost:3333`. ChromeOS usually passes this address on to Linux by itself.","To quit, press [[kbd:Ctrl]] + [[kbd:C]] in the Terminal."],
       phone:["iPhone and Android: there is no OpenRefine app, and the desktop program won’t run on a phone or tablet.","Do the **Phone only?** steps in Your turn 1 and Your turn 2 of this lesson: they make the spreadsheet version of the practice data.","Some libraries and schools have computers you can use. Ask whether you can install a program there, or whether OpenRefine is already installed."]
     }},
     {t:"Make a project from a real file (needs a computer, about 10 minutes)", how:["Pick a CSV or spreadsheet file you have, or download one from an open data site.","In OpenRefine, choose **Create project → This Computer**, choose the file, and click **Next »**.","On the preview screen, check that accented letters look right. If they don’t, change **Character encoding** and watch the preview change.","Create the project and note how many rows it has.","**Phone only?** Open the file in the Google Sheets or Excel app instead, and check its accented letters by eye."], write:"Which encoding did the file need, and how many rows does it have?"}
   ], proof:"OpenRefine running on a computer with your Sign-ups practice project (or, on a phone, the Sign-ups sheet), and the three repaired names from Your turn 3."},
   read:[{book:"dcss", where:"OpenRefine for Social Science Data → “Working with OpenRefine” → “Creating a new OpenRefine project”", note:"The lesson’s setup page has install notes for each system; it was written before the Windows installer existed."}]
  },

  /* ===================== LESSON 6 · Exploring with facets (new id l8) ===================== */
  {id:"t3u3-l8", title:"Exploring a column with facets", minutes:75,
   hook:{q:"In OpenRefine you select only the 22 Kerrow rows, fix them, and export the data as a file. The project has 180 rows. How many rows does the file contain?", options:["180: an export always includes everything","22: only the selected rows","0: you must unselect rows before exporting","158: the selected rows are left out"], answer:1, reveal:"**22.** In OpenRefine, choosing rows doesn’t only change the view. Changes and most exports apply to the selected rows only, and there is no warning. This lesson shows the tool that selects rows, the **facet**, and how to use it without losing rows by accident."},
   goals:[
     "Open a text facet to see every distinct value in a column with its count",
     "Choose the right facet for a question: text, numeric, blank or text length",
     "Fix a whole column with Common transforms, and read the message that says how many cells changed",
     "Avoid the facet trap: check the matching rows before changing or exporting"
   ],
   learn:[
    {h:"Facets: a summary that is also a filter", body:[
      {lead:"A [[facet]] is OpenRefine’s main tool for looking at data. It lists every distinct value in a column with its count, and lets you pick rows by clicking a value."},
      "Click the small arrow at the top of a column and choose **Facet → Text facet**. A box appears in the left panel listing **every distinct value in the column with its count**. It is the same list you made with UNIQUE in Lesson 1, for any column, in seconds. Unlike Excel’s UNIQUE, it compares exactly: capitals and hidden spaces both count.",
      "Sort the facet **by name** to see spelling variants side by side, or **by count** to find rare values, which are often typos. Point at a value to:",
      {list:["**include** it: show only the rows with that value (click more values to include several);","**exclude** it: hide those rows;","**edit** it: retype the value, and OpenRefine changes every cell with that value at once."]},
      "**Time for this lesson:** about 15 minutes of reading and about 60 minutes of practice. The three Your turn tasks **need a computer** with OpenRefine, and each has a **Phone only?** version in your Sign-ups sheet.",
      {h:"Your turn 1 · needs a computer · about 8 minutes"},
      "Open your **Sign-ups practice** project from the last lesson. On the **town** column, choose **Facet → Text facet**. Expected: **6 choices**, each with a count of **1**: Port Ellis, port ellis, Kerrow␣, Pt. Ellis, Kerrow and PORT ELLIS. (The facet shows `Kerrow` twice: one of them has the hidden space.) Click **Pt. Ellis** once. Expected: the grid shows **1 matching row**, Priya Nair’s. Click **reset** at the top of the facet box to see all 6 again.",
      "**Phone only?** In your Sign-ups sheet, type `=UNIQUE(B2:B7)` in E1. In F1 type `=COUNTIF($B$2:$B$7, E1)` and copy it down next to every value UNIQUE listed. The `$` signs keep the range fixed while the formula is copied. Expected in **Google Sheets**: 6 values. The three Port Ellis spellings each show **3**, because COUNTIF ignores capitals; the other three show **1**. In **Excel**: 4 values (Port Ellis 3, Kerrow␣ 1, Pt. Ellis 1, Kerrow 1). A spreadsheet can imitate a facet, but less exactly."
    ]},
    {h:"Other facets for other questions", body:[
      "A text facet answers “which values, and how many of each?”. Other facets answer other questions:",
      {table:[["Facet","Question it answers"],["Numeric facet","What range do the numbers cover? How many cells are not numbers, blank or errors?"],["Timeline facet","How are the dates spread out?"],["Text length facet (under Customized facets)","Are some values much shorter or longer than they should be?"],["Duplicates facet (under Customized facets)","Which values appear in more than one row?"],["Facet by blank (under Customized facets)","Which rows are missing this value?"]]},
      "A **text filter**, in the same column menu, works differently. You type some text, such as `ellis`, and only rows containing it are shown. Facets give an overview of the selected rows; filters narrow the selection."
    ]},
    {h:"Quick fixes: Common transforms", body:[
      "Many everyday fixes are one click away, under a column’s **Edit cells → Common transforms**:",
      {list:["**Trim leading and trailing whitespace**, and **Collapse consecutive whitespace** (it turns runs of spaces into one). Together they do what TRIM does in a spreadsheet.","**To titlecase**, **To uppercase** and **To lowercase**. Title case is OpenRefine’s name for what PROPER does.","**To number**, **To date** and **To text**: they change the type of each value. Numbers turn green and line up on the right.","**To null**: makes the selected cells empty. **Null** means no value at all. It is useful with a facet that selects every `n/a`."]},
      "After each transform, a yellow message at the top says how many cells changed. Read it every time: it is your first check.",
      "OpenRefine’s trim also removes non-breaking spaces. In version 3.10 it uses a wider definition of whitespace than Excel’s TRIM, so the web-page spaces from Lesson 2 are caught.",
      {h:"Your turn 2 · needs a computer · about 10 minutes"},
      {ol:[
        "On **town**, choose **Edit cells → Common transforms → Trim leading and trailing whitespace**. Expected message: the transform changed **1** cell (the Kerrow with a space).",
        "On **town**, choose **Edit cells → Common transforms → To titlecase**. Expected: **2** cells changed (port ellis and PORT ELLIS).",
        "Look at the town facet. It updates by itself. Expected: **3 choices**: Port Ellis 3, Kerrow 2, Pt. Ellis 1."
      ]},
      "**Phone only?** In your Sign-ups sheet, type `=PROPER(TRIM(B2))` in D2 and copy it down to D7. In H1 type `=UNIQUE(D2:D7)`. Expected: **3 values**: Port Ellis, Kerrow and Pt. Ellis.",
      {h:"Your turn 3 · needs a computer · about 8 minutes"},
      "On **hours**, choose **Edit cells → Common transforms → To number**. Expected: **5** cells changed, and the numbers turn green. Then choose **Facet → Numeric facet** on **hours**. Expected: the facet shows **Numeric 5** and **Non-numeric 1**. Check only **Non-numeric**: the one row left is Ana Silva, with `n/a`.",
      "**Phone only?** In your Sign-ups sheet, type `=COUNT(C2:C7)` in an empty cell. COUNT counts only cells that hold numbers. Expected: **5**. Then `=COUNTA(C2:C7)`, which counts every filled cell. Expected: **6**. The difference, 1, is the `n/a`."
    ]},
    {h:"The facet trap", body:[
      "Facets and filters don’t only change the view. **Transforms apply only to the rows that currently match, and so do most exports.** That’s useful for fixing just a subset. But if you forget an active facet, an export can leave rows out, and the Data Carpentry lesson notes there is no warning.",
      "So before you transform or export, look at the count above the grid. It says, for example, “22 matching rows (180 total)”. When you’ve finished with your facets, click **Remove all** at the top of the Facet / Filter panel. The count should then say the full number of rows.",
      {warn:"Check the matching-rows count before every export. If it isn’t the total you expect, remove the facets first."},
      {key:"Look with facets, fix in bulk, read the “cells changed” message, look again, and remove facets before exporting."}
    ]}
   ],
   try:[
    {id:"t3u3-l8-x1", after:0, type:"mcq", q:"A text facet on Town shows `Pt. Ellis` with a count of 4. Priya points at it, clicks **edit**, types `Port Ellis` and clicks Apply. What changes?", options:[
      {t:"All 4 cells that hold exactly `Pt. Ellis` now say `Port Ellis`", ok:true, why:"Right. Editing a value in a facet changes every cell with that exact value, in one step. The facet then shows the 4 rows counted under Port Ellis."},
      {t:"Only the first row with `Pt. Ellis`", why:"Editing in a facet changes every cell with that value. To change one cell, you would edit it in the grid."},
      {t:"Every cell in the column now says `Port Ellis`", why:"Only cells with the value she edited change. The other towns stay as they are."},
      {t:"Nothing: facets only show values and can’t change them", why:"Facets can change data: the **edit** link changes every cell with that value."}]},
    {id:"t3u3-l3-x3", after:1, type:"match", q:"Ana wants to answer these questions about a survey in OpenRefine. Match each question to the facet that answers it fastest.", pairs:[
      ["How many different spellings of each district are there?","Text facet","A text facet lists every distinct value with its count; sort by name to see variants together."],
      ["Which rows have no district at all?","Facet by blank","It splits rows into true (blank) and false, so the missing ones are one click away."],
      ["Are any postal codes too short or too long?","Text length facet","It shows how many characters each value has, so odd lengths stand out."],
      ["What range do the ages cover, and are some ages not numbers?","Numeric facet","It draws the range and counts numeric, non-numeric, blank and error cells."]]},
    {id:"t3u3-l3-x6", after:2, type:"mcq", q:"Yến runs **Edit cells → Common transforms → To number** on a column of 180 cells. The yellow message says 171 cells were changed. What should she do next?", options:[
      {t:"Open a Numeric facet on the column and look at the non-numeric cells", ok:true, why:"Right. Cells that couldn’t be converted keep their old (text) value. The Numeric facet counts and selects them, so she can see what’s wrong (a unit, a comma, a typo)."},
      {t:"Nothing: 171 out of 180 is close enough", why:"The other 9 cells are still text, so any calculation or numeric facet will skip or mis-handle them. Find out what they are."},
      {t:"Run To number again until it says 180", why:"Running it again gives the same result: the problem is in those cells’ contents."},
      {t:"Undo and give up on converting the column", why:"The conversion worked for 171 cells; she just needs to look at the 9 that didn’t convert."}]},
    {id:"t3u3-l3-x4", after:3, type:"mcq", q:"Dmitri included only `Kerrow` in a text facet to fix some rows, finished the fix, then exported a CSV for his colleague. The colleague says the file has only 24 rows instead of 180. What happened?", options:[
      {t:"The facet was still active, and the export only included matching rows", ok:true, why:"Right. Most exports use the current selection. OpenRefine doesn’t warn about active facets, so check the row count and Remove all facets before exporting everything."},
      {t:"OpenRefine always exports only the first 24 rows", why:"Export size depends on the selection, not a fixed number."},
      {t:"The fix deleted the other rows", why:"A transform changes cell values; it doesn’t delete rows. The other rows were just not selected."},
      {t:"CSV can’t hold more than 24 rows", why:"CSV files can hold millions of rows."}]},
    {id:"t3u3-l3-x7", after:3, type:"explain", q:"Explain to a friend why forgetting an active facet in OpenRefine can leave rows out of an exported file, and how to avoid it.", model:"A facet doesn’t only change the view. Transforms and most exports apply only to the rows currently matching it. Say you selected the 67 rows from one town to fix them and then exported. The file would hold 67 rows instead of all 180, and OpenRefine gives no warning. Before you export or transform, check the “matching rows” count at the top of the grid. When you’ve finished with a facet, click **Remove all** in the Facet / Filter panel.", points:["Says facets and filters limit which rows operations and exports touch", "Gives an example of an export missing rows", "Notes that there is no warning", "Says to check the matching-rows count and remove facets before exporting"]},
   ],
   apply:{intro:"Explore a real dataset, or your Sign-ups practice project. On a phone, use the spreadsheet versions from the Your turn tasks.", tasks:[
     {t:"Look at three columns with facets (needs a computer, about 15 minutes)", how:["Open a text facet on two text columns. For each, note how many choices it shows and any that look like the same thing written differently.","Open a numeric facet on a number column. Note how many cells are non-numeric or blank.","Remove all facets and check that the count above the grid shows every row again.","**Phone only?** Use `=UNIQUE(` and `=COUNTIF(` on two text columns, and `=COUNT(` and `=COUNTA(` on a number column, as in the Your turn tasks."], write:"What did each facet show? Which problems will you fix first?"},
     {t:"Fix one problem with a Common transform (needs a computer, about 5 minutes)", how:["Choose one problem from the first task that a Common transform can fix, such as spaces or capitals.","Run the transform and write down the number of cells it changed.","Look at the facet again to check the result.","**Phone only?** Do the same fix in a helper column with TRIM, PROPER or LOWER, and check it with UNIQUE."], write:"Which transform, how many cells changed, and what the facet showed after"}
   ], proof:"Notes on what the facets (or UNIQUE and COUNTIF) showed in three columns, and one fix with its “cells changed” count."},
   read:[{book:"dcss", where:"OpenRefine for Social Science Data → “Working with OpenRefine” (“Using Facets”, “Other types of Facets”), then “Filtering and Sorting with OpenRefine” and “Examining Numbers in OpenRefine”"}]
  },

  /* ===================== LESSON 7 · Clustering (old id l4) ===================== */
  {id:"t3u3-l4", title:"Clustering: finding spellings that mean the same thing", minutes:80,
   hook:{q:"OpenRefine’s first clustering method turns each value into a simple “key” and groups values with the same key. Which pair does it group together?", options:["“Port Ellis” and “Port Elis”","“Okafor, Amara” and “amara okafor”","“Port Ellis” and “Port-Ellis”","“Kerrow” and “Kerow”"], answer:1, reveal:"**“Okafor, Amara” and “amara okafor”.** The key is made by making every letter small, removing punctuation and sorting the words, so both become `amara okafor`. A typo changes the letters, so it gets a different key. So does the hyphen in “Port-Ellis”: removing it glues the words into `portellis`. Looser methods catch typos, with more risk of wrong matches. This lesson shows how each method works, and why you decide every merge yourself."},
   goals:[
     "Explain what clustering does in OpenRefine, and why every suggested merge needs a human decision",
     "Work out a fingerprint key by hand, and predict which values it will and won’t group",
     "Describe looser methods (n-gram, sound-based and nearest neighbor) and calculate a simple edit distance",
     "Run a cluster round in OpenRefine, from the strictest method to a looser one",
     "Recognize when clustering is the wrong tool"
   ],
   learn:[
    {h:"Clustering suggests; you decide", body:[
      {lead:"In OpenRefine, [[clustering-text|clustering]] means finding groups of different values that might be different ways of writing the same thing. It is the fastest way to tidy up hundreds of spelling variants."},
      "**Time for this lesson:** about 20 minutes of reading and about 60 minutes of practice. Your turn 1 and 2 **work anywhere**, on paper. Your turn 3 **needs a computer**, and has a **Phone only?** version.",
      {h:"The Cluster window"},
      "Start it with the **Cluster** button in a text facet, or from a column’s **Edit cells → Cluster and edit…**. A window opens. At the top you choose a **Method** and a **Keying function**. Below is a table of suggested groups, called clusters:",
      {table:[["Column","What it shows"],["Cluster size","How many different values are in the group"],["Values in cluster","Each variant, and how many rows have it"],["Merge?","A checkbox: you decide"],["New cell value","The value all the variants will become; you can retype it"]]},
      "Check the clusters you agree with, check the **New cell value**, and click **Merge selected & re-cluster**. OpenRefine changes only what you check. Then try the next method.",
      "**Trim before you cluster.** A value with a hidden space looks exactly like the value without it, so you can’t tell which one the New cell value box holds. Run the Trim transform from the last lesson first.",
      {key:"Clustering suggests; you decide. Values that look alike are not always the same thing."}
    ]},
    {h:"Key collision: the fingerprint method", body:[
      "The first method, **key collision** with the **fingerprint** keying function, turns each value into a simplified **key**. Values whose keys are the same (they “collide”) form a cluster. OpenRefine’s technical notes list the steps in this order:",
      {fig:'<svg viewBox="0 0 340 400"><defs><marker id="t3u3a4" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><text class="s" x="90" y="18" text-anchor="middle">Value 1</text><text class="s" x="250" y="18" text-anchor="middle">Value 2</text><rect class="d-lup" x="10" y="26" width="160" height="32" rx="6" stroke-width="2"/><text x="90" y="47" text-anchor="middle">␣Okafor, Amara</text><rect class="d-lup" x="180" y="26" width="150" height="32" rx="6" stroke-width="2"/><text x="255" y="47" text-anchor="middle">AMARA  OKAFOR</text><text class="s" x="170" y="80" text-anchor="middle">1. trim spaces at the ends</text><text class="s" x="170" y="98" text-anchor="middle">2. lowercase</text><rect class="d-panel" x="10" y="106" width="160" height="30" rx="6"/><text x="90" y="126" text-anchor="middle">okafor, amara</text><rect class="d-panel" x="180" y="106" width="150" height="30" rx="6"/><text x="255" y="126" text-anchor="middle">amara  okafor</text><text class="s" x="170" y="158" text-anchor="middle">3. remove punctuation</text><text class="s" x="170" y="176" text-anchor="middle">4. accents to plain letters</text><rect class="d-panel" x="10" y="184" width="160" height="30" rx="6"/><text x="90" y="204" text-anchor="middle">okafor amara</text><rect class="d-panel" x="180" y="184" width="150" height="30" rx="6"/><text x="255" y="204" text-anchor="middle">amara  okafor</text><text class="s" x="170" y="236" text-anchor="middle">5. split into words</text><text class="s" x="170" y="254" text-anchor="middle">6. sort, drop repeats, join</text><rect class="d-sage" x="10" y="262" width="160" height="32" rx="6" stroke-width="2"/><text x="90" y="283" text-anchor="middle">amara okafor</text><rect class="d-sage" x="180" y="262" width="150" height="32" rx="6" stroke-width="2"/><text x="255" y="283" text-anchor="middle">amara okafor</text><path class="d-ink" d="M90 294V326" stroke-width="2" marker-end="url(#t3u3a4)"/><path class="d-ink" d="M255 294V326" stroke-width="2" marker-end="url(#t3u3a4)"/><rect class="d-gold" x="60" y="330" width="220" height="56" rx="8" stroke-width="2"/><text x="170" y="354" text-anchor="middle">Same key: one cluster</text><text class="s" x="170" y="374" text-anchor="middle">you choose the value to keep</text></svg>', alt:"Two values, space Okafor comma Amara, and AMARA OKAFOR with a double space, go through six steps. The steps are: trim, lowercase, remove punctuation, turn accents into plain letters, split into words, then sort and join. Both become the key amara okafor, so they form one cluster. The user chooses which value to keep.", cap:"Two values, one key. Because the words are sorted, word order and commas stop mattering."},
      "Step 6 also drops a word that appears twice, so `Kerrow Kerrow North` gets the key `kerrow north`. And because the words are sorted, `Okafor, Amara`, `amara okafor` and `AMARA  OKAFOR` all get the key `amara okafor`. `Müller` and `Muller` both become `muller`. The manual calls fingerprint the method “least likely to produce false positives”, which means least likely to group values that are really different. That is why it comes first.",
      {h:"Your turn 1 · works anywhere · about 6 minutes"},
      "On paper, follow the six steps and write the fingerprint key of each value: (a) `Ellis, Port` (b) `PORT ELLIS` (c) `Port-Ellis` (d) `Port Elis`. Which of them form a cluster? The answers are at the start of the next part."
    ]},
    {h:"What fingerprint misses, and looser keys", body:[
      "**Answers to Your turn 1:** (a) `ellis port` (b) `ellis port` (c) `portellis` (d) `elis port`. Only (a) and (b) collide, so they form one cluster. The hyphen in (c) is removed without a space, which glues the words. The typo in (d) changes the letters.",
      "So knowing the steps tells you what fingerprint **won’t** find, and where it can mislead:",
      {list:["**Typos** change letters, so `Port Elis` doesn’t join `Port Ellis`.","**Joined or hyphenated words** get glued: `Port-Ellis` becomes `portellis`. The Data Carpentry survey has a real pair like this: `Ruaca-Nhamuenda` and `Ruaca - Nhamuenda`.","**Word order is ignored**, so `Lin Mei` and `Mei Lin` collide. That might be one person written family name first, or two different people.","**Accents are removed**, so two names that differ only by an accent collide, even if they are different names."]},
      {h:"Looser keys"},
      "The other keying functions build looser keys. They find more, including more wrong matches:",
      {table:[["Keying function","How it makes the key","Good for"],["n-Gram fingerprint (n = 2 at first)","Removes spaces and punctuation, then lists every run of n letters in order and sorts them","Spacing errors, like “lookout” and “look out”"],["n-Gram fingerprint with n = 1","Just the sorted set of letters","Small typos, but watch for wrong matches"],["Sound-based keys (Metaphone3 and others)","A code for how the word sounds in one language","Names spelled from hearing them"]]},
      "With n = 1, `Port Ellis`, `Port Elis` and `Port-Ellis` all use the letters e, i, l, o, p, r, s, t, so they collide. But so would any other values made of the same letters: the manual’s example is “Wellington” and “Elgin Town”.",
      "The manual recommends working **from the strictest method to the loosest**. At each stage, merge only what is clearly right. Each looser method needs more checking by you."
    ]},
    {h:"Nearest neighbor: counting edits", body:[
      "**Nearest neighbor** methods compare values in pairs. They group values that are closer than a distance you set, called the **Radius**. The usual distance is the [[edit-distance|Levenshtein distance]]: the smallest number of single-letter changes that turn one text into the other. A change is inserting a letter, deleting a letter or replacing one letter with another.",
      {ex:"port elis  →  port ellis     insert one l          = 1\nkerrwo     →  kerrow         replace w→o, o→w      = 2\nana silva  →  ana silvia     insert i              = 1\nnorth      →  south          replace n→s, r→u      = 2", label:"Worked example: Levenshtein distances", mono:true},
      "Look at the second line. Swapping two neighboring letters counts as **two** replacements in Levenshtein distance. And look at the third: `Ana Silva` and `Ana Silvia` are one edit apart, but they could easily be two different people. A small distance doesn’t mean the same meaning.",
      "OpenRefine starts with Radius 1.0 and **Block chars** 6. To save time, it only compares values that share a run of 6 characters. So a value shorter than that is never compared at all: `Kerow` (5 letters) is never compared with `Kerrow`. The manual suggests a block value of at least 3; smaller values make clustering much slower. A larger radius finds more clusters, and more wrong ones.",
      "One more distance, **PPM**, judges how alike two values are in a different way. The manual calls it very loose, best used as a “last resort”.",
      {h:"Your turn 2 · works anywhere · about 5 minutes"},
      "Work out the Levenshtein distance of each pair: (a) `hana kim` and `hana kin` (b) `mei` and `may` (c) `lucia` and `lucía`. The answers are at the start of the next part."
    ]},
    {h:"A cluster round in OpenRefine", body:[
      "**Answers to Your turn 2:** (a) **1**: replace m with n. (b) **2**: replace e with a, and i with y. (c) **1**: replace i with í. To the computer, an accented letter is a different letter.",
      {h:"Your turn 3 · needs a computer · about 15 minutes"},
      "Copy these ten lines. They are a header and nine towns from a messy form. (`Ellis Port` has no comma here: in pasted data, a comma would start a new column.)",
      {ex:"town\nPort Ellis\nport ellis\nEllis Port\nPort Elis\nPort-Ellis\nKerrow\nKerow\nKERROW\nKerrow North", label:"Practice data: towns to cluster", mono:true},
      {ol:[
        "In OpenRefine, choose **Create project → Clipboard**, paste, click **Next »**, leave “Trim leading & trailing whitespace” **checked** this time, and click **Create project »**.",
        "On **town**, choose **Facet → Text facet**. Expected: **9 choices**. Click **Cluster** in the facet box.",
        "With **key collision** and **fingerprint**, expected: **2 clusters**. One has Port Ellis, port ellis and Ellis Port; the other has Kerrow and KERROW. Check **Merge?** for both. Make sure the New cell values say `Port Ellis` and `Kerrow` (retype them if not). Click **Merge selected & re-cluster**.",
        "Change **Keying function** to **ngram-fingerprint** and set **Ngram size** to **1**. Expected: **2 new clusters**: Port Ellis with Port Elis and Port-Ellis, and Kerrow with Kerow. Check both, check the New cell values, and merge. Then close the window."
      ]},
      "Expected in the text facet: **3 choices**: Port Ellis 5, Kerrow 3 and **Kerrow North 1**. No method grouped Kerrow North, which is right: it may be a different place.",
      "**Phone only?** In a new sheet of your Cleaning practice spreadsheet, type the nine towns in A2 to A10. In B2 type `=LOWER(TRIM(A2))` and copy it down to B10. In D1 type `=UNIQUE(B2:B10)`. Expected: **7 values**. This rough key joins only differences of capitals and spaces. Then work out the fingerprint keys of the nine towns on paper, and group the ones that match. Expected: the same 2 clusters as step 3."
    ]},
    {h:"When clustering is the wrong tool", body:[
      "Clustering works on characters, not meanings. OpenRefine’s own technical notes say it is “by no means enough” for deciding what really refers to the same thing. Some cases need other approaches:",
      {list:["**Different things with similar names.** `Kerrow` and `Kerrow North`, or two people called `Ana Silva`. Keep them apart unless other evidence says otherwise.","**Short forms and nicknames.** `St.` and `Saint`, or `Bob` and `Robert`: no method above links them reliably. Write a list of agreed replacements instead (Lesson 3).","**Matching to an official list.** Sometimes there is a trusted list, such as official place names or a members list. Match your values to it instead. Lesson 9 shows the idea with a simple similarity score."]},
      {tip:"After each round of merges, look at the text facet again. The values that remain are the best check of what clustering did."}
    ]}
   ],
   try:[
    {id:"t3u3-l4-x1", after:1, type:"order", q:"Put the fingerprint key steps in the order OpenRefine’s documentation lists them, for the value `␣Fernández, Lucía`.", items:[
      {t:"Trim spaces at the start and end", why:"First the outer whitespace goes: `Fernández, Lucía`."},
      {t:"Change all letters to lowercase", why:"`fernández, lucía`."},
      {t:"Remove punctuation", why:"The comma goes: `fernández lucía`."},
      {t:"Turn accented letters into plain ones", why:"`fernandez lucia`."},
      {t:"Split into words, sort them, remove repeats and join", why:"`fernandez lucia` (here already in alphabetical order), the final key."}]},
    {id:"t3u3-l4-x2", after:2, type:"mcq", q:"Which pair will the **fingerprint** method put in the same cluster?", options:[
      {t:"`Mei Lin` and `Lin Mei`", ok:true, why:"Right. Fingerprint sorts the words, so both get the key `lin mei`. Whether to merge is your call: it could be one person written in two name orders, or two people."},
      {t:"`Port-Ellis` and `Port Ellis`", why:"Removing the hyphen glues the words: `portellis` versus `ellis port`. Different keys."},
      {t:"`Kerow` and `Kerrow`", why:"The missing r changes the letters, so the keys are `kerow` and `kerrow`. n-Gram fingerprint with n = 1 would find this pair, because both use the letters e, k, o, r, w."},
      {t:"`Port Elis` and `Port Ellis`", why:"Different letters, so different keys. Try n-gram with n = 1, or Levenshtein with radius 1."}]},
    {id:"t3u3-l4-x3", after:3, type:"number", q:"What is the Levenshtein distance between `chirdozo` and `chirodzo`?", answer:2, tol:0, unit:"edits", why:"The strings differ only in positions 5 and 6: `do` versus `od`. Levenshtein distance counts insertions, deletions and substitutions, so the swap needs two substitutions (d→o and o→d): distance 2.", wrongs:[{v:1, tol:0, why:"Swapping two neighboring letters counts as one edit in a different measure (Damerau-Levenshtein). But plain Levenshtein, which OpenRefine uses, has no swap operation. It takes two substitutions."},{v:4, tol:0, why:"Only two characters differ; the other six already match."}]},
    {id:"t3u3-l4-x4", after:5, type:"mcq", q:"Fatima’s cluster window suggests merging `Ana Silva` (12 rows) and `Ana Silvia` (3 rows) into `Ana Silva`. What should she do?", options:[
      {t:"Leave it unchecked until she has checked other details", ok:true, why:"Right. Two people can have names one letter apart. A merge would give one person’s records to another. Check other columns, such as email or date of birth, first."},
      {t:"Merge: the most common spelling is always right", why:"The count tells you which spelling is common, not whether these are the same person."},
      {t:"Merge, because a distance of 1 proves they’re the same", why:"Edit distance measures how similar the characters are, not whether they mean the same thing."},
      {t:"Delete the 3 `Ana Silvia` rows", why:"Deleting loses real records, and these may belong to a different person."}]},
    {id:"t3u3-l4-x6", after:5, type:"sort", q:"Kenji is clustering a column of town names. Which method is most likely to suggest each merge?", buckets:["Fingerprint","n-Gram (n = 1) or Levenshtein","Neither: needs a human list"], items:[
      {t:"`kerrow` and `KERROW`", b:0, why:"Only case differs; fingerprint lowercases, so the keys collide."},
      {t:"`Ellis, Port` and `Port Ellis`", b:0, why:"Fingerprint ignores punctuation and word order."},
      {t:"`Port Elis` and `Port Ellis`", b:1, why:"A one-letter typo: same letter set (n = 1) and distance 1."},
      {t:"`St. Ann’s` and `Saint Ann’s`", b:2, why:"An abbreviation. The characters differ too much; a list of agreed replacements works better."},
      {t:"`Kerow` and `Kerrow`", b:1, why:"A missing letter: the same set of letters (n = 1) and distance 1. For Levenshtein, lower Block chars below the default 6, because `Kerow` has only five letters."}]},
    {id:"t3u3-l4-x8", after:5, type:"explain", q:"OpenRefine’s fingerprint method puts `Lin Mei` and `Mei Lin` in one cluster, and nearest-neighbor suggests merging `Ana Silva` with `Ana Silvia`. Explain why you shouldn’t simply check Merge on every suggestion.", model:"Clustering compares characters, not meanings. The fingerprint key ignores word order, so `Lin Mei` and `Mei Lin` collide: they might be one person written family-name-first and given-name-first, or two different people. `Ana Silva` and `Ana Silvia` are one edit apart but could easily be two people. Each cluster is only a suggestion. Before merging I’d check other evidence, such as email or date of birth, and keep values apart if I’m unsure.", points:["Says clustering works on characters, not meaning", "Explains why each example might be two different people", "Says every merge needs a human decision", "Suggests checking other evidence, or keeping values separate when unsure"]},
   ],
   apply:{intro:"Use a real column with many spelling variants, or the towns from Your turn 3.", tasks:[
     {t:"Cluster a real column from strict to loose (needs a computer, about 20 minutes)", how:["Make a project from a file with a messy text column, such as cities, schools or job titles. Trim the column first with Common transforms.","Open a text facet and write down how many choices it shows.","Click **Cluster**. Work through fingerprint, then ngram-fingerprint with sizes 2 and 1, then nearest neighbor with levenshtein. Merge only what you are sure about.","Write down the number of choices in the text facet at the end, and one cluster you chose **not** to merge, with your reason.","**Phone only?** Do it with a helper column of `=LOWER(TRIM(A2))` and `=UNIQUE(`, then group the rest by hand with fingerprint keys on paper."], write:"Choices before and after, and one cluster you didn’t merge (and why)"}
   ], proof:"A column with fewer, cleaner values, a note of the methods you used, and at least one merge you refused with a reason."},
   read:[{book:"dcss", where:"OpenRefine for Social Science Data → “Working with OpenRefine” → “Using clustering to detect possible typing errors”"}]
  },

  /* ===================== LESSON 8 · GREL (new id l9) ===================== */
  {id:"t3u3-l9", title:"GREL: writing your own transforms", minutes:80,
   hook:{q:"In OpenRefine you type `value.trim()` once. How many cells of the column does it change?", options:["Only the cell you clicked","Every cell (in the matching rows) that has spaces at its ends","Every cell, by adding spaces","None until you copy it down, as in a spreadsheet"], answer:1, reveal:"**Every cell in the matching rows that has spaces at its ends.** In OpenRefine you write a rule once, and it runs on every cell of the column, one after another. There is nothing to copy down. This lesson teaches the small language these rules are written in, GREL."},
   goals:[
     "Write a GREL expression in the Transform window, and check its preview before you apply it",
     "Read dot-form expressions from left to right, such as `value.trim().toTitlecase()`",
     "Replace text with `replace`, and turn a missing-value code into a true blank with `if`",
     "Read one regular expression, `[^0-9]`, that keeps only digits"
   ],
   learn:[
    {h:"Transform: one rule for a whole column", body:[
      {lead:"When a fix isn’t a merge and isn’t in Common transforms, you write a short rule of your own. OpenRefine runs it on every cell of the column."},
      "**Time for this lesson:** about 20 minutes of reading and about 60 minutes of practice. The four Your turn tasks **need a computer** with OpenRefine. Each has a **Phone only?** version with a spreadsheet formula that does the same job.",
      "Choose a column’s **Edit cells → Transform…**. A window opens with a box for an **expression**: a short piece of code that works out a value. Below the box, a **preview** shows each row’s current value and what your expression would turn it into. Nothing changes until you click **OK**.",
      "The language is [[grel|GREL]], the General Refine Expression Language. In an expression, the word `value` means “what’s in this cell now”. The expression runs once for each cell, with `value` set to that cell’s contents.",
      "Below the box, **On error** is set to **keep original**. If the expression fails on a cell, for example because the cell holds a number and the expression expects text, that cell stays as it was. Keep that setting while you learn.",
      {h:"Your practice project · needs a computer · about 5 minutes"},
      "On the computer, copy these four lines from this lesson. The first town has a space before it:",
      {ex:"town,phone,hours\n port ellis,(04) 5550-1932,4\nPt. Ellis,04 5550 2210,n/a\nKERROW,0455503381,2", label:"Practice data: GREL", mono:true},
      "Make a new project from the clipboard, as before, with “Trim leading & trailing whitespace” **unchecked**. Leave “Attempt to parse cell text into numbers” **unchecked** too, or the phone numbers would become numbers and lose their first 0. Name it `GREL practice`. Expected: **3 rows** and three columns.",
      "**Phone only?** Skip this. The phone versions of the tasks below use your Sign-ups sheet from Lesson 5."
    ]},
    {h:"Functions and the dot form", body:[
      "GREL has functions, like a spreadsheet. A function can be written in two ways that mean exactly the same thing:",
      {code:['trim(value)','value.trim()','','toTitlecase(trim(value))','value.trim().toTitlecase()'].join("\n"), lang:"txt", label:"GREL: full form and dot form", cap:"The dot form reads from left to right: take the value, trim it, then put it in title case. For `␣␣PORT ELLIS`, both forms give `Port Ellis`."},
      "Most people use the **dot form**. Each `.function()` works on the result of everything before it, so you can **chain** several steps, one after another. Compare this with a spreadsheet, where you read from the inside out: `=PROPER(TRIM(A2))` does the same as `value.trim().toTitlecase()`.",
      "Two more rules: text you type goes in double quotes, such as `\"Port \"`. And GREL joins text with `+`, not with `&` as spreadsheets do: `value + \" (checked)\"` adds the words “ (checked)” to the end.",
      {h:"Your turn 1 · needs a computer · about 8 minutes"},
      "In **GREL practice**, on **town**, choose **Edit cells → Transform…**. Type `value.trim().toTitlecase()` and look at the preview before you click OK. Expected: `␣port ellis` → **Port Ellis**, `Pt. Ellis` → **Pt. Ellis** (no change), `KERROW` → **Kerrow**. Click **OK** and read the yellow message.",
      "**Phone only?** Open the Formula Lab’s practice sheet (link below). If it isn’t empty, tap **Clear the sheet** twice. In A1:A4 type `town`, then one space followed by `port ellis`, then `Pt. Ellis` and `KERROW`. Tap **Enter** after each; the cell below is selected for you.",
      "Tap B2, type `=PROPER(TRIM(A2))` and tap **Enter**. Tap B2 again and tap **Copy down ↓** twice. Expected in B2:B4: **Port Ellis**, **Pt. Ellis**, **Kerrow**, the same as the GREL preview. Then write the GREL version on paper: `value.trim().toTitlecase()`. Use your browser’s **Back** button to return here.",
      {lab:"practice", t:"Phone only? Trim and fix capitals (practice sheet)"}
    ]},
    {h:"Replacing text", body:[
      "`replace` changes one piece of text into another, wherever it appears in the cell. It takes two inputs in its parentheses: what to find, and what to put instead.",
      {code:['value.replace("Pt. ", "Port ")','  "Pt. Ellis"   →  "Port Ellis"','  "Kerrow"      →  "Kerrow"   (nothing to replace)'].join("\n"), lang:"txt", label:"Replacing a short form", cap:"The text to find includes the period and the space after it. That makes it more exact, so it won’t change a `Pt` inside another word."},
      "This is the GREL version of SUBSTITUTE. The same care applies as in Lesson 3: make the text you look for as exact as you can, and check the preview for values you didn’t mean to change.",
      {h:"Your turn 2 · needs a computer · about 5 minutes"},
      "On **town**, choose **Transform…** and type `value.replace(\"Pt. \", \"Port \")`. Expected in the preview: only `Pt. Ellis` changes, to **Port Ellis**. Click **OK**. The town column now holds Port Ellis, Port Ellis and Kerrow.",
      "**Phone only?** In your Sign-ups sheet, type `=SUBSTITUTE(B5, \"Pt. \", \"Port \")` in an empty cell (B5 holds `Pt. Ellis`). Expected: **Port Ellis**."
    ]},
    {h:"Missing-value codes: if and null", body:[
      "The `n/a` in the hours column is a code for a missing value. In GREL you can turn it into a true blank with `if`:",
      {code:['if(value == "n/a", null, value)'].join("\n"), lang:"txt", label:"Turn a code into a true blank"},
      {list:[
        "`if(test, result if yes, result if no)` works like the spreadsheet IF: it checks the test and gives one of two results.",
        "`==` (two equals signs) asks “is it the same as?”. In GREL, a comparison always needs two equals signs.",
        "`null` means **no value at all**: an empty cell. It is different from `\"\"` (empty text) and from 0.",
        "So: if the cell holds exactly `n/a`, the result is null; otherwise the result is the value, unchanged."
      ]},
      {h:"Your turn 3 · needs a computer · about 8 minutes"},
      "On **hours**, choose **Transform…** and type `if(value == \"n/a\", null, value)`. Expected in the preview: **4** stays 4, **n/a** becomes empty, **2** stays 2. Click **OK**. Then choose **Edit cells → Common transforms → To number**. Expected: **2** cells changed, and no cell is left as text.",
      "**Phone only?** In your Sign-ups sheet, type `=IF(C7=\"n/a\", \"\", C7)` in an empty cell (C7 holds Ana Silva’s `n/a`). Expected: an **empty-looking** cell. Change C7 to C2 in the formula. Expected: **4**."
    ]},
    {h:"Splitting, and one pattern", body:[
      "Two more recipes cover common jobs. Read each one in small pieces.",
      {code:['value.split(",")[0].trim()','  "Kerrow, Mon"   →  "Kerrow"'].join("\n"), lang:"txt", label:"Keep the first part of a cell"},
      {list:["`split(\",\")` cuts the text at each comma and gives a **list** of pieces: `Kerrow` and ` Mon`.","`[0]` picks one item from the list by its position. Counting starts at 0, so `[0]` is the first piece.","`trim()` removes any space that was next to the comma."]},
      "The second recipe uses a [[regular-expression|regular expression]]: a pattern that describes a kind of text, written between two slashes.",
      {code:['value.replace(/[^0-9]/, "")','  "(04) 5550-1932"   →  "0455501932"'].join("\n"), lang:"txt", label:"Keep only the digits"},
      {list:["`/…/`: the slashes mean “this is a pattern, not plain text”.","`[0-9]` means “any one digit”. Square brackets hold a set of characters, and `0-9` is the range 0 to 9.","`^` at the start of the set means **not**: `[^0-9]` is “any one character that is **not** a digit”.","`\"\"` replaces each of those characters with nothing. Only the digits remain."]},
      {h:"Your turn 4 · needs a computer · about 5 minutes"},
      "On **phone**, choose **Transform…** and type `value.replace(/[^0-9]/, \"\")`. Expected in the preview: **0455501932**, **0455502210** and **0455503381**. The third phone number had no other characters, so it doesn’t change. Click **OK**.",
      "**Phone only?** On paper, write what the expression gives for `+81 (90) 1234-5678`. Expected: **819012345678**."
    ]},
    {h:"Before you click OK", body:[
      {list:[
        "**Test on a few rows.** Use a facet to select a few rows, try the expression, and look at the preview. Remove the facet before you run it for real.",
        "**Watch decimal commas.** `value.replace(\",\", \"\").toNumber()` is right only if commas separate thousands. In data that uses the comma as a decimal mark, it turns 1,5 into 15.",
        "**Title case has the same problem as PROPER.** `toTitlecase()` makes `McKenzie` into `Mckenzie`. Check names by eye.",
        "**Undo is always there.** Every transform is a step in the Undo / Redo tab (Lesson 10), so a mistake can be undone."
      ]},
      {key:"Write the rule once, read the preview, then click OK. The rule runs on every matching cell."}
    ]}
   ],
   try:[
    {id:"t3u3-l9-x1", after:1, type:"mcq", q:"Which GREL expression does the same as `toTitlecase(trim(value))`?", options:[
      {t:"`value.trim().toTitlecase()`", ok:true, why:"Right. The dot form reads from left to right: take the value, trim it, then put it in title case. That is the same order as the full form, read from the inside out."},
      {t:"`value.toTitlecase.trim`", why:"Every function needs its parentheses, even when they are empty: `trim()`. Without them, GREL doesn’t run the function."},
      {t:"`trim.toTitlecase(value)`", why:"In the dot form, `value` comes first and each function follows it: `value.trim().toTitlecase()`."},
      {t:"`value + trim() + toTitlecase()`", why:"`+` joins text in GREL. It doesn’t run one function after another; the dot does."}]},
    {id:"t3u3-l4-x7", after:2, type:"mcq", q:"Tomás wants to turn `Pt. Ellis` into `Port Ellis` in the town column without touching anything else. Which expression does it?", options:[
      {t:"`value.replace(\"Pt. \", \"Port \")`", ok:true, why:"Right. It replaces the exact text `Pt. ` (with its space) wherever it appears; values without it stay the same."},
      {t:"`replace(\"Pt. \", \"Port \")`", why:"In full form the first argument must be the text to work on: `replace(value, \"Pt. \", \"Port \")`. Without `value` there’s nothing to replace in."},
      {t:"`value.replace(\"Pt\", \"Port\")`", why:"Without the period and space this would also change any other `Pt` inside a value, for example in `Ptarmigan Hill`."},
      {t:"`value + \"Port Ellis\"`", why:"`+` joins text: this would give `Pt. EllisPort Ellis`."}]},
    {id:"t3u3-l9-x2", after:3, type:"mcq", q:"A cell in the hours column holds `4`. What does `if(value == \"n/a\", null, value)` give for it?", options:[
      {t:"`4`, unchanged", ok:true, why:"Right. The test asks whether the cell is exactly `n/a`. It isn’t, so `if` gives its third input, `value`: the 4 that was already there."},
      {t:"An empty cell (null)", why:"Only a cell that is exactly `n/a` becomes null. For any other value, the test is false and the value stays."},
      {t:"The text `n/a`", why:"The expression never writes `n/a`. It only checks for it."},
      {t:"An error, because 4 is not `n/a`", why:"A false test isn’t an error. `if` simply gives its third input when the test is false."}]},
    {id:"t3u3-l4-x5", after:4, type:"match", q:"Match each GREL expression to what it returns for the input shown.", pairs:[
      ["`\"␣Kerrow␣\".trim()`","`Kerrow`","trim removes whitespace at both ends."],
      ["`\"PORT ELLIS\".toTitlecase()`","`Port Ellis`","toTitlecase capitalizes each word’s first letter and lowercases the rest."],
      ["`\"Kerrow, Mon\".split(\",\")[0]`","`Kerrow` (the first piece of the list)","split makes a list at each comma, and [0] takes the first item."],
      ["`\"(04) 5550\".replace(/[^0-9]/, \"\")`","`045550`","The pattern matches every non-digit, and each is replaced with nothing."]]},
    {id:"t3u3-l9-x3", after:4, type:"number", q:"What does `value.replace(/[^0-9]/, \"\")` give for `Tel. 090 1234 5678`? Type the number of characters in the result.", answer:11, tol:0, unit:"characters", why:"Every character that isn’t a digit is removed: the letters, the period and the spaces. What remains is 09012345678: 3 + 4 + 4 = 11 digits.", wrongs:[{v:13, tol:0, why:"That keeps the two spaces between the groups. Spaces aren’t digits, so `[^0-9]` removes them too."},{v:18, tol:0, why:"That is the length of the whole text. The pattern removes every character that isn’t a digit."},{v:10, tol:0, why:"Count again: 090 has 3 digits, then 1234 and 5678 have 4 each. That makes 11."}]}
   ],
   apply:{intro:"Use your GREL practice project, or a real column that needs a rule.", tasks:[
     {t:"Write one rule of your own (needs a computer, about 15 minutes)", how:["Pick one problem in a real column that Common transforms can’t fix: a short form to replace, a code to turn into a blank, or extra characters to remove.","Write the expression in **Transform…**, starting with `value` and adding one function at a time. Check the preview after each change.","Click **OK**, read the yellow message, and look at the column with a text facet.","**Phone only?** Write the matching spreadsheet formula (SUBSTITUTE, IF, TRIM, UPPER or LOWER) in a helper column instead, and check it with UNIQUE."], write:"Your expression (or formula), and what it changed"}
   ], proof:"A GREL practice project where town, hours and phone are clean, or the same three fixes made with spreadsheet formulas on a phone."},
   read:[{book:"dcss", where:"OpenRefine for Social Science Data → “Working with OpenRefine” → “Transforming data”"}]
  },

  /* ===================== LESSON 9 · Duplicates and near matches (old id l5) ===================== */
  {id:"t3u3-l5", title:"Duplicates and near matches", minutes:80,
   hook:{q:"In a food bank’s shift sheet, one row is one shift. Fatima appears on three rows: 3, 10 and 17 October. How many of those rows are duplicates to remove?", options:["0","1","2","3"], answer:0, reveal:"**0.** Each row is a different shift, so all three are real. They are **repeats**, not duplicates. “Remove duplicates” sounds simple until you ask: duplicate of what? This lesson starts with that question, then shows how to find and remove real duplicates safely, and how to handle names that are only nearly the same."},
   goals:[
     "Tell exact duplicates, duplicate records and real repeats apart, and choose the column (or columns) that identify a record",
     "Flag duplicates with COUNTIF before removing anything",
     "Remove duplicates in a spreadsheet, keeping the right row, and check the count",
     "Work out a simple similarity score, and explain the trade-off of a threshold"
   ],
   learn:[
    {h:"What counts as a duplicate?", body:[
      {lead:"Before removing anything, write down one sentence: **one row = one what?** A person, a shift, a payment? The answer decides what a duplicate is."},
      "There are three situations, and only two of them are problems:",
      {table:[["Situation","Example","What to do"],["Exact duplicate rows","The same sign-up imported twice: every cell the same","Remove the extra copies"],["Duplicate records","Fatima signed up on paper and online: same person, slightly different details","Merge carefully, keeping the best details"],["Real repeats","Fatima volunteered on three different days: three real shifts","Keep them all"]]},
      "**Time for this lesson:** about 20 minutes of reading and about 60 minutes of practice. The three Your turn tasks **work on a phone**. One short part about OpenRefine needs a computer and is optional.",
      "A [[duplicate-record]] is two or more rows that describe the same real thing. To find them, you need a **key**: the column or columns that should be different on every row. For a list of people, that might be an email address or a member number. For shifts, it is the person **plus** the date and the shift. If the table has an [[primary-key-sheet|ID column]] that is unique for every row, use it (Unit 2 of this track explains why every table should have one)."
    ]},
    {h:"Flag first: COUNTIF", body:[
      "**Flag first, remove later.** A helper column can mark every row whose key appears more than once:",
      {ex:"=COUNTIF($A$2:$A$9, A2)>1", label:"Flag repeated values in A2:A9", mono:true},
      {list:[
        "`COUNTIF($A$2:$A$9, A2)` counts how many cells in A2:A9 hold the same value as A2.",
        "The `$` signs lock the range, so it stays A2:A9 when you copy the formula down. The `A2` without `$` changes to A3, A4 and so on.",
        "`>1` asks “is that more than 1?”. The answer is TRUE for a value that appears more than once, and FALSE for a value that appears only once."
      ]},
      "COUNTIF ignores capitals but not spaces. So `ana@example.org` and `Ana@Example.org` count as the same, but `ana@example.org␣` with a hidden space doesn’t. Trim the key column first (Lesson 2).",
      {h:"Your turn 1 · works on a phone · about 10 minutes"},
      "In the Google Sheets or Excel app, make a new sheet. Type `email` in A1, then these eight addresses in A2 to A9:",
      {ex:"A2  ana@example.org\nA3  kenji@example.org\nA4  Ana@Example.org\nA5  mei@example.org\nA6  kenji@example.org\nA7  sione@example.org\nA8  mei@example.org\nA9  priya@example.org", label:"Practice data: emails", mono:true},
      "In B1 type `repeat?`. In B2 type `=COUNTIF($A$2:$A$9, A2)>1` and copy it down to B9. Expected: **TRUE** in rows 2 to 6 and row 8, and **FALSE** in rows 7 and 9 (sione and priya). Six rows are flagged, holding **3** different addresses."
    ]},
    {h:"Removing duplicates, keeping the right row", body:[
      "Most apps have a command that deletes duplicate rows:",
      {table:[["App","Command","Notes"],["Excel (computer)","**Data → Remove Duplicates**","Ignores capitals; deletes rows for good"],["Google Sheets (computer)","**Data → Data cleanup → Remove duplicates**","Google’s help says values that differ only in capitals count as duplicates"],["LibreOffice Calc","**Data → Duplicates…** (version 25.2 and later)","Compares exactly, so capitals matter"],["Numbers, and phone apps","Often no command","Sort by the key, then delete the extra rows by hand"]]},
      "These commands **keep the first row** of each group and delete the rest (Microsoft’s help says so for Excel). So sort first, to put the row you want to keep at the top of each group, such as the newest sign-up.",
      "Before you delete, copy the flagged rows to a separate sheet named **Removed**. If someone asks next month why a person disappeared, you can show them.",
      "Then check the count. Rows removed = flagged rows − different keys among them. With 6 flagged rows holding 3 addresses, 6 − 3 = 3 rows should go. Compare that with the number the app reports.",
      {h:"Your turn 2 · works on a phone · about 10 minutes"},
      "Remove the duplicates from your email sheet, keeping the first copy of each address. **On a phone:** delete the later copies by hand, working from the bottom up so the row numbers don’t shift: row 8 (mei), then row 6 (kenji), then row 4 (Ana@Example.org). To delete a row, tap its number at the left edge, then choose **Delete row** (or **Delete**). For a long list, sort by the key first so each repeat is next to its first copy. **On a computer:** select A1 to A9 and use the command from the table, telling it the data has a header row.",
      "Expected: **5 rows** of addresses remain (ana, kenji, mei, sione and priya), and **3** were removed. On a computer, the app’s message says the same numbers. Every TRUE in column B turns to FALSE, because no address repeats any more. If your app compares capitals exactly, it keeps `Ana@Example.org` and removes only 2. That is why you put the key in one case and trim it first."
    ]},
    {h:"Duplicates in OpenRefine (optional, needs a computer)", body:[
      "OpenRefine has its own tools for the same jobs:",
      {list:[
        "**Facet → Customized facets → Duplicates facet** on the key column shows `true` for values that appear in more than one row. It compares exactly, so trim and fix capitals first.",
        "To control which row comes first, sort the column, then choose **Sort → Reorder rows permanently**. A sort on its own only changes the view.",
        "Recent versions also have **All → Edit rows → Remove duplicate rows**, which asks which columns form the key. Like every operation, it works only on the rows matching your facets."
      ]}
    ]},
    {h:"Near matches: similarity scores", body:[
      "Many duplicates aren’t exact: `Fatima Haddad` and `Fatima Hadad`, or a town typed as `Kerow`. [[fuzzy-matching|Fuzzy matching]] gives each pair a **similarity score** and treats pairs above a chosen **threshold** as possible matches. The Levenshtein distance from Lesson 7 is one kind of score. Another common one goes from 0 (nothing alike) to 1 (the same):",
      {ex:"Similarity = 2 × letters that line up ÷ total letters in both\n\nkerow vs kerrow\nletters that line up in order: k e r o w = 5\ntotal letters: 5 + 6 = 11\nsimilarity = 2 × 5 ÷ 11 = 10 ÷ 11 = 0.91", label:"Worked example: a similarity score", mono:true},
      {h:"Choosing a threshold"},
      "This is the score that Python’s `difflib` uses. Then you choose a threshold, such as 0.8: pairs scoring 0.8 or more are treated as possible matches. The threshold is a trade-off:",
      {list:["**Too low**, and you get **false matches**: different things treated as one. If an official list has both `Ashby Vale` and `Ashby Dale`, a typed `Ashby Vail` scores 0.9 against the first and 0.8 against the second. With a threshold of 0.8, both pass.","**Too high**, and real matches are **missed**, so one person is still counted twice."]},
      "There is no perfect setting: only a setting plus a person who checks the borderline cases. For people, compare several fields as well as names. Two rows with similar names **and** the same email are very likely one person. Similar names with different birth years probably aren’t. Matching records about the same people across lists like this is called **record linkage**.",
      {key:"A similarity score finds candidates. Other evidence (email, date of birth, address) and a person decide."},
      {h:"Your turn 3 · works anywhere · about 5 minutes"},
      "On paper or with your phone’s calculator, work out the similarity of `hadad` and `haddad`. Count the letters that line up in order, then use the formula above. Round to two decimal places. Expected: **0.91**, because 5 letters line up (h, a, d, a, d) and 2 × 5 ÷ (5 + 6) = 10 ÷ 11. With a threshold of 0.8, this pair would be flagged for a person to check."
    ]}
   ],
   try:[
    {id:"t3u3-l5-x1", after:0, type:"sort", q:"In a food bank’s shift sheet, one row should be one shift. Which pairs of rows are problems to fix, and which are fine?", buckets:["Duplicate to resolve","Legitimate repeat: keep both"], items:[
      {t:"Two identical rows: Fatima, 3 Oct, morning, Kerrow (imported twice)", b:0, why:"Every cell is the same and one row is one shift: one of these is an accidental copy."},
      {t:"Fatima, 3 Oct, morning and Fatima, 10 Oct, morning", b:1, why:"Different dates: two real shifts."},
      {t:"Kenji, 3 Oct, morning and Kenji, 3 Oct, afternoon", b:1, why:"Different shifts on the same day are both real."},
      {t:"Ana Silva, 5 Oct, morning, email ana@example.org and ana silva␣, 5 Oct, morning, email ana@example.org", b:0, why:"Same person (same email), same shift: a duplicate record with messy typing."},
      {t:"Two different people called Mei Tanaka, both on 5 Oct, with different emails", b:1, why:"Same name, different people. Their different emails are the clue."}]},
    {id:"t3u3-l5-x9", after:1, type:"mcq", q:"In row 4, `=COUNTIF($A$2:$A$9, A4)>1` shows TRUE. What does that tell you?", options:[
      {t:"The value in A4 appears more than once in A2:A9", ok:true, why:"Right. COUNTIF counted at least 2 cells in the range that match A4, so `>1` is TRUE. It doesn’t say which row is the copy: that’s your decision."},
      {t:"Row 4 is the extra copy and should be deleted", why:"TRUE appears on **every** row of the group, including the first one. Decide which row to keep before deleting anything."},
      {t:"A4 is longer than 1 character", why:"COUNTIF counts matching cells. It doesn’t measure length; that would be LEN."},
      {t:"A4 holds the number 1", why:"`>1` compares the count with 1. It says nothing about what A4 holds."}]},
    {id:"t3u3-l5-x2", after:3, type:"number", q:"A table has 240 rows. A Duplicates facet on the member ID column shows 18 rows as `true`, made up of 7 different IDs. After removing duplicate rows by member ID (keeping the first of each), how many rows remain?", answer:229, tol:0, unit:"rows", why:"The 7 repeated IDs each keep one row. The rows removed are 18 − 7 = 11, so 240 − 11 = 229.", wrongs:[{v:222, tol:0, why:"That removes all 18 flagged rows, deleting those 7 members completely. Each repeated ID keeps one row."},{v:233, tol:0, why:"That subtracts the 7 distinct IDs instead of the extra copies. The extra copies are 18 − 7 = 11."}]},
    {id:"t3u3-l5-x3", after:4, type:"mcq", q:"Priya matches typed town names to an official list with a similarity cutoff of 0.8. `Ashby Vail` matches both `Ashby Vale` (0.9) and `Ashby Dale` (0.8). What does this show?", options:[
      {t:"A cutoff finds candidates, but close calls need checking", ok:true, why:"Right. Both scores pass the cutoff, yet only one place can be meant. They need other evidence: a person, or another field such as the postal code, has to decide."},
      {t:"The cutoff should be 0, so nothing is missed", why:"A cutoff of 0 would match every value to something, producing many wrong matches."},
      {t:"Fuzzy matching doesn’t work and should never be used for names", why:"It works well for finding candidates. The lesson is that its output needs review."},
      {t:"The higher score is always the right match", why:"Usually a good guess, but not a guarantee: the person could have meant Ashby Dale and mistyped it."}]},
    {id:"t3u3-l5-x10", after:4, type:"number", q:"Work out the similarity of `ellis` and `elis`, with the formula 2 × letters that line up ÷ total letters in both. Give the answer to two decimal places.", answer:0.89, tol:0.006, unit:"", why:"All 4 letters of `elis` line up in order with `ellis` (e, l, i, s). Total letters: 5 + 4 = 9. So 2 × 4 ÷ 9 = 8 ÷ 9 = 0.89.", wrongs:[{v:0.8, tol:0.006, why:"That is 4 ÷ 5: the letters that line up divided by the longer word only. The formula doubles the matching letters and divides by the letters of **both** words."},{v:0.44, tol:0.006, why:"That is 4 ÷ 9. Remember to multiply the letters that line up by 2."}]}
   ],
   apply:{intro:"Use a real list of people or records, or your email sheet from this lesson.", tasks:[
     {t:"Find and remove duplicates safely (works on a phone, about 20 minutes)", app:{
       ms:["Write one sentence: one row = one what? Then choose the key column.","Trim the key in a helper column if needed. Next to it, type `=COUNTIF($A$2:$A$100, A2)>1` (change the range to yours) and copy it down.","Copy every row marked TRUE to a new sheet named **Removed**.","Sort so that the row you want to keep comes first in each group.","On a computer: select the data and choose **Data → Remove Duplicates**, check **My data has headers**, and choose only the key column. On a phone: delete the extra rows by hand.","Check: rows removed should equal flagged rows minus different keys."],
       google:["Write one sentence: one row = one what? Then choose the key column.","Trim the key in a helper column if needed. Next to it, type `=COUNTIF($A$2:$A$100, A2)>1` (change the range to yours) and copy it down.","Copy every row marked TRUE to a new sheet named **Removed**.","Sort so that the row you want to keep comes first in each group.","On a computer: select the data and choose **Data → Data cleanup → Remove duplicates**, check **Data has header row**, and choose only the key column. On a phone: delete the extra rows by hand.","Check: rows removed should equal flagged rows minus different keys."],
       libre:["Write one sentence: one row = one what? Then choose the key column.","Next to it, type `=COUNTIF($A$2:$A$100; A2)>1` (LibreOffice may show `;` between inputs) and copy it down.","Copy every row marked TRUE to a new sheet named **Removed**.","Sort so that the row you want to keep comes first in each group.","Choose **Data → Duplicates…**, compare by the key column, and choose to remove. If your version has no Duplicates… item, sort and delete the extra rows by hand.","Check: rows removed should equal flagged rows minus different keys."],
       apple:["Write one sentence: one row = one what? Then choose the key column.","Next to it, type `=COUNTIF($A$2:$A$100, A2)>1` and copy it down.","Copy every row marked TRUE to a new sheet named **Removed**.","Numbers has no Remove Duplicates command. Sort by the key column so repeats are together, then delete the extra rows by hand.","Check: rows removed should equal flagged rows minus different keys."]},
      write:"One row = one what? How many rows were flagged, how many different keys, and how many removed?"}
   ], proof:"A list with no duplicate keys, a Removed sheet holding what you deleted, and a count check that adds up."},
   read:[{book:"dcss", where:"OpenRefine for Social Science Data → “Filtering and Sorting with OpenRefine”", note:"Background reading: sorting rows, and making a sort permanent before removing rows."}]
  },

  /* ===================== LESSON 10 · History, recipes and the cleaning log (new id l10) ===================== */
  {id:"t3u3-l10", title:"History, recipes and the cleaning log", minutes:75,
   hook:{q:"OpenRefine records every step you take in its history. What can that history **not** tell someone who checks your work next year?", options:["Which columns you changed","The exact rule each step used","How many cells each step changed","Why you kept Kerrow and Kerrow North apart"], answer:3, reveal:"**Why.** The history records **what** you did, step by step and exactly. It can’t record your reasons: the evidence you checked, or the person you asked. That is the job of a cleaning log, which you write yourself. This lesson covers both, and how to check your cleaning with numbers."},
   goals:[
     "Use OpenRefine’s Undo / Redo history to go back, and explain when later steps are lost",
     "Extract the history as a reusable recipe and apply it to a new file with the same columns",
     "Export clean data, and explain why a project archive can share data you removed",
     "Write a cleaning log with files, steps, counts, reasons and checks",
     "Check cleaning with row counts, distinct values and totals before and after"
   ],
   learn:[
    {h:"Undo / Redo: every step is listed", body:[
      {lead:"Every change you make in OpenRefine is listed in the **Undo / Redo** tab, on the left of the screen, starting from step 0, “Create project”."},
      "**Time for this lesson:** about 20 minutes of reading and about 55 minutes of practice. Your turn 1 and 2 **need a computer**; Your turn 2 has a **Phone only?** version. Your turn 3 and 4 **work anywhere**, and they are the most important part.",
      "Click any earlier step and the project goes back to how it was at that point. The later steps turn gray. Click a gray step and it comes back. Nothing is lost while you only look around.",
      {warn:"If you go back several steps and then make a **new** change, the gray steps are erased for good. OpenRefine asks you to confirm before it overwrites them."},
      {h:"Your turn 1 · needs a computer · about 5 minutes"},
      "Open your **Sign-ups practice** project and click the **Undo / Redo** tab. Expected: a numbered list that starts with **0. Create project** and includes your Trim, To titlecase and To number steps from Lesson 6. Click step **0**. Expected: the town column shows the original values again, with `port ellis` and `PORT ELLIS`. Now click the **last** step to bring everything back. Don’t make any change while you are on an earlier step.",
      "**Phone only?** Skip this task and read on. Your turn 3 and 4 work on any device."
    ]},
    {h:"The history is a recipe: Extract and Apply", body:[
      "The history is also a **recipe** you can reuse. Click **Extract…** and check the steps you want. OpenRefine shows them as [[sw-json|JSON]] text, a [[cleaning-script|cleaning script]]. JSON is a plain-text format that labels every value. Copy it into a plain text file.",
      "Next month a new file may arrive with the same column names. Create a project from it, open **Undo / Redo**, click **Apply…**, paste the JSON, and click **Run operations**. (Older versions and the Data Carpentry lesson call this button “Perform operations”.)",
      {fig:'<svg viewBox="0 0 340 390"><defs><marker id="t3u3a5" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-soft" x="10" y="10" width="320" height="170" rx="10" stroke-width="2"/><text x="170" y="32" text-anchor="middle">Undo / Redo: October file</text><text class="s" x="24" y="56">0. Create project</text><text class="s" x="24" y="80">1. Text transform on 9 cells in column</text><text class="s" x="40" y="96">town: grel:value.trim()</text><text class="s" x="24" y="120">2. Mass edit 16 cells in column town</text><text class="s" x="24" y="144">3. Remove 9 rows (duplicates)</text><text class="s" x="24" y="168">4. Edit single cell, row 57 (can’t extract)</text><path class="d-ink" d="M170 180V212" stroke-width="2" marker-end="url(#t3u3a5)"/><text class="s" x="180" y="200">Extract… steps 1–3</text><rect class="d-gold" x="60" y="216" width="220" height="50" rx="8" stroke-width="2"/><text x="170" y="238" text-anchor="middle">clean_steps.json</text><text class="s" x="170" y="256" text-anchor="middle">saved as plain text</text><path class="d-ink" d="M170 266V298" stroke-width="2" marker-end="url(#t3u3a5)"/><text class="s" x="180" y="286">Apply… → Run operations</text><rect class="d-sage" x="10" y="302" width="320" height="70" rx="10" stroke-width="2"/><text x="170" y="326" text-anchor="middle">November file, same columns</text><text class="s" x="170" y="348" text-anchor="middle">steps 1–3 repeated automatically;</text><text class="s" x="170" y="364" text-anchor="middle">check the new values by hand</text></svg>', alt:"The Undo/Redo history of an October project lists five steps. Step 0 is Create project. Step 1 is a text transform trimming the town column. Step 2 is a mass edit of 16 cells from clustering. Step 3 removes 9 rows (duplicates). Step 4 is an edit of a single cell on row 57, which is not extractable. Steps 1 to 3 are extracted to a plain-text JSON file. This file is applied to a November file with the same columns, and it repeats the steps automatically. New values still need checking by hand.", cap:"Extract the steps once, apply them to every similar file. Single-cell edits can’t be extracted, and new data may bring new problems."},
      "Here is one step as JSON, shortened. Each line is a label in quotes, a colon, then a value:",
      {code:['[','  {','    "op": "core/text-transform",','    "engineConfig": {"facets": [], "mode": "row-based"},','    "columnName": "town",','    "expression": "grel:value.trim()",','    "onError": "keep-original",','    "description": "Text transform on cells in column town using expression grel:value.trim()"','  }',']'].join("\n"), lang:"txt", label:"One extracted step (shortened)", cap:"`op` is the kind of operation, `columnName` the column, `expression` the exact GREL rule, `engineConfig` the facets that were active, and `onError` what to do when a cell fails. Real extracts include a few more lines."},
      "Two limits matter. The manual notes that **not every step can be extracted**: an edit to one single cell, for example, can’t be replayed. And a recipe repeats exactly what it was told: a merge from clustering replaces the specific values it saw, so next month’s new misspelling won’t be fixed. After you apply a recipe, look at the facets again.",
      {h:"Your turn 2 · needs a computer · about 8 minutes"},
      "In **Sign-ups practice**, click **Undo / Redo → Extract…**. Check your Trim, To titlecase and To number steps, and copy the text on the right. Open a plain text editor (Notepad on Windows; on a Mac, TextEdit after choosing **Format → Make Plain Text**), paste, and save the file as `clean_steps.json`. Expected: the text starts with `[` and contains `\"op\": \"core/text-transform\"` once for each step you checked.",
      "**Phone only?** Write your spreadsheet recipe instead. In your notes app, write one line for each helper column of your Cleaning practice sheet, with its formula. Expected: three lines, for columns C, D and E: `=TRIM(A2)`, `=PROPER(C2)` and `=SUBSTITUTE(D2, \"Pt. Ellis\", \"Port Ellis\")`. Like the JSON, this list lets you repeat the cleaning on new data."
    ]},
    {h:"Exporting your work", body:[
      "When the data is clean, get it out: click **Export** at the top right and choose a format. **Comma-separated value** (CSV) is the best choice for sharing, and for other programs ({{csv-files}}). Excel and other spreadsheet formats are there too.",
      "Remember the facet trap from Lesson 6: most exports include only the **rows currently matching**. Remove all facets and check the row count before you export.",
      "To share the whole project, choose **Export → OpenRefine project archive to file**. You get a `.openrefine.tar.gz` file with the data and its complete history. Another person opens it with **Import project** on their start screen and sees every step you took.",
      {warn:"A project archive contains the **original raw data** as well as the clean result, because the history can be undone back to step 0. If you removed names or other personal details during cleaning, sharing the archive shares them again. Share a cleaned CSV and the JSON steps instead, and see {{anonymisation}} for safer ways to share data about people."}
    ]},
    {h:"The cleaning log", body:[
      "OpenRefine’s history records **what** was done. It doesn’t record **why**: why `Kerrow North` was kept separate, why age 214 became blank, or which source showed that village `49` was really Chirodzo. A [[cleaning-script|cleaning log]] records the reasons. It can be a text file, a sheet in the same workbook, or a section of a project’s notes, kept next to the data.",
      {ex:"File in:  volunteers_raw_2026-10.csv (180 rows)\nFile out: volunteers_clean_2026-10.csv (171 rows)\nTool:     OpenRefine 3.10.0; steps in clean_steps.json\n\n1. Trimmed spaces in all text columns (9 cells)\n2. Town: merged 6 spellings of Port Ellis\n   (fingerprint + 1-gram clusters, checked by hand)\n3. Kept Kerrow and Kerrow North separate:\n   different places (confirmed with the office)\n4. Hours: \"n/a\" (3 cells) set to blank = not recorded\n5. Age 214 (row 57) set to blank: impossible;\n   paper form not available\n6. Removed 9 duplicate rows, key = email,\n   kept most recent sign-up; removed rows\n   saved in volunteers_removed_2026-10.csv\nChecked: 3 towns (Port Ellis, Kerrow, Kerrow North);\nhours total 512 before and after step 4", label:"Example: a cleaning log (invented)", mono:true},
      "A good log has these parts: the file names and row counts in and out, and the tool and its version. It lists each step with the rule used and how many cells or rows it changed. It gives each judgment call with its reason, and it lists the checks you ran. Write it **as you go**. If you wait, you will forget the judgment calls, and they are the most important part.",
      "With the raw file, the log and (if you used OpenRefine) the JSON steps, anyone can check or repeat your cleaning, including you, months later. In a spreadsheet, version history ({{version-history}}) lets you go back to earlier states, but only a log says why the changes were made.",
      {h:"Your turn 3 · works anywhere · about 12 minutes"},
      "Write a cleaning log for the first sheet of your **Cleaning practice** spreadsheet (Lessons 2 and 3), in your notes app or in a new sheet. Include: what you started with, each step with its formula and how many cells it changed, and two checks. Use column B (spaces) and your UNIQUE results to get the numbers. A model log is at the start of the next part, after a Try question."
    ]},
    {h:"Check your work with numbers", body:[
      "**Model log for Your turn 3:**",
      {ex:"Data in:  Cleaning practice, column A, 6 towns (raw, unchanged)\n1. TRIM in column C: extra spaces removed from 4 cells\n   (rows 2, 3, 5 and 7, found with LEN)\n2. PROPER in column D: capitals fixed in 3 cells\n   (port ellis, PORT ELLIS, kerrow)\n3. SUBSTITUTE in column E: Pt. Ellis → Port Ellis (1 cell)\nChecked: still 6 rows; distinct towns 6 before\n(UNIQUE on column A), 2 after (Port Ellis, Kerrow)", label:"Model answer", mono:true},
      "Your wording can differ. Check that yours has the numbers: 4 cells, 3 cells, 1 cell, 6 rows, and 6 distinct values becoming 2.",
      {h:"Before and after numbers"},
      "That last line is the most useful habit in this unit. Write down a few numbers **before** you clean, and compare them **after**:",
      {table:[["Check","What it should do"],["Row count","Stay the same, except for rows you removed on purpose (and logged)"],["Distinct values in a category column","Go down as spellings are merged, never to fewer than the real groups"],["SUM of a number column","Stay the same for spelling fixes; change only by the amounts you can explain"],["Blank cells","Go up only by the codes you turned into blanks"]]},
      {h:"Your turn 4 · works anywhere · about 6 minutes"},
      "A raw file has **180 rows** and an hours total of **512**. The cleaning removes **9 duplicate rows**, whose hours were 4, 3, 2, 5, 1, 2, 3, 4 and 2. Nothing else changes any hours. With your calculator: (a) how many rows should the clean file have? (b) what should its hours total be? The answers are in the next part."
    ]},
    {h:"Answers, and the whole unit in one line", body:[
      "**Answers to Your turn 4:** (a) 180 − 9 = **171 rows**. (b) The removed rows held 4 + 3 + 2 + 5 + 1 + 2 + 3 + 4 + 2 = 26 hours, so the total should be 512 − 26 = **486**. If the clean file says anything else, a step changed more than you planned, and the log helps you find which one.",
      "Over these ten lessons you have used the same pattern again and again. Look first, and keep the raw data raw. Fix with rules you can write down. Check each step with a number, and record what you did and why.",
      {key:"History records what you did; the log records why. Check with numbers before and after, and keep both with the data."}
    ]}
   ],
   try:[
    {id:"t3u3-l5-x4", after:0, type:"mcq", q:"In OpenRefine, Dmitri clicks back to step 3 of 8 in Undo / Redo, then trims a column. What happens to steps 4–8?", options:[
      {t:"They are erased and can’t be redone, after OpenRefine asks him to confirm", ok:true, why:"Right. A new operation after going back replaces everything that came after that point. To keep them, he could first extract them as JSON."},
      {t:"They move after the new step automatically", why:"OpenRefine doesn’t reorder history; the grayed-out steps are discarded."},
      {t:"They stay gray and can be redone later", why:"They stay redoable only as long as he doesn’t make a new change."},
      {t:"Nothing: history is only a log and doesn’t affect the data", why:"The history is the project’s state; clicking a step really undoes the later changes."}]},
    {id:"t3u3-l5-x5", after:1, type:"order", q:"Put Hana’s monthly routine for a new file with the same columns as last month’s in order.", items:[
      {t:"Create a new OpenRefine project from the new raw file", why:"The raw file stays untouched; the project is a copy."},
      {t:"Undo / Redo → Apply…, paste last month’s JSON, Run operations", why:"Replays the saved steps."},
      {t:"Look at the facets for new problems the recipe didn’t cover", why:"A recipe repeats what it knew; new misspellings need new decisions."},
      {t:"Fix the new problems and add them to the cleaning log", why:"Record each new step and its reason."},
      {t:"Remove all facets, check the row count, and export a CSV", why:"Exports use the current selection, so clear facets first."}]},
    {id:"t3u3-l5-x6", after:2, type:"mcq", q:"Oluwaseun removed participants’ names from a survey during cleaning in OpenRefine. A colleague asks for “the project, so I can see what you did”. What should he share?", options:[
      {t:"The log, the JSON steps and the cleaned CSV, not the archive", ok:true, why:"Right. The archive contains the original data, names included, because history can be undone. The log and JSON show exactly what he did without the personal data."},
      {t:"The project archive: the names were removed, so it’s safe to share", why:"The archive keeps the full history back to step 0, and the raw data with it. Undoing the removal step would bring the names back."},
      {t:"A screenshot of the final grid", why:"That shows the result, not the steps, and can’t be checked or repeated."},
      {t:"Nothing: cleaning steps should stay private", why:"Sharing the steps is what makes the work checkable; the question is how to share them safely."}]},
    {id:"t3u3-l5-x7", after:3, type:"spot", q:"Here is Lucía’s cleaning log. Tap the entries that don’t give enough information for someone else to check or repeat the step.", ask:"is too vague", parts:[
      {t:"1. Trimmed spaces in all text columns (14 cells).", flag:false, why:"Clear rule and a count: fine."},"\n",{t:"2. Fixed the towns.", flag:true, why:"Fixed how? Which values became which, using which method, and how many cells? Nobody could repeat this."},"\n",{t:"3. Set 3 ages above 120 to blank: impossible values; forms checked, unreadable.", flag:false, why:"Rule, count, reason and evidence: fine."},"\n",{t:"4. Removed duplicates.", flag:true, why:"Which column was the key, which row was kept, and how many rows were removed? This matters a lot for later counts."},"\n",{t:"5. Kept Kerrow and Kerrow North separate (different places, confirmed with the office).", flag:false, why:"A judgment call with its reason recorded: exactly what a log is for."}]},
    {id:"t3u3-l10-x1", after:5, type:"number", q:"A raw file has 95 rows. The cleaning log says: removed 4 duplicate rows; set 2 impossible ages to blank; trimmed spaces in 12 cells. How many rows should the clean file have?", answer:91, tol:0, unit:"rows", why:"Only removing duplicates deletes rows: 95 − 4 = 91. Setting a value to blank changes a cell, not the number of rows. Trimming changes cells too.", wrongs:[{v:89, tol:0, why:"That also removes the 2 rows with impossible ages. Setting an age to blank keeps the row; only the age becomes missing."},{v:77, tol:0, why:"Trimming changes the text inside 12 cells. It doesn’t remove any rows."}]},
    {id:"t3u3-l5-x8", after:5, type:"explain", q:"OpenRefine already records every step in its Undo / Redo history. Explain why you still need a cleaning log.", model:"The history records **what** was done, such as “removed 9 rows” or “mass edit of 16 cells”, but not **why**. The log records the reasons and judgment calls: why Kerrow North was kept separate, why age 214 became blank, which key defined a duplicate and which row was kept. It also lists files, row counts in and out, and the checks run. Some steps, like single-cell edits, can’t even be extracted from the history. Without the reasons, nobody can judge or properly repeat the work later.", points:["Says the history records what was done, not why", "Gives an example of a judgment call the log should explain", "Mentions other log contents: files, row counts or checks", "Explains that reasons let others (or you later) check and repeat the work"]},
   ],
   apply:{intro:"Make one real cleaning job repeatable and documented: your own data, or the Sign-ups list.", tasks:[
     {t:"Save the recipe and the clean file (needs a computer, about 15 minutes)", how:["In OpenRefine: **Undo / Redo → Extract…**, check your cleaning steps, copy the JSON and save it in a plain text file named `clean_steps.json`.","Optional: create a second project from the original raw data, then **Apply…** that JSON and **Run operations**. Compare the result with your first project.","Remove all facets, check the row count, and choose **Export → Comma-separated value**.","**Phone only?** In your spreadsheet, keep the raw column, the helper columns and a final column of pasted values side by side. They are your recipe."]},
     {t:"Write the cleaning log (works anywhere, about 20 minutes)", how:["Start with the file (or sheet) names and the row counts in and out.","List each step with its rule and how many cells or rows it changed.","Add each judgment call with its reason, such as what you kept separate and why.","Finish with your checks: rows, distinct values and at least one total, before and after."], write:"Your cleaning log"}
   ], proof:"A clean file, and a cleaning log that someone else could follow, with numbers that check out (plus `clean_steps.json` if you used OpenRefine)."},
   read:[{book:"dcss", where:"OpenRefine for Social Science Data → “Working with OpenRefine” → “Using undo and redo”, then “Using scripts” and “Exporting and Saving Data from OpenRefine”", note:"In OpenRefine 3.10 the Apply button is called “Run operations” rather than “Perform operations”."}]
  }
  ],

  checkpoint:["t3u3-q02","t3u3-q05","t3u3-q16","t3u3-q12","t3u3-q15","t3u3-q20","t3u3-q23","t3u3-q27","t3u3-q30","t3u3-q34","t3u3-q38","t3u3-q42"],
  cpBank:[
   {id:"t3u3-cp01", lesson:"t3u3-l1", level:1, q:"A `dept` column holds `Finance`, `finance`, `Finance ` (space at the end) and `Fin.`. You trim the spaces and put every value in one case. Which variant is still separate?", options:[
     {t:"`finance`, because it started with a small letter", why:"Putting every value in one case is exactly what joins `finance` and `Finance`."},
     {t:"`Finance `, because the space is part of the value", why:"Trimming removes spaces at the ends, so `Finance ` becomes `Finance`."},
     {t:"`Fin.`, because an abbreviation is a different spelling", ok:true, why:"Trim and case fix whitespace and capitals only. An abbreviation needs its own rule, such as a reviewed replacement."},
     {t:"None: after trimming and fixing case, all four match", why:"`Fin.` has different letters from `Finance`. Rule-based fixes for spaces and case can’t know that it is an abbreviation."}]},
   {id:"t3u3-cp02", lesson:"t3u3-l7", level:2, q:"A volunteer’s hours are recorded as 3, 4, `2 hrs`, 5 and `1.5 hrs`. `=SUM()` of the five cells returns 12. What should the total be, and why is the sum low?", options:[
     {t:"12 is right: the cells with “hrs” were not real hours", why:"They are real hours typed with a unit. The unit turned them into text, which SUM skips."},
     {t:"15.5: two cells are text because of the unit, so SUM skipped them", ok:true, why:"3 + 4 + 5 = 12 is what SUM counted. Adding the 2 and 1.5 hidden in text cells gives 15.5."},
     {t:"15.5: SUM rounds decimals down, so 1.5 was lost", why:"SUM doesn’t round. Both `2 hrs` and `1.5 hrs` were skipped because they are text."},
     {t:"14: only the `2 hrs` cell was skipped", why:"`1.5 hrs` is text too. Both unit cells were skipped: 15.5 − 12 = 3.5 hours missing."}]},
   {id:"t3u3-cp03", lesson:"t3u3-l3", level:3, q:"Leila’s CSV has towns such as `Kerrow ` (space at the end). After an OpenRefine import with the default options, her text facet shows no such variants. Why?", options:[
     {t:"A text facet joins values that differ only by spaces at the end", why:"A text facet lists every distinct value exactly as stored. If `Kerrow ` were still there, it would have its own line."},
     {t:"The import trims spaces by default; uncheck it to count them first", ok:true, why:"For CSV and pasted text, “Trim leading & trailing whitespace” is checked by default, so the spaces went as the file was read. To count them for her log, she re-imports with it unchecked."},
     {t:"The import used the wrong character encoding, which drops spaces", why:"Encoding decides how letters such as é are read; a wrong choice gives marks like `Ã©`. It doesn’t remove spaces."},
     {t:"Her spreadsheet added the spaces on screen; they were never in the CSV", why:"Spreadsheets don’t add characters to values. The difference comes from OpenRefine’s import options, which can trim on the way in."}]},
   {id:"t3u3-cp04", lesson:"t3u3-l2", level:1, q:"For a town name in A2, `=LEN(A2)` gives 9 and `=LEN(TRIM(A2))` gives 7. What does this tell you?", options:[
     {t:"It has 2 extra spaces that TRIM removes", ok:true, why:"TRIM removes spaces at the ends and doubles in the middle. A difference of 2 means 2 such spaces."},
     {t:"The town name is misspelled by 2 letters", why:"LEN counts characters; it can’t check spelling. The gap shows only spaces TRIM would remove."},
     {t:"The cell contains 2 non-breaking spaces", why:"TRIM doesn’t remove non-breaking spaces (that needs SUBSTITUTE first), so they wouldn’t change the length. These are ordinary spaces."},
     {t:"Nothing: LEN and TRIM give unrelated results", why:"Comparing LEN before and after TRIM is a quick test for hidden spaces: if the numbers differ, there were some."}]},
   {id:"t3u3-cp05", lesson:"t3u3-l7", level:2, q:"Bao uses Text to Columns on cells like `Kerrow, 0731`, splitting at the comma. The second column shows 731. What happened, and how can he avoid it?", options:[
     {t:"The comma deleted the zero; he should split at a space instead", why:"The delimiter isn’t the issue. The split part was turned into a number, and numbers drop leading zeros."},
     {t:"The app rounded the value; he should add decimal places", why:"Nothing was rounded. 0731 became the number 731; extra decimals would show 731.00, not 0731."},
     {t:"It’s only a display issue; the zero is still stored", why:"Once text becomes a number, the leading zero is gone. Prevent it by choosing Text for that column."},
     {t:"It became a number; set that column to Text in the dialog", ok:true, why:"Splitting can change types. Choosing Text in the Text to Columns dialog keeps codes like 0731 as typed."}]},
   {id:"t3u3-cp06", lesson:"t3u3-l5", level:3, q:"Rows 5, 9 and 14 hold `kim@example.org`, `Kim@Example.org` and `kim@example.org ` (space at the end). A helper column has `=COUNTIF($C$2:$C$200, C2)>1`. What does it show for these rows?", options:[
     {t:"TRUE for all three, since they are the same email", why:"COUNTIF ignores capitals but not spaces. Row 14’s trailing space makes it a different value."},
     {t:"TRUE for rows 5 and 9; FALSE for row 14", ok:true, why:"COUNTIF treats rows 5 and 9 as equal despite capitals. Row 14’s trailing space hides it, so trim before checking."},
     {t:"FALSE for all three, since no two are exactly alike", why:"That would be true of an exact comparison. COUNTIF ignores capitals, so rows 5 and 9 match each other."},
     {t:"TRUE for rows 5 and 14; FALSE for row 9", why:"This assumes COUNTIF cares about capitals but not spaces. It is the other way round."}]},
   {id:"t3u3-cp07", lesson:"t3u3-l8", level:1, q:"In OpenRefine, Leila wants to see quickly how many volunteers have no phone number recorded. Which facet answers this fastest?", options:[
     {t:"Numeric facet", why:"A numeric facet shows the range of numbers. Phone numbers are codes, not quantities, and the question is about blanks."},
     {t:"Timeline facet", why:"A timeline facet shows how dates are spread. The question is about empty cells."},
     {t:"Word facet", why:"A word facet lists the words in cells. Empty cells have no words to list."},
     {t:"Facet by blank", ok:true, why:"Facet by blank shows which rows are missing a value in that column, with a count."}]},
   {id:"t3u3-cp08", lesson:"t3u3-l3", level:2, q:"Hamid is cleaning a confidential client list in OpenRefine on his laptop. Which of these actions would send some of the data off his computer?", options:[
     {t:"Opening a text facet on the town column", why:"Facets run inside OpenRefine’s local server. The browser at 127.0.0.1 is only its screen."},
     {t:"Reconciling town names against Wikidata", ok:true, why:"Reconciling sends values to an online service. Think twice before doing that with confidential data."},
     {t:"Running Common transforms → To titlecase", why:"Transforms run locally on his computer. Most of OpenRefine works offline."},
     {t:"Using the browser to view `http://127.0.0.1:3333`", why:"127.0.0.1 always means “this same computer”, so the browser talks only to his laptop."}]},
   {id:"t3u3-cp09", lesson:"t3u3-l9", level:2, q:"In GREL, what does `value.toLowercase().replace(\"pt. \", \"port \")` return for the cell `PT. ELLIS`?", options:[
     {t:"`PT. ELLIS`, unchanged", why:"The lowercasing happens first, so the text is `pt. ellis` before `replace` looks for `pt. `."},
     {t:"`pt. ellis`", why:"`replace` runs after lowercasing, and `pt. ` is now in the text, so it is replaced."},
     {t:"`port ellis`", ok:true, why:"Read left to right: lowercase gives `pt. ellis`, then `pt. ` becomes `port `."},
     {t:"`Port Ellis`, with capitals", why:"Nothing here adds capitals. `toTitlecase()` would be needed for that."}]},
   {id:"t3u3-cp10", lesson:"t3u3-l4", level:3, q:"After merging fingerprint clusters in a name column, `Mohammed Ali`, `Muhammad Ali` and `Mohamed Ali` remain separate. What is the best next step?", options:[
     {t:"Raise the nearest-neighbor radius to 5 and merge every suggestion", why:"A big radius finds many wrong matches too. Merging everything unchecked could join different people."},
     {t:"Leave them: clustering can only find exact matches", why:"Fingerprint is strict, but looser methods exist. Phonetic keys are designed for names spelled from sound."},
     {t:"Try a phonetic key, then check each cluster against other details", ok:true, why:"Work from strict to lax, reviewing more as you go. Same-sounding names may still be different people, so check emails or dates."},
     {t:"Delete two of the spellings so only one is left", why:"Deleting values destroys data. And without other evidence you don’t know these are one person."}]},
   {id:"t3u3-cp11", lesson:"t3u3-l5", level:2, q:"Nadia’s sheet has one row per tutoring session, with columns student, date and tutor. She runs Remove Duplicates using only the student column. What goes wrong?", options:[
     {t:"Nothing: each student should appear once", why:"One row is one session here, not one student. A student with several sessions should have several rows."},
     {t:"Real sessions are deleted, keeping one per student", ok:true, why:"Repeat sessions are legitimate repeats. A fitting key would be student plus date (and perhaps tutor)."},
     {t:"Only sessions with typos in the name are removed", why:"Remove Duplicates removes matching values, not typos. Every second and later session for a student goes."},
     {t:"It keeps the last row of each group instead of the first", why:"These commands keep the first row. The real problem is the key: student alone doesn’t identify a session."}]},
   {id:"t3u3-cp12", lesson:"t3u3-l10", level:3, q:"In October, Ren merged `Kerow` into `Kerrow` with clustering, then extracted the steps as JSON. In November she applies them to a new file that contains `Kerrw`. What should she expect?", options:[
     {t:"`Kerrw` is fixed too, because the recipe reruns the clustering", why:"The recipe repeats the merge of the exact values it saw, such as `Kerow`. It doesn’t re-cluster new values."},
     {t:"The recipe fails because the file has a new value", why:"Recipes run fine on new files with the same columns. They just won’t touch values they never saw."},
     {t:"Every town name is reset to the October values", why:"The steps only change matching values. Other cells are left as they are."},
     {t:"`Kerrw` stays as it is, so she should check the facets again", ok:true, why:"A clustering merge replaces specific values. New misspellings need a new look at the facets."}]},
  ],

  codex:[
   {id:"data-cleaning", title:"Data cleaning", aka:["data cleansing","dirty data","messy data","data wrangling"], tags:["data","cleaning"],
    summary:"Finding and fixing the inconsistencies in data (spaces, spellings, types, duplicates, codes) so it means what it should, without changing what it says.",
    levels:{
     starter:[
      "Data cleaning is tidying up the small inconsistencies people and systems leave in data, so that things which mean the same are written the same way.",
      "Computers compare characters. To an exact comparison, “Port Ellis”, “port ellis” and “Port Ellis ” (with a space at the end) are three different towns. (Some spreadsheet functions ignore capitals, but none of them ignores the hidden space.) A count, a chart or a lookup then gives a wrong answer, usually without any error message.",
      {list:["Extra and invisible spaces","Different spellings and capitals","Numbers stored as text (“4 hrs”)","Codes for missing values (n/a, 999)","The same person on two rows","Impossible values (age 214)","Garbled accents (cafÃ© instead of café)"]},
      {key:"Clean on a copy, fix only what you can justify, and write down every step."},
      "Cleaning is not about making data look neat. It’s about making sure that a count of volunteers per town, a total of hours or a list of members gives the true answer. A tidy-looking table with one person listed twice is still wrong."
     ],
     builder:[
      "A reliable workflow runs from structure to detail: look at the data (row counts, distinct values per column, blanks); make a working copy; fix the structure (one value per cell, one row per record); trim whitespace and standardize case; standardize spellings with review; fix types; resolve duplicates; check the counts again; and log each step.",
      "Order matters. Trimming first turns many apparent spelling variants into identical values, and duplicates are easiest to spot once values are consistent.",
      "Each problem gets one of three treatments:",
      {table:[["Treatment","Use when"],["Fix with a rule","The correct value is certain and the rule can be written (trim; agreed spelling)"],["Fix with evidence","Another source shows the true value (a form, GPS position, an official list)"],["Flag and leave","The true value can’t be known: mark it, set it to missing in the clean copy, record why"]]},
      "Tools: spreadsheet functions in helper columns (TRIM, CLEAN, SUBSTITUTE, PROPER, VALUE) for small jobs; OpenRefine for column-wide exploring, clustering and replayable steps; R or Python scripts when cleaning must be fully automated.",
      "Look before and after. The quickest checks are: the number of rows; the list of distinct values (and their counts) in each category column; the smallest and largest values in each number column; and the number of blanks. Write these down at the start, and compare them at the end. If a total changes when you only meant to fix spelling, something went wrong.",
      "Fix problems at their source when you can. If a web form lets people type their town freely, a dropdown list prevents next month’s misspellings; if an export uses the wrong encoding, change the export setting. Cleaning the same mistakes every month is a sign the data entry needs attention."
     ],
     pro:[
      "Cleaning decisions are analysis decisions. Setting an implausible value to missing, merging two categories or dropping duplicates changes counts and estimates, so they belong in the methods record, not only in your head. Data Carpentry’s OpenRefine lesson motivates recording every step partly because journals and funders increasingly ask for documentation of data processing.",
      "Separate **validity** (is the value possible? an age of 214 isn’t) from **plausibility** (is it likely? an age of 92 is unusual but real). Removing plausible-but-surprising values to tidy a distribution is a form of bias.",
      "Distinguish problems of reading from problems of content. Mojibake (`cafÃ©`), merged header rows and wrong separators are usually import errors: re-import with the right settings rather than patching values. Number formats depend on locale: `1,250` is one thousand two hundred and fifty in some conventions and one and a quarter in others.",
      "Keep three artifacts together: the untouched raw file, the cleaning steps in executable form (an OpenRefine operation history or a script), and a log explaining judgment calls. Together they make the clean data reproducible and auditable; any one alone does not.",
      "Missing-value codes ({{missing-values}}) deserve special care. A `999` or `-1` meaning “not asked” will be averaged as a real number unless it is converted to a true blank, and a blank can mean “not asked”, “refused” or “zero” depending on the form. Decide the meaning of each code, convert consistently, and record the mapping.",
      "Validation at entry (dropdowns, required formats) prevents much of this work ({{data-validation-rules}}); Unit 2 of this track covers tidy data and data entry, building on {{tidy-data}}."
     ]},
    related:["cleaning-log","openrefine-basics","deduplication","tidy-data","csv-files","tidy-data-principles","raw-data-raw","missing-values","data-validation-rules"],
    read:[{book:"dcss", where:"OpenRefine for Social Science Data → “Introduction”"}],
    sources:[{t:"Data Carpentry: OpenRefine for Social Science Data", url:"https://datacarpentry.org/openrefine-socialsci/"},{t:"OpenRefine manual: Cell editing", url:"https://openrefine.org/docs/manual/cellediting"}], checked:"2026-11"},

   {id:"openrefine-basics", title:"OpenRefine basics", aka:["OpenRefine","Google Refine","Freebase Gridworks","installing OpenRefine","localhost:3333"], tags:["tools","cleaning","OpenRefine"],
    summary:"A free, open-source cleaning tool that runs as a local server on your computer and is used through a browser; it works on a copy of your data and records every step.",
    levels:{
     starter:[
      "OpenRefine is a free program for exploring and cleaning tables. It looks like a spreadsheet but has no cell formulas; instead it works on whole columns at once.",
      "You start it like any program, and it opens in your web browser at `http://127.0.0.1:3333`. That address means “this computer”: the program runs on your own machine and the browser is just its screen. Your data stays on your computer.",
      "It never changes your original file. Importing makes a **project**, a copy, and every change you make is listed in a history you can undo.",
      "There is no phone or tablet version. Downloads for Windows, Mac and Linux are at openrefine.org/download (the Windows and Mac versions include Java; Linux needs Java installed).",
      "Think of it as a workshop for tables: you bring a copy of the data in, use its tools on whole columns at a time, and take a clean copy out, with a full list of everything you did."
     ],
     builder:[
      {table:[["Task","Where"],["Start a project","Create project → This Computer / Clipboard / Web Addresses (URLs)"],["Import options","Character encoding, separator, header lines, trim whitespace, parse numbers, store blanks as nulls"],["Explore a column","Column arrow → Facet → Text facet (or Numeric, Timeline, Customized facets)"],["Bulk fixes","Edit cells → Common transforms, Transform…, Cluster and edit…, Replace…"],["Undo anything","Undo / Redo tab on the left"],["Get data out","Export (top right)"]]},
      "Projects save automatically; **Open project** on the start screen lists them, and **Browse workspace directory** shows where they’re stored. Quit by closing the tab and pressing Ctrl + C in the console window (Windows, Linux) or quitting the app (Mac).",
      "Facets and filters select rows, and later operations and most exports apply only to the selected rows. Check the “matching rows” count before exporting.",
      "Install notes: on Windows, use the installer or extract the zip to a folder of its own; on a Mac, if the first launch is blocked, use System Settings → Privacy & Security → Open Anyway (Control-click → Open on older macOS); on ChromeOS, use the Linux version inside the Linux development environment and open localhost:3333 in Chrome.",
      "Start-up can take a minute or more, especially the first time; if no browser tab opens, go to `http://127.0.0.1:3333/` yourself. OpenRefine works best in Chromium-based browsers (Chrome, Edge, Opera) and Safari; the manual mentions minor issues in Firefox and no support for Internet Explorer.",
      "Imported columns are text unless you choose to parse numbers on import or convert later with Common transforms. Numbers show in green, aligned right."
     ],
     pro:[
      "OpenRefine is a Java web application (BSD license) that grew out of Freebase Gridworks (Metaweb), became Google Refine in 2010 and OpenRefine in 2012. The stable series in late 2026 is 3.10 (3.10.0 released February 2026); a 4.0 architecture is in development but not released as stable.",
      "By default the server listens only on 127.0.0.1, port 3333. The manual explains how to bind other interfaces to share an instance, warns against doing so on a machine exposed to the internet, and notes there is no multi-user security.",
      "Memory: the default is about 1 GB (1024 MB in `openrefine.l4j.ini`; the `refine.ini` used by the start scripts in 3.10 sets 1400 MB); the manual suggests more for projects over roughly a million cells or 50 MB files, set in `openrefine.l4j.ini` (Windows exe), `refine.ini` or the `-m` option (Linux). Turning off “parse cell text into numbers” on import saves memory.",
      "Privacy: core features run offline. Importing from URLs, fetching URLs into columns and reconciliation send data to outside services, which matters for confidential data. Extensions can add functions, importers and exporters; check their stated version compatibility.",
      "Java: the Linux start script requires Java 11 or later and warns that versions above 21 are untested.",
      "Projects are stored in the workspace directory (on Windows typically under AppData, on a Mac in `~/Library/Application Support/OpenRefine/`, on Linux in `~/.local/share/openrefine/`). Back that folder up, or export project archives, before upgrading; the manual recommends this and warns that extensions may not be compatible with new versions."
     ]},
    related:["facets-clustering","grel-transformations","cleaning-log","data-cleaning"],
    read:[{book:"dcss", where:"OpenRefine for Social Science Data → “Working with OpenRefine” → “Creating a new OpenRefine project”"}],
    sources:[{t:"OpenRefine manual: Installing OpenRefine", url:"https://openrefine.org/docs/manual/installing"},{t:"OpenRefine manual: Running OpenRefine", url:"https://openrefine.org/docs/manual/running"},{t:"OpenRefine download page", url:"https://openrefine.org/download"}], checked:"2026-11"},

   {id:"facets-clustering", title:"Facets and clustering", aka:["text facet","numeric facet","duplicates facet","cluster and edit","fingerprint","key collision","nearest neighbor","Levenshtein","n-gram"], tags:["OpenRefine","cleaning"],
    summary:"Facets list each distinct value with its count and let you select rows; clustering suggests groups of different values that might mean the same thing, for you to approve.",
    levels:{
     starter:[
      "A **facet** is a summary that is also a filter. Pick a column and choose Facet → Text facet: OpenRefine lists every distinct value with how many rows have it. Click a value to show only those rows, or edit it to change all of them at once.",
      "**Clustering** goes further: it looks for values that are probably the same thing written differently (“Port Ellis”, “port ellis”, “Ellis, Port”) and suggests merging them. You check the groups you agree with and choose the spelling to keep.",
      {key:"Clustering only suggests. Two values that look alike might be two different things, so every merge is your decision."},
      "A typical session: open a text facet on a messy column, sort it by name to see the variants, click Cluster, merge the groups you’re sure about, then look at the facet again. Values that are left over can be fixed one by one with the facet’s edit link."
     ],
     builder:[
      {table:[["Facet","Shows"],["Text","Distinct values and counts"],["Numeric","Range, plus numeric / non-numeric / blank / error counts"],["Timeline","Spread of dates"],["Text length","Number of characters per value"],["Duplicates","true for values in more than one row (case-sensitive)"],["Facet by blank","Rows with no value"]]},
      "Clustering methods, from strict to lax (the manual’s recommended order):",
      {list:["**Key collision → fingerprint**: trim, lowercase, remove punctuation, strip accents, sort the words. Catches case, spacing, punctuation and word-order differences.","**Key collision → n-Gram fingerprint**: keys from runs of n characters (default 2). n = 1 catches small typos but also anagram-like false matches.","**Key collision → phonetic** (Metaphone3 for English, Cologne for German, Daitch-Mokotoff for Slavic and Yiddish names, and Beider-Morse, a stricter variant of it): similar sounds.","**Nearest neighbor → Levenshtein**: pairs within an edit distance (Radius, default 1.0; Block chars, default 6).","**Nearest neighbor → PPM**: compression-based, very lax, a last resort."]},
      "Click **Merge selected & re-cluster** after each round, try the next method, and check the text facet at the end.",
      "Facet tips: include and exclude values to select a subset; combine facets on several columns (each narrows the selection further); use the Numeric facet’s non-numeric and blank boxes to find cells that didn’t convert. Facets and filters are not saved when you close a project; the Permalink keeps the current view. And remember that operations and most exports apply only to the matching rows.",
      "In the cluster window, the histograms on the right let you focus on clusters with many rows or on long or short values, and **Export clusters** saves the suggestions as JSON for review."
     ],
     pro:[
      "Fingerprint’s steps have consequences. Punctuation is removed without inserting a space, so `Port-Ellis` keys as `portellis` and won’t join `Port Ellis`. Tokens are sorted and de-duplicated, so `Mei Lin` and `Lin Mei` collide, which may join two people. Accent folding makes `godél` and `gödel` collide; the technical notes warn this can be a false positive where accents distinguish names.",
      "Levenshtein distance counts single-character insertions, deletions and substitutions; a swap of neighbors costs 2 (Damerau-Levenshtein would count 1). Only the blocking step simplifies the values (trim, remove punctuation, collapse whitespace, lowercase); the distance itself is measured on the values as they are, so case differences count (the manual’s example: `New York` and `newyork` are 3 apart). It isn’t normalized for length: the manual shows a custom distance `levenshteinDistance(value1, value2) / (max(length(value1), length(value2)) + 1)` for columns with very different lengths.",
      "Blocking speeds nearest-neighbor clustering by comparing only values sharing a substring of the block length (values shorter than the block are never compared); smaller blocks find more but, according to the technical notes, run much slower, and the manual suggests not going below 3.",
      "Custom keying and distance functions can be written in GREL, Jython or Clojure (Manage clustering functions). Clustering is syntactic only; for meaning-aware matching against authorities, OpenRefine offers reconciliation with services such as Wikidata.",
      "Key collision is fast (the manual says it can process millions of cells in seconds) because each value is keyed once; nearest-neighbor methods compare pairs, which is why blocking is needed."
     ]},
    related:["openrefine-basics","grel-transformations","deduplication"],
    read:[{book:"dcss", where:"OpenRefine for Social Science Data → “Working with OpenRefine” → “Using Facets” and “Using clustering to detect possible typing errors”"}],
    sources:[{t:"OpenRefine manual: Facets", url:"https://openrefine.org/docs/manual/facets"},{t:"OpenRefine manual: Cell editing (Cluster and edit)", url:"https://openrefine.org/docs/manual/cellediting"},{t:"OpenRefine: Clustering methods in-depth", url:"https://openrefine.org/docs/technical-reference/clustering-in-depth"}], checked:"2026-11"},

   {id:"grel-transformations", title:"GREL transformations", aka:["GREL","General Refine Expression Language","Transform…","value.trim()","OpenRefine expressions"], tags:["OpenRefine","cleaning","expressions"],
    summary:"GREL is OpenRefine’s small expression language: `value` is the current cell, functions chain with dots, and Transform… applies an expression to every selected cell with a preview.",
    levels:{
     starter:[
      "When a fix is a rule (“remove spaces”, “change Pt. to Port”), you can write it once as a short expression and OpenRefine applies it to every cell in the column.",
      "Choose a column’s **Edit cells → Transform…**, type the expression, and look at the preview before clicking OK. The word `value` means “what’s in this cell now”.",
      {ex:"value.trim()              remove spaces at the ends\nvalue.toTitlecase()       Port Ellis style capitals\nvalue.replace(\"Pt. \", \"Port \")   change one piece of text", label:"Three everyday expressions", mono:true},
      "If you make a mistake, the Undo / Redo tab takes you back.",
      "Many common fixes don’t need typing at all: **Edit cells → Common transforms** has trim, collapse whitespace, case changes and type conversions ready-made. GREL is for everything else: replacing particular text, keeping only digits, taking part of a value, or turning a code like `n/a` into a true blank."
     ],
     builder:[
      "Functions can be written `trim(value)` or `value.trim()`; the dot form chains left to right: `value.trim().toLowercase()`. Strings use quotes; `+` joins text (not `&`). Other columns: `cells[\"Column name\"].value`. Patterns between slashes are regular expressions.",
      {table:[["Expression","Result"],["`value.trim()`","Removes leading and trailing whitespace"],["`value.replace(/\\s+/, \" \")`","Collapses runs of whitespace to one space"],["`value.replace(/[^0-9]/, \"\")`","Keeps only digits"],["`value.split(\",\")[0].trim()`","First comma-separated part, trimmed"],["`value.toTitlecase(\" -\")`","Capitals after spaces and hyphens"],["`if(value == \"n/a\", null, value)`","Turns a code into a true blank"],["`value.fingerprint()`","The clustering key"],["`value.length()`","Number of characters"]]},
      "**On error → keep original** (the default) leaves a cell unchanged if the expression fails on it, for example `trim()` on a number. Try a new expression with a facet selecting a few rows first.",
      "Build expressions step by step: start with `value`, add one function, look at the preview, then add the next. The Transform window’s **History** tab lists expressions you’ve used in this project, so you can reuse them on another column.",
      "GREL can also power custom facets: **Facet → Custom text facet…** with `value.trim().toLowercase()` shows how the column *would* group after cleaning, without changing anything. And **Edit column → Add column based on this column…** writes the result into a new column instead of overwriting, much like a spreadsheet helper column."
     ],
     pro:[
      "`replace` with a plain string or a regex replaces every match. `replace` can’t match nulls (null isn’t a string); use `if(value == null, \"…\", value)` or a blank facet. `split` keeps surrounding spaces and drops the separator; `smartSplit` handles quoted CSV-style fields.",
      "`toTitlecase()` uses space, tab, line breaks and period as default word boundaries and lowercases the remaining letters (it uses Apache Commons’ `capitalizeFully`), so `McKenzie` becomes `Mckenzie` and `o'neill` becomes `O'neill`; pass delimiters such as `\" -'\"` to change the boundaries.",
      "In 3.10, `trim()` uses Guava’s Unicode whitespace definition, which includes the non-breaking space (U+00A0); the Collapse consecutive whitespace transform uses `[\\p{Zs}\\s]+`. Excel’s TRIM doesn’t remove U+00A0 (Microsoft’s help says so), nor does LibreOffice Calc’s (tested), nor Google Sheets’ Trim whitespace command.",
      "`toNumber()` expects a plain machine-readable number; commas and currency symbols must be removed first, and locale matters (a decimal comma would be misread). Common transforms To number and To date keep the original value where conversion fails and report how many cells changed.",
      "Every transform is stored in the history with its exact expression (for example `grel:value.trim()`), so expressions become part of the reusable operation JSON. Jython and Clojure are available as alternatives to GREL.",
      "Data types matter in expressions. `value + 1` adds 1 to a number but appends the text “1” to a string, so `\"12\" + 1` gives `121`. Use `value.toNumber()` first when a column is still text, and check the result with a Numeric facet. Comparisons use `==`, and `value.type()` tells you whether a cell holds a string, number, date or null."
     ]},
    related:["facets-clustering","openrefine-basics","cleaning-log","py-strings"],
    read:[{book:"dcss", where:"OpenRefine for Social Science Data → “Working with OpenRefine” → “Transforming data”"}],
    sources:[{t:"OpenRefine manual: General Refine Expression Language", url:"https://openrefine.org/docs/manual/grel"},{t:"OpenRefine manual: GREL functions", url:"https://openrefine.org/docs/manual/grelfunctions"}], checked:"2026-11"},

   {id:"deduplication", title:"Deduplication and fuzzy matching", aka:["remove duplicates","duplicate rows","duplicate records","fuzzy matching","record linkage","similarity score"], tags:["data","cleaning","spreadsheets","OpenRefine"],
    summary:"Deciding what one row represents, finding exact and near duplicates, keeping the right row, and treating similarity scores as candidates for human review.",
    levels:{
     starter:[
      "Duplicates are rows that describe the same thing more than once, like a person who signed up twice. They make counts and totals too high.",
      "But not every repeat is a duplicate. If each row is one shift, the same volunteer appearing on three dates is three real shifts. Always ask first: **one row = one what?**",
      "Flag before you delete: a helper column with `=COUNTIF($C$2:$C$200, C2)>1` marks values that appear more than once. Look at them, then remove the extra copies, keeping a copy of what you removed.",
      {key:"Duplicate of what? Decide the key (email, member number), then remove only the extra copies."},
      "Near duplicates are harder: “Fatima Haddad” and “Fatima Hadad” may be one person with a typo, or two people. A similarity score can find such pairs, but a person checks them, ideally with another detail such as an email address."
     ],
     builder:[
      {table:[["App","Command"],["Excel","Data → Remove Duplicates"],["Google Sheets","Data → Data cleanup → Remove duplicates"],["LibreOffice Calc","Data → Duplicates… (25.2 and later); Standard Filter → No duplications (older)"],["Numbers","No built-in command: COUNTIF helper, sort, delete"],["OpenRefine","Duplicates facet; All → Edit rows → Remove duplicate rows (3.9+)"]]},
      "These keep the first row of each group, so sort first to put the best row on top (in OpenRefine, make the sort permanent with Reorder rows permanently). Clean whitespace and case before comparing.",
      "**Fuzzy matching** catches near duplicates (`Fatima Haddad` / `Fatima Hadad`) with a similarity score and a threshold. Too low a threshold merges different things; too high misses real matches. Review the borderline cases and confirm with other fields.",
      "Tools for each step: COUNTIF helper columns or OpenRefine’s Duplicates facet to **find**; sorting to choose which row **survives**; the remove commands to **delete**; and a separate sheet or OpenRefine’s star flags to **keep evidence** of what was removed.",
      "Counting check: if a duplicates flag marks 14 rows made up of 5 distinct keys, removing duplicates should remove 14 − 5 = 9 rows. Compare that with the number the app reports.",
      "Merging duplicate records is more than deleting: the kept row may need details from the removed one (a newer phone number, a missing email). Decide which value wins for each column, and keep the removed rows in a separate sheet or file so the decision can be checked."
     ],
     pro:[
      "App behavior differs in details that change results. Microsoft states Excel’s Remove Duplicates compares displayed values, not stored ones (the same date in two formats counts as different). Google states Sheets treats values differing only in case, formatting or formulas as duplicates. LibreOffice’s Data → Duplicates… (25.2+) compares values exactly, and its Standard Filter “No duplications” was case-sensitive in our tests (LibreOffice 24.2). Excel’s Remove Duplicates ignores capitals. OpenRefine’s Remove duplicate rows compares the chosen columns’ values exactly and only within rows matching current facets.",
      "Similarity measures: Levenshtein distance (edits), normalized versions dividing by length, and ratio scores such as Python’s `difflib.SequenceMatcher` (0–1). With a 0.8 cutoff, `ashby vail` scores 0.9 against `ashby vale` and 0.8 against `ashby dale`: both pass, so a rule picking the top score would usually but not always be right.",
      "For people, combine evidence: exact match on a strong identifier (email, ID), or fuzzy names plus agreement on other fields (birth year, postal code). This is record linkage; errors are false matches (merging different people, often the worse error) and missed matches (counting someone twice). Where records are about people, merging mistakes can have real consequences, so document the rule and keep removed rows.",
      "Keep a stable unique ID per record so duplicates can be detected and decisions traced.",
      "Normalize before comparing: trim, fold case, and standardize punctuation and accents (OpenRefine’s fingerprint does this), but compare on the normalized copy and keep the original spelling in the data."
     ]},
    related:["data-cleaning","facets-clustering","cleaning-log","countif-sumif","lookup-functions"],
    sources:[{t:"Microsoft Support: Filter for unique values or remove duplicate values", url:"https://support.microsoft.com/en-us/office/filter-for-unique-values-or-remove-duplicate-values-ccf664b0-81d6-449b-bbe1-8daaec1e83c2"},{t:"Google Docs Editors Help: Split text, remove duplicates, or trim whitespace", url:"https://support.google.com/docs/answer/6325535"},{t:"Python documentation: difflib", url:"https://docs.python.org/3/library/difflib.html"}], checked:"2026-11"},

   {id:"cleaning-log", title:"Cleaning logs and operation histories", aka:["cleaning log","data cleaning record","operation history","Extract","Apply","JSON recipe","project archive"], tags:["cleaning","reproducibility","OpenRefine"],
    summary:"Record what you did (an operation history or script) and why (a log of decisions), next to the untouched raw data, so cleaning can be checked and repeated.",
    levels:{
     starter:[
      "A cleaning log is a short record of every change you made to a dataset and why. It turns “I tidied it up” into steps someone else can check.",
      "Write down: the file you started with and how many rows it had, each step (what rule, how many cells or rows changed), each judgment call and its reason, and the file you ended with.",
      "OpenRefine keeps an automatic list of steps in its **Undo / Redo** tab. That records **what** you did. Only you can record **why**.",
      {key:"Raw file + steps + reasons = cleaning anyone can repeat."},
      "Keep the log next to the data: a text file in the same folder, or a sheet in the same workbook. Write it as you go. Afterwards, from memory, the judgment calls are the first things you forget, and they are the most important."
     ],
     builder:[
      "In OpenRefine, **Undo / Redo → Extract…** turns checked steps into JSON text; save it in a plain text file. On a new file with the same column names, **Apply…** the JSON and click **Run operations** (“Perform operations” in older versions).",
      "Limits: single-cell edits can’t be extracted; cluster merges repeat only the specific values they saw; going back in history and then doing something new erases the later steps.",
      "**Export → OpenRefine project archive to file** saves a `.openrefine.tar.gz` with the data and full history; **Import project** opens it elsewhere. It contains the raw data too, so don’t share it if cleaning removed personal details.",
      {table:[["Log field","Example"],["Files in/out","raw_2026-10.csv (180 rows) → clean (171)"],["Tool and version","OpenRefine 3.10.0, steps in clean_steps.json"],["Step + rule + count","Trimmed all text columns (9 cells)"],["Decision + reason","Kerrow North kept separate: different place"],["Checks","3 towns (Port Ellis, Kerrow, Kerrow North); total hours unchanged"]]},
      "Apply operations only to files with the same column names; a step that refers to a missing column fails or does nothing. Afterwards, look at the facets again: new data often brings new variants that last month’s recipe doesn’t cover. Add the new steps to both the JSON and the log.",
      "Name files so their role is obvious: `…_raw`, `…_clean`, `…_removed`, `clean_steps.json`, `cleaning_log.txt`, with dates in [[iso-date|ISO order]] (2026-10) so they sort correctly."
     ],
     pro:[
      "Each extracted operation records its type (for example `core/text-transform` or `core/mass-edit`), column, expression with language prefix (`grel:…`), on-error behavior and the engine configuration, including active facets. Applying it with a facet configuration that no longer matches the new data can change a different set of rows than you expect, so review the JSON as well as the step titles.",
      "The JSON is not a full script: it can’t express “check the paper form” or “ask the office”. That’s why the log of decisions remains essential. For fully automated pipelines, the manual lists third-party tools that run OpenRefine operation files from the command line, and many teams move to R or Python scripts under version control ({{why-version-control}}).",
      "Spreadsheets have version history ({{version-history}}) but no reusable recipe; there, a log plus helper-column formulas (kept, not pasted over) does the same job. Keep the raw file read-only and store log, recipe and outputs together, ideally alongside a [[data-dictionary|data dictionary]] (Unit 2 of this track).",
      "A log is also part of honest reporting: when results are published, the number of records excluded and why (duplicates, impossible values, missing data) should be stated, and the log is where those numbers come from.",
      "Teams that clean shared data often review each other’s logs, just as they would review code: a second reader spots merges that look wrong and rules that are too broad, before the data is used."
     ]},
    related:["data-cleaning","openrefine-basics","grel-transformations","why-version-control","version-history"],
    read:[{book:"dcss", where:"OpenRefine for Social Science Data → “Using scripts” and “Exporting and Saving Data from OpenRefine”"}],
    sources:[{t:"OpenRefine manual: Running OpenRefine (History, reusing operations)", url:"https://openrefine.org/docs/manual/running"},{t:"OpenRefine manual: Exporting your work", url:"https://openrefine.org/docs/manual/exporting"}], checked:"2026-11"}
  ],
  terms:[
   {id:"distinct-value", term:"Distinct value", def:"Each different value in a column, counted once. `Kerrow` and `Kerrow ` (with a space) are two distinct values to an exact comparison.", codex:"data-cleaning"},
   {id:"network-port", term:"Port (network)", def:"A numbered “door” that one program on a computer listens at, so other programs know where to send requests. OpenRefine listens at port 3333.", codex:"openrefine-basics"},
   {id:"data-cleaning-term", term:"Data cleaning", def:"Finding and fixing inconsistencies in data, such as stray spaces, different spellings, wrong types and duplicates, so that things which mean the same are written the same way.", codex:"data-cleaning"},
   {id:"openrefine", term:"OpenRefine", def:"A free, open-source tool for exploring and cleaning tables. It runs on your own computer and is used through a web browser.", codex:"openrefine-basics"},
   {id:"facet", term:"Facet", def:"In OpenRefine, a panel that lists the values in a column with their counts and lets you select the matching rows.", codex:"facets-clustering"},
   {id:"clustering-text", term:"Clustering (of text values)", def:"Finding groups of different values that might be different ways of writing the same thing, such as “port ellis” and “Port Ellis”, for a person to approve or reject.", codex:"facets-clustering"},
   {id:"grel", term:"GREL", def:"General Refine Expression Language: OpenRefine’s short expressions, such as `value.trim()`, for transforming every cell in a column.", codex:"grel-transformations"},
   {id:"whitespace-trim", term:"Whitespace / trimming", def:"Whitespace is spaces, tabs and line breaks. Trimming removes it from the start and end of a value (and, with spreadsheet TRIM, squeezes repeated spaces to one).", codex:"data-cleaning"},
   {id:"duplicate-record", term:"Duplicate record", def:"Two or more rows that describe the same real thing, such as one person who signed up twice, even if some details differ.", codex:"deduplication"},
   {id:"fuzzy-matching", term:"Fuzzy matching", def:"Matching values that are similar rather than identical, using a similarity score and a threshold; the results need human checking.", codex:"deduplication"},
   {id:"cleaning-script", term:"Cleaning log / script", def:"A record of every cleaning step: as a list of reasons and counts (a log), or as steps a program can replay, such as OpenRefine’s operation JSON (a script).", codex:"cleaning-log"},
   {id:"encoding-mojibake", term:"Mojibake", def:"Garbled text, such as “cafÃ©” for “café”, caused by reading text with a different encoding from the one it was saved in. Fix it by re-importing with the right encoding.", codex:"data-cleaning"},
   {id:"non-breaking-space", term:"Non-breaking space", def:"A space character (code 160) that stops a line break between two words. It looks like a normal space, but Excel’s and LibreOffice’s TRIM and Google Sheets’ Trim whitespace command don’t remove it.", codex:"data-cleaning"},
   {id:"helper-column", term:"Helper column", def:"An extra column with a formula that shows a cleaned or calculated version of another column, leaving the original unchanged."},
   {id:"delimiter", term:"Delimiter", def:"The character that separates parts of a text, such as the comma in “Kerrow, Mon” or in a CSV file."},
   {id:"localhost", term:"localhost (127.0.0.1)", def:"The address that always means “this computer”. Programs like OpenRefine run a small server you reach at localhost in your browser.", codex:"openrefine-basics"},
   {id:"edit-distance", term:"Edit distance (Levenshtein)", def:"The smallest number of single-character insertions, deletions or substitutions needed to turn one text into another. “Kerow” to “Kerrow” is 1.", codex:"facets-clustering"},
   {id:"regular-expression", term:"Regular expression", def:"A pattern that describes text, such as `[^0-9]` for “any character that isn’t a digit”, used for powerful find and replace.", codex:"grel-transformations"}
  ],

  bank:[
   /* Lesson 1 */
   {id:"t3u3-q01", lesson:"t3u3-l1", level:1, q:"Why does a computer count “Kerrow” and “Kerrow ” (with a space at the end) as two different values?", options:[
     {t:"It compares characters exactly, and the space is a character", ok:true, why:"Right. To a computer a value is a sequence of characters; an extra space makes a different sequence."},
     {t:"Because the second one is stored as a number", why:"Neither is a number; both are text that differ by one space."},
     {t:"Because of the cell’s formatting", why:"Formatting changes how a value looks, not which characters it contains."},
     {t:"It doesn’t: computers ignore spaces at the end", why:"They don’t. That’s why trimming is one of the first cleaning steps."}]},
   {id:"t3u3-q02", lesson:"t3u3-l1", level:2, q:"Amara’s volunteer counts show 41 for “Port Ellis”, plus 6 for “port ellis”, 3 for “Port Ellis ” and 4 for “Pt. Ellis”. After cleaning, how many volunteers does Port Ellis have (assuming all are the same town)?", options:[
     {t:"54", ok:true, why:"Right: 41 + 6 + 3 + 4 = 54. The variants were always the same people; cleaning only writes the town one way."},
     {t:"41", why:"That’s only the rows already spelled the agreed way; it leaves out 13 people."},
     {t:"4", why:"That’s the number of spellings, not the number of volunteers."},
     {t:"50", why:"Recheck the sum: 41 + 6 + 3 + 4 = 54."}]},
   {id:"t3u3-q03", lesson:"t3u3-l1", level:1, q:"Which of these is an example of a number stored as text?", options:[
     {t:"A cell containing `4 hrs`", ok:true, why:"Right. The letters make the whole cell text, so SUM and AVERAGE skip it."},
     {t:"A cell containing 4, formatted to show two decimals", why:"Formatting doesn’t change the type; 4.00 is still the number 4."},
     {t:"A cell containing the formula `=2+2`", why:"The formula produces the number 4."},
     {t:"An empty cell", why:"An empty cell holds nothing, not text."}]},
   {id:"t3u3-q04", lesson:"t3u3-l1", level:3, q:"Cheska finds an age of 214 in her survey of adults and has no paper forms. What is the most honest treatment?", options:[
     {t:"Set it to missing in the clean copy and note why in the log", ok:true, why:"Right. The value is impossible, but the true age can’t be known. Missing plus a note, with the raw value kept, is honest and checkable."},
     {t:"Change it to 21, since that is the most likely intended value", why:"That is a guess presented as data. It might be 41, or 24."},
     {t:"Replace it with the average age of the other adults", why:"That invents a value and also makes the data look less varied than it is."},
     {t:"Delete the whole row", why:"The other answers in that row may be fine. Deleting loses them and can bias results."}]},
   {id:"t3u3-q05", lesson:"t3u3-l3", level:2, q:"A file shows `SÃ£o TomÃ©` instead of `São Tomé`. What most likely happened?", options:[
     {t:"UTF-8 text was opened as if it were another encoding", ok:true, why:"Right. The other encoding is often Windows-1252. That Ã-pattern is classic mojibake. Re-importing as UTF-8 fixes it."},
     {t:"Someone typed the name wrongly when they entered the data", why:"Typos don’t produce this regular Ã pattern on every accented letter."},
     {t:"The file is damaged beyond repair", why:"The bytes are usually fine; only the way they were read is wrong."},
     {t:"The spreadsheet removed the accents", why:"The accents aren’t removed; they’re shown as two wrong characters each."}]},
   {id:"t3u3-q06", lesson:"t3u3-l1", level:1, q:"Why should you keep the raw data file untouched while cleaning?", options:[
     {t:"So you can redo or check the cleaning later if a mistake is found", ok:true, why:"Right. With the raw file and a log, any step can be repeated or corrected."},
     {t:"Because spreadsheets can’t edit raw files", why:"They can; that’s exactly the risk."},
     {t:"Because raw files are always correct", why:"Raw files are often messy. They are kept as evidence, not because they’re right."},
     {t:"To save storage space", why:"Keeping a copy uses more space, not less; it’s worth it."}]},
   {id:"t3u3-q07", lesson:"t3u3-l1", level:2, q:"Why is trimming whitespace usually done before standardizing spellings?", options:[
     {t:"Trimming makes many variants identical, leaving fewer to review", ok:true, why:"Right. “Kerrow ” and “Kerrow” look like two values until the space is gone."},
     {t:"Spelling tools only work on numbers", why:"Spelling fixes are about text; this isn’t the reason."},
     {t:"Trimming deletes duplicate rows", why:"Trimming changes values, not rows."},
     {t:"It doesn’t matter which comes first, as both change the same values", why:"It does: trimming first reduces the work and the chance of errors in the spelling step."}]},
   {id:"t3u3-q08", lesson:"t3u3-l1", level:3, q:"In a farm survey, Lucía sees both `Kerrow` and `Kerrow North` in the village column. What should she do?", options:[
     {t:"Keep them separate until a local says they’re one place", ok:true, why:"Right. They may be two places. Merging them would change the meaning of the data."},
     {t:"Merge them, because they share a word", why:"Sharing a word isn’t evidence of being the same place."},
     {t:"Delete the `Kerrow North` rows as errors", why:"There’s no evidence they’re errors; they may be real interviews from another village."},
     {t:"Merge them only if `Kerrow North` appears in very few rows", why:"How common a value is doesn’t tell you what it means."}]},
   {id:"t3u3-q09", lesson:"t3u3-l1", level:2, q:"Which column problem is about structure rather than individual values?", options:[
     {t:"One cell holding both a town and a day, like `Kerrow; Mon`", ok:true, why:"Right. Two facts in one cell is a structure (tidy-data) problem; split it into two columns."},
     {t:"A town typed in capitals", why:"That’s a value problem: the letters need standardizing."},
     {t:"A trailing space after a name", why:"That’s a value problem: trimming fixes it."},
     {t:"An impossible age", why:"That’s a value problem: one wrong value."}]},
   /* Lesson 2 */
   {id:"t3u3-q10", lesson:"t3u3-l2", level:1, q:"What does `=TRIM(\"␣␣Port␣␣Ellis␣\")` return (␣ is a space)?", options:[
     {t:"`Port Ellis`", ok:true, why:"Right. TRIM removes spaces at both ends and reduces the double space between the words to one."},
     {t:"`Port␣␣Ellis`", why:"TRIM also squeezes repeated spaces between words down to one."},
     {t:"`PortEllis`", why:"TRIM keeps single spaces between words."},
     {t:"`PORT ELLIS`, in capitals", why:"TRIM doesn’t change letter case; UPPER does."}]},
   {id:"t3u3-q11", lesson:"t3u3-l2", level:2, q:"In Excel, text pasted from a web page still has a space at the end after `=TRIM(A2)`. What is the most likely reason?", options:[
     {t:"It is a non-breaking space (code 160), which Excel’s TRIM doesn’t remove", ok:true, why:"Right. Web pages often use non-breaking spaces. Excel’s TRIM removes only the ordinary space (code 32). Swap code 160 for a normal space with SUBSTITUTE, then trim."},
     {t:"TRIM only removes spaces at the start of a text", why:"TRIM removes spaces at both ends, and turns runs of spaces in the middle into one."},
     {t:"The cell is formatted as Text, so TRIM can’t read it", why:"Formatting changes how a value is shown. TRIM works on text cells; text is exactly what it is for."},
     {t:"TRIM must be used after CLEAN, or it does nothing", why:"TRIM works on its own. CLEAN removes line breaks and other control characters, not code 160."}]},
   {id:"t3u3-q12", lesson:"t3u3-l6", level:2, q:"What does Excel’s `=PROPER(\"women's shelter\")` return?", options:[
     {t:"`Women'S Shelter`, with a capital S after the apostrophe", ok:true, why:"Right. PROPER puts a capital after any character that isn’t a letter, and the apostrophe is one. So the s after it becomes a capital. Check PROPER’s results by eye."},
     {t:"`Women's Shelter`", why:"That is what a person would write. PROPER only follows its rule: a capital after any non-letter, including the apostrophe."},
     {t:"`WOMEN'S SHELTER`, all in capitals", why:"That is what UPPER would return."},
     {t:"`Women's shelter`, with a capital on the first word only", why:"PROPER gives every word a capital first letter, not only the first word."}]},
   {id:"t3u3-q13", lesson:"t3u3-l6", level:3, q:"Hana’s Street type column holds short values such as `Rd`, `St` and `Ave`, and a few longer ones. She wants to change only the cells whose whole value is `Rd` into `Road`. Which find-and-replace setting does exactly that?", options:[
     {t:"Match entire cell contents", ok:true, why:"Right. With this setting, a cell changes only if its whole value matches. `Rd` changes; a longer value that contains Rd somewhere stays as it is."},
     {t:"Match case", why:"Match case makes capitals count, so it skips the `rd` inside Ford. But it would still change a capital Rd inside a longer value. Only matching the whole cell limits the change to cells that are exactly Rd."},
     {t:"Search all sheets", why:"That makes the search wider, not more exact. It could change even more cells."},
     {t:"Also search within formulas", why:"That adds formula text to the search. It doesn’t stop matches inside longer values."}]},
   {id:"t3u3-q14", lesson:"t3u3-l7", level:2, q:"In Google Sheets, A2 holds `Port Ellis, 4`. Which formula splits it into exactly two cells, `Port Ellis` and `4`?", options:[
     {t:"`=SPLIT(A2, \", \", FALSE)`", ok:true, why:"Right. `FALSE` tells SPLIT to use the whole `\", \"` as the delimiter, so it splits only at the comma followed by a space."},
     {t:"`=SPLIT(A2, \", \")`", why:"By default SPLIT treats the comma and the space as two separate delimiters, so `Port Ellis` is cut at its space too: three cells."},
     {t:"`=SPLIT(A2, \" \")`", why:"That splits at every space: `Port`, `Ellis,` and `4`."},
     {t:"`=TRIM(A2)`", why:"TRIM removes extra spaces. It doesn’t split anything."}]},
   {id:"t3u3-q15", lesson:"t3u3-l2", level:1, q:"Why clean in a helper column instead of typing over the original values?", options:[
     {t:"You can compare raw and clean side by side", ok:true, why:"Right. The original also stays as evidence. Mistakes are visible and reversible; paste values only when you’re sure."},
     {t:"Helper columns make the file smaller", why:"They add a column, so the file is slightly larger."},
     {t:"Formulas can’t change other cells, so it’s the only way", why:"There are in-place tools too (Trim whitespace, Find and replace); helper columns are the safer choice, not the only one."},
     {t:"Helper columns are required for sorting", why:"Sorting doesn’t need helper columns."}]},
   {id:"t3u3-q16", lesson:"t3u3-l7", level:2, q:"Cell A2 contains the text `€30`. Which formula gives the number 30?", options:[
     {t:"`=VALUE(SUBSTITUTE(A2, \"€\", \"\"))`", ok:true, why:"Right. Remove the symbol, then VALUE converts the remaining text to a number."},
     {t:"`=TRIM(A2)`", why:"TRIM only removes spaces; the € stays and the result is still text."},
     {t:"`=CLEAN(A2)`", why:"CLEAN removes control characters such as line breaks; the € stays, so the result is still text."},
     {t:"`=PROPER(A2)`", why:"PROPER changes letter case, which doesn’t help here."}]},
   {id:"t3u3-q17", lesson:"t3u3-l7", level:3, q:"Ana’s data comes from a country where the comma is the decimal mark. She plans to remove all commas from an Amount column before converting it to numbers. What happens to `1,5`?", options:[
     {t:"It becomes 15", ok:true, why:"Right. It should be one and a half. Removing a decimal comma multiplies the value by ten (or more). Know the locale convention before changing separators."},
     {t:"It becomes 1.5 automatically", why:"Removing the comma leaves “15”; nothing puts a decimal point back."},
     {t:"It stays 1,5", why:"The plan removes commas, so it changes."},
     {t:"It becomes an error", why:"“15” is a perfectly valid number, which is why the mistake is easy to miss."}]},
   {id:"t3u3-q18", lesson:"t3u3-l5", level:2, q:"Which helper formula flags rows whose email in column C appears more than once in C2:C200?", options:[
     {t:"`=COUNTIF($C$2:$C$200, C2)>1`", ok:true, why:"Right. COUNTIF counts how often this row’s email occurs; more than 1 means a repeat."},
     {t:"`=COUNTIF(C2:C200, C2)=1`", why:"That flags the unique emails, and without $ the range shifts as you fill down."},
     {t:"`=TRIM(C2)>1`", why:"TRIM returns text; comparing it with 1 doesn’t count anything."},
     {t:"`=LEN(C2)>1`", why:"That tests whether the email is longer than one character."}]},
   /* Lesson 3 */
   {id:"t3u3-q19", lesson:"t3u3-l3", level:1, q:"What does `http://127.0.0.1:3333` refer to when OpenRefine is running?", options:[
     {t:"The OpenRefine program on your own computer", ok:true, why:"Right. It runs on port 3333, and 127.0.0.1 (localhost) always means this computer."},
     {t:"OpenRefine’s website, where the tool runs online", why:"The website is openrefine.org; this address never leaves your machine."},
     {t:"A project file saved on your desktop", why:"It’s a server address, not a file."},
     {t:"Your internet router", why:"Routers have other addresses; 127.0.0.1 is always the computer itself."}]},
   {id:"t3u3-q20", lesson:"t3u3-l3", level:2, q:"Priya wants to use OpenRefine on her Android phone. What is accurate?", options:[
     {t:"There’s no phone version; she can run it on a computer later", ok:true, why:"Right. Meanwhile she can learn by reading and use spreadsheet functions on the phone. OpenRefine needs Windows, macOS or Linux (including ChromeOS’s Linux environment)."},
     {t:"She can install it from the Play Store", why:"There is no official OpenRefine app for phones."},
     {t:"She can open openrefine.org in her phone’s browser and use it online", why:"The website offers downloads and documentation, not a hosted cleaning tool."},
     {t:"It works on phones if Java is installed", why:"Java isn’t the issue: OpenRefine is a desktop program."}]},
   {id:"t3u3-q21", lesson:"t3u3-l3", level:1, q:"Which download needs Java to be installed separately?", options:[
     {t:"Linux", ok:true, why:"Right. The Windows and Mac downloads include Java; on Linux (and ChromeOS’s Linux) you install Java 11 or later yourself."},
     {t:"Windows", why:"The Windows installer and zip on the download page include Java."},
     {t:"macOS", why:"The Mac .dmg includes Java."},
     {t:"All of them", why:"Only the Linux package needs a separate Java install."}]},
   {id:"t3u3-q22", lesson:"t3u3-l3", level:2, q:"When OpenRefine imports a CSV file, what happens to the original file?", options:[
     {t:"Nothing: OpenRefine works on its own copy in a project", ok:true, why:"Right. Your file stays as it was; you export a new file when you’re done."},
     {t:"It is overwritten each time you save", why:"OpenRefine never writes back to the imported file."},
     {t:"It is moved into OpenRefine’s workspace folder on your computer", why:"A copy of the data goes into the project; the original stays where it was."},
     {t:"It is deleted after import", why:"OpenRefine doesn’t delete your files."}]},
   {id:"t3u3-q23", lesson:"t3u3-l8", level:3, q:"Fatima has an active text facet including only “Kerrow”. She runs Common transforms → To uppercase on the town column. What changes?", options:[
     {t:"Only the Kerrow rows that match the facet", ok:true, why:"Right. Operations apply to the rows currently selected by facets and filters."},
     {t:"Every row in the project", why:"Facets limit operations to matching rows; remove the facet to change all rows."},
     {t:"Nothing, because facets block editing", why:"Facets select rows; editing still works on the selection."},
     {t:"Only the first row", why:"Transforms apply to all selected rows, not just one."}]},
   {id:"t3u3-q24", lesson:"t3u3-l8", level:1, q:"What does a text facet show?", options:[
     {t:"Each distinct value, with how many rows have it", ok:true, why:"Right. It’s a summary you can also click to select rows."},
     {t:"The average and the total of the values in the column", why:"Averages and totals aren’t part of a text facet."},
     {t:"Only the first 10 rows of the column, for a quick look", why:"It summarizes the whole column (or the current selection)."},
     {t:"A chart of dates", why:"That’s the timeline facet."}]},
   {id:"t3u3-q25", lesson:"t3u3-l3", level:2, q:"Tomás imports a file as UTF-8, but the preview shows `caf�`, with a diamond and a question mark. What does that tell him?", options:[
     {t:"The file uses another encoding; he should choose that one, such as Windows-1252", ok:true, why:"Right. The diamond means the bytes aren’t valid UTF-8, so the file was saved in another encoding. Choosing that encoding on import fixes the letters."},
     {t:"The file is damaged, so the é is lost for good", why:"The bytes are still there. Only the reading is wrong, so the right encoding brings the é back."},
     {t:"He should replace every � with é using find and replace", why:"The same diamond can stand for different letters, so a replacement would guess. Fix the reading on import instead."},
     {t:"He should turn on “Trim leading & trailing whitespace”", why:"Trimming removes spaces. It has nothing to do with how letters are read."}]},
   {id:"t3u3-q26", lesson:"t3u3-l8", level:2, q:"A Year column should always hold 4 digits, such as `2026`. Which OpenRefine facet finds values like `20226` and `206` fastest?", options:[
     {t:"Text length facet", ok:true, why:"Right. It groups values by their number of characters, so 5s and 3s stand out next to the 4s."},
     {t:"Timeline facet", why:"A timeline facet works on real dates. These are text values with the wrong number of digits."},
     {t:"Duplicates facet", why:"That finds values that appear in more than one row. Every year appears many times, so it doesn’t help here."},
     {t:"Facet by blank", why:"That finds empty cells. `20226` isn’t empty, just too long."}]},
   {id:"t3u3-q27", lesson:"t3u3-l8", level:3, q:"Sione runs To number on 180 cells and the message says 176 were changed. A Numeric facet shows 4 non-numeric cells: `12 `, `n/a`, `1,5` and `seven`. Which statement is right?", options:[
     {t:"Each needs its own decision, because they fail for different reasons", ok:true, why:"Right. Trim `12 `, treat n/a as missing, check the decimal convention for `1,5`, and replace `seven` with 7 only if that’s clearly meant."},
     {t:"Delete the 4 rows, so that the whole column is fully numeric for analysis", why:"That throws away 4 records over problems that are mostly fixable."},
     {t:"Run To number again until all 180 convert", why:"The contents prevent conversion; repeating it changes nothing."},
     {t:"Set all 4 to 0", why:"0 is a real value; it would distort totals and averages."}]},
   /* Lesson 4 */
   {id:"t3u3-q28", lesson:"t3u3-l4", level:1, q:"In OpenRefine, what does clustering do?", options:[
     {t:"Suggests values that may mean the same, for you to approve", ok:true, why:"Right. It changes only the clusters you check."},
     {t:"Automatically merges all similar values as soon as you open it", why:"Nothing is merged until you check Merge? and confirm."},
     {t:"Groups rows into charts", why:"Clustering works on text values, not charts."},
     {t:"Deletes duplicate rows", why:"Removing rows is a different command."}]},
   {id:"t3u3-q29", lesson:"t3u3-l4", level:2, q:"What is the fingerprint key of `␣Fernández, Lucía`?", options:[
     {t:"`fernandez lucia`", ok:true, why:"Right: trim, lowercase, remove the comma, remove accents, then sort the words (already in order here)."},
     {t:"`Fernández, Lucía`", why:"The key is simplified: lowercase, no punctuation, no accents."},
     {t:"`lucía fernández`", why:"Accents are removed, and the sorted order is fernandez before lucia."},
     {t:"`fernandezlucia`", why:"The words stay separated by a space; only punctuation is removed."}]},
   {id:"t3u3-q30", lesson:"t3u3-l4", level:2, q:"Why does fingerprint clustering not group `Port-Ellis` with `Port Ellis`?", options:[
     {t:"Removing the hyphen gives `portellis`, not `ellis port`", ok:true, why:"Right. Punctuation is removed without adding a space, so the keys differ. n-Gram fingerprint or a manual edit will catch it."},
     {t:"Fingerprint is case-sensitive", why:"Fingerprint lowercases everything first."},
     {t:"Fingerprint removes both the hyphens and the spaces between words", why:"It keeps spaces as word separators; that’s why the keys differ."},
     {t:"The values are too short to cluster", why:"Length isn’t the issue; the keys are simply different."}]},
   {id:"t3u3-q31", lesson:"t3u3-l4", level:1, q:"What is the Levenshtein distance between `Kerow` and `Kerrow`?", options:[
     {t:"1", ok:true, why:"Right. One insertion (an r) turns Kerow into Kerrow."},
     {t:"0", why:"0 would mean identical; they differ by a letter."},
     {t:"2", why:"Only one character needs to be added."},
     {t:"6", why:"That’s the length of Kerrow, not the number of edits."}]},
   {id:"t3u3-q32", lesson:"t3u3-l4", level:3, q:"Nearest-neighbor clustering suggests merging `Tomás Reyes` (3 rows) and `Tomas Reyes` (1 row). Mei checks the rows: all four have the same email address and the same birth year. What should she do?", options:[
     {t:"Merge them, and note the evidence in the log", ok:true, why:"Right. The names are one edit apart, and two other details agree. That is evidence beyond similar characters. The log says why she merged."},
     {t:"Never merge: clustering suggestions are always wrong for names", why:"Suggestions aren’t always wrong. They need checking, and here the checks support the merge."},
     {t:"Merge, because a distance of 1 is enough proof on its own", why:"Distance alone is not proof: `Ana Silva` and `Ana Silvia` are also 1 apart. The matching email and birth year are what make the merge safe."},
     {t:"Delete the `Tomas Reyes` row", why:"Deleting loses that row’s data. Merging keeps the record and makes the name consistent."}]},
   {id:"t3u3-q33", lesson:"t3u3-l9", level:2, q:"In GREL, what does `\"  PORT ELLIS\".trim().toTitlecase()` return?", options:[
     {t:"`Port Ellis`", ok:true, why:"Right. trim removes the leading spaces. Then toTitlecase capitalizes each word’s first letter and lowercases the rest."},
     {t:"`␣␣Port Ellis`, spaces kept", why:"trim runs first and removes the leading spaces."},
     {t:"`PORT ELLIS`, unchanged", why:"toTitlecase lowercases letters after the first of each word."},
     {t:"`Port ellis` (only the first word capitalized)", why:"toTitlecase capitalizes every word, not just the first."}]},
   {id:"t3u3-q34", lesson:"t3u3-l9", level:2, q:"Which GREL expression keeps only the digits of a phone number?", options:[
     {t:"`value.replace(/[^0-9]/, \"\")`", ok:true, why:"Right. The regular expression matches any non-digit, and each match is replaced with nothing."},
     {t:"`value.replace(\"0-9\", \"\")`", why:"Without slashes it’s plain text: it would remove only the exact text “0-9”."},
     {t:"`value.trim()`", why:"trim removes whitespace at the ends only."},
     {t:"`value.toNumber()`", why:"Parentheses, spaces and dashes make it fail, and a number would also lose a leading zero."}]},
   {id:"t3u3-q35", lesson:"t3u3-l9", level:1, q:"In a GREL transform, what does `value` stand for?", options:[
     {t:"The current cell’s value, for each row in turn", ok:true, why:"Right. The expression runs once per selected cell, with value set to that cell’s contents."},
     {t:"The column’s name", why:"The column name is available another way; value is the cell’s contents."},
     {t:"The number of rows", why:"value refers to one cell, not a count."},
     {t:"The value of the first row only", why:"It changes for every row the transform visits."}]},
   {id:"t3u3-q36", lesson:"t3u3-l9", level:3, q:"Kenji’s column has `St. Ann’s` and `Saint Ann’s`. No clustering method groups them. What’s the best approach?", options:[
     {t:"Agree one form, replace it with a written rule, and log it", ok:true, why:"Right. For example, use `value.replace(\"St. \", \"Saint \")`, after checking with a text filter that every `St. ` in this column means Saint. Short forms differ by too many characters for clustering; a written rule is clear and repeatable."},
     {t:"Raise the radius until they cluster", why:"A radius large enough would also merge many unrelated values."},
     {t:"Use PPM, which will find everything", why:"PPM is very lax and produces many false matches; a rule is better here."},
     {t:"Leave both as they are, since clustering found nothing to merge", why:"They mean the same thing, so counts would split. A rule fixes it safely."}]},
   /* Lesson 5 */
   {id:"t3u3-q37", lesson:"t3u3-l5", level:1, q:"What is a duplicate record?", options:[
     {t:"Two or more rows about the same real thing", ok:true, why:"Right. Some details may differ. Fatima on paper and online is one person in two rows."},
     {t:"Any two rows with the same value in some column", why:"Two shifts by the same volunteer share a name but are different records."},
     {t:"A row with a blank cell", why:"That’s missing data, not duplication."},
     {t:"A copy of the whole file", why:"That’s a backup."}]},
   {id:"t3u3-q38", lesson:"t3u3-l5", level:2, q:"A sheet of 300 rows has 20 rows whose member ID appears more than once, covering 8 IDs. After removing duplicates by ID, keeping one row per ID, how many rows remain?", options:[
     {t:"288", ok:true, why:"Right. 20 − 8 = 12 extra copies removed; 300 − 12 = 288."},
     {t:"280", why:"That removes all 20 flagged rows, losing those 8 members entirely."},
     {t:"292", why:"That subtracts the 8 IDs instead of the 12 extra copies."},
     {t:"300", why:"Removing duplicates does remove rows: the 12 extra copies."}]},
   {id:"t3u3-q39", lesson:"t3u3-l5", level:2, q:"Remove Duplicates keeps the first row of each group. How can you make sure it keeps the most recent sign-up?", options:[
     {t:"Sort newest first before removing", ok:true, why:"Right. Sort by sign-up date. Then the newest row of each group is first and survives. In OpenRefine, make the sort permanent first (Reorder rows permanently)."},
     {t:"Remove duplicates twice", why:"The second run finds nothing to remove; the first run already decided which row stayed."},
     {t:"Format the date column as a date first", why:"Formatting doesn’t change which row comes first."},
     {t:"There is no way to control it", why:"Row order controls it, so sorting first does."}]},
   {id:"t3u3-q40", lesson:"t3u3-l5", level:3, q:"Priya fuzzy-matches typed town names to an official list. Lowering the similarity cutoff from 0.9 to 0.6 will most likely…", options:[
     {t:"find more real matches but also more wrong ones", ok:true, why:"Right. A lower threshold accepts less similar pairs, so it catches more typos and more unrelated names."},
     {t:"find fewer matches overall, because it is stricter", why:"A lower cutoff is less strict: it lets more pairs through, not fewer."},
     {t:"make every match correct", why:"No threshold guarantees correct matches; review is still needed."},
     {t:"have no effect", why:"The cutoff decides which pairs count as matches; changing it changes the results."}]},
   {id:"t3u3-q41", lesson:"t3u3-l10", level:1, q:"In OpenRefine, how do you save your cleaning steps to reuse on another file?", options:[
     {t:"Undo / Redo → Extract…, check the steps, and save the JSON", ok:true, why:"Right. Later, Apply… pastes that JSON into another project and Run operations replays it."},
     {t:"Export → Comma-separated value", why:"That exports the data, not the steps."},
     {t:"Copy the text facet", why:"Facets are views; they aren’t a record of changes."},
     {t:"Take a screenshot of the grid", why:"A picture can’t be replayed."}]},
   {id:"t3u3-q42", lesson:"t3u3-l10", level:2, q:"Which kind of change can’t be extracted from OpenRefine’s history and replayed?", options:[
     {t:"An edit to a single cell", ok:true, why:"Right. The manual notes single-cell edits can’t be replicated; use a transform or a facet edit if you want it repeatable."},
     {t:"A Trim leading and trailing whitespace transform", why:"Transforms are recorded with their expression and can be extracted."},
     {t:"A cluster merge", why:"Merges are recorded as mass edits and can be extracted (though they only cover the values they saw)."},
     {t:"Removing duplicate rows", why:"This is a recorded operation that can be extracted."}]},
   {id:"t3u3-q43", lesson:"t3u3-l10", level:2, q:"Dmitri is about to export his OpenRefine project of 180 rows as a CSV. How can he make sure the file will contain all 180 rows?", options:[
     {t:"Click Remove all in the Facet / Filter panel, then check that the count says 180 rows", ok:true, why:"Right. Most exports include only the rows matching the current facets and filters, with no warning. Removing them and checking the count makes sure nothing is left out."},
     {t:"Nothing: CSV exports always include every row", why:"Most exports follow the current selection. That is the facet trap."},
     {t:"Sort the rows first", why:"Sorting changes the order, not which rows are selected."},
     {t:"Export twice and compare the files", why:"Both exports would use the same selection. Check the facets and the row count instead."}]},
   {id:"t3u3-q44", lesson:"t3u3-l10", level:2, q:"Oluwaseun’s colleague has her own copy of the raw survey file. Which file lets her repeat his OpenRefine cleaning steps without him sending her any data?", options:[
     {t:"The extracted JSON steps (`clean_steps.json`)", ok:true, why:"Right. The JSON holds the operations only. She applies it to her own copy with Apply… and Run operations."},
     {t:"The OpenRefine project archive", why:"An archive holds the data and its full history, back to the raw data. That sends data, which isn’t needed here."},
     {t:"The cleaned CSV export", why:"That is data, and it holds results, not steps. She couldn’t repeat the cleaning from it."},
     {t:"A screenshot of the Undo / Redo tab", why:"A picture can’t be replayed. The JSON can."}]},
   {id:"t3u3-q45", lesson:"t3u3-l10", level:2, q:"Which entry belongs in a cleaning log but is not recorded by OpenRefine’s history?", options:[
     {t:"Why Kerrow and Kerrow North were kept separate", ok:true, why:"Right. History records what was done; only you can record the reasons and evidence."},
     {t:"The expression used to trim the town column", why:"The history records each transform with its exact expression."},
     {t:"How many cells a mass edit changed", why:"History entries say how many cells were changed."},
     {t:"The order of the operations", why:"The history is an ordered list of operations."}]},
   {id:"t3u3-q46", lesson:"t3u3-l2", level:1, q:"What does `=LEN(\"Pt. Ellis\")` return?", options:[
     {t:"9", ok:true, why:"Right. LEN counts every character: P, t, the period, the space, then E, l, l, i, s. That makes 9."},
     {t:"7", why:"That counts only the letters. LEN counts the period and the space too."},
     {t:"8", why:"That leaves out either the period or the space. Both are characters, so both count."},
     {t:"2", why:"That is the number of words. LEN counts characters."}]},
   {id:"t3u3-q47", lesson:"t3u3-l2", level:2, q:"Sione cleaned a Town column with `=TRIM(A2)` in helper column B. Now he deletes column A to tidy up. What happens to column B?", options:[
     {t:"Its formulas break, because they point to cells that no longer exist", ok:true, why:"Right. The formulas still depend on column A. Copy column B and paste values only first; then the cleaned text no longer needs column A. (Better still, keep column A as the raw data.)"},
     {t:"Nothing: the cleaned text stays as it is", why:"The cells in B hold formulas, not text. Without column A, the formulas have nothing to work on."},
     {t:"Column B moves into column A and keeps working", why:"Deleting column A does move B to the left, but its formulas lose the cells they referred to and show an error."},
     {t:"The spreadsheet undoes the TRIM", why:"The formulas don’t undo anything. They fail, because their input is gone."}]},
   {id:"t3u3-q48", lesson:"t3u3-l2", level:2, q:"Cell A2 holds `Port`, a line break, then `Ellis`. Which formula gives `Port Ellis`, with a space?", options:[
     {t:"`=TRIM(SUBSTITUTE(A2, CHAR(10), \" \"))`", ok:true, why:"Right. CHAR(10) is the line break. SUBSTITUTE swaps it for a space, and TRIM removes any extra spaces."},
     {t:"`=CLEAN(A2)`", why:"CLEAN removes the line break without putting anything in its place, so you get `PortEllis`."},
     {t:"`=TRIM(A2)`", why:"TRIM removes extra spaces. A line break isn’t a space, so it stays."},
     {t:"`=PROPER(A2)`", why:"PROPER changes capitals. The line break stays."}]},
   {id:"t3u3-q49", lesson:"t3u3-l6", level:2, q:"A Status column holds `Yes`, `yes`, `YES` and `yes␣` (with a space at the end). Which helper formula makes all four the same?", options:[
     {t:"`=PROPER(TRIM(A2))`", ok:true, why:"Right. TRIM removes the space, then PROPER gives every value the form `Yes`."},
     {t:"`=PROPER(A2)`", why:"That fixes the capitals, but `yes␣` keeps its space, so it stays a different value."},
     {t:"`=TRIM(A2)`", why:"That removes the space, but `yes` and `YES` still differ in capitals."},
     {t:"`=LEN(A2)`", why:"LEN counts characters. It doesn’t change the values."}]},
   {id:"t3u3-q50", lesson:"t3u3-l6", level:2, q:"Kenji runs Replace All, changing `St` to `Street` in an address column. Why does `Stella Road` become `Streetella Road`?", options:[
     {t:"Replace changes the text wherever it appears, including inside other words", ok:true, why:"Right. Unless you match the whole cell, find and replace changes every place the text occurs. Check the matches with Find first."},
     {t:"Because Match case was on", why:"Match case makes capitals count. `Stella` starts with a capital S-t, so it matches either way."},
     {t:"Because the column is formatted as text", why:"Formatting has nothing to do with it. Replace works on the characters."},
     {t:"Because Replace All only looks at the start of each cell", why:"It looks everywhere in the cell, which is the problem here."}]},
   {id:"t3u3-q51", lesson:"t3u3-l6", level:1, q:"How is LibreOffice’s **Format → Text → UPPERCASE** different from the formula `=UPPER(A2)`?", options:[
     {t:"It changes the selected cells themselves, so the original text is replaced", ok:true, why:"Right. Menu commands like this clean in place. Use them on a copy. A formula puts the result in another cell and leaves A2 as it was."},
     {t:"It gives a different result from UPPER", why:"Both make every letter a capital. The difference is where the result goes."},
     {t:"It only works on numbers", why:"It works on text: numbers have no capitals."},
     {t:"There is no difference at all", why:"There is: the menu command overwrites the original, and the formula doesn’t."}]},
   {id:"t3u3-q52", lesson:"t3u3-l6", level:3, q:"Lucía’s member list has names that people typed themselves, carefully, such as `McKenzie`, `van der Berg` and `O'Neill`. A colleague suggests running PROPER on the whole column. What should she do?", options:[
     {t:"Leave those names as typed: PROPER would change some of them wrongly", ok:true, why:"Right. PROPER would give `Mckenzie` and `Van Der Berg`. Names typed carefully by their owners are already right."},
     {t:"Run PROPER, because it always knows how names are written", why:"PROPER follows one simple rule. It doesn’t know family spellings such as McKenzie."},
     {t:"Run UPPER instead, so every name looks the same", why:"That makes them look the same, but it throws away the way people write their own names."},
     {t:"Delete the names with unusual capitals", why:"Unusual isn’t wrong. Deleting real names loses data."}]},
   {id:"t3u3-q53", lesson:"t3u3-l7", level:1, q:"In Excel for Microsoft 365, which formula splits `Kerrow, Mon` in A2 into `Kerrow` and `Mon`?", options:[
     {t:"`=TEXTSPLIT(A2, \", \")`", ok:true, why:"Right. TEXTSPLIT uses the whole `\", \"` as the delimiter, so the second part has no space at the start."},
     {t:"`=VALUE(A2)`", why:"VALUE turns number-like text into a number. `Kerrow, Mon` isn’t a number."},
     {t:"`=SUBSTITUTE(A2, \",\", \"\")`", why:"That removes the comma but leaves one cell: `Kerrow Mon`."},
     {t:"`=TRIM(A2)`", why:"TRIM removes extra spaces. It doesn’t split."}]},
   {id:"t3u3-q54", lesson:"t3u3-l7", level:3, q:"Amara’s survey uses 999 for “not asked” in an Age column. AVERAGE gives 356.3, which can’t be right for adults. What is the best fix?", options:[
     {t:"Turn each 999 into a blank cell in the clean copy, and write the rule in the notes", ok:true, why:"Right. AVERAGE skips blank cells, so only real ages are averaged. The note tells others what 999 meant and what you did."},
     {t:"Turn each 999 into 0", why:"Zero is a real value. It would pull the average down instead of up."},
     {t:"Delete the rows with 999", why:"The rest of each row may be good data. Blank the age instead."},
     {t:"Leave it: 999 is in the raw data, so it must stay", why:"The raw file keeps the 999. The clean copy should show it as missing, with the rule written down."}]},
   {id:"t3u3-q55", lesson:"t3u3-l7", level:2, q:"Before using Data → Text to Columns on column B, why should you insert empty columns to the right of it?", options:[
     {t:"The split parts are written into the columns to the right and overwrite what is there", ok:true, why:"Right. Text to Columns writes over the neighboring columns. Empty columns keep your other data safe."},
     {t:"Text to Columns only works next to an empty column", why:"It runs either way. The risk is that it overwrites data."},
     {t:"Empty columns make the split faster", why:"Speed isn’t the reason. Protecting the data next to it is."},
     {t:"So that leading zeros are kept", why:"Leading zeros are kept by choosing Text as the column type, not by adding columns."}]},
   {id:"t3u3-q56", lesson:"t3u3-l8", level:1, q:"In a text facet, which sort helps you spot rare values, which are often typos?", options:[
     {t:"Sort by count", ok:true, why:"Right. Values with a count of 1 or 2 stand out at one end of the list."},
     {t:"Sort by name", why:"Sorting by name puts spelling variants next to each other, which helps too, but rare values are easiest to see by count."},
     {t:"Sort the grid by row number", why:"That changes the grid, not the facet."},
     {t:"No sort: facets can’t be sorted", why:"Facets can be sorted by name or by count."}]},
   {id:"t3u3-q57", lesson:"t3u3-l8", level:2, q:"In OpenRefine, Hana adds a **text filter** with `ellis` on the town column. What does the grid show?", options:[
     {t:"Only the rows whose town contains the text `ellis`", ok:true, why:"Right. A text filter narrows the rows to those containing the text you type."},
     {t:"Every distinct town with its count", why:"That is what a text facet shows. A filter narrows the rows instead."},
     {t:"The rows whose town does not contain `ellis`", why:"A filter shows the matches, not the others."},
     {t:"Nothing changes until she exports", why:"Filters change which rows match straight away. That is also why they affect exports."}]},
   {id:"t3u3-q58", lesson:"t3u3-l4", level:1, q:"The manual recommends working from the strictest clustering method to the loosest. Which method should you try first?", options:[
     {t:"Key collision with fingerprint", ok:true, why:"Right. Fingerprint is the strictest: it groups only values that differ in capitals, spaces, punctuation, accents or word order."},
     {t:"Nearest neighbor with a large radius", why:"A large radius is loose: it finds many groups, including wrong ones. Use it late, if at all."},
     {t:"PPM", why:"The manual calls PPM a last resort."},
     {t:"n-Gram fingerprint with n = 1", why:"With n = 1 the key is just the set of letters, which is loose. It comes after fingerprint."}]},
   {id:"t3u3-q59", lesson:"t3u3-l9", level:1, q:"In GREL, how do you add the text ` (checked)` to the end of each cell?", options:[
     {t:"`value + \" (checked)\"`", ok:true, why:"Right. GREL joins text with `+`, and the text you type goes in double quotes."},
     {t:"`value & \" (checked)\"`", why:"`&` joins text in spreadsheets. GREL uses `+`."},
     {t:"`value + (checked)`", why:"Text you type must be in double quotes."},
     {t:"`(checked).value`", why:"An expression starts from `value`, and typed text needs quotes."}]},
   {id:"t3u3-q60", lesson:"t3u3-l9", level:2, q:"In the Transform window, **On error** is set to **keep original**. What happens to a cell where the expression fails?", options:[
     {t:"It stays exactly as it was", ok:true, why:"Right. The failed cell keeps its old value, so nothing is wiped. You can find such cells afterwards with a facet."},
     {t:"It becomes empty", why:"That is a different setting. With keep original, the old value stays."},
     {t:"The whole transform is cancelled", why:"The other cells are still transformed. Only the failed cell keeps its old value."},
     {t:"It shows the word error", why:"Another setting stores the error. Keep original leaves the cell unchanged."}]},
   {id:"t3u3-q61", lesson:"t3u3-l5", level:2, q:"In a shift sheet, one row is one shift. Which key should Remove duplicates use, so that only true duplicates are removed?", options:[
     {t:"Name plus date plus shift", ok:true, why:"Right. One shift is one person on one date at one time. Only rows that match on all three are true duplicates."},
     {t:"Name only", why:"That would delete every second and later shift of each volunteer: real repeats, not duplicates."},
     {t:"Date only", why:"Many people work on the same date. That would delete almost everyone."},
     {t:"Shift only (morning or afternoon)", why:"Every morning shift would count as a duplicate of every other morning shift."}]},
   {id:"t3u3-q62", lesson:"t3u3-l10", level:3, q:"Mei’s log says the hours total was 512 before cleaning and 498 after a step that only merged town spellings. What should she do?", options:[
     {t:"Look for the problem: a spelling fix should change no totals", ok:true, why:"Right. Merging town spellings changes town cells, not hours. A total that moves means a step did more than planned. Undo it, or check the history."},
     {t:"Nothing: totals often change a little during cleaning", why:"Totals change only for reasons you can explain, such as removed duplicates. A spelling fix isn’t one."},
     {t:"Update the log to say 498 and carry on", why:"Writing down a wrong number doesn’t fix it. Find out why it changed first."},
     {t:"Start again with a different tool", why:"The tool isn’t the problem. The before-and-after check shows where to look."}]}
  ]
});

/* Track 2 · Unit 4 · First steps in JavaScript */
ICA.addUnit({
  id:"t2u4", track:"t2", n:4, title:"First steps in JavaScript", icon:"⚡",
  blurb:"JavaScript is the language that makes web pages respond. You write it yourself from the first lesson, in the Web Lab on a phone or in a browser on a computer. You learn how it stores values, works with text and numbers, makes decisions and repeats work. Then functions and objects keep your code tidy, and you change a page when someone taps a button. All along, you practice a calm way of reading error messages.",
  goals:[
    "Explain what JavaScript does on a web page, write a script with `console.log`, and read an error message without panic",
    "Store text, numbers and true-or-false values in well-named `const` and `let` variables, and predict surprises such as `0.1 + 0.2` and `\"5\" + 1`",
    "Make decisions with `===`, `if`/`else` and `&&`, `||`, `!`, and repeat work over arrays with `for...of`, `for` and `while` loops without getting stuck",
    "Write functions that take parameters and return values, and organize data as objects and arrays of objects",
    "Find elements, change text safely with `textContent`, switch classes, respond to clicks and read inputs, then debug with `console.log`"
  ],
  read:[
    {book:"mdn", where:"Dynamic scripting with JavaScript → What is JavaScript?, A first splash into JavaScript, What went wrong? Troubleshooting JavaScript, Storing the information you need — Variables, Basic math in JavaScript — numbers and operators, Handling text — strings in JavaScript, Arrays, Making decisions in your code — conditionals, Looping code, Functions — reusable blocks of code, Function return values, JavaScript object basics, Introduction to events, DOM scripting introduction, JavaScript debugging and error handling", note:"MDN’s own beginner course. Each lesson below names the pages that match it; the module also has small “Test your skills” exercises."},
    {book:"ejs", where:"Introduction; Chapter 1, “Values, Types, and Operators”; Chapter 2, “Program Structure”; Chapter 3, “Functions”; Chapter 4, “Data Structures: Objects and Arrays”; Chapter 14, “The Document Object Model”; Chapter 15, “Handling Events”", note:"Faster and deeper than these lessons. Read the first sections of each chapter; skip anything that feels too far ahead and come back later."}
  ],
  lessons:[
  /* ===================== LESSON 1 · Meet JavaScript ===================== */
  {id:"t2u4-l1", title:"Meet JavaScript: your first lines", minutes:60,
   hook:{q:"A page has fully loaded on your phone. You switch off Wi-Fi and mobile data, then tap a button that opens the page’s menu. What usually happens?", options:["Nothing: the website’s server runs the button’s code, so it needs a connection","The menu opens: the code came with the page and runs in your browser, on your phone","The menu opens only if the phone has Java installed","It depends on whether you’re using a phone or a computer"], answer:1, reveal:"Usually the menu opens. The JavaScript for that button was downloaded with the page, and your own browser runs it on your own device. It would only fail if the button needed to fetch something new from the internet. In this lesson you write your first JavaScript and see your browser run it."},
   goals:[
     "Say what JavaScript adds to HTML and CSS, and where it runs",
     "Put a script in a page with `<script>` and show messages with `console.log`",
     "Read a short script as statements that run from top to bottom",
     "Write comments, and switch a line off with `//`"
   ],
   learn:[
    {h:"The third layer of a web page", body:[
      {lead:"HTML says what is on a page, CSS says how it looks, and JavaScript says what it does."},
      "**Time for this lesson:** about 15 minutes of reading and about 45 minutes of practice. The practice is four short **Your turn** tasks, the Try questions, the check questions and one Apply task. Everything **works on a phone**.",
      "Think of a café’s web page. The HTML holds the content: the menu items, the prices, the opening hours. The CSS decides the colors, fonts and layout. Neither of them can **react**. They can’t show today’s specials when someone taps a button, add up an order, or say that the café opens in 25 minutes. That is JavaScript’s job.",
      {table:[
        ["Layer","Its job","On the café page"],
        ["HTML","Structure and content","The headings, the menu list, the order form"],
        ["CSS","Presentation","Warm colors, two columns on wide screens"],
        ["JavaScript","Behavior","Show specials on a tap, total an order, check a form before it is sent"]
      ]},
      "[[javascript|JavaScript]] is a **[[programming-language|programming language]]**: a precise way of writing instructions that a computer follows. A small piece of JavaScript is often called a **script**. Every browser has a part called a **JavaScript engine**, which reads a script and runs it.",
      "This is the answer to the **Guess first** question at the start of the lesson: a page’s JavaScript runs **on your device**, inside your browser. It is not run on the website’s computer. The script arrives with the page, like the HTML and CSS do. That is why a page can still respond after the connection drops.",
      {key:"JavaScript is not Java. They are different languages with different rules. Only the names are similar: in 1995 the name was chosen to ride on Java’s popularity."},
      "The official rules of the language are called **[[ecmascript|ECMAScript]]**. They are updated every year, and browsers follow them. A big update in 2015 added much of what this unit teaches, such as `let`, `const` and template literals. So old tutorials sometimes show older ways of doing things."
    ]},
    {h:"Your first script", body:[
      "In a web page, JavaScript goes inside a **`<script>` element**: an opening tag `<script>`, the JavaScript, and a closing tag `<\/script>`. Everything between the two tags is JavaScript, not HTML.",
      "Your first instruction is `console.log(…)`. It writes a message to the **[[console|Console]]**. The Console is a place for messages meant for the person who writes the code, not for visitors. Visitors never see it.",
      {code:'console.log("Hello from JavaScript");', lang:"js", label:"One line of JavaScript"},
      {ol:[
        "`console.log` is the name of a command that is built into every browser. It is all lower case.",
        "The round brackets `( )` hold what to show.",
        "The double quotes `\" \"` mark a piece of text. A piece of text in quotes is called a **[[string]]**. The quotes are not shown; only the text between them is.",
        "The semicolon `;` ends the instruction, like a period ends a sentence."
      ]},
      {h:"Where you’ll see the Console on a phone"},
      "On a computer, the Console is part of the browser’s [[devtools|developer tools]] (Lesson 2 shows how to open it). Phone browsers have no Console, so this unit uses the **Web Lab** in this app. In the Lab, you write a page with a `<script>` element, press **Check**, and the Lab shows what the script wrote under **Console output**.",
      "Your scratch page for the whole unit is the Web Lab challenge **Your first page**. Its task is a page for a community garden: a heading that says **Green Corner Garden** and a paragraph under it. If you keep those two lines at the top, **Check** always shows a ✓, and you can ignore the ticks. The part you want is **Console output**, under the ticks.",
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      {code:'<h1>Green Corner Garden</h1>\n<p>We grow vegetables together every weekend.</p>', lang:"html", label:"Step 2: copy these two lines", weblab:"wl-first-page"},
      {code:'<script>\nconsole.log("Hello from JavaScript");\n<\/script>', lang:"html", label:"Step 3: type these three lines"},
      {ol:[
        "Open **Your first page** (the **Try in Web Lab** link above). Tap **Start again**. Now only the first line is left: a note that starts with `<!--`.",
        "Tap at the end of that line and start a new line. Paste the heading and the paragraph (the **Copy** button on Step 2), or type them.",
        "Under them, **type** the three lines of Step 3 yourself. Use the Lab’s keys for `<`, `/`, `\"`, `(`, `)` and `;`.",
        "Press **Check**. You should see **✓ It works!** and four green ticks.",
        "Scroll down past the ticks. Under **Console output** you should see one line: `Hello from JavaScript`."
      ]},
      "Now change the words between the quotes to a message of your own, for example `Hi, I’m learning JavaScript`. Press **Check** again. Your new message should appear under **Console output**.",
      {tip:"**How the Lab shows Console output.** It appears only after you press **Check**, and it shows only the **last six lines**. So in each Your turn, log six lines or fewer."},
      {fig:'<svg viewBox="0 0 340 344"><defs><marker id="t2u4a7" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><text x="10" y="18">1. The page you write</text><rect class="d-panel" x="10" y="28" width="320" height="122" rx="6" stroke-width="1.5"/><text class="s mono" x="22" y="50">&lt;h1&gt;Green Corner Garden&lt;/h1&gt;</text><text class="s mono" x="22" y="70">&lt;p&gt;We grow vegetables…&lt;/p&gt;</text><rect class="d-gold" x="18" y="80" width="304" height="62" rx="4" stroke-width="1.5"/><text class="s mono" x="28" y="99">&lt;script&gt;</text><text class="s mono" x="28" y="116">console.log("Hello");</text><text class="s mono" x="28" y="133">&lt;/script&gt;</text><path class="d-ink" d="M170,150 L170,182" stroke-width="2" marker-end="url(#t2u4a7)"/><text x="10" y="204">2. The browser’s JavaScript engine</text><rect class="d-lup" x="10" y="214" width="320" height="46" rx="6" stroke-width="2"/><text x="170" y="234" text-anchor="middle">runs each line, top to bottom,</text><text x="170" y="252" text-anchor="middle">on your own phone or computer</text><path class="d-ink" d="M170,260 L170,280" stroke-width="2" marker-end="url(#t2u4a7)"/><text x="10" y="300">3. Console output</text><rect class="d-inkf" x="10" y="308" width="320" height="30" rx="6"/><text class="d-panel mono" x="22" y="328" stroke-width="0">Hello</text></svg>', alt:"Three steps from top to bottom. 1, the page you write: a heading Green Corner Garden, a paragraph, and a highlighted script element containing console.log(\"Hello\"). An arrow leads to 2, the browser’s JavaScript engine, which runs each line, top to bottom, on your own phone or computer. An arrow leads to 3, Console output, a dark strip showing Hello.", cap:"You write the script inside the page. Your browser runs it on your device, and `console.log` messages appear in the Console."}
    ]},
    {h:"Statements run from top to bottom", body:[
      "A script is a list of instructions called **[[js-statement|statements]]**. The engine runs them **one after another, from top to bottom**. Each statement usually has its own line and ends with a semicolon.",
      {code:'console.log("Good morning");\nconsole.log(7 * 6);\nconsole.log("7 * 6");\nconsole.log("Done");', lang:"js", label:"Four statements"},
      {ex:"Good morning\n42\n7 * 6\nDone", label:"Console output", mono:true},
      {ol:[
        "Line 1 logs the text **Good morning**.",
        "Line 2 has no quotes, so JavaScript treats `7 * 6` as a calculation. The star `*` means multiply. The answer, 42, is logged.",
        "Line 3 has quotes, so `7 * 6` is just text. It is logged exactly as written.",
        "Line 4 logs **Done**. The lines always appear in the order of the statements."
      ]},
      "Plain numbers need no quotes. Besides `*`, you can use `+` (add), `-` (subtract) and `/` (divide). Lesson 5 covers numbers in detail.",
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "Predict what each line shows, then try it. In **Your first page**, delete the line between `<script>` and `<\/script>`, and type these four lines there instead:",
      {code:'console.log("Minutes in a day:");\nconsole.log(24 * 60);\nconsole.log("24 * 60");\nconsole.log(100 / 4);', lang:"js", label:"Predict, then type this", weblab:"wl-first-page"},
      "Press **Check**. You should see four lines under **Console output**: `Minutes in a day:`, then `1440`, then `24 * 60`, then `25`. On most phone keyboards, `*` is on the first page of symbols (tap **?123** or **!#1**).",
      {h:"JavaScript is case-sensitive"},
      "**Case-sensitive** means that capital and small letters count as different. `console.log` works. `Console.log` and `console.Log` don’t, because they are different names, and JavaScript knows no command with those names. When JavaScript meets a line it can’t run, it **stops**. The lines after it never run.",
      {h:"Your turn 3 · works on a phone · about 3 minutes"},
      {ol:[
        "In your four lines from Your turn 2, change line 3 to start with a capital C: `Console.log(\"24 * 60\");`",
        "Press **Check**. Under **Console output** you should now see only two lines, `Minutes in a day:` and `1440`. Line 3 stopped the script, so line 4 never ran.",
        "Change the capital C back to a small c and press **Check** again. All four lines are back."
      ]},
      "The browser also wrote an **error message** about line 3, but **Your first page** doesn’t show error messages. Lesson 2 shows where to read them.",
      {tip:"**Semicolons.** JavaScript can often add a missing semicolon for you, but its rules for this have surprising corners. Ending each statement with `;` yourself is the safe habit, and MDN’s examples do the same."}
    ]},
    {h:"Comments: notes for people", body:[
      "A **[[js-comment|comment]]** is a note for people. JavaScript skips it. There are two kinds:",
      {list:[
        "`//` starts a comment that runs to the end of that line.",
        "`/*` starts a comment that runs until `*/`. It can cover several lines."
      ]},
      {code:'// Opening hours for the garden page\nconsole.log("Open Saturday");\n// console.log("Open Sunday");\nconsole.log("9 to 5"); // the same hours both days\n/* A longer note\n   can cover several lines */', lang:"js", label:"Comments"},
      {ex:"Open Saturday\n9 to 5", label:"Console output", mono:true},
      "Line 3 is a statement with `//` in front of it, so it doesn’t run. This is called **commenting out** a line. It is handy when you test: you can switch a line off without deleting it. Line 4 shows that a comment can also follow code on the same line. The statement before the `//` still runs.",
      "Use comments to explain **why** you did something, not to repeat what the code clearly says.",
      {tip:"Inside quotes, `//` is just text. `console.log(\"https://example.com\");` logs the whole address. It doesn’t start a comment."},
      {h:"Your turn 4 · works on a phone · about 4 minutes"},
      "In **Your first page**, replace the lines between `<script>` and `<\/script>` with the five lines below. Type the `//` with the Lab’s `/` key, twice.",
      {code:'// My first script\nconsole.log("Line A");\nconsole.log("Line B");\nconsole.log("Line C");\nconsole.log("Visit https://example.com");', lang:"js", label:"Type this", weblab:"wl-first-page"},
      {ol:[
        "Press **Check**. You should see four lines: `Line A`, `Line B`, `Line C` and `Visit https://example.com`. The comment on line 1 shows nothing.",
        "Now comment out line 3: put `//` at the very start of `console.log(\"Line B\");`.",
        "Press **Check**. You should see `Line A`, `Line C` and the address. **Line B** is gone."
      ]}
    ]},
    {h:"When nothing appears", body:[
      "Sooner or later, you’ll press **Check** and see no Console output at all, or less than you expected. That is normal, and it is not your phone’s fault. It means JavaScript met something it couldn’t run.",
      {table:[
        ["What you see","Look for"],
        ["No **Console output** at all","A missing quote or bracket, curly quotes (“ ”) instead of straight ones (\" \"), or a missing `<\/script>`"],
        ["Some lines, then nothing","The first line that didn’t appear: a spelling or capital-letter mistake, such as `Console.log`"],
        ["**Not quite yet**, with empty boxes","The heading or paragraph above the script changed. Copy them again from Your turn 1"]
      ]},
      "Look at one line at a time. Compare each quote, bracket and semicolon with the lesson. Lesson 2 then shows you how to read JavaScript’s own error messages, which point to the exact line."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“JavaScript is a simpler Java.”** They are separate languages with different rules. Only the names are similar.",
        "**“JavaScript runs on the website’s server.”** A page’s JavaScript runs in your browser, on your device. Some sites also run JavaScript on their servers, but that is separate code.",
        "**“Visitors see `console.log` messages.”** They don’t. The Console is for the person who writes the code.",
        "**“`console.log(\"2 + 2\")` shows 4.”** The quotes make it text, so it shows `2 + 2`. Without quotes, `console.log(2 + 2)` shows 4.",
        "**“A comment is a kind of error.”** JavaScript skips comments on purpose. They are notes for people."
      ]}
    ]}
   ],
   try:[
    {id:"t2u4-l1-x1", type:"sort", after:0, q:"Amara is building a page for her family’s bakery. Which layer does each job belong to?", buckets:["HTML","CSS","JavaScript"], items:[
      {t:"The list of breads and their prices", b:0, why:"That’s content, so it belongs in the HTML (for example a list or a table)."},
      {t:"Prices shown in a warm brown color", b:1, why:"Color is presentation, which is CSS’s job."},
      {t:"Show “Fresh out of the oven!” when someone taps a loaf", b:2, why:"Reacting to a tap is behavior, which needs JavaScript."},
      {t:"A heading for each section of the menu", b:0, why:"Headings are structure: `<h2>` elements in the HTML."},
      {t:"Count down the minutes until the bakery opens", b:2, why:"The page has to calculate and update itself as time passes, which takes JavaScript."},
      {t:"Two columns on wide screens, one on phones", b:1, why:"Layout that adapts to the screen is CSS (flexbox or grid with a media query)."}
    ]},
    {id:"t2u4-l1-x7", type:"mcq", after:0, q:"Tomás’s friend says: “JavaScript is just the lightweight version of Java for websites.” What’s the accurate reply?", options:[
      {t:"They’re separate languages; the name was a marketing choice", ok:true, why:"Right. JavaScript was named in 1995 to ride on Java’s popularity. The languages are designed differently and run in different ways."},
      {t:"True: JavaScript is Java with fewer features", why:"JavaScript isn’t a subset of Java. Code written for one doesn’t run in the other."},
      {t:"True, but only in older browsers", why:"At no point has JavaScript been a version of Java. Browsers once had a separate Java plug-in, which is now gone."},
      {t:"JavaScript is the old name for ECMAScript, which is Java’s web edition", why:"ECMAScript is the official standard **for JavaScript**, published by Ecma International. It has nothing to do with Java."}
    ]},
    {id:"t2u4-l1-x9", type:"mcq", q:"Hana types two lines in her script:\n\n`console.log(\"3 + 4\");`\n`console.log(3 + 4);`\n\nWhat does **Console output** show?", after:2, options:[
      {t:"`3 + 4`, then `7`", ok:true, why:"Right. The first line has quotes, so `3 + 4` is text and is shown as written. The second has no quotes, so JavaScript works out the sum and shows 7."},
      {t:"`7`, then `7`", why:"The quotes in the first line make `3 + 4` a piece of text (a string). Text is shown exactly as written, not worked out."},
      {t:"`3 + 4`, then `3 + 4`", why:"The second line has no quotes, so JavaScript treats `3 + 4` as a calculation and shows 7."},
      {t:"`7`, then `3 + 4`", why:"The lines run from top to bottom, and the first one is the text in quotes. So `3 + 4` comes first, then 7."}
    ]},
    {id:"t2u4-l1-x10", type:"number", q:"How many lines appear under **Console output** when this script runs?\n\n`// Garden jobs`\n`console.log(\"Water the beans\");`\n`// console.log(\"Weed the path\");`\n`console.log(\"Pick tomatoes\"); // before noon`\n`console.log(\"Done\");`", after:3, answer:3, tol:0, unit:"lines", why:"Line 1 is a comment and line 3 is commented out, so neither shows anything. Line 4 runs: the comment comes after the statement. So three lines appear: **Water the beans**, **Pick tomatoes** and **Done**.", wrongs:[
      {v:2, tol:0, why:"Line 4 still runs. A `//` after a statement only hides the rest of that line, not the statement before it."},
      {v:4, tol:0, why:"Line 3 starts with `//`, so the whole line is a comment and doesn’t run."},
      {v:5, tol:0, why:"Comments never show in the Console. Lines 1 and 3 are comments."}
    ]},
    {id:"t2u4-l1-x4", type:"spot", after:3, q:"Tap every part of this script that JavaScript **ignores** when it runs.", ask:"ignored when it runs", mono:true, parts:[
      {t:"// Greet the visitor", flag:true, why:"A line comment: everything from `//` to the end of the line is skipped."}, "\n", {t:"console.log(\"Hi there\");", flag:false, why:"A normal statement. It runs and logs Hi there."}, "\n", {t:"/* console.log(\"Old greeting\"); */", flag:true, why:"This statement is inside `/* … */`, so it’s commented out and never runs. A handy way to switch a line off."}, "\n", {t:"console.log(\"Visit https://example.com\");", flag:false, why:"The `//` is inside quotes, so it’s just part of the text. This line runs and logs the whole address."}, "\n", {t:"console.log(2 + 3);", flag:false, why:"A normal statement: it runs and logs 5."}, " ", {t:"// shows 5", flag:true, why:"A comment can follow code on the same line. Everything from `//` onwards is skipped; the statement before it still runs."}
    ]}
   ],
   apply:{intro:"Write a short script of your own and check every line of its output. It works in the Web Lab on a phone.", tasks:[
     {t:"A script about your day (works on a phone, about 10 minutes)", how:[
       "Open **Your first page**. Keep the heading and paragraph at the top, and the `<script>` and `<\/script>` lines.",
       "Between them, write a comment on the first line that says what the script is for.",
       "Write a `console.log` line with a short sentence about your day, in quotes.",
       "Write a `console.log` line that calculates something real, without quotes. For example, the hours in a week, `24 * 7` (168), or the minutes of a 45-minute walk done 4 times, `45 * 4` (180).",
       "Write one more `console.log` line, then comment it out with `//`.",
       "Press **Check**. You should see two lines: your sentence and the number. If you see less, use the table in **When nothing appears**."
     ], write:"Paste your script and its Console output."}
   ], proof:"A script with a comment, a sentence and a calculation, and Console output that shows exactly two lines."},
   read:[
     {book:"mdn", where:"Dynamic scripting with JavaScript → What is JavaScript? (the sections on what JavaScript is, adding JavaScript to a page, and comments)"},
     {book:"ejs", where:"Introduction (including “On programming” and “What is JavaScript?”)"}
   ]
  },
  /* ===================== LESSON 2 · Reading error messages ===================== */
  {id:"t2u4-l6", title:"Reading error messages", minutes:65,
   hook:{q:"A script has three lines. Line 1 logs `A`. Line 2 uses a name that was never created (a typo). Line 3 logs `C`. What appears in the Console?", options:["Nothing at all","`A`, then an error message","`A`, an error message, then `C`","`A` and `C`, with a warning about line 2"], answer:1, reveal:"`A` appears, then an error message about line 2, and `C` never appears. JavaScript ran line 1, met a problem on line 2 and stopped there. Some mistakes stop a script before even line 1 runs. In this lesson you make both kinds on purpose, and learn to read what JavaScript says about them."},
   goals:[
     "Open a page that shows JavaScript’s error messages, on a phone or a computer",
     "Read an error’s three parts: its type, its message and its line",
     "Tell a syntax error (nothing runs) from a runtime error (earlier lines ran)",
     "Fix mistakes with a calm routine, one error at a time"
   ],
   learn:[
    {h:"Where to read error messages", body:[
      {lead:"An error message is JavaScript telling you where it got confused and why. Every programmer sees them all day."},
      "**Time for this lesson:** about 15 minutes of reading and about 50 minutes of practice. Your turns 1 to 3 and the Apply task **work on a phone**. Your turn 4 **needs a computer** and is optional on a phone.",
      "In Lesson 1, a capital C made the script stop, but **Your first page** showed no message about it. That page shows Console output only. To read error messages on a phone, use a second Web Lab page that has a box for JavaScript alone.",
      "This unit borrows the challenge **Read what someone types** for this. Lesson 11 uses it for its real task. Until then, it is your **error page**. It works like this:",
      {list:[
        "Its **JavaScript** tab is a box for JavaScript only. You don’t need `<script>` tags there.",
        "When you press **Check**, it shows **JavaScript stopped with an error**, the line number, JavaScript’s own message and a short explanation in plain words. It also shows **Console output**.",
        "It will always say **Not quite yet**, with white boxes (⬜) instead of green ticks. Its Preview also shows a name box and a **Greet me** button. All of these belong to the challenge’s real task, which you do in Lesson 11. Ignore them for now."
      ]},
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      {code:'console.log("Start");\nconsole.log(visitorCount);\nconsole.log("End");', lang:"js", label:"Type this on the error page", weblab:"wl-js-input"},
      {ol:[
        "Open **Read what someone types** (the **Try in Web Lab** link above). The **JavaScript** tab is open and empty.",
        "Type the three lines. Line 2 has no quotes on purpose: `visitorCount` is a name, and nothing has that name.",
        "Press **Check**. Scroll past **Not quite yet** to **JavaScript stopped with an error**."
      ]},
      {ex:"JavaScript · line 2\nReferenceError: visitorCount is not defined", label:"What the error page shows", mono:true},
      "Under it, **Console output** shows one line: `Start`. Line 1 ran. Line 2 stopped the script, so `End` never appeared."
    ]},
    {h:"The three parts of an error", body:[
      "Every JavaScript error message has the same three parts. Read them in this order:",
      {ol:[
        "**The place**: line 2. Look at that line first, and then at the line before it.",
        "**The type**: `ReferenceError`, the kind of problem. A ReferenceError means you used a name JavaScript doesn’t know. Often it is a typo, or something you forgot to create.",
        "**The message**: `visitorCount is not defined`, the details in words."
      ]},
      "On a computer, the browser’s Console shows the same error with a little more detail:",
      {ex:"Uncaught ReferenceError: visitorCount is not defined\n    at script.js:2:13", label:"What Chrome shows", mono:true},
      "`script.js:2:13` means: the file `script.js`, line 2, character 13. **Uncaught** only means that no code was set up to catch the error. You can ignore it.",
      {fig:'<svg viewBox="0 0 340 338"><text x="10" y="18">In the Web Lab’s error page</text><rect class="d-rose" x="10" y="28" width="320" height="82" rx="6" stroke-width="1.5"/><text x="22" y="50">JavaScript · line 2</text><text x="300" y="50" text-anchor="middle">①</text><text class="s mono" x="22" y="74">ReferenceError:</text><text x="300" y="74" text-anchor="middle">②</text><text class="s mono" x="22" y="96">visitorCount is not defined</text><text x="300" y="96" text-anchor="middle">③</text><rect class="d-gold" x="10" y="124" width="110" height="28" rx="5" stroke-width="1.5"/><text x="65" y="143" text-anchor="middle">① place</text><text class="s" x="130" y="143">which line to look at</text><rect class="d-lup" x="10" y="160" width="110" height="28" rx="5" stroke-width="1.5"/><text x="65" y="179" text-anchor="middle">② type</text><text class="s" x="130" y="179">what kind of problem</text><rect class="d-sage" x="10" y="196" width="110" height="28" rx="5" stroke-width="1.5"/><text x="65" y="215" text-anchor="middle">③ message</text><text class="s" x="130" y="215">the details, in words</text><text x="10" y="252">In a computer browser’s Console</text><rect class="d-panel" x="10" y="262" width="320" height="70" rx="6" stroke-width="1.5"/><text class="s mono" x="22" y="282">Uncaught ReferenceError: ②</text><text class="s mono" x="22" y="302">visitorCount is not defined ③</text><text class="s mono" x="22" y="322">at script.js:2:13 ①</text></svg>', alt:"Top: the Web Lab’s error page shows JavaScript · line 2, marked 1, then ReferenceError, marked 2, then visitorCount is not defined, marked 3. A key explains: 1, place, which line to look at; 2, type, what kind of problem; 3, message, the details in words. Bottom: a computer browser’s Console shows the same three parts in another order: Uncaught ReferenceError (2), visitorCount is not defined (3), at script.js:2:13 (1).", cap:"The Lab and a computer’s Console show the same three parts. Read the place, the type, then the message."},
      "The wording can differ a little between browsers. Chrome, Edge and the Web Lab use the same words. Firefox and Safari say some things differently, but they give the same type and the same line."
    ]},
    {h:"Two kinds of error", body:[
      "Your turn 1 was a **[[runtime-error|runtime error]]**. The code followed the grammar of the language, but something went wrong **while it ran**. The lines before it had already run.",
      "A **[[syntax-error|syntax error]]** is different. It means the code breaks the grammar of the language, for example with a missing bracket. The engine reads the whole script before it runs any of it. So with a syntax error, **nothing in the script runs**, not even the lines before the mistake.",
      {h:"Your turn 2 · works on a phone · about 4 minutes"},
      {ol:[
        "On your error page, change line 2 to `console.log(\"Middle\";`: the text Middle in quotes, but with **no closing bracket** `)`.",
        "Press **Check**. You should see the error below, and **no Console output at all**. Even line 1 didn’t run.",
        "Add the missing `)` before the semicolon and press **Check** again. The error is gone, and Console output shows `Start`, `Middle` and `End`."
      ]},
      {ex:"JavaScript · line 2\nSyntaxError: missing ) after argument list", label:"What the error page shows", mono:true},
      "The three types you’ll meet most often:",
      {table:[
        ["Error type","Usually means","Check first"],
        ["SyntaxError","The code breaks the grammar; nothing in the script ran","Brackets, quotes and commas on that line and the line before"],
        ["ReferenceError","A name that doesn’t exist","Spelling and capitals. Was it created?"],
        ["TypeError","A value was used in a way that doesn’t work for it","The name before the dot, and its capitals"]
      ]},
      "For example, `Console.log(\"Ready\");` with a capital C gives `ReferenceError: Console is not defined`: there is nothing called `Console`. But `console.Log(\"Ready\");` gives `TypeError: console.Log is not a function`. The `console` part exists, but it has no command called `Log`. You meet TypeErrors properly from Lesson 3 on.",
      {tip:"A quote that is never closed, or a curly quote (“ ”) from a notes app, gives `SyntaxError: Invalid or unexpected token`. A token is one word or symbol of code. The error page also warns you about curly quotes."}
    ]},
    {h:"A calm routine", body:[
      {key:"Read the place, the type and the message. Look at that line and the line before it. Fix the first error first, then check again. Later errors are often caused by the first one."},
      "When a script has several mistakes, JavaScript reports only one at a time. A syntax error is always reported first, because the engine finds it before it runs anything. Fix it, check again, and the next error appears, if there is one.",
      {h:"Your turn 3 · works on a phone · about 6 minutes"},
      "This shopping list has **two** mistakes. Type it on your error page exactly as shown, mistakes included. Delete your old lines first.",
      {code:'console.log("Shopping list");\nconsole.log("Bread");\nconsol.log("Milk");\nconsole.log("Eggs";', lang:"js", label:"Type this (two mistakes on purpose)", weblab:"wl-js-input"},
      {ol:[
        "Press **Check**. Which line does the error point to? Which type is it? Is there any Console output?",
        "Fix that line and press **Check** again. A different error appears. Read its line and type, and fix it too.",
        "Press **Check** a third time. There should be no error, and Console output should show all four lines."
      ]},
      {h:"Answers to Your turn 3"},
      {table:[
        ["Check","What you see","Why"],
        ["First","Line 4, `SyntaxError: missing ) after argument list`, no Console output","The missing `)` breaks the grammar, so nothing runs, not even line 1"],
        ["Second","Line 3, `ReferenceError: consol is not defined`, Console output `Shopping list` and `Bread`","Now the script runs, and stops at the misspelled `consol`"],
        ["Third","No error; `Shopping list`, `Bread`, `Milk`, `Eggs`","Both mistakes are fixed"]
      ]},
      "Notice that line 3’s mistake was there all the time. JavaScript could only report it once line 4’s grammar was fixed. That is why you fix the first reported error, check again, and don’t panic when a new error appears."
    ]},
    {h:"On a computer: the Console and a script file", body:[
      "On a computer, you can see the real Console. It shows every line (the Lab shows only the last six), and it shows every error message too.",
      {table:[
        ["Device and browser","How to open the Console"],
        ["Windows 10 or 11, ChromeOS or Linux: Chrome or Edge","[[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:J]]"],
        ["Windows 10 or 11: Firefox","[[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:K]]"],
        ["Any of these browsers","[[kbd:F12]], then the **Console** tab"],
        ["Mac: Chrome or Edge","[[kbd:Cmd]] + [[kbd:Option]] + [[kbd:J]]"],
        ["Safari on a Mac","First turn on **Safari → Settings → Advanced → Show features for web developers**. Then choose **Develop → Show Web Inspector** and the **Console** tab"]
      ]},
      "You can type one line of JavaScript after the `>` sign and press [[kbd:Enter]]. Type `2 + 2` and the Console answers `4`. Type `console.log(\"Hello\")` and it shows `Hello`, then a gray `undefined`. That `undefined` is not an error: the Console always shows the result of the line you typed, and `console.log` gives back nothing. Lesson 3 explains `undefined`.",
      {warn:"Never paste code into the Console because someone asked you to. Scammers use “paste this to unlock a feature” to take over accounts: code in the Console runs with your login on that site. Chrome and Firefox show a warning when someone who rarely uses the Console tries to paste there. Type only code you understand."},
      "For anything longer than one line, put the JavaScript in a **file** and attach it to a page. A file ending in `.js` holds JavaScript only, like your error page’s box. One line in the HTML points to it:",
      {code:'<!doctype html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n  <title>JavaScript practice</title>\n  <script src="script.js" defer><\/script>\n</head>\n<body>\n  <h1>JavaScript practice</h1>\n  <p>Open the Console to see the output.</p>\n</body>\n</html>', lang:"html", label:"index.html"},
      {code:'console.log("script.js ran");\nconsole.log(24 * 60);', lang:"js", label:"script.js"},
      {list:[
        "`src=\"script.js\"` tells the browser which file to load, like `src` on an image. The file is in the same folder as `index.html`.",
        "`defer` means “run this file only after the whole page has been read”. It matters once a script changes the page; Lesson 10 shows why."
      ]},
      {h:"Your turn 4 · needs a computer (Windows 10 or 11) · about 15 minutes · optional on a phone"},
      {ol:[
        "Make a folder called `js-practice`. Open **Notepad** and type the HTML above. Choose **File → Save as**, set **Save as type** to **All files**, and save it in the folder as `index.html`. (Without **All files**, Notepad adds `.txt` to the name.)",
        "Start a new Notepad file, type the two lines of `script.js`, and save it the same way as `script.js`.",
        "Double-click `index.html`. It opens in your browser. Press [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:J]] (Chrome or Edge). The Console should show `script.js ran` and `1440`.",
        "In `script.js`, change `console` to `consol` on line 2, save, and reload the page with [[kbd:F5]]. The Console now shows `script.js ran` and a red `ReferenceError` that names `script.js:2`. Put the `e` back, save and reload."
      ]},
      "From now on, on a computer you can do every **Your turn** in `script.js` instead of the Lab. Type the lines, save, press [[kbd:F5]] and read the Console. Leave out the `<script>` tags, because `script.js` holds JavaScript only. Apply tasks with a **computer** tab use this folder.",
      {tip:"On a school or work Chromebook, the administrator can switch developer tools off. If the shortcut does nothing, keep using the Web Lab."}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“An error means I broke something.”** Errors in your own page can’t harm your device. Read the message, fix the line, check again.",
        "**“The line number is always where the mistake is.”** Usually it is, but look at the line before it too. A missing bracket at the end of one line may be reported on the next.",
        "**“If line 1 didn’t run, line 1 is wrong.”** With a syntax error anywhere, nothing runs, including line 1. Find the reported line.",
        "**“A new error after a fix means I made it worse.”** Usually the opposite: JavaScript can now get further and report the next problem.",
        "**“`undefined` in the Console is an error.”** After `console.log(…)`, it only shows that the line gave back no value."
      ]}
    ]}
   ],
   try:[
    {id:"t2u4-l1-x6", type:"mcq", after:2, q:"Priya’s script has three lines: line 1 logs `A`, line 2 contains a ReferenceError, line 3 logs `C`. The rest of the code is valid. What appears in the Console?", options:[
      {t:"`A`, then the ReferenceError. `C` never appears", ok:true, why:"Right. Statements run top to bottom. Line 1 runs; line 2 throws a runtime error, which stops the script; line 3 is never reached."},
      {t:"Only the ReferenceError, because errors stop the whole script before it starts", why:"That’s how a **syntax** error behaves. A ReferenceError is a runtime error: it only happens when line 2 actually runs, so line 1 has already logged `A`."},
      {t:"`A`, the error, then `C`", why:"An uncaught error stops the script at that line, so line 3 never runs."},
      {t:"`A` and `C`; the browser skips the broken line", why:"Browsers skip CSS they don’t understand, but JavaScript stops at an uncaught error."}
    ]},
    {id:"t2u4-l6-x1", type:"sort", q:"For each error message, did any lines of the script run before it?", buckets:["Nothing ran","Lines before it ran"], after:2, items:[
      {t:"`SyntaxError: missing ) after argument list`", b:0, why:"A SyntaxError means the grammar is broken. The engine finds it before running anything, so no line runs."},
      {t:"`ReferenceError: totl is not defined`", b:1, why:"A ReferenceError happens while the script runs, when it reaches the unknown name. The lines before it have run."},
      {t:"`SyntaxError: Invalid or unexpected token`", b:0, why:"Another SyntaxError, often a quote that is never closed or a curly quote. Nothing runs."},
      {t:"`TypeError: console.Log is not a function`", b:1, why:"A TypeError happens while the script runs, so the lines before it have run."},
      {t:"`ReferenceError: Console is not defined`", b:1, why:"The script ran until it reached `Console` with a capital C."}
    ]},
    {id:"t2u4-l6-x2", type:"spot", q:"The error page says `JavaScript · line 3` and `ReferenceError: prise is not defined`. Tap the part of the script that causes it.", ask:"causes the error", mono:true, after:3, parts:[
      {t:"console.log(\"Price list\");", flag:false, why:"Line 1 is fine. It runs and logs Price list."}, "\n", {t:"console.log(\"Tea: 2\");", flag:false, why:"Line 2 is fine. It runs too."}, "\n", "console.log(", {t:"prise", flag:true, why:"This is the unknown name on line 3. It has no quotes, so JavaScript looks for something called `prise`, and nothing has that name. In quotes, `\"prise\"` would just be text."}, ");\n", {t:"console.log(\"Done\");", flag:false, why:"Line 4 never runs, because the script stopped on line 3. It isn’t the cause."}
    ]},
    {id:"t2u4-l6-x3", type:"mcq", q:"Fatima presses **Check** in **Your first page**. The ticks are green, but there is no **Console output** at all, though her script has three `console.log` lines. What is the most likely cause?", after:3, options:[
      {t:"A syntax error, such as a missing bracket or a curly quote, so nothing ran", ok:true, why:"Right. With a syntax error, nothing in the script runs, so nothing is logged. Your first page doesn’t show error messages, so paste the lines into the error page to read the message."},
      {t:"A runtime error on line 2", why:"A runtime error on line 2 would still let line 1 run, so one line of Console output would appear."},
      {t:"`console.log` doesn’t work on phones", why:"It works in the Web Lab on any device. The Lab shows its output under Console output."},
      {t:"The Lab needs more time; press Check again later", why:"The Lab runs the script straight away. Missing output means the script couldn’t run."}
    ]},
    {id:"t2u4-l6-x4", type:"explain", q:"Explain the difference between a syntax error and a runtime error. Say which lines of a script run in each case.", after:2, hint:"When does the engine find each kind of mistake: before it runs anything, or while it runs?", model:"A syntax error means the code breaks the grammar of the language, for example a missing bracket or a quote that is never closed. The engine reads the whole script before running it, so it finds the problem first. No line of the script runs, not even the lines before the mistake. A runtime error happens while valid code is running, for example when a line uses a name that doesn’t exist (a ReferenceError). The lines before that line have already run, and the lines after it don’t run.", points:["Says a syntax error breaks the grammar (for example a missing bracket)", "Says nothing in the script runs with a syntax error", "Says a runtime error happens while the code runs", "Says lines before a runtime error run, and lines after it don’t"]}
   ],
   apply:{intro:"Make error messages familiar by causing them on purpose. The first task works on a phone; the second needs a computer.", tasks:[
     {t:"Break it three ways (works on a phone, about 15 minutes)", how:[
       "On your error page (**Read what someone types**), delete everything and write three `console.log` lines of your own. Press **Check** and make sure all three appear under Console output.",
       "Delete the closing quote in line 2. Press **Check**. Note the error type, the line and whether anything appeared under Console output. Put the quote back.",
       "Misspell `console` in line 3 (for example `consle`). Press **Check** and note the same three things. Fix it.",
       "Change `log` to `Log` in line 1. Press **Check** and note the same three things. Fix it.",
       "Expected: the missing quote gives a SyntaxError and no output. `consle` gives a ReferenceError after two lines of output. `Log` gives a TypeError and no output, because line 1 failed."
     ], write:"For each mistake: the error type, the line, and which lines ran."},
     {t:"The same three mistakes in a script file (needs a computer, about 15 minutes)", how:{
       win:["Use the `js-practice` folder from Your turn 4 (Windows 10 or 11).","Make the same three mistakes in `script.js`, one at a time. Save and press [[kbd:F5]] after each change, with the Console open ([[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:J]]).","Compare the Console’s message with the Lab’s. Look for the file name and line number, such as `script.js:2`."],
       mac:["Make a `js-practice` folder with `index.html` and `script.js` as in Your turn 4, using a code editor such as VS Code. (TextEdit works only after **Format → Make Plain Text**.)","Make the three mistakes one at a time. Save, reload the page and read the Console ([[kbd:Cmd]] + [[kbd:Option]] + [[kbd:J]] in Chrome or Edge)."],
       chromeos:["ChromeOS has no built-in editor for this. If Linux is turned on (Settings → About ChromeOS → Developers), you can install a code editor there and follow the Windows steps. Otherwise, do the phone task in the Web Lab."],
       phone:["This task needs a computer. On a phone, the first task covers the same skills."]
     }, write:"Which message was clearer, the Lab’s or the Console’s?"}
   ], proof:"Notes on three errors you caused: each one’s type, its line, and which lines ran before it."},
   read:[
     {book:"mdn", where:"Dynamic scripting with JavaScript → What went wrong? Troubleshooting JavaScript", note:"MDN loosely calls a misspelled method name a “syntax error”; strictly it’s a TypeError that happens while the code runs."},
     {book:"mdn", where:"Dynamic scripting with JavaScript → What is JavaScript? (the section on how to add JavaScript to your page)"}
   ]
  },
  /* ===================== LESSON 3 · Values and variables ===================== */
  {id:"t2u4-l2", title:"Values and variables", minutes:75,
   hook:{q:"A script says `let score = 5;` and then `score = score + 1;`. What does `console.log(score);` show?", options:["5","6","51","An error: score can’t equal score + 1"], answer:1, reveal:"It shows 6. In JavaScript, `=` doesn’t mean “is equal to”. It means “from now on, this name refers to this value”. So `score = score + 1` works out 5 + 1 and gives the name `score` the new value, 6. This lesson covers the kinds of values JavaScript has and how to give them names."},
   goals:[
     "Recognize strings, numbers and booleans, and check a value’s type with `typeof`",
     "Declare variables with `const` and `let`, and choose between them",
     "Read `=` as “refers to from now on”, and explain why reassigning a `const` is an error",
     "Recognize `undefined` and `null`",
     "Choose clear names that JavaScript accepts"
   ],
   learn:[
    {h:"Values come in types", body:[
      {lead:"Everything a program works with is a value, and every value has a type. The type decides what you can do with it."},
      "**Time for this lesson:** about 15 minutes of reading and about 60 minutes of practice. All four **Your turn** tasks and both Apply tasks **work on a phone**.",
      "You can add two numbers, but “adding” two pieces of text joins them. You can ask whether something is true. So JavaScript keeps track of what kind of value each one is. These are the three types you’ll use most:",
      {table:[
        ["Type","Examples","Used for"],
        ["[[string|String]]","`\"Amara\"`, `\"café\"`, `\"42\"`","Text of any kind, in quotes"],
        ["[[number-type|Number]]","`42`, `3.5`, `-12`","Amounts you calculate with"],
        ["[[boolean|Boolean]]","`true`, `false`","Yes-or-no answers"]
      ]},
      "Look at `\"42\"` in the string row. The quotes make it text, even though it contains only digits. That matters when you calculate, as Lesson 5 shows. `true` and `false` have no quotes: they are the two boolean values, not words.",
      "The word **`typeof`** tells you a value’s type. `typeof` is an **[[js-operator|operator]]**: a symbol or word that does something with values. You already know some operators: `+`, `-`, `*` and `/`.",
      {code:'console.log(typeof "Amara");\nconsole.log(typeof 42);\nconsole.log(typeof "42");\nconsole.log(typeof true);', lang:"js", label:"Checking types"},
      {ex:"string\nnumber\nstring\nboolean", label:"Console output", mono:true},
      {h:"Your turn 1 · works on a phone · about 4 minutes"},
      "Predict each answer first. Then, in **Your first page**, replace the lines between `<script>` and `<\/script>` with these four lines and press **Check**:",
      {code:'console.log(typeof 3.5);\nconsole.log(typeof "3.5");\nconsole.log(typeof false);\nconsole.log(typeof "false");', lang:"js", label:"Predict, then type this", weblab:"wl-first-page"},
      {ex:"number\nstring\nboolean\nstring", label:"Expected Console output", mono:true}
    ]},
    {h:"Variables: names for values", body:[
      "A **[[js-variable|variable]]** is a name you give to a value, so you can use it later. Picture a **name tag on a string**: the tag is the name, and the string ties it to a value. (Eloquent JavaScript calls variables “bindings”. It’s the same idea.)",
      "Creating a variable is called **declaring** it. Modern JavaScript declares variables with two words, called **keywords**: `const` and `let`.",
      {code:'const siteName = "Garden club";\nlet visitors = 3;\n\nvisitors = visitors + 1;\nconsole.log(visitors);\nconsole.log(siteName);', lang:"js", label:"const and let"},
      {ex:"4\nGarden club", label:"Console output", mono:true},
      {list:[
        "**`[[const]]`** declares a name that **can’t be given a different value** later. Use it for anything that won’t change, which is most things.",
        "**`[[let]]`** declares a name that **can** be given a new value. Use it for values that change, such as a counter or a running total.",
        "`=` means **“from now on, this name refers to this value”**. It doesn’t mean “is equal to”. This is called **assignment**.",
        "Read `visitors = visitors + 1` from the right: work out `visitors + 1`, which is 4, then move the tag `visitors` to that new value. The keyword `let` is used only once, when the variable is declared."
      ]},
      {fig:'<svg viewBox="0 0 340 266"><defs><marker id="t2u4a2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><text x="10" y="18">A variable is a name tag tied to a value</text><rect class="d-rose" x="10" y="34" width="140" height="30" rx="15" stroke-width="2"/><text x="80" y="54" text-anchor="middle">const siteName</text><path class="d-ink" d="M150,49 L196,49" stroke-width="2" marker-end="url(#t2u4a2)"/><rect class="d-panel" x="200" y="34" width="130" height="30" rx="4" stroke-width="1.5"/><text x="265" y="54" text-anchor="middle">"Garden club"</text><rect class="d-lup" x="10" y="110" width="140" height="30" rx="15" stroke-width="2"/><text x="80" y="130" text-anchor="middle">let visitors</text><path class="d-ink" d="M150,125 L196,104" stroke-width="1.5" stroke-dasharray="4 4"/><rect class="d-soft" x="200" y="88" width="60" height="28" rx="4" stroke-width="1.5"/><text x="230" y="107" text-anchor="middle">3</text><text class="s" x="268" y="107">before</text><path class="d-ink" d="M150,125 L196,146" stroke-width="2" marker-end="url(#t2u4a2)"/><rect class="d-sage" x="200" y="132" width="60" height="28" rx="4" stroke-width="2"/><text x="230" y="151" text-anchor="middle">4</text><text class="s" x="268" y="151">after</text><text class="s" x="10" y="184">visitors = visitors + 1 moves the tag</text><text class="s" x="10" y="200">to a new value. The old 3 is left behind.</text><rect class="d-rose" x="10" y="218" width="140" height="30" rx="15" stroke-width="2"/><text x="80" y="238" text-anchor="middle">const siteName</text><text x="164" y="230">✗ can’t be moved:</text><text class="s" x="164" y="248">reassigning is a TypeError</text></svg>', alt:"A name tag labeled const siteName points to the value Garden club. Below, a tag labeled let visitors has a dashed line to its old value 3 and an arrow to its new value 4. A note says that visitors = visitors + 1 moves the tag to a new value. At the bottom, the const siteName tag is marked as unable to move. Reassigning it is a TypeError.", cap:"Assignment moves a name to a value. `let` names can move; `const` names can’t."},
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "In **Your first page**, replace the lines between `<script>` and `<\/script>` with these. Type them yourself:",
      {code:'const cafe = "Café Luna";\nlet cups = 10;\nconsole.log(cups);\ncups = cups - 3;\nconsole.log(cups);\ncups = cups * 2;\nconsole.log(cups);\nconsole.log(cafe);', lang:"js", label:"Type this", weblab:"wl-first-page"},
      {ex:"10\n7\n14\nCafé Luna", label:"Expected Console output", mono:true},
      "Each assignment uses the value left by the line before: 10, then 10 − 3 = 7, then 7 × 2 = 14. Now change `let cups = 10;` to `let cups = 4;` and press **Check** again. Predict first: you should see `4`, `1`, `2` and `Café Luna`."
    ]},
    {h:"A const can’t be reassigned", body:[
      "Try to give a `const` a new value and JavaScript stops with a TypeError:",
      {code:'const city = "Lima";\nconsole.log(city);\ncity = "Cusco";\nconsole.log(city);', lang:"js", label:"Not allowed", weblab:"wl-js-input"},
      {ex:"JavaScript · line 3\nTypeError: Assignment to constant variable.", label:"What the error page shows", mono:true},
      "Console output shows `Lima`, and then the script stops on line 3. A `const` must also get its value straight away: `const total;` on its own is a SyntaxError (`Missing initializer in const declaration`). An initializer is the `= value` part.",
      {key:"Use `const` by default. Switch to `let` only when you know the value will change. MDN gives the same advice: “Use const when you can, and use let when you have to.”"},
      {h:"Your turn 3 · works on a phone · about 4 minutes"},
      {ol:[
        "Open your error page, **Read what someone types**. Delete the old lines and type the four lines of “Not allowed” above.",
        "Press **Check**. You should see the TypeError on line 3, and `Lima` under Console output.",
        "Fix it by changing **one word** on line 1. Press **Check** again. Console output should now show `Lima` and `Cusco`."
      ]},
      "The word to change is `const`: make it `let`. A city that changes needs a variable that can change."
    ]},
    {h:"undefined and null: two kinds of nothing", body:[
      "JavaScript has two special values that mean “no real value here”. They turn up in different ways:",
      {list:[
        "**[[undefined|`undefined`]]** is what JavaScript gives you when nothing has been set yet. A `let` declared with no value holds `undefined`. Think “not filled in yet”.",
        "**[[null-value|`null`]]** is a value that people (and browser features) use on purpose to say “empty”. Think “deliberately nothing”. Lesson 10 shows the browser giving back `null` when it can’t find part of a page."
      ]},
      {code:'let nextEvent;\nconsole.log(nextEvent);\n\nnextEvent = null;  // we checked: nothing planned\nconsole.log(nextEvent);\n\nnextEvent = "Seed swap";\nconsole.log(nextEvent);', lang:"js", label:"Two kinds of nothing"},
      {ex:"undefined\nnull\nSeed swap", label:"Console output in a computer browser", mono:true},
      {warn:"**The Web Lab shows `undefined` as an empty line.** That is a limit of the Lab, not of JavaScript. If you run this code in **Your first page**, the first line of Console output is blank. A computer browser’s Console shows the word `undefined`."},
      "One famous quirk: `typeof null` gives `\"object\"`, not `\"null\"`. It was a mistake in the very first version of JavaScript. Fixing it would break old websites, so it stays.",
      "When something says `undefined` or `null` and you didn’t expect it, ask: “Where was this supposed to get its value?” That question finds most bugs of this kind."
    ]},
    {h:"Naming things well", body:[
      "Variable names follow a few hard rules, and good names follow a few habits.",
      {list:[
        "**Allowed:** letters, digits, `_` and `$`. A name can’t **start** with a digit and can’t contain spaces or hyphens. (`first-name` would be read as `first` minus `name`.)",
        "**Case matters:** `total` and `Total` are different variables.",
        "**No [[js-keyword|reserved words]]:** `let`, `const`, `if`, `for`, `function` and similar words already mean something.",
        "**Habit:** join words in **camel case**, with a capital letter at the start of each new word: `ticketPrice`, `firstName`, `isMember`. Names for booleans often start with `is` or `has`."
      ]},
      {table:[
        ["Unclear","Clearer","Why"],
        ["`x`","`ticketPrice`","Says what it holds"],
        ["`data2`","`guestNames`","Says what is in the list"],
        ["`flag`","`isMember`","Reads like a yes-or-no question"],
        ["`n`","`peopleCount`","No guessing at what n counts"]
      ]},
      {h:"Your turn 4 · works on a phone · about 5 minutes"},
      "On your error page, type each line below **on its own** (delete the previous one first) and press **Check**:",
      {code:'let 2ndPlace = "Ana";\nlet first-name = "Lucía";\nlet firstName = "Lucía";', lang:"js", label:"Three names, one at a time", weblab:"wl-js-input"},
      {table:[
        ["Line","What the error page says"],
        ["`let 2ndPlace = \"Ana\";`","`SyntaxError: Invalid or unexpected token`: a name can’t start with a digit"],
        ["`let first-name = \"Lucía\";`","`SyntaxError: Unexpected token '-'`: the hyphen is read as minus"],
        ["`let firstName = \"Lucía\";`","No error. Camel case is the usual style"]
      ]},
      {h:"Why not var?"},
      "Older code and tutorials use a third keyword, `var`. It still works, but its design makes mistakes easy, which is why `let` and `const` were added in 2015. With `var` you can declare the same name twice by accident, and using a name before its line gives `undefined` instead of an error, so bugs hide. Read `var` as “an older `let`”, and write `const` or `let` in your own code."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“`=` means equals.”** It means assign: from now on, this name refers to this value. Comparing uses `===` (Lesson 6).",
        "**“`\"42\"` is a number.”** Quotes make it a string. `typeof \"42\"` is `\"string\"`.",
        "**“`const` means the value can never change.”** It means the name can’t be pointed at a different value. Lesson 7 shows that you can still add items to a `const` list.",
        "**“You write `let` every time you change a variable.”** Only once, when you declare it. After that, write just the name: `cups = cups - 3;`.",
        "**“A blank line in the Lab means my code is wrong.”** It may be `undefined`, which the Web Lab shows as an empty line."
      ]}
    ]}
   ],
   try:[
    {id:"t2u4-l2-x2", type:"number", after:1, q:"What does this log?\n\n`let tickets = 3;`\n`tickets = tickets + 2;`\n`tickets = tickets * 2;`\n`console.log(tickets);`", answer:10, tol:0, unit:"", why:"Run the lines in order: tickets starts at 3, becomes 3 + 2 = 5, then 5 × 2 = **10**. Each `=` replaces the old value with the newly calculated one.", wrongs:[
      {v:8, tol:0, why:"That does the multiplication first (3 × 2 = 6) and then adds 2. Statements run top to bottom, so the + 2 happens first: 5, then 10."},
      {v:5, tol:0, why:"That stops after the second line. The third line runs too, doubling 5 to 10."},
      {v:6, tol:0, why:"That doubles the starting value and forgets the + 2 line. Each line uses the value left by the line before."}
    ]},
    {id:"t2u4-l2-x3", type:"mcq", after:2, q:"Fatima’s page will keep a **running total** of a basket that changes as items are added, and a **shop name** that never changes. Which declarations fit best?", options:[
      {t:"`let basketTotal = 0;` and `const shopName = \"Fatima’s Fabrics\";`", ok:true, why:"Right. The total is reassigned every time an item is added, so it needs `let`. The name is never reassigned, so `const` protects it and tells readers it won’t change."},
      {t:"`const basketTotal = 0;` and `const shopName = \"Fatima’s Fabrics\";`", why:"The first `basketTotal = basketTotal + 5` would throw `TypeError: Assignment to constant variable.` A value you reassign needs `let`."},
      {t:"`var basketTotal = 0;` and `var shopName = \"Fatima’s Fabrics\";`", why:"`var` still runs, but it’s the older, error-prone keyword. Modern code uses `let` and `const`, which catch mistakes `var` hides."},
      {t:"`let basketTotal = 0;` and `let shopName = \"Fatima’s Fabrics\";`", why:"It works, but `const` is the better choice for a value that never changes: it prevents accidental reassignment and documents your intent."}
    ]},
    {id:"t2u4-l2-x7", type:"mcq", after:3, q:"Dmitri writes `let nextMeeting;` and then `console.log(nextMeeting);`. What appears?", options:[
      {t:"`undefined`", ok:true, why:"Right. A `let` created without a value holds `undefined` until something is assigned."},
      {t:"`null`", why:"`null` is only there if someone assigns it on purpose. JavaScript’s own “not set yet” value is `undefined`."},
      {t:"`0`", why:"JavaScript doesn’t assume a number. Nothing has been assigned, so the value is `undefined`."},
      {t:"A ReferenceError", why:"The variable exists (it was declared on the line before), so there’s no ReferenceError. It just has no value yet."}
    ]},
    {id:"t2u4-l2-x1", type:"sort", after:3, q:"Sort each value by its type.", buckets:["String","Number","Boolean","Empty (undefined or null)"], items:[
      {t:"`\"Hana\"`", b:0, why:"Text in quotes is a string."},
      {t:"`42`", b:1, why:"Digits without quotes make a number."},
      {t:"`\"42\"`", b:0, why:"The quotes make this text, even though it contains only digits. `typeof \"42\"` is `\"string\"`."},
      {t:"`true`", b:2, why:"`true` and `false` (no quotes) are the two boolean values."},
      {t:"`\"false\"`", b:0, why:"In quotes, it’s just a five-letter string. It isn’t the boolean `false`."},
      {t:"`null`", b:3, why:"`null` means deliberately empty."},
      {t:"`3.75`", b:1, why:"Decimals are numbers too; JavaScript uses one number type for both."},
      {t:"A `let` declared with no value", b:3, why:"A variable that hasn’t been given a value holds `undefined`."}
    ]},
    {id:"t2u4-l2-x6", type:"spot", after:4, q:"Lucía wrote these variable names. Tap every one that JavaScript will **reject** as a name.", ask:"not a valid name", mono:true, parts:[
      "let ", {t:"2ndPlace", flag:true, why:"Names can’t start with a digit. `secondPlace` or `place2` would work."}, " = \"Ana\";\nlet ", {t:"firstName", flag:false, why:"Valid, and in the recommended lower camel case."}, " = \"Lucía\";\nlet ", {t:"first-name", flag:true, why:"A hyphen is the minus sign, so this reads as `first` minus `name`. Use `firstName`."}, " = \"Lucía\";\nlet ", {t:"total_cost", flag:false, why:"Underscores are allowed. Camel case (`totalCost`) is the usual JavaScript style, but this is valid."}, " = 12;\nlet ", {t:"let", flag:true, why:"`let` is a keyword in this position, so it can’t be used as a variable name."}, " = 5;\nlet ", {t:"$price", flag:false, why:"`$` is allowed anywhere in a name, so this is valid (if unusual)."}, " = 4;"
    ]}
   ],
   apply:{intro:"Write two short programs with variables, and check every line of output. Both work in the Web Lab on a phone; on a computer you can use `script.js` from Lesson 2 instead.", tasks:[
     {t:"A small profile (works on a phone, about 10 minutes)", how:[
       "In **Your first page**, between `<script>` and `<\/script>`, declare `const myTown` with the name of any town you like, in quotes.",
       "Declare `let visits = 0;`.",
       "Add 1 to `visits` twice, with `visits = visits + 1;` each time. Then log `visits`.",
       "Log `myTown`, `typeof myTown` and `typeof visits`.",
       "Press **Check**. Expected: `2`, your town’s name, `string` and `number`."
     ], write:"Paste your code and its Console output."},
     {t:"Stock in a shop (works on a phone, about 10 minutes)", how:[
       "Declare `const item = \"notebooks\";` and `let stock = 12;`.",
       "Three customers buy 3, 2 and 4 notebooks. After each sale, write a line that takes the number away from `stock`, then log `stock`.",
       "Then a delivery brings 10 more. Add them, and log `stock` again.",
       "Expected: `9`, `7`, `3`, `13`.",
       "Bonus: change `let stock` to `const stock`, and run it on your error page. Which line does the error point to, and why that line?"
     ], write:"Paste your code, the output, and your answer to the bonus question."}
   ], proof:"Two short programs with `const` and `let` variables, each with Console output that matches the expected values."},
   read:[
     {book:"mdn", where:"Dynamic scripting with JavaScript → Storing the information you need — Variables"},
     {book:"ejs", where:"Chapter 1, “Values, Types, and Operators” (Values, Numbers, Strings, Empty values) and Chapter 2, “Program Structure”, sections “Bindings” and “Binding names”", note:"Eloquent JavaScript calls variables bindings."}
   ]
  },
  /* ===================== LESSON 4 · Working with text ===================== */
  {id:"t2u4-l7", title:"Working with text", minutes:70,
   hook:{q:"What does `console.log(\"Hi\" + \"Mei\");` show?", options:["Hi Mei","HiMei","Hi + Mei","An error: you can’t add words"], answer:1, reveal:"It shows `HiMei`, with no space. With text, `+` joins the two pieces exactly as they are, and neither piece has a space. You have to add the space yourself: `\"Hi \" + \"Mei\"`. This lesson shows how to join text, and an easier way to build sentences called template literals."},
   goals:[
     "Join strings with `+`, and add the spaces yourself",
     "Build sentences with template literals: backticks and `${…}`",
     "Use a string’s `length` and the methods `trim()`, `toUpperCase()`, `toLowerCase()` and `includes()`",
     "Explain what a property and a method are"
   ],
   learn:[
    {h:"Joining strings with +", body:[
      {lead:"Most programs build text: greetings, labels, receipts, messages. JavaScript gives you two ways to do it."},
      "**Time for this lesson:** about 15 minutes of reading and about 55 minutes of practice. All four **Your turn** tasks and the Apply task **work on a phone**.",
      "A string can be written in double quotes or single quotes: `\"Mei\"` and `'Mei'` are the same value. Pick one style and stick to it; this unit uses double quotes. The `+` operator **joins** strings:",
      {code:'const firstName = "Mei";\nconst city = "Taipei";\nconsole.log("Hi, " + firstName + " from " + city + "!");', lang:"js", label:"Joining with +"},
      {ex:"Hi, Mei from Taipei!", label:"Console output", mono:true},
      "Look at the spaces. They are **inside** the quotes: `\"Hi, \"` ends with a space, and `\" from \"` has a space on each side. JavaScript never adds a space for you.",
      "If one side of `+` is a string, `+` joins, even when the other side is a number. The number becomes text first:",
      {code:'const seats = 4;\nconsole.log("Seats: " + seats);\nconsole.log("3" + 4);', lang:"js", label:"A string and a number"},
      {ex:"Seats: 4\n34", label:"Console output", mono:true},
      "`\"3\" + 4` gives `34`, not 7, because `\"3\"` is a string. Lesson 5 explains these number surprises in detail.",
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "In **Your first page**, replace the lines between `<script>` and `<\/script>` with these. One of the lines has a missing space on purpose:",
      {code:'const dish = "lentil soup";\nconst price = 6;\nconsole.log("Today:" + dish);\nconsole.log("Price: " + price);', lang:"js", label:"Type this", weblab:"wl-first-page"},
      {ex:"Today:lentil soup\nPrice: 6", label:"Expected Console output", mono:true},
      "Now add the missing space: change `\"Today:\"` to `\"Today: \"`. Press **Check** again. The first line should read `Today: lentil soup`."
    ]},
    {h:"Template literals", body:[
      "All those quotes and plus signs are easy to get wrong. A **[[template-literal|template literal]]** is easier. It is a string written between **backticks**: a small slanted mark, also called a grave accent. It can hold values. Write `${…}` where a value should go:",
      {code:'const firstName = "Mei";\nconst tickets = 3;\nconsole.log(`${firstName} has ${tickets} tickets.`);\nconsole.log(`Next year: ${tickets + 1} tickets.`);', lang:"js", label:"Template literals"},
      {ex:"Mei has 3 tickets.\nNext year: 4 tickets.", label:"Console output", mono:true},
      "Inside `${ }` you can write any **[[js-expression|expression]]**: a piece of code that gives a value. `firstName` is an expression (its value is \"Mei\"). So is `tickets + 1` (its value is 4). JavaScript works out the expression first, then puts the answer into the text.",
      {fig:'<svg viewBox="0 0 340 212"><defs><marker id="t2u4a8" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><text x="10" y="18">A template literal has slots</text><rect class="d-panel" x="10" y="28" width="320" height="36" rx="6" stroke-width="1.5"/><text class="mono" x="20" y="51">`</text><rect class="d-gold" x="30" y="34" width="104" height="24" rx="4" stroke-width="1.5"/><text class="mono" x="82" y="51" text-anchor="middle">${firstName}</text><text class="mono" x="140" y="51">has</text><rect class="d-gold" x="166" y="34" width="84" height="24" rx="4" stroke-width="1.5"/><text class="mono" x="208" y="51" text-anchor="middle">${tickets}</text><text class="mono" x="254" y="51">tickets.`</text><path class="d-ink" d="M82,64 L82,96" stroke-width="2" marker-end="url(#t2u4a8)"/><path class="d-ink" d="M208,64 L208,96" stroke-width="2" marker-end="url(#t2u4a8)"/><rect class="d-sage" x="42" y="100" width="80" height="28" rx="4" stroke-width="1.5"/><text x="82" y="119" text-anchor="middle">"Mei"</text><rect class="d-sage" x="178" y="100" width="60" height="28" rx="4" stroke-width="1.5"/><text x="208" y="119" text-anchor="middle">3</text><text class="s" x="10" y="150">Each slot is worked out, then dropped in:</text><rect class="d-inkf" x="10" y="160" width="320" height="32" rx="6"/><text class="d-panel mono" x="22" y="181" stroke-width="0">Mei has 3 tickets.</text></svg>', alt:"A template literal between backticks with two highlighted slots, ${firstName} and ${tickets}, and the plain words has and tickets between them. Arrows lead from the slots down to their values, \"Mei\" and 3. A note says each slot is worked out, then dropped in, and a dark strip shows the result: Mei has 3 tickets.", cap:"Backticks make a template. Each `${ }` slot is replaced by the value of the expression inside it."},
      {warn:"Only backticks make a template literal. With ordinary quotes, `${…}` is just text: `console.log(\"${firstName}\");` shows the dollar sign and the braces exactly as typed."},
      {h:"Where is the backtick key?"},
      "On most Android keyboards, tap **?123**, then **=\\<** (the second page of symbols), and look for the small slanted mark. On an iPhone, tap **123**, then touch and hold the apostrophe key `'`, and slide to the slanted mark. On a Windows computer with a US keyboard, it’s at the top left, next to **1**. Other layouts differ. The `$` and `{ }` keys are in the Web Lab’s key row.",
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "In **Your first page**, replace the lines between `<script>` and `<\/script>` with these. Check that both ends of each template are backticks, not quotes:",
      {code:'const guest = "Sione";\nconst seats = 2;\nconsole.log(`${guest} booked ${seats} seats.`);\nconsole.log(`With one more friend: ${seats + 1} seats.`);\nconsole.log("${guest} booked ${seats} seats.");', lang:"js", label:"Type this", weblab:"wl-first-page"},
      {ex:"Sione booked 2 seats.\nWith one more friend: 3 seats.\n${guest} booked ${seats} seats.", label:"Expected Console output", mono:true},
      "The last line uses double quotes, so the slots are not filled in. Change its two double quotes to backticks and press **Check**: it should now show `Sione booked 2 seats.` a second time."
    ]},
    {h:"Properties and methods of text", body:[
      "Strings come with ready-made tools. You reach them with a **dot** after the string or its name.",
      {list:[
        "A **[[js-property|property]]** is a value that belongs to something. `length` is a property of every string: how many characters it has. You read it without brackets: `word.length`.",
        "A **[[js-method|method]]** is an action that belongs to something. You call it with a dot and round brackets: `word.toUpperCase()`. The brackets are needed even when they are empty."
      ]},
      {code:'const word = "  Garden ";\nconsole.log(word.length);\nconsole.log(`|${word.trim()}|`);\nconsole.log(word.toUpperCase());\nconsole.log("Garden".toLowerCase());\nconsole.log("garden".includes("den"));', lang:"js", label:"A few string tools"},
      {ex:"9\n|Garden|\n  GARDEN \ngarden\ntrue", label:"Console output", mono:true},
      {list:[
        "`length` counts every character, spaces included: two spaces, six letters and one space make 9.",
        "`trim()` gives back the text without the spaces at both ends. The `|` signs in the template are just there so you can see where the text starts and ends.",
        "`toUpperCase()` and `toLowerCase()` give back the text in capital or small letters.",
        "`includes(\"den\")` asks a question: does the text contain `den`? The answer is a boolean, `true` or `false`. It is case-sensitive: `\"garden\".includes(\"Den\")` is `false`."
      ]},
      "These methods give back a **new** string. They don’t change the original: after `word.trim()`, `word` still has its spaces. To keep the result, store it: `const clean = word.trim();`.",
      {h:"Your turn 3 · works on a phone · about 6 minutes"},
      "Predict each line, then type them in **Your first page** and press **Check**:",
      {code:'const city = " Osaka ";\nconsole.log(city.length);\nconsole.log(city.trim().length);\nconsole.log(city.toUpperCase().includes("OSAKA"));\nconsole.log(city.includes("osaka"));', lang:"js", label:"Predict, then type this", weblab:"wl-first-page"},
      {h:"Answers to Your turn 3"},
      {table:[
        ["Line","Output","Why"],
        ["`city.length`","`7`","Five letters and two spaces"],
        ["`city.trim().length`","`5`","`trim()` runs first and gives \"Osaka\"; then `.length` counts it"],
        ["`city.toUpperCase().includes(\"OSAKA\")`","`true`","The capital-letter copy contains OSAKA"],
        ["`city.includes(\"osaka\")`","`false`","The original has a capital O, and `includes` is case-sensitive"]
      ]},
      "Lines 3 and 4 show **chaining**: one method after another. Each dot works on the result of the one before it."
    ]},
    {h:"Putting it together: a tidy name badge", body:[
      "People often type names with extra spaces or odd capitals. A few methods tidy them up:",
      {code:'const typed = "  amara okafor ";\nconst clean = typed.trim();\nconst badge = clean.toUpperCase();\nconsole.log(`Name: ${badge}`);\nconsole.log(`Letters and spaces: ${clean.length}`);', lang:"js", label:"A name badge"},
      {ex:"Name: AMARA OKAFOR\nLetters and spaces: 12", label:"Console output", mono:true},
      "Each line does one small job and stores the result under a clear name. This makes the code easy to read and easy to check: you can log any of the names to see the value at that step.",
      {h:"Your turn 4 · works on a phone · about 6 minutes"},
      "Write this one yourself in **Your first page**. A locker code was typed as `\"  ab12 \"`.",
      {ol:[
        "Declare `const typedCode` with that exact string, spaces included.",
        "Declare `const code` that holds the code without the spaces, in capital letters. (Use `trim()` and `toUpperCase()`.)",
        "Log one sentence with a template literal that shows the code and its length."
      ]},
      {ex:"Code: AB12 (4 characters)", label:"Expected Console output", mono:true},
      "One way to write line 2 is `const code = typedCode.trim().toUpperCase();`. If your number is 7, you counted the length of `typedCode` instead of `code`."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“`+` adds a space between words.”** It joins exactly what it is given. Put the spaces inside the quotes.",
        "**“Quotes and backticks are the same.”** Only backticks fill in `${…}`.",
        "**“`trim()` changes the original string.”** It gives back a new string. Store it if you want to keep it.",
        "**“`length` needs brackets.”** `length` is a property, so no brackets. Methods such as `trim()` need them.",
        "**“`includes` ignores capitals.”** It is case-sensitive. Make both sides lower case first if capitals shouldn’t matter."
      ]}
    ]}
   ],
   try:[
    {id:"t2u4-l7-x1", type:"mcq", q:"What does `console.log(\"Total: \" + 2 + 3);` show?", after:0, options:[
      {t:"`Total: 23`", ok:true, why:"Right. JavaScript works from left to right. `\"Total: \" + 2` is the string `\"Total: 2\"`, and adding 3 to a string joins again: `\"Total: 23\"`."},
      {t:"`Total: 5`", why:"That would happen if 2 + 3 were worked out first. But `+` goes from left to right, and the first `+` already has a string on its left, so everything is joined."},
      {t:"`Total: 2 3`", why:"`+` never adds spaces. The pieces are joined with nothing between them."},
      {t:"An error, because you can’t add a number to text", why:"JavaScript doesn’t complain: it turns the numbers into text and joins them."}
    ]},
    {id:"t2u4-l2-x5", type:"mcq", after:1, q:"Sione’s code has `const guest = \"Sione\";` and `const seats = 2;`, then logs this template literal (written between backticks):\n\n`${guest} booked ${seats + 1} seats`\n\nWhat appears in the Console?", options:[
      {t:"Sione booked 3 seats", ok:true, why:"Right. In a template literal, each `${…}` is worked out first: `guest` is \"Sione\" and `seats + 1` is 3."},
      {t:"Sione booked 21 seats", why:"That would happen with string joining, such as `\"…\" + seats + 1`. Inside `${ }`, `seats + 1` is plain number arithmetic: 3."},
      {t:"${guest} booked ${seats + 1} seats", why:"That’s what you’d get with ordinary quotes. Backticks make it a template literal, so the `${ }` parts are filled in."},
      {t:"An error, because you can’t do math inside text", why:"Any expression can go inside `${ }`, including arithmetic."}
    ]},
    {id:"t2u4-l7-x2", type:"number", q:"`const message = \"Hi, Ana!\";` What is `message.length`?", after:2, answer:8, tol:0, unit:"characters", why:"Count every character: H, i, the comma, the space, A, n, a and the exclamation mark make **8**.", wrongs:[
      {v:5, tol:0, why:"That counts only the letters. `length` counts every character, including the comma, the space and the `!`."},
      {v:7, tol:0, why:"Check the space after the comma: it counts as a character too."},
      {v:10, tol:0, why:"That includes the two quote marks. The quotes only mark where the string starts and ends; they aren’t part of it."}
    ]},
    {id:"t2u4-l7-x3", type:"match", q:"`const name = \" Lucía \";` (one space at each end). Match each expression with its value.", after:2, pairs:[
      ["`name.length`","`7`","Five letters and two spaces."],
      ["`name.trim()`","`\"Lucía\"`","`trim()` removes the spaces at both ends."],
      ["`name.trim().toUpperCase()`","`\"LUCÍA\"`","First trim, then capitals: each dot works on the result before it."],
      ["`name.includes(\"lucía\")`","`false`","`includes` is case-sensitive, and the name starts with a capital L."]
    ]}
   ],
   apply:{intro:"Build a small piece of text from variables, and check it character by character.", tasks:[
     {t:"An event notice (works on a phone, about 15 minutes)", how:[
       "In **Your first page**, declare three `const` variables: a person’s name, an event (for example `\"the choir concert\"`) and a number of days until it.",
       "Log one sentence with a template literal, such as `Hi Oluwaseun, the choir concert is in 5 days.`",
       "Log a second sentence that says how many days will be left tomorrow, using `${days - 1}` inside the template.",
       "Log the event’s name in capital letters, and log its `length`.",
       "Press **Check** and compare every space and every period with what you meant.",
       "Then swap the backticks of the first sentence for double quotes, press **Check**, and see what changes. Swap them back."
     ], write:"Paste your code and its Console output."}
   ], proof:"Four lines of Console output made from variables: two sentences from template literals, a name in capital letters, and its length."},
   read:[
     {book:"mdn", where:"Dynamic scripting with JavaScript → Handling text — strings in JavaScript; Useful string methods"},
     {book:"ejs", where:"Chapter 1, “Values, Types, and Operators”, section “Strings”, and Chapter 4, “Data Structures: Objects and Arrays”, section “Strings and their properties”"}
   ]
  },
  /* ===================== LESSON 5 · Numbers and their surprises ===================== */
  {id:"t2u4-l8", title:"Numbers and their surprises", minutes:70,
   hook:{q:"Type `0.1 + 0.2` into a JavaScript Console. What does it show?", options:["0.3","0.30000000000000004","0.3, but only after rounding","An error: JavaScript can’t add decimals"], answer:1, reveal:"It shows 0.30000000000000004. Computers store numbers in binary (only 0s and 1s). Most decimals, including 0.1 and 0.2, can’t be stored exactly in binary, just as 1/3 can’t be written exactly as a decimal. Most programming languages do the same. This lesson covers how JavaScript calculates, and the surprises to know about."},
   goals:[
     "Calculate with `+`, `-`, `*`, `/`, `%` and `**`, in the right order",
     "Round a result for display with `toFixed`",
     "Recognize `NaN` and `Infinity`, and where they come from",
     "Predict `\"5\" + 1` versus `\"5\" * 1`, and convert text to a number with `Number(…)`"
   ],
   learn:[
    {h:"Arithmetic operators", body:[
      {lead:"JavaScript can calculate anything a calculator can, and it follows the same order as math."},
      "**Time for this lesson:** about 15 minutes of reading and about 55 minutes of practice. All four **Your turn** tasks and the Apply task **work on a phone**.",
      "JavaScript has one number type for whole numbers and decimals alike. These are its arithmetic **[[js-operator|operators]]**:",
      {table:[
        ["Operator","Meaning","Example → result"],
        ["`+` `-`","Add, subtract","`7 + 2` → 9"],
        ["`*` `/`","Multiply, divide","`7 * 2` → 14, `7 / 2` → 3.5"],
        ["`%`","Remainder after dividing","`7 % 2` → 1"],
        ["`**`","Power","`2 ** 3` → 8 (2 × 2 × 2)"]
      ]},
      "As in math, `*`, `/` and `%` happen before `+` and `-`, and round brackets go first:",
      {code:'console.log(2 + 3 * 4);\nconsole.log((2 + 3) * 4);\nconsole.log(135 % 60);\nconsole.log(2 ** 3);', lang:"js", label:"Order of operations"},
      {ex:"14\n20\n15\n8", label:"Console output", mono:true},
      "The remainder operator `%` is more useful than it looks. `135 % 60` is 15: 135 minutes is 2 hours and **15** minutes left over. And any number `% 2` is 0 when the number is even, and 1 when it is odd.",
      {h:"Your turn 1 · works on a phone · about 4 minutes"},
      "Predict each line. Then type them in **Your first page** between `<script>` and `<\/script>` and press **Check**. On a phone keyboard, `%` is on the first or the second page of symbols (on Gboard, tap **?123**, then **=\\<**).",
      {code:'console.log(10 - 2 * 3);\nconsole.log((10 - 2) * 3);\nconsole.log(17 % 5);\nconsole.log(9 / 2);', lang:"js", label:"Predict, then type this", weblab:"wl-first-page"},
      {h:"Answers to Your turn 1"},
      {table:[
        ["Line","Output","Why"],
        ["`10 - 2 * 3`","`4`","Multiply first: 2 × 3 = 6, then 10 − 6"],
        ["`(10 - 2) * 3`","`24`","Brackets first: 8, then 8 × 3"],
        ["`17 % 5`","`2`","17 ÷ 5 is 3, with 2 left over"],
        ["`9 / 2`","`4.5`","Division gives a decimal when it needs one"]
      ]}
    ]},
    {h:"Decimals are approximate", body:[
      "`0.1 + 0.2` gives `0.30000000000000004`, as the **Guess first** question showed. The tiny error comes from storing decimals in binary. It is not a JavaScript bug: Python and most other languages give the same answer.",
      "For display, round the result with the method `toFixed(…)`. The number in the brackets is how many decimal places you want:",
      {code:'const total = 0.1 + 0.2;\nconsole.log(total);\nconsole.log(total.toFixed(2));\nconsole.log(typeof total.toFixed(2));\nconsole.log((19.99 * 3).toFixed(2));', lang:"js", label:"Rounding for display"},
      {ex:"0.30000000000000004\n0.30\nstring\n59.97", label:"Console output", mono:true},
      "Notice line 3: `toFixed` gives back a **string**, `\"0.30\"`. That is fine for showing to people. Do your math with the numbers, and use `toFixed` only at the end, for display. For money, many programs count in whole cents (or yen, or pence) and divide only for display.",
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "Three coffees cost 3.2, 2.9 and 4.1. Type this in **Your first page**:",
      {code:'const total = 3.2 + 2.9 + 4.1;\nconsole.log(total);\nconsole.log(total.toFixed(2));\nconsole.log(`Total: ${total.toFixed(2)}`);', lang:"js", label:"Type this", weblab:"wl-first-page"},
      {ex:"10.2\n10.20\nTotal: 10.20", label:"Expected Console output", mono:true},
      "This time the sum came out exact. Small errors appear with some decimals and not others, so always round for display. Now change `toFixed(2)` to `toFixed(0)` in the last line: you should see `Total: 10`."
    ]},
    {h:"NaN and Infinity", body:[
      "A calculation that has no sensible number as its answer gives **[[nan|NaN]]**, which means “not a number”. Dividing by zero gives **Infinity**. Neither one stops the script with an error:",
      {code:'const a = "five" * 2;\nconst b = 10 / 0;\nconsole.log(`a is ${a}`);\nconsole.log(`b is ${b}`);\nconsole.log(typeof a);\nconsole.log(Number.isNaN(a));', lang:"js", label:"NaN and Infinity"},
      {ex:"a is NaN\nb is Infinity\nnumber\ntrue", label:"Console output", mono:true},
      {list:[
        "`\"five\" * 2` can’t be worked out, so it is NaN. Confusingly, the type of NaN is `\"number\"`.",
        "NaN spreads: almost any calculation that uses NaN gives NaN. One bad value can spoil a whole total.",
        "To test whether something is NaN, use `Number.isNaN(…)`. It gives `true` or `false`.",
        "`10 / 0` is Infinity. It is a number, but rarely the one you wanted. Check for zero before you divide by something a person typed."
      ]},
      {warn:"**The Web Lab shows NaN and Infinity as `null`.** That is a limit of the Lab, not of JavaScript. `console.log(a)` on its own shows `null` in the Lab. Put the value in a template literal, as above, and the Lab shows the real word. A computer browser’s Console always shows `NaN` and `Infinity`."},
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "A bill of 60 is split between a number of people. Type this in **Your first page**:",
      {code:'const bill = 60;\nconst people = 4;\nconst share = bill / people;\nconsole.log(`Each person pays ${share}`);', lang:"js", label:"Type this", weblab:"wl-first-page"},
      {ol:[
        "Press **Check**. You should see `Each person pays 15`.",
        "Change `people` to `0` and press **Check**. You should see `Each person pays Infinity`.",
        "Change `people` to `\"four\"` (in quotes) and press **Check**. You should see `Each person pays NaN`.",
        "Put `people` back to `4`."
      ]}
    ]},
    {h:"When text meets numbers", body:[
      "When an operator gets a value of the wrong type, JavaScript converts it to another type **without an error**. This is called **[[type-coercion|type coercion]]**. The `+` operator prefers joining strings, as Lesson 4 showed. The other arithmetic operators prefer numbers:",
      {code:'console.log("5" + 1);\nconsole.log("5" * 1);\nconsole.log("5" - 1);\nconsole.log(Number("5") + 1);\nconsole.log(`${Number("12 kg")}`);', lang:"js", label:"Coercion in action"},
      {ex:"51\n5\n4\n6\nNaN", label:"Console output", mono:true},
      {list:[
        "`\"5\" + 1`: one side is a string, so `+` joins: `\"51\"`.",
        "`\"5\" * 1` and `\"5\" - 1`: `*` and `-` only work on numbers, so `\"5\"` becomes the number 5 first.",
        "`Number(…)` converts on purpose. `Number(\"5\")` is the number 5, so adding 1 gives 6.",
        "`Number(\"12 kg\")` is NaN, because `\"12 kg\"` isn’t a number. And `Number(\"\")` (an empty string) is 0, which surprises many people."
      ]},
      "This matters on real pages. Whatever someone types into a box on a page reaches JavaScript **as a string**, even when it is digits. Add 12 and 8 typed into two boxes with `+`, and you get `\"128\"` instead of 20. Convert first with `Number(…)`, then check that the result isn’t NaN. Lesson 11 does exactly this.",
      {h:"Your turn 4 · works on a phone · about 5 minutes"},
      "These two values came from boxes on a page, so they are strings. Type this in **Your first page**:",
      {code:'const first = "12";\nconst second = "8";\nconsole.log(first + second);\nconsole.log(first * second);', lang:"js", label:"Type this", weblab:"wl-first-page"},
      {ex:"128\n96", label:"Expected Console output", mono:true},
      "Now add a third line that shows **20**: convert both values with `Number(…)` before adding. One way is `console.log(Number(first) + Number(second));`."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“0.1 + 0.2 = 0.30000000000000004 is a JavaScript bug.”** It’s how binary decimals work in most languages. Round for display.",
        "**“`toFixed` gives back a number.”** It gives back a string. Use it last, for display.",
        "**“Dividing by zero is an error.”** In JavaScript it gives Infinity, without an error. Check for zero first.",
        "**“Everything typed into a box is a number if it looks like one.”** Typed values are strings; convert with `Number()`.",
        "**“`+` always adds.”** With a string on either side, it joins."
      ]}
    ]}
   ],
   try:[
    {id:"t2u4-l8-x1", type:"number", q:"What does `console.log(20 - 4 * 3);` show?", after:0, answer:8, tol:0, unit:"", why:"Multiplication comes first: 4 × 3 = 12. Then 20 − 12 = **8**.", wrongs:[
      {v:48, tol:0, why:"That works from left to right: (20 − 4) × 3. But `*` happens before `-`, unless there are brackets."},
      {v:12, tol:0, why:"12 is only the 4 × 3 part. Then it is taken away from 20."}
    ]},
    {id:"t2u4-l8-x2", type:"number", q:"A film is 135 minutes long. What does `135 % 60` give: the minutes left over after the whole hours?", after:0, answer:15, tol:0, unit:"minutes", why:"60 goes into 135 twice (120), with **15** left over. So the film is 2 hours and 15 minutes.", wrongs:[
      {v:2, tol:0, why:"2 is the number of whole hours. `%` gives the remainder, the part left over: 15."},
      {v:2.25, tol:0.01, why:"That’s 135 ÷ 60 as a decimal. `%` doesn’t divide; it gives what is left over after dividing."}
    ]},
    {id:"t2u4-l8-x3", type:"mcq", q:"`const price = 4.5;` What does `typeof price.toFixed(2)` give?", after:1, options:[
      {t:"`\"string\"`", ok:true, why:"Right. `toFixed` gives back a string, here `\"4.50\"`, ready for display. Do your math before you call it."},
      {t:"`\"number\"`", why:"`price` is a number, but `toFixed` gives back a string. That’s why you use it last, only for display."},
      {t:"`4.50`", why:"That is the value of `price.toFixed(2)`. `typeof` gives the type’s name instead: `\"string\"`."},
      {t:"`\"decimal\"`", why:"JavaScript has no type called decimal. Numbers of every kind are `\"number\"`, and `toFixed` gives a `\"string\"`."}
    ]},
    {id:"t2u4-l2-x4", type:"match", after:3, q:"Match each expression with what JavaScript gives back.", pairs:[
      ["`\"5\" + 1`","`\"51\"` (a string)","With a string involved, `+` joins text: the 1 is converted to \"1\" and stuck on the end."],
      ["`\"5\" * 1`","`5` (a number)","`*` only works on numbers, so the string \"5\" is converted to the number 5 first."],
      ["`\"5\" - 1`","`4`","Like `*`, `-` converts the string to a number, then subtracts."],
      ["`\"five\" * 2`","`NaN`","\"five\" can’t be converted to a number, so the result is NaN, “not a number”."],
      ["`0.1 + 0.2`","`0.30000000000000004`","0.1 and 0.2 can’t be stored exactly in binary, so the sum is very slightly off."]
    ]},
    {id:"t2u4-l2-x8", type:"explain", after:3, q:"Kenji’s page adds the numbers typed into two boxes. He types 3 and 2 and the page shows 32. Explain why, and how to fix it.", hint:"What type is a value typed into a form box? What does `+` do with that type?", model:"Whatever someone types into a form box reaches JavaScript as a string, even if it is digits, so the values are `\"3\"` and `\"2\"`. The `+` operator prefers joining strings, so it glues them together as text: `\"32\"`. This quiet conversion is called type coercion; other operators such as `*` and `-` convert to numbers instead, which is why the bug is easy to miss. The fix is to convert each value on purpose with `Number(…)` before adding, then check the result isn’t `NaN` (and that the box wasn’t empty).", points:["Says values from form boxes are strings", "Says `+` joins strings instead of adding", "Fixes it by converting with `Number(…)` before adding", "Mentions checking for NaN or empty boxes"]}
   ],
   apply:{intro:"Use numbers for a real job, and catch the surprises. Works in the Web Lab on a phone, or in `script.js` on a computer.", tasks:[
     {t:"Split a restaurant bill (works on a phone, about 15 minutes)", how:[
       "In **Your first page**, declare `const bill = 84.5;`, `const tipPercent = 10;` and `const people = 3;`.",
       "Declare `const total`, the bill plus the tip: `bill + bill * tipPercent / 100`. Log it. Expected: `92.95`.",
       "Declare `const share = total / people;` and log it. Expected: `30.983333333333334`.",
       "Log a sentence with a template literal and `toFixed(2)`. Expected: `Each person pays 30.98`.",
       "Change `people` to `0` and check again. What does the sentence say now, and why?"
     ], write:"Paste your code, its output, and what happened with 0 people."}
   ], proof:"A bill-splitting script whose output matches 92.95, 30.983333333333334 and “Each person pays 30.98”, and a note on what 0 people gave."},
   read:[
     {book:"mdn", where:"Dynamic scripting with JavaScript → Basic math in JavaScript — numbers and operators"},
     {book:"ejs", where:"Chapter 1, “Values, Types, and Operators”, sections “Numbers”, “Arithmetic”, “Special numbers” and “Automatic type conversion”"}
   ]
  },
  /* ===================== LESSON 6 · Decisions ===================== */
  {id:"t2u4-l3", title:"Decisions: if and else", minutes:75,
   hook:{q:"In JavaScript, what do `\"7\" == 7` and `\"7\" === 7` give?", options:["Both true","Both false","`==` gives true, `===` gives false","`==` gives false, `===` gives true"], answer:2, reveal:"`==` converts the string \"7\" to a number before comparing, so it says true. `===` also checks that the types match, and a string isn’t a number, so it says false. Because `==` converts in ways that are hard to predict, most JavaScript style guides tell you to use `===`. This lesson covers comparisons and how a program uses them to make decisions."},
   goals:[
     "Compare values with `===`, `!==`, `<`, `>`, `<=` and `>=`, and explain why `===` is safer than `==`",
     "Write `if`, `else if` and `else` blocks, and put the cases in the right order",
     "Combine conditions with `&&`, `||` and `!`",
     "Recognize the values that count as false, including the traps `0` and `\"\"`"
   ],
   learn:[
    {h:"Comparing values", body:[
      {lead:"Programs make decisions by asking yes-or-no questions. Each question is a comparison, and its answer is true or false."},
      "**Time for this lesson:** about 15 minutes of reading and about 60 minutes of practice. All four **Your turn** tasks and both Apply tasks **work on a phone**.",
      {table:[
        ["Operator","Asks","Example → result"],
        ["`===`","Same type **and** same value?","`2 === 2` → true"],
        ["`!==`","Different type or value?","`\"2\" !== 2` → true"],
        ["`<` `>`","Less than, greater than?","`3 > 7` → false"],
        ["`<=` `>=`","Less or equal, greater or equal?","`7 <= 7` → true"]
      ]},
      {code:'console.log(5 === 5);\nconsole.log("5" === 5);\nconsole.log("5" == 5);\nconsole.log(3 !== 4);\nconsole.log(10 >= 10);', lang:"js", label:"Comparisons give booleans"},
      {ex:"true\nfalse\ntrue\ntrue\ntrue", label:"Console output", mono:true},
      "**[[strict-equality|Strict equality]], `===`,** is the one to use. Remember: one `=` assigns a value, and three `===` compare. The older **loose equality**, `==`, converts values before comparing, with rules few people remember: `\"\" == 0` is true, and so is `\"0\" == 0`, but `\"\" == \"0\"` is false. Use `===`, and convert on purpose with `Number(…)` when you need to.",
      "Two more surprises connect to Lesson 5. `0.1 + 0.2 === 0.3` is false, because the sum is very slightly off. And `NaN === NaN` is false: NaN is the only value that isn’t equal to itself. That is why you test it with `Number.isNaN(…)`.",
      "Strings compare too, character by character, in the order of each character’s code number. That gives some surprises:",
      {code:'console.log("apple" < "banana");\nconsole.log("Zebra" < "apple");\nconsole.log("10" < "9");\nconsole.log(10 < 9);', lang:"js", label:"Comparing strings"},
      {ex:"true\ntrue\ntrue\nfalse", label:"Console output", mono:true},
      "Capital letters come before small ones, so `\"Zebra\"` comes before `\"apple\"`. And `\"10\" < \"9\"` is true because the character \"1\" comes before \"9\". Convert to numbers before you compare amounts.",
      {h:"Your turn 1 · works on a phone · about 4 minutes"},
      "Predict each line, then type them in **Your first page** and press **Check**. The `!` key is on your phone keyboard’s first page of symbols.",
      {code:'console.log(18 >= 18);\nconsole.log("18" === 18);\nconsole.log("Yes" === "yes");\nconsole.log(4 !== 4);', lang:"js", label:"Predict, then type this", weblab:"wl-first-page"},
      {ex:"true\nfalse\nfalse\nfalse", label:"Expected Console output", mono:true}
    ]},
    {h:"if and else", body:[
      "An **`if` statement** runs some code only when its **[[condition]]** is true. A condition is any expression that gives true or false, such as a comparison.",
      {code:'const temp = 31;\nif (temp > 30) {\n  console.log("Hot today.");\n  console.log("Drink some water.");\n}\nconsole.log("Have a nice day.");', lang:"js", label:"An if with two lines inside"},
      {ex:"Hot today.\nDrink some water.\nHave a nice day.", label:"Console output", mono:true},
      {list:[
        "The condition goes in round brackets `( )` after the word `if`.",
        "The code to run goes in curly braces `{ }`. Lines inside a pair of braces are called a **block**.",
        "The last line is after the closing `}`, so it is not part of the `if`. It runs every time.",
        "With `temp = 20`, the condition is false. JavaScript skips the block, and only `Have a nice day.` appears."
      ]},
      "Add **`else`** for code that should run when the condition is false. `else` has no condition of its own:",
      {code:'const temp = 18;\nif (temp > 30) {\n  console.log("Hot today.");\n} else {\n  console.log("Not too hot.");\n}', lang:"js", label:"if and else"},
      {ex:"Not too hot.", label:"Console output", mono:true},
      {tip:"**Spaces at the start of a line.** The two spaces before the lines inside a block don’t change what JavaScript does. They only show which lines belong to the block. The Web Lab doesn’t add them for you: tap the **⇥** key once to type two spaces. You may also leave them out; the code still works."},
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "Type the `if`/`else` program above in **Your first page**, from top to bottom:",
      {ol:[
        "Type `const temp = 18;` and start a new line.",
        "Type `if (temp > 30) {` and start a new line.",
        "Tap **⇥**, type `console.log(\"Hot today.\");` and start a new line.",
        "Type `} else {` and start a new line.",
        "Tap **⇥**, type `console.log(\"Not too hot.\");` and start a new line.",
        "Type `}`."
      ]},
      "Press **Check**. Console output should show `Not too hot.` Then change `18` to `35` and press **Check** again. You should see `Hot today.` If you see nothing, count the braces. Every `{` needs a `}`."
    ]},
    {h:"else if: more than two choices", body:[
      "For three or more choices, put **`else if`** between `if` and `else`. Here’s a community cinema’s ticket price:",
      {code:'const age = 70;\nlet price;\n\nif (age < 12) {\n  price = 4;\n} else if (age >= 65) {\n  price = 6;\n} else {\n  price = 10;\n}\nconsole.log(`Ticket: ${price}`);', lang:"js", label:"Choosing a ticket price"},
      {ex:"Ticket: 6", label:"Console output", mono:true},
      {list:[
        "`let price;` declares `price` with no value yet. Each block gives it one.",
        "JavaScript checks the conditions **from top to bottom** and runs the **first** block whose condition is true. All the others are skipped, even if they would also be true.",
        "`else` catches everything that didn’t match. It is optional."
      ]},
      {fig:'<svg viewBox="0 0 340 300"><defs><marker id="t2u4a3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><rect class="d-panel" x="45" y="8" width="130" height="28" rx="14" stroke-width="1.5"/><text x="110" y="27" text-anchor="middle">const age = 70</text><path class="d-ink" d="M110,36 L110,50" stroke-width="2" marker-end="url(#t2u4a3)"/><path class="d-lup" d="M40,80 L110,54 L180,80 L110,106 Z" stroke-width="2"/><text x="110" y="85" text-anchor="middle">age &lt; 12?</text><path class="d-ink" d="M180,80 L226,80" stroke-width="2" marker-end="url(#t2u4a3)"/><text class="s" x="203" y="72" text-anchor="middle">yes</text><rect class="d-soft" x="230" y="66" width="100" height="28" rx="5" stroke-width="1.5"/><text x="280" y="85" text-anchor="middle">price = 4</text><path class="d-ink" d="M110,106 L110,134" stroke-width="2" marker-end="url(#t2u4a3)"/><text class="s" x="118" y="124">no</text><path class="d-lup" d="M40,164 L110,138 L180,164 L110,190 Z" stroke-width="2"/><text x="110" y="169" text-anchor="middle">age &gt;= 65?</text><path class="d-ink" d="M180,164 L226,164" stroke-width="2.5" marker-end="url(#t2u4a3)"/><text class="s" x="203" y="156" text-anchor="middle">yes</text><rect class="d-sage" x="230" y="150" width="100" height="28" rx="5" stroke-width="2.5"/><text x="280" y="169" text-anchor="middle">price = 6</text><path class="d-ink" d="M110,190 L110,218" stroke-width="2" marker-end="url(#t2u4a3)"/><text class="s" x="118" y="208">no</text><rect class="d-soft" x="50" y="222" width="120" height="28" rx="5" stroke-width="1.5"/><text x="110" y="241" text-anchor="middle">else: price = 10</text><text class="s" x="10" y="276">Checks run top to bottom. The first true one</text><text class="s" x="10" y="292">wins; the rest are skipped. Age 70 gets 6.</text></svg>', alt:"A flowchart. Start: const age = 70. First diamond asks age less than 12. Yes leads to price = 4. No leads down to a second diamond asking age greater than or equal to 65. Yes leads to price = 6, which is highlighted. No leads down to else: price = 10. A note says checks run top to bottom. The first true one wins and the rest are skipped, so age 70 gets 6.", cap:"An `if … else if … else` chain is a set of questions asked in order."},
      {warn:"Order matters. If the first condition were `age >= 12` (adults and seniors), a 70-year-old would match it first, and the senior check below it would never be reached. Put the narrowest cases first."},
      {h:"Your turn 3 · works on a phone · about 6 minutes"},
      "Type the ticket program in **Your first page**. Type from top to bottom, and tap **⇥** before each line inside a block. Then test it with four ages, changing only line 1 each time:",
      {table:[
        ["`age` on line 1","Expected Console output"],
        ["`70`","`Ticket: 6`"],
        ["`8`","`Ticket: 4`"],
        ["`12`","`Ticket: 10` (12 is not less than 12)"],
        ["`65`","`Ticket: 6` (`>=` includes 65)"]
      ]},
      "Ages like 12 and 65 are the **edges** of the rules. Bugs hide at the edges, so always test them."
    ]},
    {h:"Combining conditions: and, or, not", body:[
      "Three **logical operators** build bigger questions from smaller ones:",
      {table:[
        ["Operator","Name","True when…"],
        ["`a && b`","and","**both** a and b are true"],
        ["`a || b`","or","**at least one** of them is true"],
        ["`!a`","not","a is false (it flips true and false)"]
      ]},
      {code:'const age = 30;\nconst isMember = true;\n\nconst freeEntry = age < 5 || isMember;\nconsole.log(freeEntry);\n\nconst canVolunteer = age >= 16 && age <= 80;\nconsole.log(canVolunteer);\nconsole.log(!isMember);', lang:"js", label:"Garden club rules"},
      {ex:"true\ntrue\nfalse", label:"Console output", mono:true},
      "`freeEntry` is true because `isMember` is true: one true side is enough for `||`. `canVolunteer` is true because both sides are true. `!isMember` flips true to false.",
      "Write each side in full. `age >= 16 && <= 80` is a SyntaxError, because `<= 80` on its own doesn’t say **what** is compared with 80.",
      {tip:"The `&` and `|` keys: on most Android keyboards, `&` is on the first page of symbols and `|` on the second (**=\\<**). The `|` is a straight up-and-down line, not the letter l or I."}
    ]},
    {h:"Values that count as false", body:[
      "An `if` doesn’t need a real boolean. JavaScript converts whatever you give it. A few values count as false; they are called **[[truthy-falsy|falsy]]**: `false`, `0`, `\"\"` (the empty string), `null`, `undefined` and `NaN`. Everything else is **truthy**, including `\"0\"`, `\"false\"` and `\" \"` (a space).",
      {code:'const nickname = "";\nif (nickname) {\n  console.log(`Hi, ${nickname}`);\n} else {\n  console.log("Hi, friend");\n}', lang:"js", label:"An empty string is falsy"},
      {ex:"Hi, friend", label:"Console output", mono:true},
      "`if (nickname)` reads as “if there is a nickname”. The empty string is falsy, so the `else` block runs.",
      {warn:"The zero trap: if someone orders `0` plates, `if (plates)` treats it like “no answer”, because 0 is falsy. When 0 is a real answer, compare on purpose: `if (plates >= 0)`."},
      {h:"Your turn 4 · works on a phone · about 5 minutes"},
      "Type the nickname program in **Your first page** and press **Check**: you should see `Hi, friend`. Then try two changes, one at a time:",
      {ol:[
        "Change the first line to `const nickname = \"Kiki\";`. Expected: `Hi, Kiki`.",
        "Change it to `const nickname = \"0\";`. Expected: `Hi, 0`. The string `\"0\"` isn’t empty, so it is truthy, even though the number 0 is falsy."
      ]}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“`=` and `===` do the same thing.”** `=` assigns a value. `===` asks a question and gives true or false.",
        "**“After one block runs, JavaScript checks the `else if`s too.”** Only the first true block runs. The rest are skipped.",
        "**“`\"5\" === 5` is true.”** A string and a number are different types, so `===` says false.",
        "**“`else` needs a condition.”** `else` never has one. It catches everything the conditions above it missed.",
        "**“`\"0\"` and `\"false\"` count as false.”** Any non-empty string is truthy."
      ]}
    ]}
   ],
   try:[
    {id:"t2u4-l3-x9", type:"number", q:"A swimming pool charges by age. What does this log?\n\n`const age = 15;`\n`let price;`\n`if (age < 5) {`\n`  price = 0;`\n`} else if (age < 18) {`\n`  price = 3;`\n`} else {`\n`  price = 6;`\n`}`\n`console.log(price);`", after:2, answer:3, tol:0, unit:"", why:"`15 < 5` is false, so the first block is skipped. `15 < 18` is true, so `price` becomes **3**, and the `else` is skipped.", wrongs:[
      {v:6, tol:0, why:"The `else` only runs when every condition above it is false. `15 < 18` is true."},
      {v:0, tol:0, why:"`15 < 5` is false, so the first block doesn’t run."}
    ]},
    {id:"t2u4-l3-x2", type:"mcq", after:2, q:"Hana’s museum charges children (under 12) 3, adults 8, and seniors (65 and over) 5. She writes:\n\n`if (age >= 12) { price = 8; }`\n`else if (age >= 65) { price = 5; }`\n`else { price = 3; }`\n\nWhat price does a 70-year-old get, and why?", options:[
      {t:"8, because 70 matches `age >= 12` first and the senior check is never reached", ok:true, why:"Right. JavaScript runs the first block whose condition is true. Checking `age >= 65` first (or writing `age >= 12 && age < 65`) fixes it."},
      {t:"5, because 70 is over 65", why:"The senior check never runs. The first condition, `age >= 12`, is already true for 70, and only the first true block runs."},
      {t:"Both 8 and 5, one after the other", why:"An `if … else if … else` chain runs exactly one block: the first whose condition is true."},
      {t:"3, because `else` catches everyone left over", why:"`else` only runs if none of the conditions above it were true. For 70, the first condition was true."}
    ]},
    {id:"t2u4-l3-x1", type:"sort", after:3, q:"Does each expression give `true` or `false`?", buckets:["true","false"], items:[
      {t:"`5 === 5`", b:0, why:"Same type, same value."},
      {t:"`\"5\" === 5`", b:1, why:"A string and a number are different types, and `===` checks the type too."},
      {t:"`\"5\" == 5`", b:0, why:"Loose `==` converts the string to a number first, so it says true. That conversion is why `===` is preferred."},
      {t:"`\"10\" < \"9\"`", b:0, why:"Both are strings, so they’re compared as text, character by character, and \"1\" comes before \"9\". As numbers, 10 < 9 would be false."},
      {t:"`10 > 9 && 2 > 3`", b:1, why:"`&&` needs both sides to be true. 10 > 9 is true, but 2 > 3 is false."},
      {t:"`10 > 9 || 2 > 3`", b:0, why:"`||` needs at least one side to be true, and 10 > 9 is."},
      {t:"`!true`", b:1, why:"`!` flips the value: not true is false."},
      {t:"`NaN === NaN`", b:1, why:"NaN is the one value that isn’t equal to itself. Test with `Number.isNaN(x)`."}
    ]},
    {id:"t2u4-l3-x7", type:"mcq", after:4, q:"Oluwaseun’s order form asks how many extra plates are needed, and stores the answer as a number in `plates`. His code says `if (plates) { … } else { showMessage(\"Please answer\"); }`. A guest types 0. What happens?", options:[
      {t:"The guest is told to answer, because 0 is falsy", ok:true, why:"Right. 0 counts as false in an `if`, so a real answer of 0 is treated like no answer. Check what you mean instead, such as `plates >= 0`, or check for a missing value separately."},
      {t:"The form accepts 0 normally, because a number is always truthy", why:"Numbers aren’t always truthy: 0 (and NaN) are falsy."},
      {t:"JavaScript shows an error, because `if` needs a boolean", why:"`if` accepts any value and converts it. No error; just the wrong branch for 0."},
      {t:"It depends on the browser", why:"Truthy and falsy are defined by the language standard, so every browser behaves the same."}
    ]},
    {id:"t2u4-l3-x8", type:"explain", after:4, q:"A quiz checks `if (answer == 0)`, where `answer` is read from a text box. Someone leaves the box empty and is marked as answering 0. Explain why, and how `===` helps.", hint:"What does an empty box give you? What does `==` do before it compares?", model:"A text box’s value is a string, and an empty box gives the empty string `\"\"`. Loose equality, `==`, converts values before comparing, using rules few people remember, and `\"\" == 0` is true, so the empty answer counts as 0. Strict equality, `===`, asks whether the type and the value are both the same, without converting: `\"\" === 0` is false. So use `===`, convert on purpose with `Number(…)` when you need a number, and check for an empty box first, since `Number(\"\")` is also 0.", points:["Says the empty box gives the empty string", "Says `==` converts before comparing, so `\"\" == 0` is true", "Says `===` compares type and value without converting", "Suggests converting on purpose and checking for an empty box"]}
   ],
   apply:{intro:"Write two decision programs and test them at their edges. Both work in the Web Lab on a phone.", tasks:[
     {t:"Your own price rules (works on a phone, about 15 minutes)", how:[
       "Invent a pricing rule with three cases, for example a bus fare or a workshop: children, adults and a discount group.",
       "In **Your first page**, write `const age = …;` and an `if … else if … else` chain that sets `let price`. Log the price with a template literal.",
       "Test at least four ages, including the exact edges of your rules (such as 12 and 65). Change only the first line each time.",
       "Swap the order of two conditions, and see whether any age now gets the wrong price. Swap them back."
     ], write:"Paste your program. Which ages did you test, and did any edge give a surprise?"},
     {t:"Free delivery (works on a phone, about 10 minutes)", how:[
       "Declare `const total = 35;` and `const isMember = false;`.",
       "Log `Free delivery` when the total is at least 50 **or** the customer is a member. Otherwise log `Delivery costs 4.99`.",
       "Test four cases by changing the two first lines. Expected: 35 and false → `Delivery costs 4.99`; 60 and false → `Free delivery`; 35 and true → `Free delivery`; 50 and false → `Free delivery`."
     ], write:"Paste your program and the four results."}
   ], proof:"Two working decision programs, each tested at its edges, and a note on what changing the order of conditions broke."},
   read:[
     {book:"mdn", where:"Dynamic scripting with JavaScript → Making decisions in your code — conditionals"},
     {book:"ejs", where:"Chapter 1, “Values, Types, and Operators”, sections “Boolean values” and “Logical operators”, and Chapter 2, “Program Structure”, section “Conditional execution”"}
   ]
  },
  /* ===================== LESSON 7 · Lists and loops ===================== */
  {id:"t2u4-l9", title:"Lists and loops", minutes:85,
   hook:{q:"`const days = [\"Mon\", \"Tue\", \"Wed\"];` What is `days[1]`?", options:["\"Mon\"","\"Tue\"","\"Wed\"","undefined"], answer:1, reveal:"It is \"Tue\". JavaScript numbers the items of a list from 0, so \"Mon\" is item 0 and \"Tue\" is item 1. Most programming languages count this way. This lesson covers lists, called arrays, and loops: code that repeats a job for every item."},
   goals:[
     "Create arrays, read items by their index from 0, and use `length`, `push` and `includes`",
     "Visit every item with `for...of`, and keep a running total",
     "Count with a classic `for` loop, and avoid the off-by-one mistake",
     "Repeat with `while` until something changes, and follow a loop round by round in a table",
     "Explain why a loop can run forever, and keep infinite loops on paper only"
   ],
   learn:[
    {h:"Arrays: lists in order", body:[
      {lead:"An array keeps many values under one name, in order."},
      "**Time for this lesson:** about 20 minutes of reading and about 65 minutes of practice. All four **Your turn** tasks and both Apply tasks **work on a phone**.",
      "An **[[array]]** is a list of values in square brackets `[ ]`, separated by commas. Each item has a position number called its **[[js-array-index|index]]**, and **counting starts at 0**:",
      {code:'const guests = ["Amara", "Kenji", "Lucía"];\nconsole.log(guests[0]);\nconsole.log(guests.length);\nconsole.log(guests[guests.length - 1]);\n\nguests.push("Tomás");\nconsole.log(guests.length);\nconsole.log(guests.includes("Kenji"));', lang:"js", label:"A guest list"},
      {ex:"Amara\n3\nLucía\n4\ntrue", label:"Console output", mono:true},
      {list:[
        "`guests[0]` is the **first** item. The last item’s index is always `length - 1`, because counting started at 0.",
        "`length` is a property: how many items there are.",
        "`push(…)` is a method that adds an item to the end. `includes(…)` asks whether a value is in the list.",
        "Asking for an index that doesn’t exist, such as `guests[9]`, gives `undefined`, not an error. So typos here are quiet.",
        "The array is a `const`, yet `push` still works. `const` only stops the **name** from pointing to a different array. The array’s contents can still change."
      ]},
      "Why start at 0? The index says **how far from the start** an item is. The first item is 0 steps along.",
      {tip:"**In the Web Lab**, a whole array is shown as `[\"Amara\",\"Kenji\",\"Lucía\"]`, with no spaces. A computer browser’s Console shows it a little differently, but it is the same array. The `[` and `]` keys are on the second page of symbols on most Android keyboards (**=\\<**)."},
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "Type this in **Your first page**, between `<script>` and `<\/script>`, and press **Check**:",
      {code:'const plants = ["basil", "mint", "fern"];\nconsole.log(plants[2]);\nplants.push("sage");\nconsole.log(plants.length);\nconsole.log(plants);\nconsole.log(plants.includes("rose"));', lang:"js", label:"Type this", weblab:"wl-first-page"},
      {ex:"fern\n4\n[\"basil\",\"mint\",\"fern\",\"sage\"]\nfalse", label:"Expected Console output", mono:true},
      "Now log `plants[0]` and `plants[plants.length - 1]`. You should see `basil` and `sage`."
    ]},
    {h:"for...of: once for each item", body:[
      "A **[[loop]]** repeats a block of code. The simplest way to visit every item in an array is a **`for...of`** loop:",
      {code:'const prices = [3.5, 2, 4.25];\nlet total = 0;\n\nfor (const price of prices) {\n  total = total + price;\n}\nconsole.log(total);', lang:"js", label:"Adding up a basket"},
      {ex:"9.75", label:"Console output", mono:true},
      "Read it as “for each `price` of `prices`, run the block”. The first time round, `price` is 3.5; then 2; then 4.25. Then there are no items left, so the loop ends and the next line runs. `total` is a `let` because it changes. `price` can be a `const`, because each time round it is a fresh variable.",
      {h:"Following a loop round by round"},
      "To understand a loop, follow it on paper with a small table: one row per round, one column per variable. Programmers call this **tracing**.",
      {table:[
        ["Round","`price`","`total` after the round"],
        ["Before the loop","–","0"],
        ["1","3.5","3.5"],
        ["2","2","5.5"],
        ["3","4.25","9.75"]
      ]},
      {fig:'<svg viewBox="0 0 340 300"><defs><marker id="t2u4a4" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><text x="10" y="18">prices = [3.5, 2, 4.25]</text><rect class="d-gold" x="10" y="28" width="100" height="32" rx="4" stroke-width="1.5"/><text x="60" y="49" text-anchor="middle">3.5</text><rect class="d-gold" x="120" y="28" width="100" height="32" rx="4" stroke-width="1.5"/><text x="170" y="49" text-anchor="middle">2</text><rect class="d-gold" x="230" y="28" width="100" height="32" rx="4" stroke-width="1.5"/><text x="280" y="49" text-anchor="middle">4.25</text><text class="s" x="60" y="76" text-anchor="middle">index 0</text><text class="s" x="170" y="76" text-anchor="middle">index 1</text><text class="s" x="280" y="76" text-anchor="middle">index 2</text><text class="s" x="10" y="98">length is 3, so the last index is 2</text><path class="d-lup" d="M30,150 L120,122 L210,150 L120,178 Z" stroke-width="2"/><text x="120" y="155" text-anchor="middle">another item?</text><path class="d-ink" d="M120,178 L120,206" stroke-width="2" marker-end="url(#t2u4a4)"/><text class="s" x="128" y="198">yes</text><rect class="d-sage" x="30" y="210" width="180" height="48" rx="6" stroke-width="2"/><text x="120" y="230" text-anchor="middle">price = next item</text><text x="120" y="249" text-anchor="middle">run the { } block</text><path class="d-ink" d="M30,234 L14,234 L14,150 L26,150" stroke-width="2" marker-end="url(#t2u4a4)"/><path class="d-ink" d="M210,150 L246,150" stroke-width="2" marker-end="url(#t2u4a4)"/><text class="s" x="228" y="142" text-anchor="middle">no</text><rect class="d-panel" x="250" y="134" width="80" height="32" rx="6" stroke-width="1.5"/><text x="290" y="155" text-anchor="middle">carry on</text><text class="s" x="10" y="286">The block runs once per item: three times here.</text></svg>', alt:"Top: an array of three prices, 3.5, 2 and 4.25, in boxes labeled index 0, index 1 and index 2. A note says length is 3, so the last index is 2. Below is a loop flowchart. A diamond asks another item? Yes leads to a box saying price = next item, run the block, with an arrow looping back to the diamond. No leads to carry on.", cap:"A `for...of` loop asks “another item?” before every round, and stops when the answer is no."},
      "You will often see a shorter way to write the running total: `total += price;` means the same as `total = total + price;`. Both are fine.",
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "Type the basket program in **Your first page**, from top to bottom, and type the closing `}` last. (Why this order matters is explained at the end of the lesson.) Use your own four prices. Before you press **Check**, trace it on paper with a table like the one above. Your last `total` should match the Console output."
    ]},
    {h:"The classic for loop", body:[
      "Sometimes you need the position number too, for example to number the steps of a recipe. The **classic `for` loop** has three parts in its brackets, separated by semicolons:",
      {code:'const steps = ["Wash", "Chop", "Fry"];\n\nfor (let i = 0; i < steps.length; i++) {\n  console.log(`${i + 1}. ${steps[i]}`);\n}', lang:"js", label:"Numbered steps"},
      {ex:"1. Wash\n2. Chop\n3. Fry", label:"Console output", mono:true},
      {ol:[
        "`let i = 0` runs **once**, before anything else. It creates a counter, `i`. (Short names like `i` are fine for counters.)",
        "`i < steps.length` is checked **before every round**. While it is true, the block runs; when it is false, the loop ends.",
        "`i++` runs **after every round**. It is short for `i = i + 1`."
      ]},
      "Inside the block, `steps[i]` is the item at position `i`, and `i + 1` turns 0, 1, 2 into the human numbers 1, 2, 3.",
      "The condition is `i < steps.length`, not `<=`. With `<=`, the loop would also run with `i` equal to 3, and log `4. undefined`. This is the classic **[[off-by-one|off-by-one]]** mistake: one round too many, or one too few.",
      {h:"Your turn 3 · works on a phone · about 6 minutes"},
      "Type the numbered steps in **Your first page**, from top to bottom, with your own four recipe steps. Press **Check**: you should see four numbered lines. Then make the off-by-one mistake on purpose:",
      {ol:[
        "Change `<` to `<=` in the loop’s brackets. Press **Check**. There is now a fifth line: `5. undefined`. The loop ran with `i` equal to 4, and `steps[4]` doesn’t exist. (Inside a template literal, `undefined` becomes the word “undefined”, so the Lab shows it here.)",
        "Change `<=` back to `<`."
      ]}
    ]},
    {h:"while: repeat until something changes", body:[
      "A **`while` loop** has only a condition. It suits jobs where you don’t know in advance how many rounds you need:",
      {code:'let seedlings = 1;\nlet weeks = 0;\nwhile (seedlings < 100) {\n  seedlings = seedlings * 2;\n  weeks = weeks + 1;\n}\nconsole.log(weeks);', lang:"js", label:"How many weeks until there are 100 seedlings?"},
      {ex:"7", label:"Console output", mono:true},
      "The number of seedlings doubles every week. Trace it:",
      {table:[
        ["Week","`seedlings` at the end","Still under 100?"],
        ["1","2","yes"],
        ["2","4","yes"],
        ["3","8","yes"],
        ["4","16","yes"],
        ["5","32","yes"],
        ["6","64","yes"],
        ["7","128","no: the loop stops"]
      ]},
      "The line `seedlings = seedlings * 2;` is the one that **moves toward the end**. Each round, `seedlings` grows, so one day `seedlings < 100` becomes false.",
      {h:"Your turn 4 · works on a phone · about 8 minutes"},
      "A savings jar starts with 10 and grows by 15 each week. How many weeks until it holds at least 100? First, trace it on paper. Then type this in **Your first page**, **from top to bottom, closing `}` last**:",
      {code:'let jar = 10;\nlet weeks = 0;\nwhile (jar < 100) {\n  jar = jar + 15;\n  weeks = weeks + 1;\n}\nconsole.log(`${weeks} weeks, ${jar} in the jar`);', lang:"js", label:"Trace first, then type this", weblab:"wl-first-page"},
      {h:"Answer to Your turn 4"},
      {table:[
        ["Week","`jar` at the end","Still under 100?"],
        ["1","25","yes"],
        ["2","40","yes"],
        ["3","55","yes"],
        ["4","70","yes"],
        ["5","85","yes"],
        ["6","100","no: the loop stops"]
      ]},
      "The Console output should be `6 weeks, 100 in the jar`. After week 6, `jar < 100` is false (100 isn’t less than 100), so the loop stops."
    ]},
    {h:"Infinite loops: on paper only", body:[
      "A loop stops only when its condition becomes false. If nothing inside the loop moves toward the end, it runs forever. This is an **infinite loop**. **Don’t type this one**; just read it:",
      {code:'// Do NOT type or run this: it never stops\nlet count = 0;\nwhile (count < 5) {\n  console.log(count);\n  // forgot: count = count + 1;\n}', lang:"js", label:"An infinite loop (read only)"},
      "`count` stays 0, so `count < 5` is true forever. The page freezes, because the browser is busy with your loop and can’t do anything else.",
      {warn:"**Why the Web Lab needs care.** The Lab runs your code by itself as you type, and it saves your code. It catches obvious endless loops, like the one above, and doesn’t run them. But it can’t catch every one. A loop it misses freezes the page, and because the code was saved, the page can freeze again when you open it. So: type loops **from top to bottom, closing `}` last**, and never delete the line that moves a finished loop toward its end. While the closing `}` is missing, the code can’t run at all, so it can’t freeze."},
      "Three checks keep you safe when you write a loop:",
      {list:[
        "**Prefer `for...of`** for arrays. It stops by itself when the items run out.",
        "**Find the line that moves toward the end.** In a `while` loop, it is a line such as `count = count + 1`. In a classic `for`, it is the third part, `i++`.",
        "**Check the direction.** `for (let i = 10; i > 0; i++)` counts **up** while waiting for `i` to get small, so it never ends."
      ]},
      {key:"Every loop needs an exit: a condition that will become false, and a line inside that moves toward it."}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“The first item is `list[1]`.”** It is `list[0]`. The last is `list[list.length - 1]`.",
        "**“A `const` array can’t change.”** You can still `push` to it. You can’t point the name at a different array.",
        "**“`<=` and `<` are nearly the same in a loop.”** One extra round reads past the end: the off-by-one mistake.",
        "**“A frozen page means the computer is broken.”** It means a loop never ends. Close the tab and fix the loop.",
        "**“`total += price` is a different idea.”** It is a short way to write `total = total + price`."
      ]}
    ]}
   ],
   try:[
    {id:"t2u4-l3-x3", type:"number", after:0, q:"`const days = [\"Mon\", \"Tue\", \"Wed\", \"Thu\", \"Fri\"];`\n\nWhat index do you write inside `days[ ]` to get `\"Thu\"`?", answer:3, tol:0, unit:"", why:"Indexes start at 0: Mon is 0, Tue 1, Wed 2, **Thu 3**, Fri 4.", wrongs:[
      {v:4, tol:0, why:"That counts from 1, as people usually do. Array indexes start at 0, so Thu is at 3 (and `days[4]` is Fri)."},
      {v:5, tol:0, why:"5 is the array’s `length`. The last valid index is 4, and Thu is at 3."}
    ]},
    {id:"t2u4-l9-x1", type:"number", q:"Trace this loop. What is logged?\n\n`let total = 0;`\n`for (const n of [4, 6, 5]) {`\n`  total = total + n * 2;`\n`}`\n`console.log(total);`", after:1, answer:30, tol:0, unit:"", why:"Round 1 adds 4 × 2 = 8, so total is 8. Round 2 adds 12: 20. Round 3 adds 10: **30**.", wrongs:[
      {v:15, tol:0, why:"That adds 4 + 6 + 5 and forgets the `* 2`. Each round adds `n * 2`."},
      {v:20, tol:0, why:"That stops after two rounds. The loop runs once for each of the three items."}
    ]},
    {id:"t2u4-l3-x5", type:"order", after:2, q:"Put the steps of `for (let i = 0; i < 3; i++) { … }` in the order they happen.", items:[
      {t:"Run `let i = 0` (only once)", why:"The first part runs once, before the loop starts."},
      {t:"Check `i < 3`: it’s true", why:"The condition is checked before every round, including the first."},
      {t:"Run the block with `i` equal to 0", why:"Because the check was true, the body runs."},
      {t:"Run `i++`, so `i` becomes 1", why:"The third part runs after each round."},
      {t:"Check `i < 3` again, and keep repeating until it’s false", why:"The loop goes round with i = 1 and i = 2; when i reaches 3, the check is false."},
      {t:"Leave the loop and run the line after it", why:"A false check ends the loop."}
    ]},
    {id:"t2u4-l3-x4", type:"number", after:2, q:"What does this log?\n\n`let total = 0;`\n`for (let i = 1; i <= 4; i++) {`\n`  total = total + i * 2;`\n`}`\n`console.log(total);`", answer:20, tol:0, unit:"", why:"`i` takes the values 1, 2, 3 and 4 (the condition is `<=`, so 4 is included). Each round adds `i * 2`: 2 + 4 + 6 + 8 = **20**.", wrongs:[
      {v:12, tol:0, why:"That stops at i = 3 (2 + 4 + 6). The condition is `i <= 4`, so the round with i = 4 also runs and adds 8."},
      {v:10, tol:0, why:"That adds 1 + 2 + 3 + 4 and forgets the `* 2`. Multiplication happens before the addition here: each round adds i × 2."},
      {v:30, tol:0, why:"That starts i at 0 and goes to 5, or adds an extra round. The loop starts at 1 and stops after 4."}
    ]},
    {id:"t2u4-l9-x2", type:"number", q:"How many times does the block run?\n\n`let money = 5;`\n`let rounds = 0;`\n`while (money < 60) {`\n`  money = money + 20;`\n`  rounds = rounds + 1;`\n`}`", after:3, answer:3, tol:0, unit:"times", why:"Trace it: 5 → 25 (round 1), 45 (round 2), 65 (round 3). Now `65 < 60` is false, so the loop stops after **3** rounds.", wrongs:[
      {v:2, tol:0, why:"After two rounds `money` is 45, which is still less than 60, so a third round runs."},
      {v:4, tol:0, why:"After round 3, `money` is 65, and `65 < 60` is false, so there is no fourth round."}
    ]},
    {id:"t2u4-l3-x6", type:"spot", after:4, q:"This loop never ends. Tap the line that causes it.", ask:"causes the infinite loop", mono:true, parts:[
      {t:"let count = 0;", flag:false, why:"Starting a counter at 0 is fine."}, "\n", {t:"while (count < 5) {", flag:false, why:"A sensible condition, as long as something inside makes count grow."}, "\n  ", {t:"console.log(count);", flag:false, why:"Logging doesn’t change anything, so it isn’t the cause."}, "\n  ", {t:"count + 1;", flag:true, why:"This works out count + 1 and throws the answer away: nothing is assigned. `count` stays 0 for ever. It should be `count = count + 1;` (or `count++;`)."}, "\n}"
    ]}
   ],
   apply:{intro:"Write loops of your own and check them against a trace. Both tasks work in the Web Lab on a phone. Type every loop from top to bottom, closing `}` last.", tasks:[
     {t:"Your shopping total (works on a phone, about 15 minutes)", how:[
       "In **Your first page**, make an array of five prices from a real shopping trip or receipt.",
       "Add them up with `for...of` and a running total. Log the total with `toFixed(2)`.",
       "Trace the loop on paper first, and compare your last row with the Console output.",
       "Use `push` to add a sixth price **before** the loop, and check that the total changes by that amount."
     ], write:"Paste your code, your trace table and the output."},
     {t:"Countdown (works on a phone, about 10 minutes)", how:[
       "Write a classic `for` loop that logs 5, 4, 3, 2, 1: start `i` at 5, keep going while `i > 0`, and use `i--` (short for `i = i - 1`).",
       "Check that the Console shows exactly five lines.",
       "On paper only: what would happen with `i++` instead of `i--`? (The Lab would refuse to run it and warn you that it counts the wrong way.)"
     ], write:"Paste your loop and its output, and your answer about `i++`."}
   ], proof:"A shopping total that matches a paper trace, and a countdown loop that logs exactly 5, 4, 3, 2, 1."},
   read:[
     {book:"mdn", where:"Dynamic scripting with JavaScript → Arrays; Looping code"},
     {book:"ejs", where:"Chapter 2, “Program Structure”, sections “while and do loops” to “Updating bindings succinctly”, and Chapter 4, “Data Structures: Objects and Arrays”, sections “Data sets” and “Array loops”"}
   ]
  },
  /* ===================== LESSON 8 · Functions ===================== */
  {id:"t2u4-l4", title:"Functions", minutes:80,
   hook:{q:"Ana writes `function double(n) { n * 2; }` and then `console.log(double(5));`. What is logged?", options:["10","5","undefined","An error"], answer:2, reveal:"It logs `undefined`. The function works out 10 and then throws it away, because nothing sends the result back. To hand a value back, a function needs the word `return`: `return n * 2;`. This lesson shows how functions take values in, give values back, and keep their own variables to themselves."},
   goals:[
     "Declare a function and call it, and pass values in through parameters",
     "Use `return` to send a result back, and tell it apart from `console.log`",
     "Explain scope: which variables can be seen inside and outside a function or block",
     "Read and write arrow functions"
   ],
   learn:[
    {h:"Why functions?", body:[
      {lead:"A function is a named, reusable piece of code. You write the steps once, then run them whenever you need them by calling the name."},
      "**Time for this lesson:** about 15 minutes of reading and about 65 minutes of practice. All five **Your turn** tasks and the Apply task **work on a phone**.",
      "Think of a recipe card. You write “Pancakes” at the top and the steps below, once. After that, saying “make pancakes” is enough. A **[[function-js|function]]** is a recipe card for the computer. You have already used built-in functions and methods: `console.log(…)`, `Number(…)`, `toUpperCase()`. Now you write your own.",
      {code:'function greet(person) {\n  console.log(`Hello, ${person}!`);\n}\n\ngreet("Amara");\ngreet("Kenji");', lang:"js", label:"Declaring and calling a function"},
      {ex:"Hello, Amara!\nHello, Kenji!", label:"Console output", mono:true},
      {list:[
        "The keyword `function` **declares** a function: it creates it and gives it a name, here `greet`.",
        "`person` in round brackets is a **[[parameter]]**: a name for the value the function will receive.",
        "The **body** is the code in curly braces. It can use `person` like any variable.",
        "Declaring a function shows nothing. It runs only when it is **called**: its name followed by round brackets, such as `greet(\"Amara\")`. Calling it twice runs the body twice.",
        "The name alone, `greet` without brackets, is the function itself, used as a value. Nothing runs. Lesson 11 uses this to hand a function to a button."
      ]},
      "Functions also give an idea a **name**. A line like `splitBill(60, 4)` says what it does. The details are in one place, so a fix there fixes every use.",
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "Type the `greet` program in **Your first page**, from top to bottom, and press **Check**. You should see the two greetings. Then add a third call with your own name, and check that a third line appears. Finally, delete both `greet(…)` calls: Console output should be empty, because declaring a function doesn’t run it."
    ]},
    {h:"Parameters and arguments", body:[
      "A **parameter** is a placeholder name in the function’s definition. An **argument** is the actual value you pass in when you call it. When the function runs, each parameter takes the value of the matching argument, **by position**: first to first, second to second.",
      {code:'function splitBill(total, people) {\n  console.log(total / people);\n}\n\nsplitBill(60, 4);\nsplitBill(90, 3);\nsplitBill(4, 60);', lang:"js", label:"Two parameters"},
      {ex:"15\n30\n0.06666666666666667", label:"Console output", mono:true},
      "In `splitBill(60, 4)`, the first argument (60) becomes `total` and the second (4) becomes `people`. Swap them, as in the last call, and you get 0.0666…: JavaScript can’t know what you meant.",
      "Leave an argument out and that parameter is `undefined`. You can give a parameter a **default value** to use when its argument is missing:",
      {code:'function welcome(person = "friend") {\n  console.log(`Welcome, ${person}!`);\n}\nwelcome();\nwelcome("Mei");', lang:"js", label:"A default value"},
      {ex:"Welcome, friend!\nWelcome, Mei!", label:"Console output", mono:true},
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "Write this one yourself in **Your first page**. A function `ticketCost(price, count)` logs the price times the count.",
      {ol:[
        "Declare the function with two parameters. In its body, log `price * count`.",
        "Call it three times: `ticketCost(8, 3)`, `ticketCost(12, 2)` and `ticketCost(5, 10)`.",
        "Press **Check**. Expected: `24`, `24` and `50`.",
        "Give `count` a default of 1: write `count = 1` in the brackets. Add the call `ticketCost(8)`. Expected: a fourth line, `8`."
      ]}
    ]},
    {h:"Return values", body:[
      "So far, the functions only **showed** their answers with `console.log`. Usually you want the answer **back**, so the program can use it. The word **`return`** does two things: it sends a value back to the code that called the function, and it **ends** the function straight away. The value that comes back is the **[[return-value|return value]]**.",
      {code:'function splitBill(total, people) {\n  return total / people;\n}\n\nconst share = splitBill(60, 4);\nconsole.log(share);\nconsole.log(`With a 5 tip each: ${share + 5}`);', lang:"js", label:"Returning a value"},
      {ex:"15\nWith a 5 tip each: 20", label:"Console output", mono:true},
      "`splitBill(60, 4)` is replaced by its return value, 15. `const share` stores it, and the next lines can use it in a calculation, like any other value.",
      {fig:'<svg viewBox="0 0 340 312"><defs><marker id="t2u4a5" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><rect class="d-panel" x="95" y="8" width="150" height="30" rx="15" stroke-width="1.5"/><text x="170" y="28" text-anchor="middle">splitBill(60, 4)</text><text class="s" x="10" y="58">arguments</text><path class="d-ink" d="M130,38 L100,82" stroke-width="2" marker-end="url(#t2u4a5)"/><path class="d-ink" d="M210,38 L240,82" stroke-width="2" marker-end="url(#t2u4a5)"/><rect class="d-gold" x="58" y="86" width="96" height="26" rx="5" stroke-width="1.5"/><text x="106" y="104" text-anchor="middle">total = 60</text><rect class="d-gold" x="186" y="86" width="104" height="26" rx="5" stroke-width="1.5"/><text x="238" y="104" text-anchor="middle">people = 4</text><text class="s" x="10" y="132">parameters take the values, by position</text><rect class="d-lup" x="20" y="142" width="300" height="62" rx="8" stroke-width="2"/><text x="170" y="166" text-anchor="middle">function splitBill(total, people)</text><text x="170" y="190" text-anchor="middle">{ return total / people; }</text><path class="d-ink" d="M170,204 L170,232" stroke-width="2" marker-end="url(#t2u4a5)"/><text class="s" x="180" y="224">return value</text><rect class="d-sage" x="130" y="236" width="80" height="30" rx="15" stroke-width="2"/><text x="170" y="256" text-anchor="middle">15</text><text class="s" x="10" y="290">The 15 goes back to where the call was:</text><text class="s" x="10" y="306">const share = splitBill(60, 4); stores 15.</text></svg>', alt:"The call splitBill(60, 4) at the top. Arrows take the arguments 60 and 4 down into the parameters total = 60 and people = 4. They feed a box containing function splitBill(total, people) with the body return total / people. An arrow labeled return value leads to 15. A note says the 15 goes back to where the call was, so const share = splitBill(60, 4) stores 15.", cap:"Arguments go in, parameters receive them, and `return` sends one value back to the place the function was called."},
      "The most common beginner mix-up is between **returning** and **logging**:",
      {code:'function doubleAndLog(n) {\n  console.log(n * 2);\n}\nfunction double(n) {\n  return n * 2;\n}\n\nconst a = doubleAndLog(5);\nconst b = double(5);\nconsole.log(`a is ${a}`);\nconsole.log(`b is ${b}`);', lang:"js", label:"Logging is not returning"},
      {ex:"10\na is undefined\nb is 10", label:"Console output", mono:true},
      "`doubleAndLog(5)` shows 10 to a person, then gives back nothing, so `a` is `undefined`. `double(5)` shows nothing, but hands 10 back, so `b` is 10. `console.log` is for people; `return` is for the program. A function with no `return` gives back `undefined`: that is the answer to the **Guess first** question.",
      {tip:"The templates above use `${a}` so you can see `undefined` in the Web Lab, which shows a bare `undefined` as an empty line. Anything after a `return` in the same block never runs."},
      {h:"Your turn 3 · works on a phone · about 6 minutes"},
      "In **Your first page**, replace the lines between `<script>` and `<\/script>` with this broken function, and press **Check**:",
      {code:'function areaOf(width, height) {\n  width * height;\n}\nconst area = areaOf(3, 5);\nconsole.log(`Area: ${area}`);\nconsole.log(`Twice: ${area * 2}`);', lang:"js", label:"Type this (broken on purpose)", weblab:"wl-first-page"},
      "You should see `Area: undefined` and `Twice: NaN`. The function worked out 15, but didn’t return it, and `undefined * 2` is NaN. Now add the word `return` at the start of line 2 and press **Check** again. Expected: `Area: 15` and `Twice: 30`."
    ]},
    {h:"Scope: where names can be seen", body:[
      "Variables created inside a function exist only inside it. The part of the code where a name can be used is called its **[[js-scope|scope]]**:",
      {code:'function addShipping(price) {\n  const fee = 4;\n  return price + fee;\n}\nconsole.log(addShipping(20));\nconsole.log(fee);', lang:"js", label:"A variable that stays inside", weblab:"wl-js-input"},
      {ex:"24\nJavaScript · line 6\nReferenceError: fee is not defined", label:"What the error page shows", mono:true},
      "`fee` was created inside `addShipping`, so outside it, the name doesn’t exist. `let` and `const` are also limited to the **block** (the `{ }`) they’re created in, including the blocks of `if` and of loops.",
      "Code inside a function **can** see variables from outside it, though:",
      {code:'const taxRate = 0.1;\n\nfunction withTax(price) {\n  return price + price * taxRate;\n}\nconsole.log(withTax(20));', lang:"js", label:"Seeing outward"},
      {ex:"22", label:"Console output", mono:true},
      "Think of one-way windows: you can look out from inside a room, but not into it from outside. This protects you. Two functions can each have a variable called `total` without getting in each other’s way. Keep variables in the smallest scope that works, and pass values in as arguments.",
      {h:"Your turn 4 · works on a phone · about 4 minutes"},
      {ol:[
        "On your error page (**Read what someone types**), delete the old lines and type the `addShipping` program above. Press **Check**. You should see `24` under Console output and the ReferenceError on line 6.",
        "Fix line 6 so it shows the shipping price for an order of 35 instead: `console.log(addShipping(35));`. Press **Check**. Expected: no error, and `24` and `39`."
      ]}
    ]},
    {h:"Arrow functions", body:[
      "There is a shorter way to write a function, called an **[[arrow-function|arrow function]]**. You will see it often in modern code, and Lesson 11 uses it for clicks:",
      {code:'const double = (n) => n * 2;\nconsole.log(double(21));\n\nconst splitBill = (total, people) => {\n  const share = total / people;\n  return share;\n};\nconsole.log(splitBill(60, 4));', lang:"js", label:"Arrow functions"},
      {ex:"42\n15", label:"Console output", mono:true},
      {list:[
        "The parameters go in brackets, then `=>`: an equals sign and a greater-than sign, read as “goes to”.",
        "With one expression and no braces, the result is returned for you: `(n) => n * 2` returns `n * 2`.",
        "With braces, it is an ordinary body, and you need `return`, just like a declared function. Forget it and you get `undefined` again.",
        "Here each arrow function is stored in a `const`. It is called the same way as any function: `double(21)`."
      ]},
      "For now, treat arrow functions and `function` declarations as two ways of writing the same idea. They differ in a few advanced ways that this unit doesn’t need.",
      {h:"Your turn 5 · works on a phone · about 5 minutes"},
      "In **Your first page**, delete the old lines between `<script>` and `<\/script>` first. (A name can be declared only once in a script. If your old `function ticketCost` is still there, the new `const ticketCost` is a SyntaxError, and **Your first page** shows no output at all.) Then write an arrow function `const square = (n) => …;` that returns `n` times `n`. Log `square(4)` and `square(9)`. Expected: `16` and `81`. Then write `ticketCost` from Your turn 2 again, this time as an arrow function that **returns** the cost, and log `ticketCost(8, 3)`. Expected: `24`."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“Declaring a function runs it.”** It only creates it. It runs when you call it with round brackets.",
        "**“`console.log` inside a function gives the answer back.”** It only shows it. Use `return` to give it back.",
        "**“Parameters and arguments are the same thing.”** Parameters are the names in the definition; arguments are the values in the call.",
        "**“A variable made inside a function can be used anywhere.”** It exists only inside that function (its scope).",
        "**“Arrow functions always return by themselves.”** Only without braces. With braces, write `return`."
      ]}
    ]}
   ],
   try:[
    {id:"t2u4-l4-x3", type:"match", after:2, q:"In this code, match each part with its role:\n\n`function splitBill(total, people) { return total / people; }`\n`const share = splitBill(60, 4);`", pairs:[
      ["`splitBill`","The function’s name","The name comes straight after `function`, and it’s what you call."],
      ["`total` and `people`","Parameters","Placeholder names in the definition, which receive values when it’s called."],
      ["`60` and `4`","Arguments","The actual values passed in the call, matched to parameters by position."],
      ["`return total / people;`","Sends the result back to the caller","`return` hands the result back, and `share` stores it (15)."],
      ["`splitBill(60, 4)`","A call that runs the function","A name followed by round brackets runs the function."]
    ]},
    {id:"t2u4-l4-x2", type:"number", after:2, q:"What does `price(3, 4)` return?\n\n`function price(qty, each) {`\n`  return qty * each + 2;`\n`}`", answer:14, tol:0, unit:"", why:"`qty` is 3 and `each` is 4. Multiplication comes first: 3 × 4 = 12, then + 2 = **14**.", wrongs:[
      {v:18, tol:0, why:"That adds first: 3 × (4 + 2). Without brackets, `*` happens before `+`, so it’s 3 × 4 + 2 = 14."},
      {v:9, tol:0, why:"That adds everything: 3 + 4 + 2. The function multiplies qty by each."},
      {v:12, tol:0, why:"That’s 3 × 4 without the + 2. The `return` line adds 2 after multiplying."}
    ]},
    {id:"t2u4-l4-x1", type:"mcq", after:2, q:"Priya writes a function that works out a total and `console.log`s it, with no `return`. The Console shows the right number, but `const total = basketTotal(prices);` leaves `total` as `undefined`. Why?", options:[
      {t:"Without `return`, the function gives back `undefined`", ok:true, why:"Right. `console.log` only displays the value: logging shows the number to a person; returning hands it to the program. Add `return` with the total at the end of the function."},
      {t:"`const` can’t store the result of a function", why:"`const` can store any value, including a function’s return value. There just isn’t one to store yet."},
      {t:"The function ran twice and the second time it was empty", why:"Calling it once runs it once. The problem is that nothing is returned."},
      {t:"The variable name `total` is reserved", why:"`total` is an ordinary name. The `undefined` comes from the missing `return`."}
    ]},
    {id:"t2u4-l4-x4", type:"spot", after:3, q:"Running this script gives `ReferenceError: tip is not defined`. Tap the line that causes it.", ask:"causes the ReferenceError", mono:true, parts:[
      {t:"function addTip(bill) {", flag:false, why:"An ordinary function declaration."}, "\n  ", {t:"const tip = bill * 0.2;", flag:false, why:"Creating `tip` here is fine; it just only exists inside this function."}, "\n  ", {t:"return bill + tip;", flag:false, why:"Inside the function, `tip` is visible, so this works."}, "\n}\n", {t:"console.log(addTip(50));", flag:false, why:"Calls the function and logs 60. No problem."}, "\n", {t:"console.log(tip);", flag:true, why:"`tip` is local to `addTip`. Outside the function it doesn’t exist, so this line throws the ReferenceError. Use the returned value instead."}
    ]},
    {id:"t2u4-l4-x8", type:"explain", after:2, q:"Explain the difference between a function that `return`s its result and one that only `console.log`s it. Use `splitBill(60, 4)` as your example.", hint:"Can the rest of the program use what appears in the Console?", model:"`console.log` only shows a value to a human in the Console. The program can’t use it. Suppose `splitBill` only logged its answer. Then `const share = splitBill(60, 4)` would give `undefined`, because a function with no `return` hands back `undefined`. The code couldn’t show 15 on the page or add a tip to it. `return` sends the value back to the code that called the function, and ends the function straight away. With `return total / people`, `share` holds 15 and the program can use it however it likes.", points:["Says console.log only displays a value for a person", "Says a function without `return` gives back `undefined`", "Says `return` hands the value back to the calling code", "Uses the example to show the returned value (15) can be stored or reused"]}
   ],
   apply:{intro:"Write three small functions that return values, and use their results. Works in the Web Lab on a phone, or in `script.js` on a computer.", tasks:[
     {t:"Three small functions (works on a phone, about 20 minutes)", how:[
       "Write `function splitBill(total, people)` that **returns** the share. Call it with three different bills, and log each result in a template literal.",
       "Add a third parameter, `tipPercent`, with a default of 10, and include the tip in the result: `total + total * tipPercent / 100`, divided by `people`. Expected: `splitBill(60, 4)` is now 16.5, and `splitBill(60, 4, 0)` is 15.",
       "Write `const toMinutes = (hours) => hours * 60;` and log `toMinutes(2.5)`. Expected: `150`.",
       "Write `function initials(first, last)` that returns the first letter of each name in capitals. Hint: `first[0]` is the first character of a string, just like the first item of an array. Expected: `initials(\"amara\", \"okafor\")` is `AO`."
     ], write:"Paste your functions and their results. What happened when you left out the third argument?"}
   ], proof:"Three functions that return values: `splitBill` with a default tip, an arrow function, and `initials`, with Console output that matches the expected values."},
   read:[
     {book:"mdn", where:"Dynamic scripting with JavaScript → Functions — reusable blocks of code; Build your own function; Function return values"},
     {book:"ejs", where:"Chapter 3, “Functions” (Defining a function, Bindings and scopes, Arrow functions, Optional arguments)"}
   ]
  },
  /* ===================== LESSON 9 · Objects ===================== */
  {id:"t2u4-l10", title:"Objects: values with named parts", minutes:70,
   hook:{q:"`const pet = { name: \"Biscuit\", age: 4 };` What does `pet.age + 1` give?", options:["5","\"41\"","undefined","An error"], answer:0, reveal:"It gives 5. `pet.age` reads the value stored under the name `age`, which is the number 4, and 4 + 1 is 5. A value like `pet`, with named parts, is called an object. This lesson shows how to make objects, read and change their parts, and loop over a list of them."},
   goals:[
     "Create objects with properties, and read them with dot and bracket notation",
     "Change and add properties, and explain why a missing property gives `undefined`",
     "Write a method and call it",
     "Loop over an array of objects to list, count or total them"
   ],
   learn:[
    {h:"Objects: values with named parts", body:[
      {lead:"An array keeps values in numbered order. An object keeps values under names, like a labeled card."},
      "**Time for this lesson:** about 15 minutes of reading and about 55 minutes of practice. All four **Your turn** tasks and the Apply task **work on a phone**.",
      "An **[[object]]** is written in curly braces. Inside, each part is a name, a colon and a value, with commas between the parts. Each name–value pair is a **[[js-property|property]]**:",
      {code:'const book = {\n  title: "The Shared Garden",\n  pages: 320,\n  borrowed: false\n};\n\nconsole.log(book.title);\nconsole.log(book["pages"]);\nconsole.log(book.pages - 20);\nconsole.log(book);', lang:"js", label:"A library book"},
      {ex:"The Shared Garden\n320\n300\n{\"title\":\"The Shared Garden\",\"pages\":320,\"borrowed\":false}", label:"Console output in the Web Lab", mono:true},
      {list:[
        "**Dot notation**, `book.title`, reads a property. This is the usual way.",
        "**Bracket notation**, `book[\"pages\"]`, does the same, with the property’s name as a string in square brackets.",
        "A property’s value can be used in a calculation like any other value: `book.pages - 20` is 300.",
        "The Web Lab shows a whole object on one line, with quotes around the names. A computer browser’s Console shows it a little differently, but it is the same object."
      ]},
      "The values can be anything: strings, numbers, booleans, even arrays: `{ name: \"Sione\", skills: [\"guitar\", \"first aid\"] }`.",
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "In **Your first page**, between `<script>` and `<\/script>`, type an object about a plant:",
      {code:'const plant = {\n  name: "Basil",\n  waterPerWeek: 3,\n  indoor: true\n};\nconsole.log(plant.name);\nconsole.log(plant.waterPerWeek * 4);\nconsole.log(plant["indoor"]);', lang:"js", label:"Type this", weblab:"wl-first-page"},
      {ex:"Basil\n12\ntrue", label:"Expected Console output", mono:true},
      "Then add a fourth property of your own, such as `color: \"green\"` (remember the comma after `true`), and log it with dot notation."
    ]},
    {h:"Changing and adding properties", body:[
      {code:'const book = { title: "Atlas", pages: 120, borrowed: false };\n\nbook.borrowed = true;\nbook.dueDays = 14;\nconsole.log(book.borrowed);\nconsole.log(book.dueDays);\nconsole.log(`Author: ${book.author}`);\nconsole.log(`Pages: ${book.pagse}`);', lang:"js", label:"Change, add, and read what isn’t there"},
      {ex:"true\n14\nAuthor: undefined\nPages: undefined", label:"Console output", mono:true},
      {list:[
        "Assigning to a property changes it: `borrowed` is now `true`.",
        "Assigning to a new name adds a property: the book now has `dueDays`.",
        "Reading a property that doesn’t exist gives `undefined`, **not an error**. So a typo such as `book.pagse` also gives `undefined` without any warning. When you see an unexpected `undefined`, check the spelling of the property name.",
        "`book` is a `const`, but its properties can still change. As with arrays, `const` only fixes which object the name points to."
      ]},
      {h:"Your turn 2 · works on a phone · about 4 minutes"},
      "Add these three lines under your plant code from Your turn 1, and press **Check**:",
      {code:'plant.waterPerWeek = 2;\nplant.potSize = "medium";\nconsole.log(`${plant.name}: water ${plant.waterPerWeek} times, ${plant.potsize} pot`);', lang:"js", label:"Add these lines", weblab:"wl-first-page"},
      "You should see `Basil: water 2 times, undefined pot`. Find the typo (look at the capital letters) and fix it. Expected: `Basil: water 2 times, medium pot`."
    ]},
    {h:"Methods", body:[
      "A property’s value can also be a **function**. Then the property is called a **[[js-method|method]]**. You have called methods since Lesson 4: `toUpperCase` is a method of strings, and `push` is a method of arrays. You can write your own:",
      {code:'const counter = {\n  count: 0,\n  add: function () {\n    this.count = this.count + 1;\n    return this.count;\n  }\n};\n\ncounter.add();\nconsole.log(counter.add());\nconsole.log(counter.count);', lang:"js", label:"A method"},
      {ex:"2\n2", label:"Console output", mono:true},
      {list:[
        "`add: function () { … }` follows the same pattern as every property: a name, a colon and a value. Here the value is a function with no parameters.",
        "Inside a method, **`this`** means the object the method was called on. In `counter.add()`, `this` is `counter`, so `this.count` is `counter.count`.",
        "`counter.add()` is called twice: the first call makes `count` 1, and the second makes it 2 and returns 2."
      ]},
      "You will often see a shorter way to write the same method. Both mean exactly the same thing:",
      {code:'add: function () { … }   // the long form\nadd() { … }              // the short form', lang:"js", label:"Two ways to write a method"},
      {h:"Your turn 3 · works on a phone · about 6 minutes"},
      "In **Your first page**, type this object, which has a method that returns a sentence:",
      {code:'const book = {\n  title: "Atlas",\n  pages: 120,\n  describe: function () {\n    return `${this.title} has ${this.pages} pages.`;\n  }\n};\nconsole.log(book.describe());\nbook.pages = 150;\nconsole.log(book.describe());', lang:"js", label:"Type this", weblab:"wl-first-page"},
      {ex:"Atlas has 120 pages.\nAtlas has 150 pages.", label:"Expected Console output", mono:true},
      "The method reads `this.pages` each time it is called, so after the change it gives the new number. Now rewrite `describe: function () {` in the short form, `describe() {`, and check that the output is the same."
    ]},
    {h:"Arrays of objects", body:[
      "Real data is often a **list of similar things**: books on loan, events in a calendar, plants in a garden. That is an array of objects. A `for...of` loop with an `if` inside does a lot of useful work with it:",
      {code:'const loans = [\n  { title: "Atlas", days: 7 },\n  { title: "Poems", days: 21 },\n  { title: "Recipes", days: 14 }\n];\n\nlet longLoans = 0;\nfor (const loan of loans) {\n  if (loan.days > 10) {\n    longLoans = longLoans + 1;\n    console.log(`${loan.title}: ${loan.days} days`);\n  }\n}\nconsole.log(longLoans);', lang:"js", label:"Loans longer than 10 days"},
      {ex:"Poems: 21 days\nRecipes: 14 days\n2", label:"Console output", mono:true},
      {fig:'<svg viewBox="0 0 340 312"><text x="10" y="18">loans: an array of three objects</text><rect class="d-gold" x="10" y="28" width="320" height="36" rx="6" stroke-width="1.5"/><text class="s" x="22" y="51">index 0</text><text class="s mono" x="90" y="51">title: "Atlas"   days: 7</text><rect class="d-sage" x="10" y="72" width="320" height="36" rx="6" stroke-width="2.5"/><text class="s" x="22" y="95">index 1</text><text class="s mono" x="90" y="95">title: "Poems"   days: 21</text><rect class="d-sage" x="10" y="116" width="320" height="36" rx="6" stroke-width="2.5"/><text class="s" x="22" y="139">index 2</text><text class="s mono" x="90" y="139">title: "Recipes" days: 14</text><text x="10" y="180">Each round, loan is one whole object:</text><rect class="d-panel" x="10" y="190" width="320" height="48" rx="6" stroke-width="1.5"/><text class="s mono" x="22" y="210">loan.days &gt; 10 ?</text><text class="s" x="22" y="228">7: no · 21: yes · 14: yes</text><text x="10" y="264">longLoans = 2</text><text class="s" x="10" y="286">The two green rows matched. The index finds an</text><text class="s" x="10" y="302">object; the property name finds a value in it.</text></svg>', alt:"Three rows, labeled index 0, 1 and 2. Row 0: title Atlas, days 7. Row 1: title Poems, days 21. Row 2: title Recipes, days 14. Rows 1 and 2 are highlighted green. Below: each round, loan is one whole object, and the test loan.days > 10 gives 7: no, 21: yes, 14: yes. Result: longLoans = 2. A note says the index finds an object, and the property name finds a value in it.", cap:"An array of objects: the index answers “which one?”, and the property answers “which part of it?”."},
      "Each time round, `loan` is one whole object, so `loan.days` and `loan.title` read that object’s properties. This pattern (loop, check, then count or list) appears in almost every program.",
      {h:"Your turn 4 · works on a phone · about 8 minutes"},
      "In **Your first page**, make an array of four plants, each an object with `name` and `water` (glasses per week). Type from top to bottom, closing `}` last:",
      {code:'const plants = [\n  { name: "Basil", water: 2 },\n  { name: "Fern", water: 5 },\n  { name: "Cactus", water: 0 },\n  { name: "Mint", water: 3 }\n];\nlet total = 0;\nfor (const p of plants) {\n  total = total + p.water;\n}\nconsole.log(`Glasses per week: ${total}`);', lang:"js", label:"Type this", weblab:"wl-first-page"},
      {ex:"Glasses per week: 10", label:"Expected Console output", mono:true},
      "Now add an `if` inside the loop so that it also logs the name of every plant that needs more than 2 glasses. Expected, before the total: `Fern` and `Mint`."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“A missing property causes an error.”** It gives `undefined`, without a warning. Check the spelling.",
        "**“A `const` object can’t change.”** Its properties can change. Only the name can’t point to a different object.",
        "**“`book.title` and `book[\"title\"]` are different.”** They read the same property.",
        "**“A method is a different kind of thing from a property.”** It is a property whose value is a function. Call it with round brackets.",
        "**“`this` means the function.”** Inside a method, `this` means the object before the dot."
      ]},
      {key:"Arrays answer “which one, in what order?”; objects answer “which part?”. Arrays of objects answer both."}
    ]}
   ],
   try:[
    {id:"t2u4-l10-x1", type:"spot", q:"Tap every **property name** in this object.", ask:"a property name", mono:true, after:0, parts:[
      "const ", {t:"event", flag:false, why:"This is the variable’s name, not a property. The properties are inside the braces."}, " = {\n  ", {t:"name", flag:true, why:"A property name: it comes before the colon."}, ": ", {t:"\"Quiz night\"", flag:false, why:"A value: what is stored under `name`."}, ",\n  ", {t:"seats", flag:true, why:"A property name, before the colon."}, ": ", {t:"40", flag:false, why:"A value: the number stored under `seats`."}, ",\n  ", {t:"isFree", flag:true, why:"A property name, before the colon."}, ": ", {t:"true", flag:false, why:"A value: a boolean."}, "\n};"
    ]},
    {id:"t2u4-l4-x6", type:"mcq", after:1, q:"`const pet = { name: \"Biscuit\", age: 4 };` What does `console.log(pet.color);` show?", options:[
      {t:"`undefined`", ok:true, why:"Right. Reading a property that doesn’t exist gives `undefined`, without an error. (So a typo such as `pet.nmae` also gives `undefined`: useful to know when debugging.)"},
      {t:"A ReferenceError", why:"ReferenceErrors are for unknown **variable** names. `pet` exists; a missing property on it just gives `undefined`."},
      {t:"`null`", why:"JavaScript doesn’t use `null` for missing properties; that’s `undefined`. `null` appears only when something is set to it."},
      {t:"An empty string", why:"Nothing is created automatically. A missing property reads as `undefined`."}
    ]},
    {id:"t2u4-l4-x5", type:"sort", after:2, q:"Each line works with `const book = { title: \"Atlas\", describe() { … } }` or with strings and arrays. Is it reading a property or calling a method?", buckets:["Reads a property","Calls a method"], items:[
      {t:"`book.title`", b:0, why:"No round brackets: it just reads the value stored under `title`."},
      {t:"`book.describe()`", b:1, why:"The round brackets call the function stored in `describe`."},
      {t:"`\"hi\".toUpperCase()`", b:1, why:"`toUpperCase` is a string method; the brackets call it."},
      {t:"`guests.length`", b:0, why:"`length` is a property of arrays (and strings), read without brackets."},
      {t:"`guests.push(\"Mei\")`", b:1, why:"`push` is an array method, called with the value to add."},
      {t:"`book[\"title\"]`", b:0, why:"Bracket notation reads a property by its name as a string; no call happens."}
    ]},
    {id:"t2u4-l4-x7", type:"number", after:3, q:"How many plants does this count?\n\n`const plants = [`\n`  { name: \"Basil\", water: 2 },`\n`  { name: \"Fern\", water: 5 },`\n`  { name: \"Cactus\", water: 0 },`\n`  { name: \"Mint\", water: 3 }`\n`];`\n`let thirsty = 0;`\n`for (const p of plants) {`\n`  if (p.water > 1) { thirsty++; }`\n`}`", answer:3, tol:0, unit:"plants", why:"Check each plant’s `water`: Basil 2 > 1 yes, Fern 5 yes, Cactus 0 no, Mint 3 yes. That’s **3**.", wrongs:[
      {v:4, tol:0, why:"That counts every plant. Cactus has `water: 0`, and 0 > 1 is false, so it isn’t counted."},
      {v:10, tol:0, why:"That adds up the water amounts (2 + 5 + 0 + 3). The loop adds 1 to `thirsty` for each matching plant; it never adds the water values."},
      {v:2, tol:0, why:"Check Basil again: 2 > 1 is true. Only Cactus fails the test."}
    ]}
   ],
   apply:{intro:"Model a small list of your own as an array of objects. Works in the Web Lab on a phone, or in `script.js` on a computer.", tasks:[
     {t:"An array of objects of your choice (works on a phone, about 20 minutes)", how:[
       "Pick a small list: books you want to read, plants, a club’s events, a week of meals.",
       "Make an array of at least four objects, each with the same two or three properties (for example `title`, `pages`, `finished`).",
       "Loop over it with `for...of` and log one line per item using a template literal. Keep it to six lines or fewer, because the Lab shows only the last six.",
       "Add an `if` to count the items that match a condition (unfinished books, events this month), and log the count.",
       "Change one object’s property before the loop, and check that the count changes."
     ], write:"Paste your array and the output."}
   ], proof:"An array of at least four objects, with a loop that lists them and counts the ones that match a condition."},
   read:[
     {book:"mdn", where:"Dynamic scripting with JavaScript → JavaScript object basics"},
     {book:"ejs", where:"Chapter 4, “Data Structures: Objects and Arrays” (Properties, Methods, Objects)"}
   ]
  },
  /* ===================== LESSON 10 · Finding and changing the page ===================== */
  {id:"t2u4-l5", title:"Finding and changing the page", minutes:80,
   hook:{q:"A page shows whatever name a visitor types. Someone types `<b>Sam</b>`. Version A displays it with `textContent`; version B with `innerHTML`. What does each show?", options:["Both show **Sam** in bold","A shows the tags exactly as typed; B shows **Sam** in bold","A shows **Sam** in bold; B shows the tags as typed","Both show the tags exactly as typed"], answer:1, reveal:"`textContent` treats everything as plain text, so the visitor sees the angle brackets. `innerHTML` reads the text as HTML and builds a bold element. Bold is harmless, but the same door lets in HTML that runs someone else’s code, which is why `textContent` is the safe choice for anything people type. This lesson shows how JavaScript finds parts of a page and changes them."},
   goals:[
     "Explain the DOM as the browser’s live tree of the page",
     "Find elements with `document.querySelector` and `querySelectorAll`, and recognize `null`",
     "Change text with `textContent`, and explain why `innerHTML` with typed text is risky",
     "Switch classes with `classList` so that CSS changes the look",
     "Explain why a script must run after the elements it looks for, and what `defer` does"
   ],
   learn:[
    {h:"The DOM: the page as a tree", body:[
      {lead:"When a browser reads HTML, it builds a tree of objects in memory. JavaScript changes that tree, and the screen follows."},
      "**Time for this lesson:** about 20 minutes of reading and about 60 minutes of practice. All five **Your turn** tasks and the Apply task **work on a phone**.",
      "That tree is the **[[dom|DOM]]**, short for Document Object Model. Each element of the page becomes an object, with properties you can read and change, such as its text and its classes. Elements inside other elements become their **children**, so the page forms a family tree with `document` at the top. `document` is an object the browser gives every script: it stands for the whole page.",
      {fig:'<svg viewBox="0 0 340 344"><defs><marker id="t2u4a6" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><path class="d-ink" d="M170,32 L170,50 M170,74 L90,92 M170,74 L250,92 M90,116 L90,134 M250,116 L190,134 M250,116 L257,134 M250,116 L315,134" stroke-width="1.5"/><rect class="d-inkf" x="115" y="8" width="110" height="24" rx="12"/><text class="d-panel" x="170" y="25" text-anchor="middle" stroke-width="0">document</text><rect class="d-panel" x="135" y="50" width="70" height="24" rx="5" stroke-width="1.5"/><text x="170" y="67" text-anchor="middle">html</text><rect class="d-panel" x="55" y="92" width="70" height="24" rx="5" stroke-width="1.5"/><text x="90" y="109" text-anchor="middle">head</text><rect class="d-panel" x="215" y="92" width="70" height="24" rx="5" stroke-width="1.5"/><text x="250" y="109" text-anchor="middle">body</text><rect class="d-panel" x="55" y="134" width="70" height="24" rx="5" stroke-width="1.5"/><text x="90" y="151" text-anchor="middle">title</text><rect class="d-lup" x="165" y="134" width="50" height="24" rx="5" stroke-width="1.5"/><text x="190" y="151" text-anchor="middle">h1</text><rect class="d-rose" x="222" y="134" width="70" height="24" rx="5" stroke-width="2"/><text x="257" y="151" text-anchor="middle">button</text><rect class="d-sage" x="298" y="134" width="36" height="24" rx="5" stroke-width="2"/><text x="316" y="151" text-anchor="middle">p</text><text class="s" x="10" y="180">The DOM: the page as a tree of objects</text><rect class="d-rose" x="10" y="196" width="150" height="46" rx="8" stroke-width="2"/><text x="85" y="215" text-anchor="middle">1. You tap</text><text x="85" y="233" text-anchor="middle">the button</text><path class="d-ink" d="M160,219 L176,219" stroke-width="2" marker-end="url(#t2u4a6)"/><rect class="d-lup" x="180" y="196" width="150" height="46" rx="8" stroke-width="2"/><text x="255" y="215" text-anchor="middle">2. The listener</text><text x="255" y="233" text-anchor="middle">function runs</text><path class="d-ink" d="M255,242 L255,262" stroke-width="2" marker-end="url(#t2u4a6)"/><rect class="d-sage" x="180" y="266" width="150" height="46" rx="8" stroke-width="2"/><text x="255" y="285" text-anchor="middle">3. It changes</text><text x="255" y="303" text-anchor="middle">p.textContent</text><path class="d-ink" d="M180,289 L164,289" stroke-width="2" marker-end="url(#t2u4a6)"/><rect class="d-gold" x="10" y="266" width="150" height="46" rx="8" stroke-width="2"/><text x="85" y="285" text-anchor="middle">4. The browser</text><text x="85" y="303" text-anchor="middle">redraws the page</text><path class="d-ink" d="M85,266 L85,246" stroke-width="1.5" stroke-dasharray="4 4" marker-end="url(#t2u4a6)"/><text class="s" x="10" y="336">JavaScript changes the tree; the screen follows.</text></svg>', alt:"Top: a tree. document at the top, then html, which has two children, head and body. head contains title; body contains h1, button and p. Below, a cycle of four steps: 1, you tap the button; 2, the listener function runs; 3, it changes p.textContent; 4, the browser redraws the page, ready for the next tap.", cap:"The DOM tree, and the cycle behind almost every interactive page: an event, a function, a change, a redraw. This lesson covers finding and changing; Lesson 11 adds the tap."},
      "The DOM is **live**. The page source shows the HTML file as it was downloaded. The DOM is the page as it is **now**, including every change your script has made. On a computer, the **Elements** panel of the developer tools (**Inspector** in Firefox) shows the DOM.",
      "Almost every interactive page follows the cycle in the diagram: **find** an element, **listen** for something to happen, **change** the DOM in response. This lesson covers finding and changing. Lesson 11 adds listening."
    ]},
    {h:"Finding elements with querySelector", body:[
      "`document.querySelector(…)` is a method that finds an element. In the brackets you write a **[[selector|CSS selector]]**, as a string: the same kind of selector you write in a style sheet. It gives back the **first** element that matches.",
      {table:[
        ["Selector","Finds"],
        ["`\"h1\"`","The first `<h1>` element"],
        ["`\".price\"`","The first element with `class=\"price\"` (dot = class)"],
        ["`\"#hours\"`","The element with `id=\"hours\"` (hash = id)"],
        ["`\"nav a\"`","The first link inside a `<nav>`"]
      ]},
      "Once you have found an element, its **`textContent`** property is the text inside it. Set `textContent` to a new string, and the page changes:",
      {code:'<h1>Green Corner Garden</h1>\n<p>We grow vegetables together every weekend.</p>\n<p id="hours">Opening hours coming soon.</p>\n<script>\nconst hours = document.querySelector("#hours");\nhours.textContent = "Open Saturday, 9 to 5";\nconsole.log(hours.textContent);\nconsole.log(document.querySelector("#hour"));\n<\/script>', lang:"html", label:"Find and change", weblab:"wl-first-page"},
      {ex:"Open Saturday, 9 to 5\nnull", label:"Console output", mono:true},
      {list:[
        "Line 5 finds the paragraph whose id is `hours`, and stores it in `const hours`.",
        "Line 6 replaces its text. The Preview now says **Open Saturday, 9 to 5**.",
        "Line 8 looks for `#hour`, a typo. Nothing matches, so `querySelector` gives back **`null`**: “deliberately nothing”, from Lesson 3."
      ]},
      "`null` itself is not an error. The error comes on the next line that **uses** it, for example `null.textContent = …`. That gives `TypeError: Cannot set properties of null (setting 'textContent')`. Most often the cause is a typo in the selector: ids and classes must match exactly, capitals included.",
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      {ol:[
        "Open **Your first page**. Add a third line under the paragraph: `<p id=\"hours\">Opening hours coming soon.</p>`.",
        "Replace the script lines with lines 5 to 8 above. Look at the **Preview** as you type: when line 6 is complete, the text changes.",
        "Press **Check**. Console output should show `Open Saturday, 9 to 5` and `null`.",
        "Change `\"#hours\"` on line 5 to `\"#Hours\"`, with a capital H. The Preview goes back to **Opening hours coming soon.**, and Console output is empty: `hours` is `null`, so line 6 stopped the script. Put the small h back."
      ]},
      {h:"Finding every match"},
      "`document.querySelectorAll(…)` gives back **all** the matching elements, in a list that you can loop over with `for...of`:",
      {code:'<ul>\n  <li class="crop">Beans</li>\n  <li class="crop">Kale</li>\n  <li class="crop">Leeks</li>\n</ul>\n<script>\nconst crops = document.querySelectorAll(".crop");\nconsole.log(crops.length);\nfor (const crop of crops) {\n  console.log(crop.textContent);\n}\n<\/script>', lang:"html", label:"querySelectorAll", weblab:"wl-first-page"},
      {ex:"3\nBeans\nKale\nLeeks", label:"Console output", mono:true},
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "In **Your first page**, keep the heading and the first paragraph. Add the list above under them, with the script, and press **Check**. Expected: the output above. Then add a fourth crop, `<li class=\"crop\">Peas</li>`, and check that the count and the list both change."
    ]},
    {h:"Changing text, safely", body:[
      "There is a second way to change what an element shows: **`innerHTML`**. It reads the string you give it **as HTML**, and builds elements from it. With fixed HTML that you wrote yourself, that’s useful. With anything a person typed, it is dangerous:",
      {code:'<p id="note1">Note 1</p>\n<p id="note2">Note 2</p>\n<script>\n// Imagine a visitor typed this into a name box:\nconst typed = \'<img src="x" onerror="alert(1)">\';\ndocument.querySelector("#note1").textContent = typed;\ndocument.querySelector("#note2").innerHTML = typed;\nconsole.log("done");\n<\/script>', lang:"html", label:"Why innerHTML is risky", weblab:"wl-first-page"},
      {ex:"done\nalert: 1", label:"Console output in the Web Lab", mono:true},
      {list:[
        "`textContent` shows the visitor’s typing as plain characters: you see the whole `<img …>` text on the page. Nothing runs.",
        "`innerHTML` builds a real image element. Its address `x` is broken, so its `onerror` code runs: `alert(1)`. In a normal browser, a message box pops up. The Web Lab turns it into a line of Console output, `alert: 1`."
      ]},
      "This attack is called **[[js-xss|cross-site scripting (XSS)]]**: getting a site to run code that someone else wrote. MDN calls `innerHTML` “probably the most common vector” for it, meaning the most common way in. If a site shows comments, reviews or names with `innerHTML`, one visitor can plant code that runs in every other visitor’s browser, with their login.",
      {key:"For text, use `textContent`. It is safe with anything, because it never treats text as HTML. Use `innerHTML` only with fixed HTML that you wrote yourself, never with anything from a person or another site."},
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "In **Your first page**, keep the heading and the first paragraph, and add the two notes and the script above. (The single quotes `'` around the typed text let it contain double quotes.) Press **Check**. You should see the `<img …>` text in the Preview where note 1 was, a small broken-image icon where note 2 was, and `done` and `alert: 1` under Console output. Then change `innerHTML` to `textContent` on line 7: now both notes show plain text, and `alert: 1` is gone."
    ]},
    {h:"Changing looks with classList", body:[
      "To change how something looks, the clean way is to define the look in **CSS**, as a class, and let JavaScript switch the class on or off. Every element has a `classList` with four methods:",
      {table:[
        ["Method","What it does"],
        ["`add(\"name\")`","Puts the class on"],
        ["`remove(\"name\")`","Takes the class off"],
        ["`toggle(\"name\")`","Puts it on if it’s off, and takes it off if it’s on"],
        ["`contains(\"name\")`","Asks whether it’s on: `true` or `false`. Changes nothing"]
      ]},
      {code:'<style>\n  .highlight { background: gold; }\n</style>\n<h1>Green Corner Garden</h1>\n<p>We grow vegetables together every weekend.</p>\n<p id="hours">Open Saturday, 9 to 5</p>\n<script>\nconst hours = document.querySelector("#hours");\nhours.classList.add("highlight");\nconsole.log(hours.classList.contains("highlight"));\n<\/script>', lang:"html", label:"Switching a class", weblab:"wl-first-page"},
      {ex:"true", label:"Console output", mono:true},
      "Class names in `classList` have **no dot**: it’s `\"highlight\"`, not `\".highlight\"`. The dot belongs only in CSS and in selectors.",
      "Keeping the look in CSS and the behavior in JavaScript means you can change the gold to green without touching the script. You can also set a style directly, as in `hours.style.color = \"red\"`, but that scatters design decisions through your code.",
      {h:"Your turn 4 · works on a phone · about 5 minutes"},
      "Type the page above in **Your first page**, with the `<style>` element at the very top. Press **Check**: the hours line has a gold background, and Console output shows `true`. Then add `hours.classList.toggle(\"highlight\");` and a second `contains` line at the end. Expected: the gold is gone, and Console output shows `true` and `false`."
    ]},
    {h:"Where the script goes, and defer", body:[
      "A browser reads HTML from top to bottom, and it runs a plain `<script>` element **as soon as it reaches it**. A script can only find elements that the browser has already read. In **Your first page**, the script comes after the paragraphs, so they exist when it runs.",
      {h:"Your turn 5 · works on a phone · about 3 minutes"},
      {ol:[
        "In your page from Your turn 4, move the line `<p id=\"hours\">…</p>` to the very end, **under** `<\/script>`.",
        "Press **Check**. Console output is now empty. The script ran before the paragraph existed, so `querySelector` gave back `null`, and the next line stopped with a TypeError.",
        "Move the paragraph back above `<script>`. Console output shows `true` and `false` again."
      ]},
      "On a real site, the JavaScript is usually in its own file, attached in the `<head>`, as in Lesson 2. The head comes before the body, so the script needs to wait. That is what **`defer`** does: download the file while the browser keeps reading, and run it only after the whole page has been read.",
      {code:'<script src="script.js" defer><\/script>', lang:"html", label:"In the head, with defer"},
      {fig:'<svg viewBox="0 0 340 362"><defs><marker id="t2u4a1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><text x="10" y="18">1. In &lt;head&gt;, no defer</text><rect class="d-lup" x="10" y="28" width="90" height="26" rx="5" stroke-width="1.5"/><text x="55" y="46" text-anchor="middle">read HTML</text><rect class="d-rose" x="100" y="28" width="120" height="26" rx="5" stroke-width="1.5"/><text x="160" y="46" text-anchor="middle">fetch, run JS</text><rect class="d-lup" x="220" y="28" width="110" height="26" rx="5" stroke-width="1.5"/><text x="275" y="46" text-anchor="middle">read the rest</text><text class="s" x="10" y="74">Reading pauses. The script runs before</text><text class="s" x="10" y="90">the body exists, so it can’t find elements.</text><text x="10" y="126">2. In &lt;head&gt; with defer</text><rect class="d-lup" x="10" y="136" width="230" height="26" rx="5" stroke-width="1.5"/><text x="125" y="154" text-anchor="middle">read all the HTML</text><rect class="d-gold" x="30" y="168" width="110" height="26" rx="5" stroke-width="1.5"/><text x="85" y="186" text-anchor="middle">fetch JS</text><rect class="d-sage" x="240" y="168" width="90" height="26" rx="5" stroke-width="1.5"/><text x="285" y="186" text-anchor="middle">run JS</text><text class="s" x="10" y="214">Fetching happens while reading; the script</text><text class="s" x="10" y="230">runs once the whole page has been read.</text><text x="10" y="266">3. Just before &lt;/body&gt;</text><rect class="d-lup" x="10" y="276" width="170" height="26" rx="5" stroke-width="1.5"/><text x="95" y="294" text-anchor="middle">read all the HTML</text><rect class="d-gold" x="180" y="276" width="80" height="26" rx="5" stroke-width="1.5"/><text x="220" y="294" text-anchor="middle">fetch JS</text><rect class="d-sage" x="260" y="276" width="70" height="26" rx="5" stroke-width="1.5"/><text x="295" y="294" text-anchor="middle">run JS</text><text class="s" x="10" y="322">Works too, but fetching may start later.</text><path class="d-ink" d="M10,342 L326,342" stroke-width="1.5" marker-end="url(#t2u4a1)"/><text class="s" x="170" y="358" text-anchor="middle">time</text></svg>', alt:"Three timelines. First: a script in the head without defer. The browser reads some HTML, then pauses while it fetches and runs the JavaScript, then reads the rest; the script runs before the body exists. Second: a script in the head with defer. The browser reads all the HTML while fetching the JavaScript at the same time, then runs the script after the page has been read. Third: a script just before the closing body tag. The browser reads all the HTML, then fetches the script, then runs it; this works but fetching may start later.", cap:"Three places for a script file. With `defer`, downloading overlaps reading, and the script still waits for the whole page."},
      {list:[
        "**In the `<head>` with `defer`**: downloading starts early, and the script waits for the whole page. This is the usual choice today.",
        "**Just before `<\/body>`**: the older habit. It works, because the page above it has been read, but the download may start later.",
        "`defer` works only on a script with a `src`. MDN says it has no effect on a script written inside the page, like the ones in **Your first page**. Those run where they are, so put them after the elements they use.",
        "You may also meet `<script type=\"module\" src=\"…\">`. Module scripts wait for the page by themselves. But a page opened straight from a file on your computer can’t load them, so this unit uses `defer`."
      ]}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“JavaScript changes the HTML file.”** It changes the DOM, the page in the browser’s memory. The file stays the same; reload and the changes are gone.",
        "**“`querySelector` gives an error when nothing matches.”** It gives back `null`. The error comes on the next line that uses it.",
        "**“`innerHTML` and `textContent` are two names for the same thing.”** `innerHTML` reads the string as HTML. Use `textContent` for text.",
        "**“`classList.add(\".dark\")` adds the dark class.”** Class names in `classList` have no dot.",
        "**“`defer` fixes every script.”** It only works on scripts with `src`."
      ]}
    ]}
   ],
   try:[
    {id:"t2u4-l5-x1", type:"mcq", after:1, q:"A page has three paragraphs with `class=\"price\"`. What does `document.querySelector(\".price\")` give back?", options:[
      {t:"The first paragraph with that class", ok:true, why:"Right. `querySelector` returns the first match in the page’s order. Use `querySelectorAll(\".price\")` to get all three."},
      {t:"All three paragraphs, as a list", why:"That’s `querySelectorAll`. Plain `querySelector` stops at the first match."},
      {t:"The last paragraph with that class", why:"It searches from the top of the document and returns the first match, not the last."},
      {t:"`null`, because more than one element matches", why:"`null` means **no** element matched. Several matches is fine: you get the first."}
    ]},
    {id:"t2u4-l5-x2", type:"spot", after:2, q:"Kenji’s community noticeboard runs this code. Tap every line that could let a visitor’s typing run as code (an XSS risk).", ask:"is an XSS risk", mono:true, parts:[
      {t:"title.textContent = \"Noticeboard\";", flag:false, why:"Fixed text, and `textContent` never treats text as HTML. Safe."}, "\n", {t:"note.innerHTML = noteBox.value;", flag:true, why:"Whatever the visitor typed is parsed as HTML, so typed HTML with an event handler would run. Use `textContent`."}, "\n", {t:"list.innerHTML = \"\";", flag:false, why:"Setting it to an empty string just clears the list. Nothing from a visitor is involved."}, "\n", {t:"banner.innerHTML = \"<strong>New!</strong>\";", flag:false, why:"Fixed HTML written by Kenji himself, with no outside data. That’s the one acceptable use."}, "\n", {t:"author.innerHTML = `By ${nameBox.value}`;", flag:true, why:"A template literal doesn’t make it safe: the visitor’s name still goes into `innerHTML` and is parsed as HTML. Use `textContent`."}, "\n", {t:"count.textContent = noteBox.value.length;", flag:false, why:"`textContent` shows the number as plain text. Safe."}
    ]},
    {id:"t2u4-l5-x8", type:"explain", after:2, q:"A guestbook page shows each visitor’s typed name. Explain why it should use `textContent` rather than `innerHTML` to display the name.", hint:"What does `innerHTML` do with a string that contains tags?", model:"`innerHTML` reads the string it is given as HTML and builds elements from it. Suppose a visitor types HTML instead of a name, for example an image tag with an `onerror` attribute. `innerHTML` turns it into a real element, and its code runs. On a guestbook, that code would then run in every other visitor’s browser, with their login. This is cross-site scripting (XSS). `textContent` never treats text as HTML. It shows exactly the characters typed, so it is safe with anything. Keep `innerHTML` for fixed HTML you wrote yourself.", points:["Says `innerHTML` turns the string into real HTML elements", "Says typed HTML can run code (cross-site scripting)", "Says it could affect other visitors", "Says `textContent` shows the text as plain characters, so it is safe"]},
    {id:"t2u4-l5-x5", type:"match", after:3, q:"`panel` currently has the class `open`. Match each line with what it does.", pairs:[
      ["`panel.classList.add(\"dark\")`","Adds `dark`; `open` stays","`add` puts a class on without removing others."],
      ["`panel.classList.remove(\"open\")`","Removes `open`","`remove` takes the named class off."],
      ["`panel.classList.toggle(\"open\")`","Removes `open`, because it was there; a second toggle adds it back","`toggle` adds a class if it’s missing and removes it if it’s present."],
      ["`panel.classList.contains(\"open\")`","Gives back `true` and changes nothing","`contains` only asks a question."]
    ]},
    {id:"t2u4-l1-x2", type:"order", after:4, q:"A page has `<script src=\"script.js\" defer><\/script>` in its `<head>`. Put what the browser does in order.", items:[
      {t:"Starts reading the HTML from the top", why:"Every page load starts with the browser reading the HTML."},
      {t:"Meets the script element and starts downloading `script.js`", why:"The `<script>` is in the `<head>`, so the browser sees it early and starts fetching."},
      {t:"Keeps reading the rest of the HTML while the download continues", why:"That’s what `defer` allows: no pause. Without `defer`, reading would stop here."},
      {t:"Finishes reading the whole page", why:"Deferred scripts wait for this point."},
      {t:"Runs `script.js`, which can now find any element on the page", why:"The script runs last, so `document.querySelector` finds elements in the body."}
    ]},
    {id:"t2u4-l1-x8", type:"explain", after:4, q:"A script linked in the `<head>` without `defer` tries to change a paragraph in the `<body>` and fails with “Cannot set properties of null”. Explain why, and what adding `defer` changes.", hint:"The browser reads HTML from top to bottom. What has it read when the script runs?", model:"A browser reads HTML from top to bottom. When it meets a plain `<script>` without `defer`, it stops reading, downloads the script and runs it straight away. At that moment the `<body>` hasn’t been read, so the paragraph doesn’t exist yet. `querySelector` finds nothing and returns `null`. Setting a property on `null` causes the error. With `defer`, the browser downloads the script while it keeps reading the HTML. It runs the script only once the whole page has been read, so the paragraph is there to find.", points:["Says a plain script runs as soon as the browser reaches it", "Says the body (the paragraph) doesn’t exist yet at that point", "Links the error to `querySelector` returning `null`", "Says `defer` runs the script after the whole page has been read"]}
   ],
   apply:{intro:"Make a page that JavaScript changes as it opens. It works in the Web Lab on a phone; on a computer you can also use the `js-practice` folder from Lesson 2.", tasks:[
     {t:"A garden notice board (works on a phone, about 20 minutes)", how:[
       "In **Your first page**, keep the heading and the first paragraph. Under them, add a paragraph with `id=\"today\"` and a list of three jobs, each `<li class=\"job\">…</li>`.",
       "At the top, add a `<style>` element with a rule for a class called `done`, for example `.done { text-decoration: line-through; }` (a line through the text).",
       "In the script, set the text of `#today` with a template literal, such as `Today: 3 jobs`. Use `querySelectorAll(\".job\")` and its `length` for the number, so it stays right when you add a job.",
       "Add the class `done` to the **first** job only, with `querySelector(\".job\")` and `classList.add`.",
       "Press **Check** and look at the Preview: the count is right, and the first job has a line through it. Add a fourth job and check that the count changes by itself."
     ], write:"Paste your page and describe what the Preview shows."},
     {t:"Optional, needs a computer: the same page from files (Windows 10 or 11, about 15 minutes)", how:{
       win:["In your `js-practice` folder from Lesson 2, put the HTML in the `<body>` of `index.html`, and the JavaScript (without `<script>` tags) in `script.js`. Keep `<script src=\"script.js\" defer><\/script>` in the head.","Open `index.html` and check that it looks the same as in the Lab.","Delete `defer`, save, and reload with [[kbd:F5]]. Read the TypeError in the Console ([[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:J]]). Then put `defer` back."],
       mac:["Do the same in your `js-practice` folder, with a code editor such as VS Code.","Delete `defer`, save, reload, and read the error in the Console ([[kbd:Cmd]] + [[kbd:Option]] + [[kbd:J]] in Chrome or Edge). Put `defer` back."],
       chromeos:["If Linux and a code editor are set up (Settings → About ChromeOS → Developers), follow the Windows steps. Otherwise, the phone task covers the same skills."],
       phone:["This part needs a computer. The first task covers the same skills."]
     }, write:"Copy the error you saw without `defer`."}
   ], proof:"A page whose script sets a count from `querySelectorAll` and adds a class to one element, with the Preview showing both changes."},
   read:[
     {book:"mdn", where:"Dynamic scripting with JavaScript → DOM scripting introduction"},
     {book:"ejs", where:"Chapter 14, “The Document Object Model” (Document structure, Trees, Finding elements, Changing the document, Query selectors)", note:"Eloquent JavaScript uses an older style in places; the ideas are the same."}
   ]
  },
  /* ===================== LESSON 11 · Clicks and typing ===================== */
  {id:"t2u4-l11", title:"Responding to clicks and typing", minutes:100,
   hook:{q:"A page’s script says `button.addEventListener(\"click\", () => { … });`. When does the code inside the braces run?", options:["Once, when the page loads","Every time the button is clicked or tapped","Only the first time the button is clicked","Only when the page is reloaded"], answer:1, reveal:"It runs every time the button is clicked or tapped. `addEventListener` asks the browser to keep the code and run it whenever that event happens. Nothing inside runs while the page loads. This lesson shows how pages respond to clicks and to what people type, and you build a small tool that splits a bill."},
   goals:[
     "Respond to clicks with `addEventListener`, and pass a function without calling it",
     "Keep a value between clicks in a variable outside the listener",
     "Read what someone typed with `value`, at the moment of the click, and convert it with `Number(…)`",
     "Build a small working tool that checks its input",
     "Debug a page with a calm routine, `console.log` and the error messages"
   ],
   learn:[
    {h:"Events and listeners", body:[
      {lead:"Pages respond to people through events: a click, a tap, a key press, typing in a box."},
      "**Time for this lesson:** about 25 minutes of reading and about 75 minutes of practice. Everything **works on a phone**; one optional Apply task **needs a computer**. Take a break after the counter challenge if you need one.",
      "An **[[event]]** is something that happens on the page. An **[[event-listener|event listener]]** is a function that you ask the browser to run whenever that event happens on an element. You attach it with the method `addEventListener`:",
      {code:'<style>\n  .hidden { display: none; }\n</style>\n<button id="specials-btn" type="button">Show today’s specials</button>\n<p id="specials" class="hidden">Lentil soup and rye</p>\n<script>\nconst button = document.querySelector("#specials-btn");\nconst specials = document.querySelector("#specials");\n\nbutton.addEventListener("click", () => {\n  specials.classList.toggle("hidden");\n});\n<\/script>', lang:"html", label:"Show and hide on each click", weblab:"wl-first-page"},
      {list:[
        "The CSS rule `.hidden { display: none; }` hides any element with the class `hidden`. Without this rule, toggling the class would change nothing you can see.",
        "`addEventListener` takes two arguments: the event’s name as a string (`\"click\"`, not `\"onclick\"`), and the function to run.",
        "The function here is an arrow function written in place: `() => { … }`. It has no parameters, so its brackets are empty.",
        "The arrow function doesn’t run now. The browser keeps it, and calls it on **every** click. Each click toggles `hidden`, so the specials appear and disappear.",
        "`\"click\"` works for taps on a phone too. Use a real `<button>`: it also works with a keyboard and with screen readers."
      ]},
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      "In **Your first page**, keep the heading and paragraph, and add the style, the button, the specials paragraph and the script above. Type the script yourself, from top to bottom. Then tap **Show today’s specials** in the **Preview**, several times: the line should appear and disappear.",
      {warn:"**The Lab shows no Console output from inside a listener.** **Check** doesn’t click your buttons, so `console.log` lines inside a listener never run during a Check. To see what a listener does, change the page and look at the Preview."},
      "Old tutorials put JavaScript inside the HTML, as in `<button onclick=\"show()\">`. It still works, but MDN calls it bad practice: it mixes the two languages and has to be repeated on every element. Keep JavaScript in the script and use `addEventListener`."
    ]},
    {h:"Two Web Lab challenges", body:[
      "Now the Web Lab’s own click challenges. Each one gives you the HTML; you write the JavaScript in its **JavaScript** tab, without `<script>` tags.",
      {h:"Your turn 2 · works on a phone · about 8 minutes"},
      "**Change text on click** has a paragraph `#msg` and a button `#btn`. When someone clicks the button, the paragraph should say **Good morning!** If you solved it in Unit 1, tap **Start again** and write it from memory. Find, listen, change:",
      {ol:[
        "Find the button and the paragraph with `document.querySelector`, and store each in a `const`.",
        "Call `addEventListener(\"click\", () => { … });` on the button.",
        "Inside the braces, set the paragraph’s `textContent`.",
        "Tap the button in the Preview, then press **Check**. You should see “✓” and two green ticks."
      ]},
      {lab:"wl-js-hello", t:"Challenge: Change text on click (works on a phone)"},
      {h:"Your turn 3 · works on a phone · about 6 minutes"},
      "**Toggle a class** has a panel and a **Dark mode** button. The CSS for the class `dark` is given. Make each click switch `dark` on and off, with `classList.toggle`, as in Your turn 1. Press **Check** when the Preview works.",
      {lab:"wl-js-toggle", t:"Challenge: Toggle a class (works on a phone)"}
    ]},
    {h:"Pass the function, don’t call it", body:[
      "A listener can also be a function declared with a name. Then you pass its **name**, without round brackets:",
      {code:'function showTotal() {\n  total.textContent = "Total: 12";\n}\nbutton.addEventListener("click", showTotal);    // right\nbutton.addEventListener("click", showTotal());  // wrong', lang:"js", label:"Passing versus calling"},
      {fig:'<svg viewBox="0 0 340 292"><text x="10" y="18">Pass the function (right)</text><rect class="d-sage" x="10" y="28" width="320" height="32" rx="6" stroke-width="2"/><text class="s mono" x="22" y="49">addEventListener("click", showTotal)</text><text class="s" x="10" y="82">The browser keeps showTotal and runs it</text><text class="s" x="10" y="98">on every click:</text><rect class="d-sage" x="10" y="108" width="96" height="26" rx="5" stroke-width="1.5"/><text x="58" y="126" text-anchor="middle">click 1 ✓</text><rect class="d-sage" x="122" y="108" width="96" height="26" rx="5" stroke-width="1.5"/><text x="170" y="126" text-anchor="middle">click 2 ✓</text><rect class="d-sage" x="234" y="108" width="96" height="26" rx="5" stroke-width="1.5"/><text x="282" y="126" text-anchor="middle">click 3 ✓</text><text x="10" y="166">Call it with ( ) (wrong)</text><rect class="d-rose" x="10" y="176" width="320" height="32" rx="6" stroke-width="2"/><text class="s mono" x="22" y="197">addEventListener("click", showTotal())</text><text class="s" x="10" y="230">showTotal runs once, now, as the page loads.</text><text class="s" x="10" y="246">Its result, undefined, is all the listener gets:</text><rect class="d-soft" x="10" y="256" width="96" height="26" rx="5" stroke-width="1.5"/><text x="58" y="274" text-anchor="middle">click 1 ✗</text><rect class="d-soft" x="122" y="256" width="96" height="26" rx="5" stroke-width="1.5"/><text x="170" y="274" text-anchor="middle">click 2 ✗</text><rect class="d-soft" x="234" y="256" width="96" height="26" rx="5" stroke-width="1.5"/><text x="282" y="274" text-anchor="middle">click 3 ✗</text></svg>', alt:"Top, marked right: addEventListener(\"click\", showTotal). The browser keeps showTotal and runs it on every click: click 1, 2 and 3 all have a tick. Bottom, marked wrong: addEventListener(\"click\", showTotal()). showTotal runs once, as the page loads. Its result, undefined, is all the listener gets, so clicks 1, 2 and 3 all have a cross.", cap:"Without brackets you hand over the function itself. With brackets you run it at once and hand over its result."},
      "With the brackets, `showTotal()` runs **at once**, while the page loads, and its return value (here `undefined`) is what the listener gets. Then clicks do nothing. Lesson 8 showed the same idea: `double` is the function, and `double(5)` is its result.",
      {h:"A value that lasts between clicks"},
      "A counter must remember its number from one click to the next. Declare the variable **outside** the listener, once, with `let`, because it changes:",
      {code:'let count = 0;\nconst out = document.querySelector("#count");\n\ndocument.querySelector("#add").addEventListener("click", () => {\n  count = count + 1;\n  out.textContent = count;\n});', lang:"js", label:"A counter"},
      "If `let count = 0;` were **inside** the listener, it would start again at 0 on every click, and the page would always show 1. And changing `count` doesn’t change the page by itself: the last line writes the new number back with `textContent`.",
      {h:"Your turn 4 · works on a phone · about 8 minutes"},
      "**A counter** has a cup counter `#count` and a **+1** button `#add`. Its first line, `let count = 0;`, is already there. Write the rest, test it in the Preview with three taps, and press **Check**.",
      {lab:"wl-js-counter", t:"Challenge: A counter (works on a phone)"}
    ]},
    {h:"Reading what people type", body:[
      "A text box is an `<input>` element. What is typed in it right now is its **`value`** property. Read it **inside** the listener, so you get what is there at the moment of the click. If you read it when the page loads, you only ever get the empty box.",
      {code:'const nameInput = document.querySelector("#guest-name");\nconst hello = document.querySelector("#hello");\n\ndocument.querySelector("#hello-btn").addEventListener("click", () => {\n  const typed = nameInput.value.trim();\n  if (typed === "") {\n    hello.textContent = "Please type your name first.";\n  } else {\n    hello.textContent = `Hello, ${typed}!`;\n  }\n});', lang:"js", label:"A friendly greeting"},
      "Every part is something you’ve met: `trim()` from Lesson 4, `===` and `if` from Lesson 6, a template literal, and `textContent`. The page should say kindly what is missing; never trust that people typed what you expected.",
      "Remember Lesson 5: `value` is **always a string**, even in a box made for numbers (`<input type=\"number\">`). For sums, convert with `Number(…)`. Two traps: `Number(\"\")` is 0, so check for an empty box first; and anything that isn’t a number becomes NaN.",
      {h:"Your turn 5 · works on a phone · about 8 minutes"},
      "**Read what someone types** is the page you borrowed as your error page. Tap **Start again** first to clear your experiments. It has a box `#name`, a button `#go` and a paragraph `#out`. When the button is clicked, `#out` should show **Hi, NAME!** with whatever was typed, for example `Hi, Amara!`. Use a template literal. Type a name in the Preview’s box, tap **Greet me**, then press **Check**.",
      {lab:"wl-js-input", t:"Challenge: Read what someone types (works on a phone)"}
    ]},
    {h:"Mini-project: a bill splitter", body:[
      "Now put it all together: a small tool that splits a restaurant bill, with a tip, between friends. It runs in **Your first page**, as one HTML page with the script at the end.",
      {code:'<h1>Bill splitter</h1>\n<p><label for="bill">Bill total</label>\n<input id="bill" type="number" min="0" step="0.01"></p>\n<p><label for="tip">Tip (%)</label>\n<input id="tip" type="number" min="0" value="10"></p>\n<p><label for="people">Number of people</label>\n<input id="people" type="number" min="1" value="2"></p>\n<button id="split" type="button">Split the bill</button>\n<p id="result" aria-live="polite"></p>', lang:"html", label:"Part 1: the HTML", weblab:"wl-first-page"},
      {code:'<script>\nconst billInput = document.querySelector("#bill");\nconst tipInput = document.querySelector("#tip");\nconst peopleInput = document.querySelector("#people");\nconst result = document.querySelector("#result");\n\nfunction splitBill(bill, tipPercent, people) {\n  const total = bill + bill * (tipPercent / 100);\n  return total / people;\n}\n\ndocument.querySelector("#split").addEventListener("click", () => {\n  const bill = Number(billInput.value);\n  const tip = Number(tipInput.value);\n  const people = Number(peopleInput.value);\n\n  if (billInput.value === "" || !(bill >= 0)) {\n    result.textContent = "Please enter the bill total.";\n    return;\n  }\n  if (!(tip >= 0)) {\n    result.textContent = "Please enter a tip of 0 or more.";\n    return;\n  }\n  if (!Number.isInteger(people) || people < 1) {\n    result.textContent = "Please enter a whole number of people, 1 or more.";\n    return;\n  }\n\n  const share = splitBill(bill, tip, people);\n  result.textContent = `Each person pays ${share.toFixed(2)}`;\n});\n<\/script>', lang:"html", label:"Part 2: the script, at the end"},
      "Every piece is something you’ve met:",
      {list:[
        "**Find:** four `querySelector` calls at the top, stored in `const` variables.",
        "**A function** with three parameters does the math and **returns** the share, so it can be tested on its own.",
        "**Listen:** the click listener reads the three values **at the moment of the click**, and converts them with `Number`.",
        "**Decide:** three `if` checks catch an empty or impossible bill, a negative tip, and an impossible number of people. `return;` with no value stops the listener early, so the lines after it don’t run.",
        "`!(bill >= 0)` is true for negative numbers and for NaN, because any comparison with NaN is false. `Number.isInteger(people)` is true only for whole numbers, so 2.5 people is caught.",
        "**Change:** `textContent` shows the answer, and `toFixed(2)` rounds it for display. `aria-live=\"polite\"` asks screen readers to announce the result when it changes."
      ]},
      {h:"Your turn 6 · works on a phone · about 20 minutes"},
      {ol:[
        "In **Your first page**, tap **Start again**. Paste Part 1 under the first line. Then type Part 2 yourself, from top to bottom. (Copying it is fine on a small screen, but typing it teaches more.)",
        "This page has no garden heading, so **Check** will say **Not quite yet**. Ignore it: test in the **Preview** instead.",
        "Type 84.50 in **Bill total**, leave the tip at 10 and set people to 3. Tap **Split the bill**. Expected: `Each person pays 30.98`.",
        "Test the checks: an empty bill, a tip of -5, 0 people and 2.5 people. Each should show its own message.",
        "If nothing at all appears when you tap, the listener stopped before its first message line. Compare the lines above the checks with Part 2, letter by letter."
      ]}
    ]},
    {h:"Debugging with console.log and the Console", body:[
      "When a page doesn’t do what you expect, don’t guess: **look**. A calm routine:",
      {ol:[
        "**Reproduce it.** Do the exact steps that go wrong.",
        "**Check for an error** (Lesson 2): type, message, line. Fix the first one first.",
        "**No error? Look at the values.** Show the value you expect, just before the line that misbehaves, and compare it with what you assumed. On a computer, use `console.log(\"bill:\", bill, typeof bill);`. In the Web Lab, inside a listener, show it on the page for a moment instead: `result.textContent = typeof bill;`.",
        "**Move the check** earlier or later until you find the first place where the value is wrong.",
        "**Fix one thing, test again**, then remove the extra lines."
      ]},
      {table:[
        ["What you see","Likely cause"],
        ["A TypeError mentioning `null`","The selector found nothing: a typo, a missing `#` or `.`, or a script that ran too early"],
        ["Nothing happens, no error","A listener on the wrong element, `\"onclick\"` instead of `\"click\"`, or a function called with `()` when it was passed"],
        ["`128` instead of `20`","Two strings joined with `+`; convert with `Number(…)`"],
        ["`NaN`","Something that isn’t a number went into the math; check each value"],
        ["`[object HTMLInputElement]`","You showed the input itself; you meant its `.value`"]
      ]},
      {tip:"**Where an error points.** If `#bill` is misspelled as `#bil` on line 1, the error appears only when you click, and it points to the line **inside the listener** that uses `billInput.value`: `Cannot read properties of null (reading 'value')`. The error line is where `null` was **used**. The cause is the line where that variable was **filled**."},
      "On a computer, developer tools can also **pause** a script. In Chrome’s **Sources** panel (Firefox’s **Debugger**), click a line number to set a **breakpoint**. The next time that line runs, everything stops, and you can look at every variable.",
      {h:"Your turn 7 · works on a phone · about 8 minutes"},
      "**Fix it: the button does nothing** gives you a Like button with two mistakes. One stops the script with an error; the other fails without one. Press **Check**, and read the error with the calm routine. The line checker above it already points to the second mistake. Fix both, and press **Check** again.",
      {lab:"wl-js-fix", t:"Challenge: Fix it: the button does nothing (works on a phone)"},
      {key:"Debugging is comparing what you assumed with what is really there. Showing a value, in the Console or on the page, is the simplest way to see what is really there."}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“The listener’s code runs when the page loads.”** It runs on each event. The page only sets it up.",
        "**“`addEventListener(\"click\", show())` is the same as passing `show`.”** The brackets call it once, at once.",
        "**“A counter variable can go inside the listener.”** Then it restarts on every click. Declare it outside, once.",
        "**“A number box gives a number.”** `value` is always a string. Convert with `Number(…)`.",
        "**“The error line is always where the mistake is.”** It is where the bad value was used. Look back to where it came from."
      ]}
    ]}
   ],
   try:[
    {id:"t2u4-l5-x3", type:"mcq", after:2, q:"Kaito writes `button.addEventListener(\"click\", showTotal());`. When the page loads, the total appears straight away, and later clicks do nothing. Why?", options:[
      {t:"The brackets call `showTotal` immediately", ok:true, why:"Right. The listener receives its result instead of the function. `showTotal()` runs once, now, and returns `undefined`, so there’s no function left to run on clicks. Pass the function itself: `addEventListener(\"click\", showTotal)`."},
      {t:"The event name should be `\"onclick\"`", why:"The event is called `\"click\"`; `onclick` is the name of the old HTML attribute. The problem is the brackets."},
      {t:"A button can only be clicked once", why:"Listeners run on every click. This one never got a function to run."},
      {t:"`addEventListener` only works with arrow functions", why:"Any function works: a named one like `showTotal`, or an arrow function. It just has to be passed, not called."}
    ]},
    {id:"t2u4-l5-x7", type:"mcq", after:3, q:"Tomás writes `const name = input.value;` at the top of his script, and inside the click listener he shows `Hi, ${name}!`. Whatever he types, it shows “Hi, !”. Why?", options:[
      {t:"`input.value` was read once, when the page loaded and the box was empty", ok:true, why:"Right. `name` holds the empty string from page load. Read `input.value` inside the listener, so you get what’s there at the moment of the click."},
      {t:"Template literals can’t include variables", why:"They can, with `${…}`. The variable itself is empty."},
      {t:"`const` variables are cleared after each click", why:"`const` keeps its value. That’s the problem: it keeps the empty string from page load."},
      {t:"Inputs only give their value after the form is submitted", why:"`value` is always available and always current. It was just read at the wrong moment."}
    ]},
    {id:"t2u4-l5-x4", type:"number", after:3, q:"Two number boxes contain 12 and 8. The script does `result.textContent = a.value + b.value;`. What does the page show?", answer:128, tol:0, unit:"", why:"`value` is always a string, so this is \"12\" + \"8\", which joins the text: **128**. Write `Number(a.value) + Number(b.value)` to get 20.", wrongs:[
      {v:20, tol:0, why:"That’s what was meant, but `value` gives strings even for number inputs, and `+` joins strings. Convert with `Number(…)` first."},
      {v:96, tol:0, why:"Nothing multiplies here. With strings, `+` joins them: \"12\" + \"8\" is \"128\"."}
    ]},
    {id:"t2u4-l1-x3", type:"mcq", after:5, q:"Kenji puts `<script src=\"app.js\"><\/script>` (no `defer`) in his page’s `<head>`. The script’s first line is `document.querySelector(\"h1\").textContent = \"Welcome\";`. The Console says `Cannot set properties of null`. What’s the most likely cause?", options:[
      {t:"The script ran before the `<h1>` existed, so `querySelector` found nothing and gave back `null`", ok:true, why:"Right. Without `defer`, the script runs as soon as the browser meets it in the `<head>`, before the body has been read. Adding `defer` (or moving the script to the end of the body) fixes it."},
      {t:"`textContent` only works on paragraphs, not headings", why:"`textContent` works on any element. The message says the value is `null`: there was no element at all."},
      {t:"The file name must be `script.js`, not `app.js`", why:"Any file name works if `src` matches it. The script clearly ran, because it produced an error."},
      {t:"Headings can’t be changed by JavaScript", why:"JavaScript can change any element’s text. The problem is timing, not permission."}
    ]},
    {id:"t2u4-l1-x5", type:"match", after:5, q:"Match each error message with its most likely cause.", pairs:[
      ["SyntaxError: missing ) after argument list","A bracket was left out, so the script couldn’t start at all","A SyntaxError means the grammar is broken. Nothing in the script runs until it’s fixed."],
      ["ReferenceError: totl is not defined","A name was misspelled, or the variable was never created","ReferenceError means JavaScript doesn’t know that name. Compare it with where you created the variable."],
      ["TypeError: Cannot set properties of null (setting 'textContent')","`querySelector` found no matching element","`null` is what `querySelector` gives back when nothing matches, and `null` has no `textContent`. Check the selector and that the script runs after the page is read."],
      ["TypeError: button.addeventListener is not a function","A method name has the wrong capitals","It’s `addEventListener`. JavaScript is case-sensitive, so the misspelled name doesn’t exist."]
    ]},
    {id:"t2u4-l5-x6", type:"order", after:5, q:"Lucía’s “Add to basket” button does nothing and shows no error. Put a sensible debugging routine in order.", items:[
      {t:"Reproduce it: click the button with the Console open", why:"First see the problem happen while you can watch the Console."},
      {t:"Check the Console for errors, and fix the first one if there is one", why:"An error message is the fastest clue. Here there is none, so move on to logging."},
      {t:"Add `console.log(\"clicked\")` as the first line inside the listener", why:"This tells you whether the listener runs at all. If “clicked” never appears, the problem is the listener (wrong element, event name, or a called function)."},
      {t:"Log the values the listener uses, just before the line that misbehaves", why:"If the listener runs, compare the real values with what you expected, for example a string instead of a number."},
      {t:"Fix one thing, test again, then remove the extra logs", why:"One change at a time shows which change fixed it."}
    ]}
   ],
   apply:{intro:"Finish the bill splitter, then break it on purpose and use the clues to fix it. Everything works in the Web Lab on a phone; the last task is for a computer.", tasks:[
     {t:"Break it and debug it (works on a phone, about 20 minutes)", how:[
       "Use your bill splitter from Your turn 6. Make each change below, test in the Preview, write down the symptom and the clue, then undo the change.",
       "Change `\"#bill\"` to `\"#bil\"` on the first line of the script. Tap **Split the bill**: nothing appears. Clue: the first line inside the listener uses `billInput.value`, and `billInput` is `null`, so the listener stops there.",
       "Remove `Number(…)` around `billInput.value`, so that line reads `const bill = billInput.value;`. Try 84.50, 10% and 3 people. What does the page show now, and why? (Show `typeof bill` on the page for a moment to check.)",
       "Change `\"click\"` to `\"onclick\"`. Tap the button: nothing happens, and there is no error at all. Why not?",
       "Extend it: round each share **up** to a whole number with `Math.ceil(share)`, or show the tip amount on its own line."
     ], write:"For each bug: the symptom, the clue, and the fix."},
     {t:"Optional, needs a computer: the bill splitter from files (Windows 10 or 11, about 20 minutes)", how:{
       win:["In a new folder, create `index.html` with the usual skeleton from Lesson 2, the Part 1 HTML in the body, and `<script src=\"split.js\" defer><\/script>` in the head.","Create `split.js` with the Part 2 script **without** the `<script>` tags.","Open `index.html`, press [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:J]] for the Console, and repeat the three bugs. This time, read the real error for `#bil`: `Cannot read properties of null (reading 'value')`.","Add `console.log(bill, tip, people, share);` before the last line of the listener, and watch the values appear on each click."],
       mac:["Do the same with a code editor such as VS Code, and open the Console with [[kbd:Cmd]] + [[kbd:Option]] + [[kbd:J]] (Chrome or Edge)."],
       chromeos:["If Linux and a code editor are set up, follow the Windows steps. Otherwise, the phone task covers the same skills."],
       phone:["This part needs a computer. The first task covers the same skills."]
     }, write:"Which error message did the Console show for `#bil`, and on which line?"}
   ], proof:"A working bill splitter that shows 30.98 for 84.50, 10% and 3 people. It rejects an empty bill, a negative tip and impossible numbers of people. Plus notes on three bugs you caused on purpose."},
   read:[
     {book:"mdn", where:"Dynamic scripting with JavaScript → Introduction to events; JavaScript debugging and error handling"},
     {book:"ejs", where:"Chapter 15, “Handling Events” (Event handlers, Events and DOM nodes, Event objects)", note:"Eloquent JavaScript uses an older style in places; the ideas are the same."}
   ]
  }
  ],
  checkpoint:["t2u4-q02","t2u4-q06","t2u4-q11","t2u4-q13","t2u4-q14","t2u4-q22","t2u4-q17","t2u4-q29","t2u4-q35","t2u4-q37","t2u4-q40","t2u4-q44"],
  cpBank:[
    {id:"t2u4-cp01", lesson:"t2u4-l1", level:2, q:"What does this line store in `site`?\n\n`const site = \"https://club.example\"; // our home page`", options:[{t:"`\"https:\"`", why:"That treats the first `//` as the start of a comment. Inside a string, it’s ordinary text."}, {t:"Nothing, because the whole line is a comment", why:"A comment runs from `//` to the end of the line, but only when that `//` is outside quotes. The statement before it runs."}, {t:"`\"https://club.example // our home page\"`", why:"The comment after the semicolon is outside the string, so JavaScript ignores it. It isn’t added to the text."}, {t:"`\"https://club.example\"`", ok:true, why:"Inside quotes, `//` is just text. The comment starts only at the `//` after the semicolon."}]},
    {id:"t2u4-cp02", lesson:"t2u4-l6", level:1, q:"Bilal types `Console.log(\"Ready\");` with a capital C. Which kind of error does the Console report?", options:[{t:"A SyntaxError, because a bracket is missing", why:"The brackets and quotes are all there, so the grammar is fine. The problem is the name."}, {t:"A ReferenceError, because `Console` is a name that doesn’t exist", ok:true, why:"JavaScript is case-sensitive, so `Console` and `console` are different names. A name that doesn’t exist gives a ReferenceError."}, {t:"No error, because JavaScript ignores capital letters", why:"JavaScript is case-sensitive. `Console.log` and `console.Log` are both errors."}, {t:"A TypeError, because `\"Ready\"` is a string", why:"Logging a string is completely normal. The capital C is the problem."}]},
    {id:"t2u4-cp03", lesson:"t2u4-l8", level:2, q:"What does `typeof (\"five\" * 2)` give?", options:[{t:"`\"string\"`", why:"`*` prefers numbers, so the result isn’t text. It’s NaN, and NaN’s type is `\"number\"`."}, {t:"`\"NaN\"`", why:"NaN is a value, not a type. `typeof NaN` gives `\"number\"`."}, {t:"`\"number\"`", ok:true, why:"`\"five\" * 2` gives NaN, and, confusingly, `typeof NaN` is `\"number\"`."}, {t:"`\"undefined\"`", why:"The calculation does give a value: NaN. Its type is `\"number\"`."}]},
    {id:"t2u4-cp04", lesson:"t2u4-l8", level:2, q:"`const boxes = \"6\";` What does `console.log(boxes * 2, boxes + 2);` show?", options:[{t:"`12 62`", ok:true, why:"`*` prefers numbers, so `\"6\"` becomes 6 and the result is 12. `+` prefers joining text, so it gives `\"62\"`."}, {t:"`12 8`", why:"`+` with a string joins text, so `\"6\" + 2` is `\"62\"`, not 8."}, {t:"`66 62`", why:"`*` doesn’t repeat text. It converts `\"6\"` to a number and multiplies."}, {t:"`NaN NaN`", why:"`\"6\"` converts cleanly to a number, so both work. Only text that isn’t a number gives NaN."}]},
    {id:"t2u4-cp05", lesson:"t2u4-l8", level:3, q:"Raj’s bill splitter converts both boxes with `Number(…)` but doesn’t check the number of people. Someone enters a bill of 60 and **0** people. The code shows `(bill / people).toFixed(2)`. What appears?", options:[{t:"An error message in the Console", why:"Dividing by zero doesn’t cause an error. It gives `Infinity`."}, {t:"`Infinity`", ok:true, why:"Dividing by zero isn’t an error in JavaScript: `60 / 0` is `Infinity`, and `toFixed(2)` keeps it as `\"Infinity\"`. Check for zero before dividing."}, {t:"`0.00`", why:"That would be 0 ÷ 60. Here 60 is divided by 0, which gives `Infinity`."}, {t:"`NaN`", why:"NaN comes from calculations with no sensible number, such as `\"five\" * 2`. 60 ÷ 0 gives `Infinity`."}]},
    {id:"t2u4-cp06", lesson:"t2u4-l9", level:1, q:"`const basket = [];` Then: `if (basket.length) { show(\"Checkout\"); } else { show(\"Your basket is empty\"); }`, where `show` puts a message on the page. What is shown?", options:[{t:"Checkout", why:"The condition is `basket.length`, which is 0. 0 is falsy, so the `if` block is skipped."}, {t:"Both messages, one after the other", why:"`if … else` runs exactly one of its two blocks, never both."}, {t:"Your basket is empty", ok:true, why:"An empty array’s `length` is 0, and 0 is falsy, so the `else` block runs."}, {t:"An error, because the condition isn’t `true` or `false`", why:"An `if` accepts any value and converts it. 0 counts as false."}]},
    {id:"t2u4-cp07", lesson:"t2u4-l9", level:2, q:"How many times does the body of `for (let i = 10; i > 0; i = i - 3) { … }` run?", options:[{t:"3", why:"That misses the round where `i` is 1, which is still greater than 0."}, {t:"4", ok:true, why:"`i` is 10, 7, 4 and then 1, and each passes `i > 0`. Then `i` becomes -2, the check fails, and the loop ends."}, {t:"10", why:"`i` goes down by 3 each round, not by 1, so there are far fewer rounds."}, {t:"It never ends", why:"`i` gets smaller every round, so `i > 0` becomes false in the end."}]},
    {id:"t2u4-cp08", lesson:"t2u4-l11", level:3, q:"Two input boxes hold 25 and 100. Asha’s code says `if (a.value > b.value) { … }`. Does the block run?", options:[{t:"Yes: `.value` gives strings, and `\"25\" > \"100\"` is true as text", ok:true, why:"Strings compare character by character, and “2” comes after “1”. Convert with `Number(…)` before comparing amounts."}, {t:"No, because 25 is less than 100", why:"That’s true for numbers, but `.value` is always a string. As text, `\"25\"` comes after `\"100\"`."}, {t:"No, because comparing two strings causes an error", why:"Strings can be compared without any error. The result just follows text order."}, {t:"Yes, because JavaScript turns typed digits into numbers", why:"`.value` stays a string, even for `<input type=\"number\">`. The block runs only because of text order."}]},
    {id:"t2u4-cp09", lesson:"t2u4-l4", level:1, q:"`function ticket(price, qty = 1) { return price * qty; }` What is `ticket(8)`?", options:[{t:"NaN", why:"That’s what happens without a default: `8 * undefined`. Here `qty = 1` fills the gap."}, {t:"undefined", why:"The function has a `return`, so it gives back a value: 8."}, {t:"An error, because an argument is missing", why:"Leaving out an argument is allowed. The parameter gets its default, or `undefined` if it has none."}, {t:"8", ok:true, why:"The second argument is missing, so `qty` uses its default value, 1: 8 × 1 = 8."}]},
    {id:"t2u4-cp10", lesson:"t2u4-l4", level:3, q:"`const half = (n) => { n / 2; };` What does `console.log(half(10));` show?", options:[{t:"`undefined`", ok:true, why:"With braces, an arrow function has an ordinary body and needs `return`. Without it, the function gives back `undefined`."}, {t:"`5`", why:"The value is worked out but never returned. Only an arrow with no braces returns its expression automatically."}, {t:"An error, because arrow functions can’t use braces", why:"Braces are allowed. They just mean you have to write `return` yourself."}, {t:"The text `n / 2`", why:"JavaScript doesn’t show code as text here. The function returns nothing, so `undefined` is logged."}]},
    {id:"t2u4-cp11", lesson:"t2u4-l10", level:3, q:"`const stall = { name: \"Plant swap\", tables: 12 };` Later the code runs `stall.tables = stall.tables + 2;`. What happens?", options:[{t:"A TypeError: assignment to a constant variable", why:"That error comes from reassigning the name itself, as in `stall = …`. Changing a property is allowed."}, {t:"Nothing changes, because `const` objects are read-only", why:"`const` doesn’t make the contents read-only, just as you can still `push` to a `const` array."}, {t:"It works: `stall.tables` becomes 14", ok:true, why:"`const` stops the name `stall` pointing to a different object. It doesn’t freeze the object’s properties."}, {t:"It adds a second `tables` property", why:"An object has one property for each name. Assigning to `stall.tables` replaces its value."}]},
    {id:"t2u4-cp12", lesson:"t2u4-l5", level:2, q:"Nia wants every `.price` on the page to get the class `sale`. `document.querySelector(\".price\").classList.add(\"sale\");` changes only the first one. What fixes it?", options:[{t:"Change the selector to `#price`", why:"An id matches one element at most. She needs every matching element."}, {t:"Run the same line again once for each price", why:"Each run of `querySelector(\".price\")` finds the same first element again."}, {t:"Use `classList.toggle` instead of `add`", why:"`toggle` still changes only that one element. The problem is that only one element was found."}, {t:"Use `querySelectorAll(\".price\")` and add the class in a `for...of` loop", ok:true, why:"`querySelector` gives back only the first match. `querySelectorAll` gives all of them, in a list you can loop over."}]}
  ],
  codex:[
   {id:"js-what-it-does", title:"What JavaScript does, and where it runs", aka:["JavaScript","JS","ECMAScript","script element","defer"], tags:["javascript","basics","web"],
    summary:"JavaScript is the programming language that gives web pages behavior; browsers download it with the page and run it on your device.",
    levels:{
     starter:[
      "A web page has three layers. **HTML** is the content, **CSS** is the look, and **JavaScript** is the behavior: what happens when you tap a button, type in a box or wait for a countdown.",
      "JavaScript comes with the page, like a set of instructions tucked inside a parcel. Your browser opens the parcel and follows the instructions **on your own device**. That’s why a menu can still open after your connection drops, and why heavy pages can feel slow on an older phone.",
      "Despite the name, JavaScript has almost nothing to do with the language Java. The name was chosen in 1995 for marketing reasons.",
      {key:"HTML is what’s there, CSS is how it looks, JavaScript is what it does."},
      "You don’t need to install anything to start: every browser can run JavaScript, and this app’s Web Lab lets you write and test it on a phone."
     ],
     builder:[
      "Pages load JavaScript with the `<script>` element, usually pointing to a separate file:",
      {code:'<script src="script.js" defer><\/script>', lang:"html"},
      "Where you put it matters, because the browser reads HTML top to bottom. A plain script **pauses** reading while it downloads and runs, so a plain script in the `<head>` runs before the `<body>` exists and can’t find elements. Three good options:",
      {table:[
        ["Option","How it behaves"],
        ["`defer` in the `<head>`","Downloads while the HTML is read; runs after the whole page is read, in order"],
        ["Plain script before `</body>`","Runs after the content above it; the download may start later"],
        ["`type=\"module\"` in the `<head>`","Deferred automatically; needs the page served over HTTP(S), not opened as a file"]
      ]},
      "`defer` only applies to scripts with a `src`; on code written inside the `<script>` element itself it has no effect. Inline event attributes such as `onclick=\"…\"` still work but mix languages; keep JavaScript in its own file and attach behavior with `addEventListener`.",
      "The browser’s **JavaScript engine** runs the code: V8 in Chrome and Edge, SpiderMonkey in Firefox, JavaScriptCore in Safari. Code runs as a list of statements, top to bottom.",
      "MDN’s course puts module scripts in the head; this unit uses `defer` because it also works when you open the HTML file straight from your computer, without a web server."
     ],
     pro:[
      "The language is standardized as **ECMAScript** (ECMA-262), maintained by Ecma International’s TC39 committee, which publishes a new edition every year. ES2015 (also called ES6) was the big modern update: `let`, `const`, arrow functions, template literals, classes, modules and `for...of`. Browsers then add the **Web APIs** on top, such as the DOM, `fetch` and `localStorage`. These aren’t part of ECMAScript; they come from WHATWG and W3C standards. Node.js offers different APIs (files, network servers) around the same language.",
      "Engines don’t simply interpret line by line: they parse the whole script first (which is why a syntax error anywhere stops the whole script), then interpret and **just-in-time compile** hot code into machine code. MDN still calls JavaScript an interpreted language, since compilation happens while the program runs rather than ahead of time.",
      "Script loading in detail: `async` scripts download in parallel and run as soon as they arrive, in no guaranteed order, which suits independent scripts such as analytics. `defer` scripts keep document order and run before the `DOMContentLoaded` event. Module scripts are deferred by default, run in strict mode, have their own top-level scope, and can `import` other modules.",
      "Security model: page JavaScript runs in a **sandbox**. It can’t read your files or other sites’ data (the same-origin policy), but it can do anything the page itself can, with your login. That’s why pasting unknown code into the Console, or letting other people’s text become code (XSS), is dangerous."
     ]
    },
    related:["js-errors","js-console-debugging","dom-basics","js-variables"],
    read:[{book:"mdn", where:"Dynamic scripting with JavaScript → What is JavaScript?"},{book:"ejs", where:"Introduction and Chapter 13, “JavaScript and the Browser”"}],
    sources:[{t:"MDN: What is JavaScript?", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/What_is_JavaScript"},{t:"MDN: <script>: The Script element", url:"https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script"},{t:"MDN: JavaScript technologies overview", url:"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/JavaScript_technologies_overview"}], checked:"2026-11"},

   {id:"js-variables", title:"Variables: const and let", aka:["const","let","var","binding","declaration","assignment"], tags:["javascript","basics"],
    summary:"A variable is a name for a value; use const for names that won’t be reassigned and let for those that will, and avoid the older var.",
    levels:{
     starter:[
      "A **variable** is a name you give a value so you can use it later, like a name tag tied to something with a piece of string. `const siteName = \"Garden club\";` ties the name `siteName` to the text “Garden club”.",
      "Modern JavaScript has two ways to make one:",
      {list:["`const` for a name that will always point at the same value (most names).","`let` for a name you’ll point at new values, such as a score or a running total."]},
      "The `=` sign doesn’t mean “equals” here. It means “make this name refer to this value”. So `score = score + 1` is perfectly sensible: work out the new number, then move the tag to it.",
      {key:"Use const when you can, and let when you have to."},
      "Good names save time: `ticketPrice` says what it holds; `x` doesn’t."
     ],
     builder:[
      {code:['const shop = "Fatima’s Fabrics";','let basketTotal = 0;','basketTotal = basketTotal + 12;  // fine','shop = "Other";  // TypeError: Assignment to constant variable.'].join("\n"), lang:"js"},
      {list:[
        "A `const` must be given its value immediately; `const x;` is a SyntaxError. A `let` can start empty and holds `undefined` until assigned.",
        "Neither can be declared twice in the same scope: a second `let basketTotal` is a SyntaxError, which catches copy-paste mistakes.",
        "Both are **block-scoped**: created inside `{ }`, they disappear at the closing brace.",
        "Using either before its declaration line throws a ReferenceError (“Cannot access … before initialization”)."
      ]},
      "`const` protects the **name**, not the contents. `const guests = [];` can still `guests.push(\"Mei\")`, and `const book = {}` can gain properties. What you can’t do is point `guests` at a different array.",
      "**Naming rules:** letters, digits, `_` and `$`; no digit at the start; no spaces or hyphens; case-sensitive; not a reserved word such as `let`, `if` or `function`. **Convention:** lower camel case (`firstName`), booleans starting with `is`/`has`, and short names only for tiny jobs (`i` in a loop).",
      "A common pattern: declare with `const` everything that won’t be reassigned (elements you find, settings, lists), and use `let` only for the few values that change, such as a score. If you later need to reassign a `const`, the TypeError points to the exact line, and switching to `let` becomes a deliberate choice rather than an accident."
     ],
     pro:[
      "`var` is the pre-2015 keyword. Its differences are why style guides and MDN recommend against it:",
      {table:[
        ["Behavior","var","let / const"],
        ["Scope","Whole function (ignores blocks)","The enclosing block"],
        ["Redeclare in same scope","Allowed silently","SyntaxError"],
        ["Use before declaration","`undefined` (hoisted)","ReferenceError (temporal dead zone)"],
        ["Top level of a classic script","Creates a property on `window`","No `window` property"]
      ]},
      "The “temporal dead zone” is the stretch between entering a scope and reaching the `let`/`const` line; the name exists but can’t be touched. This turns order mistakes into loud errors rather than silent `undefined`s.",
      "A classic loop bug that `let` fixes: with `for (var i = 0; i < 3; i++) { buttons[i].addEventListener(\"click\", () => console.log(i)); }` every button logs 3, because all three functions share one `i`. With `let`, each round gets a fresh binding, so they log 0, 1 and 2.",
      "Constants that are true configuration values are sometimes written in UPPER_SNAKE_CASE (`MAX_GUESTS`). `Object.freeze(obj)` makes an object’s own properties read-only (shallowly), which is different from `const`. The Chrome Console relaxes some rules for convenience: re-running a `let` declaration in a new Console input is allowed there, but not in a script.",
      "Code-checking tools called linters (ESLint is a common one) can flag `var`, unused variables, and `let` declarations that are never reassigned (its `prefer-const` rule)."
     ]
    },
    related:["js-types","js-functions","js-arrays-loops","js-what-it-does"],
    read:[{book:"mdn", where:"Dynamic scripting with JavaScript → Storing the information you need — Variables"},{book:"ejs", where:"Chapter 2, “Program Structure”: “Bindings” and “Binding names”"}],
    sources:[{t:"MDN: Storing the information you need — Variables", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Variables"},{t:"MDN: const", url:"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const"},{t:"MDN: let", url:"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let"}], checked:"2026-11"},

   {id:"js-types", title:"Values and types", aka:["string","number","boolean","undefined","null","NaN","typeof","type coercion","template literal"], tags:["javascript","basics","data"],
    summary:"Every JavaScript value has a type, such as string, number or boolean; knowing the type explains surprises like \"5\" + 1 giving \"51\".",
    levels:{
     starter:[
      "JavaScript sorts values into **types**, and the type decides what you can do with a value:",
      {table:[["Type","Looks like","For"],["String","`\"Hana\"`, `\"42\"`","Text (in quotes)"],["Number","`42`, `3.5`","Amounts"],["Boolean","`true`, `false`","Yes/no"],["undefined","`undefined`","Not set yet"],["null","`null`","Deliberately empty"]]},
      "Quotes matter: `42` is a number you can calculate with, but `\"42\"` is text that happens to contain digits. Anything typed into a box on a web page arrives as text, so it must be converted before doing sums.",
      {key:"When a result looks strange, ask what type each value is. `typeof value` tells you."},
      "Why it matters: a shop page that adds “15” and “25” typed into two boxes shows 1525 instead of 40, because both values are text and `+` joins text. Converting them to numbers first, with `Number(…)`, fixes it."
     ],
     builder:[
      "**Strings** can use `\"…\"`, `'…'` or backticks. Backticks make a **template literal**, which can drop values in with `${…}` and span several lines. Useful string tools: `length`, `trim()`, `toUpperCase()`, `includes()`.",
      "**Numbers** are all one type (whole and decimal). The operators are `+`, `-`, `*`, `/`, `%` (remainder) and a double star for powers, with the usual precedence. Watch for:",
      {list:[
        "`0.1 + 0.2` → `0.30000000000000004`: decimals are approximate in binary. Round for display with `toFixed(2)` (which returns a **string**), or count money in whole cents.",
        "`NaN` (“not a number”) from impossible arithmetic such as `\"five\" * 2`. `typeof NaN` is `\"number\"`, and `NaN === NaN` is false; test with `Number.isNaN(x)`.",
        "`10 / 0` → `Infinity`, not an error."
      ]},
      "**Coercion**: operators convert mismatched types without warning. `+` prefers strings (`\"5\" + 1` → `\"51\"`); `-`, `*` and `/` prefer numbers (`\"5\" * 1` → 5). Convert deliberately with `Number(\"5\")` or `String(5)`; note `Number(\"\")` is 0 and `Number(\"12 kg\")` is NaN.",
      "**undefined vs null**: JavaScript produces `undefined` for “not set” (an unassigned variable, a missing property, a function with no `return`). Code and browser APIs use `null` for “deliberately nothing”, such as `querySelector` finding no match."
     ],
     pro:[
      "ECMAScript has seven **primitive** types (string, number, bigint, boolean, undefined, symbol, null) plus **objects**, which include arrays and functions. Primitives are immutable: string methods return new strings rather than changing the original.",
      "`typeof` results to know: `typeof null` is `\"object\"` (a bug kept since the first version for compatibility); `typeof []` is `\"object\"` (use `Array.isArray`); `typeof function(){}` is `\"function\"`.",
      "Numbers are IEEE 754 double-precision floats. Whole numbers are exact only up to `Number.MAX_SAFE_INTEGER` (9007199254740991); beyond that, use `BigInt` (`123n`). For money, either work in integer minor units or use a decimal library; `Intl.NumberFormat` formats currency for display in the reader’s locale.",
      "`parseInt(\"12 kg\")` gives 12 and `parseFloat(\"3.5m\")` gives 3.5: they read leading digits and stop, which is lenient but can hide bad input. `Number()` is stricter and returns NaN for trailing junk. For form fields, `input.valueAsNumber` returns a number (NaN when empty) for `type=\"number\"`.",
      "Strings are sequences of UTF-16 code units, so `\"😀\".length` is 2. Comparing strings with `<` compares code units, which puts capitals before lower-case letters; for human sorting use `a.localeCompare(b)`.",
      "Convert deliberately rather than relying on the rules: `String(x)` or a template literal for text, `Number(x)` for numbers, `Boolean(x)` (or `!!x`) for truthiness. Being explicit shows your intent to the next reader and avoids surprises when the input is not what you expected."
     ]
    },
    related:["js-variables","js-operators-comparison","js-errors"],
    read:[{book:"mdn", where:"Dynamic scripting with JavaScript → Basic math in JavaScript — numbers and operators; Handling text — strings in JavaScript"},{book:"ejs", where:"Chapter 1, “Values, Types, and Operators”"}],
    sources:[{t:"MDN: JavaScript data types and data structures", url:"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Data_structures"},{t:"MDN: typeof", url:"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof"},{t:"MDN: Template literals (Template strings)", url:"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals"}], checked:"2026-11"},

   {id:"js-operators-comparison", title:"Comparisons and logic", aka:["===","==","strict equality","&&","||","!","truthy","falsy"], tags:["javascript","logic"],
    summary:"Comparisons such as === and < give true or false; && (and), || (or) and ! (not) combine them, and any value can act as true or false in a condition.",
    levels:{
     starter:[
      "Programs decide by asking yes-or-no questions. A **comparison** gives back `true` or `false`:",
      {list:["`age >= 18`: is age 18 or more?","`answer === \"yes\"`: is the answer exactly “yes”?","`total !== 0`: is the total anything other than 0?"]},
      "Use three equals signs, `===`. It checks that both the value and the type match, so the text `\"7\"` doesn’t count as equal to the number `7`. (One equals sign, `=`, is assignment, not comparison.)",
      "Join questions with **and** (`&&`, both must be true), **or** (`||`, at least one true) and **not** (`!`, flips true and false): `age < 5 || isMember` gives free entry to small children and to members.",
      {key:"Compare with `===` and `!==`, and write each side of `&&` and `||` in full."}
     ],
     builder:[
      {table:[["Expression","Result","Why"],["`\"5\" === 5`","false","Different types"],["`\"5\" == 5`","true","`==` converts first"],["`\"10\" < \"9\"`","true","Strings compare as text"],["`NaN === NaN`","false","NaN equals nothing"]]},
      "Loose equality `==` converts values with rules that surprise everyone (`\"\" == 0` and `\"0\" == 0` are true, but `\"\" == \"0\"` is false). Convert on purpose and use `===`.",
      "**Truthy and falsy.** In an `if` or with `&&`, `||` and `!`, any value counts as true or false. The falsy values are `false`, `0`, `-0`, `0n`, `\"\"`, `null`, `undefined` and `NaN` (plus the legacy `document.all`). Everything else is truthy, including `\"0\"`, `\"false\"`, `[]` and `{}`.",
      "That makes `if (nickname)` a quick test for “not empty”, but it treats a genuine `0` as missing. When zero is a real answer, compare explicitly: `if (count > 0)`.",
      "`!!value` converts anything to its boolean, which is handy when logging what an `if` will see.",
      "Combined checks read better when each part is named: `const isWeekend = day === \"Sat\" || day === \"Sun\";` and then `if (isWeekend && isOpen)`. Write each comparison in full: `age >= 16 && <= 80` is a SyntaxError; it must be `age >= 16 && age <= 80`."
     ],
     pro:[
      "`&&` and `||` don’t always return booleans; they return one of their operands and **short-circuit**. `a || b` returns `a` if it’s truthy, otherwise `b`; `a && b` returns `a` if it’s falsy, otherwise `b`. The right side is evaluated only if needed, so `user && user.name` avoids reading a property of `null`.",
      "The old default-value idiom `const n = input || 10;` replaces **every** falsy value, including a legitimate 0 or empty string. Modern code uses the nullish coalescing operator `??`, which only falls back for `null` and `undefined`, and optional chaining `?.` to read through possibly missing objects (`user?.name`).",
      "Precedence: `!` binds tightest, then comparisons, then `&&`, then `||`. `a || b && c` means `a || (b && c)`. Add brackets when mixing them; the next reader will thank you.",
      "`==` has one widely accepted use: `x == null` is true for both `null` and `undefined`. Everything else is clearer with `===`. `Object.is(a, b)` is like `===` but treats `NaN` as equal to itself and distinguishes `0` from `-0`.",
      "Relational comparisons between a string and a number convert the string to a number (`\"10\" < 9` is false), but two strings compare by UTF-16 code units. For human-friendly ordering use `localeCompare`, optionally with `{ numeric: true }` so “item 10” sorts after “item 9”."
     ]
    },
    related:["js-conditionals","js-types","js-arrays-loops"],
    read:[{book:"mdn", where:"Dynamic scripting with JavaScript → Making decisions in your code — conditionals"},{book:"ejs", where:"Chapter 1, “Values, Types, and Operators”: “Boolean values” and “Automatic type conversion”"}],
    sources:[{t:"MDN: Equality comparisons and sameness", url:"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Equality_comparisons_and_sameness"},{t:"MDN: Strict equality (===)", url:"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Strict_equality"},{t:"MDN Glossary: Falsy", url:"https://developer.mozilla.org/en-US/docs/Glossary/Falsy"}], checked:"2026-11"},

   {id:"js-conditionals", title:"Decisions with if and else", aka:["if","else if","else","conditional","branch"], tags:["javascript","logic"],
    summary:"An if statement runs a block only when its condition is true; else if and else handle the other cases, checked from top to bottom.",
    levels:{
     starter:[
      "Real rules have cases: children pay less, members get in free, the shop is closed on Mondays. An `if` statement lets a program follow such rules:",
      {code:['if (age < 12) {','  price = 4;','} else {','  price = 10;','}'].join("\n"), lang:"js"},
      "The question (the **condition**) goes in round brackets. The code to run when it’s true goes in curly braces. `else` says what to do otherwise.",
      "Add more cases with `else if`. JavaScript asks the questions **in order** and runs only the first block whose answer is yes; the rest are skipped.",
      {key:"In an if … else if … else chain, exactly one block runs: the first one whose condition is true."},
      "A condition is a question with a yes-or-no answer, such as `age < 12` or `day === \"Mon\"`. You can try one on its own in the Console: type it and the Console answers `true` or `false`."
     ],
     builder:[
      {code:['if (age < 12) {','  price = 4;','} else if (age >= 65) {','  price = 6;','} else {','  price = 10;','}'].join("\n"), lang:"js"},
      {list:[
        "**Order the cases** from most specific to most general. `if (age >= 12)` first would catch a 70-year-old before the senior check.",
        "**Test the boundaries**: for rules at 12 and 65, try 11, 12, 64 and 65. Most bugs happen at the edges (`<` versus `<=`).",
        "**Always use braces**, even for one line. Without them only the next statement belongs to the `if`, which bites when someone adds a second line.",
        "**Conditions can combine**: `if (isMember && age >= 16)`."
      ]},
      "For two simple outcomes, the **conditional (ternary) operator** is a compact expression: `const label = stock > 0 ? \"In stock\" : \"Sold out\";`. Use it for choosing a value, not for running big blocks.",
      "An early `return` inside a function can replace deep nesting: check the problem cases first (empty input, impossible values), return, and let the main work follow unindented. The bill splitter in this unit does exactly this.",
      "Test every branch. For a rule with three cases, choose inputs that reach each block at least once, plus the values right at the boundaries. A temporary `console.log(\"senior branch\")` inside a block confirms which one actually ran."
     ],
     pro:[
      "`switch` compares one value against many cases using strict equality, falling through to the next case unless you `break` (or `return`):",
      {code:['switch (day) {','  case "Sat":','  case "Sun":','    hours = "10–16";','    break;','  default:','    hours = "9–18";','}'].join("\n"), lang:"js"},
      "Forgetting `break` is a classic bug; many teams prefer a lookup object (`const hours = { Sat: \"10–16\", Sun: \"10–16\" }[day] ?? \"9–18\";`) or `if`/`else if` for readability.",
      "Conditions are evaluated with truthiness, so `if (items.length)` means “if the array isn’t empty”. It’s idiomatic but slightly implicit; `items.length > 0` reads more clearly to newcomers.",
      "Keep conditions readable by naming them: `const isWeekend = day === \"Sat\" || day === \"Sun\";` then `if (isWeekend)`. Deeply nested `if`s are a sign to extract a function or use guard clauses.",
      "Floating-point comparisons deserve care: `0.1 + 0.2 === 0.3` is false. Compare with a tolerance, such as `Math.abs(a - b) < 1e-9`, or work in integers.",
      "When a chain of conditions only maps inputs to outputs, keeping that mapping in data (an object or array) rather than in code makes it easier to extend and test. Boolean logic can also simplify conditions: `!(a && b)` means the same as `!a || !b`, and `!(a || b)` the same as `!a && !b` (De Morgan’s laws)."
     ]
    },
    related:["js-operators-comparison","js-functions","js-arrays-loops"],
    read:[{book:"mdn", where:"Dynamic scripting with JavaScript → Making decisions in your code — conditionals"},{book:"ejs", where:"Chapter 2, “Program Structure”: “Conditional execution” and “Dispatching on a value with switch”"}],
    sources:[{t:"MDN: Making decisions in your code — conditionals", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Conditionals"},{t:"MDN: if...else", url:"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/if...else"}], checked:"2026-11"},

   {id:"js-functions", title:"Functions, parameters and return values", aka:["function","parameter","argument","return","arrow function","scope","default parameter"], tags:["javascript","functions"],
    summary:"A function is a named, reusable block of code: values go in through parameters, and return sends a result back to the caller.",
    levels:{
     starter:[
      "A **function** is like a recipe card: write the steps once, give them a name, and use the name whenever you need them.",
      {code:['function splitBill(total, people) {','  return total / people;','}','const share = splitBill(60, 4);  // 15'].join("\n"), lang:"js"},
      {list:["`total` and `people` are **parameters**: placeholders for the values the function needs.","`60` and `4` are **arguments**: the actual values passed in when it’s called, matched in order.","`return` sends the answer back to where the function was called, so `share` becomes 15."]},
      "A function does nothing until it’s **called**, with its name and round brackets. Then the same steps can run again and again with different values.",
      {key:"`console.log` shows a value to you; `return` gives it to the program. A function without `return` gives back `undefined`."},
      "Name functions with verbs that say what they do: `splitBill`, `showMenu`, `countLateLoans`. A good name makes the code that calls it read almost like a sentence."
     ],
     builder:[
      "Three ways you’ll see functions written:",
      {code:['function double(n) { return n * 2; }  // declaration','const triple = function (n) { return n * 3; }; // expression','const half = (n) => n / 2;  // arrow function'].join("\n"), lang:"js"},
      "An arrow function without braces returns its single expression automatically; with braces it needs `return` like any other function.",
      {list:[
        "**Missing arguments** are `undefined`; give defaults with `function greet(name = \"friend\")`.",
        "**`return` ends the function** immediately; lines after it in the same block never run. A bare `return;` just stops early.",
        "**Scope:** variables declared inside a function (or inside any `{ }` block with `let`/`const`) exist only there. Code inside can see outer variables; code outside can’t see in.",
        "**Functions are values:** you can store them in variables and pass them to other functions, which is exactly what `addEventListener(\"click\", showMenu)` does. Pass the function’s name without `()`; with `()` you’d call it immediately and pass its result."
      ]},
      "Good functions do one job, have a name that is a verb (`splitBill`, `showMenu`), take what they need as parameters and return a result instead of changing outside variables.",
      "Test a function on its own in the Console before connecting it to a page: call `splitBill(60, 4)` and check you get 15, then try awkward inputs such as 0 people. Bugs are far easier to find in a small function than in a whole page."
     ],
     pro:[
      "**Hoisting:** function declarations are available throughout their scope, even before the line where they appear. Function expressions and arrow functions stored in `const` are not usable before their line.",
      "**Closures:** a function remembers the variables of the scope it was created in, even after that scope has finished. This is why a click counter’s listener can keep using a `let count` declared outside it, and why each loop round with `let` gets its own value.",
      "**Arrow functions differ** from `function` in ways that matter later: they don’t have their own `this` (they use the surrounding one), can’t be used with `new`, and have no `arguments` object. That makes them ideal for short callbacks and unsuitable as object methods that rely on `this`.",
      "**Pure functions** (same inputs always give the same output, no side effects) are the easiest to test and reuse. Keep DOM access and other side effects at the edges, and keep the calculations, such as `splitBill`, pure.",
      "**Rest parameters** collect any number of arguments into an array: `function sum(...nums) { … }`. **Higher-order functions** take or return functions; array methods such as `map`, `filter` and `reduce` are the everyday examples (Eloquent JavaScript Chapter 5, “Higher-order Functions”).",
      "Recursion (a function calling itself) is legal; without a stopping case it ends with an error: `RangeError: Maximum call stack size exceeded` in Chrome, `InternalError: too much recursion` in Firefox."
     ]
    },
    related:["js-variables","js-objects","js-events","js-conditionals"],
    read:[{book:"mdn", where:"Dynamic scripting with JavaScript → Functions — reusable blocks of code; Build your own function; Function return values"},{book:"ejs", where:"Chapter 3, “Functions”"}],
    sources:[{t:"MDN: Functions — reusable blocks of code", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Functions"},{t:"MDN: Functions (JavaScript Guide)", url:"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions"},{t:"MDN: Arrow function expressions", url:"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions"}], checked:"2026-11"},

   {id:"js-arrays-loops", title:"Arrays and loops", aka:["array","index","length","push","for...of","for loop","while","infinite loop","off-by-one"], tags:["javascript","data","loops"],
    summary:"Arrays hold values in order, numbered from 0; loops such as for...of, for and while repeat code for each item or until a condition is false.",
    levels:{
     starter:[
      "An **array** is a numbered list: `const guests = [\"Amara\", \"Kenji\", \"Lucía\"];`. Each item has an **index**, and counting starts at **0**, so `guests[0]` is Amara and `guests[2]` is Lucía. `guests.length` is 3.",
      "A **loop** repeats work. To do something with every item, use `for...of`:",
      {code:['for (const guest of guests) {','  console.log(`Welcome, ${guest}!`);','}'].join("\n"), lang:"js"},
      "The block runs once per item, with `guest` set to each name in turn, and stops when the list runs out.",
      {key:"The first index is 0 and the last is `length - 1`."},
      "Arrays fit anything that comes as a list: guests, prices in a basket, steps in a recipe, scores in a game. Add to the end with `guests.push(\"Tomás\")`, and ask whether something is there with `guests.includes(\"Kenji\")`. A loop saves writing the same line once per item, however long the list grows."
     ],
     builder:[
      {table:[["Tool","What it does"],["`arr[i]`","Reads the item at index i (`undefined` if there isn’t one)"],["`arr.length`","How many items"],["`arr.push(x)`","Adds x to the end"],["`arr.includes(x)`","Is x in the list?"],["`arr.indexOf(x)`","Position of x, or -1"]]},
      "Three loops, each with its use:",
      {list:[
        "`for (const item of arr)`: every item, in order. The safest choice for arrays: it stops when the items run out (unless the loop keeps adding to the same array).",
        "`for (let i = 0; i < arr.length; i++)`: when you need the index. The three parts are start, condition (checked before each round) and update (after each round). Use `<`, not `<=`, or you’ll read one past the end.",
        "`while (condition)`: when you don’t know how many rounds you need, such as “keep doubling until we pass 100”."
      ]},
      "**Infinite loops** happen when nothing inside changes the condition (a missing `count++`, or a counter going the wrong way). The tab freezes; close it, fix the update, and try again.",
      "`const` arrays can still change their contents with `push`; `const` only stops the name being pointed at another array.",
      "To build a new list from an old one, start with an empty array and `push` inside a loop: `const cheap = []; for (const p of prices) { if (p < 3) cheap.push(p); }`. The original array is left untouched."
     ],
     pro:[
      "**Array methods** often replace hand-written loops: `forEach` runs a function per item; `map` makes a new array of transformed items; `filter` keeps the items that pass a test; `find` returns the first match; `reduce` folds the array into one value; `some`/`every` answer yes-or-no questions. `sort` sorts **in place** and compares as strings by default, so `[10, 9, 1].sort()` gives `[1, 10, 9]`; pass a compare function: `arr.sort((a, b) => a - b)`.",
      "**`for...in` is not for arrays**: it loops over property **names** (as strings), can include inherited ones and doesn’t guarantee the order you expect. Use `for...of` for values, or `arr.entries()` to get index and value together: `for (const [i, item] of arr.entries())`.",
      "`break` leaves a loop early; `continue` skips to the next round. Both work in `for`, `for...of` and `while`, but not inside `forEach` callbacks.",
      "Mutating an array while iterating it (pushing to it, or removing items by index) causes skipped or repeated items. Build a new array instead (`filter`), or loop backwards when removing.",
      "Copying: `const copy = [...arr]` makes a shallow copy; `copy === arr` is false. Two different arrays with the same items are not `===`, because objects compare by identity. Out-of-range writes create “holes”: `arr[10] = 1` on a 3-item array makes its length 11."
     ]
    },
    related:["js-objects","js-operators-comparison","js-conditionals","js-functions"],
    read:[{book:"mdn", where:"Dynamic scripting with JavaScript → Arrays; Looping code"},{book:"ejs", where:"Chapter 2, “Program Structure” (loops) and Chapter 4, “Data Structures: Objects and Arrays”"}],
    sources:[{t:"MDN: Arrays (Learn web development)", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Arrays"},{t:"MDN: Looping code", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Loops"},{t:"MDN: for...of", url:"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of"}], checked:"2026-11"},

   {id:"js-objects", title:"Objects, properties and methods", aka:["object","property","method","dot notation","bracket notation","this","array of objects"], tags:["javascript","data"],
    summary:"An object groups related values under names (properties); a property holding a function is a method, and arrays of objects model lists of real things.",
    levels:{
     starter:[
      "An **object** is like a filled-in form: each box has a label and a value.",
      {code:['const book = {','  title: "The Shared Garden",','  pages: 320,','  borrowed: false','};','console.log(book.title);  // The Shared Garden'].join("\n"), lang:"js"},
      "Each label–value pair is a **property**. Read one with a dot: `book.pages`. Change one by assigning: `book.borrowed = true`.",
      "A list of similar things, such as books on loan or events in a calendar, is an **array of objects**, and a loop can visit each one.",
      {key:"Arrays are for “which one, in what order”; objects are for “which property”."},
      "Objects can hold any kind of value: text, numbers, true or false, even arrays (`skills: [\"guitar\", \"first aid\"]`) or other objects. Reading a property that doesn’t exist gives `undefined` rather than an error, so check the spelling when a value seems to be missing. Arrays and page elements are objects too, and strings behave much like them, which is why they have properties such as `length`."
     ],
     builder:[
      {list:[
        "**Dot notation** (`book.title`) is the usual way. **Bracket notation** (`book[\"title\"]`) takes a string, so it works with a name stored in a variable (`book[field]`) or names with spaces.",
        "Reading a missing property gives `undefined`, not an error, so a typo such as `book.titel` fails without an error message. Log the object to see its real property names.",
        "Assigning to a new name adds a property; `delete book.borrowed` removes one.",
        "A `const` object can still change its properties; `const` only fixes which object the name refers to."
      ]},
      "A **method** is a property whose value is a function. Inside it, `this` refers to the object it was called on:",
      {code:['const counter = {','  count: 0,','  add() {','    this.count++;','    return this.count;','  }','};','counter.add();  // 1'].join("\n"), lang:"js"},
      "Strings and arrays have built-in methods (`\"hi\".toUpperCase()`, `list.push(4)`), and so do DOM elements (`button.addEventListener(…)`). The round brackets are the difference between calling a method and just reading a property.",
      "Looping over an array of objects with an `if` inside (to count, total or pick out matches) is one of the most common patterns in all programming.",
      "Use the same property names for every object in an array (always `title`, never sometimes `name`): loops and checks rely on each object having the same shape. To see what an object really contains, `console.log(book)` shows every property, and `console.table(loans)` shows an array of objects as a table."
     ],
     pro:[
      "Objects are compared and copied **by reference**: two variables can point at the same object, so a change through one is visible through the other, and `{a: 1} === {a: 1}` is false. Shallow-copy with `{ ...obj }`; for a deep copy of plain data, `structuredClone(obj)`.",
      "Handy syntax: shorthand properties (`{ name, age }` when variables already have those names), computed names (`{ [key]: value }`), destructuring (`const { title, pages } = book;`), and optional chaining (`book.author?.name`).",
      "`Object.keys(obj)`, `Object.values(obj)` and `Object.entries(obj)` turn an object into arrays you can loop over with `for...of`. `\"title\" in book` checks whether a property exists (including inherited ones); `Object.hasOwn(book, \"title\")` checks only its own.",
      "`this` is decided by **how** a function is called, not where it is written. `counter.add()` sets `this` to `counter`, but passing `counter.add` as a callback loses it. Arrow functions don’t have their own `this`, so don’t use them as methods that rely on it.",
      "**JSON** (JavaScript Object Notation) is the text format for sending objects between programs: `JSON.stringify(obj)` and `JSON.parse(text)`. It looks like object literals but requires double-quoted property names and allows no functions, `undefined` or comments.",
      "Every object has a **prototype** it inherits properties from; that’s where methods such as `push` live. Classes (`class Book { … }`) are a cleaner syntax over prototypes (Eloquent JavaScript Chapter 6, “The Secret Life of Objects”)."
     ]
    },
    related:["js-arrays-loops","js-functions","dom-basics"],
    read:[{book:"mdn", where:"Dynamic scripting with JavaScript → JavaScript object basics"},{book:"ejs", where:"Chapter 4, “Data Structures: Objects and Arrays”"}],
    sources:[{t:"MDN: JavaScript object basics", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Object_basics"},{t:"MDN: Working with objects", url:"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects"}], checked:"2026-11"},

   {id:"dom-basics", title:"The DOM: finding and changing elements", aka:["DOM","Document Object Model","querySelector","querySelectorAll","textContent","innerHTML","classList","XSS"], tags:["javascript","dom","web","security"],
    summary:"The DOM is the browser’s live tree of a page; JavaScript finds elements with querySelector and changes them, using textContent for text and classList for looks.",
    levels:{
     starter:[
      "When a browser reads HTML, it builds a **tree** of everything on the page in memory, called the **DOM** (Document Object Model). JavaScript can find any part of that tree and change it, and the screen updates to match.",
      {code:['const hours = document.querySelector("#hours");','hours.textContent = "Open today, 9:00 to 17:00";'].join("\n"), lang:"js"},
      "`document.querySelector` finds an element using the same selectors as CSS (`#id`, `.class`, `h1`). `textContent` replaces its text.",
      {warn:"Use `textContent` for anything a person typed. `innerHTML` treats text as HTML, which can let someone else’s code run on your page."},
      {key:"Find an element, then change it. The DOM is the page as JavaScript sees it."},
      "The DOM is live. The browser’s developer tools (the Elements panel) show the page as it is now, including your script’s changes, which can differ from the original HTML file."
     ],
     builder:[
      {table:[["Task","Code"],["First match","`document.querySelector(\".price\")`"],["All matches","`document.querySelectorAll(\".price\")` (loop with `for...of`)"],["Change text","`el.textContent = \"…\"`"],["Switch a class","`el.classList.add / remove / toggle / contains(\"name\")`"],["Make an element","`document.createElement(\"li\")`, then `list.append(li)`"],["Read an input","`input.value` (always a string)"]]},
      "`querySelector` returns `null` when nothing matches. The next line then fails with a TypeError (“Cannot set properties of null”). Check the selector’s spelling and capitals, and make sure the script runs after the page is read (`defer`).",
      "Keep the look in CSS and switch classes from JavaScript; class names in `classList` have no dot.",
      "**Why `innerHTML` is risky:** it parses its string as HTML. If that string contains a visitor’s typing, they can include something like an image whose `onerror` attribute runs code. This is **cross-site scripting (XSS)**, and MDN calls `innerHTML` “probably the most common vector” for it. Use `textContent` for text, and `createElement` plus `textContent` to build new elements. `innerHTML` is acceptable only for fixed HTML you wrote yourself.",
      "The DOM is live: the developer tools’ Elements panel (Inspector in Firefox) shows its current state, including your script’s changes, while View source shows the original file.",
      "Store elements you use more than once in `const` variables at the top of your script, so each selector is written once and is easy to fix."
     ],
     pro:[
      "The DOM is defined by the WHATWG DOM and HTML standards. Nodes include elements, text nodes and comments; `children` gives element children only, while `childNodes` includes text nodes (often whitespace).",
      "`querySelectorAll` returns a **static** NodeList (a snapshot), while older methods such as `getElementsByClassName` return **live** HTMLCollections that update as the document changes. `element.querySelector` searches only inside that element. `getElementById` is a fast alternative for ids (no `#`).",
      "`textContent` vs `innerText`: `textContent` returns all text, including hidden elements and the text of `<script>`/`<style>`, and doesn’t trigger layout. `innerText` is aware of CSS (skips hidden text) and forces a reflow when read, so it is slower.",
      "Defense in depth against XSS: never build HTML by concatenating untrusted strings; prefer DOM methods (`createElement`, `textContent`, `setAttribute` on safe attributes); be careful with URLs in `href` (a `javascript:` URL runs code); and on real sites use a **Content Security Policy**, and Trusted Types where supported, to block injected scripts. Note that `<script>` elements inserted via `innerHTML` don’t run, but event-handler attributes do.",
      "Performance: each DOM change can trigger style recalculation and layout. Batch changes (build a list in a `DocumentFragment` or a string you control, then insert once), and avoid reading layout values (`offsetHeight`) between writes in a loop."
     ]
    },
    related:["js-events","js-what-it-does","js-objects","js-console-debugging"],
    read:[{book:"mdn", where:"Dynamic scripting with JavaScript → DOM scripting introduction"},{book:"ejs", where:"Chapter 14, “The Document Object Model”"}],
    sources:[{t:"MDN: DOM scripting introduction", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/DOM_scripting"},{t:"MDN: Element: innerHTML property (Security considerations)", url:"https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML"},{t:"MDN: Node: textContent property", url:"https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent"}], checked:"2026-11"},

   {id:"js-events", title:"Events and event listeners", aka:["event","addEventListener","click","input event","submit","event object","onclick"], tags:["javascript","dom","web"],
    summary:"Events are things that happen on a page, such as clicks; addEventListener asks the browser to run a function each time one happens.",
    levels:{
     starter:[
      "Pages respond to **events**: a tap, a click, a key press, typing in a box. You tell the browser “when this happens to that element, run this function” with `addEventListener`:",
      {code:['const button = document.querySelector("#more");','button.addEventListener("click", () => {','  document.querySelector("#extra").classList.toggle("hidden");','});'].join("\n"), lang:"js"},
      "The function doesn’t run straight away. The browser keeps it and runs it **every time** the button is clicked.",
      "Use a real `<button>` for things people click: it works with a keyboard, a mouse, a touch screen and a screen reader without extra work.",
      {key:"Find the element, listen for the event, change the page in the function."},
      "Common events include `\"click\"` (a tap or click, or Enter on a focused button), `\"input\"` (the text in a box changed) and `\"submit\"` (a form was sent). Each listener runs only when its event happens, so a page can do nothing until someone does something."
     ],
     builder:[
      {list:[
        "The first argument is the event’s name as a string: `\"click\"`, `\"input\"` (the value of a box changed), `\"change\"`, `\"submit\"` (a form was sent), `\"keydown\"`. Not `\"onclick\"`: that’s the old attribute’s name.",
        "The second is the function to run. Pass the function itself (`showMenu`), not a call (`showMenu()`), which would run once immediately.",
        "Read changing things, such as `input.value`, **inside** the listener, so you get the value at the moment of the event.",
        "The function receives an **event object**: `(event) => { … }`. `event.target` is the element the event happened on."
      ]},
      "For forms, listen for `\"submit\"` on the `<form>` rather than `\"click\"` on its button: that also catches someone pressing [[kbd:Enter]]. Call `event.preventDefault()` first if you handle the data in JavaScript instead of sending the page somewhere.",
      "Inline handlers (`<button onclick=\"go()\">`) still work but mix HTML and JavaScript and must be repeated on every element; MDN calls them bad practice. `addEventListener` keeps behavior in the script and allows several listeners per event.",
      "Variables that must remember things between events (a click count) belong **outside** the listener; variables needed for one event belong inside.",
      "Keep listeners short: read the values, call a function that does the work, then update the page. The function can then be tested on its own in the Console."
     ],
     pro:[
      "**Propagation:** most events **bubble** from the target up through its ancestors to `document`. That enables **event delegation**: one listener on a list (`ul.addEventListener(\"click\", …)`) can handle clicks on any item, including ones added later, by checking `event.target.closest(\"li\")`. `event.stopPropagation()` stops bubbling; use it sparingly.",
      "**Options:** `addEventListener(type, fn, { once: true })` removes itself after one call; `{ passive: true }` promises not to call `preventDefault`, which helps scrolling performance for touch and wheel listeners. `removeEventListener` needs the **same function reference**, so an inline arrow function can’t be removed later; store it in a variable first.",
      "**Default actions:** links navigate, forms submit and reload, checkboxes toggle. `event.preventDefault()` cancels them. Prefer keeping the default when it helps (a real link should stay a link).",
      "**Pointer vs touch vs mouse:** `click` fires for mouse, touch and keyboard activation of buttons, so it’s the most inclusive choice. Pointer events (`pointerdown`, `pointermove`) unify mouse, pen and touch when you need more detail.",
      "**Timing:** listeners run on the main thread one at a time (the event loop). A slow listener freezes the page; long work should be split up or moved to a Web Worker. Use `DOMContentLoaded` for code in non-deferred scripts that must wait for the HTML."
     ]
    },
    related:["dom-basics","js-functions","js-console-debugging"],
    read:[{book:"mdn", where:"Dynamic scripting with JavaScript → Introduction to events; Event bubbling"},{book:"ejs", where:"Chapter 15, “Handling Events”"}],
    sources:[{t:"MDN: Introduction to events", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Events"},{t:"MDN: EventTarget: addEventListener() method", url:"https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener"},{t:"MDN: Element: classList property", url:"https://developer.mozilla.org/en-US/docs/Web/API/Element/classList"}], checked:"2026-11"},

   {id:"js-console-debugging", title:"The Console and debugging", aka:["console","console.log","DevTools","debugger","breakpoint","logic error"], tags:["javascript","debugging","tools"],
    summary:"The Console shows a page’s messages and errors and runs JavaScript you type; console.log and breakpoints let you see what your code is really doing.",
    levels:{
     starter:[
      "Every desktop browser has **developer tools**, and the **Console** is the panel where JavaScript talks back. It shows errors, shows anything your code logs, and runs lines you type.",
      {table:[["Where","Open the Console"],["Chrome or Edge, Windows/Linux/ChromeOS","[[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:J]]"],["Chrome or Edge, Mac","[[kbd:Cmd]] + [[kbd:Option]] + [[kbd:J]]"],["Firefox","[[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:K]] ([[kbd:Cmd]] + [[kbd:Option]] + [[kbd:K]] on Mac)"],["Safari","Turn on Settings → Advanced → Show features for web developers, then Develop → Show Web Inspector"]]},
      "Phone browsers have no Console; this app’s Web Lab shows Console output and errors instead.",
      "`console.log(\"total is\", total);` prints values so you can see what’s really happening inside your code.",
      {warn:"Don’t paste code into the Console because a stranger asked you to. It runs with your login on that site."}
     ],
     builder:[
      "**A debugging routine** that works for any bug:",
      {ol:["Reproduce the problem with the Console open.","Read any error: its type, message and line. Fix the first one first.","No error? Log the values you’re relying on just before the misbehaving line, with labels and types: `console.log(\"bill:\", bill, typeof bill)`.","Move the log until you find the first place a value is wrong.","Change one thing, test again, remove the extra logs."]},
      "Useful Console tools: `console.error` and `console.warn` (stand out, and show where they were called from), `console.table(arrayOfObjects)` (a neat table), and typing a variable’s name in the Console to inspect it. The Console prints `undefined` after statements that produce no value; that’s not an error.",
      "**Logic errors** are the hardest: no message, just a wrong answer (a `<=` that should be `<`, conditions in the wrong order, strings joined instead of added). Predict what each value should be before you log it, then compare.",
      "On a school or work device, developer tools may be disabled by an administrator.",
      "Label your logs so you can tell them apart: `console.log(\"after split:\", share)` is far easier to read than a bare number among several others."
     ],
     pro:[
      "**Breakpoints** pause execution so you can inspect every variable at that moment. In Chrome DevTools use the **Sources** panel; in Firefox, the **Debugger**; in Safari, **Sources** in Web Inspector. Click a line number to set one, then step over, into and out of function calls and watch the **Scope** pane. The `debugger;` statement pauses at that line whenever the tools are open.",
      "Other breakpoint types save time: conditional breakpoints (pause only when `people === 0`), logpoints (log without editing code), DOM-change breakpoints (pause when an element is modified) and event-listener breakpoints (pause on any click).",
      "**Preserve log** keeps Console messages across page reloads. **Network** shows whether `script.js` actually loaded (a 404 there explains a script that “does nothing”). The Elements panel shows the live DOM and which classes are currently applied.",
      "Logging an object shows a **live** reference: the Console reads its details when you first expand it, so it may show newer values than at log time. Log `JSON.stringify(obj)` or a copy (`structuredClone(obj)`) if you need a snapshot.",
      "Mobile debugging: Safari on iPhone can be inspected from Safari on a Mac (on the iPhone turn on **Settings → Apps → Safari → Advanced → Web Inspector**, connect it to the Mac with a cable, then use the Mac’s Develop menu); Chrome on Android can be inspected from desktop Chrome at `chrome://inspect` with USB debugging enabled."
     ]
    },
    related:["js-errors","js-what-it-does","dom-basics"],
    read:[{book:"mdn", where:"Dynamic scripting with JavaScript → JavaScript debugging and error handling"},{book:"ejs", where:"Chapter 8, “Bugs and Errors”: “Debugging”"}],
    sources:[{t:"MDN: JavaScript debugging and error handling", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Debugging_JavaScript"},{t:"MDN: console: log() static method", url:"https://developer.mozilla.org/en-US/docs/Web/API/console/log_static"},{t:"Chrome for Developers: Open Chrome DevTools", url:"https://developer.chrome.com/docs/devtools/open"}], checked:"2026-11"},

   {id:"js-errors", title:"Reading JavaScript errors", aka:["error message","SyntaxError","ReferenceError","TypeError","runtime error","stack trace","try...catch"], tags:["javascript","debugging"],
    summary:"An error message names the kind of problem, describes it and points to the line; syntax errors stop a whole script, runtime errors stop it at the failing line.",
    levels:{
     starter:[
      "Errors are normal: they are JavaScript telling you exactly where it got confused. An error message has three parts:",
      {ex:"Uncaught ReferenceError: visitorCount is not defined\n    at script.js:2:13", label:"An error", mono:true},
      {list:["**Type**: `ReferenceError`, the kind of problem.","**Message**: `visitorCount is not defined`, the details.","**Place**: `script.js:2:13`, file, line 2, character 13. Click it in the Console to jump there."]},
      "Fix the **first** error first. Later errors are often side effects of the first one.",
      {key:"Read the type, read the message, go to the line, check that line and the one before."},
      "Two kinds behave differently. A **syntax error** (broken grammar, such as a missing bracket) stops the whole script before any of it runs. A **runtime error** (such as an unknown name) stops it at that line, after the earlier lines have already run."
     ],
     builder:[
      {table:[["Type","Usually means","Check"],["SyntaxError","The code breaks the language’s grammar","Brackets, quotes, commas on that line and the line before"],["ReferenceError","An unknown name","Spelling, capitals, whether it was declared, scope"],["TypeError","A value used the wrong way (often `null`/`undefined`, or calling something that isn’t a function)","Did `querySelector` find anything? Is the method name exact?"],["RangeError","A number out of the allowed range","`toFixed(200)`; in Chrome, endless recursion"]]},
      "**Syntax errors** are found when the engine first reads the script, so **nothing in that script runs**, not even the lines above the mistake. **Runtime errors** happen while running: everything before the failing line has already happened, and nothing after it runs.",
      "Browsers word errors differently. For a misspelled id, Chrome says `Cannot set properties of null (setting 'textContent')` while Firefox says something like `can't access property \"textContent\", … is null`. The type and line number are what matter. MDN’s JavaScript error reference explains each message.",
      "A **logic error** produces no message at all, just a wrong result. Those need `console.log` and careful predictions (see {{js-console-debugging}}).",
      "Many messages have their own page in MDN’s JavaScript error reference, with an example of the mistake and the fix. Searching for the exact message in quotes usually finds it."
     ],
     pro:[
      "Errors are objects (`Error`, with subclasses such as `TypeError`) that carry `name`, `message` and `stack`. The **stack trace** lists the chain of function calls that led to the error, most recent first; read from the top to find the first line in your own code.",
      "**try…catch** lets a program handle an error instead of stopping:",
      {code:['try {','  const data = JSON.parse(text);','  show(data);','} catch (error) {','  message.textContent = "That file isn’t valid JSON.";','  console.error(error);','}'].join("\n"), lang:"js"},
      "Catch errors where you can do something useful (tell the user, try again, use a default). Swallowing errors silently with an empty `catch` hides bugs. `throw new Error(\"…\")` raises your own errors for impossible situations.",
      "An error in one listener or one script file doesn’t stop the others: each event handler call and each `<script>` runs separately. That’s why a page can be half-working.",
      "Errors in **asynchronous** code (promises, `fetch`) appear as “Uncaught (in promise)”; handle them with `.catch()` or `try…catch` around `await`. In production, sites often collect errors with `window.addEventListener(\"error\", …)` and report them, and use **source maps** so minified code’s line numbers map back to the original files.",
      "Strict mode (automatic in modules and classes) turns some silent mistakes into errors, such as assigning to an undeclared variable.",
      "A `finally` block runs after `try` and `catch` whatever happened, which suits tidying up, such as re-enabling a button that was disabled while work was in progress."
     ]
    },
    related:["js-console-debugging","js-what-it-does","dom-basics"],
    read:[{book:"mdn", where:"Dynamic scripting with JavaScript → What went wrong? Troubleshooting JavaScript"},{book:"ejs", where:"Chapter 8, “Bugs and Errors”"}],
    sources:[{t:"MDN: What went wrong? Troubleshooting JavaScript", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/What_went_wrong"},{t:"MDN: JavaScript error reference", url:"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors"}], checked:"2026-11"}
  ],
  terms:[
   {id:"js-variable", term:"Variable (JavaScript)", def:"A name that refers to a value so you can use it later, created with const or let. Eloquent JavaScript calls variables bindings.", codex:"js-variables"},
   {id:"const", term:"const", def:"Creates a variable that can’t be reassigned to a different value. Its contents (such as an array’s items) can still change.", codex:"js-variables"},
   {id:"let", term:"let", def:"Creates a variable that can be reassigned later, such as a counter or a running total. It exists only inside the block where it was made.", codex:"js-variables"},
   {id:"string", term:"String", def:"A piece of text in JavaScript, written in quotes or backticks, such as \"Amara\" or \"42\". Digits in quotes are text, not a number.", codex:"js-types"},
   {id:"number-type", term:"Number (type)", def:"JavaScript’s type for amounts, whole or decimal, such as 42 or 3.5. Decimals are stored approximately, so 0.1 + 0.2 isn’t exactly 0.3.", codex:"js-types"},
   {id:"boolean", term:"Boolean", def:"A value that is either true or false. Comparisons such as age >= 18 produce booleans.", codex:"js-types"},
   {id:"undefined", term:"undefined", def:"JavaScript’s value for “not set yet”: a variable with no value, a missing property, or the result of a function with no return.", codex:"js-types"},
   {id:"null-value", term:"null", def:"A value meaning “deliberately empty”. For example, document.querySelector gives back null when no element matches.", codex:"js-types"},
   {id:"array", term:"Array", def:"An ordered list of values in square brackets, such as [\"Mon\", \"Tue\"]. Items are numbered from 0, and length says how many there are.", codex:"js-arrays-loops"},
   {id:"js-array-index", term:"Index (array)", def:"An item’s position number in an array, counted from 0. The last item’s index is length − 1.", codex:"js-arrays-loops"},
   {id:"object", term:"Object", def:"A group of named values (properties) in curly braces, such as { title: \"Atlas\", pages: 120 }. Read a property with a dot: book.title.", codex:"js-objects"},
   {id:"js-method", term:"Method", def:"A function stored in an object’s property and called with a dot and round brackets, such as \"hi\".toUpperCase() or list.push(4).", codex:"js-objects"},
   {id:"function-js", term:"Function (JavaScript)", def:"A named, reusable block of code that runs when it is called. It can take values in through parameters and give one back with return.", codex:"js-functions"},
   {id:"parameter", term:"Parameter", def:"A placeholder name in a function’s definition that receives a value when the function is called. The value passed in is called an argument.", codex:"js-functions"},
   {id:"return-value", term:"Return value", def:"The value a function sends back to the code that called it, using return. A function without return gives back undefined.", codex:"js-functions"},
   {id:"arrow-function", term:"Arrow function", def:"A shorter way to write a function: (n) => n * 2. Without braces it returns its expression automatically.", codex:"js-functions"},
   {id:"js-scope", term:"Scope", def:"The part of a program where a variable can be used. Variables made inside a function or a { } block can’t be seen from outside it.", codex:"js-functions"},
   {id:"condition", term:"Condition", def:"An expression that is checked for true or false to decide what happens next, such as the age < 12 in if (age < 12).", codex:"js-conditionals"},
   {id:"strict-equality", term:"Strict equality (===)", def:"A comparison that is true only when both values have the same type and the same value. Safer than ==, which converts types first.", codex:"js-operators-comparison"},
   {id:"truthy-falsy", term:"Truthy and falsy", def:"How JavaScript treats any value in a condition. The falsy values are false, 0, -0, 0n, \"\", null, undefined and NaN; everything else is truthy.", codex:"js-operators-comparison"},
   {id:"loop", term:"Loop", def:"Code that repeats a block, either once for each item (for...of) or while a condition stays true (for, while).", codex:"js-arrays-loops"},
   {id:"template-literal", term:"Template literal", def:"A string written between backticks that can include values with ${…}, such as a greeting that drops in a person’s name.", codex:"js-types"},
   {id:"nan", term:"NaN", def:"“Not a number”: the result of arithmetic that has no numeric answer, such as \"five\" * 2. Test for it with Number.isNaN().", codex:"js-types"},
   {id:"type-coercion", term:"Type coercion", def:"JavaScript converting a value to another type, as when \"5\" + 1 gives \"51\" but \"5\" * 1 gives 5.", codex:"js-types"},
   {id:"js-keyword", term:"Reserved word", def:"A word with a special meaning in JavaScript, such as let, const, if, for or function, which can’t be used as a variable name.", codex:"js-variables"},
   {id:"js-statement", term:"Statement", def:"One instruction in a program, usually on its own line and ended with a semicolon. Statements run in order, top to bottom.", codex:"js-what-it-does"},
   {id:"js-comment", term:"Comment (code)", def:"A note for humans that JavaScript ignores: everything after // on a line, or between /* and */.", codex:"js-what-it-does"},
   {id:"ecmascript", term:"ECMAScript", def:"The official standard that defines the JavaScript language, published by Ecma International and updated every year.", codex:"js-what-it-does"},
   {id:"dom", term:"DOM", def:"Document Object Model: the browser’s live tree of objects representing a page. JavaScript changes the DOM, and the screen updates to match.", codex:"dom-basics"},
   {id:"query-selector", term:"querySelector", def:"A method that finds the first element matching a CSS selector, such as document.querySelector(\"#total\"). It gives back null if nothing matches.", codex:"dom-basics"},
   {id:"js-xss", term:"Cross-site scripting (XSS)", def:"An attack where text from one person is treated as code and runs in other people’s browsers, often through innerHTML. Using textContent for text prevents it.", codex:"dom-basics"},
   {id:"event", term:"Event", def:"Something that happens on a page, such as a click, a key press or typing in a box, which code can respond to.", codex:"js-events"},
   {id:"event-listener", term:"Event listener", def:"A function the browser runs every time a particular event happens on an element, attached with addEventListener.", codex:"js-events"},
   {id:"console-log", term:"console.log", def:"A built-in function that writes values to the browser’s Console, used to see what code is doing. People see it; the program can’t use it.", codex:"js-console-debugging"},
   {id:"syntax-error", term:"Syntax error", def:"A mistake in the grammar of the code, such as a missing bracket. The engine can’t read the script, so none of it runs.", codex:"js-errors"},
   {id:"runtime-error", term:"Runtime error", def:"An error that happens while valid code is running, such as using a name that doesn’t exist. Lines before it have already run; lines after it don’t.", codex:"js-errors"},
   {id:"js-expression", term:"Expression", def:"A piece of code that gives a value, such as 7 * 6, tickets + 1 or the name of a variable. JavaScript works it out before using it.", codex:"js-operators-comparison"},
   {id:"js-operator", term:"Operator (JavaScript)", def:"A symbol or word that does something with values, such as +, *, %, ===, && or typeof.", codex:"js-operators-comparison"},
   {id:"js-property", term:"Property (JavaScript)", def:"A named value that belongs to something, read with a dot: a string’s length, or an object’s title in book.title.", codex:"js-objects"}
  ],
  bank:[
   /* ---- Lesson 1 · Meet JavaScript ---- */
   {id:"t2u4-q01", lesson:"t2u4-l1", level:1, q:"What does JavaScript add to a web page that HTML and CSS can’t?", options:[
     {t:"Behavior: reacting to what visitors do", ok:true, why:"Responding to taps and typing, calculating, and changing the page while it’s open. HTML gives structure and CSS gives presentation; reacting and calculating need a programming language."},
     {t:"The text and headings", why:"Content is HTML’s job. JavaScript can change text, but the page’s content belongs in the HTML."},
     {t:"Colors, fonts and the layout of the page", why:"That’s CSS. JavaScript can switch classes that CSS styles, but the styling itself is in CSS."},
     {t:"The web address of the page", why:"Addresses come from where the file is hosted, not from JavaScript."}
   ]},
   {id:"t2u4-q02", lesson:"t2u4-l1", level:1, q:"Where does the JavaScript of an ordinary web page run?", options:[
     {t:"In the visitor’s browser, on their own device", ok:true, why:"The script is downloaded with the page and the browser’s JavaScript engine runs it locally."},
     {t:"Only on the website’s server", why:"Some sites also run JavaScript on servers (for example with Node.js), but a page’s own scripts run in the browser."},
     {t:"Inside a Java program that must be installed", why:"JavaScript isn’t Java, and it needs no extra installation. Every browser includes a JavaScript engine."},
     {t:"In a separate app that each website installs on your device", why:"Nothing is installed for each site. The page’s scripts run in the browser’s own JavaScript engine."}
   ]},
   {id:"t2u4-q04", lesson:"t2u4-l1", level:1, q:"Which of these is the normal way to write a comment in a JavaScript file?", options:[
     {t:"`// check the stock first`", ok:true, why:"`//` starts a comment that runs to the end of the line."},
     {t:"`<!-- check the stock first -->`", why:"That’s an HTML comment, which belongs in HTML files. JavaScript comments use `//` or `/* … */`."},
     {t:"`# check the stock first`", why:"`#` starts comments in Python and the command line, not in JavaScript."},
     {t:"`console.log(\"// check the stock\");`", why:"Inside quotes, `//` is just text. This line runs and logs it."}
   ]},
   {id:"t2u4-q08", lesson:"t2u4-l1", level:1, q:"What is ECMAScript?", options:[
     {t:"The official standard for the JavaScript language", ok:true, why:"Ecma International publishes it, and the TC39 committee updates it every year. Browsers implement it."},
     {t:"A newer version of Java for web pages", why:"It has nothing to do with Java; it’s the standard for JavaScript."},
     {t:"A browser made by Ecma", why:"It’s a specification document, not a browser."},
     {t:"A library you must install before you can use JavaScript", why:"Nothing needs installing: browsers already implement the ECMAScript standard."}
   ]},
   {id:"t2u4-q46", lesson:"t2u4-l1", level:1, q:"What does `console.log(\"2 + 2\");` show in the Console?", options:[
     {t:"`2 + 2`", ok:true, why:"The quotes make `2 + 2` a piece of text (a string), so it is shown exactly as written."},
     {t:"`4`", why:"That needs a calculation without quotes: `console.log(2 + 2);`."},
     {t:"`\"2 + 2\"` with the quotes", why:"The quotes only mark where the text starts and ends. They aren’t shown."},
     {t:"An error, because numbers can’t go in quotes", why:"Anything can go in quotes. It just becomes text."}
   ]},
   {id:"t2u4-q47", lesson:"t2u4-l1", level:2, q:"Which line shows the number 15 in the Console?", options:[
     {t:"`console.log(5 * 3);`", ok:true, why:"No quotes, so `5 * 3` is a calculation, and `*` means multiply: 15."},
     {t:"`console.log(\"5 * 3\");`", why:"The quotes make it text, so it shows `5 * 3`, not 15."},
     {t:"`Console.log(15);`", why:"JavaScript is case-sensitive. `Console` with a capital C doesn’t exist, so the script stops with an error before anything is shown."},
     {t:"`console.log(5 x 3);`", why:"JavaScript multiplies with `*`. To JavaScript, the letter x is just a name here, so this line can’t run."}
   ]},
   /* ---- Lesson 2 · Reading error messages ---- */
   {id:"t2u4-q05", lesson:"t2u4-l6", level:3, q:"Ana’s 10-line script has a missing `)` on line 4. Line 1 is `console.log(\"Starting\");`, but the Console shows only an error and no “Starting”. Why?", options:[
     {t:"A syntax error stops the whole script before any of it runs", ok:true, why:"The engine reads the entire script first. Broken grammar anywhere means none of it runs, including line 1."},
     {t:"Line 1 must also be wrong", why:"Line 1 is fine. Syntax errors prevent the whole script from starting."},
     {t:"The Console only shows the most recent message", why:"The Console keeps all messages. “Starting” was never logged."},
     {t:"Errors always delete earlier output", why:"Errors don’t remove earlier messages. A runtime error on line 4 would have left “Starting” visible."}
   ]},
   {id:"t2u4-q06", lesson:"t2u4-l6", level:2, q:"The Console shows `Uncaught ReferenceError: totl is not defined` with `app.js:7:15`. Where should you look first?", options:[
     {t:"Line 7 of app.js, around the 15th character, for the name `totl`", ok:true, why:"The location is file:line:column. A ReferenceError on an unknown name is usually a typo, here probably for `total`."},
     {t:"Line 15 of app.js", why:"The first number after the file name is the line (7); the second is the character position (15)."},
     {t:"The 7th script file on the page", why:"The location names the file directly: app.js. The 7 is a line number."},
     {t:"Anywhere: errors don’t say where they happened", why:"They do: the file, line and column are right there, and clicking them in the Console jumps to the line."}
   ]},
   {id:"t2u4-q07", lesson:"t2u4-l6", level:3, q:"Kenji gets a message in a game’s chat: “Open your browser Console on the game site and paste this code to unlock free coins.” What should he do?", options:[
     {t:"Not paste it: it could take over his account", ok:true, why:"Code in the Console runs with his login on that site. This is a known scam: Console code can do anything the page can do as him. Some browsers warn about pasting for exactly this reason."},
     {t:"Paste it, because the Console can’t change anything important", why:"The Console runs real JavaScript on the page, with his session: it can read and send his data."},
     {t:"Paste it, but only on a phone", why:"Phones have no Console anyway, and the risk is the same wherever the code runs."},
     {t:"Paste it and then close the tab quickly", why:"The code runs the instant it’s entered; closing the tab afterwards doesn’t undo what it did."}
   ]},
   {id:"t2u4-q09", lesson:"t2u4-l6", level:3, q:"Hana types `console.log(\"Hello\")` into the Console. It shows `Hello`, then a gray `undefined`. What does the `undefined` mean?", options:[
     {t:"`console.log` gives back no value", ok:true, why:"The Console prints the value of each line you enter. `console.log` displays its message and returns nothing, which shows as `undefined`. It isn’t an error."},
     {t:"Her code has an error", why:"Errors appear in red with a type such as ReferenceError. This is just a value."},
     {t:"The word Hello wasn’t defined", why:"`\"Hello\"` is a string, and it was logged successfully."},
     {t:"The browser doesn’t support console.log", why:"Every browser supports it; the Hello line proves it worked."}
   ]},
   {id:"t2u4-q48", lesson:"t2u4-l6", level:1, q:"Which mistake gives a **SyntaxError**?", options:[
     {t:"A closing quote is missing: `console.log(\"Hello);`", ok:true, why:"A string that is never closed breaks the grammar, so the engine can’t read the script: `SyntaxError: Invalid or unexpected token`."},
     {t:"A name is misspelled: `consol.log(\"Hello\");`", why:"The grammar is fine, but the name doesn’t exist. That is a ReferenceError, found while the script runs."},
     {t:"A method has the wrong capitals: `console.Log(\"Hello\");`", why:"The grammar is fine. `console` exists but has no `Log`, so this is a TypeError while the script runs."},
     {t:"A line starts with `//`", why:"That is a comment. JavaScript skips it; it isn’t an error at all."}
   ]},
   {id:"t2u4-q49", lesson:"t2u4-l6", level:3, q:"Mei’s error page shows `JavaScript · line 6` and `ReferenceError: tota is not defined`. Console output shows three lines. What does this tell her?", options:[
     {t:"The script ran until line 6, where it used a name that doesn’t exist", ok:true, why:"A ReferenceError is a runtime error: the lines before it ran (and logged three lines), then line 6 stopped the script. `tota` is probably a typo for `total`."},
     {t:"Nothing in her script ran", why:"That happens with a SyntaxError. Here three lines were logged, so the script ran until line 6."},
     {t:"Lines 1 to 3 have mistakes", why:"Those lines ran fine. The message points to line 6."},
     {t:"The Lab is broken, because errors should stop the whole script", why:"Only a syntax error stops the whole script. A runtime error stops it at the line where it happens."}
   ]},
   /* ---- Lesson 3 · Values and variables ---- */
   {id:"t2u4-q10", lesson:"t2u4-l2", level:1, q:"What does `typeof \"42\"` give?", options:[
     {t:"`\"string\"`", ok:true, why:"The quotes make it text, even though it contains only digits."},
     {t:"`\"number\"`", why:"Without quotes, `42` would be a number. With quotes, it’s a string."},
     {t:"`\"boolean\"`", why:"Booleans are only `true` and `false`."},
     {t:"`42`", why:"`typeof` always gives back the type’s name as a string, not the value."}
   ]},
   {id:"t2u4-q11", lesson:"t2u4-l2", level:2, q:"A page stores its club name, which will never be reassigned. Which declaration fits best?", options:[
     {t:"`const clubName = \"Riverside Readers\";`", ok:true, why:"`const` is the default for names that won’t be reassigned; it prevents accidents and tells readers it won’t change."},
     {t:"`let clubName = \"Riverside Readers\";`", why:"It works, but `let` signals the value will change. Use `const` when you can."},
     {t:"`var clubName = \"Riverside Readers\";`", why:"`var` is the older, error-prone keyword. Modern code uses `const` or `let`."},
     {t:"`clubName = \"Riverside Readers\";`", why:"Without `const` or `let`, the variable isn’t declared properly. Some scripts stop with an error here, and a typo in the name would make a new variable without any warning."}
   ]},
   {id:"t2u4-q15", lesson:"t2u4-l2", level:1, q:"Which of these is **not** a valid JavaScript variable name?", options:[
     {t:"`first-name`", ok:true, why:"A hyphen is the minus operator, so this reads as `first` minus `name`. Use `firstName`."},
     {t:"`firstName`", why:"Valid, and the usual lower camel case style."},
     {t:"`total_2`", why:"Letters, digits and underscores are allowed, as long as it doesn’t start with a digit."},
     {t:"`$price`", why:"`$` is allowed in names."}
   ]},
   {id:"t2u4-q18", lesson:"t2u4-l2", level:1, q:"What is the usual difference between `undefined` and `null`?", options:[
     {t:"`undefined`: never set; `null`: empty on purpose", ok:true, why:"`undefined` means nothing has been set; `null` is a value someone chose to mean “empty”. JavaScript produces `undefined` for unset things; code and browser features use `null` on purpose, such as `querySelector` finding no match."},
     {t:"They are exactly the same value", why:"They’re different values of different types (`null === undefined` is false), though both mean “no real value”."},
     {t:"`null` means an error happened and `undefined` doesn’t", why:"Neither is an error by itself; errors happen when you try to use them like real values."},
     {t:"`undefined` is a string and `null` is a number", why:"Each is its own type. `typeof undefined` is \"undefined\"; `typeof null` is \"object\" only because of an old bug."}
   ]},
   {id:"t2u4-q50", lesson:"t2u4-l2", level:2, q:"What does this log?\n\n`let points = 4;`\n`points = points * 2;`\n`points = points - 1;`\n`console.log(points);`", options:[
     {t:"7", ok:true, why:"The lines run in order: 4, then 4 × 2 = 8, then 8 − 1 = 7."},
     {t:"4", why:"Each assignment gives `points` a new value. The last value is 7."},
     {t:"8", why:"That stops after the second line. The third line takes 1 away."},
     {t:"An error, because `let` can’t change", why:"`let` is exactly the keyword for values that change."}
   ]},
   {id:"t2u4-q51", lesson:"t2u4-l2", level:2, q:"Which script stops with `TypeError: Assignment to constant variable.`?", options:[
     {t:"`const pets = 2;` then `pets = 3;`", ok:true, why:"A `const` can’t be given a new value, so the second line is a TypeError."},
     {t:"`let pets = 2;` then `pets = 3;`", why:"A `let` can be given a new value. This runs without an error."},
     {t:"`const pets = 2;` then `console.log(pets + 1);`", why:"This only reads `pets` and logs 3. Nothing is assigned to it."},
     {t:"`let pets;` then `pets = 3;`", why:"A `let` can start empty and get a value later."}
   ]},
   /* ---- Lesson 4 · Working with text ---- */
   {id:"t2u4-q12", lesson:"t2u4-l7", level:2, q:"What does this log?\n\n`let a = \"3\";`\n`let b = 4;`\n`console.log(a + b);`", options:[
     {t:"`34`", ok:true, why:"`a` is a string, so `+` joins: \"3\" + 4 becomes \"34\"."},
     {t:"`7`", why:"That would need two numbers. One is the string \"3\", so `+` joins them as text."},
     {t:"`NaN`", why:"Joining a string and a number is allowed; nothing here fails to be a number in a calculation."},
     {t:"An error", why:"JavaScript converts types instead of complaining. That’s why type surprises are easy to miss."}
   ]},
   {id:"t2u4-q13", lesson:"t2u4-l7", level:2, q:"Sione writes `console.log(\"Hi ${name}\");` (with double quotes), where `name` is \"Ana\". What appears?", options:[
     {t:"`Hi ${name}`", ok:true, why:"Only template literals (written between backticks) fill in `${…}`. In double quotes it’s plain text."},
     {t:"`Hi Ana`", why:"That needs backticks instead of double quotes."},
     {t:"`Hi undefined`", why:"The variable isn’t looked up at all inside ordinary quotes; the characters are printed as they are."},
     {t:"A SyntaxError", why:"It’s a valid string that happens to contain a dollar sign and braces."}
   ]},
   {id:"t2u4-q52", lesson:"t2u4-l7", level:1, q:"Which of these gives back a copy of a string in capital letters?", options:[
     {t:"`toUpperCase()`", ok:true, why:"`\"tea\".toUpperCase()` gives `\"TEA\"`. The original string doesn’t change."},
     {t:"`trim()`", why:"`trim()` removes spaces at both ends. It doesn’t change any letters."},
     {t:"`includes()`", why:"`includes()` asks whether the text contains something, and gives `true` or `false`."},
     {t:"`length`", why:"`length` is a property: the number of characters. It changes nothing."}
   ]},
   {id:"t2u4-q53", lesson:"t2u4-l7", level:2, q:"What is `\" tea \".length` (one space at each end)?", options:[
     {t:"5", ok:true, why:"`length` counts every character: three letters and two spaces."},
     {t:"3", why:"That counts only the letters. Spaces are characters too."},
     {t:"7", why:"That counts the quote marks. They only mark the string; they aren’t part of it."},
     {t:"An error, because strings with spaces have no length", why:"Every string has a `length`, spaces included."}
   ]},
   {id:"t2u4-q54", lesson:"t2u4-l7", level:2, q:"`const name = \"Mei\";` Which way of writing the message logs `Hi, Mei!`?", options:[
     {t:"`Hi, ${name}!` written between backticks", ok:true, why:"Backticks make a template literal, so `${name}` is replaced by Mei."},
     {t:"`\"Hi, ${name}!\"` in double quotes", why:"With double quotes, `${name}` is ordinary text and is shown as typed."},
     {t:"`\"Hi,\" + name + \"!\"`", why:"This joins the pieces with no space after the comma: `Hi,Mei!`."},
     {t:"`\"Hi, \" + \"name\" + \"!\"`", why:"`\"name\"` in quotes is the word name, not the variable: `Hi, name!`."}
   ]},
   {id:"t2u4-q55", lesson:"t2u4-l7", level:3, q:"A shop’s search box checks `item.includes(word)`. The item is `\"Garden gloves\"` and the visitor types `garden`. The result is `false`. What is the most likely reason, and a fix?", options:[
     {t:"`includes` is case-sensitive; compare lower-case copies: `item.toLowerCase().includes(word.toLowerCase())`", ok:true, why:"\"Garden\" has a capital G, so it doesn’t contain \"garden\" exactly. Making both sides lower case first ignores capitals."},
     {t:"`includes` only finds whole sentences", why:"It finds any part of the text, such as `\"den\"` inside `\"garden\"`. The problem is the capital G."},
     {t:"The visitor’s word needs `trim()`", why:"`trim()` removes spaces at the ends. Here there are none; the capital G is the difference."},
     {t:"`includes` only works with numbers", why:"`includes` is a string method (arrays have one too). It works on text."}
   ]},
   /* ---- Lesson 5 · Numbers ---- */
   {id:"t2u4-q14", lesson:"t2u4-l8", level:3, q:"Mei’s page adds two amounts typed into boxes, 15 and 25, and shows 1525 instead of 40. What’s the fix?", options:[
     {t:"Convert each value with `Number(…)`", ok:true, why:"Convert before adding. Typed values arrive as strings, and `+` joins strings. `Number(\"15\") + Number(\"25\")` is 40."},
     {t:"Use `*` instead of `+`", why:"That would multiply (375), not add. The problem is the type, not the operator."},
     {t:"Put the values in quotes", why:"They’re already strings; that’s the problem."},
     {t:"Use `toFixed(2)` on the result of the sum", why:"Rounding a joined string doesn’t turn it into a sum."}
   ]},
   {id:"t2u4-q56", lesson:"t2u4-l8", level:1, q:"What does `console.log(2 + 3 * 4);` show?", options:[
     {t:"14", ok:true, why:"Multiplication comes before addition: 3 × 4 = 12, then 2 + 12 = 14."},
     {t:"20", why:"That adds first: (2 + 3) × 4. Without brackets, `*` happens first."},
     {t:"24", why:"That multiplies everything: 2 × 3 × 4. The first operator is `+`."},
     {t:"`2 + 3 * 4`", why:"There are no quotes, so JavaScript calculates the answer."}
   ]},
   {id:"t2u4-q57", lesson:"t2u4-l8", level:2, q:"Ana’s script shows a price with `(9.5).toFixed(2)`. What does she get?", options:[
     {t:"The string `\"9.50\"`", ok:true, why:"`toFixed(2)` rounds to two decimal places and gives back a string, ready for display."},
     {t:"The number 9.5", why:"`toFixed` always gives back a string, and it adds the second decimal place: `\"9.50\"`."},
     {t:"The number 10", why:"`toFixed(2)` keeps two decimal places. `toFixed(0)` would give `\"10\"`."},
     {t:"An error, because 9.5 has only one decimal place", why:"`toFixed` adds zeros when it needs to: `\"9.50\"`."}
   ]},
   {id:"t2u4-q58", lesson:"t2u4-l8", level:2, q:"What is `Number(\"7\") + 3`?", options:[
     {t:"10", ok:true, why:"`Number(\"7\")` converts the string to the number 7, so `+` adds: 10."},
     {t:"`\"73\"`", why:"That is `\"7\" + 3` without `Number`. After converting, both sides are numbers."},
     {t:"NaN", why:"`\"7\"` is a clean number in text form, so it converts without trouble."},
     {t:"`\"10\"`", why:"The result of adding two numbers is a number, not a string."}
   ]},
   {id:"t2u4-q59", lesson:"t2u4-l8", level:2, q:"What is `\"8\" - 2`?", options:[
     {t:"6", ok:true, why:"`-` only works on numbers, so the string `\"8\"` is converted to 8 first. 8 − 2 = 6."},
     {t:"`\"82\"`", why:"Only `+` joins strings. `-` converts to numbers."},
     {t:"`\"6\"`", why:"The result of `-` is always a number, not a string."},
     {t:"NaN", why:"`\"8\"` converts cleanly to a number, so the result is a real number."}
   ]},
   {id:"t2u4-q60", lesson:"t2u4-l8", level:3, q:"A sports club has 20 balls and puts them in bags of 6. Kenji writes `20 % 6` to find how many balls are left over. What does it give?", options:[
     {t:"2", ok:true, why:"6 goes into 20 three times (18), with 2 left over. `%` gives that remainder."},
     {t:"3", why:"3 is the number of full bags. `%` gives what is left over, not how many times it fits."},
     {t:"3.3333333333333335", why:"That is `20 / 6`. `%` gives the remainder instead."},
     {t:"0.2", why:"`%` has nothing to do with percent here. It is the remainder operator."}
   ]},
   /* ---- Lesson 6 · Decisions ---- */
   {id:"t2u4-q16", lesson:"t2u4-l3", level:2, q:"What does `0.1 + 0.2 === 0.3` give?", options:[
     {t:"`false`: the sum is 0.30000000000000004", ok:true, why:"Most decimals can’t be stored exactly in binary, so 0.1 + 0.2 is very slightly off. Round for display, or compare with a small tolerance."},
     {t:"`true`, because that’s just basic arithmetic", why:"In exact math it would be true, but computer numbers store decimals approximately."},
     {t:"An error", why:"The comparison works fine; it just gives a surprising result."},
     {t:"`NaN`", why:"All three are real numbers, so nothing is NaN. The comparison gives a boolean."}
   ]},
   {id:"t2u4-q19", lesson:"t2u4-l3", level:1, q:"Why is `===` usually preferred over `==`?", options:[
     {t:"`===` doesn’t convert types before comparing", ok:true, why:"That means there are no hidden conversions. `==` converts values first with rules that surprise people (`\"\" == 0` is true). `===` needs the same type and value."},
     {t:"`===` is faster to type", why:"It’s one character longer. The reason is predictability."},
     {t:"`==` doesn’t work in modern browsers", why:"It still works; it’s just easy to misread."},
     {t:"`===` assigns a value and compares it at the same time", why:"Comparison operators never assign. Assignment is a single `=`."}
   ]},
   {id:"t2u4-q22", lesson:"t2u4-l3", level:3, q:"A café gives a discount when `total > 50 || isMember`. Which customer does **not** get it?", options:[
     {t:"Total 30, not a member", ok:true, why:"Both sides are false (30 isn’t over 50, and isMember is false), so `||` gives false."},
     {t:"Total 60, not a member", why:"`total > 50` is true, and `||` only needs one true side."},
     {t:"Total 30, a member", why:"`isMember` is true, which is enough for `||`."},
     {t:"Total 50, a member", why:"50 > 50 is false, but `isMember` is true, so the discount applies."}
   ]},
   {id:"t2u4-q24", lesson:"t2u4-l3", level:1, q:"Which value is **truthy** (counts as true in an `if`)?", options:[
     {t:"`\"0\"`", ok:true, why:"Any non-empty string is truthy, even one containing a zero."},
     {t:"`0`", why:"The number 0 is falsy."},
     {t:"`\"\"`", why:"The empty string is falsy."},
     {t:"`null`", why:"`null` is falsy, as are `undefined` and `NaN`."}
   ]},
   {id:"t2u4-q61", lesson:"t2u4-l3", level:2, q:"What does this log?\n\n`const stock = 0;`\n`if (stock > 0) {`\n`  console.log(\"In stock\");`\n`} else {`\n`  console.log(\"Sold out\");`\n`}`", options:[
     {t:"Sold out", ok:true, why:"`0 > 0` is false, so the `else` block runs."},
     {t:"In stock", why:"0 isn’t greater than 0, so the `if` block is skipped."},
     {t:"Both lines", why:"`if … else` runs exactly one of its two blocks."},
     {t:"Nothing", why:"With an `else`, one block always runs. Here it is the `else` block."}
   ]},
   {id:"t2u4-q62", lesson:"t2u4-l3", level:3, q:"A park lets people volunteer when `age >= 16 && age <= 80`. Who can **not** volunteer?", options:[
     {t:"Someone aged 15", ok:true, why:"`15 >= 16` is false, and `&&` needs both sides to be true."},
     {t:"Someone aged 16", why:"`16 >= 16` is true (`>=` includes equal), and `16 <= 80` is true."},
     {t:"Someone aged 80", why:"`80 >= 16` is true, and `80 <= 80` is true (`<=` includes equal)."},
     {t:"Someone aged 45", why:"Both comparisons are true for 45."}
   ]},
   /* ---- Lesson 7 · Lists and loops ---- */
   {id:"t2u4-q17", lesson:"t2u4-l9", level:3, q:"Dmitri writes `const total = 0;` and later, in a loop, `total = total + price;`. The Console shows `TypeError: Assignment to constant variable.` What should he change?", options:[
     {t:"Declare it with `let total = 0;`", ok:true, why:"Its value is reassigned, and `const` names can’t be pointed at a new value. A running total changes, so it needs `let`."},
     {t:"Use `==` instead of `=`", why:"`==` compares; it doesn’t store anything. He needs assignment, which requires `let`."},
     {t:"Put the 0 in quotes", why:"That would make it a string and cause joining instead of adding. The error is about `const`."},
     {t:"Move the `const` inside the loop instead", why:"It would still be a `const`, so the same error appears. And a total created inside the loop would restart at 0 on every round, so it could never build up."}
   ]},
   {id:"t2u4-q20", lesson:"t2u4-l9", level:2, q:"`const fruits = [\"fig\", \"kiwi\", \"lime\"];` What is `fruits[fruits.length - 1]`?", options:[
     {t:"`\"lime\"`", ok:true, why:"`length` is 3, so this is `fruits[2]`, the last item (indexes are 0, 1, 2)."},
     {t:"`\"kiwi\"`", why:"That’s index 1. `length - 1` is 2."},
     {t:"`undefined`", why:"That’s what `fruits[3]` (or `fruits[fruits.length]`) gives. Subtracting 1 gives the last real item."},
     {t:"`3`", why:"3 is the length; the expression uses it to find the last item."}
   ]},
   {id:"t2u4-q21", lesson:"t2u4-l9", level:2, q:"`const list = [\"tea\", \"rice\"];` then `list.push(\"oil\");`. What is `list.length` now, and did the `const` cause an error?", options:[
     {t:"3, and no error", ok:true, why:"`const` stops reassigning the name, not changing the array’s contents. `push` adds to the same array. Only `list = [...]` (pointing the name elsewhere) would be an error."},
     {t:"2, because `const` arrays can’t grow", why:"`const` doesn’t freeze contents. The array now has three items."},
     {t:"An error: Assignment to constant variable", why:"That error is for `list = …`. `push` changes the array without reassigning the name."},
     {t:"3, but only if `list` was declared with `let`", why:"`let` or `const` makes no difference to `push`."}
   ]},
   {id:"t2u4-q23", lesson:"t2u4-l9", level:2, q:"How many times does the body of `for (let i = 0; i < 5; i++) { … }` run?", options:[
     {t:"5", ok:true, why:"i takes the values 0, 1, 2, 3 and 4. When i reaches 5, `i < 5` is false and the loop ends."},
     {t:"4", why:"Starting at 0 adds a round: 0 to 4 is five values."},
     {t:"6", why:"That would need `i <= 5`. With `<`, 5 itself is excluded."},
     {t:"It never stops", why:"`i++` raises i each round, so `i < 5` eventually becomes false."}
   ]},
   {id:"t2u4-q25", lesson:"t2u4-l9", level:3, q:"Priya’s loop is `for (let i = 0; i <= items.length; i++) { console.log(items[i]); }`. With three items, it logs them and then `undefined`. What’s wrong?", options:[
     {t:"`<=` makes one round too many; with `<` the last round is the last real index", ok:true, why:"With 3 items the indexes are 0–2. `i <= 3` also runs with i = 3, and `items[3]` is `undefined`. This is an off-by-one error."},
     {t:"Arrays always end with `undefined`", why:"They don’t; the extra value comes from reading past the end."},
     {t:"The loop should start at 1", why:"Then it would skip the first item (index 0) and still read past the end."},
     {t:"`console.log` can’t print the last item", why:"It prints whatever it’s given; here it was given `items[3]`, which doesn’t exist."}
   ]},
   {id:"t2u4-q26", lesson:"t2u4-l9", level:2, q:"What does this log?\n\n`let n = 1;`\n`let steps = 0;`\n`while (n < 20) {`\n`  n = n * 3;`\n`  steps = steps + 1;`\n`}`\n`console.log(steps);`", options:[
     {t:"3", ok:true, why:"n goes 1 → 3 → 9 → 27. After the third round n is 27, which isn’t below 20, so the loop stops with steps = 3."},
     {t:"2", why:"After two rounds n is 9, still below 20, so a third round runs."},
     {t:"20", why:"20 is the limit for n, not the number of rounds."},
     {t:"It never stops", why:"n triples every round, so it soon passes 20."}
   ]},
   {id:"t2u4-q27", lesson:"t2u4-l9", level:3, q:"Tomás runs a page with a new `while` loop and the tab freezes. What’s the most likely cause?", options:[
     {t:"Nothing inside the loop changes the condition, so it never becomes false", ok:true, why:"An infinite loop keeps the browser busy, so it can’t redraw the page. Check the line that should move toward the end, such as `count = count + 1`."},
     {t:"The computer is too slow for loops", why:"Loops of thousands of rounds take milliseconds. A freeze means the loop doesn’t end."},
     {t:"`while` loops aren’t supported in browsers", why:"They’re a standard part of JavaScript."},
     {t:"The loop has too few rounds", why:"Too few rounds would end quickly, not freeze."}
   ]},
   /* ---- Lesson 8 · Functions ---- */
   {id:"t2u4-q28", lesson:"t2u4-l4", level:1, q:"In `function greet(person) { … }` and the call `greet(\"Amara\")`, which is the parameter and which is the argument?", options:[
     {t:"`person` is the parameter; `\"Amara\"` is the argument", ok:true, why:"Parameters are the placeholder names in the definition. Arguments are the actual values passed in a call."},
     {t:"`\"Amara\"` is the parameter; `person` is the argument", why:"It’s the other way round: the definition has parameters, the call has arguments."},
     {t:"Both are parameters", why:"Only the name in the definition is a parameter."},
     {t:"`greet` is the parameter", why:"`greet` is the function’s name."}
   ]},
   {id:"t2u4-q29", lesson:"t2u4-l4", level:2, q:"`function area(w, h) { return w * h; }` What is `area(3, 5) + 1`?", options:[
     {t:"16", ok:true, why:"The call returns 15, and then 1 is added."},
     {t:"15", why:"That’s the return value before the `+ 1` outside the function."},
     {t:"18", why:"That would be 3 × (5 + 1). The function returns 15 first, then 1 is added."},
     {t:"`undefined`", why:"The function has `return`, so it gives back 15."}
   ]},
   {id:"t2u4-q30", lesson:"t2u4-l4", level:3, q:"Kenji writes `function isAdult(age) { if (age >= 18) { return true; } }`. What does `isAdult(15)` give?", options:[
     {t:"`undefined`, because no `return` runs for 15", ok:true, why:"The only `return` is inside the `if`. For 15 the `if` is skipped and the function ends without returning, which gives `undefined`. Add `return false;` after the `if`."},
     {t:"`false`", why:"A function doesn’t return `false` automatically; it returns `undefined` when no `return` runs."},
     {t:"`true`", why:"15 >= 18 is false, so the `return true` line never runs."},
     {t:"A ReferenceError", why:"Nothing undefined is referenced. The function simply finishes without returning a value."}
   ]},
   {id:"t2u4-q31", lesson:"t2u4-l4", level:2, q:"`const square = (n) => n * n;` What is `square(4)`?", options:[
     {t:"16", ok:true, why:"An arrow function without braces returns its expression automatically: 4 × 4."},
     {t:"8", why:"That’s 4 + 4 or 4 × 2. The function multiplies n by itself."},
     {t:"`undefined`", why:"Without braces, the arrow function returns its expression. `undefined` happens with braces and no `return`."},
     {t:"An error, because arrow functions can’t be stored in `const`", why:"Storing a function in a `const` is normal; it’s called like any function."}
   ]},
   {id:"t2u4-q32", lesson:"t2u4-l4", level:3, q:"Lucía writes this (earlier in her script, `hour` is set to 9):\n\n`if (hour < 12) { const greeting = \"Good morning\"; }`\n`console.log(greeting);`\n\nWhat happens?", options:[
     {t:"A ReferenceError", ok:true, why:"`greeting` only exists inside the `if` block. `const` and `let` are block-scoped: they disappear at the closing brace. Declare the variable before the `if` (with `let`) and assign it inside."},
     {t:"It logs Good morning", why:"That’s what the older `var` would do, because `var` ignores blocks. `const` was created inside the braces and isn’t visible after them."},
     {t:"It logs `undefined`", why:"A `const` used outside its block doesn’t give `undefined`; the name simply doesn’t exist there, which is a ReferenceError."},
     {t:"A SyntaxError", why:"The grammar is fine; the name simply isn’t in scope where it’s used."}
   ]},
   {id:"t2u4-q36", lesson:"t2u4-l4", level:2, q:"`function greet() { return \"Hi!\"; }` What does `const x = greet;` (no brackets) store in `x`?", options:[
     {t:"The function itself; it hasn’t run", ok:true, why:"Without brackets you refer to the function as a value. `x()` would now call it. This is how functions are passed to `addEventListener`."},
     {t:"The string \"Hi!\"", why:"That needs a call: `greet()`. Without brackets, nothing runs."},
     {t:"`undefined`", why:"`greet` exists, so `x` gets the function."},
     {t:"An error", why:"Referring to a function without calling it is allowed and common."}
   ]},
   /* ---- Lesson 9 · Objects ---- */
   {id:"t2u4-q33", lesson:"t2u4-l10", level:1, q:"What is a method?", options:[
     {t:"A function stored in an object’s property", ok:true, why:"It’s called with a dot and brackets, for example `\"hi\".toUpperCase()` or `list.push(4)`."},
     {t:"Any variable that is declared with `const`", why:"That’s just a constant variable; it may or may not hold a function."},
     {t:"A comment that explains a function", why:"Comments are ignored by JavaScript; a method is runnable code."},
     {t:"The value a function returns", why:"That’s a return value."}
   ]},
   {id:"t2u4-q34", lesson:"t2u4-l10", level:2, q:"`const event = { name: \"Quiz night\", seats: 40 };` What is `event.seats - 5`?", options:[
     {t:"35", ok:true, why:"`event.seats` reads the property (40), then 5 is subtracted."},
     {t:"`\"Quiz night\"`", why:"That’s `event.name`. The expression reads `seats`."},
     {t:"`NaN`", why:"`seats` holds a number, so the subtraction works."},
     {t:"`undefined`", why:"`seats` exists on the object. A misspelled name such as `event.seat` would give `undefined`."}
   ]},
   {id:"t2u4-q35", lesson:"t2u4-l10", level:3, q:"A library loop counts loans with `if (loan.days > 14) { late++; }`. The loans have `days` of 7, 21, 15 and 14. What is `late` at the end (starting from 0)?", options:[
     {t:"2", ok:true, why:"Only 21 and 15 are greater than 14. 14 itself isn’t greater than 14, and 7 isn’t either."},
     {t:"3", why:"That counts the 14, but `>` excludes it. `>=` would include it."},
     {t:"4", why:"7 and 14 fail the test, so not every loan is counted."},
     {t:"57", why:"That adds up the days. The loop adds 1 per matching loan, not the days themselves."}
   ]},
   {id:"t2u4-q63", lesson:"t2u4-l10", level:1, q:"`const book = { title: \"Atlas\", pages: 120 };` Which expression gives the same value as `book.title`?", options:[
     {t:"`book[\"title\"]`", ok:true, why:"Bracket notation, with the property name as a string, reads the same property."},
     {t:"`book[title]`", why:"Without quotes, `title` would be read as a variable name, and there is no variable called `title`."},
     {t:"`book.title()`", why:"The brackets would try to call `title` as a method, but it is a string, not a function."},
     {t:"`book[0]`", why:"Objects don’t number their properties. Index numbers are for arrays."}
   ]},
   {id:"t2u4-q64", lesson:"t2u4-l10", level:3, q:"Priya’s page shows `Seats left: undefined`. Her object is `{ name: \"Quiz night\", seats: 40 }`, and her template uses `${event.seat}`. Why?", options:[
     {t:"The property is spelled `seats`, so `event.seat` doesn’t exist", ok:true, why:"Reading a property that doesn’t exist gives `undefined` without an error. Fix the spelling: `event.seats`."},
     {t:"Template literals can’t read properties", why:"They can: `${event.seats}` works. The name is misspelled."},
     {t:"Numbers can’t be stored in objects", why:"Any value can be stored in a property, numbers included."},
     {t:"The object needs `let` instead of `const`", why:"`const` doesn’t stop you reading properties. The missing `s` is the problem."}
   ]},
   {id:"t2u4-q65", lesson:"t2u4-l10", level:2, q:"`const lamp = { on: false, switchOn: function () { this.on = true; } };` Which line turns the lamp on?", options:[
     {t:"`lamp.switchOn();`", ok:true, why:"The round brackets call the method, and inside it `this` is `lamp`, so `lamp.on` becomes true."},
     {t:"`lamp.switchOn;`", why:"Without brackets, this only refers to the function. Nothing runs."},
     {t:"`switchOn();`", why:"`switchOn` is a property of `lamp`, not a variable of its own. Call it with `lamp.` in front."},
     {t:"`lamp.on();`", why:"`on` holds a boolean, not a function, so it can’t be called."}
   ]},
   /* ---- Lesson 10 · Finding and changing the page ---- */
   {id:"t2u4-q03", lesson:"t2u4-l5", level:2, q:"Which line, placed in the `<head>`, loads `app.js` so that it can safely find elements in the `<body>`?", options:[
     {t:"`<script src=\"app.js\" defer><\/script>`", ok:true, why:"`defer` downloads the file while the HTML is read and runs it after the whole page has been read."},
     {t:"`<script src=\"app.js\"><\/script>`", why:"Without `defer`, the script runs as soon as the browser meets it in the head, before the body exists, so `querySelector` finds nothing."},
     {t:"`<script href=\"app.js\" defer><\/script>`", why:"Scripts use `src`, not `href` (that’s for links and stylesheets). This loads nothing."},
     {t:"`<script defer>` with the code from `app.js` pasted inside", why:"`defer` has no effect on inline scripts: they run immediately, before the body exists."}
   ]},
   {id:"t2u4-q37", lesson:"t2u4-l5", level:1, q:"What is the DOM?", options:[
     {t:"The browser’s live tree of objects for the page", ok:true, why:"The browser builds it from the HTML, and JavaScript can read and change it; changes show on screen immediately."},
     {t:"The HTML file exactly as it was downloaded from the server", why:"That’s the source. The DOM starts from it but changes as scripts run."},
     {t:"A JavaScript library you have to install", why:"Every browser provides the DOM; no installation needed."},
     {t:"The page’s CSS file", why:"CSS decides how the page looks. The DOM is the tree of the page’s elements, built from the HTML."}
   ]},
   {id:"t2u4-q38", lesson:"t2u4-l5", level:2, q:"No element on the page has `id=\"menu\"`. What does `document.querySelector(\"#menu\")` give back?", options:[
     {t:"`null`", ok:true, why:"`querySelector` returns `null` when nothing matches, and using it next causes a TypeError."},
     {t:"`undefined`", why:"DOM methods use `null` for “no element found”."},
     {t:"An empty element", why:"Nothing is created; you get `null`."},
     {t:"It throws an error immediately", why:"The search itself succeeds and returns `null`. The error comes when you try to use that `null`."}
   ]},
   {id:"t2u4-q39", lesson:"t2u4-l5", level:3, q:"A recipe site shows visitors’ comments with `box.innerHTML = comment;`. A reviewer warns it’s unsafe. What’s the risk, and the fix?", options:[
     {t:"Code in a comment could run (XSS); use `textContent`", ok:true, why:"A comment containing HTML with event-handler code could run in every reader’s browser: cross-site scripting (XSS). `innerHTML` parses text as HTML, so attackers can plant code. `textContent` shows any text literally and never runs it."},
     {t:"Quotes in a comment could break the page’s CSS; remove all quotes", why:"Quotes in text don’t affect CSS. The real risk is that HTML in a comment becomes real elements, which can run code."},
     {t:"`innerHTML` is slow; use `console.log` instead", why:"`console.log` only writes to the Console, so readers would see nothing. The real issue is security."},
     {t:"There’s no risk at all as long as the site uses HTTPS", why:"HTTPS protects data in transit; it doesn’t stop the page itself running planted code."}
   ]},
   {id:"t2u4-q40", lesson:"t2u4-l5", level:2, q:"Which line adds the class `open` if it’s missing and removes it if it’s there?", options:[
     {t:"`panel.classList.toggle(\"open\");`", ok:true, why:"`toggle` switches the class each time it runs."},
     {t:"`panel.classList.add(\"open\");`", why:"`add` only ever adds; a second click wouldn’t remove it."},
     {t:"`panel.classList.toggle(\".open\");`", why:"Class names in `classList` have no dot. This would toggle a class literally named “.open”."},
     {t:"`panel.classList.contains(\"open\");`", why:"`contains` only asks whether the class is there; it changes nothing."}
   ]},
   {id:"t2u4-q66", lesson:"t2u4-l5", level:2, q:"A page has `<p id=\"total\">Total: 0</p>`. Which line changes its text to `Total: 12`?", options:[
     {t:"`document.querySelector(\"#total\").textContent = \"Total: 12\";`", ok:true, why:"`#total` finds the element whose id is total, and setting `textContent` replaces its text."},
     {t:"`document.querySelector(\"total\").textContent = \"Total: 12\";`", why:"Without `#`, the selector looks for an element called `<total>`. There isn’t one, so it gives back `null`."},
     {t:"`document.querySelector(\"#total\") = \"Total: 12\";`", why:"This tries to replace the element itself, which isn’t allowed. Change its `textContent`."},
     {t:"`console.log(\"Total: 12\");`", why:"That writes to the Console, which visitors never see. The page doesn’t change."}
   ]},
   /* ---- Lesson 11 · Clicks and typing ---- */
   {id:"t2u4-q41", lesson:"t2u4-l11", level:3, q:"Fatima’s order page always shows “Total: 0”, whatever quantity she types. Her script starts with `const qty = Number(qtyBox.value);`, and the click listener shows `Total: ${qty * 4}`. Why?", options:[
     {t:"The box was read once, when the page loaded and was still empty", ok:true, why:"An empty box gives `\"\"`, and `Number(\"\")` is 0. Read `qtyBox.value` inside the listener, so you get what is there at the moment of the click."},
     {t:"`Number(…)` can’t convert typed digits", why:"It can: `Number(\"3\")` is 3. The problem is when the box was read."},
     {t:"`const` variables are reset to 0 after each click", why:"A `const` keeps its value. That is the problem: it keeps the 0 from page load."},
     {t:"She needs `innerHTML` instead of `value`", why:"An input’s typed text is in `value`. The timing is the problem, not the property."}
   ]},
   {id:"t2u4-q42", lesson:"t2u4-l11", level:2, q:"Which line makes `save` run on every click of `saveBtn`?", options:[
     {t:"`saveBtn.addEventListener(\"click\", save);`", ok:true, why:"The function is passed by its name, without brackets, so the browser keeps it and calls it on each click."},
     {t:"`saveBtn.addEventListener(\"click\", save());`", why:"The brackets run `save` once, at once, and hand its result (usually `undefined`) to the listener."},
     {t:"`saveBtn.addEventListener(\"onclick\", save);`", why:"The event’s name is `\"click\"`. `onclick` is the old HTML attribute, so this listener never runs."},
     {t:"`saveBtn.addEventListener(save, \"click\");`", why:"The event name comes first, then the function."}
   ]},
   {id:"t2u4-q43", lesson:"t2u4-l11", level:1, q:"Why should something people click be a `<button>` rather than a `<div>` with a click listener?", options:[
     {t:"Buttons work with keyboards and screen readers", ok:true, why:"Buttons can be focused with Tab, activated with Enter or Space, and are announced as buttons. A `<div>` needs extra code for all of that."},
     {t:"Divs can’t have event listeners for clicks or taps", why:"They can, but they lack built-in keyboard and screen-reader support."},
     {t:"Buttons load faster", why:"Speed isn’t the difference; accessibility is."},
     {t:"`<div>` elements are invalid HTML", why:"Divs are valid; they’re just not interactive controls."}
   ]},
   {id:"t2u4-q44", lesson:"t2u4-l11", level:3, q:"Hana removes the empty-bill check from the bill splitter and clicks with the bill box empty (2 people, 10% tip). What appears?", options:[
     {t:"“Each person pays 0.00”, because `Number(\"\")` is 0", ok:true, why:"An empty box gives `\"\"`, and `Number(\"\")` is 0, so the math works on 0. That’s why the code checks for an empty box before converting."},
     {t:"“Each person pays NaN”", why:"NaN comes from text that isn’t a number, such as \"abc\". The empty string converts to 0."},
     {t:"A TypeError in the Console", why:"Nothing is `null`; every value is a number, so no error appears. That’s what makes this bug quiet."},
     {t:"Nothing at all", why:"The listener still runs and sets `textContent` to a message with 0.00."}
   ]},
   {id:"t2u4-q45", lesson:"t2u4-l11", level:2, q:"A greeting shows “Hi, [object HTMLInputElement]!”. What did the code most likely forget?", options:[
     {t:"`.value`, to get the text typed into the input", ok:true, why:"The code put the input element itself into the string. `nameBox.value` gives its contents."},
     {t:"`defer` on the script element", why:"Without `defer` you’d get a null error, not the element’s description."},
     {t:"Backticks around the template", why:"The template clearly worked: it filled in something. It was given the wrong thing."},
     {t:"`Number(…)` around the name", why:"Names are text; converting to a number would give NaN."}
   ]},
   {id:"t2u4-q67", lesson:"t2u4-l11", level:1, q:"Which line runs `addOne` every time the button `plus` is clicked?", options:[
     {t:"`plus.addEventListener(\"click\", addOne);`", ok:true, why:"The event name `\"click\"` comes first, then the function itself, without brackets."},
     {t:"`plus.addEventListener(\"onclick\", addOne);`", why:"The event is called `\"click\"`. `onclick` is the name of an old HTML attribute, so this listener never runs."},
     {t:"`plus.addEventListener(\"click\", addOne());`", why:"The brackets call `addOne` once, at once, and pass its result instead of the function."},
     {t:"`plus.addEventListener(addOne, \"click\");`", why:"The order matters: the event name first, then the function."}
   ]}
  ]
});

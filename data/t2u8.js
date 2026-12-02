/* Track 2 · Unit 8 · Python basics */
ICA.addUnit({
  id:"t2u8", track:"t2", n:8, title:"Python basics", icon:"🐍",
  blurb:"Python is a friendly, general-purpose programming language. People use it for everything from tidying files to analyzing data. In ten short lessons you learn to run it on any device, including a phone, and to calculate and store values. You make decisions and work through lists and dictionaries with loops. You write your own functions. You also learn to read error messages calmly from the bottom up. Every lesson shows an example first, then asks you to type and run code yourself.",
  goals:[
    "Run Python in the Python Lab (or on a computer), write a first program with `print()`, and read your first error messages calmly",
    "Work with `int`, `float` and `str` values, calculate with `/`, `//`, `%` and `**`, and predict what `round()` gives",
    "Store values in variables, put them into text with f-strings, and turn typed `input()` answers into numbers",
    "Make decisions with comparisons, `if`/`elif`/`else`, `and`/`or`/`not` and correct indentation",
    "Clean and inspect text with string methods, `in`, `len()`, indexes and slices",
    "Store data in lists and dictionaries, and repeat work with `for`, `range()` and `while` loops that are sure to stop",
    "Write functions with parameters, defaults and `return`, and borrow tools from the standard library with `import`",
    "Read a traceback from the bottom up, fix the most common errors, and catch an expected error with `try`/`except`"
  ],
  read:[
    {book:"atbs", where:"Introduction; Chapter 1, “Python Basics”; Chapter 2, “if-else and Flow Control”; Chapter 3, “Loops”; Chapter 4, “Functions”; Chapter 6, “Lists”; Chapter 7, “Dictionaries and Structuring Data”; Chapter 8, “Strings and Text Editing”", note:"Practical and gentle, with small programs in every chapter. The book uses the Mu editor; IDLE, Thonny, VS Code or the Python Lab work just as well."},
    {book:"thinkpy", where:"Chapter 1, “Programming as a way of thinking”; Chapter 2, “Variables and Statements”; Chapter 3, “Functions”; Chapter 5, “Conditionals and Recursion”; Chapter 6, “Return Values”; Chapter 7, “Iteration and Search”; Chapter 8, “Strings and Regular Expressions”; Chapter 9, “Lists”; Chapter 10, “Dictionaries”", note:"A more conceptual second view. Each chapter is also a notebook you can run online. Skip the recursion and regular-expression parts for now."}
  ],
  lessons:[
  /* ===================== LESSON 1 · Meet Python ===================== */
  {id:"t2u8-l1", title:"Meet Python", minutes:70,
   hook:{q:"A Python program contains exactly this line: `print(\"2 + 3\")`. What appears when it runs?", options:["5","2 + 3","\"2 + 3\", with the quotes","An error, because you can’t print a sum"], answer:1, reveal:"It shows 2 + 3. The quotes make it a piece of text, so Python prints those characters exactly as written and does no math. Without the quotes, `print(2 + 3)` would work out the sum and show 5. This lesson starts there: what Python is, where to run it, and how `print()` shows things on the screen."},
   goals:[
     "Say what Python is and what people use it for",
     "Run Python code in the Python Lab on a phone, or on a computer",
     "Write a first program with `print()` and `#` comments",
     "Tell the REPL (`>>>`) from a script, and read your first error messages calmly"
   ],
   learn:[
    {h:"What Python is, and what it’s for", body:[
      {lead:"Python is a programming language designed to be easy to read. People use it for many different jobs."},
      "**Time for this lesson:** about 20 minutes of reading and about 50 minutes of practice. The practice includes the Your turn tasks, the Lab challenge, the Try questions, the check questions and the Apply project at the end (about 10 minutes). Every hands-on task **works on a phone**. Installing Python on a computer is optional and takes about 15 minutes more.",
      "A **programming language** is a precise way of writing instructions for a computer. Python’s instructions look a lot like short English sentences, with few symbols. That is one reason it is so often the first language people learn. It was created by Guido van Rossum and first released in 1991. The name comes from the comedy series *Monty Python’s Flying Circus*, not the snake (though the snake became the logo).",
      {table:[
        ["Kind of job","An everyday example"],
        ["Automating chores","Renaming 300 vacation photos, or merging a folder of spreadsheets"],
        ["Working with data","Totaling a community group’s membership fees, or charting survey results"],
        ["Science and research","Analyzing lab measurements, or cleaning a dataset for a research project"],
        ["Websites and apps","The server code behind sign-up forms and online shops"]
      ]},
      "[[python|Python]] is **general-purpose**: one language, many uses. This unit starts from zero, so you don’t need to know any other programming language first.",
      "Python is free, and its official home is **python.org**. A new version comes out every October: 3.14 in 2025, 3.15 in 2026. Any recent Python 3 works for this unit. If an old tutorial writes `print \"Hi\"` without brackets, it is the old Python 2, which ended in 2020. Skip it.",
      {key:"You write instructions in Python. A program called the Python interpreter reads them and carries them out."}
    ]},
    {h:"Where to run Python", body:[
      "To run Python code you need an **[[interpreter]]**: a program that reads your Python and carries it out, line by line. Think of it as a translator who reads your instructions aloud to the computer.",
      "**On a phone (or any device):** use the **Python Lab** in this app, under **Labs**. It runs a real Python interpreter inside the web page, so nothing needs installing. You can do every practice task in this unit there.",
      "**On a computer:** you can also install Python. That is optional, and the steps are in the Apply part at the end of this lesson. The command that starts it is `python3` on a Mac, Linux or a Chromebook, and `py` on Windows. On Windows, if typing `python` or `python3` opens the Microsoft Store, Python isn’t installed yet.",
      {h:"How to use the Python Lab for this unit"},
      "Each Lab **challenge** has a task, an editor where you type code, and these buttons:",
      {list:[
        "**▶ Run** runs your code and shows what it prints under **Output**.",
        "**Check** tests whether your code does what the challenge asks, and marks it ✓ when it does.",
        "**Hint** and **Show an answer** help when you are stuck. **Start again** puts back the challenge’s starting code."
      ]},
      "This unit has many short **Your turn** tasks. For those, use the Lab’s **Scratchpad**: a blank page with an editor, **▶ Run** and **Clear**, and no task or checking. The **Try in Python Lab** button above every code sample opens the Scratchpad with that code already in it. To type the code yourself, press **Clear** first. (Or open the Python Lab and choose **Scratchpad**.) After **▶ Run**, the page scrolls down to **Output**. Tap **‹ Back to the lesson** at the top to return.",
      {tip:"**Typing code on a phone.** Above your keyboard, the Lab shows a row of keys for symbols that code needs: `( ) : \" ' = + - * / < > [ ] { } # _ , .`, then **⇥**, which adds four spaces, and **⇤**, which takes four away. Use the Lab’s own `\"` key for quotes. Some phone keyboards change `\"` into curly quotes (“ ”), and Python can’t read those. **Try in Python Lab** saves typing, but typing code yourself is how you learn the symbols."}
    ]},
    {h:"print(): your first program", body:[
      "Here is a first program. It has five lines. Read it, then read what each line does.",
      {code:['# hello.py: my first program','print("Hello! I am learning Python.")','print("2 + 3 =", 2 + 3)','print()','print("Bye for now.")'].join("\n"), lang:"py", label:"hello.py", pylab:"pl-hello"},
      {ex:"Hello! I am learning Python.\n2 + 3 = 5\n\nBye for now.", label:"What it prints", mono:true},
      {ol:[
        "`# hello.py: my first program` starts with `#`, so it is a **comment**: a note for people. Python skips it. (More about comments below.)",
        "`print(\"Hello! I am learning Python.\")` shows the text on the screen. `print` is a **[[py-function|function]]**: a named action. You **call** it by writing its name and then round brackets `( )`. What you put inside the brackets is called an **[[py-argument|argument]]**. The text is in double quotes, so it is a **[[py-string|string]]**: a piece of text. Python shows the characters inside the quotes, but not the quotes.",
        "`print(\"2 + 3 =\", 2 + 3)` has **two** arguments, with a comma between them. The first is text, shown as it is. The second, `2 + 3`, has no quotes, so Python works it out and shows 5. `print()` puts one space between its arguments.",
        "`print()` with nothing inside shows an empty line.",
        "`print(\"Bye for now.\")` shows the last line. Lines run **from top to bottom**, one after another."
      ]},
      "Single quotes `'…'` and double quotes `\"…\"` mean the same thing in Python. Pick one style and keep to it. Python is also **case-sensitive**: it treats capital and small letters as different, so `print` works and `Print` doesn’t.",
      "In code, **`*` means multiply**, because a keyboard has no × sign. So `7 * 6` means 7 × 6, which is 42. You’ll meet the other math signs in the next lesson.",
      {h:"Your turn 1 · works on a phone · about 4 minutes"},
      "Tap **Try in Python Lab** below to open the Scratchpad, press **Clear**, and type these three lines:",
      {code:['print("Hello! I am learning Python.")','print("7 x 6 =", 7 * 6)','print("100 - 1 =", 100 - 1)'].join("\n"), lang:"py", label:"Type this", pylab:"pl-hello"},
      "Press **▶ Run**. You should see:",
      {ex:"Hello! I am learning Python.\n7 x 6 = 42\n100 - 1 = 99", label:"Expected output", mono:true},
      "Now change `7 * 6` to `7 * 8` and the text `\"7 x 6 =\"` to `\"7 x 8 =\"`. Run it again. The second line should now say `7 x 8 = 56`. If you see an error instead, compare your line with the one above, symbol by symbol.",
      {lab:"pl-hello", t:"Challenge 1, Say hello: print two lines exactly, then press Check (works on a phone)"}
    ]},
    {h:"Two ways to talk to Python: the REPL and scripts", body:[
      "On a computer, there are two ways to run Python. Knowing both helps you understand what the Lab does.",
      "**The REPL.** Type `python3` (or `py` on Windows) in a [[terminal]] and press [[kbd:Enter]]. A terminal is a window where you type commands as text. You then see a prompt of three arrows: `>>>`. This is the **[[repl|REPL]]**, short for read–evaluate–print loop. It **reads** one line, **evaluates** it (works it out), **prints** the result, and loops back for the next line. It is like a calculator that understands Python.",
      {ex:">>> 2 + 3\n5\n>>> \"Hello\"\n'Hello'\n>>> 7 * 6\n42", label:"A REPL session (you type after >>>)", mono:true},
      "To leave the REPL, type `exit()` and press [[kbd:Enter]].",
      "**A script.** For anything you want to keep, you write a **script**: a plain-text file whose name ends in `.py`, such as `hello.py`. Python runs the whole file at once, from top to bottom.",
      "The big difference: in the REPL, every line’s result is shown automatically. In a script, **nothing is shown unless you ask** with `print()`. A script line that only says `2 + 3` is worked out, and then the result is thrown away.",
      {fig:'<svg viewBox="0 0 340 420"><defs><marker id="t2u8a1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><text x="10" y="18">1. The REPL: one line at a time</text><rect class="d-panel" x="10" y="28" width="320" height="106" rx="8" stroke-width="1.5"/><text class="mono" x="24" y="52">&gt;&gt;&gt; 2 + 3</text><text class="mono" x="24" y="72">5</text><text class="mono" x="24" y="98">&gt;&gt;&gt; "Hello"</text><text class="mono" x="24" y="118">\'Hello\'</text><text class="s" x="200" y="62">result shown</text><text class="s" x="200" y="78">automatically</text><text class="s" x="10" y="156">Good for trying ideas. Lost when you close it.</text><text x="10" y="196">2. A script: a whole file at once</text><rect class="d-lup" x="10" y="208" width="150" height="86" rx="8" stroke-width="1.5"/><text class="s" x="22" y="228">hello.py</text><text class="mono" x="22" y="254">2 + 3</text><text class="mono" x="22" y="278">print("Hi")</text><path class="d-ink" d="M164,251 L200,251" stroke-width="2" marker-end="url(#t2u8a1)"/><rect class="d-gold" x="204" y="230" width="126" height="42" rx="8" stroke-width="1.5"/><text x="267" y="249" text-anchor="middle">python3</text><text x="267" y="265" text-anchor="middle">hello.py</text><path class="d-ink" d="M267,272 L267,318" stroke-width="2" marker-end="url(#t2u8a1)"/><rect class="d-sage" x="204" y="322" width="126" height="40" rx="8" stroke-width="1.5"/><text class="mono" x="267" y="347" text-anchor="middle">Hi</text><text class="s" x="10" y="326">2 + 3 is worked out,</text><text class="s" x="10" y="342">then thrown away:</text><text class="s" x="10" y="358">only print() shows output.</text><text class="s" x="10" y="398">Saved in a file, so you can run it again.</text></svg>', alt:"Two panels. First, the REPL: after the >>> prompt the learner types 2 + 3 and Python shows 5. The learner types \"Hello\" and Python shows 'Hello'. Results are shown automatically. This is good for trying ideas, but the work is lost when the REPL is closed. Second, a script: a file hello.py containing 2 + 3 and print(\"Hi\") is run with python3 hello.py. The only output is Hi, because 2 + 3 is worked out and thrown away. Only print() shows output. The file is saved and can be run again.", cap:"The REPL shows every result. A script shows only what you `print()`."},
      "**The Python Lab works like a script.** It runs everything in the editor at once, and it shows only what you `print()`.",
      {h:"Your turn 2 · works on a phone · about 3 minutes"},
      "First, on paper or in your head: which of these four lines will show something? Then type them into the Scratchpad and press **▶ Run** to check.",
      {code:['10 + 5','print(10 + 5)','print("10 + 5")','"10 + 5"'].join("\n"), lang:"py", label:"Predict, then type this", pylab:"pl-hello"},
      {ex:"15\n10 + 5", label:"Expected output", mono:true},
      "Only the two `print()` lines show anything. Line 1 is worked out and thrown away. Line 4 is a piece of text that nobody asked to show. The REPL would show both of them; a script and the Lab don’t."
    ]},
    {h:"Comments: notes for people", body:[
      "A **[[py-comment|comment]]** starts with `#`. Python ignores everything from the `#` to the end of that line. Use comments to explain **why** something is done, to leave yourself reminders, or to switch a line off while you test.",
      {code:['# Party budget, written by Sione','print("Snacks:", 12 + 8)  # two bags','# print("Drinks:", 15)','print("Tickets: #1 to #40")'].join("\n"), lang:"py", label:"Comments", pylab:"pl-hello"},
      {ex:"Snacks: 20\nTickets: #1 to #40", label:"What it prints", mono:true},
      {list:[
        "Line 1 is a comment on its own line. Python skips it.",
        "Line 2 runs the code before the `#` and skips the note after it.",
        "Line 3 is a `print()` that has been **commented out**: the `#` in front switches it off, so it never runs.",
        "Line 4 has `#` **inside the quotes**. There it is an ordinary character in the text, not a comment, so the whole line prints."
      ]},
      "To comment out several lines, put `#` at the start of each one.",
      {tip:"Good comments say what the code can’t: `# prices include tax` is useful. `# print the total` above `print(total)` only repeats the code."}
    ]},
    {h:"Errors: break it on purpose", body:[
      "Everyone who writes code sees error messages every day. An error is Python telling you what it couldn’t understand. It is not a sign that you are bad at this. The fastest way to stop fearing errors is to cause a few on purpose.",
      "When Python can’t run a line, it stops and shows an error. The Lab shows the **error type** (such as `NameError`), the **line number**, the line itself, and then **Python says:** followed by Python’s own message. Under that, it explains the message in plain words.",
      {h:"Your turn 3 · works on a phone · about 8 minutes"},
      "Type these two lines into the Scratchpad and press **▶ Run**. You should see `Hello` and then `Bye`.",
      {code:['print("Hello")','print("Bye")'].join("\n"), lang:"py", label:"Start with this", pylab:"pl-hello"},
      "Now make one change at a time. After each one, press **▶ Run**, compare what you see with the table, then undo the change.",
      {table:[
        ["Change line 2 to…","What you should see"],
        ["`Print(\"Bye\")` (capital P)","`Hello` is printed, then `NameError` on line 2. Python says: `name 'Print' is not defined. Did you mean: 'print'?`"],
        ["`print(\"Bye\"` (no closing bracket)","**Nothing** is printed. `SyntaxError` on line 2. Python says: `'(' was never closed`"],
        ["`print(\"Bye)` (no closing quote)","**Nothing** is printed. `SyntaxError` on line 2. Python says: `unterminated string literal (detected at line 2)`"]
      ]},
      "Notice a difference. With the `NameError`, line 1 ran first, so `Hello` appeared. With a `SyntaxError`, nothing at all was printed, not even line 1. Python reads the **whole file** before it runs any of it. A **SyntaxError** means the grammar of the code is broken, so Python refuses to start. Other errors, such as `NameError`, appear only when Python reaches that line.",
      "A **NameError** means Python doesn’t know a name, here `Print`. “Not defined” means nothing with that exact name exists. Recent versions of Python add a helpful “Did you mean” hint.",
      {tip:"If you ever see `invalid character '“' (U+201C)`, your keyboard typed a curly quote. Delete it and use the Lab’s straight `\"` key."}
    ]},
    {h:"On a computer: where to write code", body:[
      "This part **needs a computer**. Skip it if you are only using a phone.",
      "On a computer, you write scripts in a **[[code-editor|code editor]]**: an app that colors the code, indents for you and has a **Run** button. Three free choices:",
      {table:[
        ["Editor","Good for","Notes"],
        ["IDLE","Starting straight away","Comes with Python from python.org. **File → New File** for a script, **Run → Run Module** ([[kbd:F5]]) to run it. At the time of writing (late 2026), IDLE can freeze on macOS 27 when a menu opens a window; if that happens, use Thonny or VS Code"],
        ["Thonny","Complete beginners","Includes its own Python and a simple layout"],
        ["VS Code","Bigger projects later","Add Microsoft’s **Python** extension"]
      ]},
      "Pressing **Run** in an editor does the same as typing `python3 hello.py` in a terminal: it hands the file to the interpreter. Save your files with the `.py` ending, in a folder you can find again.",
      {warn:"Don’t run Python files from people you don’t know or trust. A script can do anything you can do on your computer, including deleting files. Read code before you run it, and run only what you understand."}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“Python is only for experts or math people.”** It is designed to be readable, and much everyday Python is simple arithmetic and text.",
        "**“`python` and `python3` are different languages.”** They are two names for starting the same interpreter. Which one works depends on your system.",
        "**“My script ran but showed nothing, so it’s broken.”** In a script, only `print()` produces output. A line like `2 + 3` is worked out and thrown away.",
        "**“An error means I broke something.”** An error is a message. Nothing on your device is harmed. Read it, fix the line, and run again.",
        "**“I need to buy an editor.”** Python, IDLE, Thonny and VS Code are all free, and the Python Lab works on a phone."
      ]}
    ]}
   ],
   try:[
    {id:"t2u8-l1-x1", type:"sort", q:"Lucía is deciding whether Python fits each job. Sort them.", buckets:["A good job for Python","Not really Python’s job"], items:[
      {t:"Rename 300 photos so the date comes first", b:0, why:"Repetitive file chores are a classic first Python project (*Automate the Boring Stuff* has a whole chapter on it)."},
      {t:"Total the fees across 40 separate spreadsheet files", b:0, why:"Opening 40 files by hand is slow. Python can read every file and add up the fees in one run; Unit 10 shows how."},
      {t:"Choose the colors and fonts of a web page", b:1, why:"That’s CSS’s job. Python can run a website’s server, but how a page looks in the browser is CSS."},
      {t:"Analyze survey answers and count the most common words", b:0, why:"Counting and analyzing data is one of Python’s most common uses."},
      {t:"Show a menu when someone taps a button on a web page", b:1, why:"Behavior inside the browser is JavaScript’s job. Python normally runs on a computer or server, not in the visitor’s browser."}
    ]},
    {id:"t2u8-l1-x4", type:"mcq", q:"What does this line show?\n\n`print(\"Total:\", 4 * 5)`", options:[
      {t:"Total: 20", ok:true, why:"Right. The first argument is text and is printed as it is. The second has no quotes, so Python works out 4 × 5 (`*` means multiply). `print()` adds a space between arguments."},
      {t:"Total: 4 * 5", why:"Only the part inside quotes is printed exactly as written. `4 * 5` is outside the quotes, so it’s calculated."},
      {t:"\"Total:\" 20", why:"`print()` shows the characters inside the quotes, not the quotes themselves."},
      {t:"Total:20", why:"Close, but `print()` puts a space between separate arguments."}
    ]},
    {id:"t2u8-l1-x2", type:"match", q:"Match each situation with the best way to start Python.", pairs:[
      ["Using only an Android phone or an iPhone","Open the Python Lab in this app","Phones don’t come with a Python interpreter; the Lab runs one inside the page."],
      ["A Windows laptop with the Python install manager","Type `py` in a terminal","The install manager provides `py` (and `python`) on Windows."],
      ["A Mac after running the python.org installer","Type `python3` in Terminal","On macOS the command is `python3`; plain `python` often doesn’t exist."],
      ["A Chromebook","Turn on Linux, open its Terminal and type `python3`","On a Chromebook, Python runs inside Linux. Python 3 is usually already there."]
    ]},
    {id:"t2u8-l1-x3", type:"sort", q:"Kenji saves these lines in a **script** and runs it. Which lines put something on the screen?", buckets:["Shows something","Shows nothing"], items:[
      {t:"`print(2 + 3)`", b:0, why:"`print()` shows its argument: 5."},
      {t:"`2 + 3`", b:1, why:"In a script, a bare calculation is worked out and thrown away. Only the REPL shows results automatically."},
      {t:"`\"Good morning\"`", b:1, why:"A string on its own is just a value; nothing asks for it to be shown. In the REPL it would appear."},
      {t:"`print(\"Good morning\")`", b:0, why:"`print()` shows the text, without the quotes."},
      {t:"`# print(\"Hi\")`", b:1, why:"The `#` makes the whole line a comment, so the `print()` never runs."},
      {t:"`print(\"2 + 3\")`", b:0, why:"`print()` shows the text inside the quotes, `2 + 3`, exactly as written. The quotes stop Python doing the sum."}
    ]},
    {id:"t2u8-l1-x5", type:"spot", q:"Tap every part of this script that Python **ignores**.", ask:"Python ignores", mono:true, parts:[
      {t:"# Club sign-up counter", flag:true, why:"A whole-line comment: everything after `#` is skipped."}, "\n", {t:"print(\"Members:\", 18 + 4)", flag:false, why:"Normal code. It runs and shows `Members: 22`."}, " ", {t:"# 4 joined today", flag:true, why:"A comment after code. The code before the `#` runs; the comment is skipped."}, "\n", {t:"# print(\"Old total:\", 18)", flag:true, why:"This `print` has been commented out, so it never runs."}, "\n", {t:"print(\"Ask for tag #22\")", flag:false, why:"The `#` is inside quotes, so it’s part of the text. The line prints `Ask for tag #22`."}
    ]},
    {id:"t2u8-l1-x7", type:"mcq", q:"Tomás runs a script whose only line is `Print(\"Hi\")`. Python says `NameError: name 'Print' is not defined. Did you mean: 'print'?` What’s the fix?", options:[
      {t:"Change `Print` to `print`, because Python is case-sensitive", ok:true, why:"Right. `Print` and `print` are different names, and only the lowercase one exists. The “Did you mean” hint points straight at it."},
      {t:"Install the `Print` module", why:"There’s no such module. The message says Python doesn’t know the name, which here is a capitalization slip."},
      {t:"Use single quotes: `Print('Hi')`", why:"Single and double quotes behave the same. The problem is the capital P."},
      {t:"Run it with `python` instead of `python3`", why:"The command that starts Python doesn’t change how names are spelled. The same error would appear."}
    ]},
    {id:"t2u8-l1-x6", type:"order", q:"Amara wants to write and run her first script on a laptop. Put the steps in order.", items:[
      {t:"Open a code editor such as IDLE, Thonny or VS Code", why:"First you need somewhere to type the code."},
      {t:"Type `print(\"Hello from Amara\")`", why:"The program itself: one line that shows a greeting."},
      {t:"Save the finished file as `hello.py` in a folder you can find", why:"The `.py` ending marks it as Python; you need to know where it is to run it."},
      {t:"Run it: press Run (IDLE: F5), or type `python3 hello.py` in a terminal in that folder", why:"Running hands the file to the Python interpreter. On Windows the command is `py hello.py`."},
      {t:"Read the output, `Hello from Amara`", why:"If an error appears instead, read the error type and Python’s message: they say what went wrong and on which line."}
    ]},
      {id:"t2u8-l1-x8", type:"explain", q:"At the `>>>` prompt, typing `2 + 3` shows 5. But a script file containing only the line `2 + 3` shows nothing when you run it. Explain why.", size:"2–3 sentences", hint:"Which of the two shows each line’s result automatically?", model:"The REPL (the `>>>` prompt) is for trying one idea at a time, and it shows the result of every line automatically. A script runs the whole file at once and shows nothing unless you ask with `print()`. Python still works out `2 + 3` in the script, but the result is thrown away. Writing `print(2 + 3)` makes the script display 5.", points:["Says the REPL shows each line’s result automatically", "Says a script shows only what you `print()`", "Says the calculation still happens but its result isn’t shown", "Gives the fix: `print(2 + 3)`"]}
   ],
   apply:{intro:"Write a first program of your own. If you have a computer, you can also install Python there (optional).", tasks:[
     {t:"Your own first program (works on a phone, about 10 minutes)", how:["Open the Scratchpad in the Python Lab (or an editor on a computer).","Write a comment on line 1 that says what the program does.","Add three `print()` lines. Line 1: a greeting in your own words. Line 2: an empty `print()`. Line 3: the number of days in 3 weeks, worked out with `*` (`3 * 7`).","Press **▶ Run**. For a greeting “Hi, I am Ana.” you should see that line, an empty line, then `Days in 3 weeks: 21` if you wrote `print(\"Days in 3 weeks:\", 3 * 7)`."], write:"Paste your program and its output."},
     {t:"Optional: install Python on a computer (needs a computer, about 15 minutes)", how:{
       win:["These steps are for Windows 10 and Windows 11. Go to **python.org/downloads** and get the **Python install manager**, or install “Python Install Manager” from the Microsoft Store.","Open **Terminal** (or PowerShell) from the Start menu.","Type `py --version` and press [[kbd:Enter]]. The first time, it may download the latest Python, which can take a minute. You should see something like `Python 3.15.2`. Any 3.x number is fine.","Type `py` to open the REPL. Try `2 + 3`, then type `exit()` to leave."],
       mac:["Go to **python.org/downloads** and download the macOS installer. Open it and follow the steps.","Open **Terminal** (Applications → Utilities, or search with Spotlight, [[kbd:Cmd]] + [[kbd:Space]]).","Type `python3 --version` and press [[kbd:Return]]. You should see something like `Python 3.15.2`. Any 3.x number is fine.","Type `python3` to open the REPL. Try `2 + 3`, then `exit()` to leave."],
       chromeos:["Open **Settings → About ChromeOS → Developers** and turn on the **Linux development environment**. (On a school or work Chromebook this may be blocked; use the Python Lab instead.)","Open the **Terminal** app and choose **penguin** (the Linux container).","Type `python3 --version`. Python 3 is usually already there.","Type `python3` to open the REPL. Try `2 + 3`, then `exit()` to leave."],
       phone:["Phones don’t include Python, so there is nothing to install. Keep using the Python Lab: it runs real Python inside the page."]
     }, write:"Which command started Python on your device, and which version is it?"}
   ], proof:"A first program of your own with a comment and at least three lines of output. Three error messages you caused on purpose, with their causes. (Optional: Python running on a computer, with its version number.)"},
   read:[
     {book:"atbs", where:"Introduction: “What Is Python?”, “Downloading and Installing Python”, “Starting IDLE” and “The Interactive Shell”", note:"The book suggests the Mu editor and assumes Python 3.13; newer versions work the same for this unit."},
     {book:"atbs", where:"Chapter 1, “Python Basics”: “Entering Expressions into the Interactive Shell” and “Your First Program”"},
     {book:"thinkpy", where:"Chapter 1, “Programming as a way of thinking” and Chapter 2, “Variables and Statements”, sections 2.6 “The print function” and 2.8 “Comments”"}
   ]
  },
  /* ===================== LESSON 2 · Numbers and types ===================== */
  {id:"t2u8-l2", title:"Numbers and types", minutes:60,
   hook:{q:"In Python, what does `round(2.5)` give?", options:["3","2","2.5 (it can’t decide, so it leaves it)","An error: you must say how many decimal places"], answer:1, reveal:"It gives 2, which surprises almost everyone. When a number is exactly halfway, Python rounds to the nearest **even** number, so `round(2.5)` is 2 but `round(3.5)` is 4. This lesson covers Python’s kinds of values, how Python calculates, and a few surprises like this one."},
   goals:[
     "Recognize the types `int`, `float` and `str` (and meet `bool` and `None`), and check a type with `type()`",
     "Write decimals with a dot, never a comma",
     "Calculate with `+`, `-`, `*`, `/`, `//`, `%` and `**`, in the right order",
     "Predict what `round()` gives, including exact halves"
   ],
   learn:[
    {h:"Every value has a type", body:[
      {lead:"Everything a program works with is a value, and each value has a type. The type decides what you can do with it."},
      "**Time for this lesson:** about 15 minutes of reading and about 45 minutes of practice. The practice includes the Your turn tasks, the Try questions, the check questions and the two Apply projects at the end (about 20 minutes). Everything **works on a phone**.",
      "You can multiply two numbers, but what would it mean to multiply two names? So Python keeps track of what kind of thing each value is. These are the types you’ll use first:",
      {table:[
        ["Type","Examples","Used for"],
        ["`int` ([[integer]])","`42`, `0`, `-7`","Whole numbers: counts, ages, years"],
        ["`float` ([[float|floating-point number]])","`3.5`, `0.25`, `2.0`","Numbers with a decimal point"],
        ["`str` ([[py-string|string]])","`\"Amara\"`, `'42'`, `\"\"`","Text of any kind, in quotes"],
        ["`bool` ([[boolean]])","`True`, `False`","Yes-or-no answers (Lesson 4)"],
        ["`NoneType`","`None`","“No value here” ([[py-none|None]], Lesson 9)"]
      ]},
      "Look at `'42'`: the quotes make it text, even though it holds digits. And `2.0` is a float, not an int, because it has a decimal point. `\"\"` is an **empty string**: text with no characters in it. `True`, `False` and `None` start with a capital letter and have no quotes. You’ll use them later in this unit.",
      "The `type()` function tells you a value’s type. Put the value in the brackets, and put the whole thing inside `print()` so you can see the answer:",
      {code:['print(type(42))','print(type(3.5))','print(type("42"))'].join("\n"), lang:"py", label:"Checking types", pylab:"pl-hello"},
      {ex:"<class 'int'>\n<class 'float'>\n<class 'str'>", label:"What it prints", mono:true},
      "“Class” is Python’s word for a type. Notice the brackets inside brackets: `type(42)` is worked out first, and `print()` then shows its answer. Every opening bracket needs its own closing bracket.",
      {h:"Decimals use a dot, never a comma"},
      "Many countries write two and a half as `2,5`. Python always writes it `2.5`, with a dot. In Python, a comma **separates** values, so `2,5` means “the number 2, then the number 5”. This gives no error, which makes it easy to miss:",
      {code:['print(2.5 * 2)','print(2,5 * 2)'].join("\n"), lang:"py", label:"Dot or comma?", pylab:"pl-hello"},
      {ex:"5.0\n2 10", label:"What it prints", mono:true},
      "The first line multiplies 2.5 by 2. The second line gives `print()` two separate values: 2, and 5 × 2. So always type decimals with a dot.",
      {h:"Your turn 1 · works on a phone · about 3 minutes"},
      "In the Scratchpad, type these three lines and press **▶ Run**:",
      {code:['print(type(7))','print(type(7.0))','print(type("7"))'].join("\n"), lang:"py", label:"Type this", pylab:"pl-hello"},
      {ex:"<class 'int'>\n<class 'float'>\n<class 'str'>", label:"Expected output", mono:true},
      "Now add a fourth line, `print(type(2,5))`. Python stops with a `TypeError`. The comma gave `type()` two values, and `type()` doesn’t accept a pair like that. Change the comma to a dot, and the line shows `<class 'float'>`."
    ]},
    {h:"Arithmetic: seven operators", body:[
      "Python is a very good calculator. An **operator** is a symbol that does a calculation, such as `+`. Here are Python’s seven math operators, each used with 7 and 2:",
      {table:[
        ["Operator","Meaning","Example → result"],
        ["`+`","Add","`7 + 2` → `9`"],
        ["`-`","Subtract","`7 - 2` → `5`"],
        ["`*`","Multiply","`7 * 2` → `14`"],
        ["`/`","Divide (always gives a float)","`7 / 2` → `3.5`"],
        ["`//`","**[[floor-division|Floor division]]**: how many whole times","`7 // 2` → `3`"],
        ["`%`","Remainder (also called modulo): what is left over","`7 % 2` → `1`"],
        ["`**`","Power: 7 to the 2nd, which is 7 × 7","`7 ** 2` → `49`"]
      ]},
      "`/` always gives a float, even when the division is exact: `6 / 2` is `3.0`. Mixing an int and a float also gives a float: `3 + 0.5` is `3.5`.",
      {h:"Floor division and remainder"},
      "`//` and `%` belong together. They split a quantity into whole groups and what is left over. Say 14 eggs go into boxes of 4:",
      {fig:'<svg viewBox="0 0 340 250"><text x="10" y="18">14 eggs in boxes of 4</text><rect class="d-panel" x="10" y="30" width="98" height="40" rx="6" stroke-width="1.5"/><rect class="d-panel" x="118" y="30" width="98" height="40" rx="6" stroke-width="1.5"/><rect class="d-panel" x="226" y="30" width="98" height="40" rx="6" stroke-width="1.5"/><circle class="d-gold" cx="27" cy="50" r="8" stroke-width="1.5"/><circle class="d-gold" cx="49" cy="50" r="8" stroke-width="1.5"/><circle class="d-gold" cx="71" cy="50" r="8" stroke-width="1.5"/><circle class="d-gold" cx="93" cy="50" r="8" stroke-width="1.5"/><circle class="d-gold" cx="135" cy="50" r="8" stroke-width="1.5"/><circle class="d-gold" cx="157" cy="50" r="8" stroke-width="1.5"/><circle class="d-gold" cx="179" cy="50" r="8" stroke-width="1.5"/><circle class="d-gold" cx="201" cy="50" r="8" stroke-width="1.5"/><circle class="d-gold" cx="243" cy="50" r="8" stroke-width="1.5"/><circle class="d-gold" cx="265" cy="50" r="8" stroke-width="1.5"/><circle class="d-gold" cx="287" cy="50" r="8" stroke-width="1.5"/><circle class="d-gold" cx="309" cy="50" r="8" stroke-width="1.5"/><text class="s" x="59" y="88" text-anchor="middle">box 1</text><text class="s" x="167" y="88" text-anchor="middle">box 2</text><text class="s" x="275" y="88" text-anchor="middle">box 3</text><circle class="d-rose" cx="27" cy="118" r="8" stroke-width="1.5"/><circle class="d-rose" cx="49" cy="118" r="8" stroke-width="1.5"/><text class="s" x="66" y="122">2 eggs left over</text><text class="mono" x="10" y="160">14 // 4 → 3   full boxes</text><text class="mono" x="10" y="184">14 % 4  → 2   left over</text><text class="mono" x="10" y="208">14 / 4  → 3.5</text><text class="s" x="10" y="236">Check: 3 × 4 + 2 = 14</text></svg>', alt:"Fourteen eggs drawn as circles. Three boxes hold four eggs each, and two eggs are left outside. Below: 14 // 4 gives 3 full boxes, 14 % 4 gives 2 left over, and 14 / 4 gives 3.5. Check: 3 times 4 plus 2 is 14.", cap:"`//` counts the full groups. `%` gives what is left over."},
      "This is how you turn minutes into hours and minutes. 135 minutes is 2 whole hours (`135 // 60`) and 15 minutes left over (`135 % 60`):",
      {code:'print(135 // 60, "h", 135 % 60, "min")', lang:"py", label:"135 minutes in hours and minutes", pylab:"pl-hello"},
      {ex:"2 h 15 min", label:"What it prints", mono:true},
      "`%` also tells you whether a number divides evenly. `n % 2` is 0 for an even number and 1 for an odd one.",
      {h:"Your turn 2 · works on a phone · about 4 minutes"},
      "First work out on paper: 23 cookies go onto plates of 4. How many full plates, and how many cookies are left? Then type this in the Scratchpad and run it:",
      {code:['print(23 / 4)','print(23 // 4)','print(23 % 4)'].join("\n"), lang:"py", label:"Type this", pylab:"pl-hello"},
      {ex:"5.75\n5\n3", label:"Expected output", mono:true},
      "5 full plates use 20 cookies, and 3 are left. Now change the program to turn **200 minutes** into hours and minutes, like the 135 example. You should see `3 h 20 min`.",
      {h:"Math on text: + and *"},
      "Two operators also work on text. `+` joins two strings, and `*` repeats a string:",
      {code:['print("ab" + "cd")','print("hi" * 3)','print("7" + "2")','print(7 + 2)'].join("\n"), lang:"py", label:"Joining and repeating text", pylab:"pl-hello"},
      {ex:"abcd\nhihihi\n72\n9", label:"What it prints", mono:true},
      "Look at the last two lines. `\"7\" + \"2\"` joins two pieces of text and gives `72`. `7 + 2` adds two numbers and gives `9`. The quotes change everything."
    ]},
    {h:"Which part is worked out first", body:[
      "Python follows the same order as school math. Inside a line:",
      {ol:[
        "Anything in round brackets `( )` comes first.",
        "Then powers, `**`.",
        "Then `*`, `/`, `//` and `%`, from left to right.",
        "Then `+` and `-`, from left to right."
      ]},
      "So `2 + 3 * 4` is 14: Python multiplies 3 × 4 first, then adds 2. If you want the addition first, use brackets: `(2 + 3) * 4` is 20. When you are not sure, add brackets. They never hurt.",
      {h:"Your turn 3 · works on a phone · about 3 minutes"},
      "Work out each answer on paper first. Then type the lines in the Scratchpad and check:",
      {code:['print(1 + 2 * 5)','print((1 + 2) * 5)','print(2 ** 3 * 2)'].join("\n"), lang:"py", label:"Predict, then type this", pylab:"pl-hello"},
      {ex:"11\n15\n16", label:"Expected output", mono:true},
      "Line 3: `2 ** 3` is 2 × 2 × 2 = 8, and 8 × 2 is 16.",
      {h:"Decimals are a little approximate"},
      "Try `print(0.1 + 0.2)`. It shows `0.30000000000000004`. Computers store floats in binary (with only 0s and 1s), and most decimals, including 0.1, can’t be stored exactly in binary. It is like trying to write 1/3 exactly as a decimal. The error is tiny, and almost every programming language behaves the same way. Round the result when you show it."
    ]},
    {h:"round(), and why round(2.5) is 2", body:[
      "`round(number)` rounds to a whole number. `round(number, places)` keeps that many decimal places. The comma here separates two arguments: the number, and how many places.",
      {code:['print(round(3.14159, 2))','print(round(2.5))','print(round(3.5))','print(round(2.675, 2))'].join("\n"), lang:"py", label:"Rounding", pylab:"pl-hello"},
      {ex:"3.14\n2\n4\n2.67", label:"What it prints", mono:true},
      "If `2` and `2.67` surprised you, you’re in good company. There are two separate reasons:",
      {ol:[
        "**Halves go to the even neighbor.** For a value exactly halfway, Python picks the even one: `round(2.5)` is 2, `round(3.5)` is 4. This is called **round half to even**. School rounding (“5 always goes up”) pushes every half upward, so a total of thousands of rounded amounts drifts too high. Going to the even neighbor sends half of them up and half down.",
        "**Some “halves” aren’t really halves.** 2.675 is stored in binary as a number very slightly **below** 2.675, so it rounds down to 2.67. This is the binary storage from the section above, not a bug."
      ]},
      "Neither is a mistake on your part. For most jobs the difference is a cent at most.",
      {key:"`round(2.5)` is 2 and `round(3.5)` is 4: exact halves go to the even number. Use `round()` to tidy results for display."},
      {h:"Your turn 4 · works on a phone · about 2 minutes"},
      "Predict, then check in the Scratchpad:",
      {code:['print(round(7.5))','print(round(8.5))','print(round(9.876, 1))'].join("\n"), lang:"py", label:"Predict, then type this", pylab:"pl-hello"},
      {ex:"8\n8\n9.9", label:"Expected output", mono:true},
      "7.5 and 8.5 are both exact halves, so both go to the even neighbor, 8."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“`'42'` is a number.”** Quotes make it a string. `type('42')` is `str`.",
        "**“`/` gives a whole number when it divides evenly.”** `/` always gives a float: `6 / 2` is `3.0`. Use `//` for a whole-number result.",
        "**“I can write 2,5 for two and a half.”** In Python the decimal point is always a dot. A comma separates two values.",
        "**“Python works from left to right.”** It follows math order: brackets, then `**`, then `*` `/` `//` `%`, then `+` `-`.",
        "**“`round()` is broken.”** `round(2.5)` being 2 is on purpose (halves go to the even neighbor), and `round(2.675, 2)` being 2.67 comes from binary storage."
      ]}
    ]}
   ],
   try:[
    {id:"t2u8-l2-x1", type:"sort", q:"Sort each value by its Python type.", buckets:["int","float","str","bool or None"], items:[
      {t:"`2026`", b:0, why:"A whole number without quotes is an `int`."},
      {t:"`\"2026\"`", b:2, why:"Quotes make it text, a `str`, even though it’s all digits."},
      {t:"`7.0`", b:1, why:"The decimal point makes it a `float`, even though it equals a whole number."},
      {t:"`True`", b:3, why:"`True` and `False` (capital letter, no quotes) are the two `bool` values."},
      {t:"`\"False\"`", b:2, why:"In quotes, it’s just a five-letter string, not the boolean."},
      {t:"`None`", b:3, why:"`None` is Python’s value for “nothing here”; its type is `NoneType`."},
      {t:"`-3`", b:0, why:"Negative whole numbers are `int` too."},
      {t:"`0.5`", b:1, why:"A number with a decimal point is a `float`."}
    ]},
    {id:"t2u8-l2-x3", type:"match", q:"Match each expression with the value Python gives.", pairs:[
      ["`7 / 2`","`3.5`","`/` is ordinary division and always gives a float."],
      ["`7 // 2`","`3`","`//` counts the whole times 2 fits into 7 (floor division)."],
      ["`7 % 2`","`1`","`%` gives the remainder: 7 = 3 × 2 + 1."],
      ["`10 % 4`","`2`","10 = 2 × 4 + 2, so the remainder is 2."],
      ["`6 / 2`","`3.0`","Even when it divides evenly, `/` gives a float."]
    ]},
    {id:"t2u8-l2-x4", type:"number", q:"Mei has 50 eggs and packs them in boxes of 6. What does `50 % 6` give: how many eggs are left over? Work it out first, then check by running `print(50 % 6)` in the Scratchpad.", answer:2, tol:0, unit:"eggs", why:"50 // 6 is 8 full boxes, which use 48 eggs. 50 − 48 leaves **2**, and that’s what `50 % 6` gives.", wrongs:[
      {v:8, tol:0, why:"8 is the number of full boxes: that’s `50 // 6`. `%` gives the remainder instead."},
      {v:8.33, tol:0.01, why:"That’s `50 / 6`, ordinary division. `%` gives the whole eggs left over."},
      {v:6, tol:0, why:"6 is the box size. The remainder after filling 8 boxes is 50 − 48."}
    ]},
    {id:"t2u8-l2-x9", type:"number", q:"What does `print(2 + 3 * 4)` show? Work it out first, then check in the Scratchpad.", answer:14, tol:0, unit:"", why:"Multiplication comes before addition: 3 × 4 = 12, then 2 + 12 = **14**.", wrongs:[
      {v:20, tol:0, why:"That adds first: (2 + 3) × 4. Python multiplies first unless brackets say otherwise."},
      {v:24, tol:0, why:"That multiplies all three numbers. The `+` adds 2."},
      {v:9, tol:0, why:"That adds all three numbers. The `*` multiplies 3 by 4."}
    ]},
    {id:"t2u8-l2-x5", type:"mcq", q:"Fatima writes `print(round(2.5), round(3.5))`. What does it show?", options:[
      {t:"2 4", ok:true, why:"Right. Exact halves go to the even neighbor: 2.5 → 2 and 3.5 → 4. This “round half to even” rule keeps totals of many rounded numbers from drifting upward."},
      {t:"3 4", why:"That’s school rounding, where halves always go up. Python’s `round()` sends exact halves to the even number, so 2.5 becomes 2."},
      {t:"2 3", why:"That would be dropping the decimals. `round()` sends 3.5 up to 4, because 4 is the even neighbor."},
      {t:"2.5 3.5", why:"`round()` with one argument always rounds to a whole number."}
    ]}
   ],
   apply:{intro:"Use the Lab as a calculator. Both tasks work on a phone.", tasks:[
     {t:"Calculator warm-up (works on a phone, about 10 minutes)", how:["Open the Scratchpad. Wrap each of these in `print()` and run them: `17 / 5`, `17 // 5`, `17 % 5`, `2 ** 8`, `10 ** 3`, `0.1 + 0.2`.","Expected: `3.4`, `3`, `2`, `256`, `1000`, `0.30000000000000004`.","Try `round(0.5)`, `round(1.5)`, `round(2.5)` and `round(3.5)`. Expected: `0`, `2`, `2`, `4`. Can you see the even-number pattern?","Try `print(type(17 / 5))` and `print(type(17 // 5))`. Expected: `<class 'float'>` and `<class 'int'>`."], write:"Which result surprised you most, and why does it happen?"},
     {t:"Time and money in one line each (works on a phone, about 10 minutes)", how:["Print 500 seconds as minutes and seconds with `//` and `%`, like the 135-minute example. Expected: `8 min 20 s`.","Three friends share a bill of 47.80. Print each share, rounded to 2 decimal places, with `round(47.80 / 3, 2)`. Expected: `15.93`.","Print your age in months with `*`. Check the answer on paper."], write:"Paste your three lines and their output."}
   ], proof:"Results of the calculator warm-up, with one surprise explained. Three one-line calculations that give the expected answers."},
   read:[
     {book:"atbs", where:"Chapter 1, “Python Basics”: “Entering Expressions into the Interactive Shell” and “The Integer, Floating-Point, and String Data Types”"},
     {book:"thinkpy", where:"Chapter 1, sections 1.1 “Arithmetic operators” to 1.5 “Values and types”"}
   ]
  },
  /* ===================== LESSON 3 · Variables and input ===================== */
  {id:"t2u8-l6", title:"Variables and input", minutes:90,
   hook:{q:"What does `print(\"5\" + \"5\")` show?", options:["10","55","5 + 5","An error"], answer:1, reveal:"It shows 55. Both values are in quotes, so they are text, and `+` joins text. This matters a lot when a program asks a person to type a number: Python gives you what they typed as text. This lesson shows how to store values under names, ask questions, and turn typed answers into numbers."},
   goals:[
     "Create and change variables, picturing a variable as a label on a value",
     "Name variables by Python’s rules and in snake_case",
     "Put values into text with f-strings, including `:.2f` for money",
     "Ask for typed answers with `input()` and turn them into numbers with `int()` and `float()`"
   ],
   learn:[
    {h:"Variables: labels on values", body:[
      {lead:"A variable is a name that refers to a value, so you can use the value again later."},
      "**Time for this lesson:** about 15 minutes of reading and about 75 minutes of practice. The practice includes the Your turn tasks, the Lab challenges, the Try questions, the check questions and the two Apply projects at the end (about 25 minutes). Everything **works on a phone**.",
      "You create a **[[py-variable|variable]]** with `=`. Read this example line by line:",
      {code:['city = "Lagos"','price = 4.5','price = price * 2','print(city, price)'].join("\n"), lang:"py", label:"Creating and changing variables", pylab:"pl-hello"},
      {ex:"Lagos 9.0", label:"What it prints", mono:true},
      {ol:[
        "`city = \"Lagos\"` makes the name `city` refer to the text \"Lagos\".",
        "`price = 4.5` makes the name `price` refer to the number 4.5.",
        "`price = price * 2` is worked out from the **right side first**: take the current price (4.5), double it (9.0), then move the name `price` to 9.0.",
        "`print(city, price)` uses the names. Python shows the values they refer to."
      ]},
      "Picture a variable as a **label tied to a value**, not a box that holds it. `=` means **“make this name refer to this value”**. It is an instruction, not a statement that two things are equal. (To check whether two things are equal, you use `==`. That is in Lesson 4.) There is no special word to create a variable. The first `=` creates it, and later ones move the label.",
      {fig:'<svg viewBox="0 0 340 384"><defs><marker id="t2u8a2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><text x="10" y="18">A variable is a label tied to a value</text><rect class="d-rose" x="10" y="34" width="96" height="30" rx="15" stroke-width="2"/><text class="mono" x="58" y="54" text-anchor="middle">city</text><path class="d-ink" d="M106,49 L176,49" stroke-width="2" marker-end="url(#t2u8a2)"/><rect class="d-panel" x="180" y="34" width="150" height="30" rx="4" stroke-width="1.5"/><text class="mono" x="255" y="54" text-anchor="middle">"Lagos"</text><text class="s" x="10" y="98">price = price * 2 moves the label:</text><rect class="d-lup" x="10" y="122" width="96" height="30" rx="15" stroke-width="2"/><text class="mono" x="58" y="142" text-anchor="middle">price</text><path class="d-ink" d="M106,130 L176,114" stroke-width="1.5" stroke-dasharray="4 4"/><rect class="d-soft" x="180" y="100" width="70" height="28" rx="4" stroke-width="1.5"/><text class="mono" x="215" y="119" text-anchor="middle">4.5</text><text class="s" x="258" y="119">before</text><path class="d-ink" d="M106,144 L176,158" stroke-width="2" marker-end="url(#t2u8a2)"/><rect class="d-sage" x="180" y="146" width="70" height="28" rx="4" stroke-width="2"/><text class="mono" x="215" y="165" text-anchor="middle">9.0</text><text class="s" x="258" y="165">after</text><text class="s" x="10" y="214">b = a ties a second label to the same value.</text><text class="s" x="10" y="230">Then a = 11 moves only a; b stays on 10.</text><rect class="d-gold" x="10" y="250" width="60" height="30" rx="15" stroke-width="2"/><text class="mono" x="40" y="270" text-anchor="middle">a</text><rect class="d-gold" x="10" y="312" width="60" height="30" rx="15" stroke-width="2"/><text class="mono" x="40" y="332" text-anchor="middle">b</text><path class="d-ink" d="M70,265 L176,265" stroke-width="2" marker-end="url(#t2u8a2)"/><rect class="d-sage" x="180" y="250" width="70" height="30" rx="4" stroke-width="2"/><text class="mono" x="215" y="270" text-anchor="middle">11</text><path class="d-ink" d="M70,327 L176,327" stroke-width="2" marker-end="url(#t2u8a2)"/><path class="d-ink" d="M70,262 L176,318" stroke-width="1.5" stroke-dasharray="4 4"/><rect class="d-panel" x="180" y="312" width="70" height="30" rx="4" stroke-width="1.5"/><text class="mono" x="215" y="332" text-anchor="middle">10</text><text class="s" x="258" y="270">a now</text><text class="s" x="258" y="332">b still</text><text class="s" x="10" y="372">The dashed line shows where a pointed before.</text></svg>', alt:"The label city points to the value \"Lagos\". The label price has a dashed line to its old value 4.5 and an arrow to its new value 9.0, because price = price * 2 moves the label. Below, labels a and b: after b = a both pointed at 10; after a = 11, a points to 11 while b still points to 10.", cap:"Assignment ties a name to a value. Moving one label never moves another."},
      "The bottom of the picture answers a common worry. After `b = a`, both names refer to the same value, 10. Then `a = 11` moves only the label `a`. `b` still refers to 10:",
      {code:['a = 10','b = a','a = 11','print(a, b)'].join("\n"), lang:"py", label:"Moving one label", pylab:"pl-hello"},
      {ex:"11 10", label:"What it prints", mono:true},
      "Variables make a calculation easy to read and to change. Here is the 135-minute example from Lesson 2 again, with names:",
      {code:['minutes = 135','hours = minutes // 60','left = minutes % 60','print(hours, "h", left, "min")'].join("\n"), lang:"py", label:"Minutes with variables", pylab:"pl-hello"},
      {ex:"2 h 15 min", label:"What it prints", mono:true},
      "To do the same for 200 minutes, you change only the first line.",
      {h:"Your turn 1 · works on a phone · about 4 minutes"},
      "Type this in the Scratchpad and run it:",
      {code:['apples = 5','print("Apples:", apples)','apples = apples + 3','print("Apples:", apples)'].join("\n"), lang:"py", label:"Type this", pylab:"pl-hello"},
      {ex:"Apples: 5\nApples: 8", label:"Expected output", mono:true},
      "Now add a new line, `apples = apples * 2`, just **before** the last `print()`. Predict the last line first. Then run it: you should see `Apples: 16`, because 8 × 2 = 16.",
    ]},
    {h:"Naming variables well", body:[
      "Names follow a few hard rules:",
      {list:[
        "Letters, digits and underscores `_` only. No spaces, and no hyphens (`first-name` would mean “first minus name”).",
        "A name can’t **start** with a digit: `total2` is fine, but `2nd_place` is a SyntaxError.",
        "Case matters: `total`, `Total` and `TOTAL` are three different names.",
        "A name can’t be a **keyword**: a word that already has a job in Python, such as `if`, `for`, `def`, `class`, `return`, `True` or `None`."
      ]},
      "And a few habits. Python’s official style guide, **PEP 8**, says to write variable names in lowercase, with words joined by underscores. This is called **[[snake-case|snake_case]]**: `ticket_price`, `first_name`, `days_left`. A name written in all capitals, like `TAX_RATE = 0.2`, tells readers “treat this as a fixed setting”.",
      {table:[
        ["Unclear","Clearer","Why"],
        ["`x`","`ticket_price`","Says what it holds"],
        ["`d`","`days_left`","No guessing"],
        ["`firstName`","`first_name`","snake_case is the Python style"]
      ]},
      {warn:"Avoid the names of Python’s own functions, such as `print`, `str`, `sum`, `input` or `type`. Python lets you write `str = \"hello\"`, but afterward `str(5)` fails with `TypeError: 'str' object is not callable`, because the name `str` now means \"hello\". If that happens in the Lab, rename your variable and press Run again."}
    ]},
    {h:"f-strings: putting values into text", body:[
      "You’ll often want to show values inside a sentence. An **[[f-string]]** is a string with the letter `f` just before the opening quote. Inside it, anything in curly braces `{ }` is worked out and put into the text:",
      {code:['name = "Hana"','tickets = 3','price = 4.5','print(f"{name} has {tickets} tickets.")','print(f"Total: {tickets * price:.2f}")'].join("\n"), lang:"py", label:"f-strings", pylab:"pl-hello"},
      {ex:"Hana has 3 tickets.\nTotal: 13.50", label:"What it prints", mono:true},
      {list:[
        "`{name}` is replaced by the value of `name`. You can put a whole calculation inside the braces, such as `{tickets * price}`.",
        "`:.2f` after the value means “show it as a number with exactly 2 decimal places”. It is the easiest way to show money: 13.5 becomes `13.50`. (For 1 decimal place, write `:.1f`.)",
        "Forget the `f`, and the braces are printed as they are: `\"{name}\"` shows `{name}`."
      ]},
      "You can also join text with `+`, as in `\"Hi \" + name`. That works for text only. `\"Age: \" + 30` is a TypeError, because Python won’t join text and a number. An f-string turns the number into text for you.",
      {h:"Your turn 2 · works on a phone · about 4 minutes"},
      "Type this in the Scratchpad and run it:",
      {code:['name = "Sione"','cups = 4','price = 1.75','print(f"{name} buys {cups} cups for {cups * price:.2f}")'].join("\n"), lang:"py", label:"Type this", pylab:"pl-hello"},
      {ex:"Sione buys 4 cups for 7.00", label:"Expected output", mono:true},
      "Now delete the `f` before the quote and run it again. You should see the braces printed as they are: `{name} buys {cups} cups for {cups * price:.2f}`. Put the `f` back.",
      {lab:"pl-variables", t:"Challenge 2, Variables and f-strings: make two variables and print a sentence with them (works on a phone)"},
      {lab:"pl-math", t:"Challenge 3, Split the bill: work out a share with `/` and `round()`, using variables (works on a phone)"},
      {key:"**Halfway: a good place for a break.** So far: `=` ties a name to a value, names use snake_case, and an f-string puts values into text, with `:.2f` for money. Next: asking questions with `input()` and turning the answers into numbers. If you stop here, the app remembers this card."}
    ]},
    {h:"input(): asking the user", body:[
      "`input()` shows a question, waits for the person to type an answer and press [[kbd:Enter]], and gives back what they typed. You usually keep the answer in a variable:",
      {code:['name = input("What is your name? ")','print(f"Hi {name}!")'].join("\n"), lang:"py", label:"Asking a question", pylab:"pl-hello"},
      "If someone types `Amara`, the program prints `Hi Amara!`. The text inside `input(\"…\")` is the question shown to the person. The space before the closing quote keeps the answer from touching the question mark.",
      {h:"How input() works in the Python Lab"},
      "In the Lab, a program can’t stop and wait while it runs. So you write the answers **before** you run it. As soon as your code contains `input(`, a box appears under the editor: **What to type when the program asks for input()**. Write one answer per line. Each `input()` takes the next line.",
      "When you press **▶ Run**, the output shows each question with its answer, as a terminal would: `What is your name? Amara`. If the box has fewer lines than the program asks for, the Lab stops and says the program asked for more input than you gave it.",
      {h:"input() always gives text"},
      "Whatever the person types, even digits, **`input()` always gives back a string**. To do math with the answer, turn it into a number first. This is **[[type-conversion|type conversion]]**:",
      {code:['name = input("What is your name? ")','age = input("How old are you? ")','next_year = int(age) + 1','print(f"Hi {name}! Next year you will be {next_year}.")'].join("\n"), lang:"py", label:"greet.py", pylab:"pl-hello"},
      "With `Amara` and `30` in the input box, it prints `Hi Amara! Next year you will be 31.` `int(age)` turns the text \"30\" into the number 30, so Python can add 1.",
      {table:[
        ["Function","Turns","Example → result"],
        ["`int()`","Text or a float into a whole number","`int(\"30\")` → `30`; `int(3.9)` → `3`"],
        ["`float()`","Text or an int into a float","`float(\"2.5\")` → `2.5`"],
        ["`str()`","Anything into text","`str(30)` → `'30'`"]
      ]},
      "Three details:",
      {list:[
        "`int(3.9)` **chops off** the decimals. It gives 3, not 4. Use `round()` to round.",
        "`int(\"3.5\")` stops with a **ValueError**, because \"3.5\" isn’t written as a whole number. A ValueError means the type is right (text) but Python can’t use this value. Use `float()` for answers that may have decimals. `int(\"thirty\")` is a ValueError too: Python can’t read words as numbers.",
        "`float(\"2,5\")` is also a ValueError. Python only reads a dot as the decimal point, so ask people to type `2.5`."
      ]},
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "Forgetting to convert is the classic beginner bug. See it for yourself. Type this in the Scratchpad:",
      {code:['a = input("First number: ")','b = input("Second number: ")','print(a + b)'].join("\n"), lang:"py", label:"Type this", pylab:"pl-hello"},
      "In the input box, type `3` on the first line and `4` on the second. Press **▶ Run**. You should see:",
      {ex:"First number: 3\nSecond number: 4\n34", label:"Expected output", mono:true},
      "Both answers are text, and `+` joins text. Now fix the last line to `print(int(a) + int(b))` and run again. The last line should now say `7`.",
      {lab:"pl-input", t:"Challenge 4, Ask a question: ask for a name and an age, then reply (works on a phone)"}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“`=` means equals.”** It means “tie this name to this value”. Comparing uses `==`.",
        "**“`b = a` links the two names forever.”** It ties `b` to the value `a` has now. Moving `a` later doesn’t move `b`.",
        "**“If someone types a number, `input()` gives a number.”** It always gives a string. Convert with `int()` or `float()`.",
        "**“`int(3.9)` rounds to 4.”** It drops the decimals and gives 3.",
        "**“Without the `f`, an f-string still works.”** Without it, the braces are printed as they are."
      ]}
    ]}
   ],
   try:[
    {id:"t2u8-l6-x1", type:"number", q:"What does this program print? Work it out on paper, then check in the Scratchpad.\n\n`price = 3`\n`qty = 4`\n`qty = qty + 1`\n`print(price * qty)`", answer:15, tol:0, unit:"", why:"Line 3 moves `qty` from 4 to 5 (the right side, 4 + 1, is worked out first). Then 3 × 5 = **15**.", wrongs:[
      {v:12, tol:0, why:"That uses the old `qty`, 4. Line 3 moved the label to 5 before the print."},
      {v:13, tol:0, why:"That works out 3 × 4 + 1. Line 3 changes `qty` first, and then the print multiplies 3 by 5."},
      {v:16, tol:0, why:"That adds 1 to `price` instead. Line 3 changes `qty`."}
    ]},
    {id:"t2u8-l2-x2", type:"spot", q:"Tap every variable name that Python **won’t accept**.", ask:"isn’t allowed as a name", mono:true, parts:[
      {t:"first_name", flag:false, why:"Letters and underscores: valid, and good snake_case."}, "   ", {t:"2nd_place", flag:true, why:"A name can’t start with a digit. `second_place` or `place_2` would work."}, "   ", {t:"total2", flag:false, why:"Digits are fine after the first character."}, "\n", {t:"first-name", flag:true, why:"A hyphen is the minus sign, so Python reads this as `first - name`. Use an underscore."}, "   ", {t:"_count", flag:false, why:"A name may start with an underscore. (By convention it hints “for internal use”.)"}, "   ", {t:"class", flag:true, why:"`class` is a keyword with its own job in Python, so it can’t be a variable name."}, "\n", {t:"Total", flag:false, why:"Valid, though PEP 8 prefers lowercase. Remember `Total` and `total` are different names."}, "   ", {t:"my total", flag:true, why:"Names can’t contain spaces. Write `my_total`."}
    ]},
    {id:"t2u8-l2-x7", type:"mcq", q:"Priya’s café sells 3 teas at 2.25 each. Which line prints `Total: 6.75`?", options:[
      {t:"`print(f\"Total: {3 * 2.25:.2f}\")`", ok:true, why:"Right. The `f` before the quote makes it an f-string; the calculation in braces is worked out, and `:.2f` shows exactly two decimals."},
      {t:"`print(\"Total: {3 * 2.25:.2f}\")`", why:"Without the `f`, the braces are just characters, so it prints them as they are."},
      {t:"`print(\"Total: \" + 3 * 2.25)`", why:"`+` can’t join a string and a float: this is a TypeError. An f-string turns the number into text for you."},
      {t:"`print(f\"Total: (3 * 2.25)\")`", why:"Values go in curly braces `{ }`, not round brackets. This prints the brackets and the sum as text."}
    ]},
    {id:"t2u8-l2-x6", type:"mcq", q:"Kaito writes a program that asks for two numbers with `input()` and prints `a + b`. He types 3 and 4 and gets `34`. What’s going on?", options:[
      {t:"`input()` gave back strings, and `+` joins strings", ok:true, why:"Right. Convert them with `int()` first. `input()` always returns text. `\"3\" + \"4\"` is `\"34\"`. `int(a) + int(b)` gives 7."},
      {t:"`+` is the wrong operator; addition in Python is `add()`", why:"`+` does add numbers. The problem is that these aren’t numbers yet."},
      {t:"He needs `float()` instead of `int()`", why:"He hasn’t converted at all yet. Either `int()` or `float()` would fix it; `int()` suits whole numbers."},
      {t:"The Lab’s input box joins all the answers into one line", why:"Each line of the box is a separate answer. The `34` comes from joining two pieces of text with `+`."}
    ]},
      {id:"t2u8-l2-x8", type:"explain", q:"A program runs `price = 4`, then `old_price = price`, then `price = price + 1`. Explain why `old_price` is still 4, using the idea of a variable as a label.", hint:"Does `=` copy a box, or tie a name to a value? Which side does Python work out first?", model:"A variable is a label tied to a value, not a box that holds it, and `=` means “make this name refer to this value”. `price = 4` ties the label `price` to 4. `old_price = price` ties a second label to that same value, 4. In `price = price + 1`, Python first works out the right-hand side, 4 + 1 = 5, then moves the `price` label to 5. Only that label moves; `old_price` is still tied to 4.", points:["Describes a variable as a name (label) tied to a value", "Says `=` makes the name refer to a value", "Says the right-hand side is worked out first", "Says moving one label doesn’t move the other"]}
   ],
   apply:{intro:"Write two small programs with variables, f-strings and input. Both work in the Python Lab on a phone.", tasks:[
     {t:"A receipt with f-strings (works on a phone, about 10 minutes)", how:["Make three variables: an item’s name, its price and how many were bought. For example `item = \"notebook\"`, `price = 3.20`, `qty = 4`.","Work out the total in a new variable: `total = price * qty`.","Print a line with an f-string and `:.2f`. For the example, `print(f\"{qty} x {item} = {total:.2f}\")` shows `4 x notebook = 12.80`.","Change the quantity to 5 and run again. Expected: `5 x notebook = 16.00`."], write:"Paste your program and its output."},
     {t:"Ask, convert, answer (works on a phone, about 15 minutes)", how:["Write a program that asks for a name and a number of minutes with `input()`.","Convert the minutes with `int()`, then work out hours and minutes with `//` and `%`.","Print something like `Kenji, 135 minutes is 2 h 15 min.` With `Kenji` and `135` in the input box, check that you see exactly that.","Now put `two hours` on the second line of the input box instead of a number. Run it and read the error. Expected: `ValueError`, and Python says `invalid literal for int() with base 10: 'two hours'`."], write:"Paste your program, one run, and the error message from the last step."}
   ], proof:"A receipt program with a two-decimal total. A program that converts typed minutes, plus the ValueError it gives for words."},
   read:[
     {book:"atbs", where:"Chapter 1, “Python Basics”: “Storing Values in Variables” and “Dissecting the Program” (including “The input() Function” and “The str(), int(), and float() Functions”)"},
     {book:"atbs", where:"Chapter 8, “Strings and Text Editing”: “F-Strings”"},
     {book:"thinkpy", where:"Chapter 2, sections 2.1 “Variables” to 2.3 “Variable names”"}
   ]
  },
  /* ===================== LESSON 4 · Decisions ===================== */
  {id:"t2u8-l3", title:"Decisions: if, elif and else", minutes:75,
   hook:{q:"What does Python say to `\"apple\" < \"Banana\"`? (For text, `<` means “comes earlier in order”.)", options:["True, because a comes before b","False","An error: you can’t compare words","It depends on the computer’s language settings"], answer:1, reveal:"It says False. Python compares text one character at a time, using a code number for each character. Every capital letter (A–Z) has a smaller code than every small letter (a–z). So \"B\" comes before \"a\", and \"Banana\" comes first. This lesson covers comparisons like this one and how a program uses them to make decisions."},
   goals:[
     "Compare values with `==`, `!=`, `<`, `>`, `<=` and `>=`, and get `True` or `False`",
     "Write `if`, `if`/`else` and `if`/`elif`/`else` with a colon and four-space indentation",
     "Read and fix the three IndentationErrors",
     "Combine conditions with `and`, `or` and `not`"
   ],
   learn:[
    {h:"Comparisons give True or False", body:[
      {lead:"A program makes decisions by asking yes-or-no questions. Python answers each one with True or False."},
      "**Time for this lesson:** about 15 minutes of reading and about 60 minutes of practice. The practice includes the Your turn tasks, the Lab challenge, the Try questions, the check questions and the two Apply projects at the end (about 25 minutes). Everything **works on a phone**.",
      "These questions are **comparisons**. Each one gives a [[boolean]] value: `True` or `False`, with a capital letter and no quotes.",
      {table:[
        ["Operator","Asks","Example → result"],
        ["`==`","Equal?","`5 == 5` → `True`"],
        ["`!=`","Not equal?","`\"tea\" != \"coffee\"` → `True`"],
        ["`<`  `>`","Less than? Greater than?","`3 > 7` → `False`"],
        ["`<=`  `>=`","Less or equal? Greater or equal?","`18 >= 18` → `True`"]
      ]},
      "Remember the difference: **one** `=` ties a name to a value. **Two**, `==`, asks whether two values are equal. Python protects you here: `if age = 18:` is a SyntaxError, and Python suggests “Maybe you meant '==' …”.",
      "Python compares carefully:",
      {list:[
        "`1 == 1.0` is `True`: an int and a float with the same value are equal.",
        "`\"1\" == 1` is `False`: text is never equal to a number. Python doesn’t turn one into the other for you. Convert `input()` answers first.",
        "Text comparisons are **case-sensitive**: `\"Yes\" == \"yes\"` is `False`. Capitals come before small letters. That is why `\"apple\" < \"Banana\"` is `False`, as in the **Guess first** question at the start of this lesson.",
        "You can chain comparisons the way math does: `18 <= age < 65` means “at least 18 and under 65”."
      ]},
      {h:"Your turn 1 · works on a phone · about 3 minutes"},
      "Predict each answer, then type the lines in the Scratchpad and run them:",
      {code:['print(5 > 3)','print(5 == 5.0)','print("5" == 5)','print("Yes" == "yes")','print(10 != 10)'].join("\n"), lang:"py", label:"Predict, then type this", pylab:"pl-hello"},
      {ex:"True\nTrue\nFalse\nFalse\nFalse", label:"Expected output", mono:true}
    ]},
    {h:"if: run lines only when something is true", body:[
      "An **`if` statement** runs some lines only when its [[condition]] is True. A condition is any question that gives True or False. Here is the simplest kind:",
      {code:['temp = 31','if temp > 30:','    print("Hot today.")','    print("Drink some water.")','print("Have a nice day.")'].join("\n"), lang:"py", label:"An if with two lines inside", pylab:"pl-hello"},
      {ex:"Hot today.\nDrink some water.\nHave a nice day.", label:"What it prints", mono:true},
      {ol:[
        "`temp = 31` creates a variable.",
        "`if temp > 30:` asks the question. The line ends with a **colon** `:`, which means “the lines that belong to this come next”.",
        "The next two lines start with **four spaces**. That **[[indentation]]** shows they belong to the `if`. They run only when `temp > 30` is True. Lines that belong together like this are called a **block**.",
        "`print(\"Have a nice day.\")` starts at the left edge again, so it is **not** part of the `if`. It runs every time."
      ]},
      "With `temp = 20`, the question is False. Python skips the two indented lines, and only `Have a nice day.` appears.",
      {h:"else: what to do otherwise"},
      "Add **`else:`** for lines that should run when the condition is False. `else` has no question of its own:",
      {code:['temp = 18','if temp > 30:','    print("Hot today.")','else:','    print("Not too hot.")','print("Have a nice day.")'].join("\n"), lang:"py", label:"if and else", pylab:"pl-hello"},
      {ex:"Not too hot.\nHave a nice day.", label:"What it prints", mono:true},
      "`else:` lines up with `if`, at the left edge, and ends with a colon too. Exactly one of the two blocks runs, never both.",
      {tip:"**How the Lab indents for you.** When you press [[kbd:Enter]] after a line that ends with a colon, the Lab starts the next line with four spaces. When you press [[kbd:Enter]] after an indented line, the new line keeps the same spaces. So **don’t type the spaces you see in the lesson**: the Lab adds them. To end a block, press [[kbd:Backspace]] once (on a phone, tap **⌫** once): inside an indent, it removes all four spaces. The **⇤** key above the keyboard does the same, and **⇥** adds four spaces."},
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "Type the `if`/`else` program above in the Scratchpad, key by key:",
      {ol:[
        "Type `temp = 18` and press [[kbd:Enter]].",
        "Type `if temp > 30:` and press [[kbd:Enter]]. The Lab adds four spaces for you.",
        "Type `print(\"Hot today.\")` and press [[kbd:Enter]]. The new line keeps the four spaces.",
        "Tap **⌫** once, so the cursor is back at the left edge. Type `else:` and press [[kbd:Enter]]. The Lab adds four spaces again.",
        "Type `print(\"Not too hot.\")` and press [[kbd:Enter]].",
        "Tap **⌫** once again, and type `print(\"Have a nice day.\")`."
      ]},
      "Press **▶ Run**. You should see `Not too hot.` and `Have a nice day.` If you see an error instead, compare each line’s spaces with the program above: `else:` and the last line start at the left edge.",
      "Then change the first line to `temp = 35` and run it again. You should see `Hot today.` and `Have a nice day.`"
    ]},
    {h:"Indentation is part of the grammar", body:[
      "In many languages, indentation is only for tidiness. In Python, **the indentation itself is the grammar**. The lines indented under a colon form a block. The block ends when the indentation goes back.",
      "The standard (PEP 8) is **four spaces** for each level. What matters most is that the lines of one block line up exactly. Here are the three indentation errors you’ll meet, with what they mean:",
      {table:[
        ["Error message","What happened"],
        ["`IndentationError: expected an indented block after 'if' statement on line 1`","The line after a colon isn’t indented"],
        ["`IndentationError: unexpected indent`","A line is indented when nothing asked for a block"],
        ["`IndentationError: unindent does not match any outer indentation level`","A line steps back to a level that didn’t exist, such as 3 spaces instead of 4 or 0"]
      ]},
      {h:"Your turn 3 · works on a phone · about 4 minutes"},
      "This program is broken. Type it in the Scratchpad **exactly as shown**, with no spaces before line 3. (After `if score >= 50:` and [[kbd:Enter]], the Lab adds four spaces, so tap **⌫** once before you type `print(\"Pass\")`.) Then press **▶ Run**:",
      {code:['score = 72','if score >= 50:','print("Pass")','print("Done")'].join("\n"), lang:"py", label:"Type this (it is broken on purpose)", pylab:"pl-hello"},
      "You should see `IndentationError` on line 3, and Python says: `expected an indented block after 'if' statement on line 2`. Nothing is printed, because Python found the problem while reading the file. Now tap just before the `p` of `print(\"Pass\")`, tap **⇥** once to add four spaces, and run again:",
      {ex:"Pass\nDone", label:"Expected output", mono:true},
      {tip:"Mixing tab characters and spaces can cause a `TabError`. Code editors on a computer insert four spaces when you press [[kbd:Tab]] in a `.py` file. Copy code from the web carefully: some sites swap spaces for look-alike characters."}
    ]},
    {h:"elif: more than two choices", body:[
      "For three or more choices, add **`elif`** lines between `if` and `else`. `elif` means “else if”. Here is a cinema that charges by age:",
      {code:['age = 15','if age < 12:','    price = 3','elif age < 18:','    price = 5','elif age >= 65:','    price = 4','else:','    price = 8','print(f"Ticket: {price}")'].join("\n"), lang:"py", label:"Cinema ticket prices", pylab:"pl-hello"},
      {ex:"Ticket: 5", label:"What it prints", mono:true},
      {list:[
        "Python checks the questions **from the top**: first `age < 12`, then `age < 18`, then `age >= 65`.",
        "It runs the block of the **first** question that is True, and then skips all the rest. With age 15, `15 < 12` is False and `15 < 18` is True, so `price` becomes 5.",
        "An `elif` is checked only if every question above it was False. You can have as many as you like.",
        "`else` runs when nothing above was True. It is optional."
      ]},
      {fig:'<svg viewBox="0 0 340 384"><defs><marker id="t2u8a3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><text x="10" y="18">if / elif / else: the first True wins</text><rect class="d-lup" x="10" y="32" width="150" height="34" rx="6" stroke-width="1.5"/><text class="mono" x="85" y="54" text-anchor="middle">age &lt; 12 ?</text><path class="d-ink" d="M160,49 L196,49" stroke-width="2" marker-end="url(#t2u8a3)"/><text class="s" x="162" y="40">True</text><rect class="d-panel" x="200" y="32" width="110" height="34" rx="6" stroke-width="1.5"/><text class="mono" x="255" y="54" text-anchor="middle">price = 3</text><path class="d-ink" d="M85,66 L85,94" stroke-width="2" marker-end="url(#t2u8a3)"/><text class="s" x="92" y="86">False</text><rect class="d-sage" x="10" y="98" width="150" height="34" rx="6" stroke-width="2.5"/><text class="mono" x="85" y="120" text-anchor="middle">age &lt; 18 ?</text><path class="d-ink" d="M160,115 L196,115" stroke-width="2.5" marker-end="url(#t2u8a3)"/><text class="s" x="162" y="106">True</text><rect class="d-sage" x="200" y="98" width="110" height="34" rx="6" stroke-width="2.5"/><text class="mono" x="255" y="120" text-anchor="middle">price = 5</text><path class="d-ink" d="M85,132 L85,160" stroke-width="2" marker-end="url(#t2u8a3)"/><text class="s" x="92" y="152">False</text><rect class="d-lup" x="10" y="164" width="150" height="34" rx="6" stroke-width="1.5"/><text class="mono" x="85" y="186" text-anchor="middle">age &gt;= 65 ?</text><path class="d-ink" d="M160,181 L196,181" stroke-width="2" marker-end="url(#t2u8a3)"/><text class="s" x="162" y="172">True</text><rect class="d-panel" x="200" y="164" width="110" height="34" rx="6" stroke-width="1.5"/><text class="mono" x="255" y="186" text-anchor="middle">price = 4</text><path class="d-ink" d="M85,198 L85,226" stroke-width="2" marker-end="url(#t2u8a3)"/><text class="s" x="92" y="218">False</text><rect class="d-soft" x="10" y="230" width="150" height="34" rx="6" stroke-width="1.5"/><text class="mono" x="85" y="252" text-anchor="middle">else</text><path class="d-ink" d="M160,247 L196,247" stroke-width="2" marker-end="url(#t2u8a3)"/><rect class="d-panel" x="200" y="230" width="110" height="34" rx="6" stroke-width="1.5"/><text class="mono" x="255" y="252" text-anchor="middle">price = 8</text><path class="d-ink" d="M310,49 L326,49 M310,115 L326,115 M310,181 L326,181 M310,247 L326,247 M326,49 L326,315" stroke-width="1.5"/><path class="d-ink" d="M326,315 L314,315" stroke-width="1.5" marker-end="url(#t2u8a3)"/><rect class="d-gold" x="10" y="298" width="300" height="34" rx="6" stroke-width="1.5"/><text class="mono" x="160" y="320" text-anchor="middle">print(f"Ticket: {price}")</text><text class="s" x="10" y="356">With age = 15 the 1st test is False and the</text><text class="s" x="10" y="372">2nd is True: price = 5, the rest is skipped.</text></svg>', alt:"A flowchart. The test age < 12 leads, if True, to price = 3; if False, down to age < 18, which leads to price = 5 if True; if False, down to age >= 65, leading to price = 4; otherwise else leads to price = 8. All four results join and continue to print(f\"Ticket: {price}\"). The path for age 15 is highlighted: the first test is False, the second True, so price = 5 and the remaining tests are skipped.", cap:"Python tries each test from the top and runs only the first block whose test is True."},
      "**Order matters.** If `age < 18` came before `age < 12`, an 8-year-old would match `age < 18` first and pay 5. Put the narrowest test first.",
      "Try it: in the Scratchpad, change `age` to 8, 40 and 70. You should get `Ticket: 3`, `Ticket: 8` and `Ticket: 4`.",
      {lab:"pl-if", t:"Challenge 5, What should I wear?: three choices by temperature, with `if`, `elif` and `else` (works on a phone)"}
    ]},
    {h:"and, or, not", body:[
      "Combine questions with three words:",
      {list:[
        "`a and b` is True only when **both** are True.",
        "`a or b` is True when **at least one** is True.",
        "`not a` flips True to False and False to True."
      ]},
      {code:['total = 42','is_member = True','if total >= 50 or is_member:','    print("Free delivery")','if is_member and total < 50:','    print("Small-order member deal")'].join("\n"), lang:"py", label:"Combining conditions", pylab:"pl-hello"},
      {ex:"Free delivery\nSmall-order member deal", label:"What it prints", mono:true},
      "The first test is True because `is_member` is True: one True side is enough for `or`. The second test is True because both parts are True: `is_member` is True, and `42 < 50` is True.",
      {h:"Empty and zero count as False"},
      "An `if` can also test a value that isn’t True or False. Python treats **empty or zero** values as False: `0`, `0.0`, `\"\"` (an empty string) and `None`. Everything else counts as True, even the text `\"False\"`. So `if name:` means “if name isn’t empty”:",
      {code:['name = ""','if name:','    print(f"Welcome, {name}!")','else:','    print("Please type your name.")'].join("\n"), lang:"py", label:"Checking for an empty answer", pylab:"pl-hello"},
      {ex:"Please type your name.", label:"What it prints", mono:true},
      "`name` is an empty string, so `if name:` counts as False and the `else` block runs. With `name = \"Ana\"` it would print `Welcome, Ana!`.",
      {h:"Your turn 4 · works on a phone · about 4 minutes"},
      "Predict what this prints, then type it in the Scratchpad and check. After each indented `print(…)` line, press [[kbd:Enter]] and tap **⌫** once before you type `elif` or `else`.",
      {code:['age = 16','has_ticket = True','if age >= 18 and has_ticket:','    print("Come in.")','elif has_ticket:','    print("Come in with an adult.")','else:','    print("Buy a ticket first.")'].join("\n"), lang:"py", label:"Predict, then type this", pylab:"pl-hello"},
      {ex:"Come in with an adult.", label:"Expected output", mono:true},
      "`16 >= 18` is False, so the `and` is False. The `elif` asks only about the ticket, which is True. Now change `age` to 20: you should see `Come in.` Then change `has_ticket` to `False`: you should see `Buy a ticket first.`"
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“`=` and `==` are the same.”** `=` ties a name to a value. `==` asks a question and gives True or False.",
        "**“Indentation is just for neatness.”** In Python it decides which lines belong to an `if`.",
        "**“After an `if` matches, Python still checks the `elif` lines.”** Only the first True branch runs; the rest are skipped.",
        "**“`\"5\" == 5` is True.”** Text and numbers are never equal in Python. Convert first.",
        "**“`else` needs a condition.”** `else:` never has one. It catches everything the tests above didn’t."
      ]}
    ]}
   ],
   try:[
    {id:"t2u8-l3-x1", type:"match", q:"Match each comparison with the value Python gives.", pairs:[
      ["`18 >= 18`","`True` (it’s equal, and `>=` includes equal)","`>=` means greater than **or equal to**, so 18 passes."],
      ["`\"Yes\" == \"yes\"`","`False` (case differs)","Text comparison is case-sensitive: Y and y are different characters."],
      ["`\"5\" == 5`","`False` (text is never equal to a number)","Python doesn’t convert types when comparing. Convert with `int()` first."],
      ["`1 == 1.0`","`True` (same value)","An int and a float with the same value are equal."]
    ]},
    {id:"t2u8-l3-x3", type:"spot", q:"Ana’s program won’t run. Tap every line with an **indentation or colon** problem.", ask:"breaks the rules", mono:true, parts:[
      {t:"score = 72", flag:false, why:"A normal line at the left edge. Fine."}, "\n", {t:"if score >= 50", flag:true, why:"The colon is missing. Every `if`, `elif` and `else` line must end with `:` (Python says `SyntaxError: expected ':'`)."}, "\n", {t:"    print(\"Pass\")", flag:false, why:"Indented four spaces under the `if`: correct."}, "\n", {t:"else:", flag:false, why:"At the same level as the `if`, with a colon: correct."}, "\n", {t:"print(\"Try again\")", flag:true, why:"This line belongs to the `else`, so it must be indented. Without indentation Python says `IndentationError: expected an indented block after 'else' statement`."}, "\n", {t:"print(\"Done\")", flag:false, why:"Meant to run every time, so it is correctly at the left edge, outside the `if`/`else`."}
    ]},
    {id:"t2u8-l3-x2", type:"number", q:"What does this program print? Work it out first, then check in the Scratchpad.\n\n`age = 70`\n`if age < 12:`\n`    price = 3`\n`elif age < 18:`\n`    price = 5`\n`elif age >= 65:`\n`    price = 4`\n`else:`\n`    price = 8`\n`print(price)`", answer:4, tol:0, unit:"", why:"70 isn’t under 12 or under 18, so the first two tests are False. `70 >= 65` is True, so price is **4**, and the `else` is skipped.", wrongs:[
      {v:8, tol:0, why:"The `else` only runs when every test is False. `age >= 65` is True for 70, so that branch runs first."},
      {v:5, tol:0, why:"`70 < 18` is False, so that branch doesn’t run."},
      {v:3, tol:0, why:"`70 < 12` is False, so the first branch is skipped."}
    ]},
    {id:"t2u8-l3-x4", type:"mcq", q:"A shop gives free delivery when `total >= 50 or is_member`. Which customer does **not** get it?", options:[
      {t:"Total 30, not a member", ok:true, why:"Right. `30 >= 50` is False and `is_member` is False. `or` needs at least one True, so the result is False."},
      {t:"Total 60, not a member", why:"`60 >= 50` is True, and one True side is enough for `or`."},
      {t:"Total 20, a member", why:"`is_member` is True, which is enough for `or`."},
      {t:"Total 50, not a member", why:"`50 >= 50` is True, because `>=` includes equal."}
    ]},
      {id:"t2u8-l3-x8", type:"explain", q:"Explain why indentation matters in Python in a way it doesn’t in many other languages. Use an `if` block as your example.", hint:"What marks which lines belong to an `if` in Python?", model:"In many languages, indentation is only tidiness. In Python, the indentation itself is the grammar. The lines indented under a line ending in a colon form a block. The block ends when the indentation goes back. Take `if temp > 30:` followed by two indented `print` lines and one unindented one. The indented lines run only when the test is True. The last line runs every time. Moving a line in or out changes what the program does. Inconsistent indentation causes an IndentationError. The standard is four spaces.", points:["Says that in Python indentation decides which lines belong to a block", "Mentions the colon at the end of the `if` line", "Uses an example to show indented lines run only when the test is True", "Mentions IndentationError or the four-space standard"]}
   ],
   apply:{intro:"Write two decision programs and test them at their edges. Both work in the Python Lab on a phone.", tasks:[
     {t:"A grade chooser (works on a phone, about 15 minutes)", how:["Start with `score = 72` on line 1.","Write one `if`, two `elif`s and an `else`: 80 or more prints `A`, 65 or more prints `B`, 50 or more prints `C`, anything else prints `Not yet`. Put the highest band first.","Test by changing line 1. Expected: 80 → `A`, 79 → `B`, 65 → `B`, 50 → `C`, 49 → `Not yet`.","Now swap the `>= 80` and `>= 50` lines and test 90 again. What does it print, and why?"], write:"Paste your program, your five tests, and what went wrong when the order changed."},
     {t:"Free delivery (works on a phone, about 10 minutes)", how:["Make two variables: `total = 35` and `is_member = False`.","Print `Free delivery` when the total is at least 50 **or** the customer is a member. Otherwise print `Delivery costs 4.99`.","Test four cases: 35 and False → `Delivery costs 4.99`; 60 and False → `Free delivery`; 35 and True → `Free delivery`; 50 and False → `Free delivery`."], write:"Paste your program and the four results."}
   ], proof:"Two working decision programs, each tested on its edges, and a note on what changing the order of tests broke."},
   read:[
     {book:"atbs", where:"Chapter 2, “if-else and Flow Control” (Boolean values, comparison and Boolean operators, blocks of code, `if`, `else` and `elif`)"},
     {book:"thinkpy", where:"Chapter 5, “Conditionals and Recursion” (the conditional parts; recursion is covered in Unit 9)"}
   ]
  },
  /* ===================== LESSON 5 · Working with text ===================== */
  {id:"t2u8-l7", title:"Working with text", minutes:67,
   hook:{q:"What does `print(\"Hello\"[1])` show?", options:["H","e","Hello1","An error: text has no numbers"], answer:1, reveal:"It shows e. Square brackets after a piece of text pick out one character by its position, and Python counts positions from **0**. So `\"Hello\"[0]` is H and `\"Hello\"[1]` is e. This lesson covers looking inside text, and the ready-made tools Python has for cleaning it up."},
   goals:[
     "Clean and change text with methods such as `strip()`, `lower()`, `title()` and `replace()`, and keep the result",
     "Cut text into pieces with `split()` and glue pieces together with `join()`",
     "Use `in` and `len()` to look inside text",
     "Pick out characters and parts with indexes and slices"
   ],
   learn:[
    {h:"Methods: actions that belong to text", body:[
      {lead:"Python text comes with ready-made tools for common jobs, such as removing extra spaces or changing capitals."},
      "**Time for this lesson:** about 12 minutes of reading and about 55 minutes of practice. The practice includes the Your turn tasks, the Lab challenge, the Try questions, the check questions and the two Apply projects at the end (about 25 minutes). Everything **works on a phone**.",
      "These tools are called **[[py-method|methods]]**. A method is a function that belongs to a value. You call it by writing the value, a **dot**, the method’s name and round brackets: `\"Tea\".lower()`. The most useful ones for text:",
      {table:[
        ["Method","Does","Example → result"],
        ["`upper()` `lower()`","Change to all capitals, or all small letters","`\"Tea\".lower()` → `'tea'`"],
        ["`title()`","Give each word a capital first letter","`\"mei tanaka\".title()` → `'Mei Tanaka'`"],
        ["`strip()`","Remove spaces at both ends","`\"  hi  \".strip()` → `'hi'`"],
        ["`replace(old, new)`","Swap every match","`\"a-b-c\".replace(\"-\", \"/\")` → `'a/b/c'`"]
      ]},
      "`replace()` needs two arguments in its brackets: what to find, and what to put instead.",
      {h:"Strings never change: keep the result"},
      "A method doesn’t change the text you call it on. It gives you **new** text and leaves the original as it was. So you must keep the result, usually by tying the name to it again. Read this sample line by line:",
      {code:['answer = "  YES "','answer.strip().lower()','print(answer)','answer = answer.strip().lower()','print(answer)','print(answer == "yes")'].join("\n"), lang:"py", label:"Keep the result", pylab:"pl-hello"},
      {ex:"  YES \nyes\nTrue", label:"What it prints", mono:true},
      {ol:[
        "`answer` refers to the text \"  YES \", with spaces.",
        "`answer.strip().lower()` makes the new text \"yes\", but nothing keeps it, so it is thrown away.",
        "So `print(answer)` still shows `  YES ` with its spaces.",
        "This time the result is kept: `answer` now refers to \"yes\". Two methods in a row are called a **chain**: `strip()` runs first, then `lower()` runs on its result.",
        "`print(answer)` shows `yes`.",
        "`answer == \"yes\"` is now True."
      ]},
      "This “strip, then lower” pattern is how programs accept `Yes`, `yes ` and `YES` as the same answer.",
      {h:"Your turn 1 · works on a phone · about 4 minutes"},
      "Predict each line, then type it in the Scratchpad and run it:",
      {code:['city = "  new york "','print(city.strip().title())','print(city.upper())','print(city.replace(" ", ""))'].join("\n"), lang:"py", label:"Predict, then type this", pylab:"pl-hello"},
      {ex:"New York\n  NEW YORK \nnewyork", label:"Expected output", mono:true},
      "Line 3 keeps the outer spaces, because it has no `strip()`. Line 4 replaces every space, including the one in the middle, with nothing (`\"\"`, an empty string).",
      {lab:"pl-strings", t:"Challenge 6, Tidy a name: clean up a typed name and make a username (works on a phone)"}
    ]},
    {h:"split() and join(): text to pieces and back", body:[
      "`split()` cuts text into pieces. It gives back a **list**: several values in square brackets, separated by commas, such as `['red', 'green']`. Lesson 6 covers lists fully. For now, a list is an ordered group of values.",
      {code:['words = "red green blue".split()','print(words)','print(len(words))','print("-".join(words))'].join("\n"), lang:"py", label:"split() and join()", pylab:"pl-hello"},
      {ex:"['red', 'green', 'blue']\n3\nred-green-blue", label:"What it prints", mono:true},
      {list:[
        "`split()` with nothing in the brackets cuts wherever there are spaces. `split(\",\")` cuts at commas instead.",
        "`len(words)` counts the pieces: 3. (`len()` is short for length.)",
        "`\"-\".join(words)` glues the pieces together with `-` between them. It looks back to front at first: the glue comes before the dot, and the list goes inside the brackets."
      ]},
      "`split(\",\")` keeps everything except the commas. So `\"tea, cake\".split(\",\")` gives `['tea', ' cake']`, with a space at the start of the second piece. `split(\", \")`, with a comma and a space, gives `['tea', 'cake']`."
    ]},
    {h:"Inside text: in, len() and positions", body:[
      "`in` asks whether one piece of text appears inside another, and gives True or False. `len()` counts characters, spaces included:",
      {code:['print("cat" in "concatenate")','print("Cat" in "concatenate")','print(len("Hi there"))'].join("\n"), lang:"py", label:"in and len()", pylab:"pl-hello"},
      {ex:"True\nFalse\n8", label:"What it prints", mono:true},
      "`\"Cat\"` isn’t found because of the capital C: `in` is case-sensitive too. `\"Hi there\"` has 8 characters: 7 letters and 1 space.",
      {h:"Indexes: one character by its position"},
      "Each character has a position number, its **[[py-index|index]]**. Indexes count from **0**, not 1. Write the index in square brackets after the text: `word[0]` is the first character. Negative indexes count from the end: `word[-1]` is the last character.",
      {h:"Slices: a part of the text"},
      "A **[[py-slice|slice]]** such as `word[0:3]` takes a range of characters. It goes from the first number **up to but not including** the second. The picture shows why: think of the numbers as cuts between the characters.",
      {fig:'<svg viewBox="0 0 340 236"><text class="mono" x="10" y="18">word = "Python"</text><text class="s" x="10" y="40">cuts between characters:</text><text class="mono" x="38" y="62" text-anchor="middle">0</text><text class="mono" x="82" y="62" text-anchor="middle">1</text><text class="mono" x="126" y="62" text-anchor="middle">2</text><text class="mono" x="170" y="62" text-anchor="middle">3</text><text class="mono" x="214" y="62" text-anchor="middle">4</text><text class="mono" x="258" y="62" text-anchor="middle">5</text><text class="mono" x="302" y="62" text-anchor="middle">6</text><rect class="d-gold" x="38" y="70" width="44" height="40" stroke-width="1.5"/><rect class="d-gold" x="82" y="70" width="44" height="40" stroke-width="1.5"/><rect class="d-gold" x="126" y="70" width="44" height="40" stroke-width="1.5"/><rect class="d-panel" x="170" y="70" width="44" height="40" stroke-width="1.5"/><rect class="d-panel" x="214" y="70" width="44" height="40" stroke-width="1.5"/><rect class="d-panel" x="258" y="70" width="44" height="40" stroke-width="1.5"/><text class="mono" x="60" y="95" text-anchor="middle">P</text><text class="mono" x="104" y="95" text-anchor="middle">y</text><text class="mono" x="148" y="95" text-anchor="middle">t</text><text class="mono" x="192" y="95" text-anchor="middle">h</text><text class="mono" x="236" y="95" text-anchor="middle">o</text><text class="mono" x="280" y="95" text-anchor="middle">n</text><text class="mono" x="60" y="130" text-anchor="middle">-6</text><text class="mono" x="104" y="130" text-anchor="middle">-5</text><text class="mono" x="148" y="130" text-anchor="middle">-4</text><text class="mono" x="192" y="130" text-anchor="middle">-3</text><text class="mono" x="236" y="130" text-anchor="middle">-2</text><text class="mono" x="280" y="130" text-anchor="middle">-1</text><text class="s" x="10" y="150">negative indexes count from the end</text><text class="mono" x="10" y="178">word[0] → \'P\'</text><text class="mono" x="170" y="178">word[-1] → \'n\'</text><text class="mono" x="10" y="200">word[0:3] → \'Pyt\' (gold)</text><text class="mono" x="10" y="222">word[2:] → \'thon\'</text></svg>', alt:"The string Python drawn as six boxes holding P, y, t, h, o, n. Numbers 0 to 6 are on the cuts between the boxes, starting before P and ending after n. Under each box is its negative index, from -6 under P to -1 under n. The first three boxes are highlighted to show that word[0:3] is 'Pyt'. Also shown: word[0] is 'P', word[-1] is 'n', and word[2:] is 'thon'.", cap:"Think of the numbers as cuts between characters: `word[0:3]` takes everything between cut 0 and cut 3."},
      {list:[
        "`word[0]` is `'P'`. `word[5]` and `word[-1]` are both `'n'`.",
        "`word[0:3]` is `'Pyt'`: from cut 0 to cut 3, three characters.",
        "Leave out a number to go to that end: `word[:2]` is `'Py'` and `word[2:]` is `'thon'`.",
        "`word[6]` stops the program with `IndexError: string index out of range`. An **IndexError** means you asked for a position that doesn’t exist: a 6-character string has indexes 0 to 5. Slices are more forgiving: `word[2:99]` gives `'thon'`."
      ]},
      {tip:"`len(word)` is 6, but the last index is 5. “Length minus one” trips everyone up at first. Drawing the boxes, as above, helps."},
      {h:"Your turn 2 · works on a phone · about 4 minutes"},
      "Predict each line on paper. Then type the program in the Scratchpad and check:",
      {code:['word = "sunflower"','print(word[0])','print(word[-1])','print(word[0:3])','print(word[3:])','print(len(word))'].join("\n"), lang:"py", label:"Predict, then type this", pylab:"pl-hello"},
      {ex:"s\nr\nsun\nflower\n9", label:"Expected output", mono:true}
    ]},
    {h:"Putting it together: a forgiving yes-or-no question", body:[
      "Here the text tools meet an `if` from Lesson 4. The program in Your turn 3 accepts `YES`, ` yes ` or `Yes` as the same answer.",
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "Type this in the Scratchpad. After each indented `print(…)` line, press [[kbd:Enter]] and tap **⌫** once before you type `elif` or `else`, as in Lesson 4.",
      {code:['answer = input("Do you want a receipt? ")','answer = answer.strip().lower()','if answer == "yes":','    print("Printing your receipt.")','elif answer == "no":','    print("No receipt.")','else:','    print("Please answer yes or no.")'].join("\n"), lang:"py", label:"Type this", pylab:"pl-hello"},
      "Run it three times, with a different first line in the input box each time. Expected results:",
      {table:[
        ["In the input box","Last line of output"],
        ["Two spaces, then `YES`, then one space (tap the space bar twice, type `YES`, tap the space bar once)","`Printing your receipt.`"],
        ["`No`","`No receipt.`"],
        ["`maybe`","`Please answer yes or no.`"]
      ]},
      "Line 2 is what makes it forgiving. Delete line 2 and try the same answer again, with its spaces: now you get `Please answer yes or no.`"
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“`text.upper()` changes `text`.”** Strings never change. Keep the result: `text = text.upper()`.",
        "**“The first character is number 1.”** Indexes start at 0. The last index is `len(text) - 1`.",
        "**“`word[0:3]` includes index 3.”** A slice stops **before** its second number.",
        "**“`strip()` removes every space.”** It removes spaces only at the two ends. Use `replace(\" \", \"\")` to remove them all.",
        "**“`in` ignores capitals.”** It is case-sensitive. Use `.lower()` on both sides first."
      ]}
    ]}
   ],
   try:[
    {id:"t2u8-l3-x6", type:"mcq", q:"Kenji writes:\n\n`city = \"oslo\"`\n`city.upper()`\n`print(city)`\n\nWhat appears?", options:[
      {t:"oslo", ok:true, why:"Right. Strings never change. `city.upper()` made a new string `'OSLO'`, but nothing kept it. Write `city = city.upper()`."},
      {t:"OSLO, in capitals", why:"That would need `city = city.upper()` or `print(city.upper())`. The result of line 2 was thrown away."},
      {t:"Oslo, with only the O capitalized", why:"That’s what `title()` would make, and the result still wasn’t kept."},
      {t:"An error: strings can’t be changed", why:"Calling `upper()` is fine; it just gives back a new string rather than changing the old one."}
    ]},
    {id:"t2u8-l3-x5", type:"match", q:"`text = \"  Tea, Cake  \"`. Match each expression with its result.", pairs:[
      ["`text.strip()`","`'Tea, Cake'`","`strip()` removes the spaces at both ends only."],
      ["`text.strip().lower()`","`'tea, cake'`","Strip first, then make everything lowercase."],
      ["`text.strip().split(\", \")`","`['Tea', 'Cake']`","`split(\", \")` cuts at each comma-and-space and gives a list."],
      ["`text.replace(\"Cake\", \"Scones\")`","`'  Tea, Scones  '`","`replace()` swaps the word but leaves the outer spaces, because there’s no `strip()`."]
    ]},
    {id:"t2u8-l7-x1", type:"number", q:"What does `print(len(\"Hello, Mei\"))` show? Count on paper first, then check in the Scratchpad.", answer:10, tol:0, unit:"characters", why:"H-e-l-l-o is 5, the comma is 1, the space is 1, and M-e-i is 3: 5 + 1 + 1 + 3 = **10**. `len()` counts every character, including spaces and punctuation.", wrongs:[
      {v:8, tol:0, why:"That counts only the letters. `len()` also counts the comma and the space."},
      {v:9, tol:0, why:"One character is missing: did you count both the comma and the space?"},
      {v:2, tol:0, why:"That counts the words. `len()` on text counts characters."}
    ]},
    {id:"t2u8-l3-x7", type:"match", q:"`word = \"garden\"`. Match each expression with its result.", pairs:[
      ["`word[0]`","`'g'`","Indexes start at 0, so index 0 is the first character."],
      ["`word[-1]`","`'n'`","Negative indexes count from the end; -1 is the last character."],
      ["`word[0:3]`","`'gar'`","From cut 0 up to (not including) cut 3: three characters."],
      ["`word[3:]`","`'den'`","From cut 3 to the end."],
      ["`len(word)`","`6`","Six characters. The last index is 5."]
    ]}
   ],
   apply:{intro:"Investigate a piece of text of your choice. Both tasks work in the Python Lab on a phone.", tasks:[
     {t:"Text detective (works on a phone, about 15 minutes)", how:["Store a sentence in a variable, such as a line from a song or a recipe: `line = \"Add two cups of rice\"`.","Print its length, its first and last characters, and its first five characters with a slice. For the example: `20`, `A`, `e`, `Add t`.","Use `in` to check whether a word appears, before and after `.lower()`. For the example, `\"add\" in line` is `False` and `\"add\" in line.lower()` is `True`.","Use `.split()` to make a list of its words, then `\"-\".join()` to glue them with hyphens. For the example: `Add-two-cups-of-rice`."], write:"Paste the results. Did anything surprise you?"},
     {t:"A username maker (works on a phone, about 10 minutes)", how:["Ask for a first name and a last name with two `input()` lines.","Clean both with `.strip().lower()`.","Print a username: the first letter of the first name, then the whole last name. Use `first[0]`.","With ` Amara ` and `OKAFOR` in the input box, you should see `aokafor`."], write:"Paste your program and two test runs."}
   ], proof:"A string investigation with slices, `in`, `split()` and `join()`, and a username maker that cleans messy typing."},
   read:[
     {book:"atbs", where:"Chapter 8, “Strings and Text Editing”: “Working with Strings” (indexes, slices, `in`) and “Useful String Methods”"},
     {book:"thinkpy", where:"Chapter 8, “Strings and Regular Expressions” (the first sections, before regular expressions)"}
   ]
  },
  /* ===================== LESSON 6 · Lists and for loops ===================== */
  {id:"t2u8-l4", title:"Lists and for loops", minutes:87,
   hook:{q:"How many lines does this print?\n\n`for name in [\"Ana\", \"Ben\", \"Cy\"]:`\n`    print(\"Hi\")`", options:["1","3","4","An error, because `name` is never used"], answer:1, reveal:"Three lines, each `Hi`. A `for` loop runs its indented lines once for each item in the list, and there are three items. The loop works even when the lines inside don’t use `name`. This lesson covers lists, and the `for` loop that works through them one item at a time."},
   goals:[
     "Store items in a list, read them by index, change them, and add to them with `append()`",
     "Total and sort a list of numbers with `sum()`, `len()`, `sorted()` and `.sort()`",
     "Repeat work with a `for` loop over a list, and keep a running total with `+=`",
     "Put an `if` inside a `for` loop, indented one more level"
   ],
   learn:[
    {h:"Lists: many values under one name", body:[
      {lead:"A list keeps several values in order, under one name, like a numbered shopping list."},
      "**Time for this lesson:** about 12 minutes of reading and about 75 minutes of practice. The practice includes the Your turn tasks, the Lab challenges, the Try questions, the check questions and the two Apply projects at the end (about 25 minutes). Everything **works on a phone**.",
      "You met a list in Lesson 5, when `split()` gave one back. Write a **[[py-list|list]]** in square brackets, with commas between the items. Each item has an index, counting from **0**, just like the characters of a string:",
      {code:['basket = ["eggs", "rice", "tea"]','print(basket[0])','print(basket[-1])','print(len(basket))','basket.append("milk")','basket[1] = "brown rice"','print(basket)'].join("\n"), lang:"py", label:"A shopping list", pylab:"pl-hello"},
      {ex:"eggs\ntea\n3\n['eggs', 'brown rice', 'tea', 'milk']", label:"What it prints", mono:true},
      {ol:[
        "`basket = [\"eggs\", \"rice\", \"tea\"]` makes a list of three strings.",
        "`basket[0]` is the first item, `eggs`.",
        "`basket[-1]` is the last item, `tea`.",
        "`len(basket)` counts the items: 3.",
        "`basket.append(\"milk\")` adds an item to the **end**. `append` is a list method. Unlike text, a list **can** change: the same list grows.",
        "`basket[1] = \"brown rice\"` replaces the item at index 1.",
        "`print(basket)` shows the whole list, with brackets and quotes."
      ]},
      {fig:'<svg viewBox="0 0 340 204"><text class="mono" x="10" y="18">basket = ["eggs", "rice",</text><text class="mono" x="104" y="36">"tea", "milk"]</text><text class="s" x="10" y="62">index:</text><text class="mono" x="62" y="84" text-anchor="middle">0</text><text class="mono" x="134" y="84" text-anchor="middle">1</text><text class="mono" x="206" y="84" text-anchor="middle">2</text><text class="mono" x="278" y="84" text-anchor="middle">3</text><rect class="d-lup" x="26" y="92" width="72" height="40" rx="4" stroke-width="1.5"/><rect class="d-lup" x="98" y="92" width="72" height="40" rx="4" stroke-width="1.5"/><rect class="d-lup" x="170" y="92" width="72" height="40" rx="4" stroke-width="1.5"/><rect class="d-lup" x="242" y="92" width="72" height="40" rx="4" stroke-width="1.5"/><text class="mono" x="62" y="117" text-anchor="middle">"eggs"</text><text class="mono" x="134" y="117" text-anchor="middle">"rice"</text><text class="mono" x="206" y="117" text-anchor="middle">"tea"</text><text class="mono" x="278" y="117" text-anchor="middle">"milk"</text><text class="mono" x="62" y="152" text-anchor="middle">-4</text><text class="mono" x="134" y="152" text-anchor="middle">-3</text><text class="mono" x="206" y="152" text-anchor="middle">-2</text><text class="mono" x="278" y="152" text-anchor="middle">-1</text><text class="s" x="10" y="176">len(basket) is 4; the last index is 3.</text><text class="s" x="10" y="194">basket[4] is an IndexError.</text></svg>', alt:"A list named basket holding \"eggs\", \"rice\", \"tea\" and \"milk\" in four boxes. Above the boxes are their indexes 0, 1, 2 and 3; below them the negative indexes -4, -3, -2 and -1. The note says len(basket) is 4, the last index is 3, and basket[4] is an IndexError.", cap:"A list finds items by position, counted from 0."},
      "Asking for an index that doesn’t exist, such as `basket[4]` in a four-item list, stops the program with `IndexError: list index out of range`.",
      "`in` works on lists too: `\"tea\" in basket` is True if any item **equals** \"tea\". On a list, `in` compares whole items, so `\"tea\" in [\"green tea\"]` is False.",
      {h:"Your turn 1 · works on a phone · about 4 minutes"},
      "Type this in the Scratchpad and run it:",
      {code:['days = ["Mon", "Tue", "Wed"]','days.append("Thu")','print(days)','print(days[1], days[-1], len(days))'].join("\n"), lang:"py", label:"Type this", pylab:"pl-hello"},
      {ex:"['Mon', 'Tue', 'Wed', 'Thu']\nTue Thu 4", label:"Expected output", mono:true},
      "Now add `print(days[4])` at the end and run it. You should see `IndexError` on the last line, because the indexes are 0 to 3."
    ]},
    {h:"Lists of numbers: sum, average and sorting", body:[
      "Python has built-in functions that work on a whole list of numbers:",
      {code:['prices = [2.5, 1.8, 3.0, 0.9]','total = sum(prices)','average = total / len(prices)','print(f"Total: {total:.2f}")','print(f"Average: {average:.2f}")','print(sorted(prices))'].join("\n"), lang:"py", label:"sum, len and sorted", pylab:"pl-hello"},
      {ex:"Total: 8.20\nAverage: 2.05\n[0.9, 1.8, 2.5, 3.0]", label:"What it prints", mono:true},
      "`sum()` adds up the items: 2.5 + 1.8 + 3.0 + 0.9 = 8.2. The average is the sum divided by how many there are: 8.2 / 4 = 2.05. One caution: with an empty list, `len()` is 0, and dividing by zero stops the program with a `ZeroDivisionError`. Check `if prices:` first when a list might be empty. (An empty list counts as False, like empty text.)",
      {h:"sorted() versus .sort()"},
      "There are two ways to sort, and mixing them up is a famous trap:",
      {list:[
        "`sorted(prices)` gives back a **new**, sorted list and leaves `prices` as it was.",
        "`prices.sort()` sorts the list itself **in place**, and gives back `None` (Python’s value for “nothing”). So `prices = prices.sort()` throws your list away and leaves `prices` as `None`.",
        "Add `reverse=True` inside the brackets for largest first: `sorted(prices, reverse=True)`."
      ]},
      {lab:"pl-list", t:"Challenge 7, Total and average: work out a total, a count and an average from a list (works on a phone)"}
    ]},
    {h:"for loops: once for each item", body:[
      "A **[[py-for-loop|for loop]]** runs some lines once for each item in a list. Read the example, then follow it round by round:",
      {code:['guests = ["Amara", "Kenji", "Lucía"]','for guest in guests:','    print(f"Welcome, {guest}!")','print("Everyone is in.")'].join("\n"), lang:"py", label:"Looping over a list", pylab:"pl-hello"},
      {ex:"Welcome, Amara!\nWelcome, Kenji!\nWelcome, Lucía!\nEveryone is in.", label:"What it prints", mono:true},
      {table:[
        ["Round","guest refers to","Line 3 prints"],
        ["1","\"Amara\"","`Welcome, Amara!`"],
        ["2","\"Kenji\"","`Welcome, Kenji!`"],
        ["3","\"Lucía\"","`Welcome, Lucía!`"]
      ]},
      {list:[
        "`for guest in guests:` means “for each item in `guests`, call it `guest` and run the block”. The line ends with a colon, like `if`.",
        "The indented lines are the loop’s **body**: the part that repeats.",
        "`guest` is the **loop variable**. You choose its name. A singular name for one item of a plural list reads naturally.",
        "After the last item, Python continues with the first line back at the left edge, so `Everyone is in.` prints once."
      ]},
      "Loops also work over text, one character at a time: `for letter in \"tea\":` runs three times.",
      {h:"Your turn 2 · works on a phone · about 4 minutes"},
      "Type this in the Scratchpad and run it:",
      {code:['colors = ["red", "green", "blue"]','for color in colors:','    print("I like", color)','print("That is", len(colors), "colors.")'].join("\n"), lang:"py", label:"Type this", pylab:"pl-hello"},
      {ex:"I like red\nI like green\nI like blue\nThat is 3 colors.", label:"Expected output", mono:true},
      "Now tap just before the `p` of the last line and tap **⇥** once, to add four spaces, so it is inside the loop. Run it again and count the lines: there are now six, because `That is 3 colors.` prints in every round.",
      {lab:"pl-loop", t:"Challenge 8, Loop through a list: print each item with a dash in front (works on a phone)"},
      {lab:"pl-fix-indent", t:"Challenge 22, Fix: indentation: decide which line belongs inside a loop (works on a phone)"}
    ]},
    {h:"A running total, and a block inside a block", body:[
      "One of the most useful patterns is the **running total**: start at zero and add each item as you go. A variable used like this is called an **accumulator**.",
      {code:['prices = [2.5, 1.8, 3.0]','total = 0','for price in prices:','    total += price','print(f"Total: {total:.2f}")'].join("\n"), lang:"py", label:"A running total", pylab:"pl-hello"},
      {ex:"Total: 7.30", label:"What it prints", mono:true},
      "`total += price` is short for `total = total + price`: “add `price` to `total`”. In the same way, `total -= 2` is short for `total = total - 2`. Round by round, `total` goes 0 → 2.5 → 4.3 → 7.3. `sum()` would do this job in one line, but the pattern works for anything: counting matches, building a new list, finding the longest word.",
      {h:"A block inside a block"},
      "You can put an `if` inside a `for` loop. Its block is then indented **one more level**: 4 spaces for the `if` line (it is inside the loop) and **8 spaces** for the lines inside the `if`. This program counts the prices over 2:",
      {code:['prices = [2.5, 1.8, 3.0, 0.9]','count = 0','for price in prices:','    if price > 2:','        count += 1','print(count, "items cost more than 2")'].join("\n"), lang:"py", label:"An if inside a for", pylab:"pl-hello"},
      {ex:"2 items cost more than 2", label:"What it prints", mono:true},
      {list:[
        "Line 4 (4 spaces) runs in every round, for every price.",
        "Line 5 (8 spaces) runs only in the rounds where `price > 2` is True: for 2.5 and 3.0.",
        "Line 6 (no spaces) runs once, after the loop."
      ]},
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "Predict the two numbers this prints, then type it in the Scratchpad and check. Pressing [[kbd:Enter]] after a colon adds four more spaces for you, so after `if score >= 50:` the Lab gives 8. After `points += score`, press [[kbd:Enter]] and tap **⌫** twice, to go back to the left edge for the last line.",
      {code:['scores = [45, 80, 62, 30, 95]','passed = 0','points = 0','for score in scores:','    if score >= 50:','        passed += 1','        points += score','print(passed, points)'].join("\n"), lang:"py", label:"Predict, then type this", pylab:"pl-hello"},
      {ex:"3 237", label:"Expected output", mono:true},
      "Three scores are 50 or more: 80, 62 and 95. Their total is 80 + 62 + 95 = 237."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“The first item is `basket[1]`.”** It’s `basket[0]`. The last is `basket[-1]`.",
        "**“`prices.sort()` gives me the sorted list.”** It sorts in place and gives back `None`. Use `sorted(prices)` for a new list.",
        "**“The line after a loop runs in every round.”** Only the indented lines repeat. The first line back at the left edge runs once, after the loop.",
        "**“Changing the loop variable changes the list.”** In `for price in prices: price = 0`, only the name `price` moves; the list doesn’t change.",
        "**“`total += price` is a new kind of math.”** It is short for `total = total + price`."
      ]}
    ]}
   ],
   try:[
    {id:"t2u8-l4-x1", type:"match", q:"`days = [\"Mon\", \"Tue\", \"Wed\", \"Thu\"]`. Match each expression with its result.", pairs:[
      ["`days[0]`","`'Mon'`","Indexes start at 0."],
      ["`days[-1]`","`'Thu'`","-1 is the last item."],
      ["`len(days)`","`4`","Four items, so the last index is 3."],
      ["`days[4]`","`IndexError`","Index 4 would be a fifth item. There isn’t one."]
    ]},
    {id:"t2u8-l4-x2", type:"mcq", q:"Oluwaseun writes `scores = [70, 55, 90]`, then `scores = scores.sort()`, then `print(scores)`. What appears?", options:[
      {t:"None", ok:true, why:"Right. `.sort()` sorts the list in place and gives back `None`; assigning that to `scores` throws the list away. Use `scores.sort()` on its own line, or `scores = sorted(scores)`."},
      {t:"[55, 70, 90]", why:"That’s what you’d get with `scores.sort()` alone or `sorted(scores)`. Assigning the result of `.sort()` gives `None`."},
      {t:"[70, 55, 90]", why:"The original list was sorted, but the name `scores` was then tied to `None`, which is what gets printed."},
      {t:"An error", why:"No error appears, which is what makes this bug sneaky: `scores` becomes `None`."}
    ]},
    {id:"t2u8-l4-x4", type:"order", q:"Put the output of this program in order.\n\n`for name in [\"Hana\", \"Sione\"]:`\n`    print(\"Hi\", name)`\n`    print(\"--\")`\n`print(\"Done\")`", items:[
      {t:"Hi Hana", why:"The first round: `name` is \"Hana\"."},
      {t:"--", why:"Still inside the first round: both indented lines run for each item."},
      {t:"Hi Sione", why:"The second round starts with the next item."},
      {t:"-- (a second time)", why:"The second round finishes."},
      {t:"Done", why:"Not indented, so it runs once, after the loop."}
    ]},
    {id:"t2u8-l4-x9", type:"number", q:"What does this print? Work it out round by round, then check in the Scratchpad.\n\n`tickets = 10`\n`for buyer in [\"Ana\", \"Kenji\", \"Mei\"]:`\n`    tickets -= 2`\n`print(tickets)`", answer:4, tol:0, unit:"", why:"The loop runs once for each of the three buyers, and each round takes away 2: 10 → 8 → 6 → **4**. `tickets -= 2` is short for `tickets = tickets - 2`.", wrongs:[
      {v:8, tol:0, why:"That is after one round. The loop runs once for each of the three names."},
      {v:6, tol:0, why:"That is after two rounds. There are three names in the list, so there are three rounds."},
      {v:16, tol:0, why:"`-=` subtracts. `+=` would add."}
    ]}
   ],
   apply:{intro:"Build two small list programs. Both work in the Python Lab on a phone.", tasks:[
     {t:"Your own shopping total (works on a phone, about 15 minutes)", how:["Make a list of five prices from your own shopping, in your own currency, such as `prices = [3.20, 1.10, 4.50, 2.00, 0.80]`.","Use a `for` loop with `total += price` to add them up, and print the total with `:.2f`. For the example: `Total: 11.60`.","Check your loop against `sum(prices)`, also printed with `:.2f`: both should show the same total. (Printed without `:.2f`, the loop may show a tiny difference, such as `11.600000000000001` instead of `11.6`. That is the binary storage from Lesson 2.)","Add a count of the prices over 2, with an `if` inside the loop. For the example: `2`."], write:"Paste your program and its output."},
     {t:"Sorted guest list (works on a phone, about 10 minutes)", how:["Make a list of five names, out of order.","Print them in alphabetical order with `sorted()`, one name per line, using a `for` loop.","Then add one more name with `append()` and print the list again, sorted. Is the new name in the right place?"], write:"Paste your program and its output."}
   ], proof:"A shopping total worked out with a loop (and checked with `sum()`), plus a count made with an `if` inside the loop. A sorted guest list."},
   read:[
     {book:"atbs", where:"Chapter 6, “Lists”: “The List Data Type” and “Working with Lists”; Chapter 3, “Loops”: “for Loops and the range() Function” (the `for` part)"},
     {book:"thinkpy", where:"Chapter 9, “Lists”"}
   ]
  },
  /* ===================== LESSON 7 · Dictionaries ===================== */
  {id:"t2u8-l8", title:"Dictionaries", minutes:77,
   hook:{q:"`ages = {\"Ana\": 30, \"Kenji\": 25}`. What does `print(ages[\"Kenji\"])` show?", options:["25","Kenji","1, because Kenji is the second item","An error, because there’s no item 25"], answer:0, reveal:"It shows 25. Curly braces make a **dictionary**: pairs of a name (the key) and a value. Square brackets with a key look up its value, just as you look up a word in a paper dictionary to find its meaning. This lesson covers dictionaries and the small programs they make easy."},
   goals:[
     "Store labeled data in a dictionary, and look values up by key",
     "Add and change pairs, and avoid KeyErrors with `in` and `get()`",
     "Loop over a dictionary with `.items()`",
     "Read and write statements that continue over several lines, and build a grocery total and a word counter"
   ],
   learn:[
    {h:"Look things up by name", body:[
      {lead:"A list finds things by position. A dictionary finds things by name: the price of tea, or the phone number for Dmitri."},
      "**Time for this lesson:** about 12 minutes of reading and about 65 minutes of practice. The practice includes the Your turn tasks, the Lab challenge, the Try questions, the check questions and the two Apply projects at the end (about 30 minutes). Everything **works on a phone**.",
      "A **[[py-dict|dictionary]]** (in Python, a `dict`) holds pairs. Each pair has a **key**, the name you look up, and a **value**, what you find. Write it in curly braces, with a colon between each key and its value, and commas between the pairs:",
      {code:['stock = {"eggs": 12, "rice": 3}','print(stock["eggs"])','stock["tea"] = 5','stock["rice"] = stock["rice"] - 1','print(stock)'].join("\n"), lang:"py", label:"A small stock list", pylab:"pl-hello"},
      {ex:"12\n{'eggs': 12, 'rice': 2, 'tea': 5}", label:"What it prints", mono:true},
      {ol:[
        "`stock = {\"eggs\": 12, \"rice\": 3}` makes a dictionary with two pairs. \"eggs\" is a key, and 12 is its value.",
        "`stock[\"eggs\"]` looks up the value for the key \"eggs\": 12. The key goes in **square** brackets, like an index.",
        "`stock[\"tea\"] = 5` uses a key that isn’t there yet, so it **adds** a new pair.",
        "`stock[\"rice\"] = stock[\"rice\"] - 1` uses a key that exists, so it **replaces** its value: 3 − 1 = 2. Each key appears only once.",
        "`print(stock)` shows the whole dictionary. It keeps the pairs in the order you added them."
      ]},
      {fig:'<svg viewBox="0 0 340 210"><text x="10" y="18">A dictionary: look up by key</text><text class="s" x="76" y="44" text-anchor="middle">key</text><text class="s" x="250" y="44" text-anchor="middle">value</text><rect class="d-rose" x="26" y="54" width="100" height="30" rx="15" stroke-width="1.5"/><text class="mono" x="76" y="74" text-anchor="middle">"eggs"</text><rect class="d-rose" x="26" y="96" width="100" height="30" rx="15" stroke-width="1.5"/><text class="mono" x="76" y="116" text-anchor="middle">"rice"</text><rect class="d-rose" x="26" y="138" width="100" height="30" rx="15" stroke-width="1.5"/><text class="mono" x="76" y="158" text-anchor="middle">"tea"</text><path class="d-ink" d="M126,69 L200,69 M126,111 L200,111 M126,153 L200,153" stroke-width="2"/><path class="d-inkf" d="M200,64 L210,69 L200,74 z M200,106 L210,111 L200,116 z M200,148 L210,153 L200,158 z"/><rect class="d-sage" x="214" y="54" width="72" height="30" rx="4" stroke-width="1.5"/><text class="mono" x="250" y="74" text-anchor="middle">12</text><rect class="d-sage" x="214" y="96" width="72" height="30" rx="4" stroke-width="1.5"/><text class="mono" x="250" y="116" text-anchor="middle">2</text><rect class="d-sage" x="214" y="138" width="72" height="30" rx="4" stroke-width="1.5"/><text class="mono" x="250" y="158" text-anchor="middle">5</text><text class="mono" x="10" y="198">stock["rice"] → 2</text></svg>', alt:"A dictionary named stock drawn as three pairs. The key \"eggs\" has an arrow to the value 12, the key \"rice\" to the value 2, and the key \"tea\" to the value 5. Below: stock[\"rice\"] gives 2.", cap:"Each key points to one value. You find a value by its key, not by its position."},
      {h:"Missing keys: KeyError, in and get()"},
      "Asking for a key that isn’t there, such as `stock[\"milk\"]`, stops the program with `KeyError: 'milk'`. A **KeyError** means “no such key”. There are two safe ways to ask:",
      {code:['stock = {"eggs": 12, "rice": 3}','print("milk" in stock)','print(stock.get("milk", 0))','print(stock.get("eggs", 0))'].join("\n"), lang:"py", label:"Asking safely", pylab:"pl-hello"},
      {ex:"False\n0\n12", label:"What it prints", mono:true},
      {list:[
        "`\"milk\" in stock` asks whether \"milk\" is one of the **keys**. `in` on a dictionary checks keys, not values.",
        "`stock.get(\"milk\", 0)` gives the value for \"milk\" if it exists, and otherwise the default you give, here 0. It never stops with a KeyError."
      ]},
      {h:"Your turn 1 · works on a phone · about 4 minutes"},
      "Type this in the Scratchpad and run it:",
      {code:['phone = {"Dmitri": "555-0101", "Ana": "555-0144"}','phone["Mei"] = "555-0199"','print(phone["Ana"])','print(len(phone))','print(phone.get("Tomás", "unknown"))'].join("\n"), lang:"py", label:"Type this", pylab:"pl-hello"},
      {ex:"555-0144\n3\nunknown", label:"Expected output", mono:true},
      "`len()` counts the pairs: 3, after adding Mei. Now add `print(phone[\"Tomás\"])` at the end. You should see `KeyError`, and Python says `'Tomás'`."
    ]},
    {h:"Looping over a dictionary", body:[
      "A `for` loop over a dictionary gives you its keys, one per round. To get each key **and** its value together, loop over `.items()`:",
      {code:['stock = {"eggs": 12, "rice": 2, "tea": 5}','for item, qty in stock.items():','    print(f"{item}: {qty}")'].join("\n"), lang:"py", label:"Looping over a dictionary", pylab:"pl-hello"},
      {ex:"eggs: 12\nrice: 2\ntea: 5", label:"What it prints", mono:true},
      "This loop has **two** loop variables, with a comma between them. In each round, `.items()` hands over one pair: the first name (`item`) gets the key and the second name (`qty`) gets the value. Round 1: `item` is \"eggs\" and `qty` is 12. You choose both names.",
      "A plain `for item in stock:` gives only the keys: `eggs`, `rice`, `tea`.",
      {h:"Your turn 2 · works on a phone · about 4 minutes"},
      "Type this in the Scratchpad and run it:",
      {code:['scores = {"Ana": 82, "Kenji": 91, "Mei": 77}','for name, score in scores.items():','    if score >= 80:','        print(name, "passed with", score)'].join("\n"), lang:"py", label:"Type this", pylab:"pl-hello"},
      {ex:"Ana passed with 82\nKenji passed with 91", label:"Expected output", mono:true},
      "Mei’s 77 is under 80, so the `if` skips her. Change 80 to 75 and run again: now all three names appear."
    ]},
    {h:"Long lines, and a grocery total", body:[
      "A long dictionary or list doesn’t have to fit on one line. **Inside brackets** (round, square or curly), a statement may continue on the next line. Python knows the statement isn’t finished until the closing bracket. The extra spaces at the start of those continuation lines are free: they only line things up for the reader, and they don’t make a block.",
      {code:['prices = {"eggs": 2.5, "rice": 1.8,','          "tea": 3.0, "milk": 1.2}','print(len(prices))'].join("\n"), lang:"py", label:"One statement on two lines", pylab:"pl-hello"},
      "This prints `4`. Lines 1 and 2 are one statement: the dictionary isn’t closed until the `}` on line 2.",
      "Now a whole program. It uses a dictionary of prices, a list of what is in the basket, a loop, an `if` inside the loop and an f-string:",
      {code:['prices = {"eggs": 2.5, "rice": 1.8,','          "tea": 3.0, "milk": 1.2}','basket = ["eggs", "tea", "milk",','          "eggs", "jam"]','total = 0','for item in basket:','    if item in prices:','        total += prices[item]','    else:','        print(f"No price for {item}")','print(f"Total: {total:.2f}")'].join("\n"), lang:"py", label:"grocery.py", pylab:"pl-hello"},
      {ex:"No price for jam\nTotal: 9.20", label:"What it prints", mono:true},
      {ol:[
        "Lines 1–2 make the price dictionary. Lines 3–4 make the basket list. Both continue inside their brackets.",
        "Line 5 starts the running total at 0.",
        "Line 6 starts the loop: one round for each of the five items in the basket.",
        "Line 7 (4 spaces) asks whether the item is a key in `prices`.",
        "Line 8 (8 spaces) runs only if it is: it adds that item’s price.",
        "Lines 9–10 handle the item with no price, so the program never asks for a missing key.",
        "Line 11 (no spaces) runs once, after the loop. The total is 2.5 + 3.0 + 1.2 + 2.5 = 9.2."
      ]},
      {h:"Your turn 3 · works on a phone · about 6 minutes"},
      "Type `grocery.py` in the Scratchpad (or open it with **Try in Python Lab**) and run it. On a phone, the simplest way is:",
      {ol:[
        "Skip the 10 spaces on lines 2 and 4: start them at the left edge. Python accepts that, because the bracket is still open. The spaces only make it neater.",
        "After `for item in basket:` and after `if item in prices:`, the Lab adds four spaces for you each time.",
        "After line 8, press [[kbd:Enter]] and tap **⌫** once before `else:`.",
        "After line 10, press [[kbd:Enter]] and tap **⌫** twice, so the last line starts at the left edge."
      ]},
      "Check that you see the two expected lines. Then add `\"rice\"` to the end of the basket list and run again. You should see `Total: 11.00`, because 9.20 + 1.80 = 11.00."
    ]},
    {h:"A word counter", body:[
      "Counting words is a classic first data job. This program starts with an **empty** dictionary, `{}`, and adds 1 to a word’s count each time the word appears:",
      {code:['text = "the cat and the hat and the bat"','counts = {}','for word in text.split():','    if word in counts:','        counts[word] += 1','    else:','        counts[word] = 1','print(counts)'].join("\n"), lang:"py", label:"wordcount.py", pylab:"pl-hello"},
      {ex:"{'the': 3, 'cat': 1, 'and': 2, 'hat': 1, 'bat': 1}", label:"What it prints", mono:true},
      "`text.split()` (from Lesson 5) cuts the sentence into a list of words. The first time a word appears, it isn’t a key yet, so the `else` adds it with a count of 1. After that, `counts[word] += 1` adds 1 to its count. Without the `if`, the first `counts[word] += 1` would stop with a KeyError, because there is no count yet to add to.",
      "To count “The” and “the” together, add `.lower()` before `.split()`: `text.lower().split()`. (Punctuation would still stick to words, so “day” and “day.” count separately. Unit 10 deals with messier text.)",
      {lab:"pl-dict", t:"Challenge 12, Count words: count the words in a typed sentence (works on a phone)"}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“`in` on a dictionary checks the values.”** It checks the keys.",
        "**“I can look up `d[0]` for the first pair.”** Dictionaries aren’t looked up by position. `d[0]` looks for a key that equals 0.",
        "**“Adding a pair needs a special method.”** Assigning to a new key, `d[\"tea\"] = 5`, adds it.",
        "**“A key can appear twice.”** Each key appears once. Assigning to an existing key replaces its value.",
        "**“Continuation lines inside brackets make a block.”** Their spaces only line things up. Only a line ending in a colon starts a block."
      ]}
    ]}
   ],
   try:[
    {id:"t2u8-l4-x5", type:"sort", q:"`phone = {\"Dmitri\": \"555-0101\", \"Ana\": \"555-0144\"}`. Which lines run safely, and which stop with an error?", buckets:["Runs fine","Stops with an error"], items:[
      {t:"`print(phone[\"Ana\"])`", b:0, why:"\"Ana\" is a key, so this prints her number."},
      {t:"`print(phone[\"Mei\"])`", b:1, why:"\"Mei\" isn’t a key: `KeyError: 'Mei'`."},
      {t:"`print(phone.get(\"Mei\", \"unknown\"))`", b:0, why:"`get()` returns the default, \"unknown\", instead of stopping with an error."},
      {t:"`phone[\"Mei\"] = \"555-0199\"`", b:0, why:"Assigning to a new key adds the pair. Only reading a missing key is an error."},
      {t:"`print(\"555-0101\" in phone)`", b:0, why:"It runs and prints False: `in` checks keys, and \"555-0101\" is a value."},
      {t:"`print(phone[0])`", b:1, why:"Dictionaries aren’t looked up by position. 0 isn’t a key, so this is a KeyError."}
    ]},
    {id:"t2u8-l8-x1", type:"mcq", q:"`ages = {\"Ana\": 30, \"Kenji\": 25}`. What does this loop print?\n\n`for name in ages:`\n`    print(name)`", options:[
      {t:"`Ana`, then `Kenji`", ok:true, why:"Right. A plain `for` loop over a dictionary gives its keys, in the order they were added."},
      {t:"`30`, then `25`", why:"Those are the values. A plain loop gives the keys; use `.items()` to get the values too."},
      {t:"`Ana 30`, then `Kenji 25`", why:"That needs `for name, age in ages.items():` and `print(name, age)`."},
      {t:"`0`, then `1`", why:"Dictionaries don’t use positions. The loop gives the keys."}
    ]},
    {id:"t2u8-l8-x2", type:"number", q:"What does this program print? Work it out on paper, then check in the Scratchpad.\n\n`prices = {\"tea\": 3.0, \"jam\": 2.5}`\n`basket = [\"tea\", \"jam\", \"tea\", \"bread\"]`\n`total = 0`\n`for item in basket:`\n`    if item in prices:`\n`        total += prices[item]`\n`print(total)`", answer:8.5, tol:0.001, unit:"", why:"Tea 3.0, jam 2.5, tea 3.0 again: 3.0 + 2.5 + 3.0 = **8.5**. \"bread\" isn’t a key in `prices`, so the `if` skips it.", wrongs:[
      {v:5.5, tol:0.001, why:"That counts tea only once. The loop runs once for each item in the basket, and tea is in it twice."},
      {v:11.5, tol:0.001, why:"Bread has no price, so nothing is added for it. Did you add 3.0 for bread?"}
    ]},
      {id:"t2u8-l4-x8", type:"explain", q:"A shop keeps its prices in Python. Explain why a dictionary suits looking up “the price of tea” better than a list, and how to avoid a KeyError when an item is missing.", hint:"A list finds things by position. What does a dictionary find things by?", model:"A list finds things by position, counting from 0, so to get the price of tea you would need to know or search for tea’s place in the list. A dictionary stores pairs of keys and values, such as `prices = {\"tea\": 2.5, \"rice\": 3}`, so `prices[\"tea\"]` looks the price up directly by name, and each key appears only once. Asking for a key that isn’t there, such as `prices[\"milk\"]`, stops the program with a KeyError. Check first with `\"milk\" in prices`, which checks the keys, or use `prices.get(\"milk\", 0)`, which gives a default instead of an error.", points:["Says a list finds items by position (index)", "Says a dictionary looks values up by key (name)", "Says a missing key causes a KeyError", "Gives a way to avoid it: `in` or `get()` with a default"]}
   ],
   apply:{intro:"Build two dictionary programs. Both work in the Python Lab on a phone.", tasks:[
     {t:"Your own grocery total (works on a phone, about 15 minutes)", how:["Copy `grocery.py` from this lesson.","Change the prices dictionary to five things you buy, in your own currency. Spread it over two or three lines inside the braces.","Put six items in the basket, including one item twice and one item with no price.","Run it and check the total on paper. Then add a line that also prints how many items had a price (count them in the loop)."], write:"Paste your program and its output."},
     {t:"Count the words in a paragraph (works on a phone, about 15 minutes)", how:["Copy `wordcount.py` and replace the text with a paragraph you like (a recipe, a news paragraph, song lyrics).","Add `.lower()` before `.split()`.","After the loop, print only the words that appear more than once: loop over `counts.items()` with an `if` inside.","Look for words that are counted separately because of punctuation, such as “day” and “day.”."], write:"Which word was most common? What problems did punctuation cause?"}
   ], proof:"A grocery program with your own prices that handles a missing price. A word count of a real paragraph, with the repeated words listed."},
   read:[
     {book:"atbs", where:"Chapter 7, “Dictionaries and Structuring Data”"},
     {book:"thinkpy", where:"Chapter 10, “Dictionaries”"}
   ]
  },
  /* ===================== LESSON 8 · range() and while ===================== */
  {id:"t2u8-l9", title:"Repeating: range() and while", minutes:77,
   hook:{q:"How many lines does this print?\n\n`for n in range(1, 5):`\n`    print(n)`", options:["5","4","6","It never stops"], answer:1, reveal:"Four lines: 1, 2, 3 and 4. `range(1, 5)` starts at 1 and stops **before** 5, the same “up to but not including” rule as slices. Getting this wrong by one is so common that it has a name: an off-by-one error. This lesson covers counting loops with `range()`, and `while` loops that repeat until something changes."},
   goals:[
     "Repeat something a set number of times with `for` and `range()`, in its three forms",
     "Find and fix an off-by-one error",
     "Write a `while` loop that is sure to stop, and stop one that doesn’t",
     "Leave a loop early with `break`"
   ],
   learn:[
    {h:"range(): repeat a set number of times", body:[
      {lead:"To repeat something 10 times, or to count, loop over range()."},
      "**Time for this lesson:** about 12 minutes of reading and about 65 minutes of practice. The practice includes the Your turn tasks, the Lab challenges, the Try questions, the check questions and the two Apply projects at the end (about 25 minutes). Everything **works on a phone**.",
      "`range()` produces a series of whole numbers, one at a time, for a `for` loop. Like a slice, it stops **before** its end number:",
      {table:[
        ["You write","You get","Why"],
        ["`range(5)`","0, 1, 2, 3, 4","One number: start at 0, stop before 5"],
        ["`range(1, 6)`","1, 2, 3, 4, 5","Two numbers: start at 1, stop before 6"],
        ["`range(0, 10, 2)`","0, 2, 4, 6, 8","Three numbers: the third is the step"],
        ["`range(5, 0, -1)`","5, 4, 3, 2, 1","A negative step counts down"]
      ]},
      {code:['for n in range(1, 6):','    print(n, "x 7 =", n * 7)'].join("\n"), lang:"py", label:"A times table", pylab:"pl-hello"},
      {ex:"1 x 7 = 7\n2 x 7 = 14\n3 x 7 = 21\n4 x 7 = 28\n5 x 7 = 35", label:"What it prints", mono:true},
      "In round 1, `n` is 1; in round 2, `n` is 2; and so on up to 5. For a table up to 10, write `range(1, 11)`.",
      "`range()` doesn’t make a list; it hands out the numbers one at a time as the loop asks. To see them all at once, turn it into a list: `print(list(range(5)))` shows `[0, 1, 2, 3, 4]`.",
      {lab:"pl-range", t:"Challenge 9, Times table: print a times table from 1 to 10 with `range()` (works on a phone)"}
    ]},
    {h:"Off-by-one errors", body:[
      "Getting the end number wrong by one is called an **off-by-one error**. When a loop does one round too few or too many, check the stop number first. Remember: the stop number itself is never included.",
      {h:"Your turn 1 · works on a phone · about 4 minutes"},
      "This program should print the numbers 1 to 10, but it has an off-by-one error. Type it in the Scratchpad and run it:",
      {code:['for n in range(1, 10):','    print(n)'].join("\n"), lang:"py", label:"Type this (it has a bug)", pylab:"pl-hello"},
      "It prints 1 to 9 only. Fix the stop number so that 10 is printed too. Expected: ten lines, from `1` to `10`. (The answer: `range(1, 11)`.)",
      "Then try a countdown. Change the first line to `for n in range(5, 0, -1):` and run it. Expected: `5`, `4`, `3`, `2`, `1`, one per line."
    ]},
    {h:"while loops: repeat until something changes", body:[
      "A **[[py-while-loop|while loop]]** repeats **as long as** its condition stays True. Use it when you don’t know in advance how many rounds you need. Say you save 15 a week. How many weeks until you have at least 100?",
      {code:['savings = 0','weeks = 0','while savings < 100:','    savings += 15','    weeks += 1','print(f"{weeks} weeks, {savings} saved")'].join("\n"), lang:"py", label:"Saving 15 a week until reaching 100", pylab:"pl-hello"},
      {ex:"7 weeks, 105 saved", label:"What it prints", mono:true},
      "Python checks the condition **before** each round. Follow it:",
      {table:[
        ["Before round","savings < 100?","After the round"],
        ["1","0 < 100: True","savings 15, weeks 1"],
        ["2","15 < 100: True","savings 30, weeks 2"],
        ["6","75 < 100: True","savings 90, weeks 6"],
        ["7","90 < 100: True","savings 105, weeks 7"],
        ["8","105 < 100: False","The loop ends"]
      ]},
      "(Rounds 3 to 5 are left out of the table: savings goes 45, 60, 75.) When the condition is False, the loop ends and the program continues with the first line after it.",
      {fig:'<svg viewBox="0 0 340 300"><defs><marker id="t2u8a6" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><rect class="d-panel" x="70" y="10" width="200" height="44" rx="6" stroke-width="1.5"/><text class="mono" x="170" y="28" text-anchor="middle">savings = 0</text><text class="mono" x="170" y="46" text-anchor="middle">weeks = 0</text><path class="d-ink" d="M170,54 L170,76" stroke-width="2" marker-end="url(#t2u8a6)"/><rect class="d-gold" x="70" y="80" width="200" height="36" rx="6" stroke-width="2"/><text class="mono" x="170" y="103" text-anchor="middle">savings &lt; 100 ?</text><path class="d-ink" d="M170,116 L170,148" stroke-width="2" marker-end="url(#t2u8a6)"/><text class="s" x="178" y="138">True</text><rect class="d-sage" x="70" y="152" width="200" height="50" rx="6" stroke-width="1.5"/><text class="mono" x="170" y="172" text-anchor="middle">savings += 15</text><text class="mono" x="170" y="192" text-anchor="middle">weeks += 1</text><path class="d-ink" d="M70,177 L34,177 L34,98 L66,98" stroke-width="2" marker-end="url(#t2u8a6)"/><text class="s" x="8" y="144">again</text><path class="d-ink" d="M270,98 L318,98 L318,243 L276,243" stroke-width="2" marker-end="url(#t2u8a6)"/><text class="s" x="276" y="90">False</text><rect class="d-rose" x="70" y="226" width="200" height="34" rx="6" stroke-width="1.5"/><text x="170" y="248" text-anchor="middle">print the result</text><text class="s" x="10" y="286">The test runs again before every round.</text></svg>', alt:"A loop diagram. savings = 0 and weeks = 0 lead to the test savings < 100. If True, an arrow goes down to the body, savings += 15 and weeks += 1, and from there an arrow goes back up to the test again. If False, an arrow goes around to print the result. The note says the test runs again before every round.", cap:"A while loop goes back to its test after every round, and leaves when the test is False."},
      {h:"Your turn 2 · works on a phone · about 4 minutes"},
      "Predict how many rounds this loop runs, and the last number it prints. Then type it in the Scratchpad and check:",
      {code:['n = 1','while n < 20:','    n = n * 2','    print(n)'].join("\n"), lang:"py", label:"Predict, then type this", pylab:"pl-hello"},
      {ex:"2\n4\n8\n16\n32", label:"Expected output", mono:true},
      "Five rounds. Before the fifth round `n` is 16, which is under 20, so the loop runs once more and prints 32. Then `32 < 20` is False, and the loop ends.",
      {lab:"pl-while", t:"Challenge 10, Savings goal: a while loop that stops at the right time (works on a phone)"}
    ]},
    {h:"Infinite loops, and how to stop them", body:[
      "The danger with `while` is an **infinite loop**: a loop that never ends. It happens when nothing inside the loop changes the condition, so it stays True forever. Delete `savings += 15` from the savings program, and `savings` stays 0, so `savings < 100` is always True.",
      "If that happens:",
      {list:[
        "**In the Python Lab:** it stops any program that is still running after 4 seconds, and tells you so.",
        "**In a terminal on a computer:** press [[kbd:Ctrl]] + [[kbd:C]]. Python stops and reports `KeyboardInterrupt`.",
        "**In an editor:** use its Stop button."
      ]},
      "Before you run a `while` loop, ask: “Which line moves this toward the end?” In the savings program it is `savings += 15`. A loop can also count down with `-=`, short for “subtract and keep the result”: `n -= 1` means `n = n - 1`.",
      {code:['n = 3','while n > 0:','    print(n)','    n -= 1','print("Go!")'].join("\n"), lang:"py", label:"Counting down with -=", pylab:"pl-hello"},
      {ex:"3\n2\n1\nGo!", label:"What it prints", mono:true}
    ]},
    {h:"Leaving early with break", body:[
      "Sometimes it is clearer to loop “forever” with `while True:` and leave with **`break`** when something happens. `break` ends the loop at once, and the program continues after it.",
      {code:['while True:','    word = input("A word, or stop: ")','    if word == "stop":','        break','    print(word.upper())','print("Bye!")'].join("\n"), lang:"py", label:"Leaving with break", pylab:"pl-hello"},
      "It shouts back each word in capitals until someone types `stop`, then prints `Bye!`. `while True:` is always True, so the only way out is the `break`.",
      {h:"Your turn 3 · works on a phone · about 4 minutes"},
      "Type the program above in the Scratchpad. In the input box, write three lines: `hi`, then `there`, then `stop`. Press **▶ Run**. You should see:",
      {ex:"A word, or stop: hi\nHI\nA word, or stop: there\nTHERE\nA word, or stop: stop\nBye!", label:"Expected output", mono:true},
      "Now delete the `stop` line from the input box and run again. The Lab stops and says the program asked for more input than you gave it: without `stop`, the loop asked a fourth time. In the Lab, a `while True` loop with `input()` needs a `stop` line in the box."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“`range(1, 5)` includes 5.”** It stops before the end number: 1, 2, 3, 4.",
        "**“`range(5)` starts at 1.”** With one number, it starts at 0: 0, 1, 2, 3, 4.",
        "**“A `while` loop stops by itself.”** Only when its condition becomes False. Something inside must change it.",
        "**“`while` checks the condition after each line.”** It checks only before each round.",
        "**“`break` stops the whole program.”** It ends only the loop. The lines after the loop still run."
      ]}
    ]}
   ],
   try:[
    {id:"t2u8-l9-x1", type:"match", q:"Match each `range()` with the numbers it produces.", pairs:[
      ["`range(3)`","0, 1, 2","With one number, it starts at 0 and stops before 3."],
      ["`range(2, 5)`","2, 3, 4","Start at 2, stop before 5."],
      ["`range(0, 10, 3)`","0, 3, 6, 9","Step 3: 0, 3, 6, 9. The next, 12, is past the stop."],
      ["`range(3, 0, -1)`","3, 2, 1","A negative step counts down, stopping before 0."]
    ]},
    {id:"t2u8-l4-x3", type:"number", q:"What does this print? Work it out first, then run it in the Scratchpad to check.\n\n`total = 0`\n`for n in range(1, 5):`\n`    total += n`\n`print(total)`", answer:10, tol:0, unit:"", why:"`range(1, 5)` gives 1, 2, 3, 4 (stopping before 5). 1 + 2 + 3 + 4 = **10**.", wrongs:[
      {v:15, tol:0, why:"That includes 5. `range(1, 5)` stops before its end number."},
      {v:6, tol:0, why:"That’s 1 + 2 + 3, one round too few. The loop also adds 4."},
      {v:4, tol:0, why:"That’s the number of rounds, not the total. `total += n` adds each number."}
    ]},
    {id:"t2u8-l4-x6", type:"mcq", q:"Hana’s program freezes:\n\n`count = 0`\n`while count < 5:`\n`    print(count)`\n\nWhat’s wrong?", options:[
      {t:"Nothing inside the loop changes `count`", ok:true, why:"Right. `count < 5` stays True forever: this is an infinite loop that prints 0 again and again. Add `count += 1` inside the loop to move `count` toward 5."},
      {t:"`while` should be `for`", why:"A `for` loop would work too (`for count in range(5):`), but the `while` is fine once something updates `count`."},
      {t:"The `print()` line must come after the loop", why:"`print()` inside a loop is fine. The loop never ends because `count` never changes."},
      {t:"The condition should be `count > 5`", why:"That would be False straight away, so the loop wouldn’t run at all."}
    ]},
    {id:"t2u8-l4-x7", type:"number", q:"How many rounds does this loop run? Work it out first, then add `print(n)` inside the loop and run it to check.\n\n`n = 1`\n`while n < 50:`\n`    n = n * 3`", answer:4, tol:0, unit:"rounds", why:"n goes 1 → 3 → 9 → 27 → 81. After the fourth round n is 81, which isn’t under 50, so the loop stops: **4** rounds.", wrongs:[
      {v:3, tol:0, why:"After three rounds n is 27, still under 50, so a fourth round runs."},
      {v:5, tol:0, why:"After the fourth round n is 81; the condition is False, so there’s no fifth round."},
      {v:50, tol:0, why:"50 is the limit for n, not the number of rounds."}
    ]}
   ],
   apply:{intro:"Two short loop programs. Both work in the Python Lab on a phone.", tasks:[
     {t:"A study planner with while (works on a phone, about 15 minutes)", how:["Pick a goal, such as 40 hours of study, and a weekly amount, such as 6 hours.","Write a `while` loop that adds the weekly amount until the goal is reached, counting the weeks.","Print the result with an f-string. For 40 and 6: `7 weeks, 42 hours`.","Before running, point to the line that makes the loop end. Then delete it and run again: the Lab stops the program after 4 seconds. Put the line back."], write:"Paste your program, its output, and what happened without the update line."},
     {t:"Countdown and step sizes (works on a phone, about 10 minutes)", how:["Use `for` and `range()` to print the even numbers from 2 to 20. Expected: ten lines, `2` to `20`.","Use `range()` with a negative step to count down from 10 to 1, then print `Lift off!`.","Check that each loop prints exactly the first and last numbers you wanted. If not, fix the stop number."], write:"Paste both programs and say which stop numbers you used."}
   ], proof:"A `while` loop with a clear ending (and what happened without it). Two `range()` loops with the right first and last numbers."},
   read:[
     {book:"atbs", where:"Chapter 3, “Loops”: “while Loop Statements” and “for Loops and the range() Function”"},
     {book:"thinkpy", where:"Chapter 7, “Iteration and Search”"}
   ]
  },
  /* ===================== LESSON 9 · Functions and modules ===================== */
  {id:"t2u8-l5", title:"Functions and modules", minutes:80,
   hook:{q:"What does this program show?\n\n`def add(a, b):`\n`    print(a + b)`\n\n`total = add(2, 3)`\n`print(total)`", options:["5, then 5","5, then None","Just None","An error"], answer:1, reveal:"It shows 5, then None. The function **prints** the sum, but it never **returns** it, so the call `add(2, 3)` gives back Python’s “nothing” value, `None`, and that’s what `total` refers to. Printing shows a value to a person; returning hands it back to the program. This lesson covers writing your own functions, and borrowing ready-made ones with `import`."},
   goals:[
     "Define a function with `def` and parameters, and call it with arguments",
     "Choose between `return` and `print()`, and explain why a function without `return` gives `None`",
     "Give a parameter a default value, and pass an argument by name",
     "Use `import` to borrow tools from the standard library, such as `math` and `random`"
   ],
   learn:[
    {h:"Functions: name a job, then reuse it", body:[
      {lead:"A function is a named, reusable job: you write the steps once, then run them whenever you call the name."},
      "**Time for this lesson:** about 15 minutes of reading and about 65 minutes of practice. The practice includes the Your turn tasks, the Lab challenge, the Try questions, the check questions and the two Apply projects at the end (about 30 minutes). Everything **works on a phone**.",
      "You have been calling Python’s built-in functions all along: `print()`, `len()`, `round()`. Now you’ll write your own **[[py-function|functions]]** with `def` (short for “define”):",
      {code:['def greet(name):','    print(f"Hello, {name}!")','','greet("Mei")','greet("Dmitri")'].join("\n"), lang:"py", label:"Defining and calling", pylab:"pl-hello"},
      {ex:"Hello, Mei!\nHello, Dmitri!", label:"What it prints", mono:true},
      {ol:[
        "`def greet(name):` creates a function called `greet`. Like `if` and `for`, the line ends with a colon and the body is indented.",
        "Line 2 is the body: the steps the function does.",
        "Line 3 is empty, to separate the function from the rest. Python ignores empty lines.",
        "`greet(\"Mei\")` **calls** the function. \"Mei\" is the **[[py-argument|argument]]**, the value you pass in. Inside the body, the name `name` refers to it. `name` is called a **[[parameter]]**: a placeholder in the definition that receives a value on each call.",
        "`greet(\"Dmitri\")` calls it again, with a different argument."
      ]},
      "**Defining a function doesn’t run it.** Lines 1 and 2 only teach Python the steps. The body runs when the function is called, and again on every call. A function must be defined higher up in the file than the line that calls it, or you get a NameError.",
      "Why bother? A function gives a job a **name**, so code reads like a description of what it does. If the steps change, you fix them in one place. Function names follow the same rules as variables: lowercase snake_case, ideally a verb, such as `greet`, `add_tax` or `count_words`.",
      {h:"Your turn 1 · works on a phone · about 4 minutes"},
      "Type this in the Scratchpad and run it. The Lab indents the body for you after the colon. When the body is done, press [[kbd:Enter]] twice for the empty line, then tap **⌫** once before you type `cheer(\"Blue\")`.",
      {code:['def cheer(team):','    print(f"Go, {team}!")','    print("-----")','','cheer("Blue")','cheer("Gold")'].join("\n"), lang:"py", label:"Type this", pylab:"pl-hello"},
      {ex:"Go, Blue!\n-----\nGo, Gold!\n-----", label:"Expected output", mono:true},
      "Now delete the last two lines (the calls) and run it again. Nothing is printed: the function is defined but never called."
    ]},
    {h:"return versus print()", body:[
      "This is the most important idea in the lesson. A function can do two very different things with a result:",
      {table:[
        ["","`print()` inside a function","`return` from a function"],
        ["What it does","Shows the value on the screen, for a person","Hands the value back to the code that called it"],
        ["Can the program use the value afterward?","No","Yes: store it, add to it, print it, pass it on"],
        ["What the call gives back","`None` (if there’s no `return`)","The returned value"]
      ]},
      {code:['def add_tax(price):','    return price * 1.2','','cost = add_tax(10)','print(cost)','print(add_tax(5) + add_tax(10))'].join("\n"), lang:"py", label:"Returning a value", pylab:"pl-hello"},
      {ex:"12.0\n18.0", label:"What it prints", mono:true},
      "`add_tax(10)` works out 10 × 1.2 and **returns** 12.0, so the call itself is replaced by 12.0, and `cost` refers to it. In the last line, the two calls return 6.0 and 12.0, and Python adds them: 18.0.",
      {fig:'<svg viewBox="0 0 340 330"><defs><marker id="t2u8a7" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><text x="10" y="18">A call: a value in, a value out</text><rect class="d-rose" x="120" y="34" width="100" height="30" rx="6" stroke-width="1.5"/><text class="mono" x="170" y="54" text-anchor="middle">10</text><text class="s" x="230" y="54">argument</text><path class="d-ink" d="M170,64 L170,88" stroke-width="2" marker-end="url(#t2u8a7)"/><rect class="d-gold" x="50" y="92" width="240" height="64" rx="8" stroke-width="2"/><text class="mono" x="170" y="116" text-anchor="middle">add_tax(price)</text><text class="mono" x="170" y="140" text-anchor="middle">return price * 1.2</text><path class="d-ink" d="M170,156 L170,180" stroke-width="2" marker-end="url(#t2u8a7)"/><rect class="d-sage" x="120" y="184" width="100" height="30" rx="6" stroke-width="1.5"/><text class="mono" x="170" y="204" text-anchor="middle">12.0</text><text class="s" x="230" y="204">return value</text><path class="d-ink" d="M170,214 L170,238" stroke-width="2" marker-end="url(#t2u8a7)"/><rect class="d-panel" x="70" y="242" width="200" height="30" rx="6" stroke-width="1.5"/><text class="mono" x="170" y="262" text-anchor="middle">cost = 12.0</text><text class="s" x="10" y="300">print() would only show 12.0 on the screen.</text><text class="s" x="10" y="318">return hands it back, so cost can keep it.</text></svg>', alt:"The argument 10 goes into the function add_tax(price), whose body is return price * 1.2. Out comes the return value 12.0, which goes to cost. The note says print() would only show 12.0 on the screen; return hands it back, so cost can keep it.", cap:"The argument goes in. The return value comes out and can be kept."},
      "A function that only prints is like a calculator that shows the answer on its screen but won’t let you copy it. As a rule, functions that **work something out** should `return` the result, and let the caller decide whether to print it.",
      "Three details:",
      {list:[
        "`return` **ends the function** straight away. Any lines after it in the body don’t run.",
        "A function with no `return`, or one that reaches its end without meeting a `return`, gives back **[[py-none|None]]**. That is why the **Guess first** question at the start of this lesson showed `5`, then `None`: `add()` printed the sum but returned nothing.",
        "The value a function sends back is its **[[py-return|return value]]**."
      ]},
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "Type this in the Scratchpad and run it:",
      {code:['def to_hours(minutes):','    return minutes / 60','','print(to_hours(90))','print(to_hours(30) + to_hours(90))'].join("\n"), lang:"py", label:"Type this", pylab:"pl-hello"},
      {ex:"1.5\n2.0", label:"Expected output", mono:true},
      "Now change `return` to `print` on line 2 and run it again. You should see `1.5`, then `None`, then `0.5` and `1.5`, and then a `TypeError` on the last line: the calls now give `None`, and Python can’t add `None + None`. Change it back to `return`.",
      {lab:"pl-function", t:"Challenge 11, Write a function: return a tip amount. (The first Run shows an IndentationError until the function has a line in its body.) Works on a phone"}
    ]},
    {h:"Default values and named arguments", body:[
      "A parameter can have a **default value**, used when the caller leaves that argument out:",
      {code:['def ticket_total(price, people=1):','    return price * people','','print(ticket_total(8))','print(ticket_total(8, 3))','print(ticket_total(8, people=4))'].join("\n"), lang:"py", label:"A default value", pylab:"pl-hello"},
      {ex:"8\n24\n32", label:"What it prints", mono:true},
      {list:[
        "`people=1` means: if no second argument is given, use 1. So `ticket_total(8)` is 8 × 1.",
        "Arguments are matched to parameters **by position**: in `ticket_total(8, 3)`, 8 goes to `price` and 3 to `people`.",
        "You can also pass an argument **by name**, as in `people=4`. It makes calls easier to read. You saw this in Lesson 6: `sorted(prices, reverse=True)`.",
        "Parameters with defaults come after the ones without."
      ]},
      "Calling with too few arguments is a TypeError that names the problem: `ticket_total()` gives `TypeError: ticket_total() missing 1 required positional argument: 'price'`.",
      "Variables you create **inside** a function are **local**: they exist only while that call runs, and code outside the function can’t see them. That keeps functions independent. To get a value out, return it."
    ]},
    {h:"Borrowing functions: import", body:[
      "Python comes with a large **[[standard-library|standard library]]**: hundreds of ready-made **[[py-module|modules]]**. A module is a file of tools for one area, such as math or random numbers. To use one, **`import`** it at the top of your file, then use its tools with a dot, as in `math.sqrt`:",
      {code:['import math','','print(math.sqrt(81))','print(math.ceil(4.1))','print(math.floor(4.9))'].join("\n"), lang:"py", label:"math", pylab:"pl-hello"},
      {ex:"9.0\n5\n4", label:"What it prints", mono:true},
      "`math.sqrt(81)` is the square root of 81. `ceil` always rounds **up** to a whole number, and `floor` always rounds **down**.",
      {code:['import random','','print(random.randint(1, 6))','print(random.choice(["tea", "juice"]))'].join("\n"), lang:"py", label:"random", pylab:"pl-hello"},
      "This prints a dice roll from 1 to 6 and a random drink, different on each run. Unlike `range()`, `randint(1, 6)` **includes** both ends, so it can give 6. `random.choice()` picks one item from a list. Unit 9 uses `random` to run simulations ({{simulation-random}}).",
      "Without the `import` line, Python doesn’t know the name: `NameError: name 'math' is not defined. Did you forget to import 'math'?`.",
      {warn:"Don’t name your own file after a module you import, such as `random.py` or `math.py`. Python may import **your** file instead of the real module, giving confusing errors like `module 'random' has no attribute 'randint'`. Recent versions add a hint to rename your file."},
      {h:"Your turn 3 · works on a phone · about 4 minutes"},
      "Mei has 50 eggs and boxes that hold 6. How many boxes does she need? Plain division gives 8.33…, but she can’t buy a third of a box, so round **up**. Type this in the Scratchpad:",
      {code:['import math','','print(50 / 6)','print(math.ceil(50 / 6))'].join("\n"), lang:"py", label:"Type this", pylab:"pl-hello"},
      {ex:"8.333333333333334\n9", label:"Expected output", mono:true},
      "Now delete the `import math` line and run again. You should see a `NameError` with the hint `Did you forget to import 'math'?`. Put the line back.",
      "Beyond the standard library are many extra packages that other people publish, installed with a tool called pip. Unit 11 covers them, including how to check that a package is real before installing it."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“`print()` and `return` do the same thing.”** `print()` shows a value to a person; `return` hands it back to the program. A function without `return` gives `None`.",
        "**“Defining a function runs it.”** The body runs only when the function is called.",
        "**“A parameter and an argument are the same thing.”** The parameter is the name in the definition; the argument is the value in the call.",
        "**“`random.randint(1, 6)` can’t give 6.”** Unlike `range()`, `randint` includes both ends.",
        "**“The standard library has to be installed.”** It comes with Python. It only needs `import`."
      ]}
    ]}
   ],
   try:[
    {id:"t2u8-l5-x1", type:"match", q:"`def greet(name, greeting=\"Hello\"):` then the call `greet(\"Ana\")`. Match each part with what it is.", pairs:[
      ["`def`","The keyword that creates a function","`def` starts every function definition."],
      ["`name`","A parameter","Parameters are the placeholder names in the definition."],
      ["`\"Ana\"`","An argument","Arguments are the actual values passed in a call."],
      ["`greeting=\"Hello\"`","A parameter with a default value","It’s used when the call leaves that argument out, as this one does."]
    ]},
    {id:"t2u8-l5-x2", type:"mcq", q:"Lucía writes:\n\n`def double(n):`\n`    print(n * 2)`\n\n`result = double(4) + 1`\n\nWhat happens?", options:[
      {t:"It prints 8, then stops with a TypeError, because `double(4)` gave back `None`", ok:true, why:"Right. The function prints 8 but returns nothing, so the call is `None`, and `None + 1` is `TypeError: unsupported operand type(s) for +: 'NoneType' and 'int'`. Change `print` to `return`."},
      {t:"`result` becomes 9", why:"That would work only if the function **returned** `n * 2`. Printing shows 8 but doesn’t hand it back."},
      {t:"It prints 9", why:"Nothing prints 9. The function prints 8; then adding 1 to `None` fails."},
      {t:"`result` becomes 8", why:"The `+ 1` is attempted on `None`, which is an error, so `result` is never set."}
    ]},
    {id:"t2u8-l5-x3", type:"number", q:"What does this print? Work it out first, then check in the Scratchpad.\n\n`def ticket_total(price, people=1):`\n`    return price * people`\n\n`print(ticket_total(6) + ticket_total(6, 3))`", answer:24, tol:0, unit:"", why:"`ticket_total(6)` uses the default `people=1` and returns 6. `ticket_total(6, 3)` returns 18. 6 + 18 = **24**.", wrongs:[
      {v:18, tol:0, why:"That’s only the second call. The first call returns 6 (with the default of 1 person), and the two are added."},
      {v:36, tol:0, why:"That treats both calls as 3 people. The first call leaves `people` out, so it uses the default, 1."},
      {v:12, tol:0, why:"That treats both calls as 1 person. The second call passes 3 for `people`."}
    ]},
    {id:"t2u8-l5-x6", type:"mcq", q:"Fatima’s script starts with `print(math.sqrt(49))` and stops with `NameError: name 'math' is not defined. Did you forget to import 'math'?` What fixes it?", options:[
      {t:"Add `import math` at the top of the file", ok:true, why:"Right. Modules from the standard library must be imported before you use them. The hint says exactly that."},
      {t:"Install `math` from the internet with pip", why:"`math` comes with Python as part of the standard library; it only needs importing."},
      {t:"Change it to `Math.sqrt(49)`", why:"Names are case-sensitive and the module is `math`, lowercase. The missing piece is the import."},
      {t:"Rename the file to `math.py`", why:"Naming your file like a module can hide the real module. Keep your own file names different."}
    ]},
    {id:"t2u8-l5-x7", type:"mcq", q:"Sione’s program has `import random` and then `random.randint(1, 6)`, but it fails with `module 'random' has no attribute 'randint'`. His file is called `random.py`. What’s going on?", options:[
      {t:"Python imported his own `random.py` instead of the real module; renaming his file fixes it", ok:true, why:"Right. Python looks in the script’s own folder first, so a file called `random.py` there hides the standard one. Rename it (for example `dice.py`)."},
      {t:"`randint` was removed from recent versions of Python", why:"It’s still there. The error comes from importing the wrong file."},
      {t:"He needs `import randint` as well", why:"`randint` is a tool inside the `random` module, not a module of its own. The real problem is his file name."},
      {t:"`randint` only works with `range()`", why:"`randint` takes two numbers and needs no `range()`."}
    ]}
   ],
   apply:{intro:"Write and test your own functions, then borrow from the standard library. Both tasks work in the Python Lab on a phone.", tasks:[
     {t:"Three small functions (works on a phone, about 20 minutes)", how:["Write `def area(width, height):` that **returns** the area of a rectangle. `print(area(3, 4))` should show `12`.","Write `def greeting(name, time=\"morning\"):` that returns a string such as `Good morning, Kenji!`. `print(greeting(\"Kenji\"))` should show that, and `print(greeting(\"Kenji\", time=\"evening\"))` should show `Good evening, Kenji!`.","Write `def average(numbers):` that returns the average, and returns 0 for an empty list (check `if not numbers:` first). `print(average([2, 4, 9]))` should show `5.0`, and `print(average([]))` should show `0`.","Call each one at least twice and print the results."], write:"Paste your functions and their outputs."},
     {t:"Borrow from the standard library (works on a phone, about 10 minutes)", how:["Use `random` to roll two dice 10 times in a `for` loop and print each total. Every total should be between 2 and 12.","Use `math.ceil()` to work out how many buses of 40 seats you need for 130 people. Expected: `4`.","Optional: find one more function for one of these modules on the official page, docs.python.org/3/library. Try it in the Lab."], write:"Paste your code and outputs."}
   ], proof:"Three tested functions that return values (one with a default), and a program that uses `random` and `math`."},
   read:[
     {book:"atbs", where:"Chapter 4, “Functions” (creating functions, arguments and parameters, return values, the None value, named parameters, local and global scopes)"},
     {book:"atbs", where:"Chapter 3, “Loops”: “Importing Modules”"},
     {book:"thinkpy", where:"Chapter 3, “Functions” and Chapter 6, “Return Values”; Chapter 2, section 2.4 “The import statement”"}
   ]
  },
  /* ===================== LESSON 10 · Errors and tracebacks ===================== */
  {id:"t2u8-l10", title:"Errors and tracebacks", minutes:80,
   hook:{q:"A program has five lines. Lines 1 and 2 print text, and line 4 is missing a closing bracket. What happens when you run it?", options:["Lines 1 and 2 print, then an error appears for line 4","Nothing prints; only an error for line 4 appears","An error appears for line 1","Python skips line 4 and prints the rest"], answer:1, reveal:"Nothing prints. A missing bracket is a SyntaxError: the grammar is broken, and Python finds it while **reading** the file, before it runs any line. Other errors, such as a NameError, appear only when Python reaches that line, so earlier lines do print. This lesson shows how to read Python’s error reports calmly, from the bottom up."},
   goals:[
     "Tell errors found while reading the file from errors found while running it",
     "Read a traceback from the bottom up, and find where a bad value came from",
     "Recognize and fix the eight most common errors",
     "Catch an error you expect with `try` and `except`"
   ],
   learn:[
    {h:"Two kinds of error", body:[
      {lead:"Error messages are Python’s way of telling you exactly what it couldn’t do. Read them, and they do half the work of fixing for you."},
      "**Time for this lesson:** about 15 minutes of reading and about 65 minutes of practice. The practice includes the Your turn tasks, the Lab challenges, the Try questions, the check questions and the two Apply projects at the end (about 25 minutes). Everything **works on a phone**.",
      "You caused your first errors in Lesson 1. There are two kinds:",
      {table:[
        ["","Found while reading","Found while running"],
        ["Examples","`SyntaxError`, `IndentationError`","`NameError`, `TypeError`, `KeyError` and others"],
        ["When","Before any line runs","When Python reaches the bad line"],
        ["Earlier lines","Don’t run: nothing is printed","Run normally, and their output appears"]
      ]},
      "Errors that happen while a program runs are called **[[py-exception|exceptions]]**. Each one has a type name that ends in `Error`, and a message. When an exception happens inside a function, Python also shows the chain of calls that led there."
    ]},
    {h:"Reading a traceback, from the bottom up", body:[
      "When an exception stops a program, Python prints a **[[traceback]]**: a report of where it was and what went wrong. It can look alarming, but it is the most helpful thing Python does. Here is a program that works for Amara and fails for Kenji, who has no scores yet:",
      {code:['def average(numbers):','    total = sum(numbers)','    return total / len(numbers)','','def report(name, scores):','    avg = average(scores)','    print(f"{name}: {avg:.1f}")','','report("Amara", [80, 92, 75])','report("Kenji", [])'].join("\n"), lang:"py", label:"scores.py", pylab:"pl-hello"},
      "The first call prints `Amara: 82.3`. The second stops. On a computer, Python shows this traceback:",
      {ex:"Traceback (most recent call last):\n  File \"scores.py\", line 10, in <module>\n    report(\"Kenji\", [])\n    ~~~~~~^^^^^^^^^^^^^\n  File \"scores.py\", line 6, in report\n    avg = average(scores)\n  File \"scores.py\", line 3, in average\n    return total / len(numbers)\n           ~~~~~~^~~~~~~~~~~~~~\nZeroDivisionError: division by zero", label:"What Python shows (the file path is shortened)", mono:true},
      "“Most recent call last” tells you how to read it: the newest, deepest step is at the **bottom**, so start there and read upward.",
      {fig:'<svg viewBox="0 0 340 404"><defs><marker id="t2u8a5" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><text class="s mono" x="44" y="20">Traceback (most recent call last):</text><rect class="d-panel" x="44" y="32" width="286" height="48" rx="6" stroke-width="1.5"/><text class="mono" x="54" y="52">line 10, in &lt;module&gt;</text><text class="mono" x="54" y="70">report("Kenji", [])</text><rect class="d-panel" x="44" y="90" width="286" height="48" rx="6" stroke-width="1.5"/><text class="mono" x="54" y="110">line 6, in report</text><text class="mono" x="54" y="128">avg = average(scores)</text><rect class="d-gold" x="44" y="148" width="286" height="48" rx="6" stroke-width="2"/><text class="mono" x="54" y="168">line 3, in average</text><text class="mono" x="54" y="186">return total / len(numbers)</text><rect class="d-rose" x="44" y="206" width="286" height="48" rx="6" stroke-width="2.5"/><text class="mono" x="54" y="226">ZeroDivisionError:</text><text class="mono" x="54" y="244">division by zero</text><path class="d-ink" d="M20,250 L20,40" stroke-width="2.5" marker-end="url(#t2u8a5)"/><circle class="d-rose" cx="20" cy="230" r="11" stroke-width="1.5"/><text x="20" y="235" text-anchor="middle">1</text><circle class="d-gold" cx="20" cy="172" r="11" stroke-width="1.5"/><text x="20" y="177" text-anchor="middle">2</text><circle class="d-panel" cx="20" cy="114" r="11" stroke-width="1.5"/><text x="20" y="119" text-anchor="middle">3</text><circle class="d-panel" cx="20" cy="56" r="11" stroke-width="1.5"/><text x="20" y="61" text-anchor="middle">4</text><text x="10" y="290">Read upward:</text><text class="s" x="10" y="312">1  What went wrong: the error type and message.</text><text class="s" x="10" y="332">2  The line that failed, deepest in the calls.</text><text class="s" x="10" y="352">3  The line that called that function.</text><text class="s" x="10" y="372">4  Where it all started, in the main program.</text><text class="s" x="10" y="396">Fix the cause, which may be higher up.</text></svg>', alt:"A traceback drawn as four stacked boxes with an arrow pointing upward beside them. Bottom box, numbered 1: ZeroDivisionError: division by zero, what went wrong. Above it, numbered 2: line 3, in average, return total / len(numbers), the line that failed. Above that, numbered 3: line 6, in report, avg = average(scores), the line that called it. Top, numbered 4: line 10, in <module>, report(\"Kenji\", []), where it started in the main program. The note says to fix the cause, which may be higher up.", cap:"Start at the bottom line, then climb: each step up shows who called the step below."},
      {ol:[
        "**The last line** names the error type and gives a message: `ZeroDivisionError: division by zero`. You can’t divide by zero.",
        "**Just above** is the line where it happened: line 3, inside `average`, dividing by `len(numbers)`. The `^` and `~` marks point at the exact part that failed.",
        "**Above that**, who called it: line 6, in `report`.",
        "**At the top**, where it all began: line 10, in the main program (Python calls it `<module>`), calling `report(\"Kenji\", [])`."
      ]},
      "Now think about **why**. The division is where it broke, but the cause is an empty list arriving from line 10. An empty list has length 0. A fix could go in either place: check `if not numbers:` in `average`, or don’t call `report` for someone with no scores. The traceback tells you where to look; you decide what the program should do.",
      {h:"What the Python Lab shows instead"},
      "The Lab shows a shorter report. It gives the error type and the line number in your program, that line of code, then **Python says:** with Python’s message, and an explanation in plain words. The line it names is the deepest one (here, line 3). So climbing upward is up to you: ask where the bad value came from.",
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "Type `scores.py` in the Scratchpad (or open it with **Try in Python Lab**) and run it. You should see `Amara: 82.3`, and then a `ZeroDivisionError` on line 3.",
      "Now fix it. Add these two lines at the start of the `average` body, just under `def average(numbers):`:",
      {code:['    if not numbers:','        return 0'].join("\n"), lang:"py", label:"Add these two lines", pylab:"pl-hello"},
      "On a phone, let the Lab do the spaces: tap just after the colon at the end of line 1, press [[kbd:Enter]] (the Lab adds four spaces), type `if not numbers:`, press [[kbd:Enter]] (now eight spaces), and type `return 0`. Don’t press [[kbd:Enter]] again: the next line, `total = sum(numbers)`, is already there.",
      "Run again. Expected: `Amara: 82.3`, then `Kenji: 0.0`. (An empty list counts as False, so `not numbers` is True for Kenji.)"
    ]},
    {h:"The common errors, and calm fixes", body:[
      "These eight error types cover most of what beginners see. You have met most of them already in this unit:",
      {table:[
        ["Error","Usually means","Calm fix"],
        ["`SyntaxError`","The grammar is broken: missing colon, bracket or quote","Look at that line **and the one before**; Python often notices late"],
        ["`IndentationError`","A block isn’t indented, or indents don’t line up","Four spaces per level, consistently"],
        ["`NameError`","A name Python doesn’t know: a typo, wrong capitals, or used before it was created","Compare spellings; read the “Did you mean” hint"],
        ["`TypeError`","An action on the wrong type of value, such as `\"Age: \" + 30`","Convert (`str()`, `int()`) or use an f-string"],
        ["`ValueError`","The right type with an unusable value, such as `int(\"twelve\")`","Check the input; ask again or explain the format"],
        ["`IndexError`","A list or string position that doesn’t exist","Indexes start at 0; check `len()`"],
        ["`KeyError`","A dictionary key that isn’t there","Check spelling and capitals; use `in` or `get()`"],
        ["`ZeroDivisionError`","Dividing by zero, often an empty list’s `len()`","Check for zero or empty before dividing"]
      ]},
      "Recent Python versions are kind about mistakes: `NameError: name 'mesage' is not defined. Did you mean: 'message'?`. For a misspelled keyword, such as `whille True:`, Python 3.14 and later (including the Python Lab) may add `Did you mean 'while'?`, but older versions say only `invalid syntax`. Either way, look at the line yourself and check each word’s spelling.",
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "Cause three errors on purpose. Type each one-line program in the Scratchpad, run it, and compare the error with the table:",
      {table:[
        ["Type this","You should see"],
        ["`print(\"Total: \" + 5)`","`TypeError`. Python says: `can only concatenate str (not \"int\") to str` (“concatenate” means join)"],
        ["`print(int(\"five\"))`","`ValueError`. Python says: `invalid literal for int() with base 10: 'five'`"],
        ["`print([\"a\", \"b\"][2])`","`IndexError`. Python says: `list index out of range`"]
      ]},
      "Then fix each one: `print(\"Total: \" + str(5))`, `print(int(\"5\"))` and `print([\"a\", \"b\"][1])`. Expected: `Total: 5`, `5` and `b`.",
      {lab:"pl-fix-name", t:"Challenge 24, Fix: NameError: two typos, one error at a time (works on a phone)"},
      {lab:"pl-fix-type", t:"Challenge 23, Fix: text and numbers: two TypeErrors in a ticket calculator (works on a phone)"}
    ]},
    {h:"Catching an error you expect: try and except", body:[
      "Some errors are not bugs but things you **expect**, such as a person typing words where you asked for a number. You can catch them with `try` and `except` instead of letting the program stop:",
      {code:['try:','    guests = int(input("Guests? "))','    print(f"Chairs: {guests + 1}")','except ValueError:','    print("Please type a number.")'].join("\n"), lang:"py", label:"Catching a ValueError", pylab:"pl-hello"},
      {list:[
        "`try:` means “try to run this block”.",
        "If a `ValueError` happens anywhere in the `try` block, Python jumps straight to the `except ValueError:` block instead of stopping.",
        "If no error happens, the `except` block is skipped."
      ]},
      {h:"Your turn 3 · works on a phone · about 4 minutes"},
      "Type the program above in the Scratchpad. Run it twice, with a different line in the input box each time:",
      {table:[
        ["In the input box","Last line of output"],
        ["`12`","`Chairs: 13`"],
        ["`twelve`","`Please type a number.`"]
      ]},
      "Use `except` only for errors you understand and can handle well. Catching every error would hide real bugs and make them much harder to find. Unit 10 goes further with debugging.",
      {key:"Calm routine: read the last line, find your line just above it, look at that line and the one before, fix the first error first, and run again."}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“The top of a traceback is the important part.”** Start at the bottom: the error type, then the line just above it.",
        "**“The error is always on the line Python names.”** That’s where Python noticed. For a SyntaxError, check the line before too; for a runtime error, ask where the bad value came from.",
        "**“If line 5 has an error, lines 1 to 4 always run first.”** Only for errors found while running. A SyntaxError stops everything before any line runs.",
        "**“`except` should catch every error.”** Catch only the error you expect, such as `ValueError`.",
        "**“An error means I’m bad at this.”** Errors are how Python talks to you. Professionals read them all day."
      ]}
    ]}
   ],
   try:[
    {id:"t2u8-l10-x1", type:"sort", q:"Sort each mistake by when Python finds it.", buckets:["While reading: nothing runs","While running: earlier lines run first"], items:[
      {t:"A missing colon after `if score > 50`", b:0, why:"Broken grammar is a SyntaxError, found before any line runs."},
      {t:"A misspelled variable name, `totl` instead of `total`", b:1, why:"The grammar is fine. Python finds the unknown name only when it reaches that line: a NameError."},
      {t:"A missing closing quote", b:0, why:"An unclosed string breaks the grammar: a SyntaxError, found while reading."},
      {t:"Dividing by `len()` of an empty list", b:1, why:"Python can only know the list is empty when the program runs: a ZeroDivisionError."},
      {t:"A line after `else:` that isn’t indented", b:0, why:"An IndentationError is a kind of SyntaxError, found while reading."},
      {t:"`int(\"ten\")`", b:1, why:"The grammar is fine; the value can’t be converted when the line runs: a ValueError."}
    ]},
    {id:"t2u8-l5-x4", type:"order", q:"A traceback ends like this:\n\n`File \"shop.py\", line 12, in <module>`\n`File \"shop.py\", line 7, in checkout`\n`File \"shop.py\", line 3, in price_of`\n`KeyError: 'jam'`\n\nPut the parts in the order you should **read** them.", items:[
      {t:"`KeyError: 'jam'`: what went wrong", why:"Start at the bottom: the error type and message. Someone looked up the key 'jam' and it isn’t there."},
      {t:"Line 3, in `price_of`: where it failed", why:"The last frame is the deepest call, the exact line where the error happened."},
      {t:"Line 7, in `checkout`: who called `price_of`", why:"One step up shows the caller, which may be where the bad item came from."},
      {t:"Line 12, the main program: where it started", why:"The top frame is the beginning of the chain, often useful for seeing which data was used."}
    ]},
    {id:"t2u8-l5-x5", type:"match", q:"Match each line with the error it causes.", pairs:[
      ["`print(\"Total: \" + 5)`","TypeError","You can’t join text and a number with `+`. Use an f-string or `str(5)`."],
      ["`int(\"five\")`","ValueError","`int()` accepts strings, but this one isn’t written as a number."],
      ["`[\"a\", \"b\"][2]`","IndexError","A two-item list has indexes 0 and 1 only."],
      ["`{\"tea\": 3}[\"Tea\"]`","KeyError","Keys are case-sensitive: \"Tea\" isn’t \"tea\"."],
      ["`prnt(\"hi\")`","NameError","Python doesn’t know the name `prnt` and suggests `print`."],
      ["`10 / 0`","ZeroDivisionError","Dividing by zero has no answer."]
    ]},
      {id:"t2u8-l5-x8", type:"explain", q:"A program stops with a traceback whose last line is `KeyError: 'milk'`. Explain how to read the traceback to find the problem, and why the cause may not be on the line Python points to.", hint:"“Most recent call last”: which end do you start from?", model:"A traceback lists the steps Python was taking, “most recent call last”, so I read it from the bottom up. The last line names the error and the message. Here, a dictionary was asked for the key `'milk'`, which isn’t there. Just above is the line where it happened. Further up are the lines that called it, back to the main program. The line Python names is only where it noticed the problem. The cause may be in one of those earlier steps. For example, “milk” may arrive in a shopping list passed in from higher up. I fix the first error, then run again.", points:["Says to read the traceback from the bottom up", "Says the last line gives the error type and message", "Says the line above shows where it happened, and the lines higher up show who called it", "Says the cause can be higher up than where Python noticed it"]}
   ],
   apply:{intro:"Practice reading and fixing errors on purpose. Both tasks work in the Python Lab on a phone; on a computer you’ll also see the full traceback.", tasks:[
     {t:"A traceback scavenger hunt (works on a phone, about 15 minutes)", how:["Start from your fixed `scores.py`. Change the fix so Kenji gets the message `Kenji: no scores yet` instead of `Kenji: 0.0`. (One way: in `report`, check `if not scores:` before calling `average`.)","Then cause, read and fix three different errors on purpose: a KeyError, a NameError and an IndentationError.","For each one, write down the error type, Python’s message and the line number it points to.","On a computer, run the broken `scores.py` in a terminal and find the four parts of the full traceback, from the bottom up."], write:"For each error: the type, the message, the line number, the cause and your fix."},
     {t:"A program that asks again (works on a phone, about 10 minutes)", how:["Write a program that asks for an age with `int(input(\"Age? \"))` inside `try`, and prints `Next year you will be …` with the age plus 1.","In the `except ValueError:` block, print `Please type your age in digits, such as 30.`","Test it with `30` (expected: `Next year you will be 31`) and with `thirty` (expected: the friendly message)."], write:"Paste your program and both test runs."}
   ], proof:"Four errors read and fixed, each with its type, message, line and cause. A program that handles a typed word without crashing."},
   read:[
     {book:"atbs", where:"Chapter 4, “Functions”: “The Call Stack” and “Exception Handling”"},
     {book:"thinkpy", where:"Chapter 3, “Functions”, section 3.7 “Tracebacks”"}
   ]
  }
  ],
  checkpoint:["t2u8-q02","t2u8-q11","t2u8-q14","t2u8-q17","t2u8-q21","t2u8-q25","t2u8-q29","t2u8-q32","t2u8-q37","t2u8-q36","t2u8-q44","t2u8-q40"],
  cpBank:[
    {id:"t2u8-cp01", lesson:"t2u8-l1", level:1, q:"Ama is at the `>>>` prompt of the Python REPL and has finished experimenting. What should she type to leave it?", options:[{t:"`print(\"bye\")`", why:"That just prints a word. The REPL keeps running and shows `>>>` again."}, {t:"`exit()`", ok:true, why:"`exit()` leaves the REPL and takes her back to the terminal’s normal prompt."}, {t:"`python3`", why:"That’s the terminal command that starts Python. Inside the REPL it isn’t Python code."}, {t:"`# exit`", why:"A line starting with `#` is a comment, so Python ignores it."}]},
    {id:"t2u8-cp02", lesson:"t2u8-l1", level:2, q:"Someone Bilal doesn’t know shares `speedup.py` in a group chat, saying it makes laptops faster. What’s the sensible choice?", options:[{t:"Don’t run it until he has read and understood it", ok:true, why:"A script can do anything Bilal can do on his computer, including deleting files. Run only code you trust and understand."}, {t:"Run it in the REPL, where code can’t change files", why:"Python code can change files wherever it runs. The REPL is no safety net."}, {t:"Run it, because Python is designed to be safe", why:"Python is designed to be readable, not harmless. A script runs with all of his permissions."}, {t:"Rename it to `.txt` first, then run it", why:"A new name doesn’t change what the code does. Reading it first is what protects him."}]},
    {id:"t2u8-cp03", lesson:"t2u8-l2", level:2, q:"What does `print(10 - 2 ** 3)` show?", options:[{t:"`512`", why:"That works left to right, as `(10 - 2) ** 3`. But `**` comes before `-`."}, {t:"`4`", why:"That reads `**` as multiplication. `2 ** 3` means 2 × 2 × 2, which is 8."}, {t:"`2.0`", why:"Only `/` turns the answer into a float. Every number here is whole, so the result is an int."}, {t:"`2`", ok:true, why:"`**` is worked out first: `2 ** 3` is 8, and 10 - 8 is 2."}]},
    {id:"t2u8-cp04", lesson:"t2u8-l6", level:3, q:"Leila’s program does `price = float(input(\"Price? \"))`. She types `2,5`, with a comma, the way prices are written in her country. What happens?", options:[{t:"`price` becomes 2.5", why:"Python always uses a dot for decimals. The comma makes the text unreadable as a number."}, {t:"`price` becomes 25, ignoring the comma", why:"Python doesn’t drop the comma. It refuses the whole text."}, {t:"It stops with a ValueError", ok:true, why:"`float()` only understands a dot as the decimal point. Text it can’t read as a number gives `ValueError: could not convert string to float: '2,5'`."}, {t:"It stops with a TypeError", why:"A TypeError means the wrong type, such as text plus a number. Here a string is fine, but its value can’t be converted: a ValueError."}]},
    {id:"t2u8-cp05", lesson:"t2u8-l4", level:1, q:"`menu = [\"green tea\", \"cake\"]`. What does `\"tea\" in menu` give?", options:[{t:"`True`", why:"That’s how `in` works on a string, where any piece of the text counts. On a list, it compares whole items."}, {t:"`False`", ok:true, why:"With a list, `in` checks whether any item **equals** `\"tea\"`. `\"green tea\"` contains it, but isn’t equal to it."}, {t:"`0`", why:"`in` answers yes or no, with `True` or `False`. It doesn’t give a position."}, {t:"An error, because `in` only works with strings", why:"`in` works on lists too: it’s True if any item equals the value."}]},
    {id:"t2u8-cp06", lesson:"t2u8-l7", level:3, q:"`order = \"tea, cake\"`. What does `order.split(\",\")` give?", options:[{t:"`['tea', ' cake']`", ok:true, why:"`split(\",\")` cuts at each comma and keeps everything else, including the space before “cake”. `.strip()` on each piece would remove it."}, {t:"`['tea', 'cake']`", why:"`split(\",\")` cuts only at commas. The space after the comma stays at the start of the second piece."}, {t:"`['tea,', 'cake']`", why:"That’s what `split()` with no argument gives, cutting at spaces. With `\",\"`, the text is cut at the comma, and the comma is removed."}, {t:"`'tea cake'`", why:"`split()` gives back a list of pieces, not one string."}]},
    {id:"t2u8-cp07", lesson:"t2u8-l3", level:3, q:"A quiz has `answer = input(\"7 + 3 = \")` and then `if answer == 10:`. Ken types `10`. Why is he told he’s wrong?", options:[{t:"`==` should be `=` in an `if`", why:"`=` assigns a value, so `if answer = 10:` is a syntax error. `==` is right; the types are different."}, {t:"Python turns his answer into 10.0 first", why:"Nothing is converted. `input()` returns text, which doesn’t equal the number 10."}, {t:"The `if` line needs a space before its colon to work", why:"No space is needed before the colon. The comparison itself gives `False`."}, {t:"`input()` gives the string `\"10\"`, not the number 10", ok:true, why:"`\"10\" == 10` is `False`, because a string never equals a number. Convert with `int(answer)`, or compare with `\"10\"`."}]},
    {id:"t2u8-cp08", lesson:"t2u8-l9", level:2, q:"What does `print(list(range(10, 0, -3)))` show?", options:[{t:"`[10, 7, 4, 1, -2]`", why:"`range` stops before it reaches the stop value, so it never goes past 0."}, {t:"`[10, 7, 4]`", why:"1 is still above the stop value, 0, so it’s included."}, {t:"`[10, 7, 4, 1]`", ok:true, why:"Start at 10 and go down by 3 while the numbers stay above 0. The stop value, 0, is never included."}, {t:"`[]`", why:"A negative step counts down, so going from 10 toward 0 works."}]},
    {id:"t2u8-cp09", lesson:"t2u8-l4", level:2, q:"What does this print?\n\n`count = 0`\n`for ch in \"banana\":`\n`    if ch in \"aeiou\":`\n`        count += 1`\n`print(count)`", options:[{t:"`6`", why:"That counts every letter. The `if` lets only vowels add to `count`."}, {t:"`3`", ok:true, why:"The loop visits each letter in turn. Only the three a’s are in `\"aeiou\"`, so `count` goes up three times."}, {t:"`1`", why:"The loop runs once for each letter, and `count` goes up every time the `if` is true, not once per different vowel."}, {t:"`0`", why:"`in` checks whether each single letter appears in `\"aeiou\"`, and the a’s do."}]},
    {id:"t2u8-cp10", lesson:"t2u8-l5", level:3, q:"`def first_long(words):`\n`    for w in words:`\n`        if len(w) > 4:`\n`            return w`\n\nWhat does `print(first_long([\"tea\", \"jam\", \"fig\"]))` show?", options:[{t:"`None`", ok:true, why:"No word is longer than 4 letters, so the loop ends without reaching `return`. A function that finishes without returning gives back `None`."}, {t:"`fig`", why:"`return w` runs only for a word longer than 4 letters, and none of these is."}, {t:"Nothing at all", why:"`print` always shows something. The function gives back `None`, so `None` is printed."}, {t:"An error, because the function returned nothing", why:"That’s allowed. Without a `return`, a function gives back `None`."}]},
    {id:"t2u8-cp11", lesson:"t2u8-l5", level:2, q:"`def box_volume(w, h, d):` returns `w * h * d`. What happens when the program calls `box_volume(2, 3)`?", options:[{t:"It returns 6, using 1 for the missing `d`", why:"Python never guesses a value. Only a default such as `d=1` would fill the gap."}, {t:"It returns `None`, because `d` is missing", why:"The function body never runs: Python stops at the call with a TypeError."}, {t:"A NameError, because `d` is not defined", why:"Python reports the missing argument at the call, as a TypeError, before the body runs."}, {t:"A TypeError about the missing argument", ok:true, why:"All three parameters are required, because none has a default. Python stops with `TypeError: box_volume() missing 1 required positional argument: 'd'`."}]},
    {id:"t2u8-cp12", lesson:"t2u8-l6", level:1, q:"Lin’s script starts with `DISCOUNT = 0.1`, written in capitals. What does that tell people reading the code?", options:[{t:"Python will refuse any change to it", why:"The capitals are a message to people reading the code, not a rule that Python checks."}, {t:"It’s a special kind of number", why:"`0.1` is an ordinary float. The capitals only say how readers should treat the name."}, {t:"Treat it as a fixed setting; don’t change it", ok:true, why:"All capitals, like `TAX_RATE = 0.2`, is the usual way to say “this is a fixed setting”."}, {t:"It’s a mistake, because every name must be lowercase", why:"Lowercase snake_case is for ordinary variables. All capitals is the usual style for fixed settings."}]}
  ],
  codex:[
   {id:"running-python", title:"Running Python: installing, the REPL and scripts", aka:["python3","py launcher","Python install manager","REPL","IDLE","Thonny","script"], tags:["python","basics","setup"],
    summary:"Python runs through an interpreter: try lines one at a time in the REPL, or save a .py script and run the whole file.",
    levels:{
     starter:[
      "Python is a programming language, and to run it you need a program called the **interpreter**. Think of it as a translator who reads your instructions aloud to the computer.",
      "There are two ways to use it. The **REPL** (you’ll see a `>>>` prompt) answers one line at a time, like a calculator: type `2 + 3`, press Enter, and it shows `5`. A **script** is a saved file ending in `.py`. You run the whole file at once, and it only shows what you ask it to with `print()`.",
      "On a phone, use the Python Lab in this app. On a computer, install Python from python.org (or the Microsoft Store on Windows, or Homebrew on a Mac); Chromebooks and Linux usually have it already. The command to start it is `python3` on Mac, Linux and ChromeOS, and `py` (or `python`) on Windows.",
      {key:"REPL for trying things; scripts for keeping them."}
     ],
     builder:[
      {table:[
        ["Device","Install","Start"],
        ["Windows","Python install manager (python.org or Microsoft Store)","`py` or `python`"],
        ["Mac","python.org installer, or `brew install python`","`python3`"],
        ["ChromeOS","Turn on the Linux development environment","`python3`"],
        ["Linux","Usually preinstalled","`python3`"],
        ["Phone","Nothing: use the Python Lab","Run button"]
      ]},
      "Check the version with `python3 --version` (Windows: `py --version`). Leave the REPL with `exit()` (plain `exit` since Python 3.13).",
      "To run a script, open a [[terminal]] in the folder that holds it and type `python3 hello.py` (Windows: `py hello.py`). Editors do the same when you press Run: **IDLE** comes with python.org’s installers (**Run → Run Module**, F5); **Thonny** is built for beginners and includes its own Python; **VS Code** needs Microsoft’s Python extension.",
      "Differences between REPL and script trip people up. In the REPL, the value of every expression is echoed, and strings are shown with quotes (`'Hello'`). In a script, bare expressions produce no output; use `print()`, which shows strings without quotes.",
      "A new Python version arrives every October (3.14 in 2025, 3.15 in 2026); Python 2 ended in 2020, so ignore tutorials that write `print \"x\"` without brackets.",
      "**Saving scripts.** Write code in a code editor or a plain-text editor, never a word processor: Word and similar apps add formatting and curly quotes that Python can’t read. Keep your scripts in one folder you can find again, such as a `python-practice` folder in Documents, and give files names without spaces, such as `grocery_total.py`."
     ],
     pro:[
      "The reference interpreter is **CPython**, written in C. It compiles your source to bytecode (cached in `__pycache__` folders for imported modules) and runs that on a virtual machine. Other implementations exist; the Python Lab uses **Pyodide**, CPython compiled to WebAssembly so it runs inside a browser. It has no access to your own files or a real terminal: programs read and write files in a temporary folder inside the browser, which goes back to its starting files on every Run or Check, typed answers come from a box filled in before the run, and a program still running after 4 seconds is stopped.",
      "On Windows, the **Python install manager** (from python.org or the Microsoft Store; python.org recommends the Store for most users) installs and updates runtimes and provides the `python`, `py` and `pymanager` commands. Its first launch runs a configuration check, and if no runtime is installed yet, the first `python` or `py` installs the latest one. python.org says the traditional executable installer will stop being released with Python 3.16. Windows also ships “app execution aliases” named `python` and `python3` that open the Microsoft Store if no Python is installed; they’re managed under **Manage app execution aliases** in Settings.",
      "On macOS, `/usr/bin/python3` is an Apple-controlled Python that comes with Xcode or the Command Line Tools (running it first offers to install them); Python’s documentation calls it usually older and incomplete, and warns never to modify or delete it. The python.org installer adds its own `python3` alongside, plus IDLE in Applications. On Debian-based Linux (including ChromeOS’s container), `python` may not exist unless the `python-is-python3` package is installed, and the system Python is used by the operating system itself, so add libraries in a virtual environment (Unit 11) rather than system-wide.",
      "The REPL was rewritten in 3.13 (color, multi-line editing, `exit` without brackets) and 3.14 adds syntax highlighting. `python3 -i script.py` runs a script and then drops into the REPL with its variables available, handy for exploring."
     ]
    },
    related:["py-values-types","py-errors-tracebacks","what-a-shell-is","shell-on-your-device"],
    read:[{book:"atbs", where:"Introduction: “Downloading and Installing Python”, “Starting IDLE”, “The Interactive Shell”"},{book:"thinkpy", where:"Chapter 1, “Programming as a way of thinking”"}],
    sources:[{t:"Python documentation: Using the Python Interpreter", url:"https://docs.python.org/3/tutorial/interpreter.html"},{t:"python.org: Python install manager release notes", url:"https://www.python.org/downloads/release/pymanager-263/"},{t:"Python documentation: Using Python on Windows", url:"https://docs.python.org/3/using/windows.html"}], checked:"2026-11"},

   {id:"py-values-types", title:"Values, types and variables in Python", aka:["int","float","str","bool","None","type()","variable","assignment","snake_case","round","input"], tags:["python","basics","variables"],
    summary:"Every Python value has a type (int, float, str, bool, NoneType); variables are names tied to values with =.",
    levels:{
     starter:[
      "Programs work with **values**: numbers, text, yes-or-no answers. Each value has a **type**: `int` for whole numbers (42), `float` for decimals (3.5), `str` for text in quotes (\"Amara\"), `bool` for `True` or `False`, and `None` for “nothing”.",
      "A **variable** is a name tied to a value, like a luggage label tied to a suitcase. `city = \"Lagos\"` ties the label `city` to the text \"Lagos\". Later, `city = \"Lima\"` moves the label to a new value.",
      "Quotes matter: `42` is a number you can calculate with, but `\"42\"` is text. And whatever someone types into `input()` arrives as text, so convert it with `int()` or `float()` before doing math.",
      {key:"Type decides what you can do with a value; a variable is just a name for it."}
     ],
     builder:[
      {table:[
        ["Operator","Meaning","Example"],
        ["`/`","Division, always a float","`7 / 2` → `3.5`"],
        ["`//`","Floor division","`7 // 2` → `3`"],
        ["`%`","Remainder","`7 % 2` → `1`"],
        ["`**` (as in `2 ** 3`)","Power","`8`"]
      ]},
      "Precedence follows math: powers, then `* / // %`, then `+ -`; brackets first. Mixing int and float gives a float.",
      "Names: letters, digits and underscores, not starting with a digit, case-sensitive, not a keyword. PEP 8 style is `snake_case`; `ALL_CAPS` signals a constant by convention only. Don’t reuse built-in names such as `list`, `sum` or `print`.",
      "**Conversion:** `int(\"30\")` → 30; `int(3.9)` → 3 (truncates); `int(\"3.5\")` and `int(\"thirty\")` raise ValueError; `float(\"3.5\")` → 3.5; `str(30)` → '30'.",
      "**Rounding:** `round(x, n)` rounds halves to the even neighbor (`round(2.5)` is 2, `round(3.5)` is 4), and binary storage means `round(2.675, 2)` is 2.67. For display, an f-string such as `f\"{x:.2f}\"` is usually simplest.",
      "Use `type(x)` to check a value’s type while learning: `print(type(\"42\"))` shows `<class 'str'>`. `None` is the single value of its type, meaning “no value yet” or “nothing returned”; test for it with `if x is None:`. When reading numbers from people, `qty = int(input(\"How many? \"))` converts in one step, but stops with a ValueError if the text isn’t a whole number (Lesson 10 shows how to catch that). And remember that `bool(\"False\")` is True: any non-empty string counts as true."
     ],
     pro:[
      "Python variables are **references**: names bound to objects. Assignment never copies; `b = a` binds a second name to the same object. With immutable values (ints, floats, strings, tuples) this is invisible, because operations create new objects. With mutable ones (lists, dicts) two names can see the same change: after `b = a` and `a.append(4)`, `b` has the 4 too. Use `a.copy()` or `list(a)` when you need a separate list.",
      "Python is **dynamically but strongly typed**: a name can be rebound to any type, but operations don’t silently convert between unrelated types (`\"5\" + 1` is a TypeError, unlike JavaScript). `bool` is a subclass of `int` (`True + True` is 2), a historical quirk.",
      "Ints have **arbitrary precision** (`2 ** 100` and even `10 ** 1000` are exact). Floats are IEEE 754 doubles, so `0.1 + 0.2` is `0.30000000000000004`; compare floats with `math.isclose()`, not `==`. `//` and `%` floor toward minus infinity: `-7 // 2` is -4 and `-7 % 2` is 1. For money that must round in a particular way, the `decimal` module offers exact decimal arithmetic and rounding modes such as `ROUND_HALF_UP`.",
      "`input()` always returns `str` (without the trailing newline); `int()` tolerates surrounding whitespace (`int(\" 42 \")` is 42) and underscores between digits (`int(\"1_000\")`).",
      "`type(x) == int` checks an exact type; `isinstance(x, (int, float))` is the usual check because it also accepts subclasses (including `bool`, which may or may not be what you want)."
     ]
    },
    related:["running-python","py-strings","py-conditionals","js-variables"],
    read:[{book:"atbs", where:"Chapter 1, “Python Basics”"},{book:"thinkpy", where:"Chapter 1, “Programming as a way of thinking” and Chapter 2, “Variables and Statements”"}],
    sources:[{t:"Python documentation: An Informal Introduction to Python", url:"https://docs.python.org/3/tutorial/introduction.html"},{t:"Python documentation: Built-in Functions (round, input, int)", url:"https://docs.python.org/3/library/functions.html"},{t:"Python documentation: Floating-Point Arithmetic: Issues and Limitations", url:"https://docs.python.org/3/tutorial/floatingpoint.html"}], checked:"2026-11"},

   {id:"py-strings", title:"Python strings: f-strings, methods and slices", aka:["str","f-string","upper","lower","strip","split","join","replace","slice","len"], tags:["python","strings","text"],
    summary:"Strings hold text; f-strings drop values into them, methods return changed copies, and indexes and slices pick out characters.",
    levels:{
     starter:[
      "A **string** is text in quotes: `\"Hello\"` or `'Hello'`. You can glue strings with `+`, but the easiest way to mix text and values is an **f-string**: put `f` before the quote and values in curly braces, as in `f\"Hi {name}, you have {count} messages\"`.",
      "Strings come with **methods**, actions you call with a dot: `\"tea\".upper()` gives \"TEA\", `\"  hi \".strip()` removes the spaces at the ends, and `\"a,b\".split(\",\")` cuts the text into a list.",
      "Each character has a position number starting from **0**, so in `\"Python\"` the `P` is number 0 and the `n` is number 5. `len(\"Python\")` is 6.",
      {key:"Strings never change: methods hand you a new string, so keep the result."},
      "Text that people type often has stray spaces or capitals, so tidy it with `.strip()` and `.lower()` before comparing it with anything."
     ],
     builder:[
      {table:[
        ["Tool","Example","Result"],
        ["f-string with format","`f\"{13.5:.2f}\"`","`'13.50'`"],
        ["`strip()` / `lower()`","`\" Yes \".strip().lower()`","`'yes'`"],
        ["`replace()`","`\"2026-11-06\".replace(\"-\", \"/\")`","`'2026/11/06'`"],
        ["`split()` / `join()`","`\"-\".join(\"a b\".split())`","`'a-b'`"],
        ["`in`","`\"cat\" in \"concatenate\"`","`True`"],
        ["Slice","`\"Python\"[1:4]`","`'yth'`"]
      ]},
      "Slices take `[start:stop]`, including `start` and excluding `stop`; leave either out to go to that end; negative numbers count from the end. Slicing never raises an error; plain indexing past the end is an IndexError.",
      "Because strings are **immutable**, `name.upper()` on its own line does nothing useful. Write `name = name.upper()`.",
      "Comparison is case-sensitive and goes by character code, so every capital comes before every lowercase letter. Normalize with `.lower()` (or `.casefold()`, which also handles cases such as German ß) before comparing what people type.",
      "**Quotes and special characters.** To put a quote inside a string, use the other kind outside (`\"It's here\"`) or a backslash escape (`'It\\'s here'`). Inside a string, `\\n` is a line break and `\\t` a tab. Triple quotes let a string run over several lines. `\"-\" * 20` repeats a string, handy for a divider line.","Other useful methods: `startswith()`, `endswith()`, `count()`, `find()` (gives -1 when the text isn’t there), `title()`, and `isdigit()`, which checks that typed text is all digits before you call `int()` (it’s False for `\"-1\"` and `\"3.5\"`, so it suits only whole numbers with no minus sign)."
     ],
     pro:[
      "Python 3 strings are sequences of **Unicode code points**, so `len(\"café\")` is 4 and emoji count as one character in most cases (but some emoji and accented letters are built from several code points). `ord(\"a\")` is 97 and `chr(97)` is 'a'.",
      "f-strings (since 3.6) accept any expression and a format specification after a colon: `{x:.2f}` fixed decimals, `{n:,}` thousands separators, `{s:>10}` right-align in 10 characters, `{x=}` (3.8+) prints the expression and its value for quick debugging. Python 3.12 relaxed the rules so the same quotes can be reused inside the braces. Python 3.14 adds **t-strings** (`t\"…\"`), template strings that keep values separate from text so that, for example, database or HTML code can escape them safely.",
      "`split()` with no argument splits on runs of any whitespace and drops empty pieces; `split(\" \")` splits on single spaces and keeps empty strings between double spaces. `\"\".join(list)` requires every item to be a string; `\", \".join([1, 2])` is a TypeError, so convert with `str()` first.",
      "Joining many pieces with `+` in a loop creates a new string each time; collecting pieces in a list and calling `join()` once is the idiomatic, faster approach for large texts.",
      "Because strings are immutable, even `text += \"!\"` builds a new string and moves the name to it; any other name that referred to the old string still sees the old text."
     ]
    },
    related:["py-values-types","py-conditionals","py-lists"],
    read:[{book:"atbs", where:"Chapter 8, “Strings and Text Editing”"},{book:"thinkpy", where:"Chapter 8, “Strings and Regular Expressions”"}],
    sources:[{t:"Python documentation: Built-in Types, Text Sequence Type (str)", url:"https://docs.python.org/3/library/stdtypes.html#text-sequence-type-str"},{t:"Python documentation: Input and Output (formatted string literals)", url:"https://docs.python.org/3/tutorial/inputoutput.html"}], checked:"2026-11"},

   {id:"py-lists", title:"Python lists", aka:["list","index","append","sorted","sort","len","sum","tuple"], tags:["python","collections","lists"],
    summary:"A list is an ordered, changeable collection in square brackets, indexed from 0.",
    levels:{
     starter:[
      "A **list** keeps several values in order under one name: `basket = [\"eggs\", \"rice\", \"tea\"]`. It’s like a numbered shopping list, except the numbering starts at **0**: `basket[0]` is \"eggs\" and `basket[2]` is \"tea\". `basket[-1]` is always the last item.",
      "Lists can change. `basket.append(\"milk\")` adds an item to the end, and `basket[1] = \"oats\"` replaces one. `len(basket)` tells you how many items there are.",
      "For lists of numbers, `sum()`, `min()` and `max()` do the obvious jobs, and `sum(prices) / len(prices)` gives the average.",
      {key:"Indexes start at 0, so the last index is always one less than the length."},
      "A list can hold any values, and it can grow or shrink while the program runs. Asking for a position past the end, such as `basket[10]` in a three-item list, stops the program with an IndexError."
     ],
     builder:[
      {table:[
        ["Want to…","Write"],
        ["Add to the end","`items.append(x)`"],
        ["Count items","`len(items)`"],
        ["Check membership","`x in items`"],
        ["Get a sorted copy","`sorted(items)` (add `reverse=True` for descending)"],
        ["Sort in place","`items.sort()` (returns `None`)"],
        ["Remove by value","`items.remove(x)` (first match)"],
        ["Take a slice","`items[1:3]`"]
      ]},
      "The classic trap: `items = items.sort()` sets `items` to `None`, because `sort()` changes the list and returns nothing. Use `sorted()` when you want a result.",
      "`items[len(items)]` is always an IndexError. Averages divide by `len()`, so guard against empty lists.",
      "Loop over a list with `for item in items:`. If you also need positions, `for i, item in enumerate(items):` gives both. A **tuple**, `(3, 4)`, is like a list that can’t change, often used for fixed groups such as coordinates or the key–value pairs from `dict.items()`.",
      "Lists inside lists make simple tables: with `rows = [[\"Ana\", 82], [\"Mei\", 91]]`, `rows[1][0]` is \"Mei\". More methods: `items.pop()` removes and returns the last item; `items.insert(0, x)` adds at the front; `items.index(x)` finds a position (ValueError if it isn’t there); `items.count(x)` counts matches. `min()`, `max()`, `sum()` and sorting need items that can be compared or added, so a list mixing numbers and strings fails with a TypeError. `list(\"abc\")` makes `['a', 'b', 'c']`, and `list(range(3))` makes `[0, 1, 2]`."
     ],
     pro:[
      "Lists are **mutable** and hold references. `b = a` makes two names for one list; `a.append(1)` shows up in `b`. Copy with `a.copy()`, `list(a)` or `a[:]` (all shallow: nested lists are still shared; `copy.deepcopy` copies all the way down). A common bug from the same cause: `grid = [[0] * 3] * 3` makes three references to one inner list.",
      "Default arguments are evaluated once, so `def f(items=[]):` shares one list between calls; use `items=None` and create the list inside.",
      "Don’t add or remove items from a list while looping over it; loop over a copy or build a new list. A **list comprehension** does that concisely: `[p * 1.2 for p in prices if p > 1]`.",
      "Performance: indexing, `append()` and `pop()` from the end are fast (constant time on average); `insert(0, x)`, `pop(0)` and `x in items` scan the list, so they slow down as lists grow. For frequent membership checks use a `set`; for queues, `collections.deque`.",
      "`sorted()` and `sort()` are stable and accept `key=`, for example `sorted(names, key=str.lower)` for case-insensitive order.",
      "Slices never raise errors: `items[5:10]` on a short list is just `[]`. Slice assignment (`items[1:3] = [\"x\"]`) replaces a section, and `del items[0]` removes by position. Equality (`==`) compares contents item by item; `is` asks whether two names refer to the very same list."
     ]
    },
    related:["py-loops","py-dicts","py-strings"],
    read:[{book:"atbs", where:"Chapter 6, “Lists”"},{book:"thinkpy", where:"Chapter 9, “Lists” and Chapter 11, “Tuples”"}],
    sources:[{t:"Python documentation: Data Structures (More on Lists)", url:"https://docs.python.org/3/tutorial/datastructures.html"},{t:"Python documentation: Sorting Techniques", url:"https://docs.python.org/3/howto/sorting.html"}], checked:"2026-11"},

   {id:"py-dicts", title:"Python dictionaries", aka:["dict","dictionary","key","value","get","items","KeyError"], tags:["python","collections","dictionaries"],
    summary:"A dictionary stores key–value pairs in curly braces, so you can look values up by name instead of position.",
    levels:{
     starter:[
      "A **dictionary** works like a real dictionary or a phone book: you look something up by its name (the **key**) and get its information (the **value**). `prices = {\"tea\": 3.0, \"cake\": 2.5}` stores two pairs.",
      "`prices[\"tea\"]` gives 3.0. `prices[\"jam\"] = 1.5` adds a new pair, and assigning to an existing key replaces its value. Each key appears only once.",
      "Asking for a key that isn’t there, like `prices[\"milk\"]`, stops the program with a **KeyError**. Check first with `\"milk\" in prices`, or use `prices.get(\"milk\", 0)`, which gives 0 instead of an error.",
      {key:"Lists find things by position; dictionaries find things by key."},
      "Dictionaries suit anything you’d look up by name: prices, stock levels, settings, contact details, or how many times each word appears in a text."
     ],
     builder:[
      {table:[
        ["Want to…","Write"],
        ["Look up (must exist)","`d[key]`"],
        ["Look up with a fallback","`d.get(key, default)`"],
        ["Add or replace","`d[key] = value`"],
        ["Check for a key","`key in d`"],
        ["Loop over pairs","`for k, v in d.items():`"],
        ["Remove a pair","`del d[key]`"]
      ]},
      "Counting is the classic use: start with `counts = {}`; for each word, add 1 if it’s already a key, otherwise set it to 1. With `get()` that’s one line: `counts[w] = counts.get(w, 0) + 1`.",
      "`in`, plain `for` loops and `len()` all work on **keys**. Use `.values()` for values and `.items()` for pairs. Keys are case-sensitive: \"Tea\" and \"tea\" are different.",
      "Since Python 3.7, dictionaries keep the order in which keys were first added. To list counts from biggest to smallest: `sorted(counts.items(), key=lambda pair: pair[1], reverse=True)`.",
      "Dictionaries can hold lists and other dictionaries, which is how real data is often organized: with `member = {\"name\": \"Hana\", \"fees\": [20, 20, 15]}`, `sum(member[\"fees\"])` is 55. A list of such dictionaries, one per person, is a simple table. Keys are usually strings, but numbers and tuples work too. To change a value based on its old value, as in `stock[\"rice\"] -= 1`, the key must already exist, or you get a KeyError. `len(d)` counts the pairs."
     ],
     pro:[
      "Dictionaries are hash tables: lookup, insertion and `in` take roughly constant time however big the dictionary gets, which is why they’re used everywhere (Python itself stores module and object attributes in them).",
      "Keys must be **hashable**: immutable values such as strings, numbers and tuples of those. Lists can’t be keys. Values can be anything, including lists and other dictionaries, which is how JSON data is represented in Python.",
      "Useful tools: `collections.Counter(words)` counts in one step and has `.most_common(n)`; `collections.defaultdict(list)` creates missing values automatically; `d.setdefault(k, [])` does similar for one call; `d1 | d2` (3.9+) merges two dictionaries, with the right side winning.",
      "Don’t add or remove keys while looping over a dictionary (`RuntimeError: dictionary changed size during iteration`); loop over `list(d)` instead. `1` and `1.0` (and `True`) are the same key, because they’re equal and hash equally.",
      "Comprehensions build dictionaries: `{w: len(w) for w in words}`. `dict.fromkeys(names, 0)` starts every count at zero. `d.pop(key, default)` removes and returns a value without a KeyError. The `json` module converts between dictionaries and JSON text (`json.dumps()`, `json.loads()`), which is how Python exchanges data with many web services and saves settings to files. Equality compares contents, not order: `{\"a\": 1, \"b\": 2} == {\"b\": 2, \"a\": 1}` is True."
     ]
    },
    related:["py-lists","py-loops","py-errors-tracebacks"],
    read:[{book:"atbs", where:"Chapter 7, “Dictionaries and Structuring Data”"},{book:"thinkpy", where:"Chapter 10, “Dictionaries”"}],
    sources:[{t:"Python documentation: Data Structures (Dictionaries)", url:"https://docs.python.org/3/tutorial/datastructures.html#dictionaries"},{t:"Python documentation: Built-in Types, Mapping Types (dict)", url:"https://docs.python.org/3/library/stdtypes.html#mapping-types-dict"}], checked:"2026-11"},

   {id:"py-conditionals", title:"Decisions in Python: if, elif, else and indentation", aka:["if","elif","else","comparison","and","or","not","indentation","IndentationError","truthy"], tags:["python","control flow"],
    summary:"if/elif/else runs the first block whose condition is True; indentation marks which lines belong to each block.",
    levels:{
     starter:[
      "Programs make decisions with **if**. Python asks a yes-or-no question, a **condition** such as `age < 12`, and runs the indented lines underneath only if the answer is True.",
      "`elif` (“else if”) adds more questions, checked one by one, and `else` catches everything left over. Python runs only the **first** block whose question is True, then skips the rest.",
      "In Python, **indentation is grammar**. The lines indented under the colon belong to the `if`; the first line back at the left edge is outside it. Use four spaces per level, as editors do automatically.",
      {key:"Colon at the end of the question, indented block underneath, first True wins."},
      "The questions are comparisons such as `==` (equal), `!=` (not equal), `<` and `>=`, and each one gives True or False. Remember: one `=` stores a value; two `==` compare."
     ],
     builder:[
      "Comparisons: `==`, `!=`, `<`, `>`, `<=`, `>=`. One `=` assigns; two compare (`if x = 5:` is a SyntaxError that suggests `==`). `\"5\" == 5` is False: Python doesn’t convert types. Chains such as `0 <= score <= 100` work.",
      "Combine with `and` (both), `or` (at least one) and `not` (flip). Put the most specific `elif` tests first, because the first True branch wins.",
      "Any value can be a condition. **Falsy** values: `False`, `None`, `0`, `0.0`, `\"\"`, and empty lists, tuples and dicts. Everything else is truthy, including `\"0\"`, `\"False\"` and `\" \"`. So `if items:` means “if the list isn’t empty”.",
      {table:[
        ["Message","Fix"],
        ["`expected ':'`","Add the colon to the `if`/`elif`/`else`/`for`/`def` line"],
        ["`expected an indented block`","Indent the body under the colon"],
        ["`unexpected indent`","Remove indentation where no block was opened"],
        ["`unindent does not match any outer indentation level`","Line up with an existing level (4, 8… spaces)"]
      ]},
      "An `if` inside another `if` (nesting) works, but each level adds four spaces; two or three levels deep is usually a sign to combine conditions with `and`, or to move the logic into a function. `in` makes tidy conditions: `if answer in (\"yes\", \"y\"):`. String comparisons are case-sensitive and go by character codes, so `\"apple\" < \"Banana\"` is False; compare `.lower()` versions to sort or match words. Test the boundaries of every band (49, 50, 51) when you write a chain of `elif`s."
     ],
     pro:[
      "`and` and `or` **short-circuit** and return one of their operands, not necessarily a bool: `name or \"guest\"` gives `name` if it’s non-empty, otherwise \"guest\". The right side isn’t evaluated when the left decides the result, so `if items and items[0] > 0:` is safe for empty lists.",
      "Use `is` only for identity checks against singletons: `if x is None:`. Comparing to `True` with `==` is unnecessary (`if done:`).",
      "Python 3.10 added `match` statements (structural pattern matching), which can replace long `elif` chains that compare one value against many patterns, including the shapes of lists and dictionaries.",
      "The conditional expression `label = \"adult\" if age >= 18 else \"child\"` fits a choice into one line; keep it for simple cases.",
      "Indentation rules: tabs and spaces may not be mixed inconsistently (TabError). PEP 8 recommends four spaces and lines of at most 79 characters. Code inside brackets can continue onto the next line without any special character, which is the preferred way to wrap long conditions.",
      "Comparing floats with `==` is fragile: `0.1 + 0.2 == 0.3` is False, so use `math.isclose(a, b)` or compare rounded values. Values that can’t be ordered raise an error: `3 < \"4\"` is `TypeError: '<' not supported between instances of 'int' and 'str'`."
     ]
    },
    related:["py-values-types","py-strings","py-loops","py-errors-tracebacks"],
    read:[{book:"atbs", where:"Chapter 2, “if-else and Flow Control”"},{book:"thinkpy", where:"Chapter 5, “Conditionals and Recursion”"}],
    sources:[{t:"Python documentation: More Control Flow Tools (if statements)", url:"https://docs.python.org/3/tutorial/controlflow.html"},{t:"PEP 8: Style Guide for Python Code", url:"https://peps.python.org/pep-0008/"}], checked:"2026-11"},

   {id:"py-loops", title:"Loops in Python: for, range() and while", aka:["for loop","while loop","range","break","infinite loop","accumulator","off-by-one"], tags:["python","control flow","loops"],
    summary:"for repeats once per item (or per number from range()); while repeats as long as a condition stays True.",
    levels:{
     starter:[
      "Loops repeat work so you don’t have to. A **for loop** runs its indented body once for each item: `for guest in guests:` greets every guest in a list, however many there are.",
      "`range()` makes numbers to loop over. `range(5)` gives 0, 1, 2, 3, 4: five numbers, starting at 0, stopping **before** 5. `range(1, 11)` gives 1 to 10.",
      "A **while loop** repeats as long as a condition is True, such as “while the savings are under 100”. Something inside the loop must change, or it never stops: an **infinite loop**. Press Ctrl+C to stop one in a terminal.",
      {key:"for: once per item. while: until the condition turns False."},
      "Most loops follow one simple shape: set something up before the loop, update it inside, and use the result after."
     ],
     builder:[
      "**Running total (accumulator):** start a variable at 0 before the loop, update it inside, use it after. The same shape counts matches, finds the biggest value or builds a new list.",
      {table:[
        ["`range(...)`","Gives"],
        ["`range(4)`","0, 1, 2, 3"],
        ["`range(2, 6)`","2, 3, 4, 5"],
        ["`range(0, 20, 5)`","0, 5, 10, 15"],
        ["`range(3, 0, -1)`","3, 2, 1"]
      ]},
      "Loop over a dictionary’s pairs with `for key, value in d.items():`, over a string’s characters with `for ch in text:`, and over positions and items together with `enumerate()`.",
      "`break` leaves a loop immediately; `continue` skips to the next round. `while True:` with a `break` is a clear way to write “keep asking until the answer is valid”.",
      "Off-by-one errors come from the stop value: `range(1, 10)` stops at 9. When a loop does one round too many or too few, check the end number first, then whether you used `<` or `<=`.",
      "A classic `while` job is checking what someone typed:",{code:['age = input("Age: ")','while not age.isdigit():','    age = input("Digits only, please: ")','age = int(age)'].join("\n"), lang:"py"},"The loop keeps asking until the answer is all digits, so `int()` can’t fail afterwards. A loop inside another loop (nesting) runs the inner loop completely for each round of the outer one."
     ],
     pro:[
      "A `for` loop works on any **iterable**: lists, strings, dicts, files (line by line), and lazy objects like `range()` that produce values on demand without building a list. `range(1_000_000_000)` costs almost no memory.",
      "Loops can have an `else` clause, which runs only if the loop finished without `break`; handy for search loops, but surprising to many readers, so comment it.",
      "Prefer direct iteration (`for item in items`) over `for i in range(len(items))`. Use `zip(a, b)` to walk two lists in step, and comprehensions for building new lists or dicts.",
      "The Python Lab runs your program away from the page and stops it if it’s still running after 4 seconds, then starts a fresh Python, so an infinite loop there costs nothing. In scripts, a guard such as a maximum number of rounds is cheap insurance when a loop depends on outside data.",
      "Modifying a list while iterating over it skips or repeats items; iterate over a copy or build a new list.",
      "`break` leaves only the innermost loop; to leave nested loops at once, put them in a function and `return`. `enumerate(items, start=1)` numbers items from 1 for display. Loop variables keep their last value after the loop ends, which is occasionally handy and occasionally confusing. For long-running loops, an occasional `print()` of progress shows that the program hasn’t frozen."
     ]
    },
    related:["py-lists","py-dicts","py-conditionals","js-arrays-loops"],
    read:[{book:"atbs", where:"Chapter 3, “Loops”"},{book:"thinkpy", where:"Chapter 7, “Iteration and Search”"}],
    sources:[{t:"Python documentation: More Control Flow Tools (for, range, break)", url:"https://docs.python.org/3/tutorial/controlflow.html"},{t:"Python documentation: The while statement", url:"https://docs.python.org/3/reference/compound_stmts.html#the-while-statement"}], checked:"2026-11"},

   {id:"py-functions", title:"Python functions: def, parameters and return", aka:["def","function","parameter","argument","return","None","default value","keyword argument","scope"], tags:["python","functions"],
    summary:"def creates a named, reusable block; parameters receive arguments, and return hands a value back (or None).",
    levels:{
     starter:[
      "A **function** is a named job you can run again and again. You define it once with `def`, then **call** it by name with brackets:",
      {code:['def greet(name):','    print(f"Hello, {name}!")','','greet("Ana")'].join("\n"), lang:"py"},
      "`name` is a **parameter**, a placeholder; \"Ana\" is the **argument**, the actual value for this call.",
      "The big idea: **`print()` shows a value; `return` hands it back.** A function that returns its answer lets the rest of the program store it, add to it or print it. A function with no `return` gives back `None`, Python’s “nothing”.",
      {key:"Functions that work something out should return the result."},
      "Functions also keep programs tidy: instead of repeating the same five lines in three places, you write them once and call the function three times. If something needs fixing, you fix it once."
     ],
     builder:[
      {code:['def ticket_total(price, people=1):','    return price * people','','print(ticket_total(8))','print(ticket_total(8, people=3))'].join("\n"), lang:"py"},
      "This prints 8 and 24. `people=1` is a **default**; `people=3` is a **keyword (named) argument**. Positional arguments are matched in order; parameters with defaults go last.",
      "`return` ends the function immediately. Every path through a function should reach a `return` if callers expect a value; otherwise some calls give `None`, which later causes `TypeError: unsupported operand type(s) … 'NoneType'`.",
      "Variables created inside a function are **local**: they vanish when the call ends and don’t clash with names elsewhere. Pass data in as arguments and send it out with `return`, rather than reaching for outside variables.",
      "A function must be defined before the line that calls it runs. Calling with too few or too many arguments raises a TypeError that names the missing parameter.",
      "A function can call other functions, and a well-organized program is often a handful of small functions plus a few lines at the bottom that call them. Name functions with verbs (`calculate_total`, `print_receipt`) and keep each to one job. If you find yourself copying and pasting code, that’s usually a function waiting to be written. Test a new function by calling it with values whose answers you already know, including awkward ones such as 0 or an empty list."
     ],
     pro:[
      "Arguments are passed **by object reference**: the parameter is a new name for the caller’s object. Rebinding the parameter doesn’t affect the caller, but mutating a passed list or dict does.",
      "Defaults are evaluated once, when `def` runs. A mutable default (`def add(item, items=[])`) is shared across calls, a famous bug; use `None` and create the list inside.",
      "Return several values as a tuple: `return low, high`, then unpack with `lo, hi = bounds(nums)`.",
      "Docstrings (a string as the first line of the body) document a function and appear in `help()`. Type hints such as `def area(w: float, h: float) -> float:` are not enforced at run time but help editors and checkers.",
      "Scope lookup follows **LEGB**: local, enclosing function, global (module), built-in. Assigning to a name inside a function makes it local for the whole function, which explains `UnboundLocalError` when you read it before assigning. `global` exists but is rarely the right answer.",
      "Small, single-purpose functions that return values are easy to test with `assert` (Unit 11).",
      "Functions are values too: you can store them in variables, put them in lists and pass them to other functions, as in `sorted(names, key=len)`. `lambda` makes a small unnamed function for such cases: `key=lambda pair: pair[1]`."
     ]
    },
    related:["py-errors-tracebacks","py-modules","js-functions"],
    read:[{book:"atbs", where:"Chapter 4, “Functions”"},{book:"thinkpy", where:"Chapter 3, “Functions” and Chapter 6, “Return Values”"}],
    sources:[{t:"Python documentation: More Control Flow Tools (Defining Functions)", url:"https://docs.python.org/3/tutorial/controlflow.html#defining-functions"}], checked:"2026-11"},

   {id:"py-errors-tracebacks", title:"Python errors and tracebacks", aka:["traceback","exception","SyntaxError","IndentationError","NameError","TypeError","ValueError","IndexError","KeyError","ZeroDivisionError","try","except"], tags:["python","errors","debugging"],
    summary:"A traceback lists the calls that led to an error, newest last: read the bottom line first, then climb.",
    levels:{
     starter:[
      "When Python can’t carry on, it stops and prints an error report called a **traceback**. It looks scary but it’s a gift: it says what went wrong and where.",
      "Read it **from the bottom up**. The last line names the error type and explains it, for example `ZeroDivisionError: division by zero`. Just above is the line of your code where it happened. Further up are the lines that led there.",
      "Most beginner errors are small: a missing colon or bracket (SyntaxError), a line not indented (IndentationError), a typo in a name (NameError), or mixing text and numbers (TypeError). Python often adds a hint such as “Did you mean: 'print'?”.",
      {key:"Bottom line first, then your line just above it. Fix the first error, run again."}
     ],
     builder:[
      {table:[
        ["Error","Typical cause"],
        ["SyntaxError","Missing `:` `)` or quote; check the line before too"],
        ["IndentationError","Body not indented, or levels don’t line up"],
        ["NameError","Typo, wrong capitals, missing import, used before assigned"],
        ["TypeError","Wrong kind of value: `\"a\" + 1`, `None + 1`, wrong number of arguments"],
        ["ValueError","Right type, bad value: `int(\"twelve\")`"],
        ["IndexError","Position past the end of a list or string"],
        ["KeyError","Missing dictionary key (case matters)"],
        ["ZeroDivisionError","Dividing by zero, often `len()` of an empty list"]
      ]},
      "A runtime traceback has a frame per call, outermost first, each with file, line number and function name (`<module>` is the main program). Since Python 3.11, `^` and `~` marks point at the exact sub-expression. SyntaxErrors appear before anything runs and have no call frames.",
      "Handle **expected** problems with `try`/`except SpecificError:`, for example asking again when `int(input())` raises ValueError. Never write a bare `except:` that hides every error.",
      "Good habits when stuck: copy the last line of the traceback, minus your own file and variable names, into a search engine, because many people have met the same message. Change one thing at a time and run again, so you know what fixed it. And when an error seems to point at a perfectly good line, look at the line before: an unclosed bracket on line 4 is often reported on line 5."
     ],
     pro:[
      "Exceptions are objects in a class hierarchy: `IndexError` and `KeyError` are both `LookupError`s; nearly everything derives from `Exception`. Catch the narrowest class you can handle, keep the `try` block small, and use `else` (runs if no exception) and `finally` (always runs) to separate concerns.",
      "When an exception is raised while handling another, the traceback shows both, joined by “During handling of the above exception, another exception occurred”; `raise NewError(...) from err` marks the link as deliberate. Python 3.11 added `ExceptionGroup` and notes (`err.add_note()`).",
      "Error messages keep improving: 3.10 added “Did you mean” for names and attributes and better bracket diagnostics; 3.12 added “Did you forget to import”; 3.13 colored tracebacks and warns when your file shadows a standard-library module; 3.14 suggests misspelled keywords (`whille` → `while`). Don’t rely on exact wording in code; match on exception types.",
      "The Python Lab (Pyodide) doesn’t print a full traceback. It reports the exception type, Python’s message, and the line in your program where it happened (the deepest frame in your code), plus a plain-language explanation. To see every frame, run the same code with Python on a computer.",
      "The `traceback` module formats tracebacks yourself (for logs), and `python3 -X dev` turns on extra runtime checks while developing.",
      "`assert condition, \"message\"` raises AssertionError when the condition is False, a cheap way to check your assumptions while developing (Unit 11 uses it for tests)."
     ]
    },
    related:["py-functions","py-conditionals","reading-tracebacks","debugging-strategies","js-errors"],
    read:[{book:"atbs", where:"Chapter 4, “Functions”: “The Call Stack” and “Exception Handling”; Chapter 5, “Debugging”"},{book:"thinkpy", where:"Chapter 3, “Functions”: section 3.7 “Tracebacks”"}],
    sources:[{t:"Python documentation: Errors and Exceptions", url:"https://docs.python.org/3/tutorial/errors.html"},{t:"Python documentation: Built-in Exceptions", url:"https://docs.python.org/3/library/exceptions.html"}], checked:"2026-11"},

   {id:"py-modules", title:"Modules, import and the standard library", aka:["import","module","standard library","math","random","datetime","from import"], tags:["python","modules","standard library"],
    summary:"A module is a file of ready-made tools; import brings it into your program, and Python ships with hundreds in its standard library.",
    levels:{
     starter:[
      "You don’t have to write everything yourself. A **module** is a file of ready-made tools, and Python comes with hundreds of them, called the **standard library**: tools for math, random numbers, dates, files, the internet and much more.",
      "To use a module, write `import` and its name at the top of your program, then use its tools with a dot: `import math` and then `math.sqrt(81)` gives 9.0. `import random` and then `random.randint(1, 6)` rolls a dice.",
      "If you forget the import, Python says something like `NameError: name 'math' is not defined. Did you forget to import 'math'?`.",
      {key:"import first, then module.tool()."},
      "There are modules for so many jobs that experienced programmers usually check the standard library before writing something from scratch."
     ],
     builder:[
      {table:[
        ["Module","Useful tools"],
        ["`math`","`sqrt`, `ceil` (round up), `floor` (round down), `pi`"],
        ["`random`","`randint(a, b)` (both ends included), `choice(list)`, `shuffle(list)`"],
        ["`datetime`","`date.today()`, `date(2027, 6, 14)`, subtracting dates gives days"],
        ["`statistics`","`mean`, `median`"],
        ["`csv`, `pathlib`","Files and folders (Unit 10)"]
      ]},
      "`from datetime import date` imports one name, so you write `date.today()`. `import datetime` then needs `datetime.date.today()`. Avoid `from module import *`, which makes it unclear where names come from.",
      "**Don’t name your files after modules.** A file called `random.py` in your project folder is imported instead of the real module, so `random.randint` “doesn’t exist”. Rename your file.",
      "The official list is the Python Standard Library reference at docs.python.org, with a page per module.",
      "Other handy standard modules: `statistics` (`mean`, `median`, `mode`), `pathlib` and `shutil` for files and folders, `csv` and `json` for data files, `time` (`time.sleep(2)` pauses for two seconds) and `secrets` for passwords. To explore a module in the REPL, `import math` then `dir(math)` lists its names, and `help(math.ceil)` shows the documentation for one function (press q to leave the help screen in a terminal). Put imports at the top of the file, one per line, so readers see at a glance what the program relies on. Importing the same module twice is harmless."
     ],
     pro:[
      "`import` searches `sys.path` in order: the script’s directory first, then the standard library, then installed packages (`site-packages`). That order is why local files can shadow standard modules; Python 3.13 detects this and suggests renaming.",
      "A module runs its top-level code once, on first import, and is cached in `sys.modules`. The idiom `if __name__ == \"__main__\":` lets a file work both as an importable module and as a script.",
      "`random` is **not** for security: use the `secrets` module for passwords and tokens. `datetime` objects can be naive or time-zone-aware; `zoneinfo` (3.9+) supplies time zones. For exact decimal money arithmetic use `decimal`.",
      "Third-party packages from PyPI are installed with pip into a virtual environment (Unit 11). Check names carefully: attackers publish look-alike packages, and AI tools sometimes suggest packages that don’t exist.",
      "Aliases such as `import statistics as st` are fine for long names; well-known conventions (`import numpy as np`) are worth following so others can read your code.",
      "Your own modules work the same way: put functions in `helpers.py` next to your script, write `import helpers`, then call `helpers.some_function()`. `importlib.reload(helpers)` re-runs an edited module during a long REPL session. Old modules are occasionally removed: Python 3.13 removed several outdated ones, such as `cgi`, so check the documentation for your version."
     ]
    },
    related:["py-functions","py-errors-tracebacks","running-python","packages-venv"],
    read:[{book:"atbs", where:"Chapter 3, “Loops”: “Importing Modules”"},{book:"thinkpy", where:"Chapter 2, “Variables and Statements”: section 2.4 “The import statement”"}],
    sources:[{t:"Python documentation: Modules", url:"https://docs.python.org/3/tutorial/modules.html"},{t:"Python documentation: Brief Tour of the Standard Library", url:"https://docs.python.org/3/tutorial/stdlib.html"},{t:"Python documentation: The Python Standard Library", url:"https://docs.python.org/3/library/index.html"}], checked:"2026-11"}
  ],
  terms:[
   {id:"python", term:"Python", def:"A free, general-purpose programming language designed to be easy to read, used for automation, data analysis, science, websites and teaching.", codex:"running-python"},
   {id:"interpreter", term:"Interpreter", def:"The program that reads Python code and carries it out. Installing Python means installing the interpreter and its standard library.", codex:"running-python"},
   {id:"repl", term:"REPL", def:"Read–evaluate–print loop: Python’s interactive mode with the >>> prompt, which runs one line at a time and shows each result.", codex:"running-python"},
   {id:"py-comment", term:"Comment (Python)", def:"A note for humans that Python ignores: everything from # to the end of the line, unless the # is inside quotes.", codex:"running-python"},
   {id:"py-variable", term:"Variable (Python)", def:"A name tied to a value with =, such as price = 4.5. Assigning again moves the name to a new value.", codex:"py-values-types"},
   {id:"integer", term:"Integer (int)", def:"A whole number without a decimal point, such as 42 or -7. Python’s type for them is int.", codex:"py-values-types"},
   {id:"float", term:"Float", def:"A number with a decimal point, such as 3.5 or 2.0. Floats are stored in binary, so some decimals are slightly approximate.", codex:"py-values-types"},
   {id:"py-string", term:"String (Python)", def:"A piece of text in quotes, such as \"Amara\" or '42'. Python’s type for it is str; strings can’t be changed, only replaced.", codex:"py-strings"},
   {id:"py-none", term:"None", def:"Python’s value for “nothing here”. A function that doesn’t return anything gives back None.", codex:"py-values-types"},
   {id:"snake-case", term:"snake_case", def:"Writing names in lowercase with underscores between words, such as ticket_price. It’s the standard style for Python variables and functions.", codex:"py-values-types"},
   {id:"floor-division", term:"Floor division (//)", def:"Division that drops the remainder and rounds down: 7 // 2 is 3. Pair it with % to get the remainder.", codex:"py-values-types"},
   {id:"type-conversion", term:"Type conversion", def:"Turning a value into another type, such as int(\"30\") to make the number 30 from text typed into input().", codex:"py-values-types"},
   {id:"f-string", term:"f-string", def:"A string with f before the opening quote, in which values in curly braces are filled in, such as f\"Total: {total:.2f}\".", codex:"py-strings"},
   {id:"py-method", term:"Method (Python)", def:"A function that belongs to a value and is called with a dot, such as text.upper() or basket.append(\"tea\").", codex:"py-strings"},
   {id:"py-index", term:"Index (Python)", def:"A position number in a string or list, counted from 0. Negative indexes count from the end: -1 is the last item.", codex:"py-lists"},
   {id:"py-slice", term:"Slice", def:"A range of a string or list, written [start:stop]. It includes start and stops before stop: \"Python\"[0:3] is 'Pyt'.", codex:"py-strings"},
   {id:"indentation", term:"Indentation", def:"Spaces at the start of a line. In Python they’re part of the grammar: lines indented under a colon form a block. The standard is four spaces.", codex:"py-conditionals"},
   {id:"py-list", term:"List (Python)", def:"An ordered, changeable collection in square brackets, such as [\"eggs\", \"tea\"]. Items are numbered from 0.", codex:"py-lists"},
   {id:"py-tuple", term:"Tuple", def:"An ordered collection in round brackets, such as (3, 4), that can’t be changed once made. Useful for fixed pairs.", codex:"py-lists"},
   {id:"py-dict", term:"Dictionary (dict)", def:"A collection of key–value pairs in curly braces, such as {\"tea\": 3.0}. You look values up by key, not by position.", codex:"py-dicts"},
   {id:"py-for-loop", term:"for loop (Python)", def:"A loop that runs its indented body once for each item in a list, string, dictionary or range().", codex:"py-loops"},
   {id:"py-while-loop", term:"while loop", def:"A loop that repeats as long as its condition is True. Something inside must change the condition, or it never ends.", codex:"py-loops"},
   {id:"py-function", term:"Function (Python)", def:"A named, reusable block of code, defined with def and run by calling its name with brackets, such as greet(\"Ana\").", codex:"py-functions"},
   {id:"py-argument", term:"Argument", def:"A value you pass into a function when you call it, such as \"Ana\" in greet(\"Ana\"). The function receives it in a parameter.", codex:"py-functions"},
   {id:"py-return", term:"Return value", def:"The value a function hands back to its caller with return. Without return, a Python function gives back None.", codex:"py-functions"},
   {id:"traceback", term:"Traceback", def:"Python’s error report: the chain of calls that led to an error, most recent last, ending with the error type and message. Read it from the bottom up.", codex:"py-errors-tracebacks"},
   {id:"py-exception", term:"Exception", def:"Python’s name for an error that happens while a program runs, such as ValueError or KeyError. Uncaught, it stops the program with a traceback.", codex:"py-errors-tracebacks"},
   {id:"py-module", term:"Module", def:"A file of Python code, usually ready-made tools, that you bring into a program with import, such as math or random.", codex:"py-modules"},
   {id:"standard-library", term:"Standard library", def:"The large collection of modules that comes with Python, such as math, random, datetime and csv, ready to import without installing anything.", codex:"py-modules"}
  ],
  bank:[
   /* ---- Lesson 1 ---- */
   {id:"t2u8-q01", lesson:"t2u8-l1", level:1, q:"What is the Python interpreter?", options:[
     {t:"The program that runs Python code", ok:true, why:"It reads Python code and carries it out. Installing Python means installing the interpreter (plus its standard library). Editors and the Lab hand your code to it."},
     {t:"The window where you type commands, such as Terminal", why:"That’s a terminal. The interpreter is the program that starts when you type `python3` (or `py`) there."},
     {t:"The editor you type code into", why:"Editors such as IDLE or VS Code are where you write code; the interpreter is what runs it."},
     {t:"A paid add-on needed for scripts", why:"Python and its interpreter are free from python.org."}
   ]},
   {id:"t2u8-q02", lesson:"t2u8-l1", level:2, q:"Kenji’s script `calc.py` has two lines: `10 * 3` and then `print(\"done\")`. He runs it. What appears?", options:[
     {t:"Only `done`", ok:true, why:"A script shows only what you `print()`. The first line is worked out (30) and thrown away. `print(10 * 3)` would show 30 as well."},
     {t:"`30`, then `done`", why:"That’s what the REPL would show, line by line. In a script, a bare calculation produces no output."},
     {t:"`10 * 3`, then `done`", why:"The first line has no quotes and no `print()`, so it is neither shown as text nor as a result."},
     {t:"A SyntaxError on line 1", why:"`10 * 3` is valid Python; it just produces no output in a script."}
   ]},
   {id:"t2u8-q03", lesson:"t2u8-l1", level:1, q:"Which command usually starts Python on a Mac or a Chromebook’s Linux terminal?", options:[
     {t:"`python3`", ok:true, why:"On macOS and Linux the command is `python3`; plain `python` often doesn’t exist."},
     {t:"`py`", why:"`py` is the launcher on Windows."},
     {t:"`run python`", why:"There’s no `run` command; you type the interpreter’s name."},
     {t:"`start.py`", why:"That would be a file name, not the command that starts the interpreter."}
   ]},
   {id:"t2u8-q04", lesson:"t2u8-l1", level:2, q:"Hana runs `print(\"Cups:\", 2 * 4, \"each\")`. What does it show?", options:[
     {t:"Cups: 8 each", ok:true, why:"Three arguments: text, a calculation (2 × 4 = 8) and more text. `print()` puts a space between each pair."},
     {t:"Cups: 2 * 4 each", why:"`2 * 4` is outside the quotes, so Python works it out."},
     {t:"Cups:8each", why:"`print()` puts a space between its arguments."},
     {t:"Cups: 24 each", why:"`*` means multiply, so 2 * 4 is 8, not the digits 2 and 4 side by side."}
   ]},
   {id:"t2u8-q05", lesson:"t2u8-l1", level:1, q:"In Python, what does `#` start (outside quotes)?", options:[
     {t:"A comment that runs to the end of the line", ok:true, why:"Python ignores everything from `#` to the end of the line."},
     {t:"A number", why:"Numbers are written with digits; `#` marks a comment."},
     {t:"A heading for the output", why:"Comments never appear in the output."},
     {t:"A block that must be indented", why:"Blocks start after a colon; `#` starts a comment."}
   ]},
   {id:"t2u8-q06", lesson:"t2u8-l1", level:3, q:"Mei’s script prints `Tickets: #1 to #40` correctly, although her line contains `#`. Why wasn’t the rest of the line treated as a comment?", options:[
     {t:"The `#` characters are inside the quotes, so they’re part of the string", ok:true, why:"A `#` only starts a comment outside a string. Inside quotes it’s an ordinary character."},
     {t:"Comments only work at the start of a line", why:"A comment can follow code on the same line; the rule is about quotes."},
     {t:"Python ignores `#` when followed by a digit", why:"Digits don’t matter. Being inside the string is what matters."},
     {t:"Python treats only the first `#` on a line as a comment", why:"If the first `#` started a comment, everything after `Tickets: ` would be skipped, including the closing quote. The rule is about quotes."}
   ]},
   {id:"t2u8-q07", lesson:"t2u8-l1", level:3, q:"Tomás, on Windows, types `python3 --version` and the Microsoft Store opens. What’s the most likely situation?", options:[
     {t:"Python isn’t installed yet", ok:true, why:"Windows has app shortcuts named `python` and `python3` that open the Store when no Python is installed. Install it (for example with the Python install manager), then use `py`."},
     {t:"His computer has a virus", why:"Opening the Store is a normal Windows shortcut for a missing Python."},
     {t:"Python only works on Mac and Linux", why:"Python runs on Windows; the command there is usually `py` or `python`."},
     {t:"`--version` is a typo for `-version`", why:"`--version` is correct. The problem is that no Python is installed."}
   ]},
   {id:"t2u8-q08", lesson:"t2u8-l1", level:3, q:"Priya only has a phone and wants to practice this unit. What’s the best option?", options:[
     {t:"Use the Python Lab in this app", ok:true, why:"The Lab runs a real Python 3.14 interpreter in the page, so nothing needs installing."},
     {t:"She can’t learn Python without a computer", why:"Every exercise here works in the Lab, and the lessons can be read anywhere."},
     {t:"Use the phone’s calculator app, which understands Python", why:"A calculator does arithmetic but can’t read Python code such as `print()`."},
     {t:"Download a `.py` file and tap it", why:"Phones don’t include a Python interpreter, and running files from unknown sources is risky."}
   ]},
   {id:"t2u8-q09", lesson:"t2u8-l1", level:2, q:"Each line below is a whole Python 3 program. Which one runs without an error and shows `Hello`?", options:[
     {t:"`print(\"Hello\")`", ok:true, why:"`print` is lowercase and needs brackets, with the text in quotes. It shows `Hello`."},
     {t:"`print \"Hello\"`", why:"That’s Python 2 style, which ended in 2020. Python 3 needs brackets, so this is a SyntaxError and nothing runs."},
     {t:"`Print(\"Hello\")`, with a capital P", why:"Python is case-sensitive. When this line runs, Python stops with a NameError: `name 'Print' is not defined`."},
     {t:"`print(Hello)`", why:"Without quotes, `Hello` is treated as a variable name. No variable has that name, so when the line runs Python stops with a NameError."}
   ]},
   /* ---- Lesson 2 ---- */
   {id:"t2u8-q10", lesson:"t2u8-l2", level:1, q:"What type is `\"3.5\"`?", options:[
     {t:"str", ok:true, why:"The quotes make it text, whatever characters are inside."},
     {t:"float", why:"`3.5` without quotes would be a float. The quotes make it a string."},
     {t:"int", why:"It isn’t a whole number, and it’s in quotes anyway."},
     {t:"bool", why:"Only `True` and `False` are booleans."}
   ]},
   {id:"t2u8-q11", lesson:"t2u8-l2", level:2, q:"What does `print(17 // 5, 17 % 5)` show?", options:[
     {t:"3 2", ok:true, why:"17 // 5 is 3 (whole fives) and 17 % 5 is 2 (left over): 3 × 5 + 2 = 17."},
     {t:"3.4 2", why:"3.4 is `17 / 5`. `//` drops the remainder."},
     {t:"2 3", why:"The order is swapped: `//` gives the 3, `%` gives the 2."},
     {t:"3 0.4", why:"`%` gives the remainder as a whole amount (2), not a fraction."}
   ]},
   {id:"t2u8-q12", lesson:"t2u8-l2", level:1, q:"What does `6 / 2` give in Python 3?", options:[
     {t:"3.0", ok:true, why:"`/` always gives a float, even when the division is exact."},
     {t:"3", why:"That’s `6 // 2`. Plain `/` gives a float."},
     {t:"\"3\"", why:"Arithmetic gives numbers, not strings."},
     {t:"An error", why:"Dividing 6 by 2 is fine."}
   ]},
   {id:"t2u8-q13", lesson:"t2u8-l2", level:2, q:"Three friends share 10.00. What does `print(round(10 / 3, 2))` show?", options:[
     {t:"3.33", ok:true, why:"10 / 3 is 3.3333…, and `round(…, 2)` keeps two decimal places."},
     {t:"3.3333333333333335", why:"That is `10 / 3` without rounding. The second argument, 2, keeps two decimal places."},
     {t:"3", why:"That would be `round(10 / 3)` with no second argument, or `10 // 3`."},
     {t:"3.34", why:"`round()` doesn’t always round up. The third decimal is 3, so it rounds down to 3.33."}
   ]},
   {id:"t2u8-q14", lesson:"t2u8-l6", level:3, q:"Dmitri’s program does `boxes = input(\"Boxes? \")` and then `print(boxes * 2)`. He types 4. What appears?", options:[
     {t:"`44`, because `boxes` is the text \"4\" and `*` repeats text", ok:true, why:"`input()` always gives back a string. `\"4\" * 2` repeats the text twice. Convert first: `int(boxes) * 2` gives 8."},
     {t:"`8`", why:"Only after converting with `int()`. As written, `boxes` is text."},
     {t:"A TypeError, because you can’t use `*` with text", why:"`*` with text and a whole number repeats the text, as in `\"hi\" * 3`. It’s `+` between text and a number that fails."},
     {t:"`4 4`, with a space", why:"Repeating text adds no spaces: `\"4\" * 2` is `\"44\"`."}
   ]},
   {id:"t2u8-q15", lesson:"t2u8-l6", level:2, q:"What does `int(9.99)` give?", options:[
     {t:"9", ok:true, why:"`int()` drops the decimal part without rounding."},
     {t:"10", why:"That would be `round(9.99)`. `int()` chops off the decimals."},
     {t:"9.99", why:"`int()` always gives a whole number."},
     {t:"A ValueError", why:"Converting a float with `int()` is fine; it’s strings like \"9.99\" that cause ValueError."}
   ]},
   {id:"t2u8-q16", lesson:"t2u8-l6", level:1, q:"Which name follows Python’s usual style for a variable?", options:[
     {t:"`ticket_price`", ok:true, why:"Lowercase words joined by underscores: snake_case, as PEP 8 recommends."},
     {t:"`TicketPrice`", why:"Valid, but capitalized words are the style for class names, not variables."},
     {t:"`ticket-price`", why:"Not allowed: the hyphen is read as a minus sign."},
     {t:"`1ticket`", why:"Not allowed: names can’t start with a digit."}
   ]},
   {id:"t2u8-q17", lesson:"t2u8-l6", level:3, q:"Dmitri runs:\n\n`a = \"tea\"`\n`b = a`\n`b = \"coffee\"`\n`print(a)`\n\nWhat appears?", options:[
     {t:"tea", ok:true, why:"`b = a` ties `b` to the same value as `a`. `b = \"coffee\"` then moves only the label `b`; `a` still refers to \"tea\"."},
     {t:"coffee", why:"Moving the label `b` doesn’t move `a`. They referred to the same value only until `b` was moved."},
     {t:"tea coffee", why:"`print(a)` shows only `a`."},
     {t:"An error, because `a` and `b` are linked", why:"Names aren’t linked to each other. Each one is tied to a value."}
   ]},
   {id:"t2u8-q18", lesson:"t2u8-l6", level:2, q:"`price = 4.5` and `qty = 3`. Amara wants `Total: 13.50`, but `print(f\"Total: {price * qty:.1f}\")` shows `Total: 13.5`. What should she change?", options:[
     {t:"`:.1f` to `:.2f`", ok:true, why:"The number after the dot says how many decimal places to show. `:.2f` shows `13.50`."},
     {t:"Remove the `f` before the quote", why:"Then the braces would be printed as they are: `Total: {price * qty:.1f}`."},
     {t:"Wrap it in `round(price * qty, 2)`", why:"`round(13.5, 2)` is still 13.5: rounding doesn’t add a trailing zero. The format spec `:.2f` does."},
     {t:"Use `+` instead: `\"Total: \" + price * qty`", why:"`+` can’t join text and a float: that’s a TypeError."}
   ]},
   {id:"t2u8-q19", lesson:"t2u8-l6", level:3, q:"Hana writes `str = \"hello\"` near the top of her program. Later, `label = str(5)` fails with `TypeError: 'str' object is not callable`. Why?", options:[
     {t:"Her variable hid Python’s built-in `str()` function", ok:true, why:"After `str = \"hello\"`, the name `str` means that text, which can’t be called with brackets. Choose names like `greeting` instead, then run again."},
     {t:"`str()` can’t turn a number into text", why:"Normally `str(5)` gives `'5'`. The name was taken over by her variable."},
     {t:"Text can’t be stored in a variable called `label`", why:"`label` is a fine name. The problem is the earlier `str = …` line."},
     {t:"She needs `import str`", why:"`str` is built in; nothing needs importing. The variable name is the problem."}
   ]},
   /* ---- Lesson 3 ---- */
   {id:"t2u8-q20", lesson:"t2u8-l3", level:1, q:"Which line **asks whether** `score` equals 10?", options:[
     {t:"`score == 10`", ok:true, why:"Two equals signs compare and give True or False."},
     {t:"`score = 10`", why:"One equals sign assigns: it ties `score` to 10."},
     {t:"`score === 10`", why:"Three equals signs aren’t Python. In Python it’s a SyntaxError."},
     {t:"`score equals 10`", why:"Python has no `equals` word. Comparisons use symbols such as `==`."}
   ]},
   {id:"t2u8-q21", lesson:"t2u8-l3", level:3, q:"A grading program reads:\n\n`if score >= 50:`\n`    grade = \"C\"`\n`elif score >= 65:`\n`    grade = \"B\"`\n`elif score >= 80:`\n`    grade = \"A\"`\n\nWhy does a score of 90 get a C?", options:[
     {t:"The first test, `90 >= 50`, is True", ok:true, why:"The first True test wins, so the later tests never run. Put the highest band first: `>= 80`, then `>= 65`, then `>= 50`."},
     {t:"`elif` only works with `==`, not with `>=`", why:"`elif` works with any condition. The order is the problem."},
     {t:"Python checks the `elif` lines from the bottom up", why:"Python checks from the top down and stops at the first True test."},
     {t:"There’s no `else`", why:"An `else` would only matter if every test were False."}
   ]},
   {id:"t2u8-q22", lesson:"t2u8-l3", level:2, q:"Which message does Python give when the line after `if x > 3:` isn’t indented?", options:[
     {t:"`IndentationError: expected an indented block after 'if' statement`", ok:true, why:"After a colon, Python requires an indented block."},
     {t:"`NameError: name 'if' is not defined`", why:"`if` is a keyword; the problem is the missing indentation."},
     {t:"`SyntaxError: expected ':'`", why:"That’s the message for a missing colon. Here the colon is there; the next line isn’t indented."},
     {t:"No error: indentation is optional", why:"In Python, indentation is part of the grammar."}
   ]},
   {id:"t2u8-q23", lesson:"t2u8-l7", level:2, q:"What does `\"  Hello World \".strip().lower()` give?", options:[
     {t:"`'hello world'`", ok:true, why:"`strip()` removes the outer spaces, then `lower()` makes it lowercase. The inner space stays."},
     {t:"`'helloworld'`", why:"`strip()` only removes spaces at the ends."},
     {t:"`'  hello world '`", why:"`strip()` ran first and removed the outer spaces."},
     {t:"`'HELLO WORLD'`, all in capitals", why:"That’s `upper()`."}
   ]},
   {id:"t2u8-q24", lesson:"t2u8-l7", level:2, q:"`code = \"AB-2026\"`. What is `code[3:]`?", options:[
     {t:"`'2026'`", ok:true, why:"Index 3 is the `2` (A=0, B=1, -=2), and leaving out the stop goes to the end."},
     {t:"`'-2026'`", why:"That’s `code[2:]`. Index 2 is the hyphen."},
     {t:"`'AB-'`", why:"That’s `code[:3]`, the part before cut 3."},
     {t:"`'6'`", why:"That’s `code[-1]`, a single character."}
   ]},
   {id:"t2u8-q25", lesson:"t2u8-l7", level:3, q:"A quiz accepts the answer with `if answer == \"yes\":`. Users who type `Yes` or `yes ` are told they’re wrong. What’s the best fix?", options:[
     {t:"Clean it first: `answer = answer.strip().lower()`", ok:true, why:"`==` checks for an exact match, capitals and spaces included. Cleaning the answer first removes extra spaces and capitals."},
     {t:"Use `=` instead of `==`", why:"`=` assigns; in an `if` it’s a SyntaxError."},
     {t:"Add `elif answer == \"Yes\":`", why:"That covers one variant but misses `YES`, `yes ` and others. Normalizing handles them all."},
     {t:"Use `answer.upper()` on its own line before the `if`", why:"Strings don’t change; that line’s result is thrown away. And the comparison is with lowercase \"yes\"."}
   ]},
   {id:"t2u8-q26", lesson:"t2u8-l3", level:1, q:"Which of these counts as **false** in an `if`?", options:[
     {t:"`\"\"` (an empty string)", ok:true, why:"Empty strings, 0, None and empty collections are falsy."},
     {t:"`\"False\"`", why:"A non-empty string is truthy, whatever it says."},
     {t:"`\" \"` (one space)", why:"A space is a character, so the string isn’t empty: truthy."},
     {t:"`-1`", why:"Only zero is falsy among numbers."}
   ]},
   {id:"t2u8-q27", lesson:"t2u8-l7", level:2, q:"What does `\", \".join([\"tea\", \"cake\", \"jam\"])` give?", options:[
     {t:"`'tea, cake, jam'`", ok:true, why:"`join()` glues the list items together with the string before the dot between them."},
     {t:"`['tea', 'cake', 'jam']`", why:"That’s the list itself. `join()` gives a single string."},
     {t:"`'tea, cake, jam, '`", why:"The glue only goes between items, not after the last."},
     {t:"`'teacakejam'`", why:"That would be `\"\".join(...)`, with empty glue."}
   ]},
   {id:"t2u8-q28", lesson:"t2u8-l3", level:3, q:"Ana’s code is `if is_member and total > 20:`. Which customer gets the discount?", options:[
     {t:"A member spending 25", ok:true, why:"`and` needs both: member (True) and 25 > 20 (True)."},
     {t:"A member spending 20", why:"20 > 20 is False, so `and` gives False."},
     {t:"A non-member spending 50", why:"`is_member` is False, so `and` gives False."},
     {t:"A non-member spending 10", why:"Both parts are False."}
   ]},
   /* ---- Lesson 4 ---- */
   {id:"t2u8-q29", lesson:"t2u8-l4", level:2, q:"`basket = [\"eggs\", \"rice\", \"tea\"]`. After `basket.append(\"milk\")`, what is `basket[3]`?", options:[
     {t:"`'milk'`", ok:true, why:"`append()` adds to the end. The list now has indexes 0 to 3, and index 3 is the new item."},
     {t:"`'tea'`", why:"`'tea'` is at index 2."},
     {t:"An IndexError", why:"Before the append there was no index 3; after it there is."},
     {t:"`'eggs'`", why:"`'eggs'` is index 0."}
   ]},
   {id:"t2u8-q30", lesson:"t2u8-l9", level:1, q:"Which numbers does `range(2, 6)` produce?", options:[
     {t:"2, 3, 4, 5", ok:true, why:"It starts at 2 and stops before 6."},
     {t:"2, 3, 4, 5, 6", why:"The end number is excluded."},
     {t:"3, 4, 5, 6", why:"The start number is included."},
     {t:"0, 1, 2, 3, 4, 5", why:"With two arguments, the first is the start."}
   ]},
   {id:"t2u8-q31", lesson:"t2u8-l8", level:2, q:"`stock = {\"eggs\": 12}`. What does `stock.get(\"rice\", 0)` give?", options:[
     {t:"0", ok:true, why:"\"rice\" isn’t a key, so `get()` gives the default, 0."},
     {t:"A KeyError", why:"`stock[\"rice\"]` would be a KeyError; `get()` returns the default instead."},
     {t:"None", why:"`get()` gives `None` only when you don’t supply a default. Here it’s 0."},
     {t:"12", why:"12 belongs to \"eggs\"."}
   ]},
   {id:"t2u8-q32", lesson:"t2u8-l4", level:3, q:"Tomás averages scores with `sum(scores) / len(scores)`. It works until a new student with no scores arrives, and the program stops. Which error, and what fix?", options:[
     {t:"ZeroDivisionError; check `if scores:` before dividing", ok:true, why:"An empty list has length 0. Checking first lets you print “no scores yet” instead."},
     {t:"IndexError; start counting at 1", why:"No index is used. The division by `len()` of an empty list is the problem."},
     {t:"KeyError; use `get()`", why:"No dictionary is involved here."},
     {t:"TypeError; convert with `int()`", why:"The values are already numbers; it’s dividing by zero."}
   ]},
   {id:"t2u8-q33", lesson:"t2u8-l4", level:2, q:"What does this print?\n\n`count = 0`\n`for word in [\"tea\", \"cake\", \"tart\"]:`\n`    if word[0] == \"t\":`\n`        count += 1`\n`print(count)`", options:[
     {t:"2", ok:true, why:"`word[0]` is the first letter of each word. \"tea\" and \"tart\" start with t; \"cake\" doesn’t."},
     {t:"3", why:"\"cake\" starts with c, so it isn’t counted."},
     {t:"1", why:"Both \"tea\" and \"tart\" match."},
     {t:"0", why:"`count += 1` runs once for each match."}
   ]},
   {id:"t2u8-q34", lesson:"t2u8-l8", level:1, q:"In a dictionary, what does `\"tea\" in prices` check?", options:[
     {t:"Whether \"tea\" is one of the keys", ok:true, why:"`in` on a dictionary looks at the keys."},
     {t:"Whether \"tea\" is one of the values", why:"For values, use `\"tea\" in prices.values()`."},
     {t:"Whether \"tea\" is the first key", why:"`in` looks at every key in the dictionary."},
     {t:"Whether \"tea\" appears in any key or value as part of a word", why:"It checks for a key that equals \"tea\" exactly."}
   ]},
   {id:"t2u8-q35", lesson:"t2u8-l9", level:3, q:"Kenji’s countdown is meant to print 5, 4, 3, 2, 1, but it prints only 5, 4, 3, 2:\n\n`for n in range(5, 1, -1):`\n`    print(n)`\n\nWhat’s the fix?", options:[
     {t:"`range(5, 0, -1)`, because the stop number is never included", ok:true, why:"An off-by-one error. Counting down, the loop stops before the stop number, so to include 1 it must stop at 0."},
     {t:"`range(5, 1, 1)`", why:"A step of +1 can’t go from 5 down to 1, so this prints nothing."},
     {t:"`range(6, 1, -1)`", why:"That prints 6, 5, 4, 3, 2: one extra number at the top, and still no 1."},
     {t:"`range(1, 5)`", why:"That counts up, 1 to 4: the wrong direction, and still one number short."}
   ]},
   {id:"t2u8-q36", lesson:"t2u8-l9", level:2, q:"Which loop is guaranteed to stop?", options:[
     {t:"`n = 10` then `while n > 0:` with `n -= 1` inside", ok:true, why:"n goes down by 1 each round, so `n > 0` becomes False after 10 rounds."},
     {t:"`n = 10` then `while n > 0:` with `n += 1` inside", why:"n grows forever, so `n > 0` is always True."},
     {t:"`n = 10` then `while n > 0:` with only `print(n)` inside", why:"Nothing changes n: an infinite loop."},
     {t:"`while True:` with only `print(\"hi\")` inside", why:"With no `break`, `while True` never ends."}
   ]},
   {id:"t2u8-q37", lesson:"t2u8-l8", level:3, q:"A word counter loops `for w in text.split():` and runs `counts[w] += 1`, with `counts = {}` at the start. It stops on the first word with an error. Which one, and why?", options:[
     {t:"KeyError: the word isn’t a key yet", ok:true, why:"There’s nothing to add 1 to yet: `+= 1` reads the old value first. Check `if w in counts:` (else set it to 1), or write `counts[w] = counts.get(w, 0) + 1`."},
     {t:"IndexError: dictionaries start at 0", why:"Dictionaries use keys, not positions."},
     {t:"TypeError: words can’t be keys", why:"Strings make perfect keys."},
     {t:"NameError: `counts` isn’t defined", why:"It is defined (`counts = {}`); it’s just empty."}
   ]},
   /* ---- Lesson 5 ---- */
   {id:"t2u8-q38", lesson:"t2u8-l5", level:1, q:"What does a Python function return if it has no `return` statement?", options:[
     {t:"`None`", ok:true, why:"Every call gives back a value; without `return`, it’s `None`."},
     {t:"0", why:"Python doesn’t invent a zero; it uses `None` for “nothing”."},
     {t:"Whatever it printed last", why:"Printing shows a value but doesn’t return it."},
     {t:"An error", why:"Functions without `return` are allowed; they simply give `None`."}
   ]},
   {id:"t2u8-q39", lesson:"t2u8-l5", level:2, q:"`def greet(name, word=\"Hi\"):` returns `word + \", \" + name`. What does `print(greet(\"Ana\", word=\"Hello\"))` show?", options:[
     {t:"Hello, Ana", ok:true, why:"The call passes `word` by name, so it replaces the default \"Hi\"."},
     {t:"Hi, Ana", why:"The default is used only when the call leaves `word` out. This call gives it."},
     {t:"Ana, Hello", why:"The function puts `word` first, then a comma and the name."},
     {t:"An error, because `word` already has a default", why:"A parameter with a default can still be given a value, by position or by name."}
   ]},
   {id:"t2u8-q40", lesson:"t2u8-l10", level:3, q:"A traceback has three “File …” lines and ends with `ValueError: invalid literal for int() with base 10: 'ten'`. Where should Mei look first?", options:[
     {t:"The last line, then the “File” line just above it", ok:true, why:"That “File” line is where `int()` was given 'ten'. Read from the bottom: the error message, then the deepest frame, then upwards to see where 'ten' came from."},
     {t:"The very first “File” line, because it happened first", why:"The top frame is where the program started. The failure is at the bottom."},
     {t:"Every line in her program, from the top", why:"The traceback already points to the exact line; start there."},
     {t:"The `Traceback (most recent call last):` heading", why:"That line only announces the report. The useful information starts at the bottom."}
   ]},
   {id:"t2u8-q41", lesson:"t2u8-l10", level:2, q:"Which error does `print(\"Age: \" + 30)` cause?", options:[
     {t:"TypeError", ok:true, why:"`+` can’t join a string and an int. Use `f\"Age: {30}\"` or `str(30)`."},
     {t:"ValueError", why:"ValueError is a right type with a bad value, such as `int(\"ten\")`."},
     {t:"SyntaxError", why:"The grammar is fine; the problem appears when it runs."},
     {t:"NameError", why:"No unknown names are used."}
   ]},
   {id:"t2u8-q42", lesson:"t2u8-l5", level:1, q:"What must come before `random.randint(1, 6)` in a script?", options:[
     {t:"`import random`", ok:true, why:"Standard-library modules are available but must be imported before use."},
     {t:"`install random`", why:"There’s no such statement, and `random` comes with Python."},
     {t:"`def random():`", why:"That would define your own function, hiding the module."},
     {t:"Nothing: `random` is built in", why:"It’s in the standard library, but it still needs `import`."}
   ]},
   {id:"t2u8-q43", lesson:"t2u8-l5", level:2, q:"Which values can `random.randint(1, 6)` return?", options:[
     {t:"Any whole number from 1 to 6, including both 1 and 6", ok:true, why:"Unlike `range()`, `randint` includes both ends."},
     {t:"1 to 5 only", why:"That’s the `range()` rule. `randint` includes 6."},
     {t:"Any number from 1 to 6, including decimals", why:"`randint` gives whole numbers; `random.uniform` gives decimals."},
     {t:"0 to 6", why:"It starts at the first argument, 1."}
   ]},
   {id:"t2u8-q44", lesson:"t2u8-l5", level:3, q:"Fatima writes:\n\n`def total(prices):`\n`    print(\"Adding up\")`\n`    return sum(prices)`\n\n`tax = total([10, 20]) * 0.2`\n`print(tax)`\n\nWhat appears?", options:[
     {t:"`Adding up`, then `6.0`", ok:true, why:"The `print()` inside shows a message, and `return` still hands back 30. 30 × 0.2 = 6.0."},
     {t:"Only `6.0`", why:"The function’s `print()` runs during the call, so `Adding up` appears first."},
     {t:"`Adding up`, then a TypeError", why:"This function does return a value (30), so the multiplication works. It would fail only without the `return`."},
     {t:"`30`, then `6.0`", why:"`return` hands 30 back to the program; it doesn’t show it. Only `Adding up` and the tax are printed."}
   ]},
   {id:"t2u8-q45", lesson:"t2u8-l10", level:3, q:"Oluwaseun’s program asks “How many guests?” and crashes when someone types `twelve`. What’s a kind way to handle it?", options:[
     {t:"Catch `ValueError` with `try`/`except` and explain", ok:true, why:"Wrap the `int(input(...))` in `try`/`except ValueError` and print a friendly message. The ValueError is expected when people type words; catching that specific error lets the program explain the format instead of crashing."},
     {t:"Use `except:` with no error type around the whole program", why:"A bare `except` hides every error, including real bugs. Catch only ValueError."},
     {t:"Use `float()` instead of `int()`", why:"`float(\"twelve\")` is a ValueError too."},
     {t:"Delete the `int()` so it never fails", why:"Then the answer stays a string and any arithmetic with it fails later."}
   ]},
   /* ---- New questions for the split lessons ---- */
   {id:"t2u8-q46", lesson:"t2u8-l2", level:3, q:"Kenji wants 1.5 × 2 and types `print(1,5 * 2)`. What appears?", options:[
     {t:"`1 10`", ok:true, why:"The comma separates two values: 1, and 5 × 2 = 10. `print()` shows both with a space. Decimals need a dot: `print(1.5 * 2)` shows `3.0`."},
     {t:"`3.0`", why:"That needs a dot, `1.5`. With a comma, Python sees two separate numbers."},
     {t:"`1,10`", why:"`print()` separates its values with a space, not a comma."},
     {t:"A SyntaxError", why:"No error appears, which is what makes this slip easy to miss. The comma is valid Python: it separates two values."}
   ]},
   {id:"t2u8-q47", lesson:"t2u8-l2", level:2, q:"What does `print(20 - 4 // 2)` show?", options:[
     {t:"18", ok:true, why:"`//` comes before `-`: 4 // 2 is 2, then 20 − 2 is 18."},
     {t:"8", why:"That works left to right, as `(20 - 4) // 2`. Division-type operators come first unless brackets say otherwise."},
     {t:"18.0", why:"`//` with two whole numbers gives a whole number, so the answer is an int."},
     {t:"10", why:"That divides 20 by 2 and ignores the 4. Python works out `4 // 2` first."}
   ]},
   {id:"t2u8-q48", lesson:"t2u8-l3", level:2, q:"`temp = 25`, then:\n\n`if temp > 25:`\n`    print(\"Hot\")`\n`else:`\n`    print(\"Mild\")`\n\nWhat appears?", options:[
     {t:"Mild", ok:true, why:"`25 > 25` is False: `>` means strictly greater. So the `else` block runs. `temp >= 25` would print Hot."},
     {t:"Hot", why:"That needs `>=`. 25 isn’t greater than 25."},
     {t:"Hot, then Mild", why:"Exactly one of the two blocks runs, never both."},
     {t:"Nothing", why:"With an `else`, one of the blocks always runs."}
   ]},
   {id:"t2u8-q49", lesson:"t2u8-l7", level:2, q:"`name = \"  Lucía  \"` (two spaces on each side). What does `print(len(name.strip()))` show?", options:[
     {t:"5", ok:true, why:"`strip()` removes the four outer spaces first, leaving \"Lucía\", which has 5 characters."},
     {t:"9", why:"That’s `len(name)` before stripping: 5 letters and 4 spaces."},
     {t:"7", why:"`strip()` removes the spaces on both sides, so all four go."},
     {t:"An error, because you can’t call `len()` on a method", why:"`name.strip()` gives new text, and `len()` counts it. Calls can be put inside each other."}
   ]},
   {id:"t2u8-q50", lesson:"t2u8-l7", level:2, q:"`word = \"planet\"`. What is `word[1:4]`?", options:[
     {t:"`'lan'`", ok:true, why:"From cut 1 (before l) up to cut 4 (before e): l, a, n."},
     {t:"`'plan'`", why:"That’s `word[0:4]`. Index 1 is the second character, l."},
     {t:"`'lane'`", why:"A slice stops before its second number, so index 4 (e) isn’t included."},
     {t:"`'l'`", why:"That’s `word[1]`, one character. A slice with a colon gives a range."}
   ]},
   {id:"t2u8-q51", lesson:"t2u8-l4", level:2, q:"`nums = [4, 1, 3]`. What does `print(sorted(nums), nums)` show?", options:[
     {t:"`[1, 3, 4] [4, 1, 3]`", ok:true, why:"`sorted()` gives back a new, sorted list and leaves `nums` as it was."},
     {t:"`[1, 3, 4] [1, 3, 4]`", why:"That would happen after `nums.sort()`, which sorts the list itself. `sorted()` doesn’t change `nums`."},
     {t:"`None [4, 1, 3]`", why:"`sorted()` returns the new list. It’s `.sort()` that returns `None`."},
     {t:"`[4, 3, 1] [4, 1, 3]`", why:"Sorting goes from smallest to largest unless you add `reverse=True`."}
   ]},
   {id:"t2u8-q52", lesson:"t2u8-l4", level:3, q:"In this program, which line runs only in the rounds where the price is over 2?\n\n`for p in prices:`\n`    if p > 2:`\n`        count += 1`\n`print(count)`", options:[
     {t:"`count += 1`, indented 8 spaces", ok:true, why:"It is inside the `if`, which is inside the loop: two levels of indentation. It runs only when `p > 2` is True."},
     {t:"`if p > 2:`, indented 4 spaces", why:"The `if` line is inside the loop, so it runs in every round. Only its block depends on the answer."},
     {t:"`print(count)`, at the left edge", why:"It is outside the loop, so it runs once, after all the rounds."},
     {t:"`for p in prices:`", why:"That line starts the loop; it runs before the rounds and doesn’t depend on any price."}
   ]},
   {id:"t2u8-q53", lesson:"t2u8-l4", level:1, q:"`colors = [\"red\"]`, then `colors.append(\"blue\")`, then `colors.append(\"red\")`. What is `len(colors)`?", options:[
     {t:"3", ok:true, why:"The list grows to `['red', 'blue', 'red']`. A list may hold the same value twice."},
     {t:"2", why:"A list doesn’t skip repeated values. The second \"red\" is a new item."},
     {t:"1", why:"`append()` adds to the same list each time, so it grows."},
     {t:"An error, because \"red\" is already in the list", why:"Lists allow repeated items."}
   ]},
   {id:"t2u8-q54", lesson:"t2u8-l8", level:2, q:"`d = {\"a\": 1}`, then `d[\"a\"] = 5`, then `d[\"b\"] = 2`. What does `print(d)` show?", options:[
     {t:"`{'a': 5, 'b': 2}`", ok:true, why:"Assigning to an existing key replaces its value; assigning to a new key adds a pair."},
     {t:"`{'a': 1, 'a': 5, 'b': 2}`", why:"Each key appears only once. The second assignment replaced the 1."},
     {t:"`{'a': 1, 'b': 2}`", why:"`d[\"a\"] = 5` replaced the value for \"a\"."},
     {t:"A KeyError, because \"b\" wasn’t there", why:"Only **reading** a missing key is an error. Assigning to one adds it."}
   ]},
   {id:"t2u8-q55", lesson:"t2u8-l8", level:2, q:"What does this print?\n\n`for name, score in {\"Ana\": 7, \"Ben\": 9}.items():`\n`    print(score)`", options:[
     {t:"`7`, then `9`", ok:true, why:"`.items()` hands over each pair. The second loop name, `score`, gets the value."},
     {t:"`Ana`, then `Ben`", why:"Those are the keys, which go to the first name, `name`. The loop prints `score`."},
     {t:"`Ana 7`, then `Ben 9`", why:"That needs `print(name, score)`."},
     {t:"An error, because a loop can have only one name", why:"With `.items()`, two names separated by a comma take the key and the value."}
   ]},
   {id:"t2u8-q56", lesson:"t2u8-l8", level:3, q:"Kenji spreads a list over two lines:\n\n`names = [\"Ana\", \"Ben\",`\n`         \"Cy\"]`\n`print(len(names))`\n\nWhat happens?", options:[
     {t:"It prints 3", ok:true, why:"Inside brackets, a statement may continue on the next line. The spaces at the start of line 2 only line it up."},
     {t:"`IndentationError: unexpected indent` on line 2", why:"Inside open brackets, continuation lines can be indented freely. They don’t start a block."},
     {t:"A SyntaxError, because line 1 is unfinished", why:"Python waits for the closing bracket. The statement ends on line 2."},
     {t:"It prints 2, because only line 1 counts", why:"Both lines are one statement, so the list has three names."}
   ]},
   {id:"t2u8-q57", lesson:"t2u8-l9", level:1, q:"What does `for i in range(0, 10, 5): print(i)` print?", options:[
     {t:"`0` and `5`", ok:true, why:"Start at 0, go up in steps of 5, and stop before 10."},
     {t:"`0`, `5` and `10`", why:"The stop number, 10, is never included."},
     {t:"`5` and `10`", why:"The start number, 0, is included."},
     {t:"The numbers 0 to 9", why:"The third number is the step: 5, not 1."}
   ]},
   {id:"t2u8-q58", lesson:"t2u8-l9", level:2, q:"What does this print?\n\n`n = 0`\n`while True:`\n`    n += 1`\n`    if n == 3:`\n`        break`\n`print(n)`", options:[
     {t:"3", ok:true, why:"n goes 1, 2, 3. When it is 3, `break` ends the loop, and `print(n)` shows 3."},
     {t:"It never stops", why:"`while True` alone would never stop, but the `break` ends the loop when n is 3."},
     {t:"2", why:"`n += 1` runs before the test, so n is 3 when the loop ends."},
     {t:"Nothing: `break` stops the whole program", why:"`break` ends only the loop. The line after the loop still runs."}
   ]},
   {id:"t2u8-q59", lesson:"t2u8-l9", level:3, q:"`x = 10`, then `while x > 0:` with `x -= 3` inside. What is `x` after the loop?", options:[
     {t:"-2", ok:true, why:"x goes 10 → 7 → 4 → 1 → -2. When x is 1, `1 > 0` is still True, so it runs once more and becomes -2. Then the test is False."},
     {t:"1", why:"1 is still greater than 0, so the loop runs one more round."},
     {t:"0", why:"Steps of 3 from 10 never land on 0: 10, 7, 4, 1, -2."},
     {t:"The loop never ends", why:"`x -= 3` makes x smaller every round, so `x > 0` becomes False."}
   ]},
   {id:"t2u8-q60", lesson:"t2u8-l5", level:2, q:"`def square(n):` returns `n * n`. What does `print(square(3) + square(4))` show?", options:[
     {t:"25", ok:true, why:"`square(3)` returns 9 and `square(4)` returns 16. 9 + 16 = 25."},
     {t:"49", why:"That squares 3 + 4 = 7. Each call is worked out first, then the two results are added."},
     {t:"7", why:"That adds 3 and 4 without calling the function."},
     {t:"None", why:"This function uses `return`, so each call gives back a number."}
   ]},
   {id:"t2u8-q61", lesson:"t2u8-l10", level:3, q:"Amara’s program prints three lines and then stops with a `NameError` on line 4. What can she tell from this?", options:[
     {t:"Lines 1 to 3 ran, and Python found the problem only when it reached line 4", ok:true, why:"A NameError is found while running. A grammar mistake (SyntaxError) would have stopped the program before any line printed."},
     {t:"The grammar of line 4 is broken", why:"Broken grammar is a SyntaxError, which stops everything before any line runs. Here three lines printed first."},
     {t:"The problem must be on line 1", why:"The lines before it ran without trouble. Start with the line Python names."},
     {t:"The three lines that printed are probably wrong too", why:"They ran without errors. Fix the first error, then run again."}
   ]},
   {id:"t2u8-q62", lesson:"t2u8-l10", level:2, q:"With `abc` in the input box, what does this print?\n\n`try:`\n`    n = int(input(\"Number? \"))`\n`    print(\"Got\", n)`\n`except ValueError:`\n`    print(\"Not a number\")`", options:[
     {t:"`Not a number`", ok:true, why:"`int(\"abc\")` is a ValueError, so Python jumps to the `except` block. The `print(\"Got\", n)` line is skipped."},
     {t:"`Got abc`", why:"`int()` can’t turn \"abc\" into a number, so this line is never reached."},
     {t:"A ValueError report", why:"The `except ValueError:` block catches it, so the program doesn’t stop."},
     {t:"`Got abc`, then `Not a number`", why:"The error happens before the first `print()`, so only the `except` block’s message appears."}
   ]},
   {id:"t2u8-q63", lesson:"t2u8-l10", level:3, q:"The Lab reports `ZeroDivisionError` on line 3, `return total / len(numbers)`, inside a function. Where did the problem most likely come from?", options:[
     {t:"The code that called the function passed in an empty list", ok:true, why:"`len()` of an empty list is 0. The line that broke is in the function, but the empty list came from the caller, higher up."},
     {t:"The `/` sign is wrong and should be `//`", why:"`//` by zero is also a ZeroDivisionError. The problem is the zero, not the sign."},
     {t:"`sum()` doesn’t work inside functions", why:"`sum()` works anywhere. The division by `len()` is what failed."},
     {t:"The Lab’s 4-second limit", why:"That limit gives a different message, about a program still running. This one is division by zero."}
   ]}
  ]
});

/* Track 2 · Unit 10 · Automating and debugging */
ICA.addUnit({
  id:"t2u9",
  track:"t2",
  n:10,
  title:"Automating and debugging",
  icon:"🔧",
  blurb:"Put Python to work on real files, then learn to find bugs calmly. In thirteen short lessons you save and read text files, find files by their paths, and total up spreadsheet data. You rename and sort many files with a program that shows its plan before it changes anything. Then you read errors from the bottom up, look inside running code with print and a debugger, and learn what to do when you are stuck. Every lesson shows an example first, then asks you to type and run code yourself, on a phone or a computer.",
  goals:[
   "Save and read text files with `with open(…)` and `encoding=\"utf-8\"`, and choose the mode `\"w\"`, `\"a\"`, `\"x\"` or `\"r\"` without wiping a file by accident",
   "Find files by their paths: absolute and relative paths, the working directory, and `pathlib`’s `Path`",
   "Read, total, group and write CSV files with the `csv` module, read spreadsheet exports safely, and save simple data as JSON",
   "Rename and sort many files safely: a dry run first, a backup, checks for name clashes, and a program that is safe to run twice",
   "Run a Python program from the command line and give it an option such as `--go`",
   "Debug calmly: read a whole traceback, reproduce the bug, look inside with `print` and `repr`, explain the code to a rubber duck, and narrow it down by halves",
   "Check assumptions with `assert`, test edge cases, and step through code with a debugger",
   "Get unstuck: search errors well, read the documentation and `help()`, ask a clear question with a minimal example, and use AI assistants without handing over your thinking or your secrets"
  ],
  read:[
   {
    book:"atbs",
    where:"Chapter 5, “Debugging”; Chapter 10, “Reading and Writing Files”; Chapter 11, “Organizing Files”; Chapter 12, “Designing and Deploying Command Line Programs”; Chapter 18, “CSV, JSON, and XML Files”",
    note:"Third edition (2025), free to read online. Each lesson below names the sections that match it. The book uses the Mu editor for its debugger; the ideas are the same in Thonny or VS Code."
   },
   {
    book:"missing",
    where:"“Debugging and Profiling” (2026 lecture), the “Debugging” half: “Printf Debugging and Logging”, “Debuggers” and “AI for Debugging”",
    note:"Written for computer science students, so it soon moves on to tools for C programs and servers. Read the first sections and skip the rest for now."
   },
   {
    book:"thinkpy",
    where:"The “Debugging” section at the end of most chapters, especially 1.7, 6.10 (checking what goes into and out of a function), 12.10 (the “six R’s” of debugging) and 13.8 (invisible whitespace in files); Chapter 13, “Files and Databases”"
   }
  ],
  lessons:[
  {
   id:"t2u9-l1",
   title:"Saving text to a file",
   minutes:70,
   hook:{
    q:"A file called `notes.txt` holds a whole week of notes. Lucía’s program runs `open(\"notes.txt\", \"w\")`, writes one line, and finishes. What is in the file now?",
    options:[
     "The week of notes, with the new line added at the end",
     "Only the new line: the week of notes is gone",
     "Nothing changes: Python refuses to open a file that already exists",
     "Python asks “Replace the existing file?” before writing"
    ],
    answer:1,
    reveal:"Only the new line. Mode `\"w\"` means “write from scratch”: Python empties the file the moment it opens it, with no warning and no undo. This lesson shows how to save text to a file and read it back, and how `\"w\"` behaves. Lesson 3 shows how to add to a file without losing what is there."
   },
   goals:[
    "Explain why a program saves data to a file, and tell text files from binary files",
    "Write a text file with `with open(…, \"w\", encoding=\"utf-8\") as f:` and `f.write()`",
    "Read a whole text file back with `f.read()`",
    "Predict what `\"w\"` does to a file that already exists, and why every line needs `\\n`"
   ],
   learn:[
    {
     h:"Why programs need files",
     body:[
      {lead:"Everything a program keeps in variables disappears when it finishes. Files are how a program remembers."},
      "**Time for this lesson:** about 15 minutes of reading and about 55 minutes of practice. The practice includes the Your turn tasks, the Try questions, the check questions and the Apply task at the end (about 15 minutes). Everything **works on a phone**.",
      "In Unit 8 your programs kept values in memory: strings, lists, dictionaries. That memory is wiped the moment the program ends. To keep a shopping list, a log of what happened or the result of a long calculation, a program has to **save it to a file**. To use data that someone else made, it has to **read a file**.",
      "This unit works with **text files**: files that hold readable characters, such as `.txt`, `.csv`, `.json`, `.py` and `.html` files. You can open them in Notepad, TextEdit or any code editor and read them. A photo, a song or a Word document is a **binary file** instead: its bytes only make sense to the right app. Python can handle those too, but they need other tools.",
      {h:"Files in the Python Lab"},
      "As in Unit 8, use the Lab’s **Scratchpad**. **Try in Python Lab** above each code sample opens it with that code already in it; to type your own, press **Clear** first. Tap **‹ Back to the lesson** at the top to return.",
      "The Lab gives every program a small pretend folder inside your browser. A program can create files there, read them and change them. When a program creates a file, the Lab says so under the output, for example `Files created: shopping.txt`. Two things are different from a computer:",
      {
       list:[
        "The files are not on your phone. You can’t find them in your phone’s Files app.",
        "The folder is **emptied each time you press ▶ Run**. So a program that reads a file must also write it first, in the same program. Every example in this unit is written that way."
       ]
      }
     ]
    },
    {
     h:"Writing a file: open, with and write",
     body:[
      "Here is the standard way to create a text file and put three lines in it:",
      {
       code:"with open(\"shopping.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"rice\\n\")\n    f.write(\"lentils\\n\")\n    f.write(\"café au lait\\n\")\nprint(\"Saved\")",
       lang:"py",
       label:"write_list.py",
       pylab:"pl-hello",
       cap:"Prints `Saved`. In the Lab you also see `Files created: shopping.txt`."
      },
      {
       list:[
        "`open(\"shopping.txt\", \"w\", encoding=\"utf-8\")` [[open-file|opens]] the file. It takes three things: the file’s name, the **[[file-mode|mode]]** and the **[[text-encoding|encoding]]**.",
        "The mode `\"w\"` means **write**. If there is no file with that name yet, Python creates it.",
        "`encoding=\"utf-8\"` says how letters such as é are stored as bytes. The last section of this lesson explains why you always add it.",
        "`open()` gives back a **file object**. An **object** is a value that carries its own tools, which you use with a dot, like the string methods `.upper()` and `.strip()` from Unit 8. `as f` gives this file object the short name `f`.",
        "`with … as f:` is a **[[with-statement|with statement]]**. The indented lines under it run while the file is open. When they finish, Python **closes the file for you**, even if an error happens halfway. Until a file is closed, some of the text may still be waiting in memory instead of being saved.",
        "`f.write(\"rice\\n\")` writes exactly the text you give it. `\\n` is one special character that means “new line”. You type it as a backslash and the letter n.",
        "`print(\"Saved\")` is not indented, so it runs after the `with` block, when the file is already closed."
       ]
      },
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      "In the Scratchpad, press **Clear** and type `write_list.py`. The Lab adds the spaces at the start of lines for you, so **don’t type them yourself**:",
      {
       ol:[
        "Type the first line, ending with the colon, and press [[kbd:Enter]]. The Lab adds 4 spaces.",
        "Type the three `f.write(…)` lines, pressing [[kbd:Enter]] after each one. The 4 spaces stay.",
        "After the third one, press [[kbd:Enter]] and then [[kbd:Backspace]] once (inside an indent, it removes all four spaces), so the cursor is back at the left edge. Type `print(\"Saved\")`."
       ]
      },
      "The backslash `\\` is on the second page of symbols on most phone keyboards. For é, press and hold the e key. Press **▶ Run**. Expected: `Saved`, and under it `Files created: shopping.txt`."
     ]
    },
    {
     h:"Reading it back",
     body:[
      "Reading uses the same pattern. Leave out the mode, and `open()` uses `\"r\"` (read), the default. Because the Lab empties its folder before each run, this program writes the file first and then reads it:",
      {
       code:"with open(\"shopping.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"rice\\n\")\n    f.write(\"lentils\\n\")\n    f.write(\"café au lait\\n\")\n\nwith open(\"shopping.txt\", encoding=\"utf-8\") as f:\n    text = f.read()\n\nprint(text)",
       lang:"py",
       label:"read_list.py",
       pylab:"pl-hello"
      },
      {
       list:[
        "The first `with` block is `write_list.py` from before.",
        "The second `with` block opens the same file for reading. `f.read()` gives back the whole file as **one string**, line breaks included, and stores it in `text`.",
        "`print(text)` shows the three lines. The last `\\n` in the file and the line break that `print()` adds make one empty line at the end."
       ]
      },
      {h:"Your turn 2 · works on a phone · about 7 minutes"},
      "Add the reading part to your program from Your turn 1, so it matches `read_list.py`. Delete the `print(\"Saved\")` line first. Between the two blocks, press [[kbd:Enter]] once more for an empty line; it makes the program easier to read. Press **▶ Run**. Expected:",
      {code:"rice\nlentils\ncafé au lait", lang:"txt", label:"Output"},
      "Now delete the three `\\n` (the backslash and the n) and run again. This time the output is one line: `ricelentilscafé au lait`. Put the `\\n` back before you go on."
     ]
    },
    {
     h:"What \"w\" does to a file that already exists",
     body:[
      "Mode `\"w\"` is “write from scratch”. Before you read on, look at this program and decide what it prints. Then type it in the Scratchpad and run it.",
      {
       code:"with open(\"notes.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"Monday: call Ana\\n\")\n    f.write(\"Tuesday: buy stamps\\n\")\n\nwith open(\"notes.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"Wednesday: pay rent\\n\")\n\nwith open(\"notes.txt\", encoding=\"utf-8\") as f:\n    print(f.read())",
       lang:"py",
       label:"notes.py",
       pylab:"pl-hello"
      },
      {h:"Your turn 3 · works on a phone · about 6 minutes"},
      "Type `notes.py` and press **▶ Run**. Write down what you see before you go to the next card. The [[kbd:Enter]] and [[kbd:Backspace]] steps are the same as in Your turn 1: after the last indented line of each block, press [[kbd:Enter]], then [[kbd:Backspace]] once."
     ]
    },
    {
     h:"The answer: \"w\" empties the file first",
     body:[
      "The program prints only `Wednesday: pay rent` (and an empty line). Monday and Tuesday are gone.",
      "The moment the second `open(…, \"w\")` runs, Python **empties** `notes.txt`, before anything new is written. There is no warning and no undo. Inside **one** `with` block you can write as many lines as you like: the file is emptied only once, when it is opened.",
      {
       table:[
        ["Mode", "Means", "If the file exists", "If it doesn’t"],
        ["`\"r\"`", "Read (the default)", "Reads it", "`FileNotFoundError`"],
        ["`\"w\"`", "Write from scratch", "**Empties it straight away**", "Creates it"]
       ]
      },
      {warn:"Never open a file you want to keep with `\"w\"`. Lesson 3 shows mode `\"a\"`, which adds to the end of a file instead."},
      "One more thing to remember about `f.write()`: unlike `print()`, it never adds a line break. Two writes without `\\n` run together on one line, as you saw at the end of Your turn 2."
     ]
    },
    {
     h:"Why encoding=\"utf-8\" every time",
     body:[
      "A file on a disk is a row of bytes, not letters. An **[[text-encoding|encoding]]** is the rule that turns characters into bytes and back again. [[utf-8|UTF-8]] can store every writing system and emoji. It is what the web, macOS and Linux use.",
      "If you leave `encoding` out, Python uses the computer’s own default. On many Windows computers that has been an older encoding called cp1252, which only knows a few hundred characters. A file written one way and read the other way shows garbled letters, such as `cafÃ©` instead of `café`. Lesson 3 shows this happening.",
      "Python 3.15 (released in October 2026) uses UTF-8 by default everywhere. But many computers still run older versions, so writing `encoding=\"utf-8\"` makes your program behave the same on every machine.",
      {
       key:"Write files with `with open(name, \"w\", encoding=\"utf-8\") as f:` and read them with `with open(name, encoding=\"utf-8\") as f:`. The `with` closes the file; the encoding keeps every letter safe."
      }
     ]
    },
    {
     h:"Common misconceptions",
     body:[
      {
       list:[
        "**“`write()` adds a new line, like `print()`.”** It writes exactly what you give it. End each line with `\\n`.",
        "**“Mode `\"w\"` adds to the file.”** It empties the file first. Adding is mode `\"a\"` (Lesson 3).",
        "**“I don’t need `with`; the file closes itself.”** It usually does, in the end. `with` closes it at a known moment, even after an error.",
        "**“Encoding only matters for other languages.”** One é, ñ, curly quote or emoji is enough to garble a file if the encodings don’t match.",
        "**“The Lab saved my file on my phone.”** The Lab’s folder is inside the browser, and it is emptied before every run."
       ]
      }
     ]
    }
   ],
   try:[
    {
     id:"t2u9-l1-x9",
     type:"sort",
     after:0,
     q:"Text file or binary file? Sort each file by what is inside it.",
     buckets:["Text file", "Binary file"],
     items:[
      {t:"`members.csv`", b:0, why:"A CSV is a table written as plain text, so any text editor can show it."},
      {t:"`report.py`", b:0, why:"Python programs are plain text, which is why you can type them in any editor."},
      {t:"`notes.txt`", b:0, why:"`.txt` files hold readable characters only."},
      {t:"`holiday.jpg`", b:1, why:"A photo’s bytes describe colors of pixels. Only an image app can turn them into a picture."},
      {t:"`letter.docx`", b:1, why:"A Word document is a packed binary file. A text editor shows nonsense characters."},
      {t:"`song.mp3`", b:1, why:"Sound is stored as binary data that only a music app can play."}
     ]
    },
    {
     id:"t2u9-l1-x10",
     type:"match",
     after:1,
     q:"Match each part of `with open(\"log.txt\", \"w\", encoding=\"utf-8\") as f:` with its job.",
     pairs:[
      ["`\"log.txt\"`", "The name of the file to open", "The first thing `open()` needs is which file."],
      ["`\"w\"`", "The mode: write from scratch", "The mode decides what happens to the file when it is opened."],
      ["`encoding=\"utf-8\"`", "How characters are turned into bytes", "UTF-8 can store every writing system, so letters such as é survive."],
      ["`as f`", "A short name for the file object", "You use it in the block below, as in `f.write(…)`."],
      ["`with … :`", "Closes the file when the block ends", "That is the job of a with statement: reliable clean-up, even after an error."]
     ]
    },
    {
     id:"t2u9-l1-x8",
     type:"number",
     after:4,
     q:"Mei’s program writes a file in one `with` block:\n\n`f.write(\"apples\\n\")`\n`f.write(\"pears\")`\n`f.write(\"plums\\n\")`\n\nHow many lines does the file have when she opens it in a text editor?",
     answer:2,
     tol:0,
     unit:"lines",
     why:"`write()` adds no line break of its own. The text in the file is `apples`, a line break, then `pearsplums` and a line break. That is **2** lines: `apples` and `pearsplums`.",
     wrongs:[
      {
       v:3,
       tol:0,
       why:"That counts one line per `write()`. But `write()` only starts a new line where the text has `\\n`, and `\"pears\"` has none, so pears and plums are joined."
      },
      {v:1, tol:0, why:"The first string ends with `\\n`, so `apples` is on a line of its own."}
     ]
    },
    {
     id:"t2u9-l1-x11",
     type:"mcq",
     after:4,
     q:"In the Python Lab, Kenji runs a program that writes `diary.txt`. Then he deletes everything and runs a new program that only reads `diary.txt`. It stops with `FileNotFoundError`. Why?",
     options:[
      {
       t:"The Lab empties its folder before every run, so the file is gone",
       ok:true,
       why:"Right. In the Lab, a program that reads a file must write it first, in the same program. On a computer the file would still be there."
      },
      {
       t:"He forgot `encoding=\"utf-8\"` when reading",
       why:"A missing encoding can garble letters, but it doesn’t make a file disappear. `FileNotFoundError` means there is no file with that name."
      },
      {t:"Files written with `\"w\"` can only be read once", why:"A file can be read as often as you like. The file isn’t there because the Lab cleared its folder."},
      {t:"The `with` block deleted the file when it closed it", why:"Closing a file saves it; it doesn’t delete it. The Lab’s fresh folder for every run is the reason."}
     ]
    }
   ],
   apply:{
    intro:"Keep a real list in a file. The first task works on a phone; the second needs a computer with Python installed (Unit 8, Lesson 1).",
    tasks:[
     {
      t:"A list of your own (works on a phone, about 10 minutes)",
      how:[
       "In the Scratchpad, write a program that saves at least four lines of your own list (shopping, books to read, things to fix) to `mylist.txt` with `\"w\"` and `encoding=\"utf-8\"`. Include one word with an accent or an emoji.",
       "In the same program, read the file back with `f.read()` and print it.",
       "Run it and check that every line is on its own line, with the accent or emoji shown correctly.",
       "Then add a second block that opens `mylist.txt` with `\"w\"` again and writes one line. Run it and see what is left."
      ],
      write:"What did the file hold after the second \"w\" block?"
     },
     {
      t:"Find your file on a computer (needs a computer, about 5 minutes)",
      how:[
       "Save the program as `mylist.py` in a folder of its own, for example a folder `filework` in Documents.",
       "Run it with your editor’s **Run** button (IDLE: **Run → Run Module**, or [[kbd:F5]]).",
       "Open the folder in File Explorer (Windows) or Finder (Mac). `mylist.txt` is next to `mylist.py`. Open it in a text editor.",
       "Lesson 2 explains why the file appeared in that folder."
      ],
      write:"Where did mylist.txt appear?"
     }
    ],
    proof:"A program that writes and reads back a file of at least four lines, and a note on what \"w\" did to it the second time."
   },
   read:[
    {
     book:"atbs",
     where:"Chapter 10, “Reading and Writing Files”: “The File Reading and Writing Process” to “Using with Statements”",
     note:"The book explains `encoding='utf-8'`, the modes, and Windows’ older cp1252 default."
    },
    {book:"thinkpy", where:"Chapter 13, “Files and Databases”, the first sections on reading and writing"}
   ]
  },
  {
   id:"t2u9-l6",
   title:"Paths: telling Python where a file is",
   minutes:65,
   hook:{
    q:"Ana’s program opens `notes/shopping.txt`. It works when she runs it in her editor, but fails with `FileNotFoundError` when she runs it from a terminal. The file hasn’t moved. What is the most likely reason?",
    options:[
     "The terminal can’t read text files",
     "Python looks for `notes/shopping.txt` starting from a different folder in each case",
     "The file is open in the editor, which hides it from the terminal",
     "The terminal needs the full name `shopping.txt.txt`"
    ],
    answer:1,
    reveal:"Python looks for `notes/shopping.txt` starting from the folder the program is “standing in”, and that folder can differ between an editor and a terminal. This lesson explains file paths: the addresses Python uses to find files, and how to see where Python is looking."
   },
   goals:[
    "Explain what a path is, and tell absolute paths from relative paths",
    "Say what the working directory is, and print it with `Path.cwd()`",
    "Build and take apart paths with `pathlib`, using `/`, `.name`, `.stem`, `.suffix` and `.parent`",
    "Avoid the backslash trap in Windows paths"
   ],
   learn:[
    {
     h:"Paths: the address of a file",
     body:[
      {lead:"Before Python can open a file, it needs to know where the file is."},
      "**Time for this lesson:** about 15 minutes of reading and about 50 minutes of practice. The practice includes the Your turn tasks, the Try questions, the check questions and the Apply tasks at the end (about 15 minutes). Everything **works on a phone**; the second Apply task needs a computer or the Termux app (Unit 6).",
      "A **[[file-path-py|path]]** is a file’s address: the chain of folders that leads to it, then the file’s name. You met paths in the shell in Unit 6. Here is a folder tree on Ana’s Mac:",
      {
       fig:"<svg viewBox=\"0 0 340 344\"><rect class=\"d-panel\" x=\"10\" y=\"10\" width=\"110\" height=\"26\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"65\" y=\"28\" text-anchor=\"middle\">Users</text><path class=\"d-ink\" d=\"M22,36 L22,62 L34,62\" stroke-width=\"1.5\" fill=\"none\"/><rect class=\"d-panel\" x=\"34\" y=\"49\" width=\"90\" height=\"26\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"79\" y=\"67\" text-anchor=\"middle\">ana</text><text class=\"s\" x=\"134\" y=\"66\">her home folder</text><path class=\"d-ink\" d=\"M46,75 L46,101 L58,101\" stroke-width=\"1.5\" fill=\"none\"/><rect class=\"d-gold\" x=\"58\" y=\"88\" width=\"90\" height=\"26\" rx=\"5\" stroke-width=\"2\"/><text x=\"103\" y=\"106\" text-anchor=\"middle\">club</text><text class=\"s\" x=\"158\" y=\"99\">working directory:</text><text class=\"s\" x=\"158\" y=\"114\">the program runs here</text><path class=\"d-ink\" d=\"M70,114 L70,140 L82,140\" stroke-width=\"1.5\" fill=\"none\"/><rect class=\"d-soft\" x=\"82\" y=\"127\" width=\"100\" height=\"26\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"132\" y=\"145\" text-anchor=\"middle\">tidy.py</text><path class=\"d-ink\" d=\"M70,140 L70,179 L82,179\" stroke-width=\"1.5\" fill=\"none\"/><rect class=\"d-panel\" x=\"82\" y=\"166\" width=\"100\" height=\"26\" rx=\"5\" stroke-width=\"1.5\"/><text x=\"132\" y=\"184\" text-anchor=\"middle\">notes</text><path class=\"d-ink\" d=\"M94,192 L94,218 L106,218\" stroke-width=\"1.5\" fill=\"none\"/><rect class=\"d-sage\" x=\"106\" y=\"205\" width=\"130\" height=\"26\" rx=\"5\" stroke-width=\"2\"/><text x=\"171\" y=\"223\" text-anchor=\"middle\">shopping.txt</text><text x=\"10\" y=\"262\">Absolute: from the very top</text><text class=\"s\" x=\"10\" y=\"280\">/Users/ana/club/notes/shopping.txt</text><text class=\"s\" x=\"10\" y=\"296\">C:\\Users\\ana\\club\\notes\\shopping.txt</text><text x=\"10\" y=\"320\">Relative: from the working directory</text><text class=\"s\" x=\"10\" y=\"338\">notes/shopping.txt</text></svg>",
       alt:"A folder tree. Users contains ana, her home folder. ana contains club, highlighted as the working directory where the program runs. club contains tidy.py and a folder called notes, which contains shopping.txt. Below: the absolute path from the very top is /Users/ana/club/notes/shopping.txt on a Mac, or C:\\Users\\ana\\club\\notes\\shopping.txt on Windows. The relative path from the working directory is notes/shopping.txt.",
       cap:"One file, two ways to write its address. A relative path only works if you start from the right folder."
      },
      {
       list:[
        "An **[[absolute-path|absolute path]]** starts at the very top of the drive, so it works from anywhere: `/Users/ana/club/notes/shopping.txt` on a Mac, `/home/ana/club/notes/shopping.txt` on Linux, `C:\\Users\\ana\\club\\notes\\shopping.txt` on Windows.",
        "A **[[relative-path-py|relative path]]** such as `notes/shopping.txt` starts from the **[[working-directory|working directory]]**: the folder the program is “standing in” while it runs. If Ana’s program runs in `club`, then `notes/shopping.txt` finds the file. A bare name such as `shopping.txt` means “in the working directory”."
       ]
      },
      {
       table:[
        ["System", "Folders are separated by", "Example"],
        ["Windows", "Backslash `\\`", "`C:\\Users\\ana\\notes.txt`"],
        ["macOS", "Forward slash `/`", "`/Users/ana/notes.txt`"],
        ["Linux, ChromeOS Linux, Termux", "Forward slash `/`", "`/home/ana/notes.txt`"]
       ]
      }
     ]
    },
    {
     h:"Where is my program standing?",
     body:[
      "Python’s built-in **[[pathlib]]** module has a tool called `Path` for working with paths. `Path.cwd()` gives the working directory (cwd is short for “current working directory”):",
      {code:"from pathlib import Path\n\nprint(Path.cwd())", lang:"py", label:"where.py", pylab:"pl-hello"},
      {
       list:[
        "`from pathlib import Path` loads the `Path` tool from the `pathlib` module. Nothing needs installing.",
        "`Path.cwd()` asks for the working directory, and `print()` shows it."
       ]
      },
      {h:"Your turn 1 · works on a phone · about 3 minutes"},
      "Type `where.py` in the Scratchpad and press **▶ Run**. Expected in the Lab: `/home/pyodide/lab`. That is the Lab’s pretend folder inside your browser, the one that is emptied before every run. (“Pyodide” is the name of the tool that runs Python in a browser.)",
      "On a computer the answer depends on **how** you start the program:",
      {
       list:[
        "From a **terminal**, with `python3 where.py` (Windows: `python where.py` or `py where.py`), the working directory is the terminal’s current folder, the one `cd` moved you to.",
        "From an **editor**, it is usually the program’s own folder (IDLE, Thonny) or the project folder you opened (VS Code)."
       ]
      },
      "So the same program can work in an editor and fail in a terminal. Lesson 9 comes back to this, with a fix."
     ]
    },
    {
     h:"Joining and taking apart paths",
     body:[
      "You could write paths as plain strings, but `Path` objects know how to join folders correctly on every system, and how to take a path apart:",
      {
       code:"from pathlib import Path\n\nfolder = Path(\"notes\")\nfile = folder / \"shopping.txt\"\nprint(file)\nprint(file.name)\nprint(file.stem)\nprint(file.suffix)\nprint(file.parent)",
       lang:"py",
       label:"paths.py",
       pylab:"pl-hello",
       cap:"In the Lab, on a Mac and on Linux it prints `notes/shopping.txt`, then `shopping.txt`, `shopping`, `.txt` and `notes`. On Windows the first line is `notes\\shopping.txt`."
      },
      {
       list:[
        "`Path(\"notes\")` makes a Path object. Like a file object, it is a value with its own tools, which you use with a dot.",
        "Between paths, `/` doesn’t divide: it **joins**. Python puts in the right separator for the system it runs on, so one program works on Windows, macOS and Linux.",
        "`.name` is the last part. `.stem` is the name without its [[file-extension|extension]]. `.suffix` is the extension, with its dot. `.parent` is the folder that holds it."
       ]
      },
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "Type `paths.py` and run it. Check the five lines against the caption. Then change the second line to `file = Path(\"club\") / \"2026\" / \"minutes.txt\"` (and delete the `folder = …` line). Before you run it, write down what you expect for each of the five lines. Run it and compare.",
      {h:"Seeing the full path"},
      "`.resolve()` turns a relative path into the absolute path it points to. It is the quickest way to see exactly where Python will look:",
      {
       code:"from pathlib import Path\n\np = Path(\"notes\") / \"shopping.txt\"\nprint(p)\nprint(p.resolve())",
       lang:"py",
       label:"Where will Python look?",
       pylab:"pl-hello",
       cap:"In the Lab: `notes/shopping.txt`, then `/home/pyodide/lab/notes/shopping.txt`. On Ana’s Mac, run from `club`, the second line would be `/Users/ana/club/notes/shopping.txt`."
      },
      "The file doesn’t need to exist: `.resolve()` only works out the address."
     ]
    },
    {
     h:"The backslash trap",
     body:[
      "Windows paths use backslashes, and inside a normal Python string a backslash starts an **[[escape-sequence|escape sequence]]**: `\\n` means a new line and `\\t` means a tab. So a Windows path typed as an ordinary string can turn into something else.",
      {code:"print(\"C:\\new\\table.txt\")\nprint(r\"C:\\new\\table.txt\")\nprint(\"C:/new/table.txt\")", lang:"py", label:"Same path, three ways", pylab:"pl-hello"},
      {h:"Your turn 3 · works on a phone · about 4 minutes"},
      "Type the three lines and run them. Expected:",
      {code:"C:\new\table.txt\nC:\\new\\table.txt\nC:/new/table.txt", lang:"txt", label:"Output"},
      "The first line came out as `C:`, then a line break, then `ew`, a tab and `able.txt`: the `\\n` and `\\t` were read as escapes. The second and third lines show the path as written.",
      {
       list:[
        "The `r` before the quotes makes a **raw string**: inside it, a backslash is just a backslash.",
        "Forward slashes work too. Python on Windows accepts `C:/new/table.txt`.",
        "Some paths fail outright: `\"C:\\Users\\Ana\"` is a SyntaxError, because `\\U` starts a special code for a Unicode character."
       ]
      },
      {
       tip:"Safest of all: build Windows paths with `Path` and forward slashes, such as `Path(\"C:/Users/Ana\") / \"notes.txt\"`. Python shows it with backslashes on Windows."
      }
     ]
    },
    {
     h:"Common misconceptions",
     body:[
      {
       list:[
        "**“A relative path starts from the program’s own folder.”** It starts from the working directory, which may be somewhere else. `Path.cwd()` tells you which.",
        "**“`/` between paths divides.”** With Path objects it joins parts of a path.",
        "**“`.suffix` is `txt`.”** It includes the dot: `.txt`.",
        "**“Backslashes are only a Windows problem.”** The escapes belong to Python strings, so the trap works the same on every system, including the Lab."
       ]
      },
      {key:"When Python can’t find a file, print `Path.cwd()` and `Path(\"your/path\").resolve()`. They show where Python is really looking."}
     ]
    }
   ],
   try:[
    {
     id:"t2u9-l1-x1",
     after:0,
     type:"sort",
     q:"Sort each path: does it work from any folder (absolute), or does it depend on the working directory (relative)?",
     buckets:["Absolute", "Relative"],
     items:[
      {t:"`C:\\Users\\Hana\\Documents\\budget.csv`", b:0, why:"It starts with a drive letter, so it names the full chain from the top of the C: drive."},
      {t:"`/home/kenji/photos/cat.jpg`", b:0, why:"On Linux and macOS a path starting with `/` begins at the very top of the file system."},
      {t:"`notes/shopping.txt`", b:1, why:"No drive and no leading slash: Python looks for a `notes` folder inside the working directory."},
      {t:"`shopping.txt`", b:1, why:"A bare file name is the most relative path of all: it only means “in the working directory”."},
      {t:"`../data/members.csv`", b:1, why:"`..` means “the folder above the working directory”, so where this ends up depends on where you start."},
      {t:"`/Users/amara/club/minutes.txt`", b:0, why:"A macOS path starting with `/`: it works the same from any folder."}
     ]
    },
    {
     id:"t2u9-l1-x6",
     after:1,
     type:"mcq",
     q:"Priya’s script reads `data/members.txt`. It works when she clicks **Run** in her editor, but in the terminal `python3 scripts/report.py` gives `FileNotFoundError`. The file definitely exists. What should she check first?",
     options:[
      {
       t:"The working directory in the terminal",
       ok:true,
       why:"Right. A relative path like `data/members.txt` is relative to the working directory, not to the script. Printing `Path.cwd()` and `Path(\"data/members.txt\").resolve()` shows where Python is looking."
      },
      {
       t:"Whether the file is too big for Python to open",
       why:"Size gives other errors, if any. `FileNotFoundError` means Python looked in a place where there was no such file."
      },
      {
       t:"Whether she needs `\"a\"` mode instead of `\"r\"`",
       why:"The mode doesn’t change where Python looks. Append mode would even create a new, empty file in the wrong place."
      },
      {
       t:"Whether the terminal needs the file to be opened in an editor first",
       why:"Files don’t need to be open anywhere else. The difference is which folder each way of running starts from."
      }
     ]
    },
    {
     id:"t2u9-l1-x2",
     after:2,
     type:"match",
     q:"`p = Path(\"club\") / \"2026\" / \"minutes.txt\"`. Match each expression with what it gives (shown as text, on macOS or Linux).",
     pairs:[
      ["`p.name`", "`minutes.txt`", "`.name` is the last part of the path: the file’s full name."],
      ["`p.stem`", "`minutes`", "`.stem` is the name without the extension."],
      ["`p.suffix`", "`.txt`", "`.suffix` is the extension, including its dot."],
      ["`p.parent`", "`club/2026`", "`.parent` is everything except the last part: the folder that holds the file."],
      ["`p`", "`club/2026/minutes.txt`", "The `/` operator joined the three parts with the system’s separator (a backslash on Windows)."]
     ]
    },
    {
     id:"t2u9-l6-x1",
     type:"number",
     after:3,
     q:"How many lines of output does `print(\"D:\\new\\notes.txt\")` show?",
     answer:3,
     tol:0,
     unit:"lines",
     why:"In an ordinary string, `\\n` means a new line, and this path has it **twice**: in `\\new` and in `\\notes`. So the output is `D:`, then `ew`, then `otes.txt`: **3** lines.",
     wrongs:[
      {v:1, tol:0, why:"That would be true for a raw string, `r\"D:\\new\\notes.txt\"`. In an ordinary string, each `\\n` starts a new line."},
      {v:2, tol:0, why:"Look again: both `\\new` and `\\notes` begin with a backslash and an n. Each one starts a new line."}
     ]
    }
   ],
   apply:{
    intro:"Find out where your programs are standing. The first task works on a phone; the second needs a computer.",
    tasks:[
     {
      t:"Paths in the Lab (works on a phone, about 8 minutes)",
      how:[
       "In the Scratchpad, make a Path for `photos/2026/beach.JPG` with `/`.",
       "Print its `.name`, `.stem`, `.suffix`, `.suffix.lower()` and `.parent`, and its `.resolve()`.",
       "Then print `Path.cwd() / \"photos\"` and compare it with the `.parent` of the resolved path."
      ],
      write:"What did .suffix.lower() and .resolve() print?"
     },
     {
      t:"Same program, two working directories (needs a computer, about 10 minutes)",
      how:{
       win:[
        "In Documents, make a folder `filework` and save `where.py` from this lesson in it.",
        "Open a terminal in that folder (in VS Code: **Terminal → New Terminal**; or open PowerShell and type `cd Documents\\filework`, or `cd OneDrive\\Documents\\filework` if your Documents folder is in OneDrive). Run `python where.py` (or `py where.py`).",
        "Then type `cd ..` to go up one folder and run `python filework\\where.py`. Compare the two outputs."
       ],
       mac:[
        "In Documents, make a folder `filework` and save `where.py` from this lesson in it.",
        "In Terminal: `cd ~/Documents/filework` then `python3 where.py`.",
        "Then `cd ..` and `python3 filework/where.py`. Compare the two outputs."
       ],
       chromeos:[
        "In the Linux Terminal: `mkdir -p filework` and save `where.py` in it (for example with VS Code installed in Linux).",
        "`cd filework` then `python3 where.py`.",
        "Then `cd ..` and `python3 filework/where.py`. Compare."
       ],
       phone:[
        "In Termux (Unit 6), install Python once with `pkg install python`. Then `mkdir filework`, `cd filework`, and make the file with `echo 'from pathlib import Path; print(Path.cwd())' > where.py`.",
        "Run `python where.py`.",
        "Then `cd ..` and `python filework/where.py`. Compare."
       ]
      },
      write:"What did Path.cwd() print each time? Why did it change?"
     }
    ],
    proof:"The parts of a path you built in the Lab, and two different working directories printed by the same program."
   },
   read:[
    {book:"atbs", where:"Chapter 10, “Reading and Writing Files”: from “Files and Filepaths” to “Checking Path Validity”"},
    {book:"thinkpy", where:"Chapter 13, “Files and Databases”: 13.1 “Filenames and paths”"}
   ]
  },
  {
   id:"t2u9-l7",
   title:"Adding to files, and files that aren’t there",
   minutes:75,
   hook:{
    q:"A program saves the word `café` to a file with `encoding=\"utf-8\"`. A second program reads the file with an older encoding, cp1252. What does it print?",
    options:["`café`", "`cafÃ©`", "`caf`", "An error, every time"],
    answer:1,
    reveal:"It prints `cafÃ©`. UTF-8 stores é as two bytes, and cp1252 reads them as two separate characters. The last part of this lesson explains this. First: adding to a file without wiping it, reading a file one line at a time, and what to do when a file isn’t there."
   },
   goals:[
    "Add lines to the end of a file with mode `\"a\"`, and refuse to overwrite with mode `\"x\"`",
    "Read a file one line at a time, and remove the hidden `\\n` with `.strip()`",
    "Handle a missing file with `.exists()` or `try`/`except FileNotFoundError`, and create folders with `mkdir`",
    "Recognize garbled text and explain how mismatched encodings cause it"
   ],
   learn:[
    {
     h:"Adding to the end: mode \"a\"",
     body:[
      {lead:"Mode `\"w\"` starts a file from scratch. Often you want the opposite: keep what is there and add more."},
      "**Time for this lesson:** about 15 minutes of reading and about 60 minutes of practice. The practice includes the Your turn tasks, the Lab challenge, the Try questions, the check questions and the Apply task at the end (about 15 minutes). Everything **works on a phone**.",
      "Mode `\"a\"` means **append**: add to the end. A log is the classic example: each run adds one line and keeps every earlier one. This program opens the file three times, once per day, as three separate runs of a daily program would:",
      {
       code:"for day in [\"Mon\", \"Tue\", \"Wed\"]:\n    with open(\"log.txt\", \"a\", encoding=\"utf-8\") as f:\n        f.write(day + \": watered the plants\\n\")\n\nwith open(\"log.txt\", encoding=\"utf-8\") as f:\n    print(f.read())",
       lang:"py",
       label:"log.py",
       pylab:"pl-hello"
      },
      {
       list:[
        "The `for` loop runs its block three times, once for each day.",
        "Each time, `open(\"log.txt\", \"a\", …)` opens the file for adding. The first time there is no file, so Python creates it.",
        "`day + \": watered the plants\\n\"` joins the day and the rest of the line, ending with a line break.",
        "After the loop, the program reads the whole file and prints it."
       ]
      },
      {h:"Your turn 1 · works on a phone · about 7 minutes"},
      "Type `log.py` in the Scratchpad. This one has a block inside a block, so the Lab’s spaces go up to 8:",
      {
       ol:[
        "Type the `for` line and press [[kbd:Enter]] (4 spaces). Type the `with` line and press [[kbd:Enter]] (8 spaces). Type the `f.write` line.",
        "Press [[kbd:Enter]], then [[kbd:Backspace]] twice to get back to the left edge. Press [[kbd:Enter]] again for an empty line.",
        "Type the second `with` line, press [[kbd:Enter]] (4 spaces) and type the `print` line."
       ]
      },
      "Run it. Expected: `Mon: watered the plants`, `Tue: watered the plants` and `Wed: watered the plants`, then an empty line. Now change `\"a\"` to `\"w\"` and run again: only the `Wed` line is left, because each `\"w\"` emptied the file.",
      {lab:"pl-file", t:"Challenge 19, Add to a to-do file: add three tasks with \"a\", then count the lines (works on a phone)"}
     ]
    },
    {
     h:"Reading one line at a time",
     body:[
      "`f.read()` gives the whole file as one string. Often you want to deal with one line at a time instead. A `for` loop over the file object does that:",
      {
       code:"with open(\"shopping.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"rice\\n\")\n    f.write(\"lentils\\n\")\n\nwith open(\"shopping.txt\", encoding=\"utf-8\") as f:\n    for line in f:\n        print(repr(line), line.strip())",
       lang:"py",
       label:"lines.py",
       pylab:"pl-hello",
       cap:"Prints `'rice\\n' rice`, then `'lentils\\n' lentils`."
      },
      {
       list:[
        "`for line in f:` gives one line of the file each time round the loop.",
        "Each `line` still **ends with its `\\n`**. `repr()` shows a value the way you would type it in code, so hidden characters such as `\\n` and spaces become visible.",
        "`line.strip()` removes spaces and line breaks from both ends (Unit 8), so you get just `rice`."
       ]
      },
      "That hidden `\\n` causes a classic bug. This program should count the lines that say rice:",
      {
       code:"with open(\"shopping.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"rice\\n\")\n    f.write(\"tea\\n\")\n    f.write(\"rice\\n\")\n\ncount = 0\nwith open(\"shopping.txt\", encoding=\"utf-8\") as f:\n    for line in f:\n        if line == \"rice\":\n            count += 1\nprint(\"rice appears\", count, \"times\")",
       lang:"py",
       label:"count.py",
       pylab:"pl-hello",
       cap:"Prints `rice appears 0 times`."
      },
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "Type `count.py`. The `if` inside the `for` inside the `with` takes the Lab’s spaces up to 12. After `count += 1`, press [[kbd:Enter]] and then [[kbd:Backspace]] 3 times, so `print` starts at the left edge. (If it stays indented, it only runs inside the `if`, and the program prints nothing at all.) Run it. You get `rice appears 0 times`, because `\"rice\\n\"` is not equal to `\"rice\"`. Fix it: change `if line == \"rice\":` to `if line.strip() == \"rice\":`. Expected: `rice appears 2 times`."
     ]
    },
    {
     h:"Mode \"x\": never replace a file",
     body:[
      "Sometimes a file must **never** be replaced by accident: last month’s report, or a backup. Mode `\"x\"` creates a new file, and stops with an error if one already exists:",
      {
       code:"with open(\"report.txt\", \"x\", encoding=\"utf-8\") as f:\n    f.write(\"May report\\n\")\n\nwith open(\"report.txt\", \"x\", encoding=\"utf-8\") as f:\n    f.write(\"June report\\n\")",
       lang:"py",
       label:"report.py",
       pylab:"pl-hello"
      },
      "In the Lab the first block creates `report.txt`, and the second stops with `FileExistsError: [Errno 20] File exists: 'report.txt' (line 4)`. On a computer the number is different (`[Errno 17]`), but the rest is the same. The error number comes from the system, so you can ignore it. A loud error is much better than a report that silently disappeared.",
      {
       table:[
        ["Mode", "Means", "If the file exists", "If it doesn’t"],
        ["`\"r\"`", "Read (the default)", "Reads it", "`FileNotFoundError`"],
        ["`\"w\"`", "Write from scratch", "**Empties it straight away**", "Creates it"],
        ["`\"a\"`", "Append", "Adds to the end", "Creates it"],
        ["`\"x\"`", "Create only", "`FileExistsError`", "Creates it"]
       ]
      }
     ]
    },
    {
     h:"When the file isn’t there",
     body:[
      "Reading a file that doesn’t exist stops the program. In the Lab you see `FileNotFoundError: [Errno 44] No such file or directory: 'todo.txt'`; on a computer it says `[Errno 2]`. There are two calm ways to deal with it.",
      {h:"Check first with .exists()"},
      {
       code:"from pathlib import Path\n\np = Path(\"todo.txt\")\nif p.exists():\n    with open(p, encoding=\"utf-8\") as f:\n        print(f.read())\nelse:\n    print(\"No file yet:\", p)",
       lang:"py",
       label:"check_first.py",
       pylab:"pl-hello",
       cap:"Prints `No file yet: todo.txt` instead of stopping."
      },
      "`p.exists()` is `True` if there is a file or folder at that path. `open()` accepts a Path object as well as a string.",
      {h:"Or catch the error with try and except"},
      "Unit 8, Lesson 10 showed `try` and `except` for errors you expect. A missing file is a good example:",
      {
       code:"try:\n    with open(\"todo.txt\", encoding=\"utf-8\") as f:\n        print(f.read())\nexcept FileNotFoundError:\n    print(\"No to-do list yet.\")",
       lang:"py",
       label:"catch_it.py",
       pylab:"pl-hello",
       cap:"Prints `No to-do list yet.`"
      },
      {h:"Your turn 3 · works on a phone · about 7 minutes"},
      "Type `catch_it.py` and run it. Expected: `No to-do list yet.` Then add three lines **at the very top** that write a `todo.txt` with one task, using `\"w\"` (as in Lesson 1). Run again: now the task is printed instead.",
      {h:"Writing into a folder that doesn’t exist yet"},
      "Writing creates a missing file, but **not** a missing folder. `open(\"notes/todo.txt\", \"w\")` stops with `FileNotFoundError` if there is no `notes` folder. Make the folder first:",
      {
       code:"from pathlib import Path\n\nPath(\"notes\").mkdir(exist_ok=True)\nwith open(\"notes/todo.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"call Ana\\n\")\nprint(\"Saved in\", Path(\"notes/todo.txt\").resolve())",
       lang:"py",
       label:"make_folder.py",
       pylab:"pl-hello",
       cap:"In the Lab: `Saved in /home/pyodide/lab/notes/todo.txt`."
      },
      "`mkdir` means “make directory”, like the shell command in Unit 6. `exist_ok=True` means “if the folder is already there, that’s fine”. Without it, a second run would stop with `FileExistsError`."
     ]
    },
    {
     h:"Garbled text: when encodings don’t match",
     body:[
      "Lesson 1 said to always write `encoding=\"utf-8\"`. Here is what happens when a file is written with one encoding and read with another:",
      {
       code:"with open(\"menu.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"crème brûlée\\n\")\n\nwith open(\"menu.txt\", encoding=\"cp1252\") as f:\n    print(f.read())",
       lang:"py",
       label:"garbled.py",
       pylab:"pl-hello",
       cap:"Prints `crÃ¨me brÃ»lÃ©e`."
      },
      "UTF-8 stores è as two bytes. The older cp1252 encoding reads those two bytes as two separate characters, `Ã` and `¨`. Garbled text like this has a name: **mojibake** (a Japanese word for “changed characters”).",
      "It gets worse if garbled text is **saved again**. Suppose someone opens a file with the wrong encoding, sees `crÃ¨me`, and saves it. Now the garbled letters are in the file itself. Reading it correctly with UTF-8 later still shows `crÃ¨me`, because that is what the file now contains. The fix is to use the same encoding everywhere, every time: UTF-8.",
      {
       tip:"Mojibake with `Ã` in it nearly always means UTF-8 text was read as an older encoding. A `UnicodeDecodeError` means the opposite: bytes from another encoding were read as UTF-8."
      }
     ]
    },
    {
     h:"Common misconceptions",
     body:[
      {
       list:[
        "**“Mode `\"a\"` fails if the file doesn’t exist.”** It creates the file.",
        "**“Lines read from a file are clean.”** Each one ends with `\\n`. Use `.strip()` before comparing or converting.",
        "**“`print(line)` shows me everything.”** It hides line breaks and trailing spaces. `repr(line)` shows them.",
        "**“Writing a file also creates its folder.”** Make folders first with `mkdir(exist_ok=True)`.",
        "**“If I read with UTF-8, the text is always right.”** Not if the file was saved garbled earlier."
       ]
      },
      {key:"`\"a\"` adds, `\"x\"` refuses to overwrite, `.strip()` cleans each line, and `.exists()` or `try`/`except` handles a missing file calmly."}
     ]
    }
   ],
   try:[
    {
     id:"t2u9-l1-x3",
     after:0,
     type:"mcq",
     q:"Kenji’s script keeps a diary of each run in `log.txt`. Every time it runs, he wants **one new line added** and every earlier line kept. Which line opens the file correctly?",
     options:[
      {
       t:"`with open(\"log.txt\", \"a\", encoding=\"utf-8\") as f:`",
       ok:true,
       why:"Right. Append mode adds to the end and keeps what’s there, and creates the file on the very first run."
      },
      {
       t:"`with open(\"log.txt\", \"w\", encoding=\"utf-8\") as f:`",
       why:"`\"w\"` empties the file every time it’s opened, so the log would only ever hold the latest line."
      },
      {
       t:"`with open(\"log.txt\", \"x\", encoding=\"utf-8\") as f:`",
       why:"`\"x\"` only creates new files. The second run would stop with `FileExistsError` because the log already exists."
      },
      {
       t:"`with open(\"log.txt\", encoding=\"utf-8\") as f:`",
       why:"With no mode this opens for reading (`\"r\"`), so `f.write()` would fail. It also fails on the first run, when there is no file yet."
      }
     ]
    },
    {
     id:"t2u9-l1-x4",
     after:2,
     type:"number",
     q:"Sione’s script does four things to `list.txt`, in order:\n\n1. Opens it with `\"w\"` and writes two lines.\n2. Opens it with `\"a\"` and writes three lines.\n3. Opens it with `\"w\"` and writes one line.\n4. Opens it with `\"a\"` and writes one line.\n\nEvery line ends with `\\n`. How many lines does the file hold at the end?",
     answer:2,
     tol:0,
     unit:"lines",
     why:"Step 1: 2 lines. Step 2 appends: 5. Step 3 opens with `\"w\"`, which empties the file, then writes 1 line: 1. Step 4 appends: **2**.",
     wrongs:[
      {v:7, tol:0, why:"That adds every line up, as if every mode appended. The `\"w\"` in step 3 empties the file first."},
      {v:1, tol:0, why:"That stops after step 3. Step 4 opens with `\"a\"`, which keeps that line and adds another."},
      {v:6, tol:0, why:"That treats only the first `\"w\"` as starting fresh. The `\"w\"` in step 3 wipes the file too."}
     ]
    },
    {
     id:"t2u9-l1-x7",
     after:2,
     type:"explain",
     q:"Nadia’s script runs once a day and writes that day’s visitor count with `open(\"log.txt\", \"w\", encoding=\"utf-8\")`. After a week the file holds only one line. Explain why, and what she should use instead.",
     size:"2–3 sentences",
     hint:"What does mode `\"w\"` do the moment the file is opened?",
     model:"Mode `\"w\"` means “write from scratch”. It empties an existing file the moment it is opened, before anything is written, with no warning and no undo. So each daily run wiped the previous days and left only the newest line. She should use mode `\"a\"` (append). It adds to the end of the file and creates it if it doesn’t exist. She should also end each line with `\\n`, because `write()` doesn’t add a line break.",
     points:[
      "Says `\"w\"` empties the file as soon as it is opened",
      "Says each run therefore wiped the earlier entries",
      "Recommends mode `\"a\"` to add to the end",
      "Mentions adding `\\n` because `write()` doesn’t add a line break"
     ]
    },
    {
     id:"t2u9-l1-x5",
     after:4,
     type:"spot",
     q:"Fatima wrote this to save her café’s menu. Tap every line that could **lose data, crash or garble text**.",
     ask:"a problem",
     mono:true,
     parts:[
      {
       t:"folder = Path(\"C:\\Users\\Fatima\\menu\")",
       flag:true,
       why:"In an ordinary string, `\\U` starts a Unicode escape, so this is a SyntaxError. Use `Path(\"C:/Users/Fatima/menu\")` or a raw string `r\"…\"`."
      },
      "\n",
      {t:"folder.mkdir(exist_ok=True)", flag:false, why:"Fine: it makes the folder, and `exist_ok=True` means a second run doesn’t fail."},
      "\n",
      {
       t:"with open(folder / \"menu.txt\", \"w\") as f:",
       flag:true,
       why:"No `encoding=\"utf-8\"`. On a computer whose default isn’t UTF-8, the “è” and “û” in “Crème brûlée” may be saved in another encoding. Then reading the file back as UTF-8 stops with a `UnicodeDecodeError` or shows garbled text."
      },
      "\n",
      {t:"    f.write(\"Crème brûlée\\n\")", flag:false, why:"Fine: the string ends with `\\n`, so the next item starts on a new line."},
      "\n",
      {
       t:"with open(folder / \"menu.txt\", \"w\", encoding=\"utf-8\") as f:",
       flag:true,
       why:"Opening the same file again with `\"w\"` empties it, so the crème brûlée line is lost. To add more, use `\"a\"`, or write everything inside one `with` block."
      },
      "\n",
      {t:"    f.write(\"Mint tea\\n\")", flag:false, why:"Writing a line is fine; the data loss comes from the `\"w\"` on the line above."}
     ]
    }
   ],
   apply:{
    intro:"Keep a log that grows. Works on a phone in the Python Lab, or on a computer.",
    tasks:[
     {
      t:"A reading log (works on a phone, about 15 minutes)",
      how:[
       "Write a program that uses a loop and mode `\"a\"` to add three books you have read (or want to read) to `books.txt`, one per line.",
       "Read the file back line by line. Print each line with `line.strip()`, numbered from 1, like `1. The Hobbit`.",
       "Add a check: if `books.txt` doesn’t exist when you start reading, print a friendly message instead (use `.exists()` or `try`/`except`). Test it by moving the writing part below the reading part.",
       "Finally, write the same book title with `encoding=\"utf-8\"` and read it with `encoding=\"cp1252\"`. Choose a title with an accent, such as `Cien años de soledad`."
      ],
      write:"What did the garbled title look like?"
     }
    ],
    proof:"A program that appends to a file, reads it back line by line, and handles the missing-file case without crashing."
   },
   read:[
    {book:"atbs", where:"Chapter 10, “Reading and Writing Files”: “Writing to Files” and “Checking Path Validity”"},
    {book:"thinkpy", where:"Chapter 13, “Files and Databases”: 13.8 “Debugging” (invisible whitespace in files)"}
   ]
  },
  {
   id:"t2u9-l2",
   title:"Reading a CSV file",
   minutes:75,
   hook:{
    q:"A CSV file has a column `qty`, and one row says 3. Python’s `csv` module reads that row into `row`. What does `row[\"qty\"] * 2` give?",
    options:["6", "\"33\"", "An error: you can’t multiply text", "3.0"],
    answer:1,
    reveal:"It gives \"33\". The `csv` module hands you every cell as a **string**, even cells that look like numbers, and multiplying a string by 2 repeats it. To do math you convert first: `int(row[\"qty\"]) * 2` is 6. This lesson shows how to read a CSV file and calculate with it."
   },
   goals:[
    "Explain why splitting CSV lines on commas goes wrong",
    "Read a CSV file with `csv.reader` and `csv.DictReader`, always opening it with `newline=\"\"`",
    "Convert cells with `int()` and `float()` and total a column",
    "Total only the rows that match a condition"
   ],
   learn:[
    {
     h:"CSV: a table written as plain text",
     body:[
      {lead:"A CSV file is a table with everything except the values taken away: one row per line, commas between the cells."},
      "**Time for this lesson:** about 15 minutes of reading and about 60 minutes of practice. The practice includes the Your turn tasks, the Lab challenge, the Try questions, the check questions and the Apply task at the end (about 15 minutes). Everything **works on a phone**.",
      "You met [[csv|CSV]] files in Digital Foundations ({{csv-files}}). Banks, shops, survey tools and club membership systems all export them, so “read this CSV and work something out” is one of the most useful jobs for a short Python program. Here is a community bake sale’s record, saved as `sales.csv`:",
      {
       code:"date,item,qty,price\n2026-11-01,banana bread,3,4.50\n2026-11-01,\"cookies, oat\",12,1.25\n2026-11-02,banana bread,2,4.50\n2026-11-02,samosa,10,1.50",
       lang:"txt",
       label:"sales.csv"
      },
      "The first line is the **header row**: the names of the columns (qty is short for quantity). Look at the third line. The item name contains a comma, so the program that saved the file put it in double quotes. That is the CSV rule: a value that contains a comma, a quote or a line break goes inside quotes.",
      "That rule is why splitting each line on commas goes wrong:",
      {
       code:"line = '2026-11-01,\"cookies, oat\",12,1.25'\nprint(line.split(\",\"))",
       lang:"py",
       label:"Don’t do this",
       pylab:"pl-hello",
       cap:"Prints five pieces instead of four: `'\"cookies'` and `' oat\"'` are torn apart, so every later column is in the wrong place."
      },
      {key:"Never take CSV lines apart with `split(\",\")`. Python’s built-in [[csv-module|csv module]] knows the quoting rules, so let it do the reading."}
     ]
    },
    {
     h:"Make the practice file",
     body:[
      "The Lab’s folder is empty at the start of every run, so each program in this lesson begins by **writing** `sales.csv`. You know this part from Lesson 1. Tap **Try in Python Lab** above the code to open it in the Scratchpad; there is no need to type it.",
      {
       code:"with open(\"sales.csv\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"date,item,qty,price\\n\")\n    f.write(\"2026-11-01,banana bread,3,4.50\\n\")\n    f.write('2026-11-01,\"cookies, oat\",12,1.25\\n')\n    f.write(\"2026-11-02,banana bread,2,4.50\\n\")\n    f.write(\"2026-11-02,samosa,10,1.50\\n\")",
       lang:"py",
       label:"setup: sales.csv",
       pylab:"pl-hello",
       cap:"Prints nothing. In the Lab you see `Files created: sales.csv`."
      },
      "Line 4 uses single quotes around the text, because the text itself contains double quotes. Python accepts either kind, as long as both ends match (Unit 8).",
      "Keep these lines at the top of the Scratchpad for the whole lesson. Each new part goes **underneath** them."
     ]
    },
    {
     h:"Reading rows with csv.reader",
     body:[
      "Under the setup lines, add this:",
      {
       code:"with open(\"sales.csv\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"date,item,qty,price\\n\")\n    f.write(\"2026-11-01,banana bread,3,4.50\\n\")\n    f.write('2026-11-01,\"cookies, oat\",12,1.25\\n')\n    f.write(\"2026-11-02,banana bread,2,4.50\\n\")\n    f.write(\"2026-11-02,samosa,10,1.50\\n\")\n\nimport csv\n\nwith open(\"sales.csv\", newline=\"\", encoding=\"utf-8\") as f:\n    for row in csv.reader(f):\n        print(row)",
       lang:"py",
       label:"read_sales.py",
       pylab:"pl-hello"
      },
      {
       list:[
        "`import csv` loads the module. It is part of Python’s [[standard-library|standard library]], so there is nothing to install.",
        "`newline=\"\"` hands line endings to the `csv` module untouched. Python’s documentation asks for it every time you open a file for `csv`. Without it, a value with a line break inside its quotes can be read wrongly.",
        "`csv.reader(f)` turns the file into rows. Each row is a **list of strings**. The header row is just the first row."
       ]
      },
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      "Paste the setup, then type the reading part underneath. Type it yourself: it is short. Run it. Expected:",
      {
       code:"['date', 'item', 'qty', 'price']\n['2026-11-01', 'banana bread', '3', '4.50']\n['2026-11-01', 'cookies, oat', '12', '1.25']\n['2026-11-02', 'banana bread', '2', '4.50']\n['2026-11-02', 'samosa', '10', '1.50']",
       lang:"txt",
       label:"Output"
      },
      "The comma in `cookies, oat` stayed safely inside one item. And notice the quotes around `'12'` and `'1.25'`: they are **strings**, not numbers. The `csv` module never guesses what a cell means. It gives you exactly the characters in the file, and you decide what to convert."
     ]
    },
    {
     h:"Rows as dictionaries: DictReader",
     body:[
      "Remembering that the quantity is `row[2]` gets confusing fast. `csv.DictReader` reads the header row for you and gives each later row as a [[py-dict|dictionary]], so you can use the column names. Replace the reading part with this:",
      {
       code:"with open(\"sales.csv\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"date,item,qty,price\\n\")\n    f.write(\"2026-11-01,banana bread,3,4.50\\n\")\n    f.write('2026-11-01,\"cookies, oat\",12,1.25\\n')\n    f.write(\"2026-11-02,banana bread,2,4.50\\n\")\n    f.write(\"2026-11-02,samosa,10,1.50\\n\")\n\nimport csv\n\nwith open(\"sales.csv\", newline=\"\", encoding=\"utf-8\") as f:\n    for row in csv.DictReader(f):\n        print(row[\"item\"], row[\"qty\"])",
       lang:"py",
       label:"by_name.py",
       pylab:"pl-hello"
      },
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "Keep the setup and replace only the lines below it. Run it. Expected: `banana bread 3`, `cookies, oat 12`, `banana bread 2` and `samosa 10`. The header row isn’t printed: it became the keys. Then change `row[\"qty\"]` to `row[\"Qty\"]` and run again. You get `KeyError: 'Qty'`, because keys must match the header exactly, capitals included. Change it back.",
      {h:"All the rows at once"},
      "To count the rows, or to loop over them twice, turn the reader into a list:",
      {
       code:"with open(\"sales.csv\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"date,item,qty,price\\n\")\n    f.write(\"2026-11-01,banana bread,3,4.50\\n\")\n    f.write('2026-11-01,\"cookies, oat\",12,1.25\\n')\n    f.write(\"2026-11-02,banana bread,2,4.50\\n\")\n    f.write(\"2026-11-02,samosa,10,1.50\\n\")\n\nimport csv\n\nwith open(\"sales.csv\", newline=\"\", encoding=\"utf-8\") as f:\n    rows = list(csv.DictReader(f))\n\nprint(len(rows), \"rows\")\nprint(rows[0])",
       lang:"py",
       label:"All rows in a list",
       pylab:"pl-hello",
       cap:"Prints `4 rows`, then the first row as a dictionary: `{'date': '2026-11-01', 'item': 'banana bread', 'qty': '3', 'price': '4.50'}`."
      }
     ]
    },
    {
     h:"Totals and filters",
     body:[
      "Now the useful part. To total the takings, convert each cell before multiplying: `int()` turns `\"3\"` into 3, and `float()` turns `\"4.50\"` into 4.5.",
      {
       code:"with open(\"sales.csv\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"date,item,qty,price\\n\")\n    f.write(\"2026-11-01,banana bread,3,4.50\\n\")\n    f.write('2026-11-01,\"cookies, oat\",12,1.25\\n')\n    f.write(\"2026-11-02,banana bread,2,4.50\\n\")\n    f.write(\"2026-11-02,samosa,10,1.50\\n\")\n\nimport csv\n\ntotal = 0\nwith open(\"sales.csv\", newline=\"\", encoding=\"utf-8\") as f:\n    for row in csv.DictReader(f):\n        total += int(row[\"qty\"]) * float(row[\"price\"])\nprint(f\"Takings: {total:.2f}\")",
       lang:"py",
       label:"takings.py",
       pylab:"pl-hello",
       cap:"Prints `Takings: 52.50` (3 × 4.50 + 12 × 1.25 + 2 × 4.50 + 10 × 1.50). `:.2f` in the [[f-string]] shows two decimal places."
      },
      "`total += x` is short for `total = total + x` (Unit 8). Forget the conversion, and Python stops you. In the Lab the error is `TypeError: can't multiply sequence by non-int of type 'str'`. A “sequence” here is a string. Python can multiply a string only by a whole number, which is how `\"3\" * 2` became `\"33\"` in the warm-up. Two strings can’t be multiplied.",
      {h:"Your turn 3 · works on a phone · about 8 minutes"},
      "Under the setup, type the total part of `takings.py` and run it. Expected: `Takings: 52.50`. Then remove `int(` and `float(` and their closing brackets, so the line is `total += row[\"qty\"] * row[\"price\"]`, and run it to see the `TypeError` for yourself. Put the conversions back.",
      {h:"Only some rows"},
      "An `if` inside the loop uses only the rows you care about:",
      {
       code:"with open(\"sales.csv\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"date,item,qty,price\\n\")\n    f.write(\"2026-11-01,banana bread,3,4.50\\n\")\n    f.write('2026-11-01,\"cookies, oat\",12,1.25\\n')\n    f.write(\"2026-11-02,banana bread,2,4.50\\n\")\n    f.write(\"2026-11-02,samosa,10,1.50\\n\")\n\nimport csv\n\nsold = 0\nwith open(\"sales.csv\", newline=\"\", encoding=\"utf-8\") as f:\n    for row in csv.DictReader(f):\n        if row[\"item\"] == \"banana bread\":\n            sold += int(row[\"qty\"])\nprint(\"Banana bread sold:\", sold)",
       lang:"py",
       label:"Filtered total",
       pylab:"pl-hello",
       cap:"Prints `Banana bread sold: 5`."
      },
      {lab:"pl-csv", t:"Challenge 20, Total a CSV column: its `sales.csv` is already in the folder, with the columns `date,item,amount` (works on a phone)"}
     ]
    },
    {
     h:"Common misconceptions",
     body:[
      {
       list:[
        "**“CSV cells that look like numbers are numbers.”** In Python they are strings until you convert them with `int()` or `float()`.",
        "**“I can split CSV lines on commas.”** Quoted values can contain commas. Use the `csv` module.",
        "**“The header row is data.”** With `DictReader` it becomes the keys. With `csv.reader` it is the first row, which you skip or treat differently.",
        "**“`int()` reads any number.”** `int(\"4.50\")` is a `ValueError`. Prices need `float()`."
       ]
      }
     ]
    }
   ],
   try:[
    {
     id:"t2u9-l2-x1",
     after:0,
     type:"mcq",
     q:"Why does `line.split(\",\")` give the wrong columns for the line `2026-11-01,\"cookies, oat\",12,1.25`?",
     options:[
      {
       t:"It splits at the comma inside the quotes",
       ok:true,
       why:"Right. `split` knows nothing about CSV quoting, so it gives five pieces instead of four and shifts every later column. `csv.reader` reads it correctly."
      },
      {t:"`split` only works on lines without numbers", why:"`split` works on any string. The problem is the comma inside the quotes."},
      {t:"The date has hyphens, which confuse `split`", why:"`split(\",\")` only looks for commas; hyphens are left alone."},
      {t:"`split` removes the last column", why:"It doesn’t drop anything; it makes one piece too many because of the quoted comma."}
     ]
    },
    {
     id:"t2u9-l2-x8",
     type:"match",
     after:4,
     q:"`row` is the first data row of `sales.csv`, read with `DictReader`. Match each expression with what it gives.",
     pairs:[
      ["`row[\"qty\"]`", "`'3'`, a string", "Every cell arrives as text."],
      ["`int(row[\"qty\"])`", "`3`, a whole number", "`int()` converts text that holds a whole number."],
      ["`row[\"qty\"] * 2`", "`'33'`", "Multiplying a string by a whole number repeats it."],
      ["`float(row[\"price\"])`", "`4.5`", "`float()` converts text with a decimal point."],
      ["`row[\"Price\"]`", "`KeyError`", "Keys must match the header exactly, and the header says `price`."]
     ]
    },
    {
     id:"t2u9-l2-x2",
     after:4,
     type:"number",
     q:"A club’s `orders.csv` has these rows under the header `name,qty,price`:\n\n`Ana,2,3.00`\n`Tomás,1,4.50`\n`Mei,3,2.00`\n\nThe script does `total += int(row[\"qty\"]) * float(row[\"price\"])` for every row, starting from 0. What is `total`?",
     answer:16.5,
     tol:0.001,
     unit:"",
     why:"2 × 3.00 = 6.00, 1 × 4.50 = 4.50, 3 × 2.00 = 6.00. 6 + 4.5 + 6 = **16.5**.",
     wrongs:[
      {v:6, tol:0.001, why:"That’s just the quantities added up (2 + 1 + 3). The script multiplies each quantity by its price first."},
      {v:9.5, tol:0.001, why:"That adds the prices (3 + 4.5 + 2) without multiplying by the quantities."},
      {
       v:57,
       tol:0.001,
       why:"That multiplies the total quantity (6) by the total of the prices (9.5). Each row’s quantity belongs with its own price: multiply row by row, then add."
      }
     ]
    },
    {
     id:"t2u9-l2-x7",
     after:4,
     type:"explain",
     q:"Explain why taking a CSV file apart with `line.split(\",\")` goes wrong, and what Python offers instead.",
     hint:"What happens to a value that contains a comma when a program saves a CSV?",
     model:"In a CSV, a value that contains a comma, a quote or a line break is wrapped in double quotes, such as `\"Jam, strawberry\"`. Splitting on every comma cuts that value in two. So the row ends up with the wrong number of columns, and the numbers shift into the wrong places. Python’s built-in `csv` module knows the quoting rules. `csv.reader` gives each row as a list of strings. `csv.DictReader` gives each row as a dictionary keyed by the column names. The cells are still strings, so convert them with `int()` or `float()` before calculating.",
     points:[
      "Says values containing commas are wrapped in quotes",
      "Says splitting on commas breaks such values and shifts the columns",
      "Recommends the `csv` module (reader or DictReader)",
      "Says the cells are strings that need converting before calculating"
     ]
    }
   ],
   apply:{
    intro:"Make your own small CSV and calculate with it. Works on a phone in the Python Lab, or on a computer.",
    tasks:[
     {
      t:"Your spending, totaled (works on a phone, about 15 minutes)",
      how:[
       "Start a program that writes `spending.csv` with the header `date,category,amount` and at least six rows of made-up spending in two or three categories (food, travel, books…). Use one `f.write()` per row, as in this lesson’s setup.",
       "Underneath, read it with `csv.DictReader` and print the total of the `amount` column with two decimal places.",
       "Add a second total for one category only, using an `if`.",
       "Then make one amount a decimal with a comma inside quotes, such as `\"1,200.00\"`, and see what `float()` says. (It can’t read the comma. Remove it, or use `.replace(\",\", \"\")` first.)"
      ],
      write:"What were the two totals? What did float() say about \"1,200.00\"?"
     }
    ],
    proof:"A CSV you made and a program that prints its total and one filtered total."
   },
   read:[
    {
     book:"atbs",
     where:"Chapter 18, “CSV, JSON, and XML Files”: “The CSV Format” to “Handling Header Rows”",
     note:"The book’s reading examples leave out `newline=''`. Python’s own documentation recommends it for every file opened for the csv module, so this lesson uses it."
    }
   ]
  },
  {
   id:"t2u9-l8",
   title:"Totals per group, and writing a new CSV",
   minutes:75,
   hook:{
    q:"Lucía’s program reads `orders.csv`, keeps only the paid orders, and writes them back with `open(\"orders.csv\", \"w\", …)`. What is the risk?",
    options:[
     "None: Python makes a backup first",
     "If the program has a bug, the original orders are lost",
     "CSV files can’t be written by Python",
     "The file will be saved as a different format"
    ],
    answer:1,
    reveal:"Opening the input file with `\"w\"` empties it on the spot (Lesson 1). If the filter has a bug, the only copy of the orders is gone. This lesson shows how to total a CSV per group, and how to write the results to a **new** file."
   },
   goals:[
    "Total or count each group in a CSV with a dictionary and `.get(key, 0)`",
    "Follow the dictionary row by row in a trace table",
    "Write a new CSV with `csv.writer` and `writerow`, or with `csv.DictWriter`",
    "Keep the original file safe by always writing to a new file name"
   ],
   learn:[
    {
     h:"A total for each item",
     body:[
      {lead:"Lesson 4 gave one total for the whole file. Often you want a total for each group: each item, each category, each month."},
      "**Time for this lesson:** about 15 minutes of reading and about 60 minutes of practice. The practice includes the Your turn tasks, the Try questions, the check questions and the Apply task at the end (about 15 minutes). Everything **works on a phone**.",
      "Keep a [[py-dict|dictionary]] whose keys are the item names and whose values are the running totals. Unit 8 showed `.get()`: `per_item.get(name, 0)` means “the value for this key, or 0 if the key isn’t there yet”.",
      {
       code:"with open(\"sales.csv\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"date,item,qty,price\\n\")\n    f.write(\"2026-11-01,banana bread,3,4.50\\n\")\n    f.write('2026-11-01,\"cookies, oat\",12,1.25\\n')\n    f.write(\"2026-11-02,banana bread,2,4.50\\n\")\n    f.write(\"2026-11-02,samosa,10,1.50\\n\")\n\nimport csv\n\nper_item = {}\nwith open(\"sales.csv\", newline=\"\", encoding=\"utf-8\") as f:\n    for row in csv.DictReader(f):\n        name = row[\"item\"]\n        money = int(row[\"qty\"]) * float(row[\"price\"])\n        per_item[name] = per_item.get(name, 0) + money\n\nfor name, money in per_item.items():\n    print(f\"{name}: {money:.2f}\")",
       lang:"py",
       label:"per_item.py",
       pylab:"pl-hello",
       cap:"Prints `banana bread: 22.50`, `cookies, oat: 15.00` and `samosa: 15.00`."
      },
      "The first lines are the setup from Lesson 4 (**Try in Python Lab** brings in the whole program). The new part starts at `per_item = {}`. Follow the dictionary as the loop reads the four rows:",
      {
       table:[
        ["Row", "name, money", "per_item afterwards"],
        ["1", "banana bread, 13.5", "`{'banana bread': 13.5}`"],
        ["2", "cookies, oat, 15.0", "`{'banana bread': 13.5, 'cookies, oat': 15.0}`"],
        ["3", "banana bread, 9.0", "banana bread is now 13.5 + 9.0 = **22.5**"],
        ["4", "samosa, 15.0", "a third key, `'samosa': 15.0`"]
       ]
      },
      {
       list:[
        "On row 1 there is no `banana bread` key yet, so `.get()` gives 0, and 0 + 13.5 is stored.",
        "On row 3 the key exists, so `.get()` gives 13.5, and 13.5 + 9.0 = 22.5 replaces it.",
        "`for name, money in per_item.items():` goes through the finished dictionary, giving each key and its value (Unit 8)."
       ]
      },
      {h:"Your turn 1 · works on a phone · about 8 minutes"},
      "Paste the setup, then type the new part underneath. The `for` line inside the `with` block takes you to 8 spaces. After the `per_item[name] = …` line, press [[kbd:Enter]] and then [[kbd:Backspace]] twice. Run it and compare with the caption. Then change `float(row[\"price\"])` to `1` and run again: now each total is the number of items sold (banana bread: 5.00).",
      "That one pattern (loop over the rows, convert, add into a dictionary) does the same job as a spreadsheet’s SUMIF or a pivot table. It works the same on four rows or four million."
     ]
    },
    {
     h:"Counting rows per group",
     body:[
      "To **count** rows instead of adding money, add 1 each time:",
      {
       code:"with open(\"sales.csv\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"date,item,qty,price\\n\")\n    f.write(\"2026-11-01,banana bread,3,4.50\\n\")\n    f.write('2026-11-01,\"cookies, oat\",12,1.25\\n')\n    f.write(\"2026-11-02,banana bread,2,4.50\\n\")\n    f.write(\"2026-11-02,samosa,10,1.50\\n\")\n\nimport csv\n\nsales = {}\nwith open(\"sales.csv\", newline=\"\", encoding=\"utf-8\") as f:\n    for row in csv.DictReader(f):\n        name = row[\"item\"]\n        sales[name] = sales.get(name, 0) + 1\n\nprint(sales)",
       lang:"py",
       label:"count_rows.py",
       pylab:"pl-hello",
       cap:"Prints `{'banana bread': 2, 'cookies, oat': 1, 'samosa': 1}`."
      },
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "Change your program from Your turn 1 into `count_rows.py`: rename the dictionary, replace the money line with the `+ 1` line, and print the dictionary at the end. Expected: `{'banana bread': 2, 'cookies, oat': 1, 'samosa': 1}`."
     ]
    },
    {
     h:"Writing a new CSV",
     body:[
      "Programs often read one CSV and write another: a filtered list, a summary, a cleaned copy. `csv.writer` writes one row at a time. You give it each row as a list:",
      {
       code:"with open(\"sales.csv\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"date,item,qty,price\\n\")\n    f.write(\"2026-11-01,banana bread,3,4.50\\n\")\n    f.write('2026-11-01,\"cookies, oat\",12,1.25\\n')\n    f.write(\"2026-11-02,banana bread,2,4.50\\n\")\n    f.write(\"2026-11-02,samosa,10,1.50\\n\")\n\nimport csv\n\nwith open(\"sales.csv\", newline=\"\", encoding=\"utf-8\") as f:\n    rows = list(csv.DictReader(f))\n\nwith open(\"bread.csv\", \"w\", newline=\"\", encoding=\"utf-8\") as f:\n    writer = csv.writer(f)\n    writer.writerow([\"date\", \"qty\"])\n    for row in rows:\n        if row[\"item\"] == \"banana bread\":\n            writer.writerow([row[\"date\"], row[\"qty\"]])\n\nwith open(\"bread.csv\", encoding=\"utf-8\") as f:\n    print(f.read())",
       lang:"py",
       label:"filter_bread.py",
       pylab:"pl-hello"
      },
      {
       list:[
        "The first `with` reads all the rows into a list and closes `sales.csv`.",
        "`open(\"bread.csv\", \"w\", newline=\"\", …)` opens a **new** file for writing. `newline=\"\"` matters here too: without it, Windows adds an extra blank line between rows.",
        "`csv.writer(f)` makes a writer object. `writer.writerow([...])` writes one list as one row, adding commas, and quotes where they are needed.",
        "The last `with` reads `bread.csv` back, so you can check it."
       ]
      },
      {h:"Your turn 3 · works on a phone · about 8 minutes"},
      "Under the setup, type the rest of `filter_bread.py`. The second `writer.writerow(…)` line has 12 spaces in front. After it, press [[kbd:Enter]], [[kbd:Backspace]] 3 times and [[kbd:Enter]] again before the last `with` block. Run it. Expected:",
      {code:"date,qty\n2026-11-01,3\n2026-11-02,2", lang:"txt", label:"Output"},
      "In the Lab you also see `Files created: bread.csv, sales.csv`. Now change it to write the samosa rows with three columns, `date`, `qty` and `price`. Expected: `date,qty,price`, then `2026-11-02,10,1.50`.",
      {
       warn:"Write to a **new** file name, never the file you are reading. Opening the input with `\"w\"` empties it straight away, so a bug can destroy your only copy. Check the new file, and only then decide whether to replace anything."
      }
     ]
    },
    {
     h:"Rows that are dictionaries: DictWriter",
     body:[
      "If your rows are already dictionaries, `csv.DictWriter` writes them by key. You tell it the column order with `fieldnames`:",
      {
       code:"import csv\n\nmembers = [\n    {\"name\": \"Sione\", \"code\": \"00731\"},\n    {\"name\": \"Lucía\", \"code\": \"01200\"},\n]\nwith open(\"members.csv\", \"w\", newline=\"\", encoding=\"utf-8\") as f:\n    writer = csv.DictWriter(f, fieldnames=[\"name\", \"code\"])\n    writer.writeheader()\n    writer.writerows(members)\n\nwith open(\"members.csv\", encoding=\"utf-8\") as f:\n    print(f.read())",
       lang:"py",
       label:"DictWriter",
       pylab:"pl-hello",
       cap:"Prints `name,code`, then `Sione,00731` and `Lucía,01200`. The leading zeros stay, because the codes are strings."
      },
      {
       list:[
        "`fieldnames=[\"name\", \"code\"]` sets the columns and their order.",
        "`writeheader()` writes the header row. `writerows(members)` writes every dictionary in the list, one row each.",
        "The list `members` is spread over four lines. Inside `[ ]` or `{ }`, Python ignores line breaks and the spaces at the start of lines, so you don’t need to type them."
       ]
      },
      {
       tip:"The `csv` module ends each row with `\\r\\n`, the usual line ending for CSV files. Reading the file back with plain `open()` turns them into ordinary line breaks, and every spreadsheet app and text editor reads them fine."
      }
     ]
    },
    {
     h:"Common misconceptions",
     body:[
      {
       list:[
        "**“`per_item[name] = money` adds up.”** It replaces the value each time. Add to the old value with `.get(name, 0) + money`.",
        "**“`per_item[name] += money` works from the start.”** On the first row of each item there is no key yet, so it stops with a `KeyError`.",
        "**“`writerow()` takes a string.”** It takes a list. `writer.writerow(\"bread\")` writes `b,r,e,a,d`, one letter per cell.",
        "**“It’s fine to write the result over the input file.”** Always write to a new file."
       ]
      }
     ]
    }
   ],
   try:[
    {
     id:"t2u9-l8-x1",
     type:"number",
     after:0,
     q:"Under the header `name,amount`, a file has the rows `Ana,5`, `Kenji,3`, `Ana,2` and `Mei,4`. A program does `totals[name] = totals.get(name, 0) + int(row[\"amount\"])` for every row. What is `totals[\"Ana\"]` at the end?",
     answer:7,
     tol:0,
     unit:"",
     why:"Row 1: no key yet, so 0 + 5 = 5. Row 3: 5 + 2 = **7**. Kenji’s and Mei’s rows go into their own keys.",
     wrongs:[
      {v:2, tol:0, why:"That is only Ana’s last row. `.get()` returns the 5 from row 1, and 2 is added to it."},
      {v:14, tol:0, why:"That adds every row. Each name has its own key, so only Ana’s rows go into `totals[\"Ana\"]`."},
      {v:5, tol:0, why:"That is after row 1 only. Row 3 adds another 2."}
     ]
    },
    {
     id:"t2u9-l8-x2",
     type:"order",
     after:3,
     q:"Put the steps for writing a list of dictionaries to `members.csv` with `DictWriter` in order.",
     items:[
      {t:"`with open(\"members.csv\", \"w\", newline=\"\", encoding=\"utf-8\") as f:`", why:"First open a new file for writing, with `newline=\"\"` for the csv module."},
      {t:"`writer = csv.DictWriter(f, fieldnames=[\"name\", \"code\"])`", why:"The writer needs the open file and the column order."},
      {t:"`writer.writeheader()`", why:"The header row goes first, before any data."},
      {t:"`writer.writerows(members)`", why:"Then one row per dictionary."}
     ]
    },
    {
     id:"t2u9-l8-x3",
     type:"mcq",
     after:3,
     q:"Kenji writes `writer.writerow(\"bread\")` with a `csv.writer`. What line appears in his file?",
     options:[
      {
       t:"`b,r,e,a,d`",
       ok:true,
       why:"`writerow()` expects a list of cells. A string is treated as a list of letters, so each letter becomes a cell. He meant `writer.writerow([\"bread\"])`."
      },
      {t:"`bread`", why:"That is what `writerow([\"bread\"])` writes, with the word inside a list."},
      {t:"`\"bread\"`, in quotes", why:"Quotes are only added around values that contain a comma, a quote or a line break."},
      {t:"Nothing: Python stops with a TypeError", why:"A string is accepted, which is why this bug is easy to miss."}
     ]
    },
    {
     id:"t2u9-l2-x4",
     after:3,
     type:"spot",
     q:"Kenji wants a new file with only his choir’s paid members. Tap every line with a **bug or a risk**.",
     ask:"a bug or a risk",
     mono:true,
     parts:[
      "import csv\n",
      {
       t:"with open(\"members.csv\", newline=\"\", encoding=\"utf-8\") as f:",
       flag:false,
       why:"Fine: `newline=\"\"` and an explicit encoding, as the `csv` module expects."
      },
      "\n",
      {t:"    rows = list(csv.DictReader(f))", flag:false, why:"Fine: reads every row into a list of dictionaries."},
      "\n",
      {
       t:"with open(\"members.csv\", \"w\", newline=\"\", encoding=\"utf-8\") as f:",
       flag:true,
       why:"This writes over the input file. If the filter has a bug, the original list is gone. Write to a new name such as `paid.csv`."
      },
      "\n    w = csv.writer(f)\n    for row in rows:\n",
      {
       t:"        if row[\"paid\"] == True:",
       flag:true,
       why:"CSV values are strings, so `row[\"paid\"]` is something like `\"yes\"` or `\"TRUE\"`, never the boolean `True`. This is always false and nobody gets written. Compare with the text actually in the file."
      },
      "\n",
      {t:"            w.writerow([row[\"name\"], row[\"email\"]])", flag:false, why:"Fine: one list per row, which is what `csv.writer` expects."}
     ]
    }
   ],
   apply:{
    intro:"Summarize your own data. Works on a phone in the Python Lab, or on a computer.",
    tasks:[
     {
      t:"A summary file (works on a phone, about 15 minutes)",
      how:[
       "Start from your `spending.csv` program from Lesson 4’s Apply task (or write a new one with at least six rows in three categories).",
       "Total each category with a dictionary and `.get(category, 0)`.",
       "Write the totals to a **new** file `summary.csv` with `csv.writer`: the header `category,total`, then one row per category, with the total formatted as `f\"{money:.2f}\"`.",
       "Read `summary.csv` back and print it. Check that `spending.csv` is unchanged."
      ],
      write:"Paste your summary.csv. Which category was largest?"
     }
    ],
    proof:"A summary CSV, written to a new file, with one total per category."
   },
   read:[{book:"atbs", where:"Chapter 18, “CSV, JSON, and XML Files”: “Writer Objects” and “DictReader and DictWriter CSV Objects”"}]
  },
  {
   id:"t2u9-l9",
   title:"Spreadsheet exports, and JSON",
   minutes:70,
   hook:{
    q:"Tomás double-clicks a members CSV. A spreadsheet app opens it, and he saves it. What can happen to a member code such as `00731`?",
    options:[
     "Nothing: CSV files can’t be changed by an app",
     "It can become `731`, and the saved file keeps the change",
     "It becomes `\"00731\"` with quotes",
     "The app refuses to save a CSV"
    ],
    answer:1,
    reveal:"Spreadsheet apps **guess** what each cell means when they open a CSV, and a code that looks like a number loses its leading zeros. Saving writes the damage into the file. Python never guesses, which makes it a safe way to read CSVs. This lesson also covers two quirks of spreadsheet exports, and JSON, a text format for data that isn’t a flat table."
   },
   goals:[
    "Explain how spreadsheet apps can change CSV data, and why reading with Python keeps it exactly",
    "Read Excel’s “CSV UTF-8” files with `encoding=\"utf-8-sig\"`",
    "Read files that use semicolons and decimal commas",
    "Save and load data as JSON with the `json` module, and choose between CSV and JSON"
   ],
   learn:[
    {
     h:"When spreadsheet apps change your data",
     body:[
      {lead:"Opening a CSV by double-clicking it lets the spreadsheet app guess what each cell is."},
      "**Time for this lesson:** about 15 minutes of reading and about 55 minutes of practice. The practice includes the Your turn tasks, the Try questions, the check questions and the Apply tasks at the end (about 15 minutes). Everything except the second Apply task **works on a phone**.",
      "Digital Foundations Unit 9 showed the damage ({{cell-data-types}}). Codes such as `00731` lose their leading zeros. Some codes and fractions, such as `1-2`, turn into dates. Long ID numbers can be rounded or shown as `1.23E+15`. Save the file, and the changes are written into it.",
      "Python doesn’t guess. The `csv` module gives you each cell exactly as it is stored, and converts only what you convert:",
      {
       code:"import csv\n\nwith open(\"members.csv\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"name,code\\n\")\n    f.write(\"Sione,00731\\n\")\n    f.write(\"Lucía,1-2\\n\")\n\nwith open(\"members.csv\", newline=\"\", encoding=\"utf-8\") as f:\n    for row in csv.DictReader(f):\n        print(row[\"name\"], row[\"code\"])",
       lang:"py",
       label:"codes.py",
       pylab:"pl-hello"
      },
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "Type `codes.py` in the Scratchpad and run it. Expected: `Sione 00731` and `Lucía 1-2`, exactly as written. That makes a short Python program a safe way to look inside, clean or combine CSVs without opening them in a spreadsheet app first.",
      {
       tip:"Keep the original export untouched. Read it with Python and write your results to a new file. [[tidy-data|Tidy data]] ({{tidy-data}}), with one row per record and one value per cell, is also the easiest kind for a program to read."
      }
     ]
    },
    {
     h:"The invisible first character",
     body:[
      "Excel can save a file as **CSV UTF-8**. That format starts the file with a hidden marker called a **[[byte-order-mark|byte order mark]]** (BOM). It is invisible in a spreadsheet, but Python sees it. This program makes such a file (the `utf-8-sig` encoding writes the marker) and reads it back with plain `utf-8`:",
      {
       code:"import csv\n\nwith open(\"export.csv\", \"w\", encoding=\"utf-8-sig\") as f:\n    f.write(\"name,code\\n\")\n    f.write(\"Sione,00731\\n\")\n\nwith open(\"export.csv\", newline=\"\", encoding=\"utf-8\") as f:\n    for row in csv.DictReader(f):\n        print(row)",
       lang:"py",
       label:"bom.py",
       pylab:"pl-hello",
       cap:"Prints `{'\\ufeffname': 'Sione', 'code': '00731'}`."
      },
      "`\\ufeff` is how Python shows the marker. It is stuck to the first column name, so `row[\"name\"]` stops with `KeyError: 'name'`. The fix: read with `encoding=\"utf-8-sig\"`. It removes the marker if it is there, and works fine if it isn’t.",
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "Type `bom.py` and run it. You see `'\\ufeffname'`. Now change the **second** `encoding=\"utf-8\"` (the one for reading) to `encoding=\"utf-8-sig\"` and run again. Expected: `{'name': 'Sione', 'code': '00731'}`."
     ]
    },
    {
     h:"Semicolons and decimal commas",
     body:[
      "Where a comma is the decimal mark (`3,50` for three and a half), many programs separate cells with semicolons. Tell the `csv` module with `delimiter=\";\"`, and turn `3,50` into `3.50` before `float()`:",
      {
       code:"import csv\n\nwith open(\"fees.csv\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"name;fee\\n\")\n    f.write(\"Ana;3,50\\n\")\n    f.write(\"Tomás;12,00\\n\")\n\ntotal = 0\nwith open(\"fees.csv\", newline=\"\", encoding=\"utf-8\") as f:\n    for row in csv.DictReader(f, delimiter=\";\"):\n        total += float(row[\"fee\"].replace(\",\", \".\"))\nprint(f\"Total: {total:.2f}\")",
       lang:"py",
       label:"fees.py",
       pylab:"pl-hello",
       cap:"Prints `Total: 15.50`."
      },
      {
       list:[
        "`delimiter=\";\"` tells the reader which character separates the cells. Without it, the reader splits on commas and `3,50` is cut in two.",
        "`.replace(\",\", \".\")` swaps the decimal comma for a point, because `float()` only understands points."
       ]
      }
     ]
    },
    {
     h:"JSON: for data that isn’t a flat table",
     body:[
      "CSV suits tables, where every row has the same columns. Settings, an event with a list of teams inside it, or data from a web service often has lists and dictionaries **inside** each other. For that, the usual text format is **[[json|JSON]]** (JavaScript Object Notation). It looks almost exactly like Python’s dictionaries and lists, and Python’s built-in `json` module converts between the two:",
      {
       code:"import json\n\nevent = {\"title\": \"Quiz night\", \"seats\": 40,\n         \"teams\": [\"Owls\", \"Foxes\"], \"paid\": False}\ntext = json.dumps(event, indent=2)\nprint(text)\nback = json.loads(text)\nprint(back[\"teams\"][0])",
       lang:"py",
       label:"Python to JSON and back",
       pylab:"pl-hello"
      },
      "It prints the event as JSON text, then `Owls`:",
      {
       code:"{\n  \"title\": \"Quiz night\",\n  \"seats\": 40,\n  \"teams\": [\n    \"Owls\",\n    \"Foxes\"\n  ],\n  \"paid\": false\n}\nOwls",
       lang:"txt",
       label:"Output"
      },
      {
       list:[
        "`json.dumps()` means “dump to a string”: it turns Python data into JSON text. `indent=2` puts each item on its own line.",
        "JSON uses double quotes only, and writes `true`, `false` and `null` where Python writes `True`, `False` and `None`.",
        "`json.loads()` means “load from a string”: JSON text back into Python data."
       ]
      },
      "To use files, drop the `s`: `json.dump(data, f)` writes and `json.load(f)` reads.",
      {
       code:"import json\n\nsettings = {\"city\": \"Lagos\", \"units\": \"metric\"}\nwith open(\"settings.json\", \"w\", encoding=\"utf-8\") as f:\n    json.dump(settings, f, indent=2)\n\nwith open(\"settings.json\", encoding=\"utf-8\") as f:\n    loaded = json.load(f)\nprint(loaded[\"city\"])",
       lang:"py",
       label:"settings.py",
       pylab:"pl-hello",
       cap:"Prints `Lagos`. `settings.json` is a readable text file."
      },
      {h:"Your turn 3 · works on a phone · about 7 minutes"},
      "Type `settings.py` and run it. Expected: `Lagos`, and `Files created: settings.json`. Then add a list to the settings, `\"stops\": [\"Market\", \"Library\"]`, and print `loaded[\"stops\"][1]`. Expected: `Library`.",
      {
       tip:"`json.dumps` writes letters like “í” as codes such as `\\u00ed`, unless you add `ensure_ascii=False`. Either way, `json.loads` turns them back into the right letters."
      }
     ]
    },
    {
     h:"CSV or JSON?",
     body:[
      {
       table:[
        ["", "CSV", "JSON"],
        ["Shape", "One flat table", "Lists and dictionaries inside each other"],
        ["Numbers", "Always read as text", "Numbers stay numbers; so do `true`, `false`, `null`"],
        ["Opens in", "Spreadsheets, text editors", "Text editors, browsers, code"],
        ["Typical use", "Exports, records, lists of people or sales", "Settings, web data, saving a program’s state"]
       ]
      },
      {
       list:[
        "**“Opening a CSV in a spreadsheet and saving it changes nothing.”** The app may already have changed codes, dates and long numbers when it opened the file.",
        "**“`'\\ufeffname'` is a typo in the header.”** It is the byte order mark. Read with `utf-8-sig`.",
        "**“JSON and Python dictionaries are the same thing.”** JSON is text with stricter rules: double quotes only, and `true`, `false`, `null`."
       ]
      }
     ]
    }
   ],
   try:[
    {
     id:"t2u9-l2-x6",
     after:1,
     type:"mcq",
     q:"Amara’s script reads a CSV her colleague saved from Excel as “CSV UTF-8”. `row[\"name\"]` fails with `KeyError: 'name'`, but printing the row shows `{'\\ufeffname': 'Amara', …}`. What’s the cleanest fix?",
     options:[
      {
       t:"Open the file with `encoding=\"utf-8-sig\"`",
       ok:true,
       why:"Right. `\\ufeff` is the byte order mark Excel puts at the start of “CSV UTF-8” files. The `utf-8-sig` encoding removes it, and it also reads files without one."
      },
      {t:"Rename the column in Excel and save again", why:"Saving from Excel again adds the same marker. The fix belongs in how Python reads the file."},
      {t:"Use `row[\"Name\"]` with a capital N", why:"The key isn’t capitalized differently; it has an invisible character in front. A capital N makes another KeyError."},
      {t:"Switch to `csv.reader` and use `split(\",\")`", why:"That swaps a clean reader for a fragile one and still leaves the marker stuck to the first value."}
     ]
    },
    {
     id:"t2u9-l9-x1",
     type:"mcq",
     after:3,
     q:"What does `print(json.dumps({\"paid\": True, \"note\": None}))` show?",
     options:[
      {t:"`{\"paid\": true, \"note\": null}`", ok:true, why:"JSON writes `true` and `null` in lower case, and always uses double quotes."},
      {t:"`{'paid': True, 'note': None}`", why:"That is how Python prints a dictionary. `json.dumps` writes JSON text instead."},
      {t:"`{\"paid\": \"True\", \"note\": \"None\"}`", why:"JSON keeps them as real values, not as text in quotes."},
      {t:"An error, because JSON can’t store None", why:"JSON has `null` for exactly this."}
     ]
    },
    {
     id:"t2u9-l2-x5",
     after:4,
     type:"sort",
     q:"CSV or JSON? Sort each piece of data by the format that fits it best.",
     buckets:["CSV", "JSON"],
     items:[
      {
       t:"A list of 300 sales, each with a date, item, quantity and price",
       b:0,
       why:"Same columns for every record: a flat table, ideal for CSV, and it opens in any spreadsheet."
      },
      {t:"An app’s settings: a city, a units choice, and a list of favorite stops", b:1, why:"A list inside a dictionary is nested data, which JSON handles naturally."},
      {t:"A class register: one row per student with name and three test scores", b:0, why:"Fixed columns for every student: a table."},
      {
       t:"A recipe with a title, a list of ingredients (each with amount and unit) and a list of steps",
       b:1,
       why:"Lists of dictionaries inside a dictionary are nested. Flattening it into one table would be awkward."
      },
      {
       t:"Data a weather service sends back to a program, with nested readings for each hour",
       b:1,
       why:"Web services usually send JSON, because it carries nesting and real numbers."
      },
      {t:"A bank statement export to open in a spreadsheet", b:0, why:"Spreadsheets open CSVs directly, and a statement is a simple table."}
     ]
    },
    {
     id:"t2u9-l2-x3",
     after:4,
     type:"match",
     q:"Match each job with the tool that fits it best.",
     pairs:[
      ["Read a CSV and refer to columns by their header names", "`csv.DictReader`", "It turns each row into a dictionary keyed by the header row."],
      ["Write rows given as lists, such as `[\"2026-11-01\", \"3\"]`", "`csv.writer`", "`writerow` takes one list per row and handles the quoting."],
      ["Write rows that are dictionaries, with a header", "`csv.DictWriter`", "Give it `fieldnames`, call `writeheader()`, then `writerows()`."],
      ["Save settings with a list inside a dictionary", "`json.dump`", "Nested data fits JSON, not a flat CSV table."],
      ["Read a CSV saved by Excel as “CSV UTF-8”", "`encoding=\"utf-8-sig\"`", "It removes the hidden byte order mark, so the first column name is correct."]
     ]
    }
   ],
   apply:{
    intro:"See the difference between a spreadsheet and Python for yourself, and save something as JSON.",
    tasks:[
     {
      t:"Save something as JSON (works on a phone, about 10 minutes)",
      how:[
       "Make a dictionary of your own: a recipe with a title, a number of servings, and a list of ingredients.",
       "Save it with `json.dump(…, indent=2)` and `encoding=\"utf-8\"`. Load it back with `json.load` and print the second ingredient.",
       "Print the file’s text too, with `f.read()`, to see what JSON looks like."
      ],
      write:"Which line of the JSON text shows the servings?"
     },
     {
      t:"Watch a spreadsheet change a code (needs a computer, about 10 minutes)",
      how:{
       win:[
        "Write a small CSV with Python, with a `code` column holding `00731` and `1-2`. Save it as `codes.csv` (in a folder you can find, as in Lesson 1’s Apply task).",
        "Double-click `codes.csv` to open it in Excel (or open it in LibreOffice Calc with default settings). Look at the code column. Newer Excel versions may first ask whether to convert the data; that question is this very problem. Choose to convert, to see the damage.",
        "Close **without saving**. Then read the same file with Python and print the codes."
       ],
       mac:[
        "Write `codes.csv` with Python, with `00731` and `1-2` in a `code` column.",
        "Open it in Numbers, Excel or LibreOffice with default settings and look at the codes. If Excel asks whether to convert the data, choose to convert, to see the damage.",
        "Close **without saving**, then print the codes with Python."
       ],
       chromeos:[
        "Write `codes.csv` with Python in the Linux environment, with `00731` and `1-2` in a `code` column.",
        "Upload it to Google Drive and open it with Google Sheets. Look at the codes.",
        "Then print the codes with Python."
       ],
       phone:[
        "Phone spreadsheet apps guess too. In the Python Lab, write a CSV with `00731` and `1-2` in a code column, read it back and print it: Python keeps them exactly.",
        "If you have Google Sheets on your phone, you can also type `00731` and `1-2` into two cells and see what the app shows."
       ]
      },
      write:"What did the spreadsheet show for 00731 and 1-2? What did Python show?"
     }
    ],
    proof:"A JSON file you saved and loaded back, and a note comparing how a spreadsheet and Python showed the same codes."
   },
   read:[{book:"atbs", where:"Chapter 18, “CSV, JSON, and XML Files”: “JSON”, “Reading JSON Data” and “Writing JSON Data”"}]
  },
  {
   id:"t2u9-l3",
   title:"Renaming many files: the dry run",
   minutes:80,
   hook:{
    q:"Tomás wants a script to rename 300 vacation photos. What should the **first** version of the script do?",
    options:[
     "Rename all 300 at once, to save time",
     "Print what it would rename, and change nothing",
     "Delete the old names first, then rename",
     "Ask him to confirm each photo, one at a time"
    ],
    answer:1,
    reveal:"Print the plan and change nothing. That is a **dry run**. A script does exactly what its code says, to every file, in a second, so you check its plan before you let it act. This lesson builds a photo renamer that does a dry run by default."
   },
   goals:[
    "Decide whether a task is worth automating, and write its rule in plain words, including the awkward cases",
    "Make practice files with `touch()` and select files with `glob()` and `sorted()`",
    "Plan new names with `with_name()` and zero-padded numbers such as `001`",
    "Write a renamer that does a dry run by default, and rename for real only after checking the plan"
   ],
   learn:[
    {
     h:"What’s worth automating",
     body:[
      {lead:"Computers are very good at doing the same small thing hundreds of times, the same way every time."},
      "**Time for this lesson:** about 15 minutes of reading and about 65 minutes of practice. The practice includes the Your turn tasks, the Lab challenge, the Try questions, the check questions and the Apply task at the end (about 15 minutes). Everything **works on a phone**; the Apply task also has computer steps.",
      "**[[py-automation|Automation]]** means handing a repetitive job to a program. Good candidates have three things in common. The job is **repetitive** (300 photos, 50 files a week). The **rule is clear** enough to write down. Doing it by hand is slow or error-prone. Examples:",
      {
       list:[
        "Renaming a phone’s `IMG_0412.jpg`, `IMG_0413.jpg`… to `beach-001.jpg`, `beach-002.jpg`… after a trip.",
        "Sorting a cluttered Downloads folder into Documents, Pictures and Archives (Lesson 9).",
        "Combining twelve monthly CSV exports into one file for the year.",
        "Making a personal certificate for each of the 40 people on a course list."
       ]
      },
      "A program you run to do a job like this is often called a **[[script]]**: one `.py` file, run from start to finish. Before writing one, ask how often you will do the job and how long it takes by hand. A rename you do once, for ten files, is quicker by hand. One you do every month for hundreds of files is worth an hour of scripting.",
      {key:"A script does exactly what it says, very fast, with no common sense. A mistake that would cost you one file by hand can cost you all of them by script."}
     ]
    },
    {
     h:"Plan the rule, including the awkward cases",
     body:[
      "Tomás wants his vacation photos renamed. Write the rule in plain words first:",
      {
       ex:"Take every file in the photos folder whose name starts with IMG_.\nIn name order, rename them beach-001, beach-002, beach-003…\nKeep each file’s extension, in lower case.\nNever replace a file that already exists.",
       label:"The rule, in words"
      },
      "Then list the awkward cases, because that is where scripts go wrong:",
      {
       list:[
        "**Other files** in the folder (`notes.txt`, a screenshot). The rule says “starts with `IMG_`”, so they are left alone.",
        "**Upper-case extensions.** Phones and cameras often save `.JPG`. `.suffix.lower()` gives `.jpg` whatever the case.",
        "**Order.** Python doesn’t promise any order when it lists a folder, so `sorted()` makes `IMG_0412` come before `IMG_0413` every time.",
        "**Names already taken.** If `beach-001.jpg` exists, renaming onto it could destroy a photo. The script must check.",
        "**Number width.** `beach-10` sorts before `beach-2` in a file list. Padding with zeros (`beach-002`, `beach-010`) keeps them in order."
       ]
      },
      "Inside an f-string, `{number:03}` pads a whole number with zeros to three digits: 7 becomes `007` and 42 becomes `042`."
     ]
    },
    {
     h:"Practice files and glob",
     body:[
      "Never practice on real photos. In the Lab, a program can make empty practice files in a second. **Empty** files are enough, because renaming only looks at names:",
      {
       code:"from pathlib import Path\n\nfolder = Path(\"photos\")\nfolder.mkdir(exist_ok=True)\nfor name in [\"IMG_0412.jpg\", \"IMG_0413.JPG\", \"IMG_0415.jpg\", \"notes.txt\"]:\n    (folder / name).touch()\n\nfor p in sorted(folder.glob(\"IMG_*\")):\n    print(p.name)",
       lang:"py",
       label:"make_photos.py",
       pylab:"pl-hello"
      },
      {
       list:[
        "`folder.mkdir(exist_ok=True)` makes the `photos` folder (Lesson 3).",
        "`(folder / name).touch()` creates an empty file with that name, like the shell’s `touch` command in Unit 6. The brackets make Python join the path first and then call `.touch()` on it.",
        "`folder.glob(\"IMG_*\")` finds the paths in `photos` whose names match a **pattern**. `*` means “any characters, or none”, so `IMG_*` matches every name that starts with `IMG_`.",
        "`sorted()` puts them in name order."
       ]
      },
      {h:"Your turn 1 · works on a phone · about 7 minutes"},
      "Type `make_photos.py` in the Scratchpad and run it. Expected: `IMG_0412.jpg`, `IMG_0413.JPG` and `IMG_0415.jpg`, but not `notes.txt`. Then change the pattern to `\"*.txt\"` and run again. Expected: only `notes.txt`. Change it back to `\"IMG_*\"`."
     ]
    },
    {
     h:"The dry-run renamer",
     body:[
      "A **[[dry-run|dry run]]** means running the script so that it **prints what it would do** without doing it. You read the plan, and only when it is right do you let it act. Delete the last two lines of `make_photos.py` (the `for p in sorted…` loop) and add the renamer underneath:",
      {
       code:"from pathlib import Path\n\nfolder = Path(\"photos\")\nfolder.mkdir(exist_ok=True)\nfor name in [\"IMG_0412.jpg\", \"IMG_0413.JPG\", \"IMG_0415.jpg\", \"notes.txt\"]:\n    (folder / name).touch()\n\nDRY_RUN = True\n\nphotos = sorted(folder.glob(\"IMG_*\"))\nnumber = 1\nfor old in photos:\n    ext = old.suffix.lower()\n    new = old.with_name(f\"beach-{number:03}{ext}\")\n    if new.exists():\n        print(\"Skip, already exists:\", new.name)\n    elif DRY_RUN:\n        print(\"Would rename\", old.name, \"->\", new.name)\n    else:\n        old.rename(new)\n        print(\"Renamed\", old.name, \"->\", new.name)\n    number += 1\nprint(len(photos), \"files matched\")",
       lang:"py",
       label:"rename_photos.py",
       pylab:"pl-hello",
       cap:"Prints `Would rename IMG_0412.jpg -> beach-001.jpg`, then the same for `IMG_0413.JPG` (to `beach-002.jpg`) and `IMG_0415.jpg` (to `beach-003.jpg`), then `3 files matched`. Nothing is renamed."
      },
      {
       list:[
        "`DRY_RUN = True` at the top is a **switch**. Writing a setting’s name in capitals is a common habit: it tells readers “this is a setting, not a value that changes as the program runs”. While it is `True`, the script only prints.",
        "`old.with_name(…)` gives a new path in the **same folder** with a different name. It doesn’t touch the disk: it is only a path.",
        "The `if new.exists()` check comes **first**, so a name clash is reported and skipped, in a dry run and in a real run.",
        "`old.rename(new)` renames the file on the disk. It only runs when `DRY_RUN` is `False`.",
        "The last line reports how many files matched. A script that prints nothing at all leaves you wondering whether it ran."
       ]
      },
      {h:"Your turn 2 · works on a phone · about 10 minutes"},
      "Type the renamer under your practice-file lines. It has `if`, `elif` and `else` inside a `for` loop, so watch the spaces: after `if new.exists():` press [[kbd:Enter]] (8 spaces) and type the `print`. Then press [[kbd:Enter]] and [[kbd:Backspace]] once (back to 4 spaces) before typing `elif DRY_RUN:`. Do the same before `else:`. After the last `print`, press [[kbd:Enter]] and [[kbd:Backspace]] once for `number += 1`, then [[kbd:Enter]] and [[kbd:Backspace]] once again for the last line, at the left edge. Run it and compare with the caption."
     ]
    },
    {
     h:"The real run",
     body:[
      {
       fig:"<svg viewBox=\"0 0 340 404\"><defs><marker id=\"t2u9a2\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0,0 L10,5 L0,10 z\"/></marker></defs><rect class=\"d-lup\" x=\"40\" y=\"10\" width=\"220\" height=\"40\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"150\" y=\"28\" text-anchor=\"middle\">1. Back up the folder</text><text class=\"s\" x=\"150\" y=\"44\" text-anchor=\"middle\">a copy you could restore</text><path class=\"d-ink\" d=\"M150,50 L150,72\" stroke-width=\"2\" marker-end=\"url(#t2u9a2)\"/><rect class=\"d-gold\" x=\"40\" y=\"76\" width=\"220\" height=\"40\" rx=\"6\" stroke-width=\"2\"/><text x=\"150\" y=\"94\" text-anchor=\"middle\">2. Dry run</text><text class=\"s\" x=\"150\" y=\"110\" text-anchor=\"middle\">print “Would rename A -&gt; B”</text><path class=\"d-ink\" d=\"M150,116 L150,138\" stroke-width=\"2\" marker-end=\"url(#t2u9a2)\"/><path class=\"d-panel\" d=\"M150,142 L260,180 L150,218 L40,180 Z\" stroke-width=\"2\"/><text x=\"150\" y=\"176\" text-anchor=\"middle\">3. Is the plan right?</text><text class=\"s\" x=\"150\" y=\"194\" text-anchor=\"middle\">files, names, clashes</text><path class=\"d-ink\" d=\"M260,180 L300,180 L300,96 L264,96\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t2u9a2)\"/><text class=\"s\" x=\"306\" y=\"150\">no:</text><text class=\"s\" x=\"306\" y=\"164\">fix</text><text class=\"s\" x=\"306\" y=\"178\">the</text><text class=\"s\" x=\"306\" y=\"192\">rule</text><path class=\"d-ink\" d=\"M150,218 L150,248\" stroke-width=\"2\" marker-end=\"url(#t2u9a2)\"/><text class=\"s\" x=\"158\" y=\"238\">yes</text><rect class=\"d-sage\" x=\"40\" y=\"252\" width=\"220\" height=\"40\" rx=\"6\" stroke-width=\"2\"/><text x=\"150\" y=\"270\" text-anchor=\"middle\">4. Real run</text><text class=\"s\" x=\"150\" y=\"286\" text-anchor=\"middle\">DRY_RUN = False, or --go</text><path class=\"d-ink\" d=\"M150,292 L150,314\" stroke-width=\"2\" marker-end=\"url(#t2u9a2)\"/><rect class=\"d-soft\" x=\"40\" y=\"318\" width=\"220\" height=\"40\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"150\" y=\"336\" text-anchor=\"middle\">5. Check the result</text><text class=\"s\" x=\"150\" y=\"352\" text-anchor=\"middle\">a second run changes nothing</text><text class=\"s\" x=\"10\" y=\"384\">Keep the backup until you’re sure</text><text class=\"s\" x=\"10\" y=\"400\">everything is where it should be.</text></svg>",
       alt:"A flowchart. 1: back up the folder, a copy you could restore. 2: dry run, printing Would rename A to B. 3: a decision, is the plan right, checking files, names and clashes. If no, an arrow loops back to the dry run, labeled fix the rule. If yes, 4: real run, with DRY_RUN set to False or the --go option. 5: check the result. A second run changes nothing. A note says keep the backup until you’re sure everything is where it should be.",
       cap:"The safe loop: copy, rehearse, check, then act, then check again. Lesson 8 covers the backup."
      },
      "When the plan is right, switch the dry run off. Add two lines at the very end, to list the folder afterwards:",
      {code:"for p in sorted(folder.iterdir()):\n    print(p.name)", lang:"py", label:"Add at the end", pylab:"pl-hello"},
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "Change `DRY_RUN = True` to `DRY_RUN = False`, add the two lines above at the end, and run. Expected: three lines starting `Renamed`, then `3 files matched`, then the folder’s contents:",
      {code:"beach-001.jpg\nbeach-002.jpg\nbeach-003.jpg\nnotes.txt", lang:"txt", label:"End of the output"},
      "`IMG_0413.JPG` became `beach-002.jpg`, with a lower-case extension, and `notes.txt` was left alone. In the Lab the folder is rebuilt every time you press ▶ Run, so you can repeat this as often as you like. On a computer you can’t: a real run really renames.",
      {lab:"pl-rename", t:"Challenge 21, Plan a rename (dry run): print the plan for a folder of photos (works on a phone)"}
     ]
    },
    {
     h:"Common misconceptions",
     body:[
      {
       list:[
        "**“A dry run is a test on an empty folder.”** It runs on the real files and only prints what it would do.",
        "**“`with_name()` renames the file.”** It only builds a new path. `rename()` changes the disk.",
        "**“`glob(\"*\")` is a safe way to pick files.”** It matches everything, subfolders too. Make the pattern as narrow as the rule.",
        "**“Folder listings come out in name order.”** They come in no promised order. Use `sorted()`.",
        "**“Automating saves time on every task.”** Writing and checking a script takes time too. It pays off for big or repeated jobs."
       ]
      }
     ]
    }
   ],
   try:[
    {
     id:"t2u9-l3-x8",
     type:"sort",
     after:2,
     q:"Which names does `folder.glob(\"IMG_*\")` match?",
     buckets:["Matches", "Doesn’t match"],
     items:[
      {t:"`IMG_0412.jpg`", b:0, why:"It starts with `IMG_`, and `*` covers the rest."},
      {t:"`IMG_0413.JPG`", b:0, why:"The pattern only checks the start of the name; the extension can be anything."},
      {t:"`IMG_notes.txt`", b:0, why:"It starts with `IMG_` too, so it matches, even though it isn’t a photo. Patterns match names, not contents."},
      {t:"`beach-001.jpg`", b:1, why:"It doesn’t start with `IMG_`."},
      {t:"`Screenshot_IMG_1.png`", b:1, why:"`IMG_` is in the middle. The pattern has no `*` before `IMG_`, so the name must start with it."},
      {t:"`notes.txt`", b:1, why:"It doesn’t start with `IMG_`."}
     ]
    },
    {
     id:"t2u9-l3-x2",
     after:3,
     type:"number",
     q:"`photos` contains `IMG_0001.jpg`, `IMG_0002.JPG`, `IMG_0003.jpg`, `notes.txt`, `beach-001.jpg` and `Screenshot.png`. Tomás runs `rename_photos.py` (from this lesson) with `DRY_RUN = True` on a Mac. How many lines start with **“Would rename”**?",
     answer:2,
     tol:0,
     unit:"lines",
     why:"`glob(\"IMG_*\")` matches the three IMG files. The first would become `beach-001.jpg`, which already exists, so it prints “Skip, already exists”. The other two print “Would rename”: **2**.",
     wrongs:[
      {v:3, tol:0, why:"Three files match `IMG_*`, but the first one’s new name, `beach-001.jpg`, is already taken, so the script prints “Skip” for it instead."},
      {v:6, tol:0, why:"The pattern only matches names starting with `IMG_`. `notes.txt`, `beach-001.jpg` and `Screenshot.png` are left alone."},
      {
       v:0,
       tol:0,
       why:"`DRY_RUN = True` still prints the plan; it just doesn’t rename. And `IMG_0002.JPG` matches too: the pattern checks the start of the name, not the extension."
      }
     ]
    },
    {
     id:"t2u9-l3-x5",
     after:3,
     type:"spot",
     q:"Dmitri wrote a quick script to move his old screenshots. Tap every line that makes it **risky**.",
     ask:"risky",
     mono:true,
     parts:[
      "from pathlib import Path\n",
      {
       t:"pics = Path(\"C:/Users/Dmitri/Pictures\")",
       flag:false,
       why:"Fine: forward slashes avoid the backslash trap, and an absolute path doesn’t depend on the working directory."
      },
      "\n",
      {
       t:"for p in pics.glob(\"*\"):",
       flag:true,
       why:"`*` matches everything, not just screenshots: photos, documents and subfolders too. The rule should select only what needs moving, such as `Screenshot*`."
      },
      "\n",
      {
       t:"    p.rename(pics / \"old\" / p.name)",
       flag:true,
       why:"It acts straight away with no dry run, no `exists()` check for clashes, and the `old` folder must already exist. Print the plan first."
      },
      "\n",
      {t:"    print(\"moved\", p.name)", flag:false, why:"Printing what happened is good practice; the trouble is that nothing was checked before it happened."}
     ]
    },
    {
     id:"t2u9-l3-x7",
     after:4,
     type:"explain",
     q:"Explain why a script that renames hundreds of photos should do a dry run by default, and name one other habit that keeps it safe.",
     hint:"What does a script have that you don’t? What doesn’t it have?",
     model:"A script does exactly what it says, very fast, with no common sense. So a mistake that would cost one file by hand can cost all of them. A dry run prints what the script would do, such as each old name and its new name, without changing anything. You read the plan. Only when it is right do you switch the dry run off (for example with `DRY_RUN = False` or a `--go` option). Other safety habits help too. Check whether the new name already exists before renaming, because a rename can silently replace a file. Keep a backup copy. Make the script safe to run twice.",
     points:[
      "Says a script repeats any mistake across every file, very fast",
      "Explains that a dry run prints the plan without changing anything",
      "Says to switch to a real run only after checking the plan",
      "Names another habit: checking for name clashes, a backup, or making it safe to run twice"
     ]
    }
   ],
   apply:{
    intro:"Build a renamer for files of your own choosing. Use practice files, never real photos.",
    tasks:[
     {
      t:"Your own renamer (works on a phone, about 15 minutes)",
      how:[
       "In the Lab, make practice files for a job you might really do, for example scans called `scan001.pdf`, `scan002.PDF`, `scan003.pdf` that should become `receipt-01.pdf`, `receipt-02.pdf`…",
       "Write the rule in plain words first, with the awkward cases.",
       "Adapt `rename_photos.py`: change the pattern, the new name and the padding (`{number:02}` gives two digits).",
       "Run the dry run, read every line, then switch it off and list the folder."
      ],
      write:"Your rule in words, and the dry-run output."
     },
     {
      t:"On a computer (needs a computer, about 15 minutes)",
      how:[
       "Make a folder `scripts` in Documents, and inside it a folder `photos`. Make three empty practice files in `photos`, for example by running `make_photos.py` once (it only creates files).",
       "Save `rename_photos.py` (without the practice-file lines) in `scripts`, next to `photos`, and add `from pathlib import Path` and `folder = Path(\"photos\")` at the top.",
       "Run it with your editor’s Run button. Read the dry run, then set `DRY_RUN = False` and run it once. Look at the folder in File Explorer or Finder."
      ],
      write:"Did the real run do exactly what the dry run said?"
     }
    ],
    proof:"A dry-run printout for files you chose, and the folder listing after the real run."
   },
   read:[
    {
     book:"atbs",
     where:"Chapter 11, “Organizing Files”: “The shutil Module” (copying, moving and renaming)",
     note:"The book recommends a dry run before any copy, move, rename or delete: comment out the real action and print instead."
    }
   ]
  },
  {
   id:"t2u9-l10",
   title:"Safe to run twice: clashes and backups",
   minutes:75,
   hook:{
    q:"A script renames 300 photos. Because of a bug, two photos are given the same new name, `beach-007.jpg`. What does Python’s `rename()` do with the second one?",
    options:[
     "It always refuses and stops with an error",
     "It always adds “(1)” to the name, like a file manager does",
     "On macOS and Linux it silently replaces the first photo; on Windows it stops with an error",
     "It asks you whether to replace the file"
    ],
    answer:2,
    reveal:"On macOS and Linux, `rename()` replaces an existing file that has that name, without asking, so one photo is simply gone. On Windows it stops with `FileExistsError` instead. Scripts don’t ask and don’t add “(1)”: they do exactly what the code says. This lesson covers name clashes, backups, and scripts that do no harm when they run a second time."
   },
   goals:[
    "Explain what `rename()` does when the new name is taken, on each system, and check with `exists()` first",
    "Avoid deleting in first versions of a script, and know that Python’s delete skips the Recycle Bin or Trash",
    "Back up a folder with `shutil.copytree()` and a dated name",
    "Explain what makes a script safe to run twice (idempotent), and test it by running it twice"
   ],
   learn:[
    {
     h:"Name clashes: what rename really does",
     body:[
      {lead:"Lesson 7’s renamer checks `new.exists()` before renaming. Here is what happens without that check."},
      "**Time for this lesson:** about 15 minutes of reading and about 60 minutes of practice. The practice includes the Your turn tasks, the Try questions, the check questions and the Apply task at the end (about 15 minutes). Everything **works on a phone**.",
      "The Lab runs Python on a Linux-like system, so it behaves like macOS and Linux. This program makes two small text files that stand in for photos, then renames one onto the other’s name:",
      {
       code:"from pathlib import Path\n\nfor name in [\"beach-001.jpg\", \"IMG_0420.jpg\"]:\n    with open(name, \"w\", encoding=\"utf-8\") as f:\n        f.write(\"photo of \" + name + \"\\n\")\n\nPath(\"IMG_0420.jpg\").rename(\"beach-001.jpg\")\n\nfor p in sorted(Path(\".\").iterdir()):\n    print(p.name)\nwith open(\"beach-001.jpg\", encoding=\"utf-8\") as f:\n    print(f.read())",
       lang:"py",
       label:"clash.py",
       pylab:"pl-hello"
      },
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      "Type `clash.py` and run it. Expected:",
      {code:"beach-001.jpg\nphoto of IMG_0420.jpg", lang:"txt", label:"Output"},
      "Only one file is left, and it holds the **new** photo. The old `beach-001.jpg` was replaced without a word. On Windows the same `rename()` stops with `FileExistsError` instead.",
      {
       table:[
        ["Call", "If the new name is free", "If the new name is taken"],
        ["`old.rename(new)`", "Renames", "macOS, Linux and the Lab: silently replaces it. Windows: `FileExistsError`"],
        ["`old.replace(new)`", "Renames", "Replaces it on every system, on purpose"]
       ]
      },
      "So a renaming script should **check `new.exists()` itself** and decide what to do: skip, or stop. Don’t rely on whatever the operating system happens to do. And two of your **own** planned names can be the same, for example two photos taken in the same second that both become `2026-08-14-10-31.jpg`. The dry run is where you spot that.",
      {
       warn:"Deleting with Python (`Path.unlink()` for a file, `shutil.rmtree()` for a folder) skips the Recycle Bin or Trash: there is no undo. Leave deleting out of your first versions. Move files to a “to-delete” folder instead, look at it, and empty it yourself."
      }
     ]
    },
    {
     h:"Back up first",
     body:[
      "Before a real run on files you care about, make a copy. The `shutil` module (“shell utilities”, built in) copies a whole folder with `copytree()`:",
      {
       code:"import shutil\nfrom datetime import date\nfrom pathlib import Path\n\nPath(\"photos\").mkdir(exist_ok=True)\n(Path(\"photos\") / \"IMG_0412.jpg\").touch()\n\nbackup = f\"photos-backup-{date.today()}\"\nshutil.copytree(\"photos\", backup)\nprint(\"Copied to\", backup)\nshutil.copytree(\"photos\", backup)",
       lang:"py",
       label:"backup.py",
       pylab:"pl-hello"
      },
      {
       list:[
        "`date.today()` gives today’s date, which shows in the form `2026-12-01` (year, month, day). Putting it in the backup’s name tells you when it was made.",
        "`shutil.copytree(\"photos\", backup)` copies the folder and everything in it to a new folder.",
        "The second `copytree()` with the same name stops with an error: it refuses to overwrite an existing backup."
       ]
      },
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "Type `backup.py` and run it. Expected, with today’s date: `Copied to photos-backup-2026-12-01`, then `FileExistsError: [Errno 20] File exists: 'photos-backup-2026-12-01' (line 11)`. The error is the point: an old backup can’t be overwritten by accident. Delete the last line and run again: now there is no error, and the Lab lists the files it created, including `photos-backup-…/IMG_0412.jpg`.",
      "For real photos, also make sure you have the cloud or external-drive backup you rely on anyway ({{backup}})."
     ]
    },
    {
     h:"Safe to run twice",
     body:[
      "Scripts get run twice by accident all the time: a double-click, the up arrow in a terminal, a scheduled job that runs again. A script is **[[idempotent]]** if running it twice leaves things exactly as running it once did. Programmers use the long word; the plain idea is “a second run does no harm”.",
      "Lesson 7’s renamer is idempotent. After the first run, no file starts with `IMG_` any more, so a second run finds nothing to do. You can see this in the Lab by putting the renamer in a function and calling it twice in one program:",
      {
       code:"from pathlib import Path\n\nfolder = Path(\"photos\")\nfolder.mkdir(exist_ok=True)\nfor name in [\"IMG_0412.jpg\", \"IMG_0413.JPG\", \"IMG_0415.jpg\"]:\n    (folder / name).touch()\n\ndef rename_all():\n    photos = sorted(folder.glob(\"IMG_*\"))\n    number = 1\n    for old in photos:\n        new = old.with_name(f\"beach-{number:03}{old.suffix.lower()}\")\n        if new.exists():\n            print(\"Skip, already exists:\", new.name)\n        else:\n            old.rename(new)\n            print(\"Renamed\", old.name, \"->\", new.name)\n        number += 1\n    print(len(photos), \"files matched\")\n\nrename_all()\nprint(\"Second run:\")\nrename_all()",
       lang:"py",
       label:"twice.py",
       pylab:"pl-hello"
      },
      {h:"Your turn 3 · works on a phone · about 10 minutes"},
      "Type `twice.py`, or start from your `rename_photos.py`: put `def rename_all():` above the renamer and indent its lines by 4 spaces (tap at the start of each line and tap **⇥** once). Run it. Expected:",
      {
       code:"Renamed IMG_0412.jpg -> beach-001.jpg\nRenamed IMG_0413.JPG -> beach-002.jpg\nRenamed IMG_0415.jpg -> beach-003.jpg\n3 files matched\nSecond run:\n0 files matched",
       lang:"txt",
       label:"Output"
      },
      "Now a new photo arrives. Add `(folder / \"IMG_0420.jpg\").touch()` and a third `rename_all()` at the end. The renamer numbers from 1 again, so it plans `beach-001.jpg`, which is taken. Thanks to the `exists()` check you see `Skip, already exists: beach-001.jpg` and `1 files matched`, instead of a lost photo."
     ]
    },
    {
     h:"A script that is not safe to run twice",
     body:[
      "Here is a riskier rule: “number **every** `.jpg` in the folder”. Run twice in a row, it does no harm: `beach-001.jpg` is renamed to `beach-001.jpg`. But this folder already has three renamed photos, and two new ones have arrived. Open it with **Try in Python Lab** and run it:",
      {
       code:"from pathlib import Path\n\nfolder = Path(\"photos\")\nfolder.mkdir(exist_ok=True)\nnames = [\"beach-001.jpg\", \"beach-002.jpg\", \"beach-003.jpg\",\n         \"IMG_0420.jpg\", \"IMG_0421.jpg\"]\nfor name in names:\n    with open(folder / name, \"w\", encoding=\"utf-8\") as f:\n        f.write(\"photo \" + name)\n\nnumber = 1\nfor old in sorted(folder.glob(\"*.jpg\")):\n    old.rename(old.with_name(f\"beach-{number:03}.jpg\"))\n    number += 1\n\nfor p in sorted(folder.iterdir()):\n    with open(p, encoding=\"utf-8\") as f:\n        print(p.name, \"holds\", f.read())",
       lang:"py",
       label:"unsafe.py",
       pylab:"pl-hello"
      },
      "Expected:",
      {code:"beach-004.jpg holds photo IMG_0421.jpg\nbeach-005.jpg holds photo IMG_0420.jpg", lang:"txt", label:"Output"},
      "Five photos went in; two came out. `sorted()` puts capital letters before small ones, so `IMG_0420.jpg` came first and was renamed onto `beach-001.jpg`, replacing it. Then each old `beach` photo was replaced in turn. All three earlier photos are gone.",
      {
       tip:"Make the rule select only files that **still need** the change: names starting with `IMG_`, or files not yet in a subfolder. Add the `exists()` check. Those two decisions make most file scripts safe to run twice."
      }
     ]
    },
    {
     h:"Common misconceptions",
     body:[
      {
       list:[
        "**“`rename()` will warn me before replacing a file.”** On macOS and Linux it replaces silently. Check `exists()` yourself.",
        "**“If the dry run looked right, I don’t need a backup.”** The dry run checks your rule; a backup protects you from what you didn’t think of.",
        "**“Deleted files go to the Recycle Bin.”** Not when Python deletes them.",
        "**“Running a script twice just does the same thing twice, so it’s fine.”** Only if it is idempotent. Otherwise it can rename renamed files, add a prefix twice, or overwrite photos."
       ]
      },
      {key:"Check before acting, back up before a real run, and choose rules that leave finished files alone. Then a second run does no harm."}
     ]
    }
   ],
   try:[
    {
     id:"t2u9-l3-x3",
     after:0,
     type:"mcq",
     q:"Oluwaseun’s script renames scanned receipts by date. Two receipts from the same day both get the new name `2026-03-14.pdf`. He’s on Linux and uses `old.rename(new)` with no checks. What happens?",
     options:[
      {
       t:"The second rename silently replaces the first receipt, which is lost",
       ok:true,
       why:"Right. On Linux and macOS, `rename` replaces an existing file without a word. A dry run would have shown two identical new names, and an `exists()` check would have skipped the second one."
      },
      {t:"Python stops with FileExistsError before anything is lost", why:"That’s what happens on Windows. On Linux and macOS the existing file is replaced."},
      {
       t:"Linux adds “(1)” to the second file’s name",
       why:"File managers may do that when you drag files, but `rename` in a script doesn’t: it does exactly what it’s told."
      },
      {
       t:"Both files end up with the same name in the same folder",
       why:"A folder can’t hold two files with the same name. One of them has to go, and here it’s the first receipt."
      }
     ]
    },
    {
     id:"t2u9-l10-x1",
     type:"mcq",
     after:1,
     q:"Fatima runs `shutil.copytree(\"scans\", \"scans-backup-2026-03-14\")` twice on the same day. What happens the second time?",
     options:[
      {
       t:"It stops with `FileExistsError`, and the first backup is untouched",
       ok:true,
       why:"`copytree()` refuses to copy into a folder that already exists, so an older backup can’t be overwritten."
      },
      {t:"It replaces the first backup with a new copy", why:"`copytree()` never overwrites an existing folder."},
      {t:"It makes `scans-backup-2026-03-14 (1)`", why:"Python doesn’t invent new names. It stops with an error."},
      {t:"It deletes the `scans` folder", why:"Copying never changes the original."}
     ]
    },
    {
     id:"t2u9-l3-x4",
     after:2,
     type:"sort",
     q:"Which scripts are safe to run twice (idempotent), and which would do something different or harmful the second time?",
     buckets:["Safe to run twice", "Not safe to run twice"],
     items:[
      {
       t:"Renames files starting with `IMG_` to `beach-001.jpg`, `beach-002.jpg`…",
       b:0,
       why:"After the first run nothing starts with `IMG_`, so a second run finds nothing to rename."
      },
      {
       t:"Shrinks every photo in the folder to half its width, saving over the original",
       b:1,
       why:"The second run shrinks the already smaller photos again, to a quarter of the width. Each run loses more detail, and the originals are gone."
      },
      {
       t:"Moves each file into a subfolder by extension, skipping files already there",
       b:0,
       why:"Moved files are no longer in the top folder, and the skip check protects anything already in place."
      },
      {t:"Appends today’s total to `log.txt`", b:1, why:"Each run adds another line, so running it twice records the same day twice."},
      {t:"Adds “OLD-” to the start of every file name", b:1, why:"Run it twice and you get `OLD-OLD-…`. It would need to skip names that already start with “OLD-”."},
      {t:"Makes a folder with `mkdir(exist_ok=True)`", b:0, why:"If the folder exists already, it’s left as it is. That’s exactly what `exist_ok=True` is for."}
     ]
    },
    {
     id:"t2u9-l3-x1",
     after:3,
     type:"order",
     q:"Put the steps of a safe file automation in order.",
     items:[
      {
       t:"Write the rule in plain words, including the awkward cases",
       why:"You can’t check a script against a rule you haven’t stated. Odd files, upper-case extensions and name clashes belong in the plan."
      },
      {t:"Back up the folder", why:"Before anything can change, make a copy you could restore."},
      {t:"Run it as a dry run and read every planned action", why:"The dry run shows exactly which files would change, and how, while nothing is touched."},
      {t:"Fix the rule until the dry run is right", why:"Mistakes found here cost nothing. Rerun the dry run after each fix."},
      {t:"Do the real run", why:"Only now let the script act: `DRY_RUN = False` or `--go`."},
      {
       t:"Check the result and run it once more to confirm nothing changes",
       why:"A second run that does nothing shows the script is idempotent, and that the job is complete."
      }
     ]
    }
   ],
   apply:{
    intro:"Make a script of your own safe to run twice. Works on a phone in the Python Lab.",
    tasks:[
     {
      t:"Prove it with a second run (works on a phone, about 15 minutes)",
      how:[
       "Take your renamer from Lesson 7’s Apply task and put it in a function.",
       "Add a backup step before the first call: `shutil.copytree()` with today’s date in the name.",
       "Call the function twice and check that the second call does nothing.",
       "Then write a script that is **not** safe to run twice, such as one that adds `OLD-` to the start of every name. Run it twice and look at the names. Fix it by skipping names that already start with `OLD-`."
      ],
      write:"What did the second run print, before and after your fix?"
     }
    ],
    proof:"A renamer that makes a dated backup and does nothing on its second run, and a fixed `OLD-` script."
   },
   read:[
    {
     book:"atbs",
     where:"Chapter 11, “Organizing Files”: “Copying Files and Folders”, “Permanently Deleting Files and Folders” and “Deleting to the Recycle Bin”",
     note:"The book shows Send2Trash, a third-party package that sends files to the Recycle Bin or Trash instead of deleting them."
    }
   ]
  },
  {
   id:"t2u9-l11",
   title:"Tidying a folder, and running scripts from the command line",
   minutes:80,
   hook:{
    q:"A script starts with `DRY_RUN = \"--go\" not in sys.argv`. You start it with `python3 tidy.py`, typing nothing after the name. Does it move files?",
    options:[
     "Yes: scripts always act unless told not to",
     "No: without `--go`, `DRY_RUN` is True, so it only prints its plan",
     "It stops with an error because an option is missing",
     "It asks whether to move the files"
    ],
    answer:1,
    reveal:"No. `sys.argv` holds the words typed after `python3`, and `--go` isn’t among them, so `DRY_RUN` is `True`. Forgetting the option is safe: you have to ask for the real run on purpose. This lesson builds a folder-tidying script with this switch, and shows how to run scripts from a terminal."
   },
   goals:[
    "Read a folder-sorting script that uses `iterdir()`, `is_file()`, `continue` and a dictionary of file types",
    "Follow one file through every branch of a script with a trace table",
    "Make the real run opt-in with `sys.argv` and a `--go` option",
    "Run a Python script from a terminal, pass it an option, and stop it with Ctrl + C"
   ],
   learn:[
    {
     h:"A folder-tidying script",
     body:[
      {lead:"Mei’s Downloads folder is a jumble. This script sorts files into subfolders by their extension."},
      "**Time for this lesson:** about 15 minutes of reading and about 65 minutes of practice. The practice includes the Your turn tasks, the Try questions, the check questions and the Apply task at the end (about 20 minutes). Your turns 1 to 3 **work on a phone**. Running a script from a terminal **needs a computer**, or the Termux app on Android (Unit 6).",
      "The first lines make five empty practice files in a folder called `practice-downloads`, as in Lesson 7. Open them with **Try in Python Lab**:",
      {
       code:"import sys\nfrom pathlib import Path\n\ndownloads = Path(\"practice-downloads\")\ndownloads.mkdir(exist_ok=True)\nfor name in [\"tickets.pdf\", \"resume.docx\", \"cat.PNG\", \"photos.zip\", \"song.mp3\"]:\n    (downloads / name).touch()",
       lang:"py",
       label:"setup: practice files",
       pylab:"pl-hello",
       cap:"Prints nothing. The Lab lists the five files it created."
      },
      "Then comes the script itself. It is the longest program in this unit so far, so read it slowly, one block at a time:",
      {
       code:"import sys\nfrom pathlib import Path\n\ndownloads = Path(\"practice-downloads\")\ndownloads.mkdir(exist_ok=True)\nfor name in [\"tickets.pdf\", \"resume.docx\", \"cat.PNG\", \"photos.zip\", \"song.mp3\"]:\n    (downloads / name).touch()\n\nDRY_RUN = \"--go\" not in sys.argv\n\nkinds = {\".pdf\": \"Documents\", \".docx\": \"Documents\",\n         \".jpg\": \"Pictures\", \".png\": \"Pictures\",\n         \".zip\": \"Archives\"}\n\nfor item in sorted(downloads.iterdir()):\n    if not item.is_file():\n        continue\n    folder = kinds.get(item.suffix.lower())\n    if folder is None:\n        continue\n    target = downloads / folder / item.name\n    if target.exists():\n        print(\"Skip, already there:\", item.name)\n    elif DRY_RUN:\n        print(\"Would move\", item.name, \"to\", folder)\n    else:\n        target.parent.mkdir(exist_ok=True)\n        item.rename(target)\n        print(\"Moved\", item.name, \"to\", folder)\n\nif DRY_RUN:\n    print(\"Dry run only. Add --go to move files.\")",
       lang:"py",
       label:"tidy.py",
       pylab:"pl-hello"
      },
      {
       list:[
        "`import sys` loads the `sys` module (“system”). Its list `sys.argv` holds the words typed after `python3` when the script was started. `\"--go\" not in sys.argv` is `True` unless you typed `--go`, so the script is a dry run unless you ask for a real run.",
        "`kinds` is a dictionary from extensions to folder names. Inside `{ }`, line breaks don’t matter, so it can be spread over three lines.",
        "`downloads.iterdir()` lists everything in the folder, files and subfolders. `sorted()` puts it in name order.",
        "`if not item.is_file(): continue`: `is_file()` is `True` for files and `False` for folders. `continue` skips straight to the next item in the loop (Unit 8). So subfolders are skipped.",
        "`kinds.get(item.suffix.lower())` gives the folder name, or `None` if the extension isn’t in the dictionary. `if folder is None:` checks for exactly that value, and the second `continue` skips unknown files.",
        "`target = downloads / folder / item.name` is the path the file would move to, for example `practice-downloads/Pictures/cat.PNG`.",
        "The `if`, `elif` and `else` work as in the renamer. In the real run, `target.parent.mkdir(exist_ok=True)` makes the subfolder (`target.parent` is `practice-downloads/Pictures`), and `item.rename(target)` moves the file. Moving is renaming into another folder."
       ]
      },
      "Follow four different items through the loop:",
      {
       table:[
        ["File", "`kinds.get(…)` gives", "What happens"],
        ["`cat.PNG`", "`\"Pictures\"` (`.png` after `.lower()`)", "`Pictures/cat.PNG` isn’t there yet, so: Would move"],
        ["`song.mp3`", "`None` (no `.mp3` key)", "Second `continue`: skipped without a message"],
        ["`Pictures` (a folder)", "not reached", "First `continue`: folders are skipped"],
        ["`tickets.pdf`, when `Documents/tickets.pdf` exists", "`\"Documents\"`", "`target.exists()` is True, so: Skip, already there"]
       ]
      }
     ]
    },
    {
     h:"Run it in the Lab",
     body:[
      {h:"Your turn 1 · works on a phone · about 10 minutes"},
      "Paste the setup lines, then type the rest of `tidy.py` underneath. For the `kinds` lines, type the spaces at the start of the second and third lines yourself, or leave them out: inside `{ }` they don’t matter. Whenever the next line starts further to the left (after each `continue`, and before `elif` and `else`), press [[kbd:Enter]] and then [[kbd:Backspace]] once. After the last line of the loop (8 spaces), press [[kbd:Enter]], [[kbd:Backspace]] twice and [[kbd:Enter]] again before `if DRY_RUN:`. Run it. Expected:",
      {
       code:"Would move cat.PNG to Pictures\nWould move photos.zip to Archives\nWould move resume.docx to Documents\nWould move tickets.pdf to Documents\nDry run only. Add --go to move files.",
       lang:"txt",
       label:"Output"
      },
      "`song.mp3` isn’t mentioned: `.mp3` isn’t in `kinds`, so the second `continue` skipped it.",
      {h:"What is in sys.argv?"},
      "In the Lab nothing is typed after a program’s name, so `sys.argv` is almost empty. Try it:",
      {
       code:"import sys\n\nprint(sys.argv)",
       lang:"py",
       label:"argv.py",
       pylab:"pl-hello",
       cap:"In the Lab: `['']`. On a computer, `python3 argv.py --go` prints `['argv.py', '--go']`."
      },
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "The Lab can’t type `--go` for you, but you can add it to the list yourself. In `tidy.py`, add this line right **after** `import sys`: `sys.argv.append(\"--go\")`. Run it. Expected: four lines starting `Moved` (in the same order as before), and no “Dry run only” line. The Lab lists the files it created, now inside `practice-downloads/Archives`, `Documents` and `Pictures`, plus `practice-downloads/song.mp3`, which stayed where it was. Delete the line again when you’re done."
     ]
    },
    {
     h:"Running a script from a terminal",
     body:[
      "Editors are comfortable, but a script you use often is quickest to run from a [[terminal]] (Unit 6). Save it, move into its folder with `cd`, and run it with Python:",
      {
       code:"cd Documents/scripts\npython3 tidy.py\npython3 tidy.py --go",
       lang:"sh",
       label:"macOS, Linux, ChromeOS Linux",
       cap:"The first run is the dry run. The second adds `--go` and moves the files."
      },
      {
       table:[
        ["Where", "Run a script", "Notes"],
        ["macOS, Linux, ChromeOS Linux", "`python3 tidy.py`", "`python` may not exist, or may be an old version"],
        [
         "Windows (PowerShell, Windows 10 and 11)",
         "`python tidy.py` or `py tidy.py`",
         "`py` is the Python launcher; which one works depends on how Python was installed"
        ],
        ["Termux on Android", "`python tidy.py`", "Install Python first with `pkg install python`"],
        ["Any terminal", "[[kbd:Ctrl]] + [[kbd:C]]", "Stops a script that is still running"]
       ]
      },
      "Two things trip people up:",
      {
       list:[
        "`python3 tidy.py` must be typed in the **terminal**, not at Python’s `>>>` prompt (the [[repl|REPL]]). If you see `>>>`, type `exit()` first.",
        "The terminal’s current folder becomes the script’s **working directory** (Lesson 2). `practice-downloads` is looked up from there, not from the script’s folder."
       ]
      },
      {h:"Finding files next to the script"},
      "To make a script find its files wherever it is run from, build paths from the script’s own folder. Python puts the script’s path in a special name, `__file__` (two underscores on each side):",
      {
       code:"from pathlib import Path\n\nprint(Path(__file__))\nprint(Path(__file__).parent)",
       lang:"py",
       label:"here.py",
       pylab:"pl-hello",
       cap:"In the Lab: `/home/pyodide/lab/main.py`, then `/home/pyodide/lab`. (The Lab saves your program as `main.py` before it runs it.)"
      },
      {h:"Your turn 3 · works on a phone · about 4 minutes"},
      "Type `here.py` and run it. Compare with the caption. In `tidy.py`, the fix would be `downloads = Path(__file__).parent / \"practice-downloads\"`: then the folder is always looked for next to the script, whatever the working directory."
     ]
    },
    {
     h:"Common misconceptions",
     body:[
      {
       list:[
        "**“If I forget `--go`, the script runs for real.”** With `DRY_RUN = \"--go\" not in sys.argv`, forgetting is safe: you get the dry run.",
        "**“`sys.argv` holds only the options.”** On a computer its first item is the script’s name: `['tidy.py', '--go']`.",
        "**“I can run a script by typing its name at `>>>`.”** `>>>` is Python itself. Scripts are started from the terminal.",
        "**“A script works on the files next to it.”** It works relative to the working directory, unless you build paths from `Path(__file__).parent`."
       ]
      }
     ]
    }
   ],
   try:[
    {
     id:"t2u9-l11-x1",
     type:"sort",
     after:0,
     q:"`practice-downloads` holds `map.JPG`, `notes.txt`, `invoice.pdf`, `backup.zip` and an empty subfolder called `Documents`. What does a dry run of `tidy.py` do with each item?",
     buckets:["Prints “Would move”", "Skipped without a message"],
     items:[
      {t:"`map.JPG`", b:0, why:"`.suffix.lower()` gives `.jpg`, which is in `kinds`, so it would move to Pictures."},
      {t:"`notes.txt`", b:1, why:"`.txt` isn’t in `kinds`, so `.get()` gives `None` and the second `continue` skips it."},
      {t:"`invoice.pdf`", b:0, why:"`.pdf` maps to Documents, and `Documents/invoice.pdf` doesn’t exist yet."},
      {t:"`backup.zip`", b:0, why:"`.zip` maps to Archives."},
      {t:"The subfolder `Documents`", b:1, why:"`is_file()` is `False` for a folder, so the first `continue` skips it."}
     ]
    },
    {
     id:"t2u9-l11-x2",
     type:"match",
     after:1,
     q:"Match each way of starting the script with what `sys.argv` holds and what the script does.",
     pairs:[
      ["`python3 tidy.py`", "`['tidy.py']`, so a dry run", "Nothing was typed after the name, so `--go` isn’t in the list."],
      ["`python3 tidy.py --go`", "`['tidy.py', '--go']`, so a real run", "`--go` is in the list, so `DRY_RUN` is `False`."],
      ["`python3 tidy.py go`", "`['tidy.py', 'go']`, so a dry run", "The script looks for exactly `--go`, with the two hyphens."],
      ["Pressing ▶ Run in the Python Lab", "`['']`, so a dry run", "Nothing is typed after the program’s name in the Lab."]
     ]
    },
    {
     id:"t2u9-l11-x3",
     type:"mcq",
     after:2,
     q:"Amara saves `tidy.py` in `Documents/scripts`, next to its `practice-downloads` folder. In a new terminal, which is still in her home folder, she types `python3 Documents/scripts/tidy.py`. The script starts but finds no files to move. Why?",
     options:[
      {
       t:"The working directory is her home folder, so `Path(\"practice-downloads\")` points there, not into `scripts`",
       ok:true,
       why:"The script was found by its full path, but relative paths inside it start from the working directory. `cd Documents/scripts` first, or build the path from `Path(__file__).parent`."
      },
      {
       t:"Scripts can only be run from their own folder",
       why:"She did run it: Python found the file by its path. The problem is where the script then looks for its folder."
      },
      {t:"She forgot `--go`", why:"Without `--go` the script would still print a dry-run plan. It found no files, so the path is the problem."},
      {t:"`python3` can’t open files in Documents", why:"Python can open files anywhere you have access to. It looked in the wrong folder."}
     ]
    },
    {
     id:"t2u9-l3-x6",
     after:2,
     type:"mcq",
     q:"Hana runs `python3 tidy.py` from her home folder, but `tidy.py` is in `Documents/scripts`. The script uses `Path(\"practice-downloads\")`, which is also in `Documents/scripts`. What happens?",
     options:[
      {
       t:"Python can’t find tidy.py: the terminal looks for it in her home folder",
       ok:true,
       why:"Right. `python3 tidy.py` looks for the file in the current folder. She should `cd Documents/scripts` first, which also makes `practice-downloads` resolve correctly."
      },
      {
       t:"It works, because Python searches the whole computer for tidy.py",
       why:"Python only looks where you tell it: here, the current folder. It reports “can’t open file … No such file or directory”."
      },
      {
       t:"It runs and moves files in her home folder instead",
       why:"It never gets that far: the script file itself isn’t found. (If she ran it by its full path, the relative `practice-downloads` would then be looked up from her home folder.)"
      },
      {t:"It runs, but only as a dry run", why:"Dry run or not depends on `--go`, but here the script can’t even start, because the terminal is in the wrong folder."}
     ]
    }
   ],
   apply:{
    intro:"Run a script from a real terminal. This needs a computer, or the Termux app on an Android phone (Unit 6).",
    tasks:[
     {
      t:"Tidy a practice folder from the terminal (needs a computer or Termux, about 20 minutes)",
      how:{
       win:[
        "Make a folder `scripts` in Documents. Save two files in it: `make_practice.py` (the setup lines from this lesson, ending with `print(\"Practice files ready\")`) and `tidy.py` **without** the setup lines (keep `import sys`, `from pathlib import Path` and `downloads = Path(\"practice-downloads\")` at the top).",
        "Open PowerShell and type `cd Documents\\scripts` (or `cd OneDrive\\Documents\\scripts` if your Documents folder is in OneDrive). Run `python make_practice.py` (or `py make_practice.py`).",
        "Run `python tidy.py` and read the plan. Then run `python tidy.py --go`.",
        "Run `python tidy.py --go` once more: nothing is left to move except `song.mp3`, which is skipped, so it prints nothing. Then add `\".mp3\": \"Music\"` to `kinds` and run the dry run again."
       ],
       mac:[
        "Make a folder `scripts` in Documents. Save `make_practice.py` (the setup lines, ending with `print(\"Practice files ready\")`) and `tidy.py` without the setup lines (keep `import sys`, `from pathlib import Path` and `downloads = Path(\"practice-downloads\")`).",
        "In Terminal: `cd ~/Documents/scripts`, then `python3 make_practice.py`.",
        "Run `python3 tidy.py`, read the plan, then `python3 tidy.py --go`.",
        "Run `python3 tidy.py --go` again: it prints nothing. Then add `\".mp3\": \"Music\"` to `kinds` and run the dry run again."
       ],
       chromeos:[
        "In the Linux Terminal: `mkdir -p scripts` and `cd scripts`. Save `make_practice.py` and `tidy.py` there (for example with VS Code installed in Linux, or with `nano tidy.py`).",
        "Run `python3 make_practice.py`, then `python3 tidy.py`, then `python3 tidy.py --go`.",
        "Run `python3 tidy.py --go` again: it prints nothing. Then add `\".mp3\": \"Music\"` to `kinds` and run the dry run again."
       ],
       phone:[
        "In Termux, install Python and a text editor once: `pkg install python nano`.",
        "`mkdir scripts`, then `cd scripts`. Type `nano make_practice.py`, paste the setup lines (long-press, **Paste**), add `print(\"Practice files ready\")`, then save with **CTRL** + **O**, [[kbd:Enter]], and leave with **CTRL** + **X**. Make `tidy.py` the same way, without the setup lines (keep `import sys`, `from pathlib import Path` and `downloads = Path(\"practice-downloads\")`).",
        "Run `python make_practice.py`, then `python tidy.py`, then `python tidy.py --go`.",
        "Run `python tidy.py --go` again: it prints nothing. Then add `\".mp3\": \"Music\"` to `kinds` and run the dry run again."
       ]
      },
      write:"Paste the dry-run plan and the real run. What did the run after --go print?"
     }
    ],
    proof:"A dry run and a real run of tidy.py from a terminal, and a second real run that changed nothing."
   },
   read:[{book:"atbs", where:"Chapter 12, “Designing and Deploying Command Line Programs”: “Using the Terminal” and “Command Line Arguments”"}]
  },
  {
   id:"t2u9-l4",
   title:"Debugging 1: read it, reproduce it, look inside",
   minutes:80,
   hook:{
    q:"Kenji’s program prints `Total: 1.5`, but the right answer is 7.25. Python shows no error message at all. What is the best first step?",
    options:[
     "Look for the error message again: there must be one somewhere",
     "Make the program print its values as it runs, to see where the total goes wrong",
     "Retype the whole program from the start",
     "Nothing: a program with no error message has no bug"
    ],
    answer:1,
    reveal:"Print the values as the program runs. Some bugs stop a program with an error; others let it finish with a wrong answer, and only looking inside shows where it goes wrong. This lesson starts a calm routine for finding any bug: read the whole error, make the bug happen again, and look inside with `print`."
   },
   goals:[
    "Tell syntax errors, runtime errors and logic errors apart, and follow a calm debugging routine",
    "Read a whole traceback, including the calls that led to the error, and find where a bad value came from",
    "Reproduce a bug with the smallest input you can",
    "Look inside running code with `print(f\"{x=}\")` and `repr()`, and explain code line by line to a rubber duck"
   ],
   learn:[
    {
     h:"Bugs are normal: have a routine",
     body:[
      {lead:"Every programmer writes bugs every day. The skill is not avoiding them; it is finding them calmly."},
      "**Time for this lesson:** about 15 minutes of reading and about 65 minutes of practice. The practice includes the Your turn tasks, the Try questions, the check questions and the Apply task at the end (about 15 minutes). Everything **works on a phone**.",
      "Think Python (section 1.7) warns that debugging can bring out strong feelings: anger, sadness, embarrassment. Expecting that helps. The computer isn’t being difficult; it does exactly what the code says, and your job is to find where that differs from what you meant. Bugs come in three kinds:",
      {
       table:[
        ["Kind", "What you see", "Example"],
        ["Syntax error", "Python refuses to start; nothing runs", "A missing colon or bracket"],
        ["Runtime error ([[py-exception|exception]])", "It runs, then stops with an error", "Dividing by zero, a missing file"],
        ["Logic error", "It runs and finishes, but the answer is wrong", "A total that is too small"]
       ]
      },
      "Logic errors are the hardest to notice: nothing tells you they are there, so you only notice them if you know what the right answer should be. Whatever the kind, the same routine works:",
      {
       ol:[
        "**Reproduce it**: make it happen again on purpose, with the smallest input you can.",
        "**Read** the whole error message.",
        "**Locate** the line or step where things first go wrong.",
        "**Guess** why, then **test the guess**, for example with a `print`.",
        "**Fix** one thing, **run** the failing case again, then check the normal cases still work."
       ]
      }
     ]
    },
    {
     h:"Reading a whole traceback",
     body:[
      "Unit 8, Lesson 10 showed how to read a [[traceback]] from the bottom up. Here is a program with a bug that only shows up for one person:",
      {
       code:"def average(numbers):\n    return sum(numbers) / len(numbers)\n\ndef report(name, scores):\n    print(name, \"averages\", average(scores))\n\nreport(\"Kenji\", [72, 85, 90])\nreport(\"Hana\", [])",
       lang:"py",
       label:"scores.py",
       pylab:"pl-hello"
      },
      "In the Lab you see `Kenji averages 82.33333333333333`, then `ZeroDivisionError: division by zero (line 2)`. On a computer, Python shows the whole chain of calls:",
      {
       ex:"Traceback (most recent call last):\n  File \"scores.py\", line 8, in <module>\n    report(\"Hana\", [])\n    ~~~~~~^^^^^^^^^^^^\n  File \"scores.py\", line 5, in report\n    print(name, \"averages\", average(scores))\n                            ~~~~~~~^^^^^^^^\n  File \"scores.py\", line 2, in average\n    return sum(numbers) / len(numbers)\n           ~~~~~~~~~~~~~^~~~~~~~~~~~~~\nZeroDivisionError: division by zero",
       label:"What Python shows on a computer (the file path is shortened)",
       mono:true
      },
      {
       fig:"<svg viewBox=\"0 0 340 342\"><rect class=\"d-panel\" x=\"6\" y=\"6\" width=\"328\" height=\"190\" rx=\"6\" stroke-width=\"1.5\"/><text class=\"s\" x=\"34\" y=\"26\">Traceback (most recent call last):</text><rect class=\"d-lup\" x=\"28\" y=\"36\" width=\"300\" height=\"72\" rx=\"4\" stroke-width=\"1\"/><text class=\"s\" x=\"34\" y=\"54\">File \"scores.py\", line 8, in &lt;module&gt;</text><text class=\"s\" x=\"46\" y=\"70\">report(\"Hana\", [])</text><text class=\"s\" x=\"34\" y=\"86\">File \"scores.py\", line 5, in report</text><text class=\"s\" x=\"46\" y=\"102\">print(…, average(scores))</text><rect class=\"d-gold\" x=\"28\" y=\"114\" width=\"300\" height=\"38\" rx=\"4\" stroke-width=\"1.5\"/><text class=\"s\" x=\"34\" y=\"130\">File \"scores.py\", line 2, in average</text><text class=\"s\" x=\"46\" y=\"146\">return sum(numbers) / len(numbers)</text><rect class=\"d-rose\" x=\"28\" y=\"158\" width=\"300\" height=\"28\" rx=\"4\" stroke-width=\"2\"/><text class=\"s\" x=\"34\" y=\"177\">ZeroDivisionError: division by zero</text><text x=\"16\" y=\"182\">1</text><text x=\"16\" y=\"138\">2</text><text x=\"16\" y=\"76\">3</text><text x=\"10\" y=\"222\">1. Start at the bottom: the error type</text><text x=\"10\" y=\"240\">and what went wrong.</text><text x=\"10\" y=\"266\">2. Just above: the line that failed,</text><text x=\"10\" y=\"284\">in average(), line 2.</text><text x=\"10\" y=\"310\">3. Further up: the calls that led there.</text><text x=\"10\" y=\"328\">The top one is where it all began.</text></svg>",
       alt:"The traceback in three colored bands, numbered from the bottom. 1, at the bottom: ZeroDivisionError: division by zero. 2, just above: line 2, in average, the line that failed. 3, above that: line 8 in the main program, report Hana with an empty list, and line 5 in report, which called average. These are the calls that led there.",
       cap:"Read a traceback from the bottom up."
      },
      {
       ol:[
        "**The last line** names the error type and the message: `ZeroDivisionError: division by zero`.",
        "**Just above** is where it broke: line 2, inside `average`. Each `File …, line …, in …` pair is called a **frame**: one function call that was in progress. The `~` and `^` marks point at the exact part of the line, here the `/`.",
        "**The frames above** are the chain of calls that led there, oldest at the top: line 8 called `report`, and line 5 called `average`. `<module>` means the main part of the program, outside any function."
       ]
      },
      "The crash is in `average`, but the **cause** is further up: line 8 passed an empty list. That is common. The line that fails is often innocent, so ask “where did this bad value come from?” and walk up the frames. The Lab names only the deepest line, so on a phone the walking up is your job.",
      {h:"Your turn 1 · works on a phone · about 7 minutes"},
      "Type `scores.py` in the Scratchpad and run it. Expected: `Kenji averages 82.33333333333333`, then the `ZeroDivisionError` on line 2. Fix it where the empty list arrives: replace the `report` function with this one.",
      {
       code:"def report(name, scores):\n    if scores:\n        print(name, \"averages\", average(scores))\n    else:\n        print(name, \"has no scores yet\")",
       lang:"py",
       label:"A new report()",
       pylab:"pl-hello"
      },
      "Run it again. Expected: `Kenji averages 82.33333333333333`, then `Hana has no scores yet`. (`if scores:` is True for a list with something in it, and False for an empty list.)",
      {
       tip:"When a traceback passes through code you didn’t write (paths that contain `lib` or `site-packages`), look for the **lowest frame in your own file**. That is usually where your code handed over something unexpected."
      }
     ]
    },
    {
     h:"Reproduce it, and make it small",
     body:[
      "You can’t fix what you can’t see. **Reproducing** a bug means finding a way to make it happen whenever you want. Write down exactly what you did: which file, which input, which command.",
      "Then make it **small**. If a script fails on a 2,000-row CSV, does it fail on the first 10 rows? On just the one odd-looking row? In `scores.py`, the smallest failing case is one call: `report(\"Hana\", [])`. The smaller the failing case, the fewer places the bug can hide, and the quicker each test run is."
     ]
    },
    {
     h:"Look inside: print debugging",
     body:[
      "Most bugs come down to a value that isn’t what you think it is. The quickest way to check is to **print it**. This is called **[[print-debugging|print debugging]]**. Here is the logic error from the warm-up:",
      {
       code:"prices = [4.5, 1.25, 1.5]\ntotal = 0\nfor p in prices:\n    total = p\n    print(f\"{p=} {total=}\")\nprint(\"Total:\", total)",
       lang:"py",
       label:"total.py",
       pylab:"pl-hello",
       cap:"Prints `p=4.5 total=4.5`, `p=1.25 total=1.25`, `p=1.5 total=1.5`, then `Total: 1.5`."
      },
      "The `=` inside the f-string braces is a shortcut for debugging: `{total=}` prints the name **and** the value, as `total=4.5`. The prints show the bug at once: `total` never grows; it is replaced by each price in turn.",
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "Type `total.py` and run it. Read the three debug lines. Then fix line 4: change `total = p` to `total += p`. Expected now: `p=4.5 total=4.5`, `p=1.25 total=5.75`, `p=1.5 total=7.25`, then `Total: 7.25`. When it works, delete the debug `print` line.",
      "Good places for a debug print: inside a loop, to watch values change; at the start of a function, to check what came in; and just before a `return`, to check what goes out (Think Python, section 6.10)."
     ]
    },
    {
     h:"Invisible differences: repr()",
     body:[
      "Some values look right when printed but aren’t. A name read from a file might be `\"Kenji \"`, with a space at the end. `print()` shows `Kenji` either way. `repr()` (Lesson 3) shows the truth. This program says Kenji isn’t coming, although his name is in the file:",
      {
       code:"with open(\"guests.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"Amara\\n\")\n    f.write(\"Kenji \\n\")\n    f.write(\"Lucía\\n\")\n\nwith open(\"guests.txt\", encoding=\"utf-8\") as f:\n    names = f.read().split(\"\\n\")\n\nif \"Kenji\" in names:\n    print(\"Kenji is coming\")\nelse:\n    print(\"Kenji is not on the list\")",
       lang:"py",
       label:"guests.py",
       pylab:"pl-hello",
       cap:"Prints `Kenji is not on the list`."
      },
      {h:"Your turn 3 · works on a phone · about 8 minutes"},
      "Type `guests.py` and run it. Then add a debug line just after the second `with` block, at the left edge: `print(repr(names))`. Run it. Expected debug line:",
      {code:"['Amara', 'Kenji ', 'Lucía', '']", lang:"txt", label:"Debug output"},
      "Two surprises: `'Kenji '` has a space at the end, and there is an empty string at the end, from the last `\\n`. Fix it by reading the lines one at a time and stripping each one. Replace the second `with` block with this:",
      {
       code:"names = []\nwith open(\"guests.txt\", encoding=\"utf-8\") as f:\n    for line in f:\n        names.append(line.strip())",
       lang:"py",
       label:"Read and clean each line",
       pylab:"pl-hello"
      },
      "Run again. Expected: `['Amara', 'Kenji', 'Lucía']` from your debug line, then `Kenji is coming`."
     ]
    },
    {
     h:"Explain it to a rubber duck",
     body:[
      "When the prints don’t make the bug obvious, **explain the code, line by line, out loud**. Programmers call this **[[rubber-duck|rubber duck debugging]]**, after explaining code to a toy duck on the desk. Think Python (section 12.10) puts it this way: “If you explain the problem to someone else, you sometimes find the answer before you finish asking the question.”",
      "Saying “and then this line sets the total to the price…” makes you notice what the line **really** does, not what you meant it to do. A plant, a pet or a message to a friend works the same way. Often the message never needs sending.",
      {key:"Reproduce it small, read the whole error, then look inside with `print(f\"{x=}\")` and `repr()`. If you’re still stuck, explain each line out loud."},
      {h:"Common misconceptions"},
      {
       list:[
        "**“No error message means no bug.”** Logic errors finish with a wrong answer and no message.",
        "**“The bug is on the line Python names.”** That is where Python noticed. The bad value may come from further up.",
        "**“`print(name)` shows me everything.”** It hides spaces and line breaks. `repr(name)` shows them.",
        "**“Debug prints are cheating.”** Professionals use them every day. Remove them when the bug is fixed."
       ]
      }
     ]
    }
   ],
   try:[
    {
     id:"t2u9-l4-x1",
     after:0,
     type:"sort",
     q:"What kind of bug is each one?",
     buckets:["Syntax error", "Runtime error", "Logic error"],
     items:[
      {t:"`if total > 10` with the colon missing at the end", b:0, why:"A missing colon breaks Python’s grammar, so the script can’t start at all."},
      {t:"The script stops with `FileNotFoundError` on line 12", b:1, why:"The code was valid and started running; it stopped when line 12 tried to open a missing file."},
      {t:"A shopping total prints 1.5 when it should be 7.25", b:2, why:"No error appears, but the answer is wrong. Only knowing the right answer reveals it."},
      {t:"`int(\"\")` stops the script with a ValueError when it reaches a blank line", b:1, why:"The code is valid; it fails while running, on one particular input."},
      {t:"A loop prints every guest except the first one", b:2, why:"It runs without complaint but does the wrong thing: an off-by-one logic error."},
      {t:"A string opened with `\"` but never closed", b:0, why:"An unterminated string is a grammar problem. Python reports it before running anything."}
     ]
    },
    {
     id:"t2u9-l4-x2",
     after:1,
     type:"mcq",
     q:"In the `scores.py` traceback, the last frame points at line 2, `return sum(numbers) / len(numbers)`. Where should Mei look to find the **cause**?",
     options:[
      {
       t:"Up the traceback, at line 8’s call with an empty list",
       ok:true,
       why:"Right. Line 2 is correct for any non-empty list. The empty list came from line 8, through `report` on line 5. The crash site and the cause are often in different places."
      },
      {
       t:"Only line 2, because that’s where the error happened",
       why:"Line 2 is where it broke, but it did what it was told. The question is why it was given an empty list."
      },
      {t:"The first line of the traceback, “Traceback (most recent call last):”", why:"That line is just a heading. It tells you the newest call is at the bottom."},
      {t:"Python’s own files, because division is a built-in", why:"No frame here is in Python’s own files, and division works fine. The input was the problem."}
     ]
    },
    {
     id:"t2u9-l4-x3",
     after:1,
     type:"match",
     q:"Match each error message with its most likely cause.",
     pairs:[
      [
       "`IndexError: list index out of range`",
       "A loop or index went one past the end of a list",
       "Positions run from 0 to `len - 1`. Asking for `len` itself is one too far."
      ],
      [
       "`ValueError: invalid literal for int() with base 10: ''`",
       "An empty string, such as a blank line from a file, was turned into a number",
       "Check for blank lines or empty cells before converting."
      ],
      [
       "`KeyError: 'qty'`",
       "A dictionary (or CSV row) has no key with exactly that name",
       "Print the row to see the real keys: check spelling, capitals and stray characters such as a BOM."
      ],
      ["`NameError: name 'totl' is not defined`", "A variable’s name was misspelled, or it was used before being created", "Compare the name with where you created it."],
      [
       "`TypeError: can't multiply sequence by non-int of type 'str'`",
       "Two strings were multiplied, often numbers from a file that weren’t converted",
       "Convert with `int()` or `float()` first."
      ]
     ]
    },
    {
     id:"t2u9-l4-x9",
     type:"mcq",
     after:4,
     q:"`city = \"Lagos \"` (with a space at the end). Which line makes the space visible?",
     options:[
      {t:"`print(repr(city))`", ok:true, why:"It prints `'Lagos '`: the quotes show exactly where the text ends, space included."},
      {t:"`print(city)`", why:"It prints `Lagos`, and a space at the end can’t be seen."},
      {t:"`print(city.strip())`", why:"That removes the space before printing, so you never see it. Use it for the fix, not to find the bug."},
      {t:"`print(type(city))`", why:"That shows `<class 'str'>`, the kind of value, not what is inside it."}
     ]
    }
   ],
   apply:{
    intro:"Debug a program of your own on purpose. Works on a phone in the Python Lab.",
    tasks:[
     {
      t:"Break it, then find it (works on a phone, about 15 minutes)",
      how:[
       "Take a program you wrote in this unit, such as the CSV total from Lesson 4 or the summary from Lesson 5.",
       "Put one logic error in it on purpose (for example `=` instead of `+=`, or the wrong column name in an `if`), then put it aside for an hour.",
       "Come back, run it, and find the bug only with `print(f\"{x=}\")` lines and `repr()`. Explain each line out loud as you go.",
       "Write down the three things you printed and what each one showed."
      ],
      write:"Which print showed you the bug?"
     }
    ],
    proof:"A program you broke and fixed with print debugging, and notes on what each debug print showed."
   },
   read:[
    {book:"thinkpy", where:"1.7 “Debugging”, 6.10 “Debugging” (printing what goes into and out of a function) and 12.10 “Debugging” (the six R’s)"},
    {
     book:"missing",
     where:"“Debugging and Profiling”: “Printf Debugging and Logging”",
     note:"Written for computer science students, so it soon moves on to tools for other languages. Read the first sections and skip the rest for now."
    }
   ]
  },
  {
   id:"t2u9-l12",
   title:"Debugging 2: narrow it down and test the edges",
   minutes:80,
   hook:{
    q:"A program takes data through 1,000 steps, and the result is wrong. You can print the data after any step. At most, how many checks do you need to find the one faulty step, if you choose each check well?",
    options:["1,000", "500", "About 10", "1"],
    answer:2,
    reveal:"About 10. Check halfway, after step 500: if the data is still right there, the bug is in steps 501 to 1,000; if not, it is in 1 to 500. Each check halves what is left: 1,000, 500, 250, 125 and so on, down to 1 after 10 checks. This lesson shows that method, then two more: writing your assumptions down with `assert`, and testing the awkward inputs where bugs like to hide."
   },
   goals:[
    "Find a faulty step by checking halfway, then halfway again",
    "Write assumptions and small tests with `assert`, and read an `AssertionError`",
    "Spot and fix off-by-one errors in loops",
    "Test edge cases such as empty lists, blank lines and zero"
   ],
   learn:[
    {
     h:"Narrow it down by halves",
     body:[
      {lead:"When you don’t know where a wrong value comes from, don’t check every line in turn. Check halfway."},
      "**Time for this lesson:** about 15 minutes of reading and about 65 minutes of practice. The practice includes the Your turn tasks, the Lab challenges, the Try questions, the check questions and the Apply task at the end (about 15 minutes). Everything **works on a phone**.",
      "Suppose a program takes eight steps to turn raw data into a result. Print the data after step 4. If it is still correct there, the bug is in steps 5 to 8; if it is already wrong, it is in steps 1 to 4. Then check halfway through the half that is left.",
      {
       fig:"<svg viewBox=\"0 0 340 330\"><text x=\"10\" y=\"18\">8 steps. Each check halves the suspects.</text><g><text class=\"s\" x=\"55\" y=\"40\" text-anchor=\"middle\">Check 1</text><rect class=\"d-sage\" x=\"20\" y=\"48\" width=\"70\" height=\"22\" rx=\"3\" stroke-width=\"1\"/><text class=\"s\" x=\"55\" y=\"64\" text-anchor=\"middle\">step 1</text><rect class=\"d-sage\" x=\"20\" y=\"72\" width=\"70\" height=\"22\" rx=\"3\" stroke-width=\"1\"/><text class=\"s\" x=\"55\" y=\"88\" text-anchor=\"middle\">step 2</text><rect class=\"d-sage\" x=\"20\" y=\"96\" width=\"70\" height=\"22\" rx=\"3\" stroke-width=\"1\"/><text class=\"s\" x=\"55\" y=\"112\" text-anchor=\"middle\">step 3</text><rect class=\"d-sage\" x=\"20\" y=\"120\" width=\"70\" height=\"22\" rx=\"3\" stroke-width=\"1\"/><text class=\"s\" x=\"55\" y=\"136\" text-anchor=\"middle\">step 4</text><rect class=\"d-gold\" x=\"20\" y=\"148\" width=\"70\" height=\"22\" rx=\"3\" stroke-width=\"1\"/><text class=\"s\" x=\"55\" y=\"164\" text-anchor=\"middle\">step 5</text><rect class=\"d-gold\" x=\"20\" y=\"172\" width=\"70\" height=\"22\" rx=\"3\" stroke-width=\"1\"/><text class=\"s\" x=\"55\" y=\"188\" text-anchor=\"middle\">step 6</text><rect class=\"d-gold\" x=\"20\" y=\"196\" width=\"70\" height=\"22\" rx=\"3\" stroke-width=\"1\"/><text class=\"s\" x=\"55\" y=\"212\" text-anchor=\"middle\">step 7</text><rect class=\"d-gold\" x=\"20\" y=\"220\" width=\"70\" height=\"22\" rx=\"3\" stroke-width=\"1\"/><text class=\"s\" x=\"55\" y=\"236\" text-anchor=\"middle\">step 8</text><path class=\"d-rose\" d=\"M14,145 L96,145\" stroke-width=\"3\"/></g><g><text class=\"s\" x=\"170\" y=\"40\" text-anchor=\"middle\">Check 2</text><rect class=\"d-panel\" x=\"135\" y=\"48\" width=\"70\" height=\"94\" rx=\"3\" stroke-width=\"1\"/><text class=\"s\" x=\"170\" y=\"100\" text-anchor=\"middle\">cleared</text><rect class=\"d-gold\" x=\"135\" y=\"148\" width=\"70\" height=\"22\" rx=\"3\" stroke-width=\"1\"/><text class=\"s\" x=\"170\" y=\"164\" text-anchor=\"middle\">step 5</text><rect class=\"d-gold\" x=\"135\" y=\"172\" width=\"70\" height=\"22\" rx=\"3\" stroke-width=\"1\"/><text class=\"s\" x=\"170\" y=\"188\" text-anchor=\"middle\">step 6</text><rect class=\"d-panel\" x=\"135\" y=\"196\" width=\"70\" height=\"46\" rx=\"3\" stroke-width=\"1\"/><text class=\"s\" x=\"170\" y=\"224\" text-anchor=\"middle\">cleared</text><path class=\"d-rose\" d=\"M129,193 L211,193\" stroke-width=\"3\"/></g><g><text class=\"s\" x=\"285\" y=\"40\" text-anchor=\"middle\">Check 3</text><rect class=\"d-panel\" x=\"250\" y=\"48\" width=\"70\" height=\"94\" rx=\"3\" stroke-width=\"1\"/><text class=\"s\" x=\"285\" y=\"100\" text-anchor=\"middle\">cleared</text><rect class=\"d-sage\" x=\"250\" y=\"148\" width=\"70\" height=\"22\" rx=\"3\" stroke-width=\"1\"/><text class=\"s\" x=\"285\" y=\"164\" text-anchor=\"middle\">step 5</text><rect class=\"d-rose\" x=\"250\" y=\"172\" width=\"70\" height=\"22\" rx=\"3\" stroke-width=\"2\"/><text class=\"s\" x=\"285\" y=\"188\" text-anchor=\"middle\">step 6 ✗</text><rect class=\"d-panel\" x=\"250\" y=\"196\" width=\"70\" height=\"46\" rx=\"3\" stroke-width=\"1\"/><text class=\"s\" x=\"285\" y=\"224\" text-anchor=\"middle\">cleared</text><path class=\"d-rose\" d=\"M244,169 L326,169\" stroke-width=\"3\"/></g><text class=\"s\" x=\"10\" y=\"270\">Red line: where you print and check.</text><text class=\"s\" x=\"10\" y=\"288\">1: right after step 4, so the bug is in 5–8.</text><text class=\"s\" x=\"10\" y=\"306\">2: wrong after step 6, so it’s in 5–6.</text><text class=\"s\" x=\"10\" y=\"324\">3: right after step 5, so step 6 is the bug.</text></svg>",
       alt:"Three columns of eight steps. Check 1: a red check line after step 4; steps 1 to 4 are fine (green), steps 5 to 8 are suspects (gold). Check 2: steps 1 to 4 and 7 to 8 are cleared; a check after step 6 shows the data is wrong, so steps 5 and 6 remain. Check 3: a check after step 5 shows the data is right, so step 6, marked with a cross, is the bug.",
       cap:"Three checks find one faulty step among eight. Twenty checks are enough for about a million."
      },
      "This is a {{searching-algorithms|binary search}} (Unit 9), and it saves a lot of time: 8 steps need 3 checks, 64 need 6, and 1,000 need 10. It works on data too: does the script fail on the first half of the rows, or the second? And it works on versions: [[git|Git]]’s `git bisect` command ({{git-basics|Unit 7}}) searches your saved versions this way for the [[commit-git|commit]] that broke something.",
      "A related move is **commenting out**: put `#` in front of a suspicious line, or replace a calculation with a fixed value, and see whether the problem goes away."
     ]
    },
    {
     h:"Try it: a four-step program",
     body:[
      "This program should total three prices, `4.50`, `1.25` and `1.50`, and print `Total: 7.25`. It prints `Total: 7.00`. The comments mark its four steps:",
      {
       code:"text = \"4.50, 1.25, 1.50\"\n\nparts = text.split(\",\")            # step 1\nclean = []\nfor p in parts:                     # step 2\n    clean.append(p.strip())\nnumbers = []\nfor c in clean:                     # step 3\n    numbers.append(round(float(c)))\ntotal = sum(numbers)                # step 4\nprint(f\"Total: {total:.2f}\")",
       lang:"py",
       label:"steps.py",
       pylab:"pl-hello",
       cap:"Prints `Total: 7.00`."
      },
      {h:"Your turn 1 · works on a phone · about 10 minutes"},
      "Type `steps.py` (the comments are optional; the Lab still adds spaces after a colon followed by a comment). Run it: `Total: 7.00`. Now check halfway, after step 2. Add this line at the left edge, just before `numbers = []`:",
      {code:"print(f\"{clean=}\")", lang:"py", label:"Check after step 2", pylab:"pl-hello"},
      "Run it. You see `clean=['4.50', '1.25', '1.50']`. That is right, so steps 1 and 2 are cleared. Now add `print(f\"{numbers=}\")` just before `total = sum(numbers)`. Run it and look closely at the numbers. Which step is wrong? Write down your answer, then go to the next card."
     ]
    },
    {
     h:"The answer, and the fix",
     body:[
      "The second debug line shows `numbers=[4, 1, 2]`. The prices should be `[4.5, 1.25, 1.5]`, so **step 3** is the bug: `round()` rounds each price to a whole number before the total is taken. (`round(4.5)` gives 4: Python rounds a half to the nearest even number, as Unit 8 showed.)",
      "Fix step 3: change `numbers.append(round(float(c)))` to `numbers.append(float(c))`. Run it. Expected: `clean=['4.50', '1.25', '1.50']`, `numbers=[4.5, 1.25, 1.5]` and `Total: 7.25`. Then delete the two debug lines.",
      "Two checks found the faulty step among four, without reading every line."
     ]
    },
    {
     h:"Write your assumptions down with assert",
     body:[
      "Every program rests on assumptions: “this list is never empty”, “the price is never negative”. An `assert` statement writes one down and checks it. If the condition is False, the program stops at once with an `AssertionError` and your message:",
      {
       code:"def average(numbers):\n    assert len(numbers) > 0, \"average() needs numbers\"\n    return sum(numbers) / len(numbers)\n\nprint(average([72, 85, 90]))\nprint(average([]))",
       lang:"py",
       label:"An assumption, written down",
       pylab:"pl-hello",
       cap:"Prints `82.33333333333333`, then stops with `AssertionError: average() needs numbers` on line 2."
      },
      "That error says what was wrong, in your own words, at the moment it went wrong, instead of a puzzling crash further on. Automate the Boring Stuff (Chapter 5) calls an [[assertion]] “a sanity check”.",
      {h:"Tiny tests"},
      "`assert` is also the simplest way to write **tests**: small checks that a function gives the answers you expect. Run them after every change:",
      {
       code:"def average(numbers):\n    return sum(numbers) / len(numbers)\n\nassert average([2, 4]) == 3\nassert average([5]) == 5\nassert average([1, 2]) == 1.5\nprint(\"All tests passed\")",
       lang:"py",
       label:"tests.py",
       pylab:"pl-hello",
       cap:"Prints `All tests passed`."
      },
      {h:"Your turn 2 · works on a phone · about 7 minutes"},
      "Type `tests.py` and run it: `All tests passed`. Now break `average` on purpose: change `len(numbers)` to `2`. Run it. Expected: `AssertionError` on **line 5**. The first test still passes (6 / 2 is 3), but `average([5])` gives 2.5, not 5. There is no message after `AssertionError:`, because these asserts have none. Put `len(numbers)` back.",
      {
       lab:"pl-test",
       t:"Challenge 26, Write tests with assert: this challenge decides that `average([])` should give 0, a third way to handle an empty list (works on a phone)"
      },
      {
       warn:"Use `assert` to catch your **own** mistakes, not to check what people type or what is in a file. Running Python with the `-O` option (`python3 -O script.py`) switches every assert off. For bad input, use an `if` and a clear message."
      }
     ]
    },
    {
     h:"Off-by-one errors",
     body:[
      "An **[[off-by-one|off-by-one error]]** is a loop or an index that goes one step too far or one step too short. Python counts list positions from 0, and `range(a, b)` stops **before** `b`, so it is easy to slip:",
      {
       code:"guests = [\"Amara\", \"Kenji\", \"Lucía\"]\nfor i in range(1, len(guests)):\n    print(i, guests[i])",
       lang:"py",
       label:"Who’s missing?",
       pylab:"pl-hello",
       cap:"Prints `1 Kenji` and `2 Lucía`. Amara, at position 0, is skipped."
      },
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "Type it and run it. Fix it so all three guests are listed, numbered from 1: `1 Amara`, `2 Kenji`, `3 Lucía`. One way: `for i in range(len(guests)):` and `print(i + 1, guests[i])`. Another, with no index arithmetic: `for number, name in enumerate(guests, start=1):` and `print(number, name)` (Unit 8).",
      "Go the other way, `range(len(guests) + 1)`, and the last round asks for `guests[3]`, which doesn’t exist: `IndexError: list index out of range`.",
      {lab:"pl-fix-offbyone", t:"Challenge 25, Fix: off by one: number the weekdays from 1 to 5 (works on a phone)"}
     ]
    },
    {
     h:"Edge cases",
     body:[
      "**[[edge-case|Edge cases]]** are the inputs at the edges of what a program expects. Many bugs hide there, so test them on purpose:",
      {
       table:[
        ["Edge case", "What often happens"],
        ["An empty list or file", "Division by zero, or an empty result nobody notices"],
        ["Exactly one item", "Loops that compare neighbors misbehave"],
        ["A blank line at the end of a file", "`int(\"\\n\")` gives a `ValueError`"],
        ["A number with a decimal point", "`int(\"4.50\")` is a `ValueError`; use `float()`"],
        ["Zero, or a negative number", "Divisions fail; totals look wrong"],
        ["Spaces, accents, capital letters", "Comparisons such as `name == \"ana\"` fail"]
       ]
      },
      "Here is the blank-line case. Open it with **Try in Python Lab** and run it:",
      {
       code:"with open(\"qty.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"3\\n\")\n    f.write(\"12\\n\")\n    f.write(\"\\n\")\n\ntotal = 0\nwith open(\"qty.txt\", encoding=\"utf-8\") as f:\n    for line in f:\n        total += int(line)\nprint(\"Total:\", total)",
       lang:"py",
       label:"blank_line.py",
       pylab:"pl-hello",
       cap:"Stops with `ValueError: invalid literal for int() with base 10: '\\n'` on line 9."
      },
      "The third line of the file is empty, so `line` is just `\"\\n\"`. One fix: skip lines that are empty once stripped. Add `if not line.strip():` and `continue` (indented under it) as the first lines inside the `for` loop. Expected: `Total: 15`.",
      {key:"After any fix, run three things again: the case that failed, the normal cases, and the edges. A fix that breaks something else isn’t finished."}
     ]
    },
    {
     h:"Common misconceptions",
     body:[
      {
       list:[
        "**“To find a bug, read every line from the top.”** Checking halfway is far quicker.",
        "**“`assert` fixes bad values.”** It only checks, and stops loudly if the check fails.",
        "**“`assert` is a good way to check what users type.”** `python3 -O` switches asserts off. Use `if`.",
        "**“If it works for normal input, it works.”** Try the empty, the single, the blank and the zero cases too."
       ]
      }
     ]
    }
   ],
   try:[
    {
     id:"t2u9-l4-x4",
     after:0,
     type:"number",
     q:"A data-cleaning script runs 64 steps in order, and the result is wrong. Ana checks the data halfway through the remaining suspects each time. At most, how many checks does she need to find the one faulty step?",
     answer:6,
     tol:0,
     unit:"checks",
     why:"Each check halves the suspects: 64 → 32 → 16 → 8 → 4 → 2 → 1. That’s **6** checks (2 × 2 × 2 × 2 × 2 × 2 = 64).",
     wrongs:[
      {v:32, tol:0, why:"32 is how many suspects remain after the first check, not the number of checks."},
      {v:64, tol:0, why:"That’s checking every step in turn. Halving each time is far quicker."},
      {v:63, tol:0, why:"Checking after each step until the bad one could take up to 63 checks. Halving needs only 6."},
      {v:8, tol:0, why:"8 checks would be enough for 256 steps. For 64, six halvings are enough."}
     ]
    },
    {
     id:"t2u9-l4-x8",
     after:2,
     type:"explain",
     q:"A script takes raw data through eight steps and the final result is wrong. Explain how narrowing it down by halves finds the faulty step faster than checking every line.",
     hint:"Where should you look first: step 1, or somewhere else?",
     model:"Instead of checking each step in turn, check halfway: print the data after step 4. If it is still correct there, the bug must be in steps 5 to 8; if it is already wrong, it is in steps 1 to 4. Then check halfway through the half that is left, and so on. Each check rules out half of the remaining steps, so 8 steps need only 3 checks, 64 need 6 and 1,000 need about 10. This is a binary search, and it works on data too: try the script on half the rows.",
     points:[
      "Says to check the value halfway through the steps",
      "Says a correct or wrong value tells you which half holds the bug",
      "Says each check halves what is left (8 steps need 3 checks)",
      "Names it as a binary search or applies it to data"
     ]
    },
    {
     id:"t2u9-l4-x6",
     after:3,
     type:"mcq",
     q:"Tomás adds `assert price >= 0, \"negative price\"` to his invoice function. What does this line do?",
     options:[
      {
       t:"Nothing while the price is 0 or more; stops with `AssertionError: negative price` if it’s negative",
       ok:true,
       why:"Right. An assert checks an assumption and stops the program loudly, with your message, the moment it’s broken."
      },
      {t:"Changes negative prices to 0", why:"`assert` never changes values. It only checks, and stops if the check fails."},
      {t:"Asks the user to type a new price", why:"It doesn’t interact with anyone; it raises an error."},
      {
       t:"Guarantees prices are never negative, even when Python runs with -O",
       why:"With `python3 -O`, assertions are skipped entirely. Use `if` and a clear message to check input you don’t control."
      }
     ]
    },
    {
     id:"t2u9-l4-x5",
     after:5,
     type:"spot",
     q:"Fatima’s script prints a numbered list of members, then the average fee from a CSV (`rows`) in which some new members’ fee cells are still blank. Tap every line that has an **off-by-one or edge-case bug**.",
     ask:"a bug",
     mono:true,
     parts:[
      {t:"names = [\"Ana\", \"Sione\", \"Mei\"]", flag:false, why:"Fine: a list of three names."},
      "\n",
      {
       t:"for i in range(1, len(names)):",
       flag:true,
       why:"Starting at 1 skips `names[0]`, Ana. Use `range(len(names))`, or `for i, name in enumerate(names, start=1):` to number from 1."
      },
      "\n",
      {t:"    print(i, names[i])", flag:false, why:"This line is fine; the problem is which values of `i` the loop gives it."},
      "\n",
      "fees = []\n",
      {
       t:"for row in rows: fees.append(int(row[\"fee\"]))",
       flag:true,
       why:"Some fee cells are blank, and a blank cell is the empty string: `int(\"\")` is a ValueError. Skip or handle empty values before converting."
      },
      "\n",
      {
       t:"print(sum(fees) / len(fees))",
       flag:true,
       why:"If `fees` is ever empty (no members), this divides by zero. Check `if fees:` first, or use an `assert` that states the assumption."
      }
     ]
    }
   ],
   apply:{
    intro:"Hunt edge cases in a program of your own. Works on a phone in the Python Lab.",
    tasks:[
     {
      t:"An edge-case hunt (works on a phone, about 15 minutes)",
      how:[
       "Take your CSV total from Lesson 4’s Apply task.",
       "Write four versions of the CSV at the top of the program, one at a time: an empty file, a file with only the header, a file with a blank line at the end, and a file with `4.50` in a column you convert with `int()`.",
       "Run each one and note the error type and line.",
       "Make the program handle at least two of them, and add three `assert` tests for a function that totals a list: an empty list, one item, and several items."
      ],
      write:"Which edge cases broke the program, and how did you handle them?"
     }
    ],
    proof:"A list of edge cases you tried, with what happened, and a program that handles at least two of them, with assert tests that pass."
   },
   read:[
    {book:"atbs", where:"Chapter 5, “Debugging”: “Raising Exceptions” and “Assertions”"},
    {book:"thinkpy", where:"12.10 “Debugging” (the six R’s: reading, running, ruminating, rubberducking, retreating, resting)"}
   ]
  },
  {
   id:"t2u9-l13",
   title:"Debugging 3: step through with a debugger",
   minutes:75,
   hook:{
    q:"A debugger pauses a program at a line you choose. What can you do while it is paused?",
    options:["Only read the code", "See the values of variables, then run the program one line at a time", "Change Python itself", "Nothing until the program finishes"],
    answer:1,
    reveal:"You can look at any variable’s value, then run one line at a time and watch the values change. It is like print debugging without editing your code for every question. A debugger has to pause and wait for you, so it needs Python on a computer, or Termux on Android. This lesson shows Python’s own debugger, pdb, in a terminal, and the visual debuggers in Thonny and VS Code. In the Python Lab, which can’t wait, you practice the same ideas with `print()`."
   },
   goals:[
    "Explain what a debugger, a breakpoint, step over, step into and continue do",
    "Show in the Python Lab, with `print()`, what a debugger shows at a pause, and explain why the line shown has not run yet",
    "Use the pdb commands `p`, `n`, `s`, `c`, `l` and `q` in a terminal",
    "Find a bug by watching values change, one pause at a time"
   ],
   learn:[
    {
     h:"What a debugger does",
     body:[
      {lead:"Print debugging means adding a line for every question you have. A debugger lets you ask the questions while the program waits."},
      "**Time for this lesson:** about 15 minutes of reading and about 60 minutes of practice. The practice includes the Your turn tasks, the Try questions, the check questions and the Apply tasks at the end (about 25 minutes). Your turns 1 and 2 **work on a phone**, in the Python Lab. A real debugger pauses and waits for you, so Your turn 3 **needs a computer**, or the Termux app on Android.",
      "A **[[debugger]]** pauses a running program so you can look around. You choose where it pauses with a **[[debug-breakpoint|breakpoint]]**: a marked line. The program stops just **before** running that line. Then you can:",
      {
       list:[
        "**print** any variable or expression, to see its value right now;",
        "**step over**: run the next line, then pause again;",
        "**step into**: if the line calls a function, go inside it and pause at its first line;",
        "**continue**: run on until the next breakpoint, or to the end."
       ]
      },
      "Python has a debugger built in, called **pdb** (Python debugger). It works in any terminal, and you type short commands at its `(Pdb)` prompt:",
      {
       table:[
        ["Type at (Pdb)", "To"],
        ["`p total`", "Print a variable or expression"],
        ["`n`", "Step over: run the next line"],
        ["`s`", "Step into a function call"],
        ["`c`", "Continue to the next pause"],
        ["`l`", "List the code around where you are"],
        ["`q`", "Quit the debugger and the program"]
       ]
      }
     ]
    },
    {
     h:"In the Lab: a pause, imitated with print",
     body:[
      "A debugger has to **wait** for you: it pauses, you look, and you decide what to do next. The Python Lab can’t do that. It runs your whole program in one go and then shows the output. So in the Lab you use print debugging, and you use a real debugger on a computer, later in this lesson.",
      "You can still practice the debugger’s most important idea in the Lab. A pause at a breakpoint shows the values **just before** that line runs. A `print()` placed just above the line shows the same values:",
      {
       code:"prices = [4.5, 1.25, 1.5]\ntotal = 0\nfor price in prices:\n    print(f\"paused: {price=} {total=}\")\n    total = price\nprint(\"Total:\", total)",
       lang:"py",
       label:"debug_total.py",
       pylab:"pl-hello"
      },
      "This is the “total that is too small” bug from Lesson 10. The `print()` is where a debugger would pause: just above `total = price`.",
      {h:"Your turn 1 · works on a phone · about 7 minutes"},
      "Type `debug_total.py` in the Scratchpad. After the `total = price` line, press [[kbd:Enter]] and [[kbd:Backspace]] once before the last line. Run it. Expected:",
      {
       code:"paused: price=4.5 total=0\npaused: price=1.25 total=4.5\npaused: price=1.5 total=1.25\nTotal: 1.5",
       lang:"txt",
       label:"Output"
      },
      {
       list:[
        "In the first round, `price` is already 4.5, but `total` is still 0: the line `total = price` has **not run yet**. A debugger paused on that line shows exactly the same. This is the most important thing to know about any debugger: **the line it shows has not run yet**.",
        "In each later round, `total` holds only the price before. It never adds up."
       ]
      },
      "Fix the bug: change `total = price` to `total += price`. Run it again. Expected: `paused: price=4.5 total=0`, `paused: price=1.25 total=4.5`, `paused: price=1.5 total=5.75`, then `Total: 7.25`. Then delete the `print(f\"paused: …\")` line."
     ]
    },
    {
     h:"Stepping into a function, imitated",
     body:[
      "**Step into** takes you inside a function that a line calls, so you can see what came in. With print, you get the same view with two prints: one at the start of the function, to see what came in, and one just before `return`, to see what goes out (Lesson 10). This program should add a 15% tip to a bill of 40, which makes 46:",
      {
       code:"def add_tip(bill, percent):\n    print(f\"in: {bill=} {percent=}\")\n    tip = bill * percent\n    print(f\"out: {tip=}\")\n    return bill + tip\n\nresult = add_tip(40, 15)\nprint(\"To pay:\", result)",
       lang:"py",
       label:"tip.py",
       pylab:"pl-hello"
      },
      {h:"Your turn 2 · works on a phone · about 7 minutes"},
      "Type `tip.py`. After `return bill + tip`, press [[kbd:Enter]], [[kbd:Backspace]] once and [[kbd:Enter]] again for the empty line. Run it. Expected:",
      {
       code:"in: bill=40 percent=15\nout: tip=600\nTo pay: 640",
       lang:"txt",
       label:"Output"
      },
      "What came in is right: 40 and 15. What goes out is wrong: a tip of 600. So the bug is on the line between the two prints, `tip = bill * percent`. A percent must be divided by 100. Change the line to `tip = bill * percent / 100` and run again. Expected: `in: bill=40 percent=15`, `out: tip=6.0`, then `To pay: 46.0`. Then delete the two debug prints.",
      "With a debugger you would pause on `result = add_tip(40, 15)` and type `s` (step into). pdb prints `--Call--` and pauses at the start of `add_tip`, where `p bill, percent` shows `(40, 15)`."
     ]
    },
    {
     h:"pdb in a terminal",
     body:[
      "On a computer, or in Termux on Android, pdb pauses and **waits** for you to type each command, so you can decide the next question after seeing each answer. Here is the bug from Your turn 1 again, with a breakpoint instead of the print. Save it as `total.py` and run it with `python3 total.py` (Windows: `python total.py` or `py total.py`; Termux: `python total.py`):",
      {
       code:"prices = [4.5, 1.25, 1.5]\ntotal = 0\nfor price in prices:\n    breakpoint()\n    total = price\nprint(\"Total:\", total)",
       lang:"py",
       label:"total.py"
      },
      "`breakpoint()` is built in: no `import` needed. A session looks like this (the path is shortened; yours shows your own folder):",
      {
       ex:"> /home/ana/total.py(4)<module>()\n-> breakpoint()\n(Pdb) p total\n0\n(Pdb) n\n> /home/ana/total.py(5)<module>()\n-> total = price\n(Pdb) l\n  1  \tprices = [4.5, 1.25, 1.5]\n  2  \ttotal = 0\n  3  \tfor price in prices:\n  4  \t    breakpoint()\n  5  ->\t    total = price\n  6  \tprint(\"Total:\", total)\n[EOF]\n(Pdb) c",
       label:"A pdb session in a terminal",
       mono:true
      },
      {
       list:[
        "Each pause shows the next line with `->` in front. As in Your turn 1, that line has **not run yet**.",
        "`l` lists the code around you, with `->` at the line you are paused on. `[EOF]` means “end of file”.",
        "`q` quits. Python 3.14 and later first ask “Quitting pdb will kill the process. Quit anyway? [y/n]”: type `y`. Python 3.13 and earlier quit at once and print a short traceback ending in `bdb.BdbQuit`. That is normal: it only means you quit the debugger."
       ]
      },
      {h:"Your turn 3 · needs a computer, or Termux on Android · about 10 minutes"},
      "Save `total.py` in a folder, open a terminal in that folder (Lesson 9) and run it. At each `(Pdb)` prompt, type one command and press [[kbd:Enter]]:",
      {
       ol:[
        "`p total`: expected `0`.",
        "`n`, then `p total`: still `0`. The debugger now shows `-> total = price`, and that line hasn’t run yet.",
        "`n`, then `p total`: now `4.5`. The debugger is back on the `for` line, ready for the next round.",
        "`c` three times. The program pauses at `breakpoint()` in rounds 2 and 3, then prints `Total: 1.5` and ends."
       ]
      },
      "No computer or Termux today? Read the session above instead, and come back to this when you can.",
      {tip:"Remove every `breakpoint()` when you have finished. A forgotten one pauses the program the next time anyone runs it."}
     ]
    },
    {
     h:"Visual debuggers: Thonny and VS Code",
     body:[
      "Editors have debuggers with buttons instead of typed commands. You click to set a breakpoint, and a panel shows every variable while the program is paused. They need a computer.",
      {
       list:[
        "**Thonny** (a free editor for beginners, from thonny.org): click a line number to set a breakpoint. Press the **Debug** button (the bug icon), or choose **Run → Debug current script (nicer)**. **Step over** ([[kbd:F6]]) and **Step into** ([[kbd:F7]]) go line by line, and **Resume** ([[kbd:F8]]) runs on to the next breakpoint. Turn on **View → Variables** to watch the values. (Menu names can differ a little between Thonny versions.)",
        "**VS Code** (with Microsoft’s Python extension): click just left of a line number to set a red-dot breakpoint. Choose **Run → Start Debugging** ([[kbd:F5]]), then **Python Debugger** and **Python File**. The toolbar has Continue, Step Over, Step Into and Stop, and the **Run and Debug** view shows the variables."
       ]
      },
      "Whichever you use, the ideas are the same as in pdb: pause before a line, look, step, continue.",
      {
       key:"A breakpoint pauses the program **before** its line runs. Look at the values, step one line, look again. The moment a value surprises you, you have found where to look."
      },
      {h:"Common misconceptions"},
      {
       list:[
        "**“The line the debugger shows has already run.”** It runs only when you step or continue.",
        "**“Debuggers are only for experts.”** `p`, `n` and `c` are enough for most bugs.",
        "**“`q` crashed my program.”** On Python 3.13 and earlier, the `BdbQuit` traceback after `q` is normal.",
        "**“A debugger replaces print debugging.”** Both are useful. Use whichever answers your question faster."
       ]
      }
     ]
    }
   ],
   try:[
    {
     id:"t2u9-l13-x1",
     type:"match",
     after:0,
     q:"Match each pdb command with what it does.",
     pairs:[
      ["`p total`", "Shows the value of `total` now", "`p` prints any variable or expression."],
      ["`n`", "Runs the next line, then pauses again", "Step over: one line at a time."],
      ["`s`", "Goes inside the function the line calls", "Step into."],
      ["`c`", "Runs on until the next pause or the end", "Continue."],
      ["`q`", "Stops the debugger and the program", "Quit (Python 3.14 asks you to confirm)."]
     ]
    },
    {
     id:"t2u9-l13-x2",
     type:"mcq",
     after:3,
     q:"The debugger shows `-> total = price` and you type `p total`. What do you see?",
     options:[
      {t:"The value of `total` before this line runs", ok:true, why:"The arrow marks the next line to run. It has not run yet, so `total` still has its old value."},
      {t:"The value of `price`, because the line sets `total` to it", why:"That would be true after you step over the line with `n`."},
      {t:"An error, because you can’t print while paused", why:"Printing values while paused is what a debugger is for."},
      {t:"The final total of the whole program", why:"You see the value at this moment, not at the end."}
     ]
    },
    {
     id:"t2u9-l13-x3",
     type:"number",
     after:3,
     q:"A program has `breakpoint()` inside a loop that runs 5 times. In a terminal, you type only `c` at each `(Pdb)` prompt. How many times do you type `c` before the program reaches its end?",
     answer:5,
     tol:0,
     unit:"times",
     why:"The debugger pauses once in each of the 5 rounds. Each `c` runs on from one pause to the next, and the fifth runs on to the end: **5**.",
     wrongs:[
      {v:4, tol:0, why:"Four `c` get you to the fifth pause. One more is needed to run on from there to the end."},
      {v:1, tol:0, why:"`c` only runs to the **next** pause, and the breakpoint is inside the loop, so it pauses again in every round."},
      {v:6, tol:0, why:"There are only 5 pauses, so the fifth `c` finishes the program. No sixth `(Pdb)` prompt appears."}
     ]
    },
    {
     id:"t2u9-l4-x7",
     after:4,
     type:"order",
     q:"Put Kenji’s debugging session in a sensible order.",
     items:[
      {
       t:"Make the bug happen again on purpose with the smallest input that fails",
       why:"Reproducing comes first: without it you can’t tell whether a change fixed anything, and it gives you a fresh traceback to read."
      },
      {t:"Read the whole traceback from that small run, bottom line first", why:"The error type, message and line numbers tell you where to look."},
      {t:"Print the suspicious values (or pause with a debugger) to test a guess", why:"Check what the values really are instead of assuming."},
      {t:"Change one thing to fix it", why:"One change at a time, so you know which change worked."},
      {t:"Rerun the failing case, then the normal cases and edge cases", why:"Confirm the fix, and that it didn’t break something else."}
     ]
    }
   ],
   apply:{
    intro:"Watch a program of your own as it runs. The first task works on a phone; the second needs a computer, or Termux on Android.",
    tasks:[
     {
      t:"Watch a loop in the Lab, with print (works on a phone, about 10 minutes)",
      how:[
       "Take the `per_item.py` program from Lesson 5.",
       "Inside the reading loop, just **above** the line `per_item[name] = …`, add a debug line at the same indent: `print(f\"{name=} {money=} {per_item=}\")`.",
       "Run it. You get one debug line for each of the four rows. Each one shows `per_item` **before** that row is added, as a debugger paused on that line would.",
       "Read how `per_item` grows. Then remove the debug line."
      ],
      write:"What were name, money and per_item at the third row?"
     },
     {
      t:"Step through in a terminal or an editor (needs a computer or Termux, about 15 minutes)",
      how:{
       win:[
        "Install Thonny from thonny.org (it includes Python), or use VS Code with Microsoft’s Python extension.",
        "Open `total.py` from this lesson, **without** the `breakpoint()` line. Set a breakpoint on `total = price` (Thonny: click its line number; VS Code: click just left of its line number).",
        "Thonny: the **Debug** button, or **Run → Debug current script (nicer)**. VS Code: **Run → Start Debugging** ([[kbd:F5]]), then **Python Debugger** and **Python File**.",
        "Step over a few lines and watch `price` and `total` change in the variables view."
       ],
       mac:[
        "Install Thonny from thonny.org, or use VS Code with Microsoft’s Python extension.",
        "Open `total.py` without the `breakpoint()` line, set a breakpoint on `total = price`, and start debugging (Thonny: the **Debug** button; VS Code: **Run → Start Debugging**, then **Python Debugger** and **Python File**).",
        "Step over a few lines and watch the variables.",
        "In Terminal, also try the `breakpoint()` version: at `(Pdb)`, type `p total`, `n`, `l`, `c`."
       ],
       chromeos:[
        "In the Linux Terminal, save the `breakpoint()` version of `total.py` and run `python3 total.py`.",
        "At `(Pdb)`, type `p total`, then `n` a few times, then `l`, then `c` until the program ends.",
        "Thonny and VS Code can also be installed inside the Linux environment if you want a visual debugger."
       ],
       phone:[
        "In Termux, make `total.py` with `nano total.py` (paste the `breakpoint()` version, then **CTRL** + **O**, [[kbd:Enter]], **CTRL** + **X**).",
        "Run `python total.py`. At `(Pdb)`, type `p total`, then `n` a few times, then `l`, then `c` until the program ends.",
        "Try `q` once too, and see what your Python version does."
       ]
      },
      write:"What did you see at a pause that you couldn’t see before?"
     }
    ],
    proof:"Debug output from the Lab with the values you saw at each row, and one debugger session in a terminal or an editor."
   },
   read:[
    {book:"atbs", where:"Chapter 5, “Debugging”: “Mu’s Debugger”", note:"Mu is another editor for beginners. Its debugger works like Thonny’s."},
    {book:"missing", where:"“Debugging and Profiling”: “Debuggers”", note:"Mentions Python’s pdb. The later sections are beyond this unit."}
   ]
  },
  {
   id:"t2u9-l5",
   title:"Getting unstuck",
   minutes:70,
   hook:{
    q:"Your script stops with `KeyError: 'qty'`. Which search is most likely to find a helpful answer quickly?",
    options:[
     "The whole traceback, file paths and all",
     "`python csv DictReader KeyError` plus the key name, with your own file names left out",
     "“my python code doesn’t work”",
     "`KeyError`"
    ],
    answer:1,
    reveal:"The second. Good searches keep the parts other people share (the language, the module, the error type, the general wording). They drop the parts that are only yours, such as your folder names and variable names. Too much detail matches nothing. Too little matches everything. This lesson covers searching, reading the official documentation, asking a good question, using AI assistants wisely, and knowing when to step away."
   },
   goals:[
    "Turn an error message into a search that finds useful answers, and judge whether an answer fits your Python version",
    "Find and read the right page of the official Python documentation, and use `help()`",
    "Ask a clear question with a minimal reproducible example, what you expected and what you got",
    "Use AI assistants to explain errors. Keep your own understanding, check every suggestion, and never paste secrets",
    "Recognize when to retreat to working code or take a break"
   ],
   learn:[
    {
     h:"Being stuck is part of the work",
     body:[
      {lead:"Everyone who writes code gets stuck, many times a week. What differs is how quickly they get moving again."},
      "**Time for this lesson:** about 20 minutes of reading and about 50 minutes of practice. The practice includes the Your turn tasks, the Try questions, the check questions and the Apply tasks at the end (about 20 minutes). Everything **works on a phone**.",
      "Getting unstuck is a skill with steps, not a matter of being clever. The steps go from things you can do alone in a minute to things that need someone else’s time. Work down the ladder, and notice that several of the steps solve the problem on their own, before you ever ask anyone:",
      {
       fig:"<svg viewBox=\"0 0 340 380\"><defs><marker id=\"t2u9a3\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0,0 L10,5 L0,10 z\"/></marker></defs><rect class=\"d-sage\" x=\"10\" y=\"10\" width=\"250\" height=\"40\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"22\" y=\"28\">1. Read the whole error</text><text class=\"s\" x=\"22\" y=\"44\">bottom line first</text><rect class=\"d-sage\" x=\"10\" y=\"58\" width=\"250\" height=\"40\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"22\" y=\"76\">2. Reproduce, print, explain</text><text class=\"s\" x=\"22\" y=\"92\">to a rubber duck</text><rect class=\"d-lup\" x=\"10\" y=\"106\" width=\"250\" height=\"40\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"22\" y=\"124\">3. Search the error</text><text class=\"s\" x=\"22\" y=\"140\">shared words, not your names</text><rect class=\"d-lup\" x=\"10\" y=\"154\" width=\"250\" height=\"40\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"22\" y=\"172\">4. Read the documentation</text><text class=\"s\" x=\"22\" y=\"188\">docs.python.org, help()</text><rect class=\"d-gold\" x=\"10\" y=\"202\" width=\"250\" height=\"40\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"22\" y=\"220\">5. Make a minimal example</text><text class=\"s\" x=\"22\" y=\"236\">this often solves it by itself</text><rect class=\"d-gold\" x=\"10\" y=\"250\" width=\"250\" height=\"40\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"22\" y=\"268\">6. Ask a person or an AI</text><text class=\"s\" x=\"22\" y=\"284\">code, error, expected vs got</text><path class=\"d-ink\" d=\"M300,22 L300,286\" stroke-width=\"2\" marker-end=\"url(#t2u9a3)\"/><text class=\"s\" x=\"286\" y=\"150\" text-anchor=\"middle\" transform=\"rotate(-90 286 150)\">more help, more time</text><rect class=\"d-rose\" x=\"10\" y=\"306\" width=\"320\" height=\"56\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"22\" y=\"326\">At any step: stuck and tense?</text><text class=\"s\" x=\"22\" y=\"344\">Undo back to code that worked, or take</text><text class=\"s\" x=\"22\" y=\"358\">a break. Come back with fresh eyes.</text></svg>",
       alt:"A ladder of six steps. 1: read the whole error, bottom line first. 2: reproduce, print, explain to a rubber duck. 3: search the error, using shared words, not your own names. 4: read the documentation at docs.python.org or with help(). 5: make a minimal example, which often solves it by itself. 6: ask a person or an AI. Give the code, the error, and what you expected versus what you got. An arrow along the side shows the steps going from quick and alone to more help and more time. A box at the bottom says: at any step, if you’re stuck and tense, undo back to code that worked or take a break. Come back with fresh eyes.",
       cap:"Climb from the quick, solo steps to asking for help. Breaks are allowed at every rung."
      },
      "Lessons 10 to 12 covered steps 1 and 2. This lesson covers the rest."
     ]
    },
    {
     h:"Searching for an error",
     body:[
      "Someone has almost certainly met your error before. Search for the part of the message that **they** would have seen too:",
      {
       list:[
        "**Start from the last line** of the traceback: the error type and message.",
        "**Remove what’s only yours**: your folder names, file names, variable names and data. `KeyError: 'qty'` is yours; “KeyError” plus “csv DictReader” is shared.",
        "**Add context**: `python`, and the module or tool (`csv`, `pathlib`, `VS Code`).",
        "**Put the exact message in quotes** if the plain search is too broad: `\"can't multiply sequence by non-int of type\"`."
       ]
      },
      {
       table:[
        ["Your error", "A better search"],
        ["`TypeError: can't multiply sequence by non-int of type 'str'` on `row[\"qty\"] * row[\"price\"]`", "python can't multiply sequence by non-int of type str csv"],
        ["`KeyError: '\\ufeffname'`", "python csv DictReader \\ufeff first column"],
        ["`UnicodeDecodeError: 'utf-8' codec can't decode byte 0xe9`", "python UnicodeDecodeError utf-8 can't decode byte 0xe9 open file"]
       ]
      },
      {h:"Judging what you find"},
      "Question-and-answer sites such as **[[stack-overflow|Stack Overflow]]**, forums, blog posts and official issue trackers will turn up. Before copying anything:",
      {
       list:[
        "**Check it’s the same problem**: same error type, similar code. A different cause can produce a similar message.",
        "**Check the date and version.** Answers written for Python 2 (gone since 2020) give themselves away with `print \"hello\"` without brackets or `raw_input()`. Newer answers lower down a page are sometimes better than the top one.",
        "**Understand before pasting.** If you can’t explain what a line does, you can’t tell whether it’s safe. Never run commands you don’t understand, especially ones that delete, install or need administrator rights."
       ]
      }
     ]
    },
    {
     h:"Reading the documentation",
     body:[
      "The official documentation at **docs.python.org** is the most reliable description of what Python actually does. It has several parts; three matter most at the start:",
      {
       table:[
        ["Part", "Use it for"],
        ["The Python Tutorial", "A guided introduction to the language"],
        ["The Python Standard Library", "Every built-in function and module: `open`, `csv`, `pathlib`, `json`…"],
        ["Glossary", "Short definitions of terms such as “iterable” or “path-like object”"]
       ]
      },
      "Use the version menu at the top of the page to match your own Python (run `python3 --version` to see it). Search the docs for a module’s name, such as `csv`, then read a function’s entry in this order:",
      {
       ol:[
        "**The signature**: the function’s name and its parameters, such as `open(file, mode='r', buffering=-1, encoding=None, …)`. A parameter with `=` has a default, so you may leave it out.",
        "**The first paragraph**: what it does and what it gives back.",
        "**Notes such as “Changed in version 3.x”**: these explain why an older answer online behaves differently.",
        "**The examples**: many module pages have short examples near the end. Copy one, run it, then change it."
       ]
      },
      "Python can also show its own documentation without a browser. In the interactive `>>>` prompt (the [[repl|REPL]]: start it with `python3`), type `help(…)` with any function, method or module:",
      {
       code:"help(str.split)\nhelp(open)\nimport csv\nhelp(csv.reader)",
       lang:"py",
       label:"In the >>> prompt",
       cap:"Each one shows the signature and, for most functions, a short description. The website usually explains more. (Some have no description at all: `help(csv.DictReader)` shows only its signature and a list of its methods.) Press [[kbd:Space]] for more, and [[kbd:Q]] to go back to the prompt. `help()` also works in a script and in the Python Lab, where it simply prints the text."
      },
      {tip:"`dir(\"text\")` lists everything a string can do (`upper`, `split`, `strip`…). It’s a quick way to remember a method’s exact name."},
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "`help()` also works in the Python Lab, where it simply prints the text. Type these two lines in the Scratchpad and run them:",
      {code:"help(str.strip)\nprint(dir(\"text\"))", lang:"py", label:"help and dir", pylab:"pl-hello"},
      "Expected first, the help text:",
      {
       code:"Help on method descriptor strip:\n\nstrip(self, chars=None, /) unbound builtins.str method\n    Return a copy of the string with leading and trailing whitespace removed.\n\n    If chars is given and not None, remove characters in chars instead.",
       lang:"txt",
       label:"Start of the output"
      },
      "Then a long list of names in square brackets, from `'__add__'` to `'upper', 'zfill']`. The names with two underscores on each side are for Python’s own use; the plain ones, such as `'split'`, `'strip'` and `'title'`, are the methods you call.",
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "The signature `str.split(sep=None, maxsplit=-1)` says both parameters have defaults, so you can leave them out, or give them by name. Try it. Type and run:",
      {code:"print(\"a b c\".split())\nprint(\"a b c\".split(maxsplit=1))\nprint(\"2026-11-01\".split(\"-\"))", lang:"py", label:"Using a signature", pylab:"pl-hello"},
      "Expected: `['a', 'b', 'c']`, then `['a', 'b c']` (only one split), then `['2026', '11', '01']` (split at each hyphen, given as `sep`)."
     ]
    },
    {
     h:"Asking a good question",
     body:[
      "When you ask a person, a forum or a classmate, the quality of the answer depends on the question. A **[[minimal-example|minimal reproducible example]]** is the heart of it. It is the **smallest complete piece of code that still shows the problem**. Anyone can run it on their own computer and see the same thing.",
      "Making one is also a debugging technique in its own right. Start from your script and remove things (other functions, most of the data, the menu, the file reading) while checking the problem still happens. Very often, somewhere along the way, you find the cause yourself.",
      {
       ex:"Goal: total the qty column of a CSV.\n\nCode (complete, 6 lines):\n  import csv\n  rows = [\"qty\", \"3\", \"12\"]\n  total = 0\n  for row in csv.DictReader(rows):\n      total += row[\"qty\"]\n  print(total)\n\nExpected: 15\nGot: TypeError: unsupported operand type(s)\n     for +=: 'int' and 'str'\n(full traceback below)\n\nTried: printing row, which shows {'qty': '3'}.\nPython 3.13 on Windows 11.",
       label:"A clear question",
       mono:true
      },
      "That example replaced the CSV file with a list of lines. The `csv` module accepts a list of lines as well as a file. So anyone can run it without the file. Each part does a job:",
      {
       list:[
        "**What you’re trying to do**, in one sentence.",
        "**Code that runs as it is**, as text, not a screenshot (people can’t copy and run a picture, and screen readers can’t read one).",
        "**What you expected and what you got**, including the **full** traceback, also as text.",
        "**What you’ve tried**, so helpers don’t suggest it again.",
        "**Versions**: Python version and operating system."
       ]
      },
      {
       warn:"Before posting anything publicly, remove passwords, API keys, access tokens, personal data (real names, emails, addresses from your CSV) and anything your school or workplace treats as confidential. Replace them with made-up values. Anything posted publicly can be copied and kept, even if you delete it later."
      },
      {h:"Your turn 3 · works on a phone · about 10 minutes"},
      "Shrink a real bug. Open this program with **Try in Python Lab** and run it:",
      {
       code:"import csv\n\nwith open(\"orders.csv\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"name,qty,price\\n\")\n    f.write(\"Ana,2,3.00\\n\")\n    f.write(\"Tomás,1,4.50\\n\")\n\ndef money(row):\n    return int(row[\"qty\"]) * float(row[\"price\"])\n\ntotal = 0\ncount = 0\nwith open(\"orders.csv\", newline=\"\", encoding=\"utf-8\") as f:\n    for row in csv.DictReader(f):\n        count += row[\"qty\"]\n        total += money(row)\nprint(f\"{count} items, total {total:.2f}\")",
       lang:"py",
       label:"orders.py",
       pylab:"pl-hello",
       cap:"Stops with `TypeError: unsupported operand type(s) for +=: 'int' and 'str'` on line 15."
      },
      "Now make the smallest program that still shows the same error. Delete everything that isn’t needed and run again after each deletion: the file, the function, the CSV reading. Aim for two lines. Expected, with something like this:",
      {
       code:"count = 0\ncount += \"2\"",
       lang:"py",
       label:"A minimal example",
       pylab:"pl-hello",
       cap:"Stops with `TypeError: unsupported operand type(s) for +=: 'int' and 'str'` on line 2."
      },
      "Shrinking shows the cause: `row[\"qty\"]` is the text `\"2\"`, and you can’t add text to a number. The fix in `orders.py` is `count += int(row[\"qty\"])`. Expected then: `3 items, total 10.50`."
     ]
    },
    {
     h:"AI assistants: help without handing over your thinking",
     body:[
      "AI chat assistants and coding tools ({{ai-coding-tools|Unit 11}}) can be very good at explaining an error message in plain words. They can suggest where to look, or describe what an unfamiliar line does. MIT’s Missing Semester calls them “surprisingly useful debugging assistants”. In the same breath, it warns that they “can hallucinate plausible-sounding but wrong explanations”. Use them in a way that keeps you learning:",
      {
       ol:[
        "**Guess first.** Read the error and decide what you think it means before you ask. Then compare.",
        "**Ask for an explanation or a hint as well as a fix**: “Explain this traceback and where I should look” teaches more than “fix my code”.",
        "**Give the same things you’d give a person**: a minimal example, the full error, and what you expected.",
        "**Verify everything.** Run the suggestion. Read it line by line until you can explain it. Check functions and options against the documentation; an assistant can invent a parameter that doesn’t exist, or confidently fix the wrong problem.",
        "**Check any package it tells you to install** really exists and is the one you want, on pypi.org, before installing. Invented package names are a real attack route: people register the names AI tools tend to make up (“hallucinated packages”, Unit 11)."
       ]
      },
      {
       warn:"Never paste secrets into an AI tool: passwords, API keys, tokens, private keys, or other people’s personal data from your files. Depending on the service and your settings, what you type may be stored, reviewed or used for training. Follow your school’s or employer’s rules on which tools may see their code at all."
      },
      "Think Python ends its chapters with “Ask a virtual assistant” exercises. Its final chapter makes a useful point. The thinking you do to **write** a clear prompt and **judge** the answer is valuable in itself, like explaining to a rubber duck. Suppose you find yourself pasting errors back and forth without reading them. Stop and go back to step 1 of the ladder."
     ]
    },
    {
     h:"Retreat, rest and come back",
     body:[
      "Think Python’s “six R’s” of debugging end with two that aren’t about code at all. **Retreating**: “At some point, the best thing to do is back up – undoing recent changes – until you get to a program that works.” If you use Git (Unit 7), that’s exactly what your last [[commit-git|commit]] is for; otherwise, keep a copy of the last working version before big changes. **Resting**: “If you give your brain a break, sometime it will find the problem for you.”",
      "Signs it’s time to step away:",
      {
       list:[
        "You’re changing things at random to see what happens.",
        "You’ve read the same lines many times and can no longer really see them.",
        "You’re tense, angry at the computer, or telling yourself you’re bad at this. (You aren’t: you’re at the stuck stage, which everyone visits.)"
       ]
      },
      "A walk, a meal or a night’s sleep often does more than another hour of staring. Before you go, write down what you know so far: what fails, what you’ve ruled out, and your next idea. That note gets you moving again quickly, and if you do need to ask for help, it’s half of your question already written.",
      {
       key:"Getting unstuck, in order: read, reproduce, search, read the docs, shrink it to a minimal example, then ask with code, error, expected and got. Rest whenever you need to."
      }
     ]
    },
    {
     h:"Common misconceptions",
     body:[
      {
       list:[
        "**“Good programmers don’t need to search.”** Professionals search and read documentation constantly; knowing what to search for is part of the skill.",
        "**“The top answer is always right.”** It may be old, for another version, or for a slightly different problem. Check the date and test it.",
        "**“A screenshot of my code is enough.”** Helpers need text they can copy and run, plus the full error.",
        "**“If the AI’s fix runs, it’s correct.”** Code can run and still be wrong, or hide the real problem. Understand it and test the edge cases.",
        "**“Taking a break is giving up.”** Resting and retreating are recognized debugging steps, and they often work."
       ]
      }
     ]
    }
   ],
   try:[
    {
     id:"t2u9-l5-x1",
     after:1,
     type:"sort",
     q:"Lucía’s script failed with `KeyError: 'Membership_Fee_2026'` in her file `C:\\Users\\Lucia\\Desktop\\club\\fees.py`. Which parts belong in her search?",
     buckets:["Keep in the search", "Leave out"],
     items:[
      {t:"`python`", b:0, why:"Says which language. Without it you may get results about other tools that also use the word KeyError."},
      {t:"`KeyError`", b:0, why:"The error type is shared by everyone who meets this problem."},
      {t:"`csv DictReader`", b:0, why:"The module she’s using narrows it to the right situation."},
      {t:"`'Membership_Fee_2026'`", b:1, why:"That column name is hers alone; nobody else’s answer will contain it."},
      {t:"`C:\\Users\\Lucia\\Desktop\\club`", b:1, why:"Her folder path is personal and unhelpful in a search, and better not shared publicly."},
      {t:"`fees.py`", b:1, why:"Her own file name; nobody else’s question will mention it."}
     ]
    },
    {
     id:"t2u9-l5-x2",
     after:1,
     type:"mcq",
     q:"Kenji finds an answer that fixes his problem with `print \"Total:\", total`. Python 3 rejects it with a SyntaxError. What does this tell him?",
     options:[
      {
       t:"The answer was written for Python 2",
       ok:true,
       why:"Right. He should look for a newer answer or adapt it to Python 3. `print` without brackets is Python 2 syntax. In Python 3 it’s a function: `print(\"Total:\", total)`. Check the date and version of answers you find."
      },
      {t:"His Python is broken and needs reinstalling", why:"Python 3 is working correctly: it’s rejecting Python 2 syntax."},
      {t:"He needs to add a semicolon at the end", why:"Python doesn’t need semicolons. The missing brackets are the problem."},
      {t:"The search engine gave him the wrong language", why:"It’s Python, but Python 2, an older version that ended in 2020."}
     ]
    },
    {
     id:"t2u9-l5-x4",
     after:3,
     type:"spot",
     q:"Ana is about to post this question on a public forum. Tap every part she should **change or remove** before posting.",
     ask:"should change",
     parts:[
      {
       t:"Title: “HELP!!! code broken”",
       flag:true,
       why:"The title should say what’s wrong, for example “KeyError when reading a CSV exported from Excel with csv.DictReader”."
      },
      "\n",
      {t:"I’m trying to total the amount column of a CSV.", flag:false, why:"Good: a clear one-sentence goal."},
      "\n",
      {t:"[a phone photo of the screen showing the code]", flag:true, why:"Code should be pasted as text, so helpers can copy and run it and screen readers can read it."},
      "\n",
      {
       t:"API_KEY = \"sk-live-…\" (left in the code)",
       flag:true,
       why:"A secret key must never be posted. Replace it with a fake value. If a real key has ever been shared anywhere, treat it as exposed: revoke it and make a new one."
      },
      "\n",
      {
       t:"Expected 52.50, got KeyError: 'amount' (full traceback pasted as text)",
       flag:false,
       why:"Exactly right: what she expected, what she got, and the full error as text."
      },
      "\n",
      {t:"Python 3.13 on macOS", flag:false, why:"Versions help people reproduce the problem."}
     ]
    },
    {
     id:"t2u9-l5-x7",
     after:3,
     type:"explain",
     q:"Explain what a minimal reproducible example is. Explain why making one often helps even before you ask anyone for help.",
     hint:"What do you do to your script to make one? What might you notice along the way?",
     model:"A minimal reproducible example is the smallest complete piece of code that still shows the problem. Anyone can run it on their own computer and see the same thing. You make one by removing everything that isn’t needed (other functions, most of the data, the file reading). While you do this, check that the problem still happens. Very often you find the cause yourself along the way. If not, you share it as text, not a screenshot. Include what you expected, what you got and the full traceback. Remove passwords and personal data first. Helpers can then run it straight away.",
     points:[
      "Says it is the smallest complete code that still shows the problem",
      "Says you build it by removing things while checking the bug remains",
      "Says you often find the cause yourself while doing this",
      "Says anyone can run it and see the same problem, so helpers can start straight away"
     ]
    },
    {
     id:"t2u9-l5-x3",
     after:4,
     type:"match",
     q:"Match each need with the best place to look first.",
     pairs:[
      [
       "Exactly which parameters `open()` accepts in your Python version",
       "The Python Standard Library docs on docs.python.org (version menu set to yours)",
       "The official reference is the most reliable description of what Python does."
      ],
      [
       "A quick reminder of what `str.strip` does, without leaving the terminal",
       "`help(str.strip)` at the `>>>` prompt",
       "`help()` shows the built-in documentation right where you are working."
      ],
      [
       "Whether others have hit the same strange error message",
       "A web search for the shared part of the message",
       "Someone has probably met it before; their question and its answers may explain it."
      ],
      [
       "A plain-words explanation of a traceback you’ve already tried to read",
       "An AI assistant, then check its explanation against the code and docs",
       "Good for explanations, as long as you verify, and never paste secrets."
      ]
     ]
    },
    {
     id:"t2u9-l5-x5",
     after:4,
     type:"mcq",
     q:"An AI assistant tells Sione to run `pip install csvfixer-pro` to solve his CSV problem. He has never heard of this package. What should he do first?",
     options:[
      {
       t:"Check on pypi.org that the package is real and trusted",
       ok:true,
       why:"Right. Check that it exists, is the one he wants and is well maintained, or ask for a solution with the built-in csv module. AI tools sometimes invent package names, and attackers register those names with harmful code inside. The built-in `csv` module may be all he needs."
      },
      {
       t:"Install it straight away: the assistant wouldn’t suggest something harmful",
       why:"Assistants can invent or misremember package names, and they can’t check what a package does today. Verify before installing anything."
      },
      {
       t:"Install it with administrator rights so it definitely works",
       why:"That gives an unknown package more power over his computer. It makes any risk worse, not better."
      },
      {t:"Paste his whole CSV of member details to the assistant so it can check", why:"Member data is personal information. Share a few made-up rows instead."}
     ]
    },
    {
     id:"t2u9-l5-x6",
     after:4,
     type:"order",
     q:"Priya has been stuck for a while on a script that reads a 3,000-row CSV. Put her next steps in a sensible order.",
     items:[
      {t:"Read the whole traceback again, bottom line first", why:"The quickest step, and it’s easy to skip details when tired."},
      {t:"Search for the shared part of the error message with `python` and `csv`", why:"Someone may already have explained this exact error."},
      {t:"Check the `csv` documentation for the function she’s using", why:"The docs say exactly what the function expects and returns."},
      {t:"Shrink it to a minimal example: three rows and only the failing lines", why:"This often reveals the cause, and if not, it’s exactly what a helper needs."},
      {
       t:"Ask a person or an AI assistant, with the example, the full error, and what she expected",
       why:"By now she can ask a clear question, and has made any secrets and personal data safe to share."
      }
     ]
    }
   ],
   apply:{
    intro:"Practice each rung of the ladder on a real error. Everything here works on a phone, using the Python Lab and your browser.",
    tasks:[
     {
      t:"Search an error well",
      how:[
       "Pick an error you met in this unit. For example, pick the TypeError from multiplying strings, or the UnicodeDecodeError.",
       "Write two searches: a bad one (the whole traceback, or just “error”) and a good one (shared words, `python`, the module).",
       "Try both. Open the first two results of the good search and check: same problem? same Python version? date?"
      ],
      write:"Your two searches, and what the better one found."
     },
     {
      t:"Read the documentation",
      how:{
       win:[
        "Go to docs.python.org and set the version menu to your Python (`python --version` in PowerShell).",
        "Find the page for the `csv` module and read the entry for `DictReader`: signature, first paragraph, and the example.",
        "In PowerShell, start `python`, then try `help(open)` and `dir(\"text\")`. Type `exit()` to leave."
       ],
       mac:[
        "Go to docs.python.org and set the version menu to your Python (`python3 --version` in Terminal).",
        "Find the `csv` module page and read `DictReader`: signature, first paragraph, example.",
        "In Terminal, start `python3`, try `help(open)` (press [[kbd:Q]] to leave the help) and `dir(\"text\")`, then `exit()`."
       ],
       chromeos:[
        "Open docs.python.org in Chrome, set the version menu, and read `csv.DictReader`.",
        "In the Linux Terminal, start `python3` and try `help(open)` and `dir(\"text\")`."
       ],
       phone:[
        "Open docs.python.org in your phone’s browser. The pages work on small screens; use the search box to find `csv`.",
        "Read the `DictReader` entry. In the Python Lab, run `import csv` and `help(csv.reader)`, and compare its short description with the website. Then try the docs’ example. Start the program by writing a small `names.csv` with `first_name,last_name` columns, because the Lab’s folder starts empty."
       ]
      },
      write:"What does the newline='' note in the csv docs say, in your own words?"
     },
     {
      t:"Write a minimal example and a good question",
      how:[
       "Take a bug from this unit (or make one: forget `int()` in the CSV total).",
       "Shrink it until it’s under ten lines, runs on its own, and still shows the error. Replace the file with a list of lines if you can.",
       "Write the question with all five parts: goal, code as text, expected vs got (full traceback), what you tried, versions. Check it contains no secrets or real personal data.",
       "Optional: give the same question to an AI assistant, ask for an explanation rather than a fix, and check its answer against the docs."
      ],
      write:"Paste your question. Did shrinking it reveal the cause?"
     }
    ],
    proof:"A pair of searches (weak and strong), with what the strong one found. Notes from one documentation entry. A complete question with a minimal reproducible example and no secrets in it."
   },
   read:[
    {book:"missing", where:"“Debugging and Profiling”: “AI for Debugging”", note:"Short, balanced advice: useful, but able to hallucinate convincing wrong explanations."},
    {
     book:"thinkpy",
     where:"12.10 “Debugging” (especially retreating and resting) and Chapter 19, “Final thoughts”; also try any chapter’s “Ask a virtual assistant” exercises"
    },
    {
     book:"atbs",
     where:"Introduction: “How to Find Help” and “Asking Smart Programming Questions”",
     note:"Short and practical: explain what you’re trying to do as well as what you did, and share the entire error message and your code."
    }
   ]
  }
  ],
  checkpoint:["t2u9-q02", "t2u9-q05", "t2u9-q10", "t2u9-q12", "t2u9-q13", "t2u9-q22", "t2u9-q18", "t2u9-q20", "t2u9-q26", "t2u9-q29", "t2u9-q31", "t2u9-q37"],
  cpBank:[
   {
    id:"t2u9-cp01",
    lesson:"t2u9-l7",
    level:1,
    q:"Rosa’s script runs `open(\"scores.txt\", \"a\", encoding=\"utf-8\")` and writes one line. There is no `scores.txt` yet. What happens?",
    options:[
     {t:"It stops with `FileNotFoundError`", why:"That’s what mode `\"r\"` does with a missing file. Mode `\"a\"` creates it."},
     {t:"Python creates `scores.txt` and writes the line", ok:true, why:"Mode `\"a\"` adds to the end of a file that exists, and creates the file if it doesn’t."},
     {t:"It stops with `FileExistsError`", why:"That comes from mode `\"x\"`, and only when the file already exists."},
     {t:"Nothing is written until she makes the file by hand", why:"There’s no need: `\"a\"`, like `\"w\"`, creates a missing file."}
    ]
   },
   {
    id:"t2u9-cp02",
    lesson:"t2u9-l1",
    level:2,
    q:"Kai runs:\n\n`with open(\"list.txt\", \"w\", encoding=\"utf-8\") as f:`\n`    f.write(\"rice\")`\n`    f.write(\"tea\")`\n\nWhat does `list.txt` contain?",
    options:[
     {t:"`ricetea`, on one line", ok:true, why:"`write()` writes exactly the string it’s given and adds no line break. For two lines, end each string with `\\n`."},
     {t:"`rice` and `tea` on two lines", why:"Unlike `print()`, `write()` doesn’t start a new line. The words run together."},
     {t:"Only `tea`, because the second write replaced the first", why:"Mode `\"w\"` empties the file once, when it’s opened. Both writes then add to it."},
     {t:"Nothing, because the file was never closed", why:"The `with` block closes the file when it ends, so both writes are saved."}
    ]
   },
   {
    id:"t2u9-cp03",
    lesson:"t2u9-l9",
    level:1,
    q:"Lin saves `{\"paid\": False, \"note\": None}` with `json.dump`. How do those two values appear in the JSON file?",
    options:[
     {t:"`False` and `None`", why:"Those are Python’s spellings. JSON text writes them as `false` and `null`."},
     {t:"`\"False\"` and `\"None\"`, as strings", why:"JSON keeps them as real values, not text: `false` and `null`."},
     {t:"`0` and an empty string", why:"JSON has proper values for these: `false` and `null`."},
     {t:"`false` and `null`", ok:true, why:"JSON has its own rules: `true`, `false` and `null` in lower case, where Python has `True`, `False` and `None`."}
    ]
   },
   {
    id:"t2u9-cp04",
    lesson:"t2u9-l2",
    level:2,
    q:"A CSV’s `price` column holds values like `4.50`. Omar’s script does `int(row[\"price\"])`. What happens?",
    options:[
     {t:"It gives 4, dropping the decimals", why:"`int()` drops the decimals of a float such as 4.5, but it can’t read the text `'4.50'` at all."},
     {
      t:"A ValueError, because `int()` can’t read `'4.50'`",
      ok:true,
      why:"`int()` can’t read text with a decimal point in it: `ValueError: invalid literal for int() with base 10: '4.50'`. Use `float(row[\"price\"])` for prices."
     },
     {t:"It gives 4.5", why:"`int()` never gives a decimal, and it can’t read this text anyway."},
     {t:"A TypeError, because every CSV cell is a string", why:"A string is exactly what `int()` expects. The problem is the value: a decimal point it can’t read."}
    ]
   },
   {
    id:"t2u9-cp05",
    lesson:"t2u9-l9",
    level:3,
    q:"Ana’s export uses semicolons between cells and decimal commas, like `Ana;3,50` under the header `name;amount`. Read with a plain `csv.DictReader`, the rows come out wrong. What’s the fix?",
    options:[
     {
      t:"Use `delimiter=\";\"` and swap `,` for `.` before `float()`",
      ok:true,
      why:"The reader splits on commas unless told otherwise. With `;` as the delimiter the cells come out right, and `float()` needs a dot as the decimal mark."
     },
     {
      t:"Split each line with `split(\",\")` instead",
      why:"Splitting on commas breaks `3,50` in two. Don’t take CSVs apart by hand; tell the `csv` module the delimiter."
     },
     {
      t:"Open the file in a spreadsheet app and save it again as CSV",
      why:"Spreadsheet apps guess what cells mean and may change the data. Python reads it safely once it knows the delimiter."
     },
     {t:"Open it with `encoding=\"utf-8-sig\"`", why:"`utf-8-sig` removes Excel’s hidden first character. It doesn’t change which character separates the cells."}
    ]
   },
   {
    id:"t2u9-cp06",
    lesson:"t2u9-l3",
    level:2,
    q:"`old = Path(\"photos/IMG_0001.JPG\")`. What does `new = old.with_name(\"beach-001.jpg\")` do?",
    options:[
     {t:"Renames the photo on the disk", why:"It doesn’t touch the disk. Renaming needs `old.rename(new)`."},
     {t:"Makes a copy of the photo, called `beach-001.jpg`, beside it", why:"No file is created. It only gives back a path."},
     {t:"Gives `beach-001.jpg` in the working directory", why:"`with_name` keeps the same folder, `photos`, and changes only the last part."},
     {
      t:"Gives the path `photos/beach-001.jpg`, and nothing more",
      ok:true,
      why:"`with_name` builds a path in the same folder with a different name. Only `old.rename(new)` would change the file."
     }
    ]
   },
   {
    id:"t2u9-cp07",
    lesson:"t2u9-l11",
    level:3,
    q:"Mei’s tidy script looks up each file’s folder with `kinds.get(item.suffix.lower())` and skips any file whose lookup gives `None`. `kinds` has `\".pdf\": \"Documents\"` but no `\".mp3\"` entry. What happens to `Report.PDF` and `song.mp3`?",
    options:[
     {t:"Both are left alone, because `.PDF` is in capitals", why:"`.lower()` turns `.PDF` into `.pdf` before the lookup, so the capitals don’t matter."},
     {
      t:"`Report.PDF` moves to Documents; `song.mp3` stays",
      ok:true,
      why:"`.suffix.lower()` turns `.PDF` into `.pdf`, which is in the dictionary. `.get()` gives `None` for `.mp3`, so that file is skipped."
     },
     {t:"The script stops with a KeyError at `song.mp3`", why:"`.get()` gives `None` for a missing key instead of raising a KeyError."},
     {t:"`song.mp3` goes to Documents, the first folder listed", why:"`.get()` finds only an exact key. With no `.mp3` key it gives `None`, and the file is skipped."}
    ]
   },
   {
    id:"t2u9-cp08",
    lesson:"t2u9-l4",
    level:2,
    q:"A CSV row reads `Kemi,Lagos ,2026`, with a space after Lagos. `row[\"city\"] == \"Lagos\"` is `False`, yet `print(row[\"city\"])` shows `Lagos`. How can Kemi see the problem and fix it?",
    options:[
     {t:"Convert the cell with `int(row[\"city\"])` before comparing", why:"A city name isn’t a number, so `int()` would stop with a ValueError."},
     {t:"Use `=` instead of `==` in the comparison", why:"`=` assigns a value. Comparing needs `==`; the value itself has an extra space."},
     {
      t:"Print `repr(row[\"city\"])`, then compare after `.strip()`",
      ok:true,
      why:"`repr()` shows hidden characters, here `'Lagos '` with its trailing space. Compare `row[\"city\"].strip()`, which removes spaces from both ends."
     },
     {t:"Open the CSV with mode `\"a\"`", why:"Mode `\"a\"` adds to the end of a file. It doesn’t change what’s in the cells."}
    ]
   },
   {
    id:"t2u9-cp09",
    lesson:"t2u9-l4",
    level:3,
    q:"Sione’s traceback has six frames. The bottom two are in files whose paths contain `site-packages`; the four above are in his own `report.py`. Where should he look first?",
    options:[
     {
      t:"At the lowest frame in `report.py`",
      ok:true,
      why:"When a traceback passes through code you didn’t write, the lowest frame in your own file is usually where the problem starts."
     },
     {t:"At the very top frame, because it ran first", why:"The top frame is the oldest call, usually far from the problem. Start near the bottom, in your own code."},
     {t:"Inside the `site-packages` files, to correct them", why:"That’s other people’s installed code. The bug is most likely in what his code passed to it."},
     {
      t:"Nowhere, because errors in `site-packages` aren’t his to fix",
      why:"The crash may happen there, but the cause is often a value from his own code. Check his lowest frame."
     }
    ]
   },
   {
    id:"t2u9-cp10",
    lesson:"t2u9-l12",
    level:3,
    q:"Ravi adds `assert qty > 0, \"quantity must be positive\"` to check what users type into his order script. Why is that a poor choice?",
    options:[
     {t:"`assert` only works inside test files, not in scripts", why:"`assert` works anywhere. It’s a poor fit here because it can be switched off."},
     {t:"The message has to be an f-string", why:"Any string works as the message. The problem is using `assert` for user input."},
     {
      t:"`python3 -O` turns asserts off; input needs an `if`",
      ok:true,
      why:"`assert` is for catching your own mistakes and for tests. Bad input needs a check that always runs."
     },
     {t:"`assert` fixes the value without warning instead of stopping", why:"A false assertion stops the program with an `AssertionError`. It never changes values."}
    ]
   },
   {
    id:"t2u9-cp11",
    lesson:"t2u9-l5",
    level:2,
    q:"The documentation shows `str.split(sep=None, maxsplit=-1)`. What does that tell you about `maxsplit`?",
    options:[
     {
      t:"You must always pass it when you call `split()`",
      why:"A parameter with `=` in the signature has a default, so it can be left out. `\"a b\".split()` works fine."
     },
     {t:"It can only ever be -1", why:"-1 is only the default. Like `mode='r'` in `open()`, you can pass a different value when you need one."},
     {t:"It has a default, so you can leave it out", ok:true, why:"In a signature, `name=value` means the parameter has a default. Leave it out and `split()` uses -1."},
     {
      t:"`split()` ignores it unless `sep` is also given",
      why:"The signature says nothing like that. Each parameter with `=` has its own default and can be passed on its own."
     }
    ]
   },
   {
    id:"t2u9-cp12",
    lesson:"t2u9-l5",
    level:1,
    q:"In the REPL, Ines can’t remember the exact name of the string method that removes spaces from both ends. What’s a quick way to find it?",
    options:[
     {t:"`print(\"text\")`", why:"That just shows the text. It doesn’t list any methods."},
     {
      t:"`dir(\"text\")`, which lists a string’s methods",
      ok:true,
      why:"`dir()` lists a value’s methods, such as `upper`, `split` and `strip`. Then `help(…)` explains the one she picks."
     },
     {t:"`import strip`, which loads the method by name", why:"`strip` is a string method, not a module, so there’s nothing to import."},
     {t:"`type(\"text\")`, which shows what kind of value it is", why:"`type()` says what kind of value it is (`str`), not what it can do."}
    ]
   }
  ],
  codex:[
   {
    id:"py-files",
    title:"Reading and writing text files in Python",
    aka:["open()", "with open", "file modes", "write mode", "append mode", "read a file", "encoding utf-8", "FileNotFoundError"],
    tags:["python", "files"],
    summary:"Open text files with `with open(path, mode, encoding=\"utf-8\") as f:`; mode \"w\" empties the file first, \"a\" adds to the end, \"x\" refuses to overwrite.",
    levels:{
     starter:[
      "Variables vanish when a program ends. To keep anything, a program writes it to a **file**, and to use data from elsewhere, it reads one.",
      "In Python you open a file, use it, and close it. The safe pattern does the closing for you:",
      {code:"with open(\"notes.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"Buy rice\\n\")", lang:"py"},
      "The second argument is the **mode**: `\"r\"` reads (the default), `\"w\"` writes from scratch, `\"a\"` adds to the end. The big trap: **`\"w\"` empties an existing file the moment it opens it**, with no warning and no undo.",
      "Always add `encoding=\"utf-8\"`, so accented letters, other alphabets and emoji are saved and read the same way on every computer.",
      {key:"Reading: `with open(path, encoding=\"utf-8\") as f:`. Adding: mode `\"a\"`. Starting fresh: `\"w\"`, carefully."},
      "The same pattern works for any **text** file: notes, logs, CSV and JSON data, web pages, even other Python scripts. Photos and Word documents are binary files and need other tools."
     ],
     builder:[
      {
       table:[
        ["Mode", "If the file exists", "If it doesn’t"],
        ["`\"r\"`", "Reads it", "FileNotFoundError"],
        ["`\"w\"`", "Empties it, then writes", "Creates it"],
        ["`\"a\"`", "Writes at the end", "Creates it"],
        ["`\"x\"`", "FileExistsError", "Creates it"]
       ]
      },
      "**Reading.** `f.read()` returns the whole file as one string. Looping `for line in f:` gives one line at a time, each still ending in `\\n`, so use `line.strip()` before comparing or converting. Path objects offer one-line versions for small files: `p.read_text(encoding=\"utf-8\")` and `p.write_text(text, encoding=\"utf-8\")`.",
      "**Writing.** `f.write(s)` writes exactly `s` and returns the number of characters written; unlike `print`, it adds no line break. `print(…, file=f)` is an alternative that does add one.",
      "**Why `with`.** The `with` statement closes the file when the block ends, even if an error happens inside it. Until a written file is closed, part of the text may still be in a memory buffer rather than on disk.",
      "**Common errors.** `FileNotFoundError` usually means the relative path is being looked up from a different working directory, or the name differs (hidden `.txt.txt`, capitals, spaces). `UnicodeDecodeError` means the bytes aren’t in the encoding you asked for. Garbled text such as `cafÃ©` means UTF-8 bytes were read as another encoding.",
      "**Checking first.** `Path(p).exists()` tells you whether something is there before you read it, and `Path(\"folder\").mkdir(exist_ok=True)` makes sure a folder exists before you write into it.",
      {tip:"For a log that must keep its history, use `\"a\"`. For a report that must never replace an older one, use `\"x\"`."}
     ],
     pro:[
      "**Default encoding.** Without `encoding=`, Python versions before 3.15 use the locale’s preferred encoding, which on many Windows systems is a legacy code page such as cp1252. Python 3.15 (released October 2026; PEP 686) makes UTF-8 mode the default, but code that runs on older versions should still pass `encoding=\"utf-8\"` (or `encoding=\"locale\"` when you really want the system’s). Setting the environment variable `PYTHONWARNDEFAULTENCODING=1` makes Python warn about calls that leave it out.",
      "**Errors handling.** `errors=\"replace\"` swaps undecodable bytes for a replacement character instead of failing; useful for skimming messy files, dangerous for data you will save back.",
      "**Text vs binary.** Text mode decodes bytes to `str` and translates line endings: on reading, `\\r\\n` and `\\r` become `\\n` (universal newlines); on writing, `\\n` becomes the platform’s line separator. Binary mode (`\"rb\"`, `\"wb\"`) gives raw `bytes` with no decoding or translation, which is what images, PDFs and other non-text files need. The `csv` module wants `newline=\"\"` so that it can manage line endings itself.",
      "**Atomic replacement.** `\"w\"` truncates first, so a crash mid-write leaves a half-written file. For important files, write to a temporary file in the same folder, then `Path.replace()` it onto the real name. On the same file system, readers then see either the old file or the new one, never half of one (Python’s documentation promises this on POSIX systems such as macOS and Linux).",
      "**Large files.** Iterating `for line in f` reads a line at a time, so memory stays small however big the file is; `f.read()` loads everything at once.",
      "**Where the files are stored.** In browser-based Python (such as Pyodide, used by this app’s Python Lab), files are written to an in-memory file system, not to your device’s storage. This app’s Lab goes further and empties its folder before every run, so a program must create any file it reads, unless a challenge provides it."
     ]
    },
    related:["pathlib-paths", "csv-python", "reading-tracebacks"],
    read:[{book:"atbs", where:"Chapter 10, “Reading and Writing Files”"}, {book:"thinkpy", where:"Chapter 13, “Files and Databases”"}],
    sources:[
     {t:"Automate the Boring Stuff, 3rd ed., Chapter 10: Reading and Writing Files", url:"https://automatetheboringstuff.com/3e/chapter10.html"},
     {t:"Python documentation: Built-in Functions, open()", url:"https://docs.python.org/3/library/functions.html#open"},
     {t:"Python tutorial: Reading and Writing Files", url:"https://docs.python.org/3/tutorial/inputoutput.html#reading-and-writing-files"}
    ],
    checked:"2026-11"
   },
   {
    id:"pathlib-paths",
    title:"File paths and pathlib",
    aka:["Path", "pathlib.Path", "absolute path", "relative path", "working directory", "cwd", "backslash", "raw string"],
    tags:["python", "files", "paths"],
    summary:"A path is a file’s address; `pathlib.Path` joins paths with `/`, takes them apart with `.name`, `.stem`, `.suffix` and `.parent`, and works on every system.",
    levels:{
     starter:[
      "A **path** is the address of a file: the folders that lead to it, then its name. An **absolute** path starts at the top of the drive (`C:\\Users\\Ana\\notes.txt` on Windows, `/Users/ana/notes.txt` on a Mac). A **relative** path such as `notes/shopping.txt` starts from the **working directory**, the folder the program is running in.",
      "Windows separates folders with backslashes; macOS and Linux use forward slashes. Python’s `pathlib` module hides that difference:",
      {code:"from pathlib import Path\np = Path(\"notes\") / \"shopping.txt\"\nprint(p.name)   # shopping.txt", lang:"py"},
      "The `/` joins parts with the right separator for the computer the script runs on, so one script works on Windows, macOS and Linux. Path objects can also take a path apart: `.name`, `.stem` (name without extension), `.suffix` (the extension) and `.parent` (the folder).",
      {
       warn:"Typing a Windows path in an ordinary string can go wrong: `\\n` and `\\t` inside quotes mean new line and tab. Use forward slashes or a raw string such as `r\"C:\\new\\file.txt\"`."
      }
     ],
     builder:[
      {
       table:[
        ["Expression", "For `Path(\"club/2026/minutes.txt\")`"],
        ["`.name`", "`minutes.txt`"],
        ["`.stem`", "`minutes`"],
        ["`.suffix`", "`.txt`"],
        ["`.parent`", "`club/2026`"],
        ["`.with_name(\"agenda.txt\")`", "`club/2026/agenda.txt`"],
        ["`.with_suffix(\".md\")`", "`club/2026/minutes.md`"]
       ]
      },
      "**Where am I?** `Path.cwd()` is the working directory, `Path.home()` your home folder, and `p.resolve()` the absolute path a relative path points to. Printing `p.resolve()` is the quickest way to debug `FileNotFoundError`.",
      "**Asking about the disk.** `p.exists()`, `p.is_file()` and `p.is_dir()` check what’s there. `p.mkdir(parents=True, exist_ok=True)` creates a folder and any missing parents without failing if it exists. `p.iterdir()` lists a folder; `p.glob(\"*.csv\")` finds matching names; `p.rglob(\"*.csv\")` searches subfolders too. Wrap listings in `sorted()` when order matters, because the file system returns them in no particular order.",
      "**Working directory.** Run `python3 script.py` from a terminal and the working directory is the terminal’s current folder. Editors often use the script’s folder or the project folder. To make a script find files next to itself whatever the working directory, build paths from `Path(__file__).parent`.",
      "**Joining safely.** Build paths with `/` rather than gluing strings together (`\"notes\" + \"/\" + name`), which breaks on the other system’s separator. One surprise: if a later part is itself absolute, it wins, so `Path(\"notes\") / \"/etc\"` is just `/etc`. `.with_stem(\"agenda\")` changes only the name before the extension.",
      "**The backslash trap.** `\"C:\\Users\\Ana\"` is a SyntaxError because `\\U` starts a Unicode escape; `\"C:\\docs\\new.txt\"` contains a line break. Since Python 3.12, an unknown escape such as `\\d` also triggers a SyntaxWarning."
     ],
     pro:[
      "**Pure and concrete paths.** `PurePosixPath` and `PureWindowsPath` manipulate path strings without touching the disk, useful for handling Windows paths on Linux or the reverse. `Path` is the concrete class for the current system, with methods that do touch the disk.",
      "**Case sensitivity.** Windows and, by default, macOS file systems ignore case; Linux file systems don’t. `Path.glob()` follows the platform by default (case-insensitive on Windows); since Python 3.12 it accepts `case_sensitive=` to choose. A script tested on Windows may miss `.JPG` files on Linux, so compare `p.suffix.lower()`.",
      "**Order.** `iterdir()` and `glob()` return entries in an arbitrary order that depends on the file system. Wrap them in `sorted()` whenever order matters.",
      "**Strings still work.** Almost every standard-library function that takes a file name accepts a `Path` (a “path-like object”), and `str(p)` converts one when a library insists on a string. `os.path` is the older, string-based module you’ll see in older code; `pathlib` is the modern equivalent for most jobs.",
      "**Relative to what?** `Path.rename()` and friends interpret a relative target relative to the working directory, not to the original file’s folder. `old.with_name(new_name)` keeps the target in the same folder.",
      "**Portability.** Characters such as `: * ? \" < > |` are not allowed in Windows file names, and names like `CON` or `NUL` are reserved. Code that builds file names from data (dates with colons, titles with slashes) should replace such characters."
     ]
    },
    related:["py-files", "renaming-files-safely", "folders-paths", "shell-navigation"],
    read:[{book:"atbs", where:"Chapter 10, “Reading and Writing Files”, from “Files and Filepaths” to “Checking Path Validity”"}],
    sources:[
     {t:"Python documentation: pathlib — Object-oriented filesystem paths", url:"https://docs.python.org/3/library/pathlib.html"},
     {t:"Automate the Boring Stuff, 3rd ed., Chapter 10", url:"https://automatetheboringstuff.com/3e/chapter10.html"}
    ],
    checked:"2026-11"
   },
   {
    id:"csv-python",
    title:"CSV and JSON in Python",
    aka:["csv module", "csv.reader", "DictReader", "DictWriter", "csv.writer", "newline=''", "utf-8-sig", "json.load", "json.dump"],
    tags:["python", "data", "spreadsheets"],
    summary:"Python’s `csv` module reads and writes spreadsheet-style text safely, giving every cell as a string; `json` saves nested lists and dictionaries.",
    levels:{
     starter:[
      "A CSV file is a table in plain text: one row per line, commas between cells. Python’s built-in `csv` module reads it properly, including values such as `\"cookies, oat\"` that contain a comma, which a simple split on commas gets wrong.",
      {code:"import csv\nwith open(\"sales.csv\", newline=\"\", encoding=\"utf-8\") as f:\n    for row in csv.DictReader(f):\n        print(row[\"item\"])", lang:"py"},
      "`DictReader` uses the header row as names, so each row is a dictionary.",
      {key:"Every cell arrives as **text**. Convert with `int()` or `float()` before doing arithmetic, or `\"3\" * 2` gives `\"33\"`."},
      "Unlike a spreadsheet app, Python never guesses: codes like `00731` keep their zeros, and nothing turns into a date by accident. That makes a script a safe way to look inside a CSV without changing it. For data that is nested rather than a flat table, such as settings, use the `json` module."
     ],
     builder:[
      "**Reading.** Open with `newline=\"\"` and an explicit encoding. `csv.reader(f)` gives lists; `csv.DictReader(f)` gives dictionaries keyed by the header. `list(csv.DictReader(f))` keeps all rows for counting or several passes.",
      "**Totals and groups.** Loop, convert, accumulate: `total += int(row[\"qty\"]) * float(row[\"price\"])`. For a total per category, `totals[key] = totals.get(key, 0) + amount`. Add an `if` to filter.",
      "**Writing.** `csv.writer(f).writerow([…])` writes one list; `csv.DictWriter(f, fieldnames=[…])` with `writeheader()` and `writerows(dicts)` writes dictionaries. Values with commas or quotes are quoted automatically. Always write to a new file, not the one you’re reading.",
      "**Files from spreadsheets.** Excel’s “CSV UTF-8” adds a byte order mark, which turns the first header into `\\ufeffname`; read with `encoding=\"utf-8-sig\"`. Regional exports may use `;` between cells (`delimiter=\";\"`) and `,` as the decimal mark (`float(s.replace(\",\", \".\"))`).",
      {
       code:"import csv\nwith open(\"sales.csv\", newline=\"\", encoding=\"utf-8\") as f:\n    rows = list(csv.DictReader(f))\nwith open(\"big.csv\", \"w\", newline=\"\",\n          encoding=\"utf-8\") as f:\n    w = csv.DictWriter(f, fieldnames=rows[0].keys())\n    w.writeheader()\n    for row in rows:\n        if int(row[\"qty\"]) >= 10:\n            w.writerow(row)",
       lang:"py"
      },
      "That copies only the rows with a quantity of 10 or more into a new file, keeping the original columns. Note the `int()`: comparing the text `\"9\" >= \"10\"` would compare character by character and give the wrong answer.",
      "**JSON.** `json.dump(obj, f, indent=2)` writes, `json.load(f)` reads; `dumps` and `loads` work with strings. JSON keeps numbers, `true`/`false` and `null` (Python’s `True`, `False`, `None`)."
     ],
     pro:[
      "**Why `newline=\"\"`.** Python’s csv documentation asks for it on every file object used with the module. Without it, line breaks inside quoted fields are misinterpreted when reading, and on systems that write `\\r\\n` an extra `\\r` is added when writing, which shows up as blank rows in some apps. The writer’s default line terminator is `\\r\\n`.",
      "**Dialects and sniffing.** `csv.Sniffer().sniff(sample)` guesses the delimiter and quoting from a sample; use it for unknown files, but check the result. `quoting=csv.QUOTE_NONNUMERIC` makes the reader convert unquoted fields to floats, which is rarely what you want for codes.",
      "**Ragged rows.** `DictReader` puts extra fields under the key given by `restkey` (default `None`) and fills missing ones with `restval`. A row whose fields shift usually means bad quoting in the source.",
      "**Money and floats.** Floats are binary approximations, so sums can come out as `52.499999999`. Round for display with an f-string (`:.2f`), or use `decimal.Decimal` from strings when exact cents matter.",
      "**JSON details.** JSON object keys are always strings: a dictionary with integer keys comes back with string keys. Tuples become lists. `ensure_ascii=False` writes non-ASCII characters as themselves instead of `\\u` escapes. JSON has no date type; store dates as ISO 8601 strings such as `2026-11-05`.",
      "**Scale.** The `csv` module streams rows, so it handles files far bigger than a spreadsheet’s row limit. For heavier analysis, libraries such as pandas read CSVs into tables, but the type-conversion lessons still apply."
     ]
    },
    related:["csv-files", "cell-data-types", "tidy-data", "py-files"],
    read:[{book:"atbs", where:"Chapter 18, “CSV, JSON, and XML Files”"}],
    sources:[
     {t:"Python documentation: csv — CSV File Reading and Writing", url:"https://docs.python.org/3/library/csv.html"},
     {t:"Python documentation: json — JSON encoder and decoder", url:"https://docs.python.org/3/library/json.html"},
     {t:"Automate the Boring Stuff, 3rd ed., Chapter 18: CSV, JSON, and XML Files", url:"https://automatetheboringstuff.com/3e/chapter18.html"}
    ],
    checked:"2026-11"
   },
   {
    id:"renaming-files-safely",
    title:"Renaming and moving files with Python",
    aka:["rename", "Path.rename", "Path.replace", "shutil.move", "bulk rename", "batch rename", "organize downloads", "glob"],
    tags:["python", "automation", "files"],
    summary:"Select files with `glob`, plan new names, check for clashes with `exists()`, print a dry run, then rename; `rename` silently overwrites on macOS and Linux.",
    levels:{
     starter:[
      "Renaming hundreds of files by hand is slow and error-prone; a short script does it in a second. The pattern:",
      {
       ol:[
        "Pick the files: `sorted(folder.glob(\"IMG_*\"))`.",
        "Work out each new name, such as `beach-001.jpg`.",
        "Check the new name isn’t already taken.",
        "Print what you would do (a dry run).",
        "Only then rename for real."
       ]
      },
      {
       warn:"On macOS and Linux, Python’s `rename()` **replaces** a file that already has the new name, without asking. On Windows it stops with an error. Either way, your script should check first."
      },
      "Practice on copies of your files, keep a backup, and start with a dry run. The same pattern sorts a Downloads folder into subfolders by file type, or adds a date to the front of every scan. Choose the files carefully: a rule such as “names starting with IMG_” also means a second run finds nothing left to do."
     ],
     builder:[
      {
       code:"photos = sorted(folder.glob(\"IMG_*\"))\nfor n, old in enumerate(photos, start=1):\n    new = old.with_name(f\"beach-{n:03}{old.suffix.lower()}\")\n    if new.exists():\n        print(\"Skip:\", new.name)\n    elif DRY_RUN:\n        print(\"Would rename\", old.name, \"->\", new.name)\n    else:\n        old.rename(new)",
       lang:"py"
      },
      "`enumerate(…, start=1)` numbers the files from 1; `{n:03}` pads to `001`, so names sort correctly. `with_name` keeps the new path in the same folder. `suffix.lower()` treats `.JPG` and `.jpg` alike.",
      "**Moving** is renaming into another folder: `item.rename(folder / \"Pictures\" / item.name)`, after `mkdir(exist_ok=True)` on the destination. `shutil.move()` also works across drives, where `rename` may fail.",
      "**Selecting precisely** makes scripts safe to rerun: a renamer that only picks `IMG_*` files finds nothing to do the second time.",
      "**Plan first, act second.** For bigger jobs, build the whole plan as a list of `(old, new)` pairs, check it, and only then loop again to act:",
      {
       code:"plan = []\nphotos = sorted(folder.glob(\"IMG_*\"))\nfor n, old in enumerate(photos, start=1):\n    new = old.with_name(f\"beach-{n:03}{old.suffix.lower()}\")\n    plan.append((old, new))\n\nnew_names = [new.name for old, new in plan]\nif len(set(new_names)) != len(new_names):\n    print(\"Two files would get the same name. Stopping.\")",
       lang:"py"
      },
      "A set keeps only one copy of each name, so if it’s shorter than the list, two files were heading for the same name. If the check passes, print the plan as the dry run, and loop over `plan` once more to rename for real.",
      "**Copying instead.** `shutil.copy2(src, dst)` copies a file with its timestamps; `shutil.copytree(src, dst)` copies a folder. Copy-then-check-then-delete is slower but recoverable."
     ],
     pro:[
      "**Overwrite semantics.** `Path.rename(target)`: on Unix, an existing file target is replaced silently if permissions allow; on Windows, an existing target raises `FileExistsError`. `Path.replace(target)` replaces on every platform. Neither asks. Checking `exists()` first leaves a tiny window in which another process could create the file; for personal scripts that’s acceptable, and `\"x\"` mode or `os.link` tricks exist for stricter needs.",
      "**Collisions you create yourself.** Two inputs can map to the same output: photos renamed by timestamp to the second, or titles that differ only in punctuation removed by your cleaning. Build the full plan first, check that `len(set(new_names)) == len(new_names)`, and refuse to run if not.",
      "**Swaps and cycles.** Renaming `a → b` and `b → a` in sequence destroys data. Rename everything to temporary unique names first, then to final names.",
      "**Case-only renames.** On case-insensitive file systems (Windows, default macOS) `photo.JPG → photo.jpg` can be awkward; renaming via a temporary name is reliable.",
      "**Metadata.** File names often duplicate information in the file (photo EXIF dates). Third-party libraries can read it; standard `os.stat` gives modification times, which copying may or may not preserve (`copy2` tries to).",
      "**Deletion.** `Path.unlink()` and `shutil.rmtree()` bypass the Recycle Bin or Trash. The third-party Send2Trash package sends items there instead.",
      "**Synced folders.** Renaming thousands of files inside a cloud-synced folder (OneDrive, iCloud Drive, Google Drive, Dropbox) triggers thousands of uploads, and a mistake syncs to every device. Work on a local copy, then move the finished result into the synced folder."
     ]
    },
    related:["py-automation-safety", "pathlib-paths", "file-naming"],
    read:[{book:"atbs", where:"Chapter 11, “Organizing Files”"}],
    sources:[
     {t:"Python documentation: pathlib, Path.rename and Path.replace", url:"https://docs.python.org/3/library/pathlib.html"},
     {t:"Python documentation: shutil — High-level file operations", url:"https://docs.python.org/3/library/shutil.html"},
     {t:"Automate the Boring Stuff, 3rd ed., Chapter 11: Organizing Files", url:"https://automatetheboringstuff.com/3e/chapter11.html"}
    ],
    checked:"2026-11"
   },
   {
    id:"py-automation-safety",
    title:"Safe automation: dry runs, backups and idempotence",
    aka:["dry run", "idempotent", "backup before script", "--dry-run", "sys.argv", "run a python script", "python3 script.py"],
    tags:["python", "automation", "safety", "command line"],
    summary:"Scripts act fast and without judgment: back up, print a dry run first, make the real run opt-in, and design scripts so a second run does no harm.",
    levels:{
     starter:[
      "A script does exactly what its code says, to every file, in a second. That’s why mistakes in automation can be big. Four habits keep you safe:",
      {
       list:[
        "**Back up** the folder before a real run.",
        "**Dry run first**: print what the script would do, read it, and fix the rule until it’s right.",
        "**Make the real run deliberate**: a switch at the top (`DRY_RUN = True`) or an option you must type (`--go`).",
        "**Check afterwards**, and run it again: a well-made script then does nothing."
       ]
      },
      "That last idea, “a second run does no harm”, is called being **idempotent**. A script that only renames files starting with `IMG_` has it; one that adds “OLD-” to every name does not.",
      {key:"Rehearse, check, act, check. Never delete in a first version."},
      "Automate the Boring Stuff (Chapter 11) gives the same advice: comment out the line that really copies, moves, renames or deletes, print instead, and run that first."
     ],
     builder:[
      "**Dry-run switch on the command line.** `sys.argv` holds the words typed after `python3`:",
      {code:"import sys\nDRY_RUN = \"--go\" not in sys.argv", lang:"py"},
      "Forgetting `--go` is then harmless. Print one line per planned action, and a summary (“12 files would move, 3 skipped”).",
      "**Backups.** `shutil.copytree(src, f\"{src}-backup-{date.today()}\")` copies a folder; it refuses to overwrite an existing backup. Keep it until you’ve checked the result.",
      "**Running scripts.** macOS, Linux and ChromeOS Linux: `python3 script.py`. Windows: `python script.py` or `py script.py`, depending on how Python was installed. [[kbd:Ctrl]] + [[kbd:C]] stops a running script. The terminal’s folder becomes the working directory, so relative paths start there.",
      "**Summaries.** End a run with counts: how many files would move, how many were skipped and why. A summary that says “0 skipped” when you expected some is a useful warning.",
      "**Designing for reruns.** Select only items that still need work; skip targets that exist; create folders with `exist_ok=True`; log with mode `\"a\"`, accepting that logs grow.",
      "**Is it worth it?** Automate jobs that are repetitive, follow a clear rule and happen often or at scale. A one-off rename of ten files is quicker by hand; a monthly job on hundreds of files repays an hour of scripting many times over.",
      {tip:"Test on a practice folder of empty files made with `Path(name).touch()` before pointing a script at real data."}
     ],
     pro:[
      "**argparse.** For anything beyond one flag, the standard `argparse` module gives `--dry-run`/`--apply` options, help text and error messages for free. Many professional tools default to a dry run or require an explicit apply flag for destructive changes.",
      "**Logging over printing.** The `logging` module adds timestamps and levels and can write to a file, so you have a record of what a scheduled script did. Automate the Boring Stuff Chapter 5 introduces it.",
      "**Undo plans.** Have the script write a CSV of `old,new` pairs as it works; a second small script can reverse it. This is cheap insurance for renames.",
      "**Idempotence in practice.** True idempotence means the end state is the same whether the script runs once or many times, including after a crash halfway. Selecting by state (not by count), checking before acting, and making each step complete or not-at-all (write to a temp file, then replace) get you most of the way.",
      "**Scheduling.** Once trusted, scripts can run on a schedule (Task Scheduler on Windows, `launchd` or `cron` on macOS and Linux; Automate the Boring Stuff Chapter 19 mentions them briefly). A scheduled script has nobody watching, so it needs logging and safe defaults even more.",
      "**Permissions.** Don’t run personal scripts with administrator or `sudo` rights; a bug can then reach system files."
     ]
    },
    related:["renaming-files-safely", "backup", "shell-navigation"],
    read:[{book:"atbs", where:"Chapter 11, “Organizing Files”, and Chapter 12, “Designing and Deploying Command Line Programs”"}],
    sources:[
     {t:"Automate the Boring Stuff, 3rd ed., Chapter 11 (dry runs before copy, move, rename or delete)", url:"https://automatetheboringstuff.com/3e/chapter11.html"},
     {t:"Automate the Boring Stuff, 3rd ed., Chapter 12: Designing and Deploying Command Line Programs", url:"https://automatetheboringstuff.com/3e/chapter12.html"},
     {t:"Python documentation: sys.argv", url:"https://docs.python.org/3/library/sys.html#sys.argv"}
    ],
    checked:"2026-11"
   },
   {
    id:"reading-tracebacks",
    title:"Reading a Python traceback",
    aka:["traceback", "stack trace", "most recent call last", "error message", "exception", "frame"],
    tags:["python", "debugging", "errors"],
    summary:"A traceback lists the calls that led to an error, oldest first; read the last line for the error, the frame above it for where, and further up for why.",
    levels:{
     starter:[
      "When a Python program hits an error it can’t handle, it stops and prints a **traceback**: a report of what went wrong and where.",
      "Read it from the **bottom up**:",
      {
       ol:[
        "The **last line** is the error type and message, such as `ZeroDivisionError: division by zero`.",
        "The `File …, line …` just above it is **where** it happened, with the line of code shown.",
        "The lines further up show **how the program got there**: which line called which function."
       ]
      },
      "The title line says “most recent call last”: the newest step is at the bottom. Above each line of code, Python names the file, the line number and the function it was in, so you can jump straight there in your editor.",
      {tip:"The line where it crashed isn’t always where the mistake is. If a function was given a bad value, walk up the traceback to find where that value came from."}
     ],
     builder:[
      "Each `File \"…\", line N, in name` pair is a **frame**: one function call in progress. `<module>` is the script’s main body. Since Python 3.11, markers such as `~~~^^^` under the code point at the exact expression that failed.",
      {
       table:[
        ["Exception", "Usual meaning"],
        ["`NameError`", "A name doesn’t exist: typo, or used before it was assigned"],
        ["`TypeError`", "An operation got the wrong type: `\"3\" * \"2\"`, `1 + \"a\"`"],
        ["`ValueError`", "Right type, wrong value: `int(\"\")`, `int(\"4.50\")`"],
        ["`IndexError` / `KeyError`", "A list position or dictionary key that isn’t there"],
        ["`FileNotFoundError`", "No file at that path, often a working-directory issue"],
        ["`ZeroDivisionError`", "Division by zero, often an empty list’s length"]
       ]
      },
      "**Library frames.** When a traceback passes through modules you didn’t write (paths containing `lib` or `site-packages`), find the lowest frame in your own code: that’s where your code handed over something unexpected.",
      "**Crash site versus cause.** The failing line is often innocent: `sum(numbers) / len(numbers)` is correct, but not for an empty list passed in from three calls away. Ask “where did this value come from?” and walk up the frames.",
      "**Syntax errors** are different: Python can’t start, so there’s no chain of calls, just the file, the line, a caret and a message such as `expected ':'`. Look at that line and the one before it: an unclosed bracket or quote on the line above is a common cause."
     ],
     pro:[
      "**Chained exceptions.** “During handling of the above exception, another exception occurred” means an error happened inside an `except` block; “The above exception was the direct cause of the following exception” means code used `raise … from …` deliberately. Read both parts: the first is usually the root cause.",
      "**Exception groups** (Python 3.11+) appear with `+-+` boxes when several errors are raised together, for example by concurrent tasks.",
      "**Notes and hints.** Recent versions add suggestions such as “Did you mean: 'total'?” to NameError and AttributeError messages, and `add_note()` lets code attach extra context.",
      "**Printing tracebacks yourself.** `traceback.print_exc()` inside an `except` block prints the current traceback without stopping the program; `logging.exception()` writes it to a log.",
      "**Long recursion.** `RecursionError: maximum recursion depth exceeded` comes with a traceback in which the same frame repeats; Python collapses repeats into a line such as “[Previous line repeated 996 more times]”.",
      "**Handled errors.** `try`/`except` blocks catch exceptions so a program can carry on; a bare `except:` that hides every error makes bugs much harder to find, because the traceback never appears. Catch the specific exception you expect, such as `FileNotFoundError`.",
      "**Version differences.** Wording of messages changes between versions, so search for the stable part (the exception type and the main phrase), and compare with your own version’s output."
     ]
    },
    related:["debugging-strategies", "py-errors-tracebacks", "asking-for-help"],
    read:[{book:"thinkpy", where:"The “Debugging” sections at the end of chapters 1–6"}],
    sources:[
     {t:"Python tutorial: Errors and Exceptions", url:"https://docs.python.org/3/tutorial/errors.html"},
     {t:"Python documentation: Built-in Exceptions", url:"https://docs.python.org/3/library/exceptions.html"}
    ],
    checked:"2026-11"
   },
   {
    id:"debugging-strategies",
    title:"Debugging strategies",
    aka:["debugging", "print debugging", "rubber duck", "binary search debugging", "assert", "debugger", "breakpoint()", "pdb", "off-by-one", "edge cases"],
    tags:["python", "debugging"],
    summary:"Reproduce the bug, read the error, look inside with print or a debugger, narrow it down by halves, check assumptions with assert, and test the edges.",
    levels:{
     starter:[
      "Debugging is finding the difference between what your code **says** and what you **meant**. A calm routine beats guessing:",
      {
       ol:[
        "Make the bug happen again on purpose, with the smallest input.",
        "Read the whole error message.",
        "Print the values you’re unsure about.",
        "Explain the code line by line, even to a rubber duck.",
        "Fix one thing, then test again: the failing case, the normal cases and the edge cases."
       ]
      },
      "Bugs hide at the **edges**: empty lists, blank lines, zero, the first and last items. Off-by-one errors, a loop that runs once too often or too rarely, are the classic example.",
      {key:"The computer is doing exactly what the code says. Your job is to find where that differs from what you meant."},
      "When you’re going round in circles, undo back to the last version that worked, or take a break."
     ],
     builder:[
      "**Print debugging.** `print(f\"{total=}\")` shows a name and its value; `repr(x)` reveals spaces and `\\n`. Print what goes into a function and what comes out (Think Python 6.10).",
      "**Narrow it down by halves.** Check the data halfway through. Fine there? The bug is later. Each check halves the suspects: 64 steps need at most 6 checks. Commenting out half the suspect code works the same way, and `git bisect` does it across saved versions.",
      "**Assertions.** `assert len(scores) > 0, \"no scores\"` stops with your message when an assumption breaks. A few `assert` lines comparing a function’s output with known answers make simple tests. Assertions are skipped under `python -O`, so don’t use them to validate user input.",
      "**Debuggers.** Set a breakpoint, run in debug mode, step over or into lines and watch the variables: Thonny (**Run → Debug current script (nicer)**, [[kbd:Ctrl]] + [[kbd:F5]]), VS Code (**Run → Start Debugging**, [[kbd:F5]]), or `breakpoint()` in a terminal, which opens Python’s `pdb` (`p name`, `n`, `s`, `c`, `l`, `q`). The line shown at a pause has not run yet. This app’s Python Lab runs a program in one go and can’t wait for you to type, so use print debugging there, and a debugger on a computer or in Termux.",
      "**Rubber duck.** Explaining the code line by line, out loud, makes you notice what each line really does rather than what you meant. A friend, a pet or a written note works just as well.",
      "**The six R’s** (Think Python 12.10): reading, running, ruminating, rubberducking, retreating (undo back to working code) and resting."
     ],
     pro:[
      "**Logging.** For programs that run unattended, the `logging` module records events with levels (DEBUG, INFO, WARNING, ERROR) and timestamps; you can turn detail up or down without editing code. Missing Semester suggests logging “instead of ad hoc print statements”, and turning useful debugging prints into log statements before removing them.",
      "**Post-mortem debugging.** `python3 -m pdb script.py` runs a script under the debugger and, if it crashes, leaves you inside the failing frame to inspect variables; `pdb.pm()` does the same after a crash in the interactive prompt.",
      "**Conditional breakpoints.** VS Code and pdb (`break 12, total > 100`) can pause only when a condition is true, which saves stepping through thousands of loop rounds.",
      "**`PYTHONBREAKPOINT`.** Setting the environment variable `PYTHONBREAKPOINT=0` disables every `breakpoint()` call, so a forgotten one can’t hang a script; it can also point to another debugger.",
      "**Heisenbugs.** Some bugs change or vanish when observed: timing issues, or prints that change buffering. Record inputs and logs instead of relying on interactive inspection.",
      "**Changing one thing at a time.** Several simultaneous edits make it impossible to know which one mattered, and often introduce new bugs. Version control lets you diff what changed since the code last worked.",
      "**Regression tests.** Once fixed, add a test that reproduces the bug, so it can’t silently return. That’s the bridge to testing frameworks such as pytest (Unit 11)."
     ]
    },
    related:["reading-tracebacks", "asking-for-help", "testing-basics", "git-basics"],
    read:[{book:"atbs", where:"Chapter 5, “Debugging”"}, {book:"missing", where:"“Debugging and Profiling”"}, {book:"thinkpy", where:"12.10 “Debugging”"}],
    sources:[
     {t:"MIT Missing Semester (2026): Debugging and Profiling", url:"https://missing.csail.mit.edu/2026/debugging-profiling/"},
     {t:"Python documentation: pdb — The Python Debugger", url:"https://docs.python.org/3/library/pdb.html"},
     {t:"Think Python, 3rd ed., Chapter 12 (12.10 Debugging)", url:"https://allendowney.github.io/ThinkPython/chap12.html"}
    ],
    checked:"2026-11"
   },
   {
    id:"asking-for-help",
    title:"Getting help: search, documentation, good questions and AI",
    aka:["minimal reproducible example", "MRE", "Stack Overflow", "how to ask", "docs.python.org", "help()", "AI debugging", "search error message"],
    tags:["python", "debugging", "help", "ai"],
    summary:"Search the shared part of an error, read the official docs, shrink the problem to a minimal example, ask with expected-vs-got, and use AI to explain while verifying everything and sharing no secrets.",
    levels:{
     starter:[
      "Everyone gets stuck. Work up a ladder: read the error, reproduce it, **search** it, **read the documentation**, make a **minimal example**, then **ask** a person or an AI.",
      "**Searching:** use the error type and message plus `python` and the module name. Leave out your own file names and variable names.",
      "**Asking:** say what you’re trying to do, paste the code and the full error as text, and say what you expected and what you got.",
      {warn:"Never paste passwords, keys or other people’s personal data into a forum or an AI tool. Replace them with made-up values."},
      "And when you’re going round in circles, take a break. Resting is a recognized debugging step, and so is undoing your recent changes back to a version that worked."
     ],
     builder:[
      "**Judging answers.** Check the problem really matches, check the date and Python version (Python 2 code has `print \"x\"` without brackets), and understand code before running it.",
      "**Documentation.** docs.python.org has the Tutorial, the Standard Library reference and a Glossary; set the version menu to yours. Read a function’s signature (parameters with `=` have defaults), its description and any “Changed in version” notes. In the `>>>` prompt, `help(name)` shows the signature and the short description written inside the code (its docstring), which is often briefer than the website, and `dir(obj)` lists what an object offers.",
      "**Minimal reproducible example.** The smallest complete code that still shows the problem, runnable by anyone: replace files with a short list of lines, remove unrelated code, and keep checking the problem remains. Building one often reveals the cause.",
      "**A good question** has five parts: the goal in one sentence, code as text that runs, expected versus actual result with the full traceback, what you’ve tried, and your Python version and operating system. Remove secrets and personal data first. Automate the Boring Stuff’s introduction adds: explain what you’re trying to do as well as what you did.",
      "**AI assistants.** Predict the cause first, ask for an explanation or a hint, verify by running and reading, and check suggested functions in the docs and packages on pypi.org. Missing Semester notes that language models can “hallucinate plausible-sounding but wrong explanations”."
     ],
     pro:[
      "**Search operators.** Quotes force an exact phrase; a minus sign excludes a word; `site:docs.python.org` limits results to one site. Searching an issue tracker (for example a library’s GitHub issues) finds bugs in the library itself, often with workarounds.",
      "**Version archaeology.** “Changed in version” and “Deprecated since version” notes explain answers that worked once. The “What’s New in Python” pages list behavior changes per release, such as UTF-8 becoming the default encoding in 3.15.",
      "**Question etiquette.** Forums expect you to show prior effort, use a descriptive title, format code as code, and follow up with the solution if you find it yourself. Respect that answers come from volunteers.",
      "**AI and confidentiality.** Consumer AI services may retain prompts and use them to improve models depending on settings and plan; organizations often restrict which tools may see their code. Secrets pasted anywhere should be treated as exposed: revoke and replace them.",
      "**Supply-chain risk.** Package names suggested by AI can be invented; attackers register such names (sometimes called slopsquatting). Verify the publisher, project page, download history and source repository before `pip install`.",
      "**Keeping your skills.** Using AI to explain, not to replace your reasoning, matters most while learning: write the prompt, predict the answer, then check. Think Python makes the point that composing a good prompt is itself like rubber duck debugging."
     ]
    },
    related:["debugging-strategies", "reading-tracebacks", "ai-coding-tools", "ai-chatbot-accuracy"],
    read:[
     {book:"atbs", where:"Introduction: “How to Find Help” and “Asking Smart Programming Questions”"},
     {book:"missing", where:"“Debugging and Profiling”: “AI for Debugging”"}
    ],
    sources:[
     {t:"MIT Missing Semester (2026): Debugging and Profiling, AI for Debugging", url:"https://missing.csail.mit.edu/2026/debugging-profiling/"},
     {
      t:"Automate the Boring Stuff, 3rd ed., Introduction (How to Find Help; Asking Smart Programming Questions)",
      url:"https://automatetheboringstuff.com/3e/chapter0.html"
     },
     {t:"Python documentation (all versions)", url:"https://docs.python.org/3/"}
    ],
    checked:"2026-11"
   }
  ],
  terms:[
   {
    id:"file-path-py",
    term:"Path (in Python)",
    def:"The address of a file or folder that a program uses to find it, such as notes/shopping.txt. In Python, usually written as a pathlib Path object.",
    codex:"pathlib-paths"
   },
   {
    id:"absolute-path",
    term:"Absolute path",
    def:"A path that starts at the top of the drive, such as C:\\Users\\Ana\\notes.txt or /Users/ana/notes.txt, so it works from any folder.",
    codex:"pathlib-paths"
   },
   {
    id:"pathlib",
    term:"pathlib",
    def:"Python’s built-in module for working with file paths as objects: joining them with /, taking them apart, and checking what’s on the disk.",
    codex:"pathlib-paths"
   },
   {
    id:"open-file",
    term:"open()",
    def:"Python’s built-in function that opens a file and gives back a file object for reading or writing. Takes a path, a mode and an encoding.",
    codex:"py-files"
   },
   {
    id:"file-mode",
    term:"File mode",
    def:"The second argument to open(): \"r\" reads (the default), \"w\" empties the file and writes, \"a\" adds to the end, \"x\" creates a new file only.",
    codex:"py-files"
   },
   {
    id:"text-encoding",
    term:"Encoding (text)",
    def:"The rule for turning characters into bytes and back. A file must be read with the encoding it was written in; UTF-8 is the usual choice.",
    codex:"py-files"
   },
   {
    id:"with-statement",
    term:"with statement",
    def:"Python’s `with … as …:` block, which sets something up and reliably cleans up afterwards; with open() it closes the file, even after an error.",
    codex:"py-files"
   },
   {
    id:"csv-module",
    term:"csv module",
    def:"Python’s built-in module for reading and writing CSV files correctly, including values that contain commas or quotes. It gives every cell as a string.",
    codex:"csv-python"
   },
   {
    id:"json",
    term:"JSON",
    def:"JavaScript Object Notation: a text format for nested data made of objects (like dictionaries), lists, strings, numbers, true, false and null.",
    codex:"csv-python"
   },
   {
    id:"script",
    term:"Script",
    def:"A program saved in a file, such as tidy.py, that runs from start to finish to do a job, usually started from an editor or the command line.",
    codex:"py-automation-safety"
   },
   {
    id:"py-automation",
    term:"Automation",
    def:"Handing a repetitive, rule-based job, such as renaming many files, to a program that does it the same way every time.",
    codex:"py-automation-safety"
   },
   {
    id:"dry-run",
    term:"Dry run",
    def:"Running a script so that it only prints what it would do, without changing anything, so you can check the plan first.",
    codex:"py-automation-safety"
   },
   {id:"idempotent", term:"Idempotent", def:"Safe to run more than once: running it twice leaves things exactly as running it once did.", codex:"py-automation-safety"},
   {
    id:"debugger",
    term:"Debugger",
    def:"A tool that pauses a running program so you can see variables’ values and run it one line at a time. Thonny, VS Code and Python’s pdb include one.",
    codex:"debugging-strategies"
   },
   {
    id:"debug-breakpoint",
    term:"Breakpoint",
    def:"A marked line where a debugger pauses the program before running that line. Set it by clicking next to a line number in an editor, or with breakpoint() in Python.",
    codex:"debugging-strategies"
   },
   {
    id:"print-debugging",
    term:"Print debugging",
    def:"Finding a bug by adding temporary print() calls that show values as the program runs, such as print(f\"{total=}\").",
    codex:"debugging-strategies"
   },
   {
    id:"rubber-duck",
    term:"Rubber duck debugging",
    def:"Explaining your code line by line out loud, even to an object such as a toy duck. Saying what each line does often reveals the bug.",
    codex:"debugging-strategies"
   },
   {
    id:"off-by-one",
    term:"Off-by-one error",
    def:"A bug where a loop or index is one too many or one too few, such as skipping a list’s first item or reading one past its end.",
    codex:"debugging-strategies"
   },
   {
    id:"edge-case",
    term:"Edge case",
    def:"An input at the limits of what a program expects, such as an empty list, a blank line, zero or a single item. Many bugs hide there.",
    codex:"debugging-strategies"
   },
   {
    id:"minimal-example",
    term:"Minimal reproducible example",
    def:"The smallest complete piece of code that still shows a problem and that anyone can run to see it. Making one often reveals the cause.",
    codex:"asking-for-help"
   },
   {
    id:"stack-overflow",
    term:"Stack Overflow",
    def:"A large public question-and-answer website for programming. Useful for searching errors; check each answer’s date, version and fit before using it.",
    codex:"asking-for-help"
   },
   {
    id:"relative-path-py",
    term:"Relative path (in Python)",
    def:"A path such as notes/shopping.txt that starts from the working directory, the folder the program is running in. The same relative path can point to different files when a program runs from different folders.",
    codex:"pathlib-paths"
   },
   {
    id:"escape-sequence",
    term:"Escape sequence",
    def:"A backslash followed by a character inside a Python string, with a special meaning: \\n is a new line and \\t is a tab. A raw string, r\"…\", turns escapes off.",
    codex:"pathlib-paths"
   }
  ],
  bank:[
   {
    id:"t2u9-q01",
    lesson:"t2u9-l1",
    level:1,
    q:"`scores.txt` already holds 20 lines. Amara’s program opens it with mode `\"w\"` and writes one line. How many lines does the file hold afterwards?",
    options:[
     {t:"1", ok:true, why:"Write mode empties the file the moment it opens it, so only the new line is left."},
     {t:"21", why:"That would be adding to the end, which is mode `\"a\"` (Lesson 3)."},
     {t:"20", why:"The file does change: `\"w\"` empties it, then the new line is written."},
     {t:"0", why:"The file is emptied when it opens, but then the new line is written into it."}
    ]
   },
   {
    id:"t2u9-q02",
    lesson:"t2u9-l6",
    level:3,
    q:"Ana prints `Path.cwd()` at the top of her script. In her editor it shows `C:\\Users\\Ana\\club`. In the terminal it shows `C:\\Users\\Ana`. The script opens `data\\members.txt`. Where does Python look for it in the terminal run?",
    options:[
     {
      t:"`C:\\Users\\Ana\\data\\members.txt`",
      ok:true,
      why:"A relative path starts from the working directory, which in the terminal is `C:\\Users\\Ana`. Building the path from the script’s own folder (Lesson 9) or running from `club` fixes it."
     },
     {t:"`C:\\Users\\Ana\\club\\data\\members.txt`", why:"That is where the editor run looks. In the terminal the working directory is different."},
     {t:"Always next to the script file, wherever it is run from", why:"Relative paths start from the working directory, not from the script’s folder."},
     {t:"Everywhere on the drive, until it finds the file", why:"Python looks in exactly one place. It never searches the drive."}
    ]
   },
   {
    id:"t2u9-q03",
    lesson:"t2u9-l6",
    level:2,
    q:"`p = Path(\"photos\") / \"2026\" / \"cat.JPG\"`. What is `p.suffix.lower()`?",
    options:[
     {t:"`.jpg`", ok:true, why:"`.suffix` is `.JPG`, with its dot, and `.lower()` makes it lower case."},
     {t:"`jpg`", why:"`.suffix` includes the dot."},
     {t:"`cat`", why:"That’s `.stem`."},
     {t:"`photos/2026`", why:"That’s `.parent`."}
    ]
   },
   {
    id:"t2u9-q04",
    lesson:"t2u9-l6",
    level:2,
    q:"Why does `print(\"C:\\new\\table.txt\")` print something strange?",
    options:[
     {
      t:"`\\n` and `\\t` inside an ordinary string mean a new line and a tab",
      ok:true,
      why:"Backslashes start escape sequences. Use forward slashes, a raw string `r\"…\"`, or `Path`."
     },
     {t:"Windows paths can’t be printed", why:"They can, as long as the backslashes aren’t read as escapes."},
     {t:"The file doesn’t exist", why:"`print` only shows the string; it doesn’t look for any file."},
     {t:"Python only understands Mac paths", why:"Python works on Windows; the issue is how backslashes behave inside string quotes."}
    ]
   },
   {
    id:"t2u9-q05",
    lesson:"t2u9-l7",
    level:3,
    q:"Kenji reads a file of recipe titles with `encoding=\"utf-8\"`, and `crème` comes out as `crÃ¨me`. What happened, most likely?",
    options:[
     {
      t:"The file was already garbled before he read it",
      ok:true,
      why:"Earlier, someone opened the UTF-8 text with a different encoding and saved it again, so the garbled letters are in the file itself. `Ã¨` is what the two UTF-8 bytes for `è` look like when decoded as an older encoding such as cp1252. Kenji read with UTF-8, so that mix-up must have happened before. Reading and writing with the same encoding, UTF-8, avoids it."
     },
     {
      t:"Python can’t store accented letters like è in a string",
      why:"Python strings hold every character. The problem is a mismatch between how the bytes were written and read."
     },
     {t:"He should have used mode `\"a\"`", why:"The mode decides what happens to existing content, not how characters are decoded."},
     {t:"The file is too long", why:"Length has nothing to do with garbled characters."}
    ]
   },
   {
    id:"t2u9-q06",
    lesson:"t2u9-l1",
    level:1,
    q:"What does the `with` in `with open(…) as f:` guarantee?",
    options:[
     {
      t:"The file gets closed, even if an error happens",
      ok:true,
      why:"When the block ends, the file is closed, even if an error happens inside it. That’s the job of a with statement: reliable clean-up."
     },
     {t:"The file will never be overwritten, whatever the mode", why:"Overwriting depends on the mode; `\"w\"` still empties the file."},
     {t:"The file is saved in UTF-8", why:"Only `encoding=\"utf-8\"` does that."},
     {t:"The file exists before opening", why:"Opening a missing file for reading still raises FileNotFoundError inside a with."}
    ]
   },
   {
    id:"t2u9-q07",
    lesson:"t2u9-l7",
    level:2,
    q:"A file has the three lines `rice`, `lentils`, `tea`. In `for line in f:`, why is `line == \"rice\"` false on the first line?",
    options:[
     {
      t:"The line still ends with its line break",
      ok:true,
      why:"The line is `\"rice\\n\"`: lines read from a file keep their `\\n`. `repr(line)` shows it; `line.strip()` removes it."
     },
     {t:"Python reads the lines in reverse order", why:"Lines come in order from the top."},
     {t:"Comparisons don’t work on text from files", why:"They work fine once the hidden newline is removed."},
     {t:"The first line is always the header", why:"Text files have no special header line; that’s a CSV idea, and even then the line is still read."}
    ]
   },
   {
    id:"t2u9-q08",
    lesson:"t2u9-l7",
    level:3,
    q:"Priya’s script makes a monthly report and must **never** replace an existing report by accident. Which mode fits best?",
    options:[
     {
      t:"`\"x\"`",
      ok:true,
      why:"Create-only mode raises FileExistsError if the file is already there. That turns an accidental overwrite into a loud error instead of silent data loss."
     },
     {t:"`\"w\"`", why:"`\"w\"` replaces existing files silently: exactly what she wants to avoid."},
     {t:"`\"a\"`", why:"Append would add this month’s report onto the end of last month’s, mixing them."},
     {t:"`\"r\"`", why:"Read mode can’t write at all."}
    ]
   },
   {
    id:"t2u9-q09",
    lesson:"t2u9-l2",
    level:1,
    q:"What type is `row[\"qty\"]` when a CSV is read with `csv.DictReader`, if the cell contains 12?",
    options:[
     {t:"A string, `\"12\"`", ok:true, why:"The csv module gives every cell as text. Convert with `int()` before doing arithmetic."},
     {t:"An integer, `12`", why:"The module never guesses types; you convert yourself."},
     {t:"A float, `12.0`", why:"No conversion happens automatically."},
     {t:"A list, `[\"12\"]`", why:"A whole row is a dictionary; each value is a single string."}
    ]
   },
   {
    id:"t2u9-q10",
    lesson:"t2u9-l2",
    level:3,
    q:"Mei totals a CSV with `total += row[\"amount\"]` and gets `TypeError: unsupported operand type(s) for +=: 'int' and 'str'`. What’s the fix?",
    options:[
     {
      t:"Convert first: `total += float(row[\"amount\"])`",
      ok:true,
      why:"`total` is a number and `row[\"amount\"]` is text; Python won’t add them. `float()` turns \"4.50\" into 4.5."
     },
     {t:"Start with `total = \"0\"`", why:"Then `+=` would join text, giving something like \"04.501.25\", not a sum."},
     {t:"Use `csv.reader` instead of `DictReader`", why:"Both give strings; the conversion is still needed."},
     {t:"Open the file with `\"a\"` mode", why:"Mode doesn’t change cell types, and `\"a\"` is for writing."}
    ]
   },
   {
    id:"t2u9-q11",
    lesson:"t2u9-l2",
    level:2,
    q:"Why open a CSV with `newline=\"\"`?",
    options:[
     {
      t:"So the csv module can handle line endings itself",
      ok:true,
      why:"Otherwise quoted line breaks can be misread and Windows output gets blank rows. Python’s csv documentation recommends it for every file used with the module."
     },
     {t:"It adds a blank line between rows in the output file", why:"It prevents extra blank rows; it doesn’t add them."},
     {t:"It removes the header row", why:"Headers are handled by `DictReader`, not by `newline`."},
     {t:"It sets the encoding to UTF-8", why:"Encoding is a separate argument."}
    ]
   },
   {
    id:"t2u9-q12",
    lesson:"t2u9-l8",
    level:2,
    q:"Which code counts the total `qty` per `item` in a CSV?",
    options:[
     {
      t:"`counts[name] = counts.get(name, 0) + int(row[\"qty\"])` inside the loop",
      ok:true,
      why:"`.get(name, 0)` starts each new item at 0, then adds this row’s quantity."
     },
     {t:"`counts[name] = int(row[\"qty\"])` inside the loop", why:"That replaces the value each time, so you get only the last row’s quantity per item."},
     {t:"`counts = counts + row[\"qty\"]`", why:"You can’t add a string to a dictionary, and this doesn’t group by item."},
     {t:"`counts[name] += row[\"qty\"]`", why:"It fails on the first row of each item (no key yet) and adds text instead of numbers."}
    ]
   },
   {
    id:"t2u9-q13",
    lesson:"t2u9-l9",
    level:3,
    q:"Tomás double-clicked a members CSV, Excel opened it, and he saved it. Now member codes like `00731` read as `731`. What would have avoided this?",
    options:[
     {
      t:"Never re-saving the original from the spreadsheet",
      ok:true,
      why:"Read and change the file with Python (or import it with the code column set to Text). Spreadsheet apps guess types when they open a CSV and drop leading zeros. Python’s csv module keeps `\"00731\"` exactly."
     },
     {t:"Saving it as CSV twice", why:"Each save keeps whatever the app already changed; the zeros don’t come back."},
     {t:"Renaming the file to .txt after saving it in Excel", why:"The zeros were already lost when the app treated the codes as numbers."},
     {t:"Using `int()` on the codes in Python", why:"`int(\"00731\")` is 731, which drops the zeros too. Codes should stay as text."}
    ]
   },
   {
    id:"t2u9-q14",
    lesson:"t2u9-l9",
    level:2,
    q:"A CSV from Excel gives `KeyError: 'name'`, and printing a row shows `'\\ufeffname'`. What should the script change?",
    options:[
     {t:"Open with `encoding=\"utf-8-sig\"`", ok:true, why:"That encoding strips the byte order mark at the start of the file, so the first key becomes `'name'`."},
     {t:"Use `row[\"Name\"]`", why:"The key has an invisible character in front, not a capital letter."},
     {t:"Add `delimiter=\";\"`", why:"The separator is fine; only the first header is affected."},
     {t:"Use `split(\",\")` instead of the csv module", why:"That loses proper quoting and still leaves the marker attached."}
    ]
   },
   {
    id:"t2u9-q15",
    lesson:"t2u9-l9",
    level:1,
    q:"Which data fits JSON better than CSV?",
    options:[
     {
      t:"An event with a title, seats and a list of teams",
      ok:true,
      why:"A title, a seat count and a list inside one record is nested data, which JSON represents directly."
     },
     {t:"A list of 500 sales that all have the same four columns", why:"A flat table like that is exactly what CSV is for."},
     {t:"A bank statement to open in a spreadsheet", why:"Spreadsheets open CSV directly."},
     {t:"A register of students with one row each", why:"Fixed columns per record: a table, so CSV."}
    ]
   },
   {
    id:"t2u9-q16",
    lesson:"t2u9-l8",
    level:3,
    q:"Amara’s script reads `orders.csv`, filters it, and writes the result with `open(\"orders.csv\", \"w\", newline=\"\", encoding=\"utf-8\")`. Why is that risky?",
    options:[
     {t:"It overwrites the input file", ok:true, why:"If the filter has a bug, the original data is lost. Write to a new file name, check it, and keep the original."},
     {t:"CSV files can’t be written by Python", why:"`csv.writer` writes them fine."},
     {t:"`newline=\"\"` will delete the header", why:"It only controls line endings."},
     {t:"The file will be saved as JSON", why:"The format depends on what you write, here CSV."}
    ]
   },
   {
    id:"t2u9-q17",
    lesson:"t2u9-l3",
    level:1,
    q:"What is a dry run?",
    options:[
     {t:"Running a script so it only prints what it would do", ok:true, why:"Nothing is changed. You read the plan and fix the rule before letting the script act."},
     {
      t:"Running a script on an empty folder to test it first",
      why:"That might test it, but a dry run means printing the planned actions on the real files without acting."
     },
     {t:"Running a script once and deleting it", why:"That’s unrelated to checking the plan."},
     {t:"A script that only works without internet", why:"Network access has nothing to do with it."}
    ]
   },
   {
    id:"t2u9-q18",
    lesson:"t2u9-l10",
    level:3,
    q:"Fatima’s script renames scans to `<date>.pdf`. On her **Windows** laptop, two scans from the same day both map to `2026-05-02.pdf`, and the script uses `old.rename(new)` with no checks. What happens at the second one?",
    options:[
     {
      t:"Python stops with `FileExistsError`",
      ok:true,
      why:"On Windows, `rename()` refuses to replace an existing file. The first scan is safe, but the script stops halfway. An `exists()` check or a dry run would have shown the clash first."
     },
     {t:"The second rename silently replaces the first scan", why:"That is what happens on macOS and Linux, not Windows."},
     {t:"Windows renames the second file to `2026-05-02 (1).pdf`", why:"File Explorer may do that when you copy files, but Python’s `rename()` never invents names."},
     {t:"Both files end up with the same name", why:"A folder can’t contain two files with the same name."}
    ]
   },
   {
    id:"t2u9-q19",
    lesson:"t2u9-l10",
    level:1,
    q:"What does “idempotent” mean for a script?",
    options:[
     {t:"Running it twice gives the same result as once", ok:true, why:"A second run does no harm, which protects you from accidental reruns."},
     {t:"It runs twice as fast the second time you run it", why:"Speed isn’t the point; the result is."},
     {t:"It can only be run once", why:"The opposite: it can be run many times safely."},
     {t:"It has no bugs", why:"Idempotence is one specific property, not freedom from all bugs."}
    ]
   },
   {
    id:"t2u9-q20",
    lesson:"t2u9-l11",
    level:2,
    q:"What does `\"--go\" not in sys.argv` give when you run `python3 tidy.py` with nothing after it?",
    options:[
     {
      t:"`True`, so the script stays in dry-run mode",
      ok:true,
      why:"`sys.argv` is just `[\"tidy.py\"]`, which doesn’t contain \"--go\". Forgetting the option is therefore safe."
     },
     {t:"`False`, so the script moves files", why:"That would need `--go` on the command line."},
     {t:"An error, because no option was given", why:"An empty option list is fine; the check simply finds no `--go`."},
     {t:"`None`", why:"`not in` always gives `True` or `False`."}
    ]
   },
   {
    id:"t2u9-q21",
    lesson:"t2u9-l10",
    level:3,
    q:"Dmitri’s first script adds “2026-” to the start of every file name in a folder. He accidentally runs it twice. What fix makes it safe to rerun?",
    options:[
     {
      t:"Skip files whose names already start with “2026-”",
      ok:true,
      why:"Selecting only files that still need the change makes the script idempotent: the second run finds nothing to do."
     },
     {t:"Run it with `--go`", why:"That only switches off the dry run; it doesn’t stop the double prefix."},
     {t:"Use `rename` instead of `replace`", why:"Both rename; neither stops `2026-2026-` names."},
     {t:"Sort the files first", why:"Order doesn’t matter here; every file still gets a second prefix."}
    ]
   },
   {
    id:"t2u9-q22",
    lesson:"t2u9-l3",
    level:2,
    q:"Why does the renamer use `sorted(folder.glob(\"IMG_*\"))` instead of just `folder.glob(\"IMG_*\")`?",
    options:[
     {
      t:"Folder listings have no guaranteed order",
      ok:true,
      why:"Sorting makes the numbering follow the names every time. Without it, `IMG_0413` might become `beach-001` on one computer and `beach-002` on another."
     },
     {t:"`glob` only works when it’s inside `sorted`", why:"`glob` works alone; sorting is about predictable order."},
     {t:"Sorting removes non-photo files", why:"Sorting changes order only; the `IMG_*` pattern does the selecting."},
     {t:"It makes the script run faster", why:"Sorting adds a little work; it’s there for correctness."}
    ]
   },
   {
    id:"t2u9-q23",
    lesson:"t2u9-l11",
    level:2,
    q:"On Windows, which command usually runs a script called `tidy.py` in the current folder?",
    options:[
     {
      t:"`python tidy.py` or `py tidy.py`",
      ok:true,
      why:"Depending on how Python was installed, `python` or the `py` launcher starts it. On macOS and Linux it’s `python3 tidy.py`."
     },
     {t:"`run tidy.py`", why:"There’s no `run` command for Python scripts."},
     {t:"`tidy.py --python`", why:"Options go after the script name, and they’re read by your script, not by Windows."},
     {t:"Typing `tidy.py` at the `>>>` prompt", why:"`>>>` is Python’s interactive prompt; commands to run scripts go in the terminal."}
    ]
   },
   {
    id:"t2u9-q24",
    lesson:"t2u9-l10",
    level:3,
    q:"Hana’s first version of a cleanup script uses `Path.unlink()` to delete duplicate photos. What safer first version does this lesson recommend?",
    options:[
     {
      t:"Move the duplicates to a to-delete folder first",
      ok:true,
      why:"Then check the folder and delete them yourself. `unlink` skips the Recycle Bin or Trash, so mistakes can’t be undone. Moving first keeps everything recoverable."
     },
     {t:"Run `unlink` twice to be sure", why:"Deleting twice doesn’t make it safer; the files are already gone after the first time."},
     {t:"Use `\"w\"` mode on each duplicate", why:"That would empty the files rather than remove them, and is no safer."},
     {t:"Run it with administrator rights so nothing is missed", why:"Extra rights only increase the damage a bug can do."}
    ]
   },
   {
    id:"t2u9-q25",
    lesson:"t2u9-l4",
    level:1,
    q:"In which order should you read a Python traceback?",
    options:[
     {
      t:"From the bottom up",
      ok:true,
      why:"The error line, then the frame that failed, then the calls that led there. “Most recent call last” means the newest step is at the bottom."
     },
     {t:"Top to bottom, stopping at the first file name", why:"The top frame is the oldest call, often far from where it failed."},
     {t:"Only the middle frame", why:"Every part has a job; the bottom line is the most important."},
     {t:"Skip it and read the code instead", why:"The traceback tells you exactly where to look; skipping it wastes time."}
    ]
   },
   {
    id:"t2u9-q26",
    lesson:"t2u9-l4",
    level:3,
    q:"A traceback ends with `ZeroDivisionError` in `average()`, called from `report()` with an empty list that came from reading a blank CSV. Where is the best fix?",
    options:[
     {
      t:"Where the empty case should be handled",
      ok:true,
      why:"Check for no scores before calling `average`, or have `average` handle empty input clearly. The crash site is innocent: dividing by the length is fine for real data."
     },
     {t:"Delete the division", why:"Then `average` stops computing an average at all."},
     {t:"Wrap the whole script so errors are ignored", why:"Hiding errors leaves wrong or missing results nobody notices."},
     {t:"Reinstall Python", why:"Python is working correctly; the input was empty."}
    ]
   },
   {
    id:"t2u9-q27",
    lesson:"t2u9-l4",
    level:2,
    q:"What does `print(f\"{total=}\")` print when `total` is 7.25?",
    options:[
     {t:"`total=7.25`", ok:true, why:"The `=` inside the braces prints the expression’s text and its value, handy for print debugging."},
     {t:"`7.25`", why:"That’s `{total}` without the `=`."},
     {t:"`{total=}`", why:"With the `f` prefix the braces are filled in."},
     {t:"`True`", why:"It isn’t a comparison; `=` here is a debugging shortcut."}
    ]
   },
   {
    id:"t2u9-q28",
    lesson:"t2u9-l12",
    level:2,
    q:"`guests = [\"Amara\", \"Kenji\", \"Lucía\"]`. Which loop prints all three names?",
    options:[
     {t:"`for i in range(len(guests)): print(guests[i])`", ok:true, why:"`range(3)` gives 0, 1 and 2: every valid position. (`for name in guests:` is simpler still.)"},
     {t:"`for i in range(1, len(guests)): print(guests[i])`", why:"Starting at 1 skips Amara at position 0."},
     {t:"`for i in range(len(guests) + 1): print(guests[i])`", why:"The last round asks for `guests[3]`: IndexError."},
     {t:"`for i in range(1, len(guests) + 1): print(guests[i])`", why:"Skips Amara and then goes one past the end."}
    ]
   },
   {
    id:"t2u9-q29",
    lesson:"t2u9-l12",
    level:3,
    q:"Sione’s script prints 0 as the total for a 500-row CSV. He prints the data after step 3 of 6: it’s correct there. What does he know now?",
    options:[
     {
      t:"The bug is in steps 4 to 6",
      ok:true,
      why:"Correct data after step 3 clears steps 1 to 3. Check halfway through steps 4 to 6 next: each check halves the suspects."
     },
     {t:"The bug is in steps 1 to 3", why:"Those produced correct data, so they’re cleared."},
     {t:"There is no bug", why:"The final total is wrong, so something after step 3 is wrong."},
     {t:"He must check every line from the top", why:"Halving is quicker: check after step 5 or so next."}
    ]
   },
   {
    id:"t2u9-q30",
    lesson:"t2u9-l12",
    level:1,
    q:"What happens when an `assert` condition is false?",
    options:[
     {t:"It stops with an AssertionError", ok:true, why:"It shows the message you gave. An assert states an assumption and stops loudly when it’s broken."},
     {t:"Python fixes the value", why:"`assert` only checks; it never changes anything."},
     {t:"Nothing; asserts only print warnings", why:"A failed assert raises an error that stops the program (unless caught)."},
     {t:"The line is skipped and the program continues", why:"That happens only when Python runs with `-O`, which switches asserts off entirely."}
    ]
   },
   {
    id:"t2u9-q31",
    lesson:"t2u9-l13",
    level:3,
    q:"Oluwaseun puts `breakpoint()` inside a loop and runs the script in a terminal. A `(Pdb)` prompt appears. He wants to see the value of `total`, then run one more line. What does he type?",
    options:[
     {t:"`p total`, then `n`", ok:true, why:"`p` prints an expression; `n` runs the next line and pauses again."},
     {t:"`print total`, then `next line`", why:"Pdb uses short commands: `p` and `n`."},
     {t:"`q`, then `c`", why:"`q` quits the program, so there’d be nothing to continue."},
     {t:"`help(total)`", why:"That shows documentation about the value’s type, not its value."}
    ]
   },
   {
    id:"t2u9-q32",
    lesson:"t2u9-l12",
    level:2,
    q:"Which is an edge case worth testing for a function that averages the numbers in a CSV column?",
    options:[
     {
      t:"A file with only the header row, so there are no numbers",
      ok:true,
      why:"Empty input leads to division by zero. Edges such as empty, one item and blank lines are where bugs hide."
     },
     {t:"A file with ten ordinary numbers", why:"That’s a normal case; test it too, but it isn’t an edge."},
     {t:"Running it on a faster computer", why:"Speed doesn’t change the logic."},
     {t:"Renaming the script", why:"The script’s name doesn’t affect how it handles data."}
    ]
   },
   {
    id:"t2u9-q33",
    lesson:"t2u9-l5",
    level:1,
    q:"What is a minimal reproducible example?",
    options:[
     {
      t:"The smallest runnable code that shows the bug",
      ok:true,
      why:"It must be complete, so anyone can run it. It lets helpers see the bug quickly, and building it often reveals the cause."
     },
     {t:"Your whole project, zipped", why:"Too big: helpers would have to search for the problem."},
     {t:"A screenshot of the error", why:"Nobody can run a picture, and it may leave out the code."},
     {t:"A one-line description of the bug and when it happens", why:"Without runnable code, helpers can only guess."}
    ]
   },
   {
    id:"t2u9-q34",
    lesson:"t2u9-l5",
    level:2,
    q:"Mei’s script `C:\\Users\\Mei\\shop\\report.py` stops on line 14 with `IndexError: list index out of range`, inside a loop over a list called `orders`. Which search is most likely to help?",
    options:[
     {
      t:"`python IndexError list index out of range for loop`",
      ok:true,
      why:"It keeps the parts other people share (the language, the error type and message, the situation) and leaves out Mei’s own names and paths."
     },
     {t:"`C:\\Users\\Mei\\shop\\report.py line 14`", why:"Nobody else has her path or her line 14, so this matches nothing useful."},
     {t:"`orders IndexError`", why:"`orders` is her own variable name. Others with the same error called their lists something else."},
     {t:"`python error`", why:"Far too broad: it matches millions of pages about other errors."}
    ]
   },
   {
    id:"t2u9-q35",
    lesson:"t2u9-l5",
    level:3,
    q:"Lucía finds an online answer using `raw_input(\"Name: \")`. Her Python says `NameError: name 'raw_input' is not defined`. What’s going on?",
    options:[
     {
      t:"The answer is for Python 2",
      ok:true,
      why:"In Python 3 the function is `input()`. `raw_input` and `print` without brackets are signs of Python 2 code. Check the date and version of answers."
     },
     {
      t:"She needs to install a raw_input package",
      why:"There’s no need: Python 3’s built-in `input()` does the job. Installing unknown packages to match an old answer is risky."
     },
     {t:"Her Python installation is broken", why:"It’s working correctly; that name doesn’t exist in Python 3."},
     {t:"She must import raw_input from csv", why:"The csv module has nothing to do with reading typed input."}
    ]
   },
   {
    id:"t2u9-q36",
    lesson:"t2u9-l5",
    level:1,
    q:"Where is the official, version-specific description of `csv.DictReader`?",
    options:[
     {
      t:"The Python docs at docs.python.org",
      ok:true,
      why:"It’s the official Python Standard Library documentation. Set the version menu to your Python and search for the csv module."
     },
     {t:"The first search result, whatever it is", why:"Search results vary in quality and age; the official docs are the reference."},
     {t:"An AI assistant’s answer", why:"Useful for explanations, but it can be wrong; check against the docs."},
     {t:"The file’s properties in your file manager", why:"That shows file details, not documentation."}
    ]
   },
   {
    id:"t2u9-q37",
    lesson:"t2u9-l5",
    level:3,
    q:"Kenji wants an AI assistant’s help with a script that contains his email password and reads a CSV of customers. What should he do?",
    options:[
     {
      t:"Share a minimal example with a fake password and data",
      ok:true,
      why:"Replace the password with a placeholder and the customer data with a few made-up rows. Secrets and other people’s personal data shouldn’t go into AI tools or forums. A minimal example with fake data gets the same help."
     },
     {
      t:"Paste everything, because the assistant needs full context",
      why:"It doesn’t need the real secrets or people’s data to explain a bug, and what you paste may be stored."
     },
     {t:"Paste the password but not the CSV", why:"The password is the most dangerous part to share."},
     {t:"Post the whole script publicly instead", why:"Public posting is even riskier for secrets and personal data."}
    ]
   },
   {
    id:"t2u9-q38",
    lesson:"t2u9-l5",
    level:2,
    q:"An AI suggests `open(\"data.csv\", mode=\"r\", autoencoding=True)`. Python says `TypeError: open() got an unexpected keyword argument 'autoencoding'`. What’s the lesson?",
    options:[
     {
      t:"Check AI suggestions against the documentation",
      ok:true,
      why:"Assistants can invent parameters: `open()` has no `autoencoding` parameter. The docs list the real ones, such as `encoding`. Test suggestions too."
     },
     {t:"His Python is too old for this feature", why:"No Python version has this parameter; it was made up."},
     {t:"He should install a package that adds autoencoding", why:"That chases an invented feature, possibly into an unsafe package."},
     {t:"`open()` can’t read CSV files", why:"It opens any file; the csv module then parses it."}
    ]
   },
   {
    id:"t2u9-q39",
    lesson:"t2u9-l5",
    level:2,
    q:"Which detail is most useful to include when asking for help with a bug?",
    options:[
     {
      t:"The full error, plus expected vs actual",
      ok:true,
      why:"Say what you expected to happen and what actually happened: that shows helpers the gap, and the full traceback shows where."
     },
     {t:"How long you’ve been stuck on it, in hours", why:"Understandable to mention, but it doesn’t help anyone find the bug."},
     {t:"A photo of your screen showing the problem", why:"Text can be copied and run; photos can’t."},
     {t:"Your full name and address", why:"Personal details are unnecessary and unsafe to share."}
    ]
   },
   {
    id:"t2u9-q40",
    lesson:"t2u9-l5",
    level:3,
    q:"Priya has changed her code at random for an hour and it now fails in new ways. What does Think Python’s “retreating” suggest?",
    options:[
     {
      t:"Undo recent changes back to the last version that worked, then make one change at a time",
      ok:true,
      why:"Retreating gets you back to solid ground; a Git commit or a saved copy makes this easy."
     },
     {t:"Keep changing things until it works", why:"Random changes add new bugs, which is what happened."},
     {t:"Delete the whole project and start again from nothing", why:"There’s no need to lose the working version; retreat to it."},
     {t:"Ask an AI to rewrite it without reading the answer", why:"That hands over the thinking and may add new problems she can’t judge."}
    ]
   },
   {
    id:"t2u9-q41",
    lesson:"t2u9-l1",
    level:1,
    q:"What does `f.read()` give back?",
    options:[
     {t:"The whole file as one string, line breaks included", ok:true, why:"`read()` returns everything at once, so `\\n` characters are inside the string."},
     {t:"A list with one item per line", why:"That would need something else, such as a loop over the file (Lesson 3). `read()` gives a single string."},
     {t:"Only the first line", why:"`read()` with no number reads to the end of the file."},
     {t:"The number of characters in the file", why:"It returns the text itself. `len()` of that text would be the number of characters."}
    ]
   },
   {
    id:"t2u9-q42",
    lesson:"t2u9-l1",
    level:2,
    q:"Amara’s program writes `Crème brûlée` to a file without `encoding=\"utf-8\"`. It works on her Mac, but a friend’s older Windows laptop shows garbled letters. What is the best fix?",
    options:[
     {
      t:"Add `encoding=\"utf-8\"` when writing and when reading",
      ok:true,
      why:"Then both computers use the same rule for turning letters into bytes, whatever their own default is."
     },
     {t:"Remove the accents from every word", why:"That changes the data. The encoding is what needs fixing."},
     {t:"Use mode `\"r\"` instead of `\"w\"`", why:"`\"r\"` only reads. The garbling comes from different default encodings."},
     {t:"Save the file with the extension `.utf8` instead of `.txt`", why:"The name doesn’t change how the bytes were written. `encoding=` does."}
    ]
   },
   {
    id:"t2u9-q43",
    lesson:"t2u9-l1",
    level:3,
    q:"Sione writes a program in the Python Lab that reads `scores.txt` and prints the total. The program has no code that writes the file. What happens when he presses ▶ Run?",
    options:[
     {
      t:"`FileNotFoundError`, because the Lab’s folder starts empty",
      ok:true,
      why:"The Lab empties its pretend folder before every run, so the program must write `scores.txt` itself before reading it."
     },
     {t:"It reads the copy of `scores.txt` on his phone", why:"The Lab can’t see the files on the phone. It only has its own folder inside the browser."},
     {t:"It prints 0, because an empty file has no scores", why:"There is no file at all, empty or not, so `open()` stops with an error."},
     {
      t:"Python creates `scores.txt` automatically and asks for the scores",
      why:"Reading never creates a file and never asks questions. Only modes such as `\"w\"` create files."
     }
    ]
   },
   {
    id:"t2u9-q44",
    lesson:"t2u9-l1",
    level:2,
    q:"Why does a program print `Saved` only **after** its `with open(…) as f:` block, at the left edge?",
    options:[
     {
      t:"So the message appears once the file is closed and the text is really saved",
      ok:true,
      why:"The file is closed when the indented block ends. A line at the left edge runs after that."
     },
     {t:"Because `print()` can’t be used inside a with block", why:"You can print inside the block. The point is to report success after the file has been closed."},
     {t:"Because the left edge saves the file", why:"Indentation only says which lines belong to the block. The end of the block closes the file."},
     {t:"So that `print()` writes `Saved` into the file", why:"`print()` shows text on the screen. `f.write()` is what puts text in the file."}
    ]
   },
   {
    id:"t2u9-q45",
    lesson:"t2u9-l6",
    level:2,
    q:"In the Python Lab, `print(Path(\"data/fees.csv\").resolve())` prints what?",
    options:[
     {
      t:"`/home/pyodide/lab/data/fees.csv`",
      ok:true,
      why:"`.resolve()` puts the working directory in front of a relative path. In the Lab the working directory is `/home/pyodide/lab`."
     },
     {t:"`data/fees.csv`", why:"That is the path as written. `.resolve()` turns it into an absolute path."},
     {t:"`FileNotFoundError`, because `fees.csv` doesn’t exist", why:"`.resolve()` only works out the address. The file doesn’t need to exist."},
     {t:"`fees.csv`", why:"That is `.name`, the last part only."}
    ]
   },
   {
    id:"t2u9-q46",
    lesson:"t2u9-l6",
    level:1,
    q:"Which of these is an absolute path?",
    options:[
     {t:"`D:\\club\\minutes.txt`", ok:true, why:"It starts with a drive letter, so it names the full chain of folders from the top of the D: drive."},
     {t:"`club\\minutes.txt`", why:"No drive letter or leading slash: Python starts from the working directory."},
     {t:"`minutes.txt`", why:"A bare name means “in the working directory”, so it is relative."},
     {t:"`..\\club\\minutes.txt`", why:"`..` means the folder above the working directory, so it still depends on where you start."}
    ]
   },
   {
    id:"t2u9-q47",
    lesson:"t2u9-l6",
    level:2,
    q:"`p = Path(\"recipes\") / \"soup.md\"`. Which expression gives `recipes`?",
    options:[
     {t:"`p.parent`", ok:true, why:"`.parent` is the folder that holds the file."},
     {t:"`p.stem`", why:"`.stem` is the file name without its extension: `soup`."},
     {t:"`p.name`", why:"`.name` is the last part: `soup.md`."},
     {t:"`p.suffix`", why:"`.suffix` is the extension with its dot: `.md`."}
    ]
   },
   {
    id:"t2u9-q48",
    lesson:"t2u9-l7",
    level:2,
    q:"`p = Path(\"budget.csv\")`. What does `p.exists()` give if there is no such file in the working directory?",
    options:[
     {t:"`False`", ok:true, why:"`.exists()` answers yes or no. It never stops the program, so you can use it in an `if`."},
     {t:"`FileNotFoundError`", why:"That comes from `open()` on a missing file. `.exists()` only checks."},
     {t:"An empty string", why:"`.exists()` gives `True` or `False`, not text."},
     {t:"It creates an empty `budget.csv`", why:"Checking never creates anything."}
    ]
   },
   {
    id:"t2u9-q49",
    lesson:"t2u9-l7",
    level:3,
    q:"Hana’s program reads `settings.txt`. The first time anyone runs it, the file doesn’t exist yet, and she wants a friendly message, not a crash. Which code fits?",
    options:[
     {
      t:"`try:` around the `open()` and reading, then `except FileNotFoundError:` with the message",
      ok:true,
      why:"That catches exactly the error she expects and lets every other error show as normal."
     },
     {t:"Open it with `\"w\"` so it always exists", why:"That would empty the settings file every time the program runs."},
     {t:"`except:` with no error name, around the whole program", why:"That hides every error, including real bugs. Catch only `FileNotFoundError`."},
     {t:"Add `encoding=\"utf-8\"`", why:"The encoding can’t create a missing file."}
    ]
   },
   {
    id:"t2u9-q50",
    lesson:"t2u9-l7",
    level:2,
    q:"There is no `reports` folder yet. What does `open(\"reports/may.txt\", \"w\", encoding=\"utf-8\")` do?",
    options:[
     {
      t:"Stops with `FileNotFoundError`, because the folder is missing",
      ok:true,
      why:"`\"w\"` creates a missing file, but not a missing folder. Run `Path(\"reports\").mkdir(exist_ok=True)` first."
     },
     {t:"Creates the folder and the file", why:"`open()` never creates folders."},
     {t:"Creates `may.txt` in the working directory instead", why:"Python writes exactly where the path says, or stops."},
     {t:"Stops with `FileExistsError`", why:"That comes from mode `\"x\"` when the file already exists."}
    ]
   },
   {
    id:"t2u9-q51",
    lesson:"t2u9-l2",
    level:1,
    q:"A CSV’s first line is `name,city,fee`. What does `csv.DictReader` do with it?",
    options:[
     {t:"Uses it as the keys of every row’s dictionary", ok:true, why:"So each row can be read as `row[\"name\"]`, `row[\"city\"]` and `row[\"fee\"]`."},
     {t:"Gives it back as the first row, like the others", why:"That is what `csv.reader` does. `DictReader` uses the header for the keys."},
     {t:"Deletes it from the file", why:"Reading never changes the file."},
     {t:"Converts the fee column to numbers", why:"The csv module never converts. You call `int()` or `float()` yourself."}
    ]
   },
   {
    id:"t2u9-q52",
    lesson:"t2u9-l2",
    level:2,
    q:"A CSV has a header row and 30 rows of data. What does `len(list(csv.DictReader(f)))` give?",
    options:[
     {t:"30", ok:true, why:"`DictReader` uses the header for the keys, so the list holds only the 30 data rows."},
     {t:"31", why:"That would count the header too, as `csv.reader` would."},
     {t:"The number of columns", why:"Each item in the list is a whole row, so `len()` counts rows."},
     {t:"The number of characters in the file", why:"That would be `len(f.read())`, not the length of a list of rows."}
    ]
   },
   {
    id:"t2u9-q53",
    lesson:"t2u9-l2",
    level:3,
    q:"Tomás totals only the rows where `row[\"paid\"] == \"yes\"`. His file has `Yes` in some rows and `yes` in others, and his total is too small. What should he change?",
    options:[
     {t:"Compare `row[\"paid\"].strip().lower() == \"yes\"`", ok:true, why:"Comparisons are exact. Cleaning the text first makes `Yes`, `yes` and ` yes` all match."},
     {t:"Convert the column with `int()`", why:"`yes` isn’t a number, so `int()` would stop with a ValueError."},
     {t:"Use `csv.reader` instead of `DictReader`", why:"Both give the same text. The comparison is the problem."},
     {t:"Open the file without `newline=\"\"`", why:"That affects line endings, not capital letters."}
    ]
   },
   {
    id:"t2u9-q54",
    lesson:"t2u9-l8",
    level:2,
    q:"Why does `csv.writer` need the file opened with `newline=\"\"`?",
    options:[
     {
      t:"Otherwise, on Windows, an extra blank line can appear between rows",
      ok:true,
      why:"The csv module writes its own line endings. Without `newline=\"\"`, Windows adds another, which many apps show as a blank row."
     },
     {t:"Otherwise the header row is skipped", why:"The header is written by `writerow` or `writeheader`, whatever `newline` says."},
     {t:"It makes the file UTF-8", why:"That is the job of `encoding=\"utf-8\"`."},
     {t:"It removes commas from the values", why:"The writer keeps commas and puts quotes around values that contain them."}
    ]
   },
   {
    id:"t2u9-q55",
    lesson:"t2u9-l8",
    level:2,
    q:"`writer.writerow([\"Amara\", \"Lagos, Nigeria\"])` writes which line?",
    options:[
     {t:"`Amara,\"Lagos, Nigeria\"`", ok:true, why:"The second value contains a comma, so the writer puts it in quotes. That is the CSV rule."},
     {t:"`Amara,Lagos, Nigeria`", why:"Without quotes, a reader would see three cells instead of two."},
     {t:"`[\"Amara\", \"Lagos, Nigeria\"]`", why:"The writer writes the values, not the Python list."},
     {t:"`Amara;Lagos, Nigeria`", why:"The writer uses commas between cells unless you choose another delimiter."}
    ]
   },
   {
    id:"t2u9-q56",
    lesson:"t2u9-l8",
    level:3,
    q:"Mei counts sales per item with `counts[name] = counts.get(name, 0) + 1`. Her file has 5 rows for tea and 2 for cake. Halfway through, after 3 tea rows and 1 cake row, what is `counts`?",
    options:[
     {t:"`{'tea': 3, 'cake': 1}`", ok:true, why:"Each row adds 1 to its own key. After four rows, tea has been counted 3 times and cake once."},
     {t:"`{'tea': 5, 'cake': 2}`", why:"That is the count at the end, after all seven rows."},
     {t:"`{'tea': 1, 'cake': 1}`", why:"That would happen with `counts[name] = 1`, which replaces instead of adding."},
     {t:"`4`", why:"`counts` is a dictionary with one count per item, not one number."}
    ]
   },
   {
    id:"t2u9-q57",
    lesson:"t2u9-l8",
    level:1,
    q:"What does `writer.writeheader()` do for a `DictWriter`?",
    options:[
     {t:"Writes the column names from `fieldnames` as the first row", ok:true, why:"That gives the new CSV its header row, before the data."},
     {t:"Reads the header of an existing file", why:"Reading is `DictReader`’s job. `writeheader()` writes."},
     {t:"Writes every row of data", why:"That is `writerows()`."},
     {t:"Checks that the file has a header", why:"It doesn’t check anything; it writes the header row."}
    ]
   },
   {
    id:"t2u9-q58",
    lesson:"t2u9-l9",
    level:2,
    q:"A CSV export reads `Ana;3,50` under the header `name;amount`. Which line reads its rows correctly?",
    options:[
     {
      t:"`csv.DictReader(f, delimiter=\";\")`",
      ok:true,
      why:"The cells are separated by semicolons. Then `float(row[\"amount\"].replace(\",\", \".\"))` turns `3,50` into 3.5."
     },
     {t:"`csv.DictReader(f)`", why:"Without a delimiter the reader splits on commas, which cuts `3,50` in two and keeps `name;amount` as one column."},
     {t:"`line.split(\";\")`", why:"Splitting by hand breaks on quoted values. Tell the csv module the delimiter instead."},
     {t:"`open(…, encoding=\"utf-8-sig\")`", why:"That removes the byte order mark. It doesn’t change which character separates the cells."}
    ]
   },
   {
    id:"t2u9-q59",
    lesson:"t2u9-l9",
    level:2,
    q:"`json.loads('{\"seats\": 40}')[\"seats\"] + 1` gives what?",
    options:[
     {t:"`41`", ok:true, why:"JSON keeps numbers as numbers, so `40` comes back as the int 40."},
     {t:"`\"401\"`", why:"That would happen if 40 came back as text. Unlike CSV, JSON stores real numbers."},
     {t:"A TypeError", why:"There is nothing to convert: the value is already a number."},
     {t:"`{\"seats\": 41}`", why:"Indexing with `[\"seats\"]` gives the value only, and adding 1 gives a number."}
    ]
   },
   {
    id:"t2u9-q60",
    lesson:"t2u9-l9",
    level:3,
    q:"Kenji’s program saves settings with `json.dump(settings, f)` and the next day loads them with `json.loads(f)`. It fails. Why?",
    options:[
     {t:"`loads` reads from a string; a file needs `json.load(f)`", ok:true, why:"The `s` stands for string. With a file object, use `load` and `dump` without the `s`."},
     {t:"JSON files can only be read on the day they were saved", why:"JSON is plain text and can be read at any time."},
     {t:"He needs `csv.DictReader` to read JSON", why:"The csv module reads tables, not JSON."},
     {t:"`dump` saves in binary, so it can’t be read back", why:"`json.dump` writes readable text."}
    ]
   },
   {
    id:"t2u9-q61",
    lesson:"t2u9-l3",
    level:1,
    q:"What does `f\"photo-{7:03}.jpg\"` give?",
    options:[
     {t:"`photo-007.jpg`", ok:true, why:"`:03` pads a whole number with zeros to three digits."},
     {t:"`photo-7.jpg`", why:"That is `{7}` without the padding."},
     {t:"`photo-700.jpg`", why:"The zeros go in front, not behind."},
     {t:"`photo-3.jpg`", why:"The 3 is the width, not the value."}
    ]
   },
   {
    id:"t2u9-q62",
    lesson:"t2u9-l3",
    level:2,
    q:"`old = Path(\"scans/scan1.PDF\")`. What is `old.with_name(\"receipt-01\" + old.suffix.lower())`?",
    options:[
     {t:"`scans/receipt-01.pdf`", ok:true, why:"`with_name` keeps the folder, and `.suffix.lower()` turns `.PDF` into `.pdf`."},
     {t:"`receipt-01.pdf`, in the working directory", why:"`with_name` keeps the same folder, `scans`."},
     {t:"`scans/receipt-01.PDF`, keeping the capital letters", why:"`.lower()` makes the extension lower case, so it ends in `.pdf`."},
     {t:"It renames the file on the disk", why:"`with_name` only builds a path. `rename()` changes the disk."}
    ]
   },
   {
    id:"t2u9-q63",
    lesson:"t2u9-l3",
    level:3,
    q:"Ana’s renamer uses `folder.glob(\"*\")` and gives every file a new number. Her folder also has `budget.xlsx` and a subfolder `old`. What is the problem?",
    options:[
     {
      t:"`*` matches everything, so the spreadsheet and the subfolder get renamed too",
      ok:true,
      why:"The pattern should be as narrow as the rule, such as `IMG_*` or `*.jpg`. A dry run would show the extra names."
     },
     {t:"`*` matches nothing, so nothing is renamed", why:"`*` means any characters, so it matches every name."},
     {t:"`glob` can’t list subfolders", why:"It lists folders as well as files, which is part of the problem here."},
     {t:"There is no problem, because `sorted()` skips other files", why:"`sorted()` only changes the order."}
    ]
   },
   {
    id:"t2u9-q64",
    lesson:"t2u9-l3",
    level:2,
    q:"Why does the renamer end with `print(len(photos), \"files matched\")`?",
    options:[
     {
      t:"So a run with nothing to do still says something, such as `0 files matched`",
      ok:true,
      why:"A silent program leaves you wondering whether it ran and whether the pattern was right."
     },
     {t:"Because `rename()` needs to know how many files there are", why:"`rename()` works on one file at a time and needs no count."},
     {t:"To rename the files a second time", why:"Printing never changes files."},
     {t:"Because Python requires every script to end with a `print()`", why:"No such rule exists. It is a habit that makes scripts easier to trust."}
    ]
   },
   {
    id:"t2u9-q65",
    lesson:"t2u9-l10",
    level:1,
    q:"What happens to a file deleted with `Path(\"old.jpg\").unlink()`?",
    options:[
     {
      t:"It is gone at once, without going to the Recycle Bin or Trash",
      ok:true,
      why:"Python’s delete has no undo, which is why first versions of a script should move files instead."
     },
     {t:"It goes to the Recycle Bin or Trash", why:"That needs an extra package such as Send2Trash. `unlink()` deletes for good."},
     {t:"It is emptied but kept", why:"That is what opening with `\"w\"` does. `unlink()` removes the file."},
     {t:"Python asks for confirmation first", why:"Python never asks. It does exactly what the code says."}
    ]
   },
   {
    id:"t2u9-q66",
    lesson:"t2u9-l10",
    level:3,
    q:"Kenji’s renamer selects `folder.glob(\"*.jpg\")` and numbers every photo from 1. Last month’s run left `beach-001.jpg` to `beach-010.jpg`, and three new `IMG_` photos have arrived. Why is running it again risky?",
    options:[
     {
      t:"It renumbers every photo from 1, so new names land on old ones and can replace them",
      ok:true,
      why:"The rule selects finished files too. Selecting only `IMG_*` and checking `exists()` would make it safe to run again."
     },
     {t:"`glob` can’t find files from last month", why:"`glob` finds every matching file, old or new. That is the problem."},
     {t:"Running a script a second time is never allowed", why:"Many scripts are safe to run again. This one isn’t, because of its rule."},
     {t:"The new photos have upper-case names, which `rename()` can’t handle", why:"`rename()` handles any name. The danger is the clashes."}
    ]
   },
   {
    id:"t2u9-q67",
    lesson:"t2u9-l11",
    level:1,
    q:"Inside a loop, what does `continue` do?",
    options:[
     {t:"Skips the rest of this round and goes on to the next item", ok:true, why:"That is how `tidy.py` skips folders and unknown files."},
     {t:"Stops the loop completely", why:"That is `break`."},
     {t:"Repeats the same item again", why:"The loop moves on to the next item."},
     {t:"Continues the program after an error", why:"Handling errors needs `try` and `except`."}
    ]
   },
   {
    id:"t2u9-q68",
    lesson:"t2u9-l11",
    level:2,
    q:"`kinds = {\".pdf\": \"Documents\"}`. What does `kinds.get(\".mp3\")` give?",
    options:[
     {t:"`None`", ok:true, why:"`.get()` gives `None` for a missing key instead of stopping, so `if folder is None:` can skip the file."},
     {t:"`KeyError`", why:"`kinds[\".mp3\"]` would raise a KeyError. `.get()` doesn’t."},
     {t:"`\"Documents\"`", why:"`.get()` only finds an exact key."},
     {t:"An empty string", why:"With no default given, `.get()` gives `None`."}
    ]
   },
   {
    id:"t2u9-q69",
    lesson:"t2u9-l11",
    level:2,
    q:"A script that is running in a terminal seems stuck, printing nothing. How do you stop it?",
    options:[
     {t:"Press Ctrl + C in the terminal", ok:true, why:"Ctrl + C stops the running program and gives you the prompt back."},
     {t:"Type `exit()`", why:"`exit()` leaves Python’s `>>>` prompt. A running script isn’t reading what you type."},
     {t:"Press Ctrl + Z to undo it", why:"Ctrl + Z isn’t undo in a terminal. Use Ctrl + C."},
     {t:"Restart the computer", why:"There is no need: Ctrl + C stops the script."}
    ]
   },
   {
    id:"t2u9-q70",
    lesson:"t2u9-l11",
    level:3,
    q:"Sione’s script uses `Path(\"data/fees.csv\")`. It works only when he runs it from its own folder. Which change makes it work from any folder?",
    options:[
     {
      t:"`Path(__file__).parent / \"data\" / \"fees.csv\"`",
      ok:true,
      why:"`__file__` is the script’s own path, so the data folder is found next to the script, whatever the working directory."
     },
     {t:"`Path.cwd() / \"data\" / \"fees.csv\"`", why:"That is the same as the relative path: it still depends on where the terminal is."},
     {t:"`Path(\"data\\fees.csv\")`", why:"A backslash doesn’t change where Python starts looking, and `\\f` is even an escape sequence."},
     {t:"Adding `--go` when he runs it", why:"`--go` switches off the dry run. It doesn’t change where files are looked for."}
    ]
   },
   {
    id:"t2u9-q71",
    lesson:"t2u9-l4",
    level:2,
    q:"In a traceback, what does `<module>` mean in `File \"report.py\", line 30, in <module>`?",
    options:[
     {
      t:"Line 30 is in the main part of the program, outside any function",
      ok:true,
      why:"Frames inside functions show the function’s name instead, such as `in average`."
     },
     {t:"The error happened inside a module that was imported", why:"An imported module would show its own file name. `<module>` means the top level of the file named."},
     {t:"Line 30 is missing", why:"Python shows the line number because the line exists and ran."},
     {t:"Python needs a module to be installed", why:"That would be a `ModuleNotFoundError` on the last line."}
    ]
   },
   {
    id:"t2u9-q72",
    lesson:"t2u9-l4",
    level:3,
    q:"Ana’s script fails on a 5,000-row CSV with `ValueError: invalid literal for int() with base 10: ''`. What is a good way to reproduce it small?",
    options:[
     {
      t:"Make a test file with the header and a few rows, including one with an empty cell",
      ok:true,
      why:"`int('')` comes from an empty cell. A tiny file that still fails is quick to run and leaves few places for the bug to hide."
     },
     {t:"Run the 5,000-row file again and again until it works", why:"Running the same input gives the same error. Shrinking it shows the cause."},
     {t:"Delete the `int()` so no error appears", why:"That hides the error and breaks the totals. First understand which value fails."},
     {t:"Add more rows to the file", why:"A bigger input makes the bug harder to find, not easier."}
    ]
   },
   {
    id:"t2u9-q73",
    lesson:"t2u9-l4",
    level:1,
    q:"What is rubber duck debugging?",
    options:[
     {
      t:"Explaining your code line by line out loud, even to an object",
      ok:true,
      why:"Saying what each line does makes you notice what it really does, which often reveals the bug."
     },
     {t:"A debugging tool you install in your editor", why:"No tool is needed: it is a habit."},
     {t:"Removing lines at random until the bug goes away", why:"That adds new bugs. The duck method is about explaining, not deleting."},
     {t:"Asking an AI to fix the code", why:"The point is that **you** explain the code, which makes you think it through."}
    ]
   },
   {
    id:"t2u9-q74",
    lesson:"t2u9-l12",
    level:2,
    q:"Tests read `assert total([]) == 0`, `assert total([5]) == 5` and `assert total([1, 2]) == 3`. The program stops with an `AssertionError` on the second assert. What do you know?",
    options:[
     {
      t:"`total([])` gave 0, but `total([5])` didn’t give 5",
      ok:true,
      why:"Asserts run in order. The first passed, and the program stopped at the first one that failed."
     },
     {t:"All three tests failed", why:"The program stops at the first failing assert, so the third one never ran."},
     {t:"The test is wrong, so delete it", why:"Maybe, but first check: is the function wrong, or the expected value? Decide which, then fix that one."},
     {t:"`total([1, 2])` gave the wrong answer", why:"That test never ran: the program stopped one line earlier."}
    ]
   },
   {
    id:"t2u9-q75",
    lesson:"t2u9-l12",
    level:3,
    q:"A file of quantities ends with an empty line. `total += int(line)` stops with `ValueError: invalid literal for int() with base 10: '\\n'`. Which fix is best?",
    options:[
     {t:"Skip lines that are empty after `.strip()`", ok:true, why:"`if not line.strip(): continue` ignores blank lines and keeps every real number."},
     {t:"Change `int(line)` to `float(line)`", why:"`float(\"\\n\")` fails the same way: an empty line isn’t a number of any kind."},
     {t:"Delete the last line of the file by hand", why:"That fixes this file only. The next file with a blank line breaks the program again."},
     {t:"Wrap the whole program in `try`/`except` and ignore every error", why:"That would hide real problems too, such as a word in the quantity column."}
    ]
   },
   {
    id:"t2u9-q76",
    lesson:"t2u9-l13",
    level:1,
    q:"What is a breakpoint?",
    options:[
     {
      t:"A marked line where the debugger pauses the program, before running that line",
      ok:true,
      why:"You choose it by clicking next to a line number, or with `breakpoint()` in the code."
     },
     {t:"The line where the program crashed", why:"That is shown in the traceback. A breakpoint is a place you choose to pause."},
     {t:"A line that is skipped when the program runs", why:"The line still runs, after the pause, when you step or continue."},
     {t:"The last line of a program", why:"A breakpoint can be on any line you choose."}
    ]
   },
   {
    id:"t2u9-q77",
    lesson:"t2u9-l13",
    level:2,
    q:"In a terminal, Lin types `q` at the `(Pdb)` prompt on Python 3.13. A traceback ending in `bdb.BdbQuit` appears. What does it mean?",
    options:[
     {
      t:"Nothing is wrong: on 3.13 and earlier, quitting pdb prints that",
      ok:true,
      why:"`BdbQuit` only reports that the debugger was quit. Python 3.14 asks for confirmation instead."
     },
     {t:"Her program has a bug on the last line", why:"The traceback comes from quitting, not from her code."},
     {t:"pdb is broken and must be reinstalled", why:"pdb is part of Python and works fine. This is its normal way of stopping on older versions."},
     {t:"She should have typed `exit()`", why:"`q` is the right command. The traceback is expected on 3.13 and earlier."}
    ]
   },
   {
    id:"t2u9-q78",
    lesson:"t2u9-l13",
    level:2,
    q:"The debugger is paused at `-> result = add_tip(40, 15)`. Kenji wants to see what happens **inside** `add_tip`. Which command does he type?",
    options:[
     {t:"`s`", ok:true, why:"Step into goes inside the function and pauses at its first line."},
     {t:"`n`", why:"Step over runs the whole call in one go and pauses on the next line, so he wouldn’t see inside."},
     {t:"`c`", why:"Continue runs on to the next breakpoint or the end."},
     {t:"`p add_tip`", why:"That prints what `add_tip` is (a function), without running it."}
    ]
   },
   {
    id:"t2u9-q79",
    lesson:"t2u9-l13",
    level:3,
    q:"Mei puts `breakpoint()` inside a loop that runs ten times and runs her script in a terminal. At the `(Pdb)` prompts she types `c` three times. What happens next?",
    options:[
     {
      t:"It pauses again, in the fourth round, and waits at `(Pdb)` for her next command",
      ok:true,
      why:"Each `c` runs on only to the next pause. The breakpoint is inside the loop, so there is a pause in every one of the ten rounds."
     },
     {t:"The loop runs only three times", why:"`c` doesn’t change the loop. It only runs on to the next pause."},
     {t:"The rest of the loop runs without pausing", why:"A `breakpoint()` line pauses every time it runs, so each round pauses again."},
     {t:"The program finishes normally after the third `c`", why:"It would finish only after the tenth `c`, when there are no more pauses."}
    ]
   },
   {
    id:"t2u9-q80",
    lesson:"t2u9-l13",
    level:1,
    q:"In Thonny, how do you set a breakpoint?",
    options:[
     {t:"Click the line number next to the line", ok:true, why:"A marker appears, and **Debug** pauses there before running that line."},
     {t:"Type `(Pdb)` at the start of the line", why:"`(Pdb)` is the prompt pdb shows. It isn’t typed into code."},
     {t:"Put `#` in front of the line", why:"That makes the line a comment, so it doesn’t run at all."},
     {t:"Press Ctrl + C on the line", why:"Ctrl + C copies text, or stops a running program in a terminal."}
    ]
   }
  ]
});

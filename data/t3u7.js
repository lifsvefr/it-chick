/* Track 3 · Unit 8 · R basics (redone Dec 2026: 12 lessons) */
ICA.addUnit({
  id:"t3u7",
  track:"t3",
  n:8,
  title:"R basics",
  icon:"🧮",
  blurb:"R is a free language made for working with data. Run it on your phone in the Data Lab, or on a computer in RStudio. Store values, build vectors and data frames, read a CSV file, pick rows and count, then summarize and compare groups, draw charts and fit a first straight line.",
  goals:[
    "Say what R, RStudio, Posit Cloud and webR are, and run R code in the Data Lab, on a computer, or in a browser",
    "Calculate, store values in objects with `<-`, build vectors with `c()`, call functions with named arguments, and read R’s most common error messages",
    "Build a data frame, look at it with `str()` and `head()`, and pick columns with `$` and rows and columns with `[ , ]`",
    "Read a CSV file with `read.csv()`, check what arrived, pick rows with a condition, count with `table()`, `sum()` and `mean()`, add columns, sort rows, and handle `NA`",
    "Summarize and compare groups with `tapply()` and `aggregate()`, draw histograms, boxplots, scatterplots and bar charts, and use `cor()` and `lm()` with care"
  ],
  read:[
    {
      book:"r4ds",
      where:"Introduction (“Prerequisites” and “Running R code”); Chapter 2, “Workflow: basics”; Chapter 6, “Workflow: scripts and projects”; Chapter 27, “A field guide to base R”",
      note:"The main R text. Most of the book teaches the tidyverse packages (this track’s Unit 9); the chapters listed here are about R itself and base R."
    },
    {
      book:"dcss",
      where:"R for Social Scientists: “Before we Start”, “Introduction to R” and “Starting with Data”",
      note:"Hands-on, gentle and built around a real (simplified) survey. Its “Starting with Data” episode reads the file with readr’s `read_csv()`; this unit uses base R’s `read.csv()`, which works the same way for a simple file."
    }
  ],
  lessons:[
    {
      id:"t3u7-l1",
      title:"Meet R and the Data Lab",
      minutes:80,
      hook:{
        q:"You type `2 + 3` into R and press Enter. What does R show?",
        options:["5", "[1] 5", "2 + 3 = 5", "Nothing until you save the file"],
        answer:1,
        reveal:"R shows `[1] 5`. The answer is 5. The `[1]` in front is R saying “this line starts with item number 1”. R treats almost every result as a row of values, even a single number, and the bracketed numbers help you find your place when an answer runs over several lines. This lesson starts there. Then it explains what R is, why people write code for data, and the places you can run it, including this app’s Data Lab."
      },
      goals:[
        "Say what R, base R, a package and CRAN are",
        "Read R’s output, including the `[1]` and `[26]` at the start of lines, and write notes with `#`",
        "Explain why a script of code is easier to check and rerun than clicks in a spreadsheet",
        "Name four places to run R and say which computer does the work in each",
        "Use the Data Lab’s R scratchpad and its challenge buttons: ▶ Run, Check, Hint, Show an answer and Start again"
      ],
      read:[
        {book:"r4ds", where:"Introduction, sections “Prerequisites” and “Running R code”", note:"How to get R and RStudio, and how the book shows code and output."},
        {book:"dcss", where:"R for Social Scientists, “Before we Start”", note:"Why learn R, and a first look at RStudio."}
      ],
      learn:[
        {
          h:"What R is",
          body:[
            {lead:"R is a free programming language, and the program that runs it, made for statistics, data and charts."},
            "**Time for this lesson:** about 20 minutes of reading and about 60 minutes of practice. The practice includes three Your turn tasks, one Lab challenge, the Try questions, the check questions and the Apply tasks at the end (about 15 minutes). Everything **works on a phone**.",
            "You have used R twice already. In Unit 6, Lesson 3, you flipped coins in the Data Lab with `<-`, `c()`, `==`, `sample()` and `set.seed()`. Unit 7 used R again for tests and a regression line. Those units gave you only the few pieces they needed. This unit starts again from the beginning, goes slowly, and fills the gaps. When a piece is one you already know, the lesson says so.",
            "A **programming language** is a precise way of writing instructions for a computer. [[r-language|R]] was designed by statisticians for working with data. Its everyday words are things like `mean()`, `table()` and `hist()`, so one short line of R often does the work of many clicks in a spreadsheet.",
            "The name means two things: the **language** you write, and the **program** that reads it and carries it out. R was created by Ross Ihaka and Robert Gentleman at the University of Auckland in New Zealand, and version 1.0.0 came out in February 2000. A volunteer group, the R Core Team, looks after it. It is free and **open source**: anyone can download it, use it for any purpose and read its code.",
            "**[[base-r|Base R]]** means R as it arrives when you install it. It already includes standard **[[r-package|packages]]** for statistics, charts and reading files. A package is an add-on: a bundle of extra functions, data and help pages. Thousands more packages, made by people all over the world, are stored on **[[cran|CRAN]]** (the Comprehensive R Archive Network), the same website where you download R itself. Everything in this unit is base R. Unit 9 uses a famous family of packages called the **[[tidyverse-term|tidyverse]]**.",
            {
              table:[
                ["Word", "What it means"],
                ["R", "The language, and the program that runs it"],
                ["Base R", "R plus the standard packages that come with it"],
                ["Package", "An add-on: extra functions, data and help pages"],
                ["CRAN", "The official website where R and most packages are downloaded"]
              ]
            },
            {h:"Your turn 1 · works on a phone · about 8 minutes"},
            "Open the R scratchpad with the link below. It is a blank page in the Data Lab where nothing is checked or graded, and your code is saved on this device. The first time, R downloads (up to 46 MB), so use Wi-Fi if you can; a line under the buttons says when R is ready. Delete the note line in the box, type these five lines and press **▶ Run**. To come back here, use your browser’s Back button.",
            {lab:"dl-scratch", t:"Open the R scratchpad, a blank page for your own R code (works on a phone). To come back, use your browser’s Back button."},
            {
              code:"2 + 3\nR.version.string\n# a note for people: R skips this line\n10 / 4\n2 ^ 10   # a note can also go at the end of a line",
              lang:"r",
              label:"Type this"
            },
            {ex:"[1] 5\n[1] \"R version 4.6.0 (2026-04-24)\"\n[1] 2.5\n[1] 1024", label:"Expected output", mono:true},
            {
              ol:[
                "`2 + 3` gives 5.",
                "`R.version.string` asks R which version it is. The Data Lab runs R 4.6.0. On a computer you may see a different number.",
                "A line that starts with `#` is a **note** (a **comment**). R ignores everything after `#` on a line. Notes are for people reading the code, and you met them in Unit 6.",
                "`10 / 4` gives 2.5. R always writes decimals with a period.",
                "`2 ^ 10` is 2 to the power 10, which is 1024. The note after `#` at the end of the line is ignored too."
              ]
            },
            "The `#` and `^` keys are in the row of symbol keys under the box. If you get an error, compare your lines with the ones above, symbol by symbol."
          ]
        },
        {
          h:"Reading R’s answers: the numbers in brackets",
          body:[
            "Why does R write `[1]` before every answer? R treats almost every result as a **row of values**, even when there is only one value. The number in brackets is the position of the first value on that line. With one answer, it is always `[1]`.",
            "Long answers show why this helps. `1:30` means “the whole numbers from 1 to 30” (you used `1:10` in Unit 6). Type it, and R needs two lines:",
            {code:"1:30\n(1:30) * 2", lang:"r", label:"Answers that run over two lines"},
            {
              ex:" [1]  1  2  3  4  5  6  7  8  9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25\n[26] 26 27 28 29 30\n [1]  2  4  6  8 10 12 14 16 18 20 22 24 26 28 30 32 34 36 38 40 42 44 46 48 50\n[26] 52 54 56 58 60",
              label:"Output",
              mono:true
            },
            {
              ol:[
                "The first line starts with `[1]`: it holds values 1 to 25.",
                "The second line starts with `[26]`: its first value is the 26th one. So 26 is value number 26.",
                "`(1:30) * 2` doubles all 30 numbers at the same time. Its second line also starts with `[26]`, and value number 26 is 52."
              ]
            },
            "The Data Lab fits 80 characters on a line, so its breaks always fall in the same place. RStudio on a computer fits the width of its window, so the breaks there may fall elsewhere. The values are the same.",
            "On a phone, a long line may not fit the screen. Swipe sideways on the Output to see the whole line.",
            {h:"Your turn 2 · works on a phone · about 5 minutes"},
            "In the R scratchpad, delete what is in the box, then type and run these two lines. The `:` key is in the key row.",
            {code:"1:40\n100:130", lang:"r", label:"Type this"},
            "Before you look at the Output, say where you think the second line of each answer starts. Then compare. The answer is at the start of the next section."
          ]
        },
        {
          h:"Why write code instead of clicking?",
          body:[
            "**Answer to Your turn 2.** `1:40` needs two lines, and the second starts with `[26]` (values 26 to 40). `100:130` holds 31 values. Three-digit numbers take more space, so the first line shows only 19 of them (100 to 118). The second line starts with `[20]`, and its first value is 119.",
            {
              ex:" [1]  1  2  3  4  5  6  7  8  9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25\n[26] 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40\n [1] 100 101 102 103 104 105 106 107 108 109 110 111 112 113 114 115 116 117 118\n[20] 119 120 121 122 123 124 125 126 127 128 129 130",
              label:"Expected output",
              mono:true
            },
            "If you have used a spreadsheet (Track 1, Unit 9), you know you can sort, filter and chart data by tapping and clicking. So why type code?",
            "The main reason is **repeatability**. In a spreadsheet, the steps you take usually leave no record: which column you sorted, which rows you deleted. In R, the steps **are** the record. You save them in a file called a **[[r-script|script]]**. Then you, a colleague or a reviewer can run the whole analysis again, read every step and find mistakes. When new data arrive next month, you run the script again instead of repeating the clicks from memory.",
            {
              table:[
                ["", "Spreadsheet", "R script"],
                ["The steps you took", "Mostly invisible", "Written down, line by line"],
                ["Redo it with new data", "Repeat by hand", "Run the script again"],
                ["The raw data", "Easy to change by accident", "Read in, never changed"],
                ["Very large files", "A limit per sheet (Excel: 1,048,576 rows)", "Limited mainly by the computer’s memory"]
              ]
            },
            "R also brings a large set of free statistical methods and charts. Universities, public health agencies, government statistics offices, newsrooms and businesses use it.",
            "To be fair, there is a learning curve. Typing a line takes more effort than tapping a button the first time, and R is strict about spelling and capital letters. This unit goes slowly, and Lesson 5 explains the error messages you will meet.",
            {
              key:"R is a language and a program for data. Base R already does a lot; packages add more. Code is a written record of every step, so anyone can rerun and check it."
            }
          ]
        },
        {
          h:"Four places to run R",
          body:[
            "R code always needs the R program to run it. What changes is the window you type into, and **which computer does the work**.",
            {
              table:[
                ["Way", "Where the code runs", "Good for"],
                ["**R** on its own", "Your computer", "Quick calculations; plain but complete"],
                ["**RStudio Desktop** (with R)", "Your computer", "Everyday work: scripts, files, charts and help in one window"],
                ["**Posit Cloud**", "Posit’s computers, through your browser", "Nothing to install; school computers and Chromebooks"],
                [
                  "**webR**, in this app’s **Data Lab**",
                  "Inside your browser, on your own device",
                  "Phones and tablets; practice with a checker"
                ]
              ]
            },
            "**[[rstudio|RStudio]]** is a free program that puts R inside a friendlier window, with space for scripts, results, charts and help pages. It is made by a company called **Posit**. **[[posit-cloud|Posit Cloud]]** runs the same RStudio window on Posit’s computers (its **servers**: computers that do work for other computers over the internet), and you use it through a web browser. The next lesson shows both.",
            "**[[webr|webR]]** is a version of R rebuilt in **[[webassembly|WebAssembly]]**, a format that lets programs run inside a web page. With webR, the R code runs on your own phone or computer, inside the browser, and nothing is sent to a server. This app’s Data Lab uses webR.",
            {
              fig:"<svg viewBox=\"0 0 340 480\"><defs><marker id=\"t3u7a1\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0,0 L10,5 L0,10 z\"/></marker></defs><text x=\"10\" y=\"20\">1. RStudio Desktop</text><rect class=\"d-panel\" x=\"10\" y=\"30\" width=\"320\" height=\"104\" rx=\"10\" stroke-width=\"1.5\"/><text class=\"s\" x=\"22\" y=\"50\">your computer</text><rect class=\"d-lup\" x=\"24\" y=\"60\" width=\"130\" height=\"58\" rx=\"8\" stroke-width=\"2\"/><text x=\"89\" y=\"86\" text-anchor=\"middle\">RStudio</text><text class=\"s\" x=\"89\" y=\"104\" text-anchor=\"middle\">the window</text><rect class=\"d-gold\" x=\"190\" y=\"60\" width=\"124\" height=\"58\" rx=\"8\" stroke-width=\"2\"/><text x=\"252\" y=\"86\" text-anchor=\"middle\">R</text><text class=\"s\" x=\"252\" y=\"104\" text-anchor=\"middle\">runs the code</text><path class=\"d-ink\" d=\"M156,89 L186,89\" stroke-width=\"2\" marker-end=\"url(#t3u7a1)\"/><text x=\"10\" y=\"168\">2. Posit Cloud</text><rect class=\"d-panel\" x=\"10\" y=\"178\" width=\"120\" height=\"104\" rx=\"10\" stroke-width=\"1.5\"/><text class=\"s\" x=\"20\" y=\"198\">your device</text><rect class=\"d-lup\" x=\"22\" y=\"210\" width=\"96\" height=\"58\" rx=\"8\" stroke-width=\"2\"/><text x=\"70\" y=\"236\" text-anchor=\"middle\">browser</text><text class=\"s\" x=\"70\" y=\"254\" text-anchor=\"middle\">shows RStudio</text><rect class=\"d-panel\" x=\"170\" y=\"178\" width=\"160\" height=\"104\" rx=\"10\" stroke-width=\"1.5\"/><text class=\"s\" x=\"180\" y=\"198\">Posit’s servers</text><rect class=\"d-gold\" x=\"182\" y=\"210\" width=\"136\" height=\"58\" rx=\"8\" stroke-width=\"2\"/><text x=\"250\" y=\"236\" text-anchor=\"middle\">RStudio + R</text><text class=\"s\" x=\"250\" y=\"254\" text-anchor=\"middle\">run the code</text><path class=\"d-ink\" d=\"M120,228 L178,228\" stroke-width=\"2\" marker-end=\"url(#t3u7a1)\"/><path class=\"d-ink\" d=\"M180,252 L122,252\" stroke-width=\"2\" marker-end=\"url(#t3u7a1)\"/><text class=\"s\" x=\"150\" y=\"220\" text-anchor=\"middle\">internet</text><text x=\"10\" y=\"316\">3. Data Lab (webR)</text><rect class=\"d-panel\" x=\"10\" y=\"326\" width=\"320\" height=\"104\" rx=\"10\" stroke-width=\"1.5\"/><text class=\"s\" x=\"22\" y=\"346\">your device, inside one web page</text><rect class=\"d-lup\" x=\"24\" y=\"356\" width=\"130\" height=\"58\" rx=\"8\" stroke-width=\"2\"/><text x=\"89\" y=\"382\" text-anchor=\"middle\">editor</text><text class=\"s\" x=\"89\" y=\"400\" text-anchor=\"middle\">you type here</text><rect class=\"d-sage\" x=\"190\" y=\"356\" width=\"124\" height=\"58\" rx=\"8\" stroke-width=\"2\"/><text x=\"252\" y=\"382\" text-anchor=\"middle\">webR</text><text class=\"s\" x=\"252\" y=\"400\" text-anchor=\"middle\">R in WebAssembly</text><path class=\"d-ink\" d=\"M156,385 L186,385\" stroke-width=\"2\" marker-end=\"url(#t3u7a1)\"/><text class=\"s\" x=\"170\" y=\"452\" text-anchor=\"middle\">Same R language in all three;</text><text class=\"s\" x=\"170\" y=\"468\" text-anchor=\"middle\">only the place it runs changes.</text></svg>",
              alt:"Three panels. RStudio Desktop: on your computer, RStudio sends code to R. Posit Cloud: your browser shows RStudio, which runs with R on Posit’s servers, over the internet. Data Lab: inside one web page on your device, the editor sends code to webR.",
              cap:"The same R code can run on your computer, on Posit’s servers, or inside your browser."
            },
            {
              key:"You always write the same R language. The choice is about convenience: what you can install, which device you are on, and where your data are allowed to go."
            }
          ]
        },
        {
          h:"The Data Lab: challenges and the scratchpad",
          body:[
            "The **Data Lab** (in **Labs**) has two kinds of R page. The **R scratchpad** is the blank page you used above. The **challenges** each give you a task, a box for code and a row of buttons:",
            {
              table:[
                ["Button", "What it does"],
                ["**▶ Run**", "Runs your code and shows what it prints under **Output**. A chart appears under the output"],
                [
                  "**Check**",
                  "Runs your code and tests the values it makes. Most challenges with a data file then run it again on a second file with different numbers, so typed-in answers don’t pass"
                ],
                ["**Hint**", "Shows the next hint, one at a time"],
                ["**Show an answer**", "Shows one correct answer and why it works"],
                ["**Start again**", "Puts back the challenge’s starting code"]
              ]
            },
            "Above the box, some challenges list **Files in R’s folder**, such as `survey.csv`. Tap one to look inside. The key row under the box has `<-`, `$`, `\"`, brackets, `==`, `#`, `~` and more, so you don’t have to search your phone’s keyboard. On a computer, [[kbd:Ctrl]] + [[kbd:Enter]] also runs the code. Each press of **▶ Run** starts fresh: a name you stored in an earlier run is gone, so keep every line you need in the box.",
            {
              warn:"The Data Lab has **base R only**. Packages such as [[dplyr|dplyr]] and [[ggplot2|ggplot2]] (Unit 9) can’t be installed there. Use R on a computer or Posit Cloud for those."
            },
            "**Which version?** A new version of R (4.4, 4.5, 4.6) usually comes out once a year, in spring, with bug-fix releases in between, such as 4.6.1. `R.version.string` shows yours. Anything from R 4.1 onward runs every example in this unit.",
            {h:"Your turn 3 · works on a phone · about 12 minutes"},
            "First, a small script of your own. In the R scratchpad, delete the box and type these six lines. Three are notes; three are calculations about a phone plan that costs 12.99 a month.",
            {
              code:"# Phone plan: 12.99 a month\n12.99 * 12\n# Cost per day over a year\n12.99 * 12 / 365\n# The same, rounded to 2 decimals\nround(12.99 * 12 / 365, 2)",
              lang:"r",
              label:"Type this"
            },
            {ex:"[1] 155.88\n[1] 0.4270685\n[1] 0.43", label:"Expected output", mono:true},
            "`round(…, 2)` rounds to 2 decimal places; Lesson 4 explains it. Change 12.99 to the price of your own plan in all three lines and run again.",
            "Now try the buttons on a real challenge. You may have solved **Store and calculate** in Unit 6. Open it, press **Hint** twice, then **Show an answer**, then **Start again** to put the starting code back. Type the answer yourself and press **Check**. You should see “✓” and a green list of passed tests.",
            {lab:"dl-r-calc", t:"Challenge: Store and calculate. Try every button, then solve it and press Check (works on a phone)"}
          ]
        }
      ],
      try:[
        {
          id:"t3u7-l1-x1",
          type:"mcq",
          q:"R answers `[1] 5` to `2 + 3`. What does the `[1]` mean?",
          options:[
            {
              t:"The first value shown is item 1 of the result",
              ok:true,
              why:"R treats results as a sequence of values. `[1]` labels the position of the first value shown on that line; long results get `[13]`, `[25]` and so on at the start of later lines."
            },
            {t:"It’s the first answer R has given since it started", why:"R doesn’t number its answers. Every result starts with `[1]`, however many you’ve asked for."},
            {t:"The answer has one decimal place", why:"The brackets have nothing to do with rounding; they count positions."},
            {t:"R is warning that the answer might be wrong", why:"Warnings in R start with the word “Warning”. `[1]` is a normal part of the output."}
          ],
          after:1
        },
        {
          id:"t3u7-l1-x8",
          type:"number",
          q:"R prints `(1:30) * 3` on two lines in the Data Lab, and the second line starts with `[26]`. What is the first value on that second line?",
          answer:78,
          tol:0,
          unit:"",
          why:"`[26]` means the line starts with value number 26. Value 26 of `1:30` is 26, and `* 3` triples every value: 26 × 3 = **78**.",
          wrongs:[
            {v:26, tol:0, why:"26 is the position. The value in that position has been multiplied by 3."},
            {v:75, tol:0, why:"75 is 25 × 3, the last value on the first line. The second line starts with value 26."},
            {v:3, tol:0, why:"3 is the multiplier. `[26]` says which value starts the line: the 26th."}
          ],
          after:1
        },
        {
          id:"t3u7-l1-x7",
          type:"explain",
          q:"A colleague cleans and charts the same kind of survey data every month by clicking through a spreadsheet. Explain how writing the steps as an R script would help.",
          model:"In a spreadsheet, the steps you take mostly leave no record. For example, you may not record which column you sorted or which rows you deleted. In an R script the steps are the record. Every line is written down, so you, a colleague or a reviewer can read them, spot mistakes and run the whole analysis again. When next month’s data arrive, you just rerun the script instead of repeating the clicks from memory. The script also reads the raw data in without changing the original file.",
          points:[
            "Says clicked steps in a spreadsheet mostly leave no record",
            "Says a script records every step in writing",
            "Explains that the script can be rerun on new data",
            "Mentions that others can check it, or that the raw data stay untouched"
          ],
          after:2
        }
      ],
      apply:{
        intro:"Two short tasks in the Data Lab. Both **work on a phone**.",
        tasks:[
          {
            t:"A calculator script about your own life (works on a phone, about 10 minutes)",
            how:[
              "In the R scratchpad, write at least three calculations about something you pay for or count: rent per day, minutes of exercise per week, liters of water per month.",
              "Put a `#` note above each calculation that says what it works out.",
              "Run it. Then change one number and run it again, and check that every answer that uses it changed.",
              "Copy your script into a notes app if you want to keep a copy outside the app."
            ],
            write:"My script… What it printed… What changed when I changed one number…"
          },
          {
            t:"Read the brackets (works on a phone, about 5 minutes)",
            how:[
              "In the R scratchpad, run `1:100`.",
              "Count how many lines R needs, and write down the number in brackets at the start of each line.",
              "Expected in the Data Lab: six lines, starting `[1]`, `[19]`, `[37]`, `[55]`, `[73]` and `[91]`. Then run `(1:100) * 10`. The bigger numbers need more space, so you get seven lines, starting `[1]`, `[16]`, `[31]` and so on."
            ],
            write:"Line starts for 1:100… Line starts for (1:100) * 10…"
          }
        ],
        proof:"A short script with a note above each calculation, rerun after a change, and the line starts for `1:100`."
      }
    },
    {
      id:"t3u7-l6",
      title:"R on a computer: RStudio, scripts and Posit Cloud",
      minutes:85,
      hook:{
        q:"In RStudio, you press Enter after typing `mean(c(4, 8, 6)` and the console shows `+` instead of an answer. What does the `+` mean?",
        options:[
          "R is adding something",
          "R is waiting for the rest of the command",
          "The answer is a positive number",
          "RStudio has stopped working"
        ],
        answer:1,
        reveal:"R is **waiting for the rest of the command**. The line opens two parentheses but closes only one, so R thinks you haven’t finished. Type `)` and press Enter, and the answer appears. This lesson shows RStudio, the program most people use to run R on a computer: its panes, its console and its two prompts, and scripts, which keep your code so you can run it again."
      },
      goals:[
        "Say what an IDE is, and why RStudio needs R installed first",
        "Find RStudio’s four panes, and tell the console’s `>` prompt from its `+` prompt",
        "Explain what an unfinished line does in the console and in the Data Lab",
        "Write a script with notes, save it, and rerun it after a change",
        "Set up R and RStudio on a computer, or open RStudio in Posit Cloud, and say where your data go in each"
      ],
      read:[
        {book:"dcss", where:"R for Social Scientists, “Before we Start” (sections “Knowing your way around RStudio”, “Getting set up” and “Interacting with R”)"},
        {book:"r4ds", where:"Chapter 6, “Workflow: scripts and projects”", note:"Scripts, saving, and RStudio projects."}
      ],
      learn:[
        {
          h:"RStudio: a window around R",
          body:[
            {lead:"Most people who use R on a computer type it into RStudio, a free program that wraps R in a friendlier window."},
            "**Time for this lesson:** about 20 minutes of reading and about 65 minutes of practice. Three Your turn tasks and the Try and check questions **work on a phone**. The Apply task that installs R and RStudio **needs a computer** and takes about 30 minutes; if you have no computer, Posit Cloud works in a browser. On a phone only, without the install, plan about 55 minutes.",
            "[[rstudio|RStudio]] is an **[[ide|IDE]]**, an integrated development environment: one program that puts a code editor, a place to run code, a list of your objects, a file browser, charts and help pages in one window. It is made by **Posit**, a company that was itself called RStudio until 2022.",
            "RStudio doesn’t do the calculating. R does. So you install **R first** (from CRAN), then **RStudio** (from Posit), and from then on you open RStudio, which starts R for you in the background. The Apply task at the end gives the steps for Windows 10 and 11, macOS and Chromebooks.",
            "When RStudio opens, you see up to four **panes**. Data Carpentry describes the default layout like this:",
            {
              fig:"<svg viewBox=\"0 0 340 300\"><text x=\"10\" y=\"18\">RStudio’s four panes (default layout)</text><rect class=\"d-panel\" x=\"8\" y=\"28\" width=\"324\" height=\"262\" rx=\"6\" stroke-width=\"1.5\"/><rect class=\"d-lup\" x=\"16\" y=\"36\" width=\"152\" height=\"118\" rx=\"4\" stroke-width=\"1.5\"/><text x=\"92\" y=\"60\" text-anchor=\"middle\">Source</text><text class=\"s\" x=\"92\" y=\"82\" text-anchor=\"middle\">your scripts (.R files)</text><text class=\"s\" x=\"92\" y=\"100\" text-anchor=\"middle\">saved and rerun</text><text class=\"s\" x=\"92\" y=\"134\" text-anchor=\"middle\">Ctrl+Enter sends a line ↓</text><rect class=\"d-sage\" x=\"16\" y=\"162\" width=\"152\" height=\"120\" rx=\"4\" stroke-width=\"1.5\"/><text x=\"92\" y=\"186\" text-anchor=\"middle\">Console</text><text class=\"s\" x=\"92\" y=\"208\" text-anchor=\"middle\">R runs each line here</text><text class=\"mono\" x=\"40\" y=\"236\">&gt;</text><text class=\"s\" x=\"56\" y=\"236\">ready</text><text class=\"mono\" x=\"40\" y=\"260\">+</text><text class=\"s\" x=\"56\" y=\"260\">waiting for the end</text><rect class=\"d-gold\" x=\"174\" y=\"36\" width=\"150\" height=\"118\" rx=\"4\" stroke-width=\"1.5\"/><text x=\"249\" y=\"60\" text-anchor=\"middle\">Environment</text><text class=\"s\" x=\"249\" y=\"82\" text-anchor=\"middle\">the objects you made</text><text class=\"s\" x=\"249\" y=\"110\" text-anchor=\"middle\">History tab:</text><text class=\"s\" x=\"249\" y=\"128\" text-anchor=\"middle\">past commands</text><rect class=\"d-rose\" x=\"174\" y=\"162\" width=\"150\" height=\"120\" rx=\"4\" stroke-width=\"1.5\"/><text x=\"249\" y=\"186\" text-anchor=\"middle\">Files · Plots</text><text x=\"249\" y=\"206\" text-anchor=\"middle\">Packages · Help</text><text class=\"s\" x=\"249\" y=\"234\" text-anchor=\"middle\">your folder, charts,</text><text class=\"s\" x=\"249\" y=\"252\" text-anchor=\"middle\">add-ons and help pages</text></svg>",
              alt:"A window split into four panes. Top left, Source: your scripts, saved and rerun; Ctrl+Enter sends a line down to the console. Bottom left, Console: R runs each line here; the > prompt means ready and + means waiting for the end of a command. Top right, Environment: the objects you made, with a History tab of past commands. Bottom right, Files, Plots, Packages and Help: your folder, charts, add-ons and help pages.",
              cap:"You can rearrange the panes under **Tools → Global Options → Pane Layout**."
            },
            {
              table:[
                ["Pane", "Where", "What it’s for"],
                ["**Source**", "Top left", "Your scripts: files of R code you save and rerun"],
                ["**Console**", "Bottom left", "Where R runs. Type a line, press Enter, see the result"],
                ["**Environment / History**", "Top right", "The objects you have made, and past commands"],
                ["**Files / Plots / Packages / Help**", "Bottom right", "Your folder, your charts, add-ons and help pages"]
              ]
            },
            "The Source pane appears only after you open a script (**File → New File → R Script**). Until then, the Console fills the left side."
          ]
        },
        {
          h:"The console and its two prompts",
          body:[
            "The **[[r-console|console]]** runs one command each time you press [[kbd:Enter]]. It shows a `>` sign, called the **prompt**, when R is ready. Type `2 + 3`, press Enter, and R answers `[1] 5`, then shows `>` again.",
            "If you see `+` instead, R thinks your command isn’t finished. Usually a parenthesis `( )`, a square bracket `[ ]` or a quote `\"` hasn’t been closed. Type the missing piece and press Enter, or press [[kbd:Esc]] to cancel the line and start again.",
            "The console keeps no tidy record of your work. RStudio does keep a list of past commands in the **History** tab, but it mixes everything you tried, mistakes included. Anything you want to keep belongs in a script (next section).",
            "**The Data Lab has no console.** It runs the whole box at once when you press ▶ Run, so it can’t wait for the rest of a line. Instead, it stops and tells you what is missing:",
            {
              table:[
                ["You run", "The Data Lab says", "In RStudio’s console"],
                ["`mean(c(4, 8, 6)`", "unexpected end of input", "`+` and waits for `)`"],
                ["`weather <- \"Rain`", "unexpected INCOMPLETE_STRING", "`+` and waits for `\"`"]
              ]
            },
            "**End of input** means “R reached the end of your code while it was still waiting for something”. An **incomplete string** is a piece of text (a **string**) whose closing quote is missing.",
            {h:"Your turn 1 · works on a phone · about 8 minutes"},
            "In the R scratchpad, delete the box. Type this line, with one `)` missing, and press **▶ Run**:",
            {lab:"dl-scratch", t:"Open the R scratchpad, a blank page for your own R code (works on a phone). To come back, use your browser’s Back button."},
            {code:"mean(c(4, 8, 6)", lang:"r", label:"Type this"},
            {ex:"Error (couldn’t read the code): unexpected end of input", label:"Expected output", mono:true},
            "Under the Output, the Data Lab adds a plain-language note: R reached the end while still waiting for a closing bracket or quote. Now tap at the end of the line, add `)`, and run again. Expected: `[1] 6`.",
            "Then replace the box with these two lines, where the closing quote is missing:",
            {code:"weather <- \"Rain\nweather", lang:"r", label:"Type this"},
            {ex:"Error (couldn’t read the code): unexpected INCOMPLETE_STRING", label:"Expected output", mono:true},
            "Add the closing `\"` after `Rain` and run again. Expected: `[1] \"Rain\"`."
          ]
        },
        {
          h:"Scripts: code you keep",
          body:[
            "A **[[r-script|script]]** is a plain text file of R code, with a name ending in `.R`, such as `bus.R`. In RStudio, choose **File → New File → R Script**, type your code, and save it with [[kbd:Ctrl]] + [[kbd:S]] ([[kbd:Cmd]] + [[kbd:S]] on a Mac).",
            {
              list:[
                "To run the line your cursor is on, or the lines you have selected, press [[kbd:Ctrl]] + [[kbd:Enter]] ([[kbd:Cmd]] + [[kbd:Return]] on a Mac). RStudio sends them to the console, and they run there.",
                "To run the whole file from top to bottom, press the **Source** button at the top right of the script.",
                "Notes after `#` explain **why** a line is there. R for Data Science suggests this: the code already shows what it does, so the note says why."
              ]
            },
            "The Data Lab’s box works like a script that runs from top to bottom every time you press ▶ Run. The scratchpad saves your code on this device, in this browser. To keep a copy somewhere else, select the code, copy it, and paste it into a notes app or an email to yourself.",
            {h:"Your turn 2 · works on a phone · about 10 minutes"},
            "In the R scratchpad, delete the box and type this script about bus fares. The spaces before each `#` are only for reading; one space is enough. The `<-` key types the arrow with spaces around it.",
            {
              code:"# Bus fares for one week\nfare <- 2.75        # one trip\ntrips <- 10         # trips this week\nweek <- fare * trips\nweek\n# A month is about 4.3 weeks\nweek * 4.3",
              lang:"r",
              label:"Type this"
            },
            {ex:"[1] 27.5\n[1] 118.25", label:"Expected output", mono:true},
            "Only two lines print: `week` on its own line, and the last calculation. Lines that store a value with `<-` print nothing, and notes print nothing.",
            {h:"Your turn 3 · works on a phone · about 5 minutes"},
            "The fare goes up to 3.10. Change only the second line to `fare <- 3.10` and press ▶ Run again. Every result that depends on the fare changes. Expected:",
            {ex:"[1] 31\n[1] 133.3", label:"Expected output", mono:true},
            "This is the point of a script: change one input, rerun, and every step is done again the same way. R drops the zero at the end, so 31.0 prints as 31."
          ]
        },
        {
          h:"Projects: one folder for each piece of work",
          body:[
            "An **RStudio project** keeps the data, scripts and charts for one piece of work together in one folder. Choose **File → New Project → New Directory → New Project**, give it a name, and RStudio makes the folder and a small file ending in `.Rproj`. Double-clicking that file opens RStudio in that folder.",
            "Why does that matter? R looks for files in one folder at a time, called the **working directory**. A project sets it to the project folder, so a script can say `\"walks.csv\"` and R finds the file on any computer you copy the folder to. Lesson 7 shows this when you read your first data file.",
            {tip:"RStudio has a shortcut for the arrow `<-`: [[kbd:Alt]] + [[kbd:-]] (Option + minus on a Mac). It adds the spaces around the arrow too."}
          ]
        },
        {
          h:"Posit Cloud: RStudio in a browser",
          body:[
            "[[posit-cloud|Posit Cloud]] gives you RStudio in a web page, running on Posit’s servers. It helps when you can’t install software (a school or library computer, many Chromebooks), and teachers use it to share projects with a class.",
            {
              ol:[
                "Go to **posit.cloud** and choose **Sign Up** to make a free account (or **Log In**).",
                "Open **Your Workspace** from the menu on the left (tap the menu icon if it is hidden).",
                "Choose **New Project → New RStudio Project**. After a short wait, the RStudio window opens.",
                "Name the project: open its **Settings** (the gear icon at the top of the project) and edit the name under **Info**."
              ]
            },
            "**The free plan has limits.** Posit Cloud counts how many hours your projects are open each month, and the free plan includes a limited number. A project you leave open but idle is put to sleep after about 15 minutes, and those idle minutes still count, so close the browser tab when you finish. The current limits are on **posit.cloud/plans**; they have changed over the years.",
            {
              warn:"With Posit Cloud, your files are stored on Posit’s servers. That is fine for practice data and open data. Don’t upload personal or confidential data, such as health records or people’s names and addresses, unless your organization has agreed it can go there. With R on your own computer, or in the Data Lab, the data stay on your device. Track 4, Unit 9 covers {{anonymisation|anonymizing data}}."
            },
            "Posit Cloud opens in a phone’s browser, but RStudio was designed for big screens and a keyboard, so it is cramped on a phone. A tablet with a keyboard works much better. For phone practice, the Data Lab is easier.",
            "You may meet two more places. On many Chromebooks you can turn on Linux and run R in the **Terminal** app; then R runs on the Chromebook itself (the Apply task shows how). Some universities and companies run **RStudio Server**: the RStudio window runs on their own computer (a server), and you sign in to it in a browser, much like Posit Cloud.",
            {
              key:"RStudio is a window around R. The console runs one line at a time and forgets; a script keeps every step so you can rerun it. Where R runs decides where your data go."
            }
          ]
        }
      ],
      try:[
        {
          id:"t3u7-l1-x3",
          type:"match",
          q:"Match each RStudio pane to its job.",
          pairs:[
            [
              "Console",
              "Runs commands as you type them and shows the results",
              "The console is R itself, waiting at the `>` prompt."
            ],
            ["Source", "Holds scripts you save and rerun", "The Source pane is the editor for `.R` files."],
            ["Environment", "Lists the objects you have created", "Each object you store appears here with a preview of its value."],
            [
              "Plots",
              "Shows the charts your code draws",
              "Charts appear in the bottom-right pane’s Plots tab, where you can also export them."
            ]
          ],
          after:0
        },
        {
          id:"t3u7-l1-x5",
          type:"order",
          q:"Put the steps for setting up R and RStudio on a computer in order.",
          items:[
            {t:"Download and install R from CRAN", why:"RStudio needs R to be there first, so R comes first."},
            {t:"Download and install RStudio Desktop from Posit", why:"Once R is installed, RStudio can find it."},
            {t:"Open RStudio (not R)", why:"RStudio starts R for you in the background, so this is the one to open from now on."},
            {t:"Check the console shows the R version, then type `2 + 3`", why:"The welcome message names the R version; a quick sum shows everything works."}
          ],
          after:0
        },
        {
          id:"t3u7-l1-x4",
          type:"mcq",
          q:"Kaito types `mean(c(4, 8, 6)` into RStudio’s console and presses Enter. Instead of an answer, the console shows `+`. What’s going on?",
          options:[
            {
              t:"R is waiting for the rest of the command",
              ok:true,
              why:"A parenthesis isn’t closed: there are two `(` but only one `)`. The `+` prompt means “carry on”. Type `)` and press Enter, or press Esc to cancel and retype."
            },
            {t:"R is adding the numbers together", why:"`+` here is a prompt, not the plus operator. R hasn’t run anything yet."},
            {t:"R has crashed and needs restarting before it can continue", why:"Nothing has gone wrong with R; it just needs a complete command."},
            {t:"The answer is positive", why:"R shows results after `[1]`. A `+` at the start of the line is a prompt."}
          ],
          after:1
        },
        {
          id:"t3u7-l6-x1",
          type:"mcq",
          q:"In the Data Lab, Amara runs these two lines:\n\n`city <- \"Lima`\n`city`\n\nWhat does she see?",
          options:[
            {
              t:"An error: unexpected INCOMPLETE_STRING",
              ok:true,
              why:"The text `\"Lima` has no closing quote, so R can’t read where the text ends. The Data Lab runs the whole box at once, so it reports the problem instead of waiting. Add `\"` after `Lima`."
            },
            {
              t:"A `+` sign, while R waits for the closing quote",
              why:"That happens in RStudio’s console, which runs one line at a time and can wait. The Data Lab runs the whole box, so it shows an error."
            },
            {t:"`[1] \"Lima\"`", why:"R doesn’t add the missing quote for you. Without it, R can’t tell where the text ends."},
            {t:"`[1] \"Lima` and then an error for line 2", why:"Nothing runs. R reads the whole box before it runs any line, and it can’t read this one."}
          ],
          after:1
        },
        {
          id:"t3u7-l6-x2",
          type:"number",
          q:"How many lines of output does this script print?\n\n`# Rent per day`\n`rent <- 900`\n`days <- 30`\n`rent / days`\n`per_week <- rent / days * 7`\n`per_week`",
          answer:2,
          tol:0,
          unit:"lines",
          why:"Notes print nothing, and lines that store a value with `<-` print nothing. Two lines print: `rent / days` (30) and `per_week` (210). So **2** lines.",
          wrongs:[
            {v:6, tol:0, why:"That counts every line. Notes and lines with `<-` print nothing."},
            {v:1, tol:0, why:"`rent / days` is a calculation on a line of its own, so it prints too, as well as `per_week`."},
            {v:3, tol:0, why:"The line `per_week <- rent / days * 7` stores a value and prints nothing. Only `rent / days` and `per_week` print."}
          ],
          after:2
        },
        {
          id:"t3u7-l1-x2",
          type:"sort",
          q:"Where does the R code actually run?",
          buckets:["On your own device", "On someone else’s computer (a server)"],
          items:[
            {t:"R and RStudio Desktop installed on a laptop", b:0, why:"Both programs are on the laptop, so the laptop does the work."},
            {t:"An RStudio project in Posit Cloud", b:1, why:"Your browser only shows the RStudio window; R runs on Posit’s servers."},
            {t:"A challenge in this app’s Data Lab", b:0, why:"webR runs R inside the browser on your device. No server runs your code."},
            {t:"R started by typing `R` in a Chromebook’s Linux Terminal", b:0, why:"The Linux development environment is on the Chromebook itself."},
            {t:"A university’s RStudio Server that you sign in to", b:1, why:"RStudio Server runs on the university’s computer; you see it in a browser."}
          ],
          after:4
        }
      ],
      apply:{
        intro:"Set up R on a computer if you have one. If you don’t, Posit Cloud works in a browser, and the Data Lab is enough for this whole unit.",
        tasks:[
          {
            t:"Install R and RStudio (needs a computer, about 30 minutes)",
            how:{
              win:[
                "These steps are the same on Windows 10 and Windows 11. Go to **cloud.r-project.org** (CRAN). Choose **Download R for Windows**, then **base**, then the download link for the current version.",
                "Open the downloaded `.exe` file and accept the default choices.",
                "Go to **posit.co/download/rstudio-desktop**. Check that your version of Windows is in the list of supported systems, then download RStudio Desktop for Windows. Open the installer and accept the defaults.",
                "Open **RStudio** from the Start menu. The first lines in the Console name your R version. Type `2 + 3` and press Enter. Expected: `[1] 5`.",
                "Choose **File → New File → R Script**, type the bus-fare script from Your turn 2, and save it as `bus.R`. Put the cursor on the first line and press [[kbd:Ctrl]] + [[kbd:Enter]] seven times, one line at a time. Expected in the Console: `[1] 27.5` and `[1] 118.25`."
              ],
              mac:[
                "Go to **cloud.r-project.org** (CRAN) and choose **Download R for macOS**.",
                "Pick the installer that matches your Mac: the **arm64** one for Apple silicon (M-series chips) or the **x86_64** one for Intel. To check, open the Apple menu → **About This Mac** and look for **Chip** or **Processor**. The CRAN page lists the macOS versions each installer needs.",
                "Open the `.pkg` file and follow the installer. Then go to **posit.co/download/rstudio-desktop**, download RStudio for macOS, open the `.dmg` and drag RStudio into **Applications**.",
                "Open **RStudio**. The Console names your R version. Type `2 + 3` and press Return. Expected: `[1] 5`.",
                "Choose **File → New File → R Script**, type the bus-fare script from Your turn 2, save it as `bus.R`, and run it line by line with [[kbd:Cmd]] + [[kbd:Return]]. Expected: `[1] 27.5` and `[1] 118.25`."
              ],
              chromeos:[
                "Turn on Linux: select the time at the bottom right, then **Settings → About ChromeOS → Developers**, and next to **Linux development environment** select **Set up**. On a school or work Chromebook this may be blocked; use Posit Cloud or the Data Lab instead.",
                "Open the **Terminal** app and type `sudo apt update`, then `sudo apt install r-base`. `sudo` runs a command with administrator rights, which installing software needs. Type `y` if asked.",
                "Type `R` to start R in the Terminal. Try `2 + 3`. To leave, type `q()` and answer `n` to “Save workspace image?”. This R comes from Debian and may be older than the newest one on CRAN; anything from R 4.1 onward works for this unit.",
                "RStudio Desktop also has a Linux installer at **posit.co/download/rstudio-desktop**, but it supports only some processors and Linux versions, so on many Chromebooks it won’t install. Then use R in the Terminal, Posit Cloud or the Data Lab."
              ],
              phone:[
                "There is no official R app for iPhone or Android, and you don’t need one: the **Data Lab** in this app runs R.",
                "iPhone and Android: to see RStudio, open **posit.cloud** in your browser and follow the next task. It works, but the window is cramped on a phone."
              ]
            },
            write:"Where I set up R… The version it showed… What `bus.R` printed…"
          },
          {
            t:"Make a Posit Cloud project (works on a phone, easier on a tablet or computer; about 15 minutes)",
            how:[
              "Go to **posit.cloud**, choose **Sign Up** and make a free account.",
              "Open **Your Workspace**, then **New Project → New RStudio Project**, and name it `r-basics` (gear icon → **Info**).",
              "In the Console, type `mean(c(4, 8, 6)` and press Enter. You should see `+`. Type `)` and press Enter. Expected: `[1] 6`.",
              "Find the Environment pane and the Files tab. When you finish, close the browser tab, because an open project uses your monthly hours."
            ],
            write:"What the `+` prompt looked like… Where the four panes were…"
          }
        ],
        proof:"R has answered `[1] 5` for you in RStudio, Posit Cloud or a Terminal, or you know why you are using the Data Lab instead. A script that you reran after changing one number."
      }
    },
    {
      id:"t3u7-l2",
      title:"Values, objects and types",
      minutes:85,
      hook:{
        q:"In R, you run `a <- 3`, then `b <- a * 2`, then `a <- 10`. What does `b` hold now?",
        options:["6", "20", "An error, because a changed", "The formula a * 2"],
        answer:0,
        reveal:"`b` holds **6**. When `b <- a * 2` ran, R worked out 3 × 2 and stored the number 6. Changing `a` later doesn’t touch `b`. That is different from a spreadsheet, where a formula updates itself. This lesson covers R as a calculator, objects (names for values) and the three kinds of value you will use most: numbers, text, and TRUE or FALSE."
      },
      goals:[
        "Use R as a calculator with `+ - * / ^` and parentheses, and predict the order R works things out in",
        "Store values in objects with `<-`, choose good names, and explain why objects don’t update themselves",
        "Tell numbers, text and TRUE/FALSE apart, check a type with `class()`, and turn text digits into a number with `as.numeric()`",
        "Ask yes/no questions with `==`, `!=`, `<`, `<=`, `>` and `>=`"
      ],
      read:[
        {book:"r4ds", where:"Chapter 2, “Workflow: basics” (sections “Coding basics”, “Comments” and “What’s in a name?”)"},
        {book:"dcss", where:"R for Social Scientists, “Introduction to R” (sections “Creating objects in R” and “Vectors and data types”)"}
      ],
      learn:[
        {
          h:"R as a calculator",
          body:[
            {lead:"The quickest way to get comfortable with R is to give it some sums."},
            "**Time for this lesson:** about 15 minutes of reading and about 70 minutes of practice. The practice includes four Your turn tasks, one Lab challenge, the Try questions, the check questions and the Apply tasks (about 20 minutes). Everything **works on a phone**, in the R scratchpad.",
            {code:"12.5 * 4\n(59 + 73 + 2) / 3\n2 ^ 10\n2 + 3 * 4\n(2 + 3) * 4", lang:"r", label:"R as a calculator"},
            {ex:"[1] 50\n[1] 44.66667\n[1] 1024\n[1] 14\n[1] 20", label:"Output", mono:true},
            {
              table:[
                ["Symbol", "Means", "Example → result"],
                ["`+` `-`", "Add, subtract", "`7 - 2` → 5"],
                ["`*` `/`", "Multiply, divide", "`10 / 4` → 2.5"],
                ["`^`", "Power", "`2 ^ 3` → 8"],
                ["`( )`", "Work this part out first", "`(2 + 3) * 4` → 20"]
              ]
            },
            "These symbols are called **operators**. R uses the usual **order of operations**: parentheses first, then powers, then `*` and `/`, then `+` and `-`. So `2 + 3 * 4` is 2 + 12 = 14, but `(2 + 3) * 4` is 5 × 4 = 20. When you are not sure, add parentheses. Extra parentheses never hurt.",
            "Two habits from Unit 6 still apply. R always writes decimals with a **period** (`12.5`), whatever your phone’s language settings. And you type big numbers **without commas** (`1500`, not `1,500`), because in R a comma separates things.",
            "R **shows** about 7 digits (`44.66667`) but **keeps** many more, so later calculations stay accurate.",
            {h:"Your turn 1 · works on a phone · about 5 minutes"},
            "In the R scratchpad, delete the box. Before you run these lines, work out each answer in your head or on paper. Then type them and press **▶ Run**.",
            {lab:"dl-scratch", t:"Open the R scratchpad, a blank page for your own R code (works on a phone). To come back, use your browser’s Back button."},
            {code:"100 - 20 * 3\n(100 - 20) * 3\n250 / 8", lang:"r", label:"Type this"},
            {ex:"[1] 40\n[1] 240\n[1] 31.25", label:"Expected output", mono:true},
            "If your first answer was 240, you worked from left to right. R multiplies first: 20 × 3 = 60, then 100 − 60 = 40."
          ]
        },
        {
          h:"Objects: giving a value a name",
          body:[
            "You stored values in Unit 6 with the arrow `<-`. Here is the full picture. A stored value with a name is an **[[r-object|object]]**, and `<-` is the **[[assignment-r|assignment]]** operator. Read `price <- 12.5` as “price **gets** 12.5”.",
            {code:"price <- 12.5\nqty <- 4\ntotal <- price * qty\ntotal", lang:"r", label:"Store, then use"},
            {ex:"[1] 50", label:"Output", mono:true},
            {
              ol:[
                "`price <- 12.5` stores 12.5 under the name `price`. Storing prints nothing.",
                "`qty <- 4` stores 4 under the name `qty`.",
                "`total <- price * qty` works out the right side first (12.5 × 4 = 50), then stores the **number** 50 under `total`.",
                "`total` on a line of its own prints the stored value."
              ]
            },
            {
              fig:"<svg viewBox=\"0 0 340 300\"><defs><marker id=\"t3u7a2\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0,0 L10,5 L0,10 z\"/></marker></defs><text x=\"10\" y=\"20\">An object is a name attached to a value</text><rect class=\"d-gold\" x=\"20\" y=\"36\" width=\"96\" height=\"40\" rx=\"20\" stroke-width=\"2\"/><text class=\"mono\" x=\"68\" y=\"61\" text-anchor=\"middle\">price</text><rect class=\"d-lup\" x=\"200\" y=\"36\" width=\"110\" height=\"40\" rx=\"6\" stroke-width=\"2\"/><text class=\"mono\" x=\"255\" y=\"61\" text-anchor=\"middle\">12.5</text><path class=\"d-ink\" d=\"M118,56 L196,56\" stroke-width=\"2\" marker-end=\"url(#t3u7a2)\"/><rect class=\"d-gold\" x=\"20\" y=\"90\" width=\"96\" height=\"40\" rx=\"20\" stroke-width=\"2\"/><text class=\"mono\" x=\"68\" y=\"115\" text-anchor=\"middle\">qty</text><rect class=\"d-lup\" x=\"200\" y=\"90\" width=\"110\" height=\"40\" rx=\"6\" stroke-width=\"2\"/><text class=\"mono\" x=\"255\" y=\"115\" text-anchor=\"middle\">4</text><path class=\"d-ink\" d=\"M118,110 L196,110\" stroke-width=\"2\" marker-end=\"url(#t3u7a2)\"/><rect class=\"d-gold\" x=\"20\" y=\"144\" width=\"96\" height=\"40\" rx=\"20\" stroke-width=\"2\"/><text class=\"mono\" x=\"68\" y=\"169\" text-anchor=\"middle\">total</text><rect class=\"d-lup\" x=\"200\" y=\"144\" width=\"110\" height=\"40\" rx=\"6\" stroke-width=\"2\"/><text class=\"mono\" x=\"255\" y=\"169\" text-anchor=\"middle\">50</text><path class=\"d-ink\" d=\"M118,164 L196,164\" stroke-width=\"2\" marker-end=\"url(#t3u7a2)\"/><text class=\"s\" x=\"10\" y=\"212\">total holds the number 50, not the recipe</text><text class=\"s\" x=\"10\" y=\"230\">“price × qty”. Change qty to 6 and total</text><text class=\"s\" x=\"10\" y=\"248\">stays 50 until you run</text><text class=\"mono\" x=\"10\" y=\"272\">total &lt;- price * qty</text><text class=\"s\" x=\"10\" y=\"292\">again (then it becomes 75).</text></svg>",
              alt:"Three name tags, price, qty and total, each with an arrow to a value box: 12.5, 4 and 50. A note says total holds the number 50, not the recipe price times qty; changing qty to 6 leaves total at 50 until total <- price * qty is run again, making it 75.",
              cap:"Objects store values, not formulas."
            },
            "The last step in the picture surprises spreadsheet users. A spreadsheet formula updates when its inputs change. An R object doesn’t:",
            {code:"qty <- 6\ntotal\ntotal <- price * qty\ntotal", lang:"r", label:"Change qty, then look at total"},
            {ex:"[1] 50\n[1] 75", label:"Output (after the four lines above)", mono:true},
            "`total` stays 50 until you run `total <- price * qty` again. Then it becomes 12.5 × 6 = 75.",
            "**Naming rules.** A name starts with a letter and can contain letters, digits, `_` and `.`. No spaces. Capitals count: `total`, `Total` and `TOTAL` are three different names. R for Data Science recommends **[[snake-case|snake_case]]**: lowercase words joined by `_`, like `price_per_kg`. Pick names that say what is inside: `avg_score` is clearer than `x2`.",
            "**Overwriting is silent.** If you store a new value under a name that already exists, the old value is replaced, without a warning.",
            {
              tip:"You will also see `=` used to store a value (`price = 12.5`). It works, but most R guides use `<-` and keep `=` for naming the parts of a function, which Lesson 4 shows. This unit does the same."
            },
            {h:"Your turn 2 · works on a phone · about 8 minutes"},
            "Predict first, then run. Type these four lines in the scratchpad. Before you press ▶ Run, write down what you think the last line prints.",
            {code:"rate <- 20\npay <- rate * 3\nrate <- 25\npay", lang:"r", label:"Type this"},
            "The answer is at the start of the next section. The Lab challenge below uses exactly this idea. You met it in Unit 6 and in Lesson 1; if you solved it there, you can skip it now.",
            {lab:"dl-r-calc", t:"Challenge: Store and calculate. Store a price, a quantity and their product, then print it (works on a phone)"}
          ]
        },
        {
          h:"Three types of value",
          body:[
            "**Answer to Your turn 2.** The output is `[1] 60`. `pay` stored the number 60 when its line ran. Changing `rate` to 25 afterward doesn’t change `pay`. To update it, run `pay <- rate * 3` again (then it is 75).",
            "Every value in R has a **type**. Three matter most at the start. The function `class()` tells you which one you have:",
            {
              table:[
                ["Type (what `class()` says)", "Looks like", "Used for"],
                ["`\"numeric\"`", "`12.5`, `4`, `-3`", "Measurements, counts, money"],
                ["`\"character\"`", "`\"Rain\"`, `\"12.5\"`", "Text: names, categories, codes"],
                ["`\"logical\"`", "`TRUE`, `FALSE`", "Answers to yes/no questions"]
              ]
            },
            "Text always goes in quotes, double `\"…\"` or single `'…'`. The quotes matter: `12.5` is a number, but `\"12.5\"` is text that happens to contain digits, and you can’t do math with text.",
            {code:"class(12.5)\nclass(\"12.5\")\nclass(TRUE)\n\"12.5\" * 4", lang:"r", label:"Checking types"},
            {ex:"[1] \"numeric\"\n[1] \"character\"\n[1] \"logical\"\nError: non-numeric argument to binary operator", label:"Output", mono:true},
            "The error message means “one side of `*` isn’t a number”. (A **binary operator** is a symbol with a value on each side, like `*` or `+`.) To turn text digits into a number, use `as.numeric()`: `as.numeric(\"12.5\")` gives the number 12.5. Lesson 5 explains error messages in detail.",
            "TRUE and FALSE are written in capitals and without quotes. `\"TRUE\"` in quotes is just four letters of text.",
            "In Unit 6 you made vectors (rows of values) with `c()`. A vector holds **one type**. If you mix types, R changes everything to the most flexible one, which is text: `c(1, \"two\", 3)` becomes `\"1\" \"two\" \"3\"`. That is why one stray word in a column of numbers can turn the whole column into text.",
            {h:"Your turn 3 · works on a phone · about 6 minutes"},
            "Type and run these four lines. Before each one, say which type you expect.",
            {code:"class(42)\nclass(\"42\")\nclass(FALSE)\nas.numeric(\"12.5\") * 4", lang:"r", label:"Type this"},
            {ex:"[1] \"numeric\"\n[1] \"character\"\n[1] \"logical\"\n[1] 50", label:"Expected output", mono:true},
            "The last line works because `as.numeric()` turned the text into a number before the multiplication."
          ]
        },
        {
          h:"Yes/no questions: comparisons",
          body:[
            "Logical values come from questions. `5 > 3` asks “is 5 greater than 3?”, and R answers `TRUE`. These symbols are **comparison operators**:",
            {
              table:[
                ["Write", "Asks", "Example → result"],
                ["`==`", "Is it equal to?", "`5 == 5` → TRUE"],
                ["`!=`", "Is it different from?", "`5 != 5` → FALSE"],
                ["`<`  `<=`", "Less than? Less than or equal?", "`4 <= 4` → TRUE"],
                ["`>`  `>=`", "Greater than? Greater than or equal?", "`4 >= 4.5` → FALSE"]
              ]
            },
            "Use **two** equals signs, `==`, to ask “is it equal?”, as you did in Unit 6 to count heads. A single `=` stores a value or names an argument; it doesn’t compare. The `==` key is in the Data Lab’s key row. For `!`, `<`, `>` and `=`, use your phone’s symbol keyboard (on many Android keyboards, tap **?123**, then **=\\<** for the second page of symbols; on an iPhone, tap **123**, then **#+=** for `<`, `>` and `=`).",
            "Text comparisons are exact, and capitals count: `\"Rain\" == \"rain\"` is FALSE.",
            {code:"temp <- 21\ntemp > 25\ntemp <= 21\nday <- \"Sunday\"\nday == \"sunday\"\nday != \"Monday\"", lang:"r", label:"Comparisons"},
            {ex:"[1] FALSE\n[1] TRUE\n[1] FALSE\n[1] TRUE", label:"Output", mono:true},
            {
              ol:[
                "21 isn’t greater than 25: FALSE.",
                "21 is less than or equal to 21: TRUE. With `<` instead, it would be FALSE.",
                "`\"Sunday\"` and `\"sunday\"` differ in one capital letter, so they aren’t equal: FALSE.",
                "`\"Sunday\"` is different from `\"Monday\"`: TRUE."
              ]
            },
            "One more fact from Unit 6: in arithmetic, R counts TRUE as 1 and FALSE as 0. Lesson 4 uses that to count with vectors.",
            {h:"Your turn 4 · works on a phone · about 6 minutes"},
            "Store your own age (or any number) as `age`, and a city name as `city`. Then write three questions about them and run all five lines. For example:",
            {code:"age <- 34\ncity <- \"Osaka\"\nage >= 18\nage == 40\ncity == \"osaka\"", lang:"r", label:"An example to adapt"},
            {ex:"[1] TRUE\n[1] FALSE\n[1] FALSE", label:"Output for this example", mono:true},
            "Check each answer against what you expected. The last one is FALSE because of the capital O.",
            {
              key:"`<-` stores a value, not a formula. Every value has a type: numeric, character (text, in quotes) or logical (TRUE/FALSE). `==` asks “is it equal?”; `=` doesn’t."
            }
          ]
        }
      ],
      try:[
        {
          id:"t3u7-l2-x1",
          type:"number",
          q:"What does R give for `2 + 3 * 4 ^ 2`?",
          answer:50,
          tol:0,
          unit:"",
          why:"Powers first: 4 ^ 2 = 16. Then multiplication: 3 × 16 = 48. Then addition: 2 + 48 = 50.",
          wrongs:[
            {v:400, tol:0, why:"That works left to right ((2 + 3) × 4 = 20, then 20² = 400). R, like math, does powers, then multiplication, then addition."},
            {v:196, tol:0, why:"That does the multiplication before the power ((2 + 3 × 4)² = 14²). Powers come first."},
            {v:146, tol:0, why:"That squares 3 × 4 = 12 to get 144 and adds 2. The power applies only to the 4 next to it."}
          ],
          hint2:"Do `4 ^ 2` first.",
          after:0
        },
        {
          id:"t3u7-l2-x2",
          type:"mcq",
          q:"Amara runs `rate <- 20`, then `pay <- rate * 3`, then `rate <- 25`. What does `pay` hold now?",
          options:[
            {t:"60", ok:true, why:"`pay` stored the number 60 when its line ran. Changing `rate` afterwards doesn’t change `pay` until `pay <- rate * 3` runs again."},
            {t:"75", why:"That’s what a spreadsheet formula would show, because formulas update. An R object holds a value, not a formula."},
            {t:"An error, because `rate` changed", why:"Reassigning an object is allowed and silent; nothing breaks."},
            {t:"`rate * 3`", why:"R works out the right-hand side before storing it, so `pay` holds a number, not the expression."}
          ],
          after:1
        },
        {
          id:"t3u7-l2-x8",
          type:"explain",
          q:"In R, a learner runs `price <- 12.5`, `qty <- 4` and `total <- price * qty`, then `qty <- 6`, and is surprised that `total` still prints 50. Explain why, and how this differs from a spreadsheet.",
          model:"The arrow stores a value, not a formula. When `total <- price * qty` ran, R worked out 12.5 × 4 = 50 and stored the number 50 under the name `total`. Changing `qty` later doesn’t touch `total`, because `total` doesn’t remember how it was made. In a spreadsheet, a formula cell recalculates whenever its inputs change. In R you have to run `total <- price * qty` again, which gives 75.",
          points:[
            "Says `<-` stores the result (a value), not the calculation",
            "Explains that changing `qty` doesn’t update `total`",
            "Contrasts this with spreadsheet formulas that recalculate",
            "Says to rerun the assignment to update it (giving 75)"
          ],
          after:2
        },
        {
          id:"t3u7-l2-x3",
          type:"sort",
          q:"What type would each value be in R?",
          buckets:["numeric", "character (text)", "logical"],
          items:[
            {t:"`42.5`", b:0, why:"A number without quotes is numeric."},
            {t:"`\"42.5\"`", b:1, why:"Quotes make it text, even though it’s made of digits."},
            {t:"`TRUE`", b:2, why:"TRUE and FALSE, without quotes, are logical values."},
            {t:"`\"TRUE\"`", b:1, why:"In quotes, TRUE is just four letters of text."},
            {t:"`7 > 3`", b:2, why:"A comparison answers a yes/no question, so the result is logical (TRUE)."},
            {t:"`c(1, \"two\", 3)`", b:1, why:"A vector holds one type; mixing in text turns every value into text."}
          ],
          after:3
        },
        {
          id:"t3u7-l2-x9",
          type:"mcq",
          q:"`color <- \"Blue\"`. Which line gives `TRUE`?",
          options:[
            {t:"`color == \"Blue\"`", ok:true, why:"Two equals signs ask “is it equal?”, and the text matches exactly, capital B included."},
            {t:"`color == Blue`", why:"Without quotes, R looks for an object called `Blue` and stops: object 'Blue' not found. Text goes in quotes."},
            {t:"`color = \"Blue\"`", why:"A single `=` stores a value; it doesn’t ask a question. This line prints nothing."},
            {t:"`color != \"Blue\"`", why:"`!=` asks “is it different?”. The values are the same, so this is FALSE."}
          ],
          after:3
        }
      ],
      apply:{
        intro:"Two small programs in the R scratchpad. Both **work on a phone**.",
        tasks:[
          {
            t:"A shopping trip with objects (works on a phone, about 10 minutes)",
            how:[
              "Store three prices you know, with good snake_case names, for example `bread_price <- 3.2`.",
              "Store how many of each you buy, then store the total in `total` and print it.",
              "Change one quantity and print `total` again without rerunning its line. It should not change. Then rerun the `total <-` line and print it again.",
              "Write one sentence about why the first `total` didn’t change."
            ],
            write:"My script… The total before and after rerunning… My sentence…"
          },
          {
            t:"Types and comparisons (works on a phone, about 10 minutes)",
            how:[
              "Run `class()` on a number, on text in quotes, and on TRUE.",
              "Run `\"7\" * 2`. Read the error. Then fix it with `as.numeric(\"7\") * 2` (expected: `[1] 14`).",
              "Write two comparisons that give TRUE and two that give FALSE, using at least three different operators from the table."
            ],
            write:"The error message… My four comparisons and their answers…"
          }
        ],
        proof:"A short script where an object didn’t update until you reran its line. The types of three values, and four comparisons with their TRUE/FALSE answers."
      }
    },
    {
      id:"t3u7-l7",
      title:"Vectors and functions",
      minutes:95,
      hook:{
        q:"In R, you type `x <- c(2, 4, 6)` and then `x * 10`. What does R show?",
        options:["[1] 60", "[1] 20 40 60", "An error: you can’t multiply a vector", "[1] 2 4 6 10"],
        answer:1,
        reveal:"R shows `[1] 20 40 60`. You met this in Unit 6: arithmetic on a vector happens to every value at once. You don’t have to tell R to go through the values one by one. In a spreadsheet you would fill a formula down a column; in R one short line does it. This lesson builds on that: picking values out of a vector, calling functions with named arguments, and dealing with missing values."
      },
      goals:[
        "Build a vector with `c()`, and do arithmetic on every value at once",
        "Pick values with `[ ]` by position, by leaving one out, and with a TRUE/FALSE question",
        "Call functions such as `round()`, `mean()` and `median()` with arguments given by position or by name",
        "Explain what `NA` is, and use `na.rm = TRUE` and `is.na()` when values are missing"
      ],
      read:[
        {book:"r4ds", where:"Chapter 2, “Workflow: basics” (section “Calling functions”)"},
        {book:"dcss", where:"R for Social Scientists, “Introduction to R” (sections “Subsetting vectors” and “Missing data”)"}
      ],
      learn:[
        {
          h:"Vectors: many values in one object",
          body:[
            {lead:"A vector is an ordered row of values of one type, and it is R’s basic building block."},
            "**Time for this lesson:** about 15 minutes of reading and about 80 minutes of practice. The practice includes four Your turn tasks, one Lab challenge, the Try questions, the check questions and the Apply tasks (about 20 minutes). Everything **works on a phone**.",
            "You made **[[r-vector|vectors]]** with `c()` in Unit 6 (`c` stands for “combine”). Each value in a vector is called an **element**. Here are Mei’s step counts for one week, stored as one object:",
            {code:"steps <- c(4200, 8100, 6550, 12030, 3900, 7400, 9800)\nlength(steps)\nsteps / 1000\nmean(steps)", lang:"r", label:"A week of steps"},
            {ex:"[1] 7\n[1]  4.20  8.10  6.55 12.03  3.90  7.40  9.80\n[1] 7425.714", label:"Output", mono:true},
            {
              ol:[
                "The first line stores seven numbers under the name `steps`. Nothing prints.",
                "`length(steps)` counts the elements: 7.",
                "`steps / 1000` divides **every** element by 1000. This is called **vectorized** arithmetic: R works element by element.",
                "`mean(steps)` takes the whole vector and gives one answer, the average."
              ]
            },
            "Remember from Lesson 3: a vector holds **one type**. A vector of numbers can’t also hold a word; if you add one, everything becomes text.",
            {h:"Your turn 1 · works on a phone · about 6 minutes"},
            "Five daily temperatures in °C. Convert all of them to °F in one line (°F = °C × 9 ÷ 5 + 32). In the scratchpad, type:",
            {lab:"dl-scratch", t:"Open the R scratchpad, a blank page for your own R code (works on a phone). To come back, use your browser’s Back button."},
            {code:"temps <- c(18, 21, 25, 19, 16)\ntemps * 9 / 5 + 32\nlength(temps)", lang:"r", label:"Type this"},
            {ex:"[1] 64.4 69.8 77.0 66.2 60.8\n[1] 5", label:"Expected output", mono:true},
            "R printed `77.0` with a zero so that all five values line up with one decimal place."
          ]
        },
        {
          h:"Picking values with square brackets",
          body:[
            "Square brackets `[ ]` after a vector’s name pick some of its elements. You did this in Unit 6 with `flips[1:10]`. The number inside is a **position** (also called an **index**). Positions in R start at **1**, not 0.",
            {code:"steps[1]\nsteps[c(1, 7)]\nsteps[-1]\nsteps > 7000\nsteps[steps > 7000]\nsum(steps > 7000)", lang:"r", label:"Picking from steps"},
            {
              ex:"[1] 4200\n[1] 4200 9800\n[1]  8100  6550 12030  3900  7400  9800\n[1] FALSE  TRUE FALSE  TRUE FALSE  TRUE  TRUE\n[1]  8100 12030  7400  9800\n[1] 4",
              label:"Output",
              mono:true
            },
            {
              table:[
                ["You write", "You get"],
                ["`steps[1]`", "The first element"],
                ["`steps[c(1, 7)]`", "Elements 1 and 7"],
                ["`steps[-1]`", "Everything **except** element 1"],
                ["`steps[steps > 7000]`", "Only the elements where the question is TRUE"]
              ]
            },
            "The last two lines do something new. `steps > 7000` asks the question of every element and gives seven TRUE/FALSE answers. Put those answers inside the brackets, and R keeps the elements marked TRUE and drops the ones marked FALSE.",
            {
              fig:"<svg viewBox=\"0 0 340 300\"><text x=\"10\" y=\"20\">steps &gt; 7000 asks a question of every value</text><text class=\"s\" x=\"10\" y=\"44\">position</text><text class=\"s\" x=\"10\" y=\"78\">steps</text><text class=\"s\" x=\"10\" y=\"132\">&gt; 7000?</text><text class=\"s\" x=\"10\" y=\"186\">kept by</text><text class=\"s\" x=\"10\" y=\"202\">steps[…]</text><g class=\"mono\"><text class=\"s\" x=\"104\" y=\"44\" text-anchor=\"middle\">1</text><text class=\"s\" x=\"137\" y=\"44\" text-anchor=\"middle\">2</text><text class=\"s\" x=\"170\" y=\"44\" text-anchor=\"middle\">3</text><text class=\"s\" x=\"203\" y=\"44\" text-anchor=\"middle\">4</text><text class=\"s\" x=\"236\" y=\"44\" text-anchor=\"middle\">5</text><text class=\"s\" x=\"269\" y=\"44\" text-anchor=\"middle\">6</text><text class=\"s\" x=\"302\" y=\"44\" text-anchor=\"middle\">7</text></g><rect class=\"d-panel\" x=\"88\" y=\"56\" width=\"32\" height=\"34\" stroke-width=\"1.5\"/><rect class=\"d-panel\" x=\"121\" y=\"56\" width=\"32\" height=\"34\" stroke-width=\"1.5\"/><rect class=\"d-panel\" x=\"154\" y=\"56\" width=\"32\" height=\"34\" stroke-width=\"1.5\"/><rect class=\"d-panel\" x=\"187\" y=\"56\" width=\"32\" height=\"34\" stroke-width=\"1.5\"/><rect class=\"d-panel\" x=\"220\" y=\"56\" width=\"32\" height=\"34\" stroke-width=\"1.5\"/><rect class=\"d-panel\" x=\"253\" y=\"56\" width=\"32\" height=\"34\" stroke-width=\"1.5\"/><rect class=\"d-panel\" x=\"286\" y=\"56\" width=\"32\" height=\"34\" stroke-width=\"1.5\"/><text class=\"s\" x=\"104\" y=\"78\" text-anchor=\"middle\">4.2k</text><text class=\"s\" x=\"137\" y=\"78\" text-anchor=\"middle\">8.1k</text><text class=\"s\" x=\"170\" y=\"78\" text-anchor=\"middle\">6.6k</text><text class=\"s\" x=\"203\" y=\"78\" text-anchor=\"middle\">12k</text><text class=\"s\" x=\"236\" y=\"78\" text-anchor=\"middle\">3.9k</text><text class=\"s\" x=\"269\" y=\"78\" text-anchor=\"middle\">7.4k</text><text class=\"s\" x=\"302\" y=\"78\" text-anchor=\"middle\">9.8k</text><rect class=\"d-rose\" x=\"88\" y=\"110\" width=\"32\" height=\"34\" stroke-width=\"1.5\"/><rect class=\"d-sage\" x=\"121\" y=\"110\" width=\"32\" height=\"34\" stroke-width=\"1.5\"/><rect class=\"d-rose\" x=\"154\" y=\"110\" width=\"32\" height=\"34\" stroke-width=\"1.5\"/><rect class=\"d-sage\" x=\"187\" y=\"110\" width=\"32\" height=\"34\" stroke-width=\"1.5\"/><rect class=\"d-rose\" x=\"220\" y=\"110\" width=\"32\" height=\"34\" stroke-width=\"1.5\"/><rect class=\"d-sage\" x=\"253\" y=\"110\" width=\"32\" height=\"34\" stroke-width=\"1.5\"/><rect class=\"d-sage\" x=\"286\" y=\"110\" width=\"32\" height=\"34\" stroke-width=\"1.5\"/><text x=\"104\" y=\"132\" text-anchor=\"middle\">F</text><text x=\"137\" y=\"132\" text-anchor=\"middle\">T</text><text x=\"170\" y=\"132\" text-anchor=\"middle\">F</text><text x=\"203\" y=\"132\" text-anchor=\"middle\">T</text><text x=\"236\" y=\"132\" text-anchor=\"middle\">F</text><text x=\"269\" y=\"132\" text-anchor=\"middle\">T</text><text x=\"302\" y=\"132\" text-anchor=\"middle\">T</text><rect class=\"d-sage\" x=\"121\" y=\"174\" width=\"32\" height=\"34\" stroke-width=\"1.5\"/><rect class=\"d-sage\" x=\"187\" y=\"174\" width=\"32\" height=\"34\" stroke-width=\"1.5\"/><rect class=\"d-sage\" x=\"253\" y=\"174\" width=\"32\" height=\"34\" stroke-width=\"1.5\"/><rect class=\"d-sage\" x=\"286\" y=\"174\" width=\"32\" height=\"34\" stroke-width=\"1.5\"/><text class=\"s\" x=\"137\" y=\"196\" text-anchor=\"middle\">8.1k</text><text class=\"s\" x=\"203\" y=\"196\" text-anchor=\"middle\">12k</text><text class=\"s\" x=\"269\" y=\"196\" text-anchor=\"middle\">7.4k</text><text class=\"s\" x=\"302\" y=\"196\" text-anchor=\"middle\">9.8k</text><text class=\"s\" x=\"10\" y=\"240\">TRUE keeps a value, FALSE drops it.</text><text class=\"s\" x=\"10\" y=\"258\">sum() counts the TRUEs (TRUE = 1, FALSE = 0),</text><text class=\"s\" x=\"10\" y=\"276\">so sum(steps &gt; 7000) is 4.</text></svg>",
              alt:"A row of seven step counts numbered 1 to 7. Below, the question greater than 7000 gives F, T, F, T, F, T, T. Below that, only the four values marked T are kept: 8.1k, 12k, 7.4k and 9.8k. A note says TRUE keeps, FALSE drops, and sum counts the TRUEs, giving 4.",
              cap:"A TRUE/FALSE vector inside [ ] keeps the TRUE positions."
            },
            "`sum(steps > 7000)` counts the days over 7,000, because TRUE counts as 1 and FALSE as 0 (Unit 6 used the same trick with `mean()` to get a share).",
            {h:"Your turn 2 · works on a phone · about 8 minutes"},
            "Keep the `temps` line from Your turn 1, delete the rest, and add four lines:",
            {code:"temps <- c(18, 21, 25, 19, 16)\ntemps[3]\ntemps[temps > 18]\nsum(temps > 18)\nmean(temps > 18)", lang:"r", label:"Type this"},
            {ex:"[1] 25\n[1] 21 25 19\n[1] 3\n[1] 0.6", label:"Expected output", mono:true},
            "Three of the five days were warmer than 18 °C, a share of 3 ÷ 5 = 0.6. Now change `> 18` to `>= 18` in the last three lines and predict the new answers before you run. (18 itself now counts, so you get four values, 4 and 0.8.)"
          ]
        },
        {
          h:"Functions: name, parentheses, arguments",
          body:[
            "You have already used several **[[r-function|functions]]**: `c()`, `mean()`, `length()`, `class()`. A function is a named action. Every call has the same shape: the function’s name, then parentheses, and inside them the **arguments**, the values you give it to work on, separated by commas.",
            {code:"round(7425.714)\nround(7425.714, 1)\nround(x = 3.14159, digits = 2)\nround(digits = 2, x = 3.14159)", lang:"r", label:"One function, four calls"},
            {ex:"[1] 7426\n[1] 7425.7\n[1] 3.14\n[1] 3.14", label:"Output", mono:true},
            {
              ol:[
                "`round()` has two arguments: `x`, the number, and `digits`, how many decimal places to keep. `digits` has a **default** of 0, used when you leave it out. So the first call rounds to a whole number.",
                "Here the arguments are given **by position**: the first is `x`, the second is `digits`.",
                "Here they are given **by name**, with `=`. This is the job of the single `=` in R: naming an argument.",
                "With names, the order doesn’t matter. Named arguments also make code easier to read, so name anything after the first one or two."
              ]
            },
            "You can put one call inside another. R works from the inside out: `round(mean(steps))` first takes the mean (7425.714), then rounds it (7426).",
            {
              table:[
                ["Function", "Gives", "For Mei’s steps"],
                ["`sum()`", "The total", "51980"],
                ["`mean()`", "The average", "7425.714"],
                ["`median()`", "The middle value", "7400"],
                ["`min()` / `max()`", "Smallest / largest", "3900 / 12030"],
                ["`length()`", "How many values", "7"]
              ]
            },
            "On a computer, `?round` (or `help(round)`) opens the function’s help page in RStudio’s Help tab. It lists every argument and its default, and ends with examples. Help pages don’t open in the Data Lab; Lesson 5 shows other ways to get help.",
            {h:"Your turn 3 · works on a phone · about 8 minutes"},
            "With the same `temps`, type and run:",
            {code:"temps <- c(18, 21, 25, 19, 16)\nmean(temps)\nround(mean(temps / 3), digits = 1)\nmax(temps) - min(temps)", lang:"r", label:"Type this"},
            {ex:"[1] 19.8\n[1] 6.6\n[1] 9", label:"Expected output", mono:true},
            "The second line works from the inside out: divide every temperature by 3, take the mean (6.6), then round to 1 decimal. The last line is the range: the warmest day minus the coldest. Now solve the Lab challenge, which asks for a mean, a median and a length:",
            {lab:"dl-r-vector", t:"Challenge: A vector of scores. Store the mean, the median and the number of scores (works on a phone)"}
          ]
        },
        {
          h:"Missing values: NA and na.rm",
          body:[
            "Real data have gaps. R marks a missing value with **`NA`** (“not available”), written in capitals and without quotes. If any value is `NA`, most summaries answer `NA`, because R can’t know the total of something it can’t see. Tell the function to leave missing values out with the argument `na.rm = TRUE` (read it as “NA remove: yes”):",
            {code:"temps <- c(18.5, 21.0, NA, 19.5)\nmean(temps)\nmean(temps, na.rm = TRUE)\nis.na(temps)\nsum(is.na(temps))", lang:"r", label:"A missing reading"},
            {ex:"[1] NA\n[1] 19.66667\n[1] FALSE FALSE  TRUE FALSE\n[1] 1", label:"Output", mono:true},
            {
              ol:[
                "The vector has four elements; the third is missing.",
                "`mean(temps)` is NA: one value is unknown, so the mean is unknown.",
                "With `na.rm = TRUE`, R averages the three known values: (18.5 + 21 + 19.5) ÷ 3 = 19.67.",
                "`is.na()` asks “is this missing?” of every element.",
                "`sum(is.na(temps))` counts the missing values: 1. Report that number whenever you leave values out."
              ]
            },
            {
              warn:"Don’t replace a missing value with 0 to make the NA go away. A 0 claims the value was zero, which changes the mean. Leave it out with `na.rm = TRUE`, and say how many were missing."
            },
            {h:"Your turn 4 · works on a phone · about 6 minutes"},
            "Sione recorded rainfall (mm) for five days, but day 3 is missing. Type and run:",
            {code:"rain <- c(4, 0, NA, 12, 6)\nsum(rain)\nsum(rain, na.rm = TRUE)\nmean(rain, na.rm = TRUE)\nsum(is.na(rain))", lang:"r", label:"Type this"},
            {ex:"[1] NA\n[1] 22\n[1] 5.5\n[1] 1", label:"Expected output", mono:true},
            "A good report says: “22 mm over the 4 days that were recorded (mean 5.5 mm); 1 day is missing.”",
            {
              key:"A vector is a row of values of one type; arithmetic works on every element. `[ ]` picks elements by position or by a TRUE/FALSE question. A function takes arguments in parentheses, by position or by name. `NA` means missing: use `na.rm = TRUE`, and report how many."
            }
          ]
        }
      ],
      try:[
        {
          id:"t3u7-l2-x5",
          type:"match",
          q:"Match each line of R to what it gives, for `v <- c(10, 20, 30, 40)`.",
          pairs:[
            ["`v[2]`", "20", "Positions start at 1, so position 2 is 20."],
            ["`v[-2]`", "10 30 40", "A negative position drops that element."],
            ["`length(v)`", "4", "There are four values."],
            ["`v * 2`", "20 40 60 80", "Arithmetic is applied to every element."],
            ["`sum(v >= 30)`", "2", "30 and 40 pass the test, and sum() counts the TRUEs."]
          ],
          after:1
        },
        {
          id:"t3u7-l2-x4",
          type:"mcq",
          q:"`prices <- c(3.5, 2.0, 4.25, 1.75)`. What does `prices[prices > 2]` give?",
          options:[
            {
              t:"[1] 3.50 4.25",
              ok:true,
              why:"`prices > 2` is TRUE, FALSE, TRUE, FALSE. Inside `[ ]` the TRUE positions are kept: 3.5 and 4.25. (2.0 isn’t greater than 2.)"
            },
            {t:"[1] 3.50 2.00 4.25", why:"2.0 isn’t *greater than* 2; that would need `>=`."},
            {t:"[1] TRUE FALSE TRUE FALSE", why:"That’s `prices > 2` on its own. Putting it inside `prices[ ]` uses those answers to pick the values."},
            {t:"[1] 2", why:"That’s `sum(prices > 2)`, the count of TRUEs, not the values themselves."}
          ],
          after:1
        },
        {
          id:"t3u7-l7-x1",
          type:"number",
          q:"What does R print for this line? Work it out first, then check in the scratchpad.\n\n`round(mean(c(3, 4, 4)), digits = 1)`",
          answer:3.7,
          tol:0.001,
          unit:"",
          why:"Inside first: the mean of 3, 4 and 4 is 11 ÷ 3 = 3.666…. Then `round(…, digits = 1)` keeps one decimal place: **3.7**.",
          wrongs:[
            {v:3.6, tol:0.001, why:"That cuts off the extra digits instead of rounding. 3.666… rounds up to 3.7."},
            {v:4, tol:0.001, why:"That rounds to a whole number, the default. Here `digits = 1` keeps one decimal place."},
            {v:11, tol:0.001, why:"11 is the sum. The inner function is `mean()`, which divides by 3."}
          ],
          after:2
        },
        {
          id:"t3u7-l2-x6",
          type:"mcq",
          q:"Sione’s rainfall vector has one missing day: `rain <- c(4, 0, NA, 12, 6)`. `mean(rain)` gives `NA`. What should Sione type to get the mean of the days that were recorded?",
          options:[
            {t:"`mean(rain, na.rm = TRUE)`", ok:true, why:"`na.rm = TRUE` tells mean() to drop missing values first, giving (4 + 0 + 12 + 6) ÷ 4 = 5.5."},
            {
              t:"`mean(rain, na = FALSE)`",
              why:"R reads the short name `na` as `na.rm` (it matches the start of an argument name). So this means `na.rm = FALSE`: missing values are kept and the answer is still NA. Write the full name, `na.rm = TRUE`."
            },
            {
              t:"`mean(rain[rain != NA])`",
              why:"Comparing with NA gives NA, never TRUE, so this doesn’t pick anything useful. Use `na.rm = TRUE` (or `is.na()`, shown above)."
            },
            {t:"`mean(rain) - NA`", why:"Any arithmetic with NA gives NA."}
          ],
          after:3
        }
      ],
      apply:{
        intro:"Two small programs about your own numbers. Both **work on a phone** in the R scratchpad.",
        tasks:[
          {
            t:"A week in numbers (works on a phone, about 12 minutes)",
            how:[
              "Make a vector of something you count each day for a week: steps, cups of tea, minutes reading, money spent. For example `cups <- c(2, 3, 1, 4, 2, 0, 3)`.",
              "Find its `sum()`, `mean()`, `median()`, `min()` and `max()`. For the example: 15, 2.142857, 2, 0 and 4.",
              "Count the days over a limit you choose, such as `sum(cups > 2)` (3 for the example), and show those values with `cups[cups > 2]`.",
              "Round the mean to 1 decimal with `round(mean(cups), digits = 1)`. For the example: 2.1."
            ],
            write:"My vector… Its total, mean and median… Days over my limit…"
          },
          {
            t:"One missing day (works on a phone, about 8 minutes)",
            how:[
              "Change one value in your vector to `NA` and run `mean()` again. You should see `NA`.",
              "Fix it with `na.rm = TRUE`, and count the missing values with `sum(is.na(…))`.",
              "Write one honest sentence that reports the mean and the number of missing days."
            ],
            write:"The mean with na.rm = TRUE… My sentence…"
          }
        ],
        proof:"A vector of your own with its total, mean and a count over a limit, and a sentence that reports a mean with one missing day."
      }
    },
    {
      id:"t3u7-l8",
      title:"Errors, warnings and getting help",
      minutes:80,
      hook:{
        q:"A script has four lines. Line 3 uses a name that was never created. You press ▶ Run. What happens?",
        options:[
          "Nothing prints; only an error for line 3 appears",
          "Lines 1 and 2 run and print, then R stops with an error at line 3",
          "R skips line 3 and runs line 4",
          "R creates the missing name and carries on"
        ],
        answer:1,
        reveal:"**Lines 1 and 2 run, then R stops at line 3.** R runs a script from the top, so lines before the mistake do their work. Line 4 never runs. A different kind of mistake, such as a missing parenthesis, stops R before it runs anything at all. This lesson shows how to read R’s messages calmly, find the line at fault, and get help when you are stuck."
      },
      goals:[
        "Tell an error from a warning, and say what each does to your code",
        "Read the five messages beginners meet most, and fix the line each one points to",
        "Explain why a missing parenthesis stops everything, while a misspelled name stops R partway",
        "Spot mistakes that give a wrong answer with no message at all",
        "Get help: read the message, check the usual suspects, use help pages, search, and test any suggestion"
      ],
      read:[
        {book:"r4ds", where:"Chapter 2, “Workflow: basics” (section “What’s in a name?”), and Chapter 8, “Workflow: getting help”"}
      ],
      learn:[
        {
          h:"Errors and warnings",
          body:[
            {lead:"Everyone who writes R sees error messages every day. They look stern, but most of them point straight at the problem."},
            "**Time for this lesson:** about 15 minutes of reading and about 65 minutes of practice. The practice includes three Your turn tasks, the Try questions, the check questions and the Apply tasks (about 20 minutes). Everything **works on a phone**.",
            "R gives two kinds of message:",
            {
              list:[
                "An **error** stops R. The line with the problem doesn’t finish, and nothing after it runs.",
                "A **warning** lets the code finish, but tells you something looks wrong. The result may not be what you wanted."
              ]
            },
            "Here is a warning. `as.numeric()` turns text into numbers, but it can’t read the word “four”:",
            {code:"as.numeric(c(\"3\", \"four\"))", lang:"r", label:"A warning"},
            {ex:"[1]  3 NA\nWarning: NAs introduced by coercion", label:"Output", mono:true},
            "**Coercion** means R changing a value from one type to another, here from text to a number. The warning says that at least one value couldn’t be changed, so it became `NA`. The code still finished. Warnings like this often point at messy data, so read them.",
            "The same error looks a little different depending on where you run R. The Data Lab shows `Error:`, the message, the line number, and a plain-language note. RStudio and Posit Cloud show `Error in`, then the part of the code that failed, then a colon and the message:",
            {
              fig:"<svg viewBox=\"0 0 340 312\"><text x=\"10\" y=\"18\">One error, shown in two places</text><rect class=\"d-panel\" x=\"8\" y=\"30\" width=\"324\" height=\"118\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"18\" y=\"52\">Data Lab</text><text class=\"mono\" x=\"18\" y=\"78\">Error: could not find</text><text class=\"mono\" x=\"18\" y=\"96\">function \"Mean\"</text><rect class=\"d-gold\" x=\"18\" y=\"108\" width=\"304\" height=\"30\" rx=\"4\" stroke-width=\"1\"/><text class=\"s\" x=\"26\" y=\"128\">+ line 2, and a note: did you mean “mean”?</text><rect class=\"d-panel\" x=\"8\" y=\"160\" width=\"324\" height=\"144\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"18\" y=\"182\">RStudio console</text><text class=\"mono\" x=\"18\" y=\"208\">&gt; Mean(scores)</text><rect class=\"d-lup\" x=\"16\" y=\"218\" width=\"208\" height=\"24\" rx=\"4\" stroke-width=\"1\"/><text class=\"mono\" x=\"20\" y=\"235\">Error in Mean(scores) :</text><rect class=\"d-sage\" x=\"16\" y=\"246\" width=\"296\" height=\"24\" rx=\"4\" stroke-width=\"1\"/><text class=\"mono\" x=\"20\" y=\"263\">could not find function \"Mean\"</text><text class=\"s\" x=\"18\" y=\"292\">blue: the call that failed · green: what went wrong</text></svg>",
              alt:"Two panels. Data Lab: Error: could not find function \"Mean\", plus line 2 and a note asking did you mean mean. RStudio console: after the line > Mean(scores), the message Error in Mean(scores) : could not find function \"Mean\". The part Error in Mean(scores) is marked as the call that failed, and could not find function \"Mean\" as what went wrong.",
              cap:"The message after the colon is the same in both places. Search for that part when you need help."
            }
          ]
        },
        {
          h:"Five messages you will meet most",
          body:[
            "Most beginners’ errors are one of these five. The table gives what each usually means, and the fix.",
            {
              table:[
                ["R says", "Usually means", "Fix"],
                [
                  "`object 'Total' not found`",
                  "A name is misspelled, has the wrong capitals, or its line hasn’t run yet",
                  "Check spelling and capitals; run the line that creates it"
                ],
                [
                  "`could not find function \"Mean\"`",
                  "A function name is misspelled (or its package isn’t loaded)",
                  "`mean`, not `Mean`"
                ],
                [
                  "`non-numeric argument to binary operator`",
                  "Math with text, often a number in quotes",
                  "Remove the quotes, or use `as.numeric()`"
                ],
                [
                  "`unexpected symbol` or `unexpected ','`",
                  "Something is missing between two pieces, or a comma is in the wrong place",
                  "Look at that spot and just before it"
                ],
                [
                  "`unexpected end of input` or `unexpected INCOMPLETE_STRING`",
                  "A parenthesis, bracket or quote isn’t closed. (If more lines follow, R often says `unexpected symbol` on the next line instead.)",
                  "Count your `( )`, `[ ]` and `\" \"`"
                ]
              ]
            },
            "Two examples of the fourth row. `price <- 12,5` gives `unexpected ','`, because R reads a comma as “next item”, never as a decimal mark. `price <- 12.5 qty <- 4` on one line gives `unexpected symbol`: R expected the line to end after `12.5`, and then found another name. Put each command on its own line.",
            {h:"Your turn 1 · works on a phone · about 10 minutes"},
            "Make each error on purpose, so you recognize it later. In the R scratchpad, run these lines **one at a time**: type one line, press ▶ Run, read the message and the note under it, then delete the line and type the next.",
            {lab:"dl-scratch", t:"Open the R scratchpad, a blank page for your own R code (works on a phone). To come back, use your browser’s Back button."},
            {code:"Total\nMean(c(1, 2))\n\"3\" * 2\nprice <- 12,5", lang:"r", label:"Type one line at a time"},
            {
              ex:"Error: object 'Total' not found\nError: could not find function \"Mean\"\nError: non-numeric argument to binary operator\nError (couldn’t read the code): unexpected ','",
              label:"Expected output (one per run)",
              mono:true
            },
            "Now fix each line and run it again: `total <- 5` then `total`, `mean(c(1, 2))`, `3 * 2`, `price <- 12.5` then `price`. You should see `[1] 5`, `[1] 1.5`, `[1] 6` and `[1] 12.5`."
          ]
        },
        {
          h:"Which lines ran? Reading errors and running errors",
          body:[
            "R handles your code in two steps. First it **reads** the whole box (or script) to understand its grammar. Then it **runs** the lines one by one, from the top.",
            {
              list:[
                "**Reading errors** (also called syntax errors) break the grammar: a missing `)`, a missing quote, a comma in a number. R finds them before it runs anything, so **nothing prints**. The Data Lab says “couldn’t read the code”.",
                "**Running errors** happen when R reaches a line it can’t carry out: a name that doesn’t exist, math with text. The lines **before** it have already run and printed. Nothing after it runs."
              ]
            },
            {code:"x <- 5\nx * 2\ny * 2\nx + 1", lang:"r", label:"A running error on line 3"},
            {ex:"[1] 10\nError: object 'y' not found", label:"Output", mono:true},
            "Line 2 printed 10. Line 3 stopped R, so line 4 never ran. When a script has several mistakes, R shows the reading errors first. Fix one mistake, run again, and read the next message.",
            {h:"Your turn 2 · works on a phone · about 12 minutes"},
            "This script should print the mean of three numbers (2) and the mean of three scores (85). It has three mistakes. Type it exactly as shown, mistakes included:",
            {code:"scores <- c(72, 88, 95)\navg <- Mean(scores)\ndouble <- \"3\" * 2\nmean(c(1, 2, 3)\navg", lang:"r", label:"Type this (it has three mistakes)"},
            "Press ▶ Run, read the message, look at the line it names **and the line before it**, fix one thing, and run again. Repeat until it works. You should meet the messages in this order:",
            {
              ol:[
                "`unexpected symbol` (line 5): a reading error, so nothing printed. Line 5 looks fine. The real problem is on the line before it: line 4 is missing a `)`, so R read `avg` as part of line 4. Add the `)` at the end of line 4.",
                "`could not find function \"Mean\"` (line 2): change `Mean` to `mean`.",
                "`non-numeric argument to binary operator` (line 3): remove the quotes around the 3."
              ]
            },
            {ex:"[1] 2\n[1] 85", label:"Expected output when all three are fixed", mono:true}
          ]
        },
        {
          h:"Silent mistakes: a wrong answer with no message",
          body:[
            "Errors are annoying, but at least you see them. Some mistakes give **no message at all**, just a wrong answer. Three you have met already:",
            {
              table:[
                ["You write", "R gives", "Why it’s wrong"],
                ["`c(1,000, 2,500)`", "`1 0 2 500`: four values", "Commas split the numbers (Unit 6). Write `c(1000, 2500)`"],
                ["`\"Rain\" == \"rain\"`", "`FALSE`", "Capitals count. A count of `\"rain\"` gives 0 if the data say `Rain`"],
                ["`total` after changing `qty`", "The old total", "Objects don’t update until you rerun their line (Lesson 3)"]
              ]
            },
            "The habit that catches silent mistakes: look at every result and ask “is that about what I expected?”. Check how many values you have with `length()`, and look at a few of them. Lessons 6 and 7 add more checks for tables of data.",
            {h:"Your turn 3 · works on a phone · about 5 minutes"},
            "Type and run these three lines:",
            {code:"c(1,000, 2,500)\nlength(c(1,000, 2,500))\nlength(c(1000, 2500))", lang:"r", label:"Type this"},
            {ex:"[1]   1   0   2 500\n[1] 4\n[1] 2", label:"Expected output", mono:true},
            "No error and no warning, but the first vector has four values instead of two. `length()` shows the problem at once."
          ]
        },
        {
          h:"When you are stuck",
          body:[
            "Work through these steps in order. Most problems are solved by step 2.",
            {
              ol:[
                "**Read the message**, and look at the line it names and the line just before it.",
                "**Check the usual suspects**: spelling, capitals, quotes, commas, parentheses and brackets.",
                "**Run less.** Delete or add `#` in front of later lines, so you can see which line causes the problem. Run often while you write, a few lines at a time.",
                "**Read the help page** (on a computer or in Posit Cloud): `?mean` opens it in RStudio’s Help tab, and `example(mean)` runs its examples. Help pages don’t open in the Data Lab.",
                "**Search** for the fixed part of the message, such as `could not find function`, plus the letter R. Leave out your own names. Prefer answers that explain **why**, as well as giving code.",
                "**Ask well.** Give the smallest piece of code that still shows the problem, and the exact message. Making that small example often shows you the mistake."
              ]
            },
            "AI assistants can explain an error message well. But check what they suggest: they sometimes invent functions or arguments that don’t exist. Run the suggestion, read its help page, and test it on numbers where you already know the answer. The Codex page {{r-errors}} lists more messages.",
            {
              key:"An error stops R; a warning lets it finish. Reading errors stop everything; running errors stop at their line. Read the message, look at that line and the one before, and fix one thing at a time."
            }
          ]
        }
      ],
      try:[
        {
          id:"t3u7-l8-x1",
          type:"sort",
          q:"What does R do with each line?",
          buckets:["Stops with an error", "Finishes, with a warning", "Finishes, with no message"],
          items:[
            {t:"`Mean(c(1, 2))`", b:0, why:"There is no function `Mean` (capitals count), so R stops: could not find function."},
            {t:"`as.numeric(\"five\")`", b:1, why:"R can’t read the word as a number. It gives NA and warns: NAs introduced by coercion."},
            {t:"`c(1,000)`", b:2, why:"The comma splits the number into 1 and 0. Two values, no message: a silent mistake."},
            {t:"`\"4\" * 2`", b:0, why:"Math with text: non-numeric argument to binary operator."},
            {t:"`x <- 12,5`", b:0, why:"A comma where R didn’t expect one: unexpected ','. It is a reading error, so nothing runs."},
            {t:"`\"Rain\" == \"rain\"`", b:2, why:"A valid question. The answer is FALSE because capitals count, and R gives no message."}
          ],
          after:3
        },
        {
          id:"t3u7-l8-x2",
          type:"match",
          q:"Match each message to its most likely cause.",
          pairs:[
            [
              "`object 'scores' not found`",
              "The name is misspelled, or its line hasn’t run",
              "R looked for an object with that exact name and found none."
            ],
            ["`could not find function \"Sum\"`", "A function name has the wrong capitals", "R’s function is `sum`, all lowercase."],
            ["`non-numeric argument to binary operator`", "Math with a number in quotes", "One side of `*`, `+` or `/` is text."],
            [
              "`unexpected end of input`",
              "A parenthesis or bracket isn’t closed",
              "R reached the end of the code still waiting for `)` or `]`."
            ]
          ],
          after:1
        },
        {
          id:"t3u7-l2-x7",
          type:"spot",
          q:"Lucía’s code should print the mean of her scores. Tap the parts that are wrong.",
          ask:"is wrong",
          mono:true,
          parts:[
            {t:"scores <- c(72, 88, 95)", flag:false, why:"This line is fine: it stores a vector of three numbers."},
            "\n",
            {t:"avg <- Mean(scores)", flag:true, why:"R’s function is `mean`, all lower case. `Mean` gives `could not find function \"Mean\"`."},
            "\n",
            {t:"label <- \"Average\"", flag:false, why:"Text in quotes stored in an object: fine."},
            "\n",
            {t:"Avg", flag:true, why:"The object was named `avg`. Capitals count, so `Avg` gives `object 'Avg' not found`."},
            "\n",
            {
              t:"round(avg, digits = 1)",
              flag:false,
              why:"A correct call with a named argument. (It only fails here because the `Mean` line didn’t create `avg`; fix that line and this one works.)"
            }
          ],
          after:1
        },
        {
          id:"t3u7-l8-x3",
          type:"number",
          q:"How many lines of output appear before the error message?\n\n`a <- 4`\n`a * 2`\n`b * 2`\n`a + 1`",
          answer:1,
          tol:0,
          unit:"lines",
          why:"Line 1 stores 4 and prints nothing. Line 2 prints `[1] 8`. Line 3 is a running error, because `b` doesn’t exist, so R stops there and line 4 never runs. **1** line of output.",
          wrongs:[
            {v:0, tol:0, why:"That would be true for a reading error, like a missing parenthesis. A missing name is a running error, so line 2 runs first."},
            {v:2, tol:0, why:"R stops at line 3, so `a + 1` on line 4 never runs."},
            {v:3, tol:0, why:"Line 1 stores a value and prints nothing, and line 4 never runs."}
          ],
          after:2
        }
      ],
      apply:{
        intro:"Practice reading and fixing errors on purpose. Both tasks **work on a phone**.",
        tasks:[
          {
            t:"An error diary (works on a phone, about 10 minutes)",
            how:[
              "In the R scratchpad, make three different errors from the table in this lesson, one at a time.",
              "For each, write down the exact message and what it means in your own words.",
              "Fix each one and write down the fix."
            ],
            write:"Message 1 means… fix… Message 2 means… fix… Message 3 means… fix…"
          },
          {
            t:"Break a working script (works on a phone, about 10 minutes)",
            how:[
              "Type the bus-fare script from Lesson 2 (or any script of yours that works).",
              "Make one reading error (delete a `)` or a quote) and one running error (misspell a name). Run it and note which message appears first, and which lines printed.",
              "Fix them one at a time. Expected order: the reading error first, then the running error."
            ],
            write:"Which message came first… Which lines printed before the running error…"
          }
        ],
        proof:"Three error messages explained in your own words, with their fixes, and a script where you saw a reading error reported before a running error."
      }
    },
    {
      id:"t3u7-l3",
      title:"Data frames: R’s tables",
      minutes:100,
      hook:{
        q:"A data frame called `bakery` has 5 rows (one per item) and 4 columns (item, price, sold, vegan). What does `length(bakery)` give?",
        options:["5", "4", "20", "An error: length() only works on vectors"],
        answer:1,
        reveal:"It gives **4**, the number of **columns**. A data frame is a set of column vectors standing side by side, so its “length” is how many columns it has. To count rows, use `nrow()`. Mixing these up is a common slip in R. This lesson shows how a data frame is built, how to look at one, and how to pick out columns, rows and single values."
      },
      goals:[
        "Explain what a data frame is: columns that are vectors of equal length, one type per column, one row per observation",
        "Build a small data frame with `data.frame()`",
        "Look at a data frame with `str()`, `dim()`, `nrow()`, `ncol()`, `names()` and `head()`",
        "Pick one column with `$`, and rows, columns or single values with `[rows, columns]`"
      ],
      read:[
        {
          book:"dcss",
          where:"R for Social Scientists, “Starting with Data” (sections “What are data frames?”, “Inspecting data frames” and “Subsetting data frames”)",
          note:"It reads data with the tidyverse and so prints tibbles; the ideas are the same."
        },
        {book:"r4ds", where:"Chapter 27, “A field guide to base R”, sections “Selecting multiple elements with [” and “Selecting a single element with $ and [[”"}
      ],
      learn:[
        {
          h:"What a data frame is",
          body:[
            {lead:"A data frame is R’s table, and most data you will work with comes in this shape."},
            "**Time for this lesson:** about 20 minutes of reading and about 80 minutes of practice. The practice includes four Your turn tasks, one Lab challenge, the Try questions, the check questions and the Apply task (about 15 minutes). Everything **works on a phone**, in the R scratchpad.",
            "Picture a tidy spreadsheet (Track 1, Unit 9, and Track 3, Unit 2): one **[[observation-row|row per observation]]** (a person, a sale, a walk) and one **[[variable-column|column per variable]]** (age, price, minutes). A **[[data-frame|data frame]]** is that same shape in R, built from the vectors you met in Lesson 4.",
            "Each column **is a vector**, so each column has one type: a numeric column, a text column, a TRUE/FALSE column. Different columns can have different types. And every column has the **same length**, which is the number of rows.",
            {
              fig:"<svg viewBox=\"0 0 340 330\"><text x=\"10\" y=\"20\">A data frame is column vectors, side by side</text><text class=\"mono\" x=\"52\" y=\"50\" text-anchor=\"middle\">item</text><text class=\"mono\" x=\"132\" y=\"50\" text-anchor=\"middle\">price</text><text class=\"mono\" x=\"206\" y=\"50\" text-anchor=\"middle\">sold</text><text class=\"mono\" x=\"282\" y=\"50\" text-anchor=\"middle\">vegan</text><rect class=\"d-lup\" x=\"14\" y=\"60\" width=\"76\" height=\"160\" rx=\"6\" stroke-width=\"2\"/><rect class=\"d-gold\" x=\"98\" y=\"60\" width=\"68\" height=\"160\" rx=\"6\" stroke-width=\"2\"/><rect class=\"d-gold\" x=\"174\" y=\"60\" width=\"64\" height=\"160\" rx=\"6\" stroke-width=\"2\"/><rect class=\"d-sage\" x=\"246\" y=\"60\" width=\"72\" height=\"160\" rx=\"6\" stroke-width=\"2\"/><rect class=\"d-rose\" x=\"10\" y=\"130\" width=\"320\" height=\"22\" rx=\"4\" stroke-width=\"1.5\"/><g class=\"mono\"><text x=\"52\" y=\"84\" text-anchor=\"middle\">Bread</text><text x=\"52\" y=\"114\" text-anchor=\"middle\">Scone</text><text x=\"52\" y=\"144\" text-anchor=\"middle\">Muffin</text><text x=\"52\" y=\"174\" text-anchor=\"middle\">Roll</text><text x=\"52\" y=\"204\" text-anchor=\"middle\">Bun</text><text x=\"132\" y=\"84\" text-anchor=\"middle\">3.2</text><text x=\"132\" y=\"114\" text-anchor=\"middle\">1.8</text><text x=\"132\" y=\"144\" text-anchor=\"middle\">2.5</text><text x=\"132\" y=\"174\" text-anchor=\"middle\">0.9</text><text x=\"132\" y=\"204\" text-anchor=\"middle\">1.5</text><text x=\"206\" y=\"84\" text-anchor=\"middle\">40</text><text x=\"206\" y=\"114\" text-anchor=\"middle\">25</text><text x=\"206\" y=\"144\" text-anchor=\"middle\">32</text><text x=\"206\" y=\"174\" text-anchor=\"middle\">60</text><text x=\"206\" y=\"204\" text-anchor=\"middle\">18</text><text x=\"282\" y=\"84\" text-anchor=\"middle\">TRUE</text><text x=\"282\" y=\"114\" text-anchor=\"middle\">FALSE</text><text x=\"282\" y=\"144\" text-anchor=\"middle\">FALSE</text><text x=\"282\" y=\"174\" text-anchor=\"middle\">TRUE</text><text x=\"282\" y=\"204\" text-anchor=\"middle\">TRUE</text></g><text class=\"s\" x=\"52\" y=\"240\" text-anchor=\"middle\">text</text><text class=\"s\" x=\"132\" y=\"240\" text-anchor=\"middle\">numeric</text><text class=\"s\" x=\"206\" y=\"240\" text-anchor=\"middle\">numeric</text><text class=\"s\" x=\"282\" y=\"240\" text-anchor=\"middle\">logical</text><text class=\"s\" x=\"10\" y=\"272\">Rose row = one observation (row 3, the muffin).</text><text class=\"s\" x=\"10\" y=\"290\">One column = one vector with one type.</text><text class=\"s\" x=\"10\" y=\"308\">Every column has 5 values, so there are 5 rows;</text><text class=\"s\" x=\"10\" y=\"326\">length() counts the 4 columns, nrow() the 5 rows.</text></svg>",
              alt:"Four colored columns side by side: item (text) Bread, Scone, Muffin, Roll, Bun; price (numeric) 3.2, 1.8, 2.5, 0.9, 1.5; sold (numeric) 40, 25, 32, 60, 18; vegan (logical) TRUE, FALSE, FALSE, TRUE, TRUE. Row 3, the muffin, is highlighted as one observation. Notes say each column is one vector with one type, every column has 5 values, length counts the 4 columns and nrow the 5 rows.",
              cap:"Each column is a vector; a row cuts across them."
            },
            {key:"A data frame is a set of vectors of equal length (the columns). Rows are observations; columns are variables. Each column has one type."}
          ]
        },
        {
          h:"Making a data frame",
          body:[
            "Most data frames come from files (next lesson). Building a small one by hand shows how they work. `data.frame()` takes one argument for each column, written `name = vector`:",
            {
              code:"bakery <- data.frame(\n  item = c(\"Bread\", \"Scone\", \"Muffin\", \"Roll\", \"Bun\"),\n  price = c(3.2, 1.8, 2.5, 0.9, 1.5),\n  sold = c(40, 25, 32, 60, 18),\n  vegan = c(TRUE, FALSE, FALSE, TRUE, TRUE)\n)\nbakery",
              lang:"r",
              label:"A bakery’s day"
            },
            {
              ex:"    item price sold vegan\n1  Bread   3.2   40  TRUE\n2  Scone   1.8   25 FALSE\n3 Muffin   2.5   32 FALSE\n4   Roll   0.9   60  TRUE\n5    Bun   1.5   18  TRUE",
              label:"Output",
              mono:true
            },
            {
              ol:[
                "`bakery <- data.frame(` starts the data frame and stores it under the name `bakery`.",
                "Each of the next four lines is one column: a name, `=`, and a vector made with `c()`. The commas at the ends of the lines separate the columns. The last column has no comma after it.",
                "`)` on its own line closes `data.frame(`. A command can run over several lines: R keeps reading until the parentheses close.",
                "`bakery` prints the table. The numbers on the left are **row names**. Here they are just 1 to 5."
              ]
            },
            "The spaces at the start of the column lines only make the code easier to read. You can leave them out. You could even type the whole command on one line.",
            "Every column must have the same length. Give the columns different lengths, and R stops:",
            {code:"data.frame(item = c(\"Bread\", \"Scone\"), price = c(3.2, 1.8, 2.5))", lang:"r", label:"Two names, three prices"},
            {ex:"Error: arguments imply differing number of rows: 2, 3", label:"Output in the Data Lab", mono:true},
            {h:"Your turn 1 · works on a phone · about 10 minutes"},
            "In the R scratchpad, delete the box and type this small data frame about three pets. Use the `\"` key, the `(` and `)` keys and the `,` key in the key row. Press [[kbd:Enter]] at the end of each line.",
            {lab:"dl-scratch", t:"Open the R scratchpad, a blank page for your own R code (works on a phone). To come back, use your browser’s Back button."},
            {
              code:"pets <- data.frame(\n  name = c(\"Milo\", \"Luna\", \"Coco\"),\n  age = c(3, 7, 2),\n  indoor = c(TRUE, FALSE, TRUE)\n)\npets",
              lang:"r",
              label:"Type this"
            },
            {ex:"  name age indoor\n1 Milo   3   TRUE\n2 Luna   7  FALSE\n3 Coco   2   TRUE", label:"Expected output", mono:true},
            "If you get an error, check the commas at the line ends first, then the quotes and parentheses. Keep this code in the box: the next three Your turn tasks add lines under it."
          ]
        },
        {
          h:"Looking at a data frame",
          body:[
            "Before you do anything with data, look at it. These functions work on any data frame, however big:",
            {code:"str(bakery)\ndim(bakery)\nnames(bakery)\nhead(bakery, 3)", lang:"r", label:"A first look"},
            {
              ex:"'data.frame':\t5 obs. of  4 variables:\n $ item : chr  \"Bread\" \"Scone\" \"Muffin\" \"Roll\" ...\n $ price: num  3.2 1.8 2.5 0.9 1.5\n $ sold : num  40 25 32 60 18\n $ vegan: logi  TRUE FALSE FALSE TRUE TRUE\n[1] 5 4\n[1] \"item\"  \"price\" \"sold\"  \"vegan\"\n    item price sold vegan\n1  Bread   3.2   40  TRUE\n2  Scone   1.8   25 FALSE\n3 Muffin   2.5   32 FALSE",
              label:"Output",
              mono:true
            },
            "`str()` (short for **str**ucture) is the most useful first look. Its first line says how many **obs.** (observations, the rows) and **variables** (the columns) there are. Then each column gets one line, starting with `$`: its name, its type and its first few values.",
            {
              table:[
                ["`str()` says", "Type", "Means"],
                ["`chr`", "character", "Text"],
                ["`num`", "numeric", "Numbers, with or without decimals"],
                ["`int`", "integer", "Whole numbers (common when R reads a file)"],
                ["`logi`", "logical", "TRUE and FALSE"]
              ]
            },
            {
              table:[
                ["Function", "Tells you"],
                ["`str(d)`", "Rows, columns, and each column’s type and first values"],
                ["`dim(d)`", "Rows and columns, in that order"],
                ["`nrow(d)`, `ncol(d)`", "Rows; columns"],
                ["`names(d)`", "The column names"],
                ["`head(d)`, `tail(d)`", "The first or last 6 rows; `head(d, 3)` for 3"],
                ["`length(d)`", "The number of **columns** (not rows)"]
              ]
            },
            "RStudio also has `View(d)`, which opens the data frame in a viewer that looks like a spreadsheet. It doesn’t work in the Data Lab.",
            {h:"Your turn 2 · works on a phone · about 6 minutes"},
            "Under your `pets` code, add these four lines and press **▶ Run**. Before you run, say what you expect `dim(pets)` to print.",
            {code:"str(pets)\ndim(pets)\nnrow(pets)\nnames(pets)", lang:"r", label:"Add these lines"},
            {
              ex:"'data.frame':\t3 obs. of  3 variables:\n $ name  : chr  \"Milo\" \"Luna\" \"Coco\"\n $ age   : num  3 7 2\n $ indoor: logi  TRUE FALSE TRUE\n[1] 3 3\n[1] 3\n[1] \"name\"   \"age\"    \"indoor\"",
              label:"Expected output (after the table)",
              mono:true
            },
            "Three rows and three columns, so `dim()` gives `3 3`. Each column has the type you would expect: names are text, ages are numbers, indoor is TRUE/FALSE."
          ]
        },
        {
          h:"One column with $",
          body:[
            "The dollar sign `$` picks one column by its name and gives it back as a plain vector. So everything from Lesson 4 works on it:",
            {code:"bakery$price\nmean(bakery$price)\nsum(bakery$sold)\nbakery$item[bakery$vegan]", lang:"r", label:"Columns are vectors"},
            {ex:"[1] 3.2 1.8 2.5 0.9 1.5\n[1] 1.98\n[1] 175\n[1] \"Bread\" \"Roll\"  \"Bun\"  ", label:"Output", mono:true},
            {
              ol:[
                "`bakery$price` is the price column: a vector of five numbers.",
                "`mean()` averages it: 1.98.",
                "`sum()` adds the `sold` column: 175 items sold in total.",
                "The last line uses one column to pick from another. `bakery$vegan` is TRUE/FALSE, so inside `[ ]` it keeps the items marked TRUE: the vegan items."
              ]
            },
            {
              warn:"A misspelled column name after `$` doesn’t cause an error. `bakery$prices` (with an extra s) gives `NULL`, which means “nothing”. Then `mean(bakery$prices)` gives `NA` and the warning `argument is not numeric or logical: returning NA`. If a result is unexpectedly `NULL` or `NA`, check the spelling and capitals with `names()`."
            },
            "You will also see double square brackets: `bakery[[\"price\"]]` does the same as `bakery$price`. This unit uses `$`.",
            {h:"Your turn 3 · works on a phone · about 8 minutes"},
            "Under your `pets` code, add these lines (the `$` key is in the key row). Predict each answer first.",
            {code:"pets$age\nmean(pets$age)\npets$name[pets$indoor]\npets$Age", lang:"r", label:"Add these lines"},
            {ex:"[1] 3 7 2\n[1] 4\n[1] \"Milo\" \"Coco\"\nNULL", label:"Expected output (after the earlier lines)", mono:true},
            "The last line gives `NULL` because the column is `age`, with a small a. Then solve the Lab challenge below. It asks you to build a data frame and store the mean of one column; **Check** tests both.",
            {lab:"dl-r-df", t:"Challenge: Make a data frame. Build `cafes` and store the mean price (works on a phone)"}
          ]
        },
        {
          h:"Rows and columns with [rows, columns]",
          body:[
            "Square brackets with a **comma** inside pick from both directions at once: `d[rows, columns]`. The part before the comma picks rows; the part after it picks columns. Leave a part empty to mean “all of them”.",
            {code:"bakery[2, ]\nbakery[, \"price\"]\nbakery[2, \"price\"]\nbakery[1:2, c(\"item\", \"sold\")]", lang:"r", label:"Rows, columns, one value"},
            {
              ex:"   item price sold vegan\n2 Scone   1.8   25 FALSE\n[1] 3.2 1.8 2.5 0.9 1.5\n[1] 1.8\n   item sold\n1 Bread   40\n2 Scone   25",
              label:"Output",
              mono:true
            },
            {
              table:[
                ["You write", "You get"],
                ["`bakery[2, ]`", "Row 2, all columns (a data frame)"],
                ["`bakery[, \"price\"]`", "All rows of one column (a vector)"],
                ["`bakery[2, \"price\"]`", "One value: row 2 of the price column"],
                ["`bakery[1:2, c(\"item\", \"sold\")]`", "Rows 1 and 2, two columns (a smaller data frame)"]
              ]
            },
            "`1:2` is the numbers 1 to 2, as in Unit 6’s `1:10`. Column names go in quotes inside the brackets, and several names go inside `c()`.",
            "One more form. Without a comma, single brackets with a name, `bakery[\"price\"]`, give back a **data frame** with one column, not a vector. It prints as a little table, and `mean()` can’t average it. To get the values themselves, use `$` or `[ , \"price\"]`.",
            "The rows part can also be a TRUE/FALSE question, as you did with vectors. Lesson 8 is all about that.",
            {h:"Your turn 4 · works on a phone · about 8 minutes"},
            "Under your `pets` code, add these four lines. Before you run, write down what each one should give.",
            {code:"pets[2, ]\npets[, \"name\"]\npets[3, \"age\"]\npets[c(1, 3), c(\"name\", \"age\")]", lang:"r", label:"Add these lines"},
            {
              ex:"  name age indoor\n2 Luna   7  FALSE\n[1] \"Milo\" \"Luna\" \"Coco\"\n[1] 2\n  name age\n1 Milo   3\n3 Coco   2",
              label:"Expected output (after the earlier lines)",
              mono:true
            },
            "Now write one line of your own that gives Luna’s age, 7, as a single value. Expected: `[1] 7`. Two different lines can do it: one with `[ , ]` and one with `$` and `[ ]`.",
            {key:"`str()` first, always. `$` gives one column as a vector. `d[rows, columns]` picks rows, columns or single values; an empty part means “all”."}
          ]
        }
      ],
      try:[
        {
          id:"t3u7-l3-x1",
          type:"mcq",
          q:"Why can’t one column of a data frame hold both `12` and `\"twelve\"` as different types?",
          options:[
            {
              t:"Each column is a vector, which holds one type",
              ok:true,
              why:"A data frame is equal-length vectors side by side. If you mix them, R converts the whole column to text, so `12` becomes `\"12\"`."
            },
            {t:"Data frames can only hold numbers", why:"Data frames can hold text, numbers and TRUE/FALSE, just one type per column."},
            {t:"R doesn’t allow text in data frames made by hand", why:"The `bakery` example has a text column (`item`)."},
            {t:"It can; each cell has its own type", why:"That’s closer to a spreadsheet. In R the type belongs to the whole column."}
          ],
          after:0
        },
        {
          id:"t3u7-l3-x7",
          type:"explain",
          q:"Explain why each column of an R data frame has a single type. Say what happens if one cell in a column of numbers contains a word such as `n/a`.",
          model:"A data frame is a set of equal-length vectors, one per column, and a vector can hold only one type. So a price column is numeric and an item column is text. If one cell in a number column contains a word, R makes the whole column the most flexible type, text, because one vector can’t mix them. Then `mean()` or arithmetic on it fails or gives NA. `str()` shows this at once: the column you expected as `num` appears as `chr`.",
          points:[
            "Says a data frame is a set of equal-length column vectors",
            "Says a vector holds only one type",
            "Explains that one word turns the whole column into text",
            "Mentions spotting it with `str()` (or that math on it then fails)"
          ],
          after:2
        },
        {
          id:"t3u7-l3-x3",
          type:"mcq",
          q:"Tomás has a data frame `trips` with 8 rows and 3 columns. Which line gives the number of trips?",
          options:[
            {t:"`nrow(trips)`", ok:true, why:"One row per trip, so the number of rows is the number of trips: 8."},
            {t:"`length(trips)`", why:"length() of a data frame counts its columns, giving 3."},
            {t:"`ncol(trips)`", why:"That’s the number of columns, 3."},
            {t:"`dim(trips)`", why:"dim() gives both numbers, 8 and 3. It contains the answer, but it isn’t one number."}
          ],
          after:2
        },
        {
          id:"t3u7-l3-x2",
          type:"match",
          q:"`str(people)` shows these lines. Match each column to what its type tells you.",
          pairs:[
            ["`$ name : chr`", "Text values", "`chr` means character: text."],
            ["`$ age  : int`", "Whole numbers", "`int` means integer, common when R reads whole numbers from a file."],
            ["`$ height: num`", "Numbers that can have decimals", "`num` means numeric (double)."],
            ["`$ member: logi`", "TRUE/FALSE values", "`logi` means logical."]
          ],
          after:2
        },
        {
          id:"t3u7-l3-x5",
          type:"mcq",
          q:"Fatima types `mean(bakery$Price)` and gets `NA` with a warning. What went wrong?",
          options:[
            {
              t:"The column is called `price`, so `bakery$Price` is `NULL`",
              ok:true,
              why:"Capitals count. A column name that doesn’t exist gives `NULL` after `$`, with no error, and mean(NULL) returns NA with a warning. `names(bakery)` shows the real spelling."
            },
            {
              t:"The price column contains a missing value",
              why:"There are no missing prices here, and missing values would give NA *without* that warning. The column name is the problem."
            },
            {t:"mean() can’t be used on data frame columns", why:"It can: `mean(bakery$price)` gives 1.98."},
            {t:"She needs `na.rm = TRUE`", why:"That only helps when the column exists and has NAs in it. Here R found no column at all."}
          ],
          after:3
        },
        {
          id:"t3u7-l3-x4",
          type:"sort",
          q:"For the `bakery` data frame, does each line give back a single vector or a data frame?",
          buckets:["A vector", "A data frame"],
          items:[
            {t:"`bakery$price`", b:0, why:"`$` pulls out one column as a plain vector."},
            {t:"`bakery[[\"price\"]]`", b:0, why:"Double brackets also pull out the column itself."},
            {t:"`bakery[\"price\"]`", b:1, why:"Single brackets without a comma keep the data-frame wrapper: a one-column data frame."},
            {t:"`bakery[2, ]`", b:1, why:"One row still has four columns of different types, so it stays a data frame."},
            {t:"`bakery[, \"price\"]`", b:0, why:"Picking a single column with `[ , ]` simplifies it to a vector."},
            {t:"`bakery[1:2, c(\"item\", \"sold\")]`", b:1, why:"Several rows and columns make a smaller data frame."}
          ],
          after:4
        },
        {
          id:"t3u7-l3-x8",
          type:"number",
          q:"`d` has 10 rows and 6 columns. How many values does `d[2:4, c(\"age\", \"town\")]` show (not counting names)?",
          answer:6,
          tol:0,
          unit:"values",
          why:"`2:4` picks rows 2, 3 and 4: three rows. `c(\"age\", \"town\")` picks two columns. 3 rows × 2 columns = **6** values.",
          wrongs:[
            {v:5, tol:0, why:"That counts 3 rows plus 2 columns. Each picked row shows a value in each picked column: 3 × 2."},
            {v:4, tol:0, why:"`2:4` is three rows (2, 3 and 4), not two. Then 3 × 2 = 6."},
            {v:60, tol:0, why:"That is every value in `d` (10 × 6). The brackets pick only some rows and columns."}
          ],
          after:4
        }
      ],
      apply:{
        intro:"Build a data frame about something you know. It **works on a phone** in the R scratchpad.",
        tasks:[
          {
            t:"A data frame of your own (works on a phone, about 15 minutes)",
            how:[
              "Choose 3 to 5 things with three facts each: books you have read (title, pages, finished), plants (name, height_cm, needs_sun), or meals (dish, minutes, cost).",
              "Make it with `data.frame()`, one `name = c(…)` per column. Include a text column, a numeric column and a TRUE/FALSE column. Give every column the same number of values.",
              "Run `str()` and check the types are `chr`, `num` and `logi`.",
              "Use `$` to take the mean of the numeric column.",
              "Use `[rows, columns]` to show the first two rows and two of the columns."
            ],
            write:"My data frame’s columns and types… The mean… The rows and columns I picked…"
          }
        ],
        proof:"A small data frame of your own with three column types, its `str()`, the mean of one column, and two rows and two columns picked with `[ , ]`. The “Make a data frame” challenge solved."
      }
    },
    {
      id:"t3u7-l4",
      title:"Reading a CSV file",
      minutes:100,
      hook:{
        q:"A CSV file has a first line of column names and then 12 lines of data. You read it with `read.csv()`. What does `nrow()` give?",
        options:["13", "12", "1", "It depends on the number of columns"],
        answer:1,
        reveal:"It gives **12**. `read.csv()` uses the first line as the column names, so only the 12 data lines become rows. This lesson reads a real CSV file into a data frame, checks what arrived, and fixes the problems you will meet most often: text in a number column, missing values and the wrong separator."
      },
      goals:[
        "Read CSV data into a data frame with `read.csv()`, from a file or from text with `text =`",
        "Check what arrived with `str()`, `head()`, `summary()`, `is.na()` and `colSums()`",
        "Fix a number column that arrived as text, and tell R which codes mean “missing” with `na.strings`",
        "Explain the working directory and a relative path, and choose `read.csv2()` or `read.delim()` for other separators"
      ],
      read:[
        {
          book:"r4ds",
          where:"Chapter 6, “Workflow: scripts and projects” (section “Projects”: the working directory and RStudio projects)",
          note:"Chapter 7, “Data import”, reads files with readr’s `read_csv()` from the tidyverse; the ideas match `read.csv()`."
        },
        {book:"dcss", where:"R for Social Scientists, “Before we Start” (sections “Getting set up” and “The working directory”)"}
      ],
      learn:[
        {
          h:"A CSV file, read into R",
          body:[
            {lead:"Most real data arrives as a file, and the most common kind is a CSV file."},
            "**Time for this lesson:** about 20 minutes of reading and about 80 minutes of practice. The practice includes four Your turn tasks, one Lab challenge, the Try questions, the check questions and the Apply task. The Your turn tasks and the challenge **work on a phone**. One Apply option **needs a computer**.",
            "A **[[csv|CSV]]** file (comma-separated values) is plain text: one line per row, values separated by commas, and a first line that gives the column names (Track 1, Unit 9). Here is `walks.csv`, an invented record of a walking club’s outings. Walk 13 has an empty `minutes` value: someone forgot to time it.",
            {
              ex:"id,route,km,minutes,weather\n1,River,4.2,52,Sunny\n2,Hill,3.5,61,Cloudy\n3,Park,2.0,27,Sunny\n4,River,5.1,66,Rain\n5,Hill,4.8,83,Sunny\n6,Park,2.5,31,Cloudy\n7,River,3.8,47,Cloudy\n8,Hill,2.9,49,Rain\n9,Park,1.8,25,Rain\n10,River,6.0,74,Sunny\n11,Hill,4.1,70,Cloudy\n12,Park,3.0,38,Sunny\n13,River,4.5,,Rain",
              label:"walks.csv",
              mono:true
            },
            "`read.csv()` reads a file like this into a data frame. On a computer you would write `walks <- read.csv(\"walks.csv\")`. The R scratchpad has no files, but `read.csv()` can also read text that you give it with the argument **`text =`**. Everything between the quotes is read exactly like the lines of a file:",
            {
              code:"walks <- read.csv(text = \"id,route,km,minutes,weather\n1,River,4.2,52,Sunny\n2,Hill,3.5,61,Cloudy\n3,Park,2.0,27,Sunny\n4,River,5.1,66,Rain\n5,Hill,4.8,83,Sunny\n6,Park,2.5,31,Cloudy\n7,River,3.8,47,Cloudy\n8,Hill,2.9,49,Rain\n9,Park,1.8,25,Rain\n10,River,6.0,74,Sunny\n11,Hill,4.1,70,Cloudy\n12,Park,3.0,38,Sunny\n13,River,4.5,,Rain\")",
              lang:"r",
              label:"walks.csv, read from text"
            },
            "This command prints nothing: it stores the data frame as `walks`. To see what arrived, run `str(walks)` under it (Lesson 6):",
            {code:"str(walks)", lang:"r", label:"Then look at it"},
            {
              ex:"'data.frame':\t13 obs. of  5 variables:\n $ id     : int  1 2 3 4 5 6 7 8 9 10 ...\n $ route  : chr  \"River\" \"Hill\" \"Park\" \"River\" ...\n $ km     : num  4.2 3.5 2 5.1 4.8 2.5 3.8 2.9 1.8 6 ...\n $ minutes: int  52 61 27 66 83 31 47 49 25 74 ...\n $ weather: chr  \"Sunny\" \"Cloudy\" \"Sunny\" \"Rain\" ...",
              label:"Output",
              mono:true
            },
            {
              ol:[
                "`read.csv()` took the first line as the column names.",
                "It split every other line at the commas: 13 lines, so 13 rows (**obs.**).",
                "It guessed each column’s type: whole numbers became `int`, decimals `num`, and words `chr`.",
                "The empty `minutes` value became `NA`, R’s mark for a missing value (Lesson 4). `str()` shows only the first ten values, so you can’t see it here yet."
              ]
            },
            {h:"Your turn 1 · works on a phone · about 8 minutes"},
            "You don’t need to type the 14 lines of the file. Find the code block labeled “walks.csv, read from text” (go back a card if you need to) and tap **Copy** at its top. Then open the R scratchpad, delete what is in the box, touch and hold inside the box, and tap **Paste**. Add `str(walks)`, `nrow(walks)` and `head(walks, 3)` on three new lines at the end, and press **▶ Run**.",
            {lab:"dl-scratch", t:"Open the R scratchpad, a blank page for your own R code (works on a phone). To come back, use your browser’s Back button."},
            {
              ex:"[1] 13\n  id route  km minutes weather\n1  1 River 4.2      52   Sunny\n2  2  Hill 3.5      61  Cloudy\n3  3  Park 2.0      27   Sunny",
              label:"Expected output (after the str() lines)",
              mono:true
            },
            "Lessons 8 to 12 all start from this `walks` code. When they say “the `walks` lines”, they mean the lines you pasted: from `walks <- read.csv(` down to the closing `\")`. The scratchpad keeps your code on this device, so leave those lines at the top of the box and add new lines under them. Before Lesson 8, delete `str(walks)`, `nrow(walks)` and `head(walks, 3)`, so their output doesn’t appear above each new answer. (If the `walks` lines are ever lost, copy and paste them again.)"
          ]
        },
        {
          h:"Your own small CSV",
          body:[
            "Now type a small CSV of your own. Here is a list of three books with their pages and a rating out of 5:",
            {code:"books <- read.csv(text = \"title,pages,rating\nDune,412,5\nEmma,474,4\nHoles,233,5\")\nstr(books)\nmean(books$pages)", lang:"r", label:"Three books"},
            {
              ex:"'data.frame':\t3 obs. of  3 variables:\n $ title : chr  \"Dune\" \"Emma\" \"Holes\"\n $ pages : int  412 474 233\n $ rating: int  5 4 5\n[1] 373",
              label:"Output",
              mono:true
            },
            "The text starts with `\"` and ends with `\"` just before the `)`. Inside, each line of the file is one line of your code. Don’t put spaces after the commas inside the text: a CSV file doesn’t have them.",
            {h:"Your turn 2 · works on a phone · about 10 minutes"},
            "In the R scratchpad, add the three-book code under your `walks` code and run it. Expected: the output above, with a mean of 373 pages.",
            "Now break it on purpose. Change `474` to `474 pages` and run again:",
            {
              ex:"'data.frame':\t3 obs. of  3 variables:\n $ title : chr  \"Dune\" \"Emma\" \"Holes\"\n $ pages : chr  \"412\" \"474 pages\" \"233\"\n $ rating: int  5 4 5\n[1] NA\nWarning: argument is not numeric or logical: returning NA",
              label:"Expected output",
              mono:true
            },
            "One cell holds text, so the whole `pages` column arrived as `chr`: a column has one type (Lesson 6). `mean()` can’t average text, so it warns and gives `NA`. This happens with real files all the time: a unit typed into a cell, a note such as `n/a`, or a decimal comma. `str()` shows it at once. Change `474 pages` back to `474` before you go on."
          ]
        },
        {
          h:"Check what arrived",
          body:[
            "Never trust a file until you have looked at it. After `str()`, look at the numbers with `summary()`, and count the missing values:",
            {code:"summary(walks$minutes)\nis.na(walks$minutes)\nsum(is.na(walks$minutes))\ncolSums(is.na(walks))", lang:"r", label:"Summaries and missing values"},
            {
              ex:"   Min. 1st Qu.  Median    Mean 3rd Qu.    Max.     NAs \n  25.00   36.25   50.50   51.92   67.00   83.00       1 \n [1] FALSE FALSE FALSE FALSE FALSE FALSE FALSE FALSE FALSE FALSE FALSE FALSE\n[13]  TRUE\n[1] 1\n     id   route      km minutes weather \n      0       0       0       1       0 ",
              label:"Output",
              mono:true
            },
            {
              ol:[
                "`summary()` of a number column gives the smallest value (Min.), the quartiles, the median, the mean and the largest value (Max.), and the number of missing values: `NAs 1`. R before version 4.6 writes `NA's`. Lesson 10 explains quartiles in R.",
                "`is.na()` asks “is this missing?” of every value. Only the 13th is TRUE.",
                "`sum(is.na(…))` counts the TRUEs: 1 missing time (you did this in Lesson 4).",
                "`colSums(is.na(walks))` does the same for every column at once: it adds up the TRUEs in each column. Only `minutes` has a missing value."
              ]
            },
            "You can also run `summary(walks)` on the whole data frame. Each number column gets the same six numbers (and `NAs` if any are missing). For a text column such as `route`, R 4.6 shows different lines: `Length` (how many values), `N.unique` (how many different values), `N.blank` (how many empty cells), and `Min.nchar` and `Max.nchar` (the fewest and most letters in one value). Older versions of R show `Length`, `Class` and `Mode` instead.",
            "Look for warning signs:",
            {
              list:[
                "**A number column that arrived as `chr`.** Some cell holds text, as in Your turn 2.",
                "**Impossible values.** A negative distance or an age of 999 in `summary()` usually means a typo or a code for “unknown” (Unit 2, {{missing-values}}).",
                "**The wrong number of rows.** Compare `nrow()` with what you expected."
              ]
            },
            "When a file uses a code such as `n/a` for missing values, tell `read.csv()` with the argument **`na.strings`** (the texts that mean “missing”). Then the column stays numeric:",
            {
              code:"books <- read.csv(text = \"title,pages,rating\nDune,412,5\nEmma,n/a,4\nHoles,233,5\", na.strings = c(\"\", \"NA\", \"n/a\"))\nstr(books)\nmean(books$pages, na.rm = TRUE)",
              lang:"r",
              label:"n/a means missing"
            },
            {
              ex:"'data.frame':\t3 obs. of  3 variables:\n $ title : chr  \"Dune\" \"Emma\" \"Holes\"\n $ pages : int  412 NA 233\n $ rating: int  5 4 5\n[1] 322.5",
              label:"Output",
              mono:true
            },
            "`na.strings = c(\"\", \"NA\", \"n/a\")` says: an empty cell, `NA` and `n/a` all mean missing. The mean of the two known page counts is (412 + 233) ÷ 2 = 322.5.",
            {h:"Your turn 3 · works on a phone · about 8 minutes"},
            "In your three-book code, change `474` to `n/a` and run it. `pages` arrives as `chr` again. Then add `, na.strings = c(\"\", \"NA\", \"n/a\")` before the last `)` of the `read.csv()` line, and add `na.rm = TRUE` to the mean, as in the example above. Expected: `pages : int  412 NA 233` and `[1] 322.5`."
          ]
        },
        {
          h:"Files on a computer: the working directory",
          body:[
            "On a computer, R needs to find the file. It starts looking in one folder: the **[[working-directory-r|working directory]]**, R’s current folder. A file name on its own, like `\"walks.csv\"`, means “walks.csv in the working directory”. A **relative path** like `\"data/walks.csv\"` means “in the folder called data, inside the working directory”. `getwd()` (get working directory) shows where that is.",
            {
              fig:"<svg viewBox=\"0 0 340 300\"><text x=\"10\" y=\"20\">R looks inside its working directory</text><rect class=\"d-gold\" x=\"14\" y=\"36\" width=\"190\" height=\"36\" rx=\"8\" stroke-width=\"2\"/><text x=\"26\" y=\"59\">📁 walking-club</text><text class=\"s\" x=\"214\" y=\"52\">working directory</text><text class=\"s\" x=\"214\" y=\"68\">(getwd() shows it)</text><path class=\"d-soft\" d=\"M30,72 L30,236\" stroke-width=\"2\"/><path class=\"d-soft\" d=\"M30,104 L48,104\" stroke-width=\"2\"/><rect class=\"d-lup\" x=\"50\" y=\"88\" width=\"170\" height=\"32\" rx=\"6\" stroke-width=\"2\"/><text x=\"60\" y=\"109\">📄 analysis.R</text><path class=\"d-soft\" d=\"M30,152 L48,152\" stroke-width=\"2\"/><rect class=\"d-panel\" x=\"50\" y=\"136\" width=\"170\" height=\"32\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"60\" y=\"157\">📁 data</text><path class=\"d-soft\" d=\"M66,168 L66,196 L84,196\" stroke-width=\"2\"/><rect class=\"d-sage\" x=\"86\" y=\"180\" width=\"160\" height=\"32\" rx=\"6\" stroke-width=\"2\"/><text x=\"96\" y=\"201\">📄 walks.csv</text><path class=\"d-soft\" d=\"M30,236 L48,236\" stroke-width=\"2\"/><rect class=\"d-panel\" x=\"50\" y=\"220\" width=\"170\" height=\"32\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"60\" y=\"241\">📁 figures</text><text class=\"mono\" x=\"10\" y=\"280\">read.csv(\"data/walks.csv\")</text><text class=\"s\" x=\"10\" y=\"296\">a relative path: from the working directory down</text></svg>",
              alt:"A folder tree. The walking-club folder is the working directory. Inside it: analysis.R, a data folder containing walks.csv, and a figures folder. Below, the code read.csv(\"data/walks.csv\") is labeled as a relative path from the working directory down.",
              cap:"A project folder, with the data in a subfolder."
            },
            {
              list:[
                "**RStudio with a project** (Lesson 2). Opening the project sets the working directory to the project folder, so `\"data/walks.csv\"` works on any computer you copy the folder to. R for Data Science and Data Carpentry both recommend this.",
                "**Posit Cloud.** Each project has its own folder. Use **Upload** in the Files pane to put a file there.",
                "**Data Lab challenges.** The challenge’s files are listed above the box under **Files in R’s folder**, and that folder is the working directory, so `read.csv(\"survey.csv\")` finds the file directly."
              ]
            },
            {
              tip:"`setwd(\"C:/Users/…\")` changes the working directory, but a script that starts with your own folder path breaks on everyone else’s computer. Prefer projects and relative paths. R accepts forward slashes `/` in paths on Windows too."
            },
            "If R can’t find the file, it stops:",
            {
              ex:"Error: cannot open the connection\nWarning: cannot open file 'Walks.csv': No such file or directory",
              label:"Output when the file name is wrong",
              mono:true
            },
            "Check the spelling and the working directory. On Linux, in Posit Cloud and in the Data Lab, capitals count: `Walks.csv` isn’t `walks.csv`. Windows and macOS usually ignore capitals in file names, but matching the name exactly keeps your script working everywhere.",
            {h:"Your turn 4 · works on a phone · about 8 minutes"},
            "Open the Lab challenge below. Tap `survey.csv` above the box to look inside: 12 people, with their group, age, hours of study, score and an answer. Read it into `d` with `read.csv(\"survey.csv\")`, then store the number of rows in `n_people` and the mean age in `avg_age`. Press **Check**. If you get stuck, press **Hint**.",
            {lab:"dl-r-csv", t:"Challenge: Read a CSV. Read survey.csv, count its rows and take a mean (works on a phone)"}
          ]
        },
        {
          h:"When the separator isn’t a comma",
          body:[
            "Not every “CSV” uses commas. In countries that write decimals with a comma (4,5 for four and a half), files often put **semicolons** between values. Read those with **`read.csv2()`**, which expects `;` between values and `,` as the decimal mark.",
            {
              code:"d <- read.csv(text = \"name;age;score\nJo;31;45\nMo;28;35\")\nstr(d)\nd2 <- read.csv2(text = \"name;age;score\nJo;31;45\nMo;28;35\")\nstr(d2)",
              lang:"r",
              label:"Semicolons, read two ways"
            },
            {
              ex:"'data.frame':\t2 obs. of  1 variable:\n $ name.age.score: chr  \"Jo;31;45\" \"Mo;28;35\"\n'data.frame':\t2 obs. of  3 variables:\n $ name : chr  \"Jo\" \"Mo\"\n $ age  : int  31 28\n $ score: int  45 35",
              label:"Output",
              mono:true
            },
            "`read.csv()` looked for commas, found none, and kept each whole line as one value in one column. Its name, `name.age.score`, is the first line with the semicolons turned into periods. `read.csv2()` splits the lines correctly.",
            "If the file also has decimal commas, `read.csv()` finds those commas and splits the lines at them. Then you may see strange row names, the wrong number of columns, or an error. In every case, look at the file and use `read.csv2()`. Tab-separated files ([[tsv|TSV]]) use **`read.delim()`**.",
            {
              key:"Read a file into a data frame with `read.csv()`, then check it before you calculate: `str()` for the types, `summary()` and `colSums(is.na())` for odd values and missing ones. Fix problems in the reading step."
            }
          ]
        }
      ],
      try:[
        {
          id:"t3u7-l4-x9",
          type:"number",
          q:"A CSV file has 9 lines: a line of column names and 8 lines of data. After `d <- read.csv(\"file.csv\")`, what does `nrow(d)` give?",
          answer:8,
          tol:0,
          unit:"rows",
          why:"`read.csv()` uses the first line as the column names, so only the **8** data lines become rows.",
          wrongs:[
            {v:9, tol:0, why:"The first line holds the column names. It doesn’t become a row."},
            {v:1, tol:0, why:"`nrow()` counts rows, not header lines."}
          ],
          after:0
        },
        {
          id:"t3u7-l4-x2",
          type:"mcq",
          q:"Dmitri reads a file and `str()` shows `$ weight: chr \"61.5\" \"70.2\" \"n/a\" …`. What’s the most likely reason the weight column isn’t numeric?",
          options:[
            {
              t:"At least one cell holds text, such as `n/a`",
              ok:true,
              why:"So R kept the whole column as text: a column has one type. One non-number makes R keep the column as character. `read.csv(…, na.strings = c(\"\", \"NA\", \"n/a\"))` reads `n/a` as missing, and the column becomes numeric."
            },
            {t:"read.csv() always reads numbers with decimals as text", why:"It reads decimals with a period as numbers (`num`). Something in this column isn’t a number."},
            {t:"The column name is wrong", why:"The name doesn’t affect the type; the values do."},
            {t:"R can’t store weights over 60", why:"There’s no such limit; numbers can be any size."}
          ],
          after:2
        },
        {
          id:"t3u7-l3-x6",
          type:"order",
          q:"Put these steps in a sensible order for a new data frame `d` you were just sent.",
          items:[
            {t:"Run `str(d)` to see the rows, columns and types", why:"Always look at the structure first, so you know what you’re dealing with."},
            {t:"Run `head(d)` to see a few complete rows", why:"Real rows show what values actually look like."},
            {t:"Run `summary(d)` to spot odd minimums, maximums and NAs", why:"Summaries reveal impossible values (a negative age) and missing data before you analyze."},
            {t:"Calculate what you need, such as `mean(d$minutes)`", why:"Only once you trust the data do you start calculating."}
          ],
          after:2
        },
        {
          id:"t3u7-l4-x10",
          type:"mcq",
          q:"`colSums(is.na(d))` prints `name 0  age 3  town 0`. What does it tell you?",
          options:[
            {
              t:"Three values in the age column are missing",
              ok:true,
              why:"`is.na(d)` marks every missing cell TRUE, and `colSums()` adds up the TRUEs in each column. Only `age` has missing values: 3 of them."
            },
            {t:"The ages add up to 3", why:"`colSums()` here adds up TRUE/FALSE answers from `is.na()`, not the ages themselves. Each TRUE is a missing value."},
            {t:"Three rows are missing from the file", why:"The rows are there. In three of them, the age cell is empty."},
            {t:"The age column has 3 different values", why:"That would come from counting the values. These numbers count missing cells."}
          ],
          after:2
        },
        {
          id:"t3u7-l4-x1",
          type:"mcq",
          q:"Hana’s project folder (the working directory) contains `report.R` and a folder `raw`, and inside `raw` is `prices.csv`. Which line reads the file?",
          options:[
            {
              t:"`read.csv(\"raw/prices.csv\")`",
              ok:true,
              why:"A relative path from the working directory: into `raw`, then the file. It works wherever the project folder is copied."
            },
            {t:"`read.csv(\"prices.csv\")`", why:"That looks for prices.csv directly in the working directory, but it’s one folder down, in `raw`."},
            {
              t:"`read.csv(raw/prices.csv)`",
              why:"Without quotes, R reads `raw/prices.csv` as a calculation (an object called raw divided by…). File paths are text and go in quotes."
            },
            {t:"`read.csv(\"raw/prices\")`", why:"The file is called `prices.csv`: the `.csv` ending is part of its name, so R won’t find `prices` without it."}
          ],
          after:3
        },
        {
          id:"t3u7-l4-x11",
          type:"mcq",
          q:"Kenji reads a file from a colleague with `read.csv()`. `str()` shows `1 variable`, called `city.year.rain`, with values like `\"Lyon;2024;812\"`. What should he do?",
          options:[
            {
              t:"Read it again with `read.csv2()`",
              ok:true,
              why:"The file uses semicolons between values. `read.csv()` found no commas, so it kept each line as one value. `read.csv2()` expects semicolons."
            },
            {t:"Add `na.strings = c(\"\", \"NA\")`", why:"Nothing is missing. The values are glued together because the separator is a semicolon."},
            {
              t:"Use `as.numeric()` on the column",
              why:"The values are whole lines of text, such as `\"Lyon;2024;812\"`. They need to be split into columns when the file is read."
            },
            {
              t:"Ask for a new file, because this one is damaged",
              why:"Semicolon files are common and valid where decimals are written with a comma. Only the separator differs."
            }
          ],
          after:4
        },
        {
          id:"t3u7-l1-x6",
          type:"mcq",
          q:"Which of these can you do in this app’s Data Lab? Choose all that apply.",
          options:[
            {t:"Calculate a mean with `mean()`", ok:true, why:"`mean()` is part of base R, which the lab has."},
            {
              t:"Read the lab’s `survey.csv` with `read.csv()`",
              ok:true,
              why:"`read.csv()` is base R, and challenges list their files above the box, as in Your turn 4."
            },
            {t:"Draw a histogram with `hist()`", ok:true, why:"Base R charts work; they appear under the output. (You drew one in Unit 7; Lesson 11 says more.)"},
            {
              t:"Load ggplot2 with `library(ggplot2)`",
              why:"ggplot2 is a package that isn’t in the lab, which has base R only. Use R on a computer or Posit Cloud for it (Unit 9)."
            },
            {t:"Use dplyr’s `filter()`", why:"dplyr isn’t in the lab either. Its base R cousin `subset()` is, and Lesson 8 teaches it."}
          ],
          after:3
        }
      ],
      apply:{
        intro:"Read and check a CSV of your own. Do it on a phone with `text =`, or on a computer with a real file.",
        tasks:[
          {
            t:"Read and check a CSV",
            how:{
              phone:[
                "Works on a phone. In the R scratchpad, write a CSV of 4 to 6 rows about something you know with `read.csv(text = \"…\")`, as in Your turn 2. Include one number column and leave one cell empty (two commas next to each other).",
                "Run `str()`, `summary()` on the number column, and `colSums(is.na())` on the whole data frame.",
                "Check: the right number of rows, the types you expected, and one NA where you left the cell empty."
              ],
              win:[
                "Needs a computer with R and RStudio (Lesson 2). These steps are the same on Windows 10 and Windows 11. Choose **File → New Project → New Directory → New Project**, name it `walking-club`, and create it.",
                "Choose **File → New File → Text File**, paste the walks.csv text from this lesson, and save it as `walks.csv` in the project folder.",
                "In the Console, type `walks <- read.csv(\"walks.csv\")`, then `str(walks)`, `summary(walks$minutes)` and `colSums(is.na(walks))`.",
                "Check: 13 observations of 5 variables, and one NA in minutes."
              ],
              mac:[
                "Needs a computer with R and RStudio (Lesson 2). Choose **File → New Project → New Directory → New Project**, name it `walking-club`, and create it.",
                "Choose **File → New File → Text File**, paste the walks.csv text from this lesson, and save it as `walks.csv` in the project folder.",
                "In the Console, type `walks <- read.csv(\"walks.csv\")`, then `str(walks)`, `summary(walks$minutes)` and `colSums(is.na(walks))`.",
                "Check: 13 observations of 5 variables, and one NA in minutes."
              ],
              chromeos:[
                "In Posit Cloud, make a new project (Lesson 2).",
                "Choose **File → New File → Text File**, paste the walks.csv text, and save it as `walks.csv`. You can also **Upload** a file in the Files pane.",
                "In the Console, type `walks <- read.csv(\"walks.csv\")`, then `str(walks)`, `summary(walks$minutes)` and `colSums(is.na(walks))`.",
                "Check: 13 observations of 5 variables, and one NA in minutes."
              ]
            },
            write:"Rows and columns… Each column’s type… Missing values…"
          }
        ],
        proof:"A CSV read into R and checked: the number of rows, each column’s type and the missing values. The “Read a CSV” challenge solved."
      }
    },
    {
      id:"t3u7-l9",
      title:"Picking rows with a condition",
      minutes:95,
      hook:{
        q:"`walks` has 13 rows. You run `walks$km >= 5`. How many TRUE/FALSE answers does R print?",
        options:["2, one for each long walk", "13, one for each row", "5, one for each column", "1, the answer for the whole column"],
        answer:1,
        reveal:"R prints **13** answers, one for each row. A comparison on a column asks the question of every value, as it did with vectors in Lesson 4. Put those 13 answers in the rows part of `walks[ , ]`, and R keeps only the rows marked TRUE. This lesson shows that, the easier `subset()`, how to join two conditions, and a trap with missing values."
      },
      goals:[
        "Keep the rows that meet a condition with `d[condition, ]` and with `subset()`",
        "Join conditions with `&` (and), `|` (or) and `!` (not), and test for several values with `%in%`",
        "Explain why a missing value can add a row of `NA`s, and avoid it with `subset()` or `which()`",
        "Fix two common mistakes: a missing comma inside `[ , ]`, and wrong capitals in a name"
      ],
      read:[
        {book:"dcss", where:"R for Social Scientists, “Starting with Data” (section “Subsetting data frames”)"},
        {book:"r4ds", where:"Chapter 27, “A field guide to base R”, section “Selecting multiple elements with [”"}
      ],
      learn:[
        {
          h:"One question for every row",
          body:[
            {lead:"Picking the rows you need is one of the jobs you will do most often with data."},
            "**Time for this lesson:** about 15 minutes of reading and about 80 minutes of practice. The practice includes four Your turn tasks, two Lab challenges, the Try questions, the check questions and the Apply task. Everything **works on a phone**.",
            "In Lesson 4 you picked values from a vector with a question: `steps[steps > 7000]`. A data frame works the same way, with one change. The question goes in the **rows part** of `d[rows, columns]`, before the comma:",
            {code:"walks$km >= 5\nwalks[walks$km >= 5, ]\nlong <- walks[walks$km >= 5, ]\nnrow(long)", lang:"r", label:"Walks of 5 km or more"},
            {
              ex:" [1] FALSE FALSE FALSE  TRUE FALSE FALSE FALSE FALSE FALSE  TRUE FALSE FALSE\n[13] FALSE\n   id route  km minutes weather\n4   4 River 5.1      66    Rain\n10 10 River 6.0      74   Sunny\n[1] 2",
              label:"Output",
              mono:true
            },
            {
              ol:[
                "`walks$km >= 5` asks “is it 5 km or more?” of all 13 walks. Only rows 4 and 10 answer TRUE.",
                "Inside `walks[ , ]`, those 13 answers pick the rows. Nothing after the comma means “all columns”.",
                "`long <- …` stores the picked rows as a new data frame. The original `walks` doesn’t change.",
                "`nrow(long)` counts them: 2 walks."
              ]
            },
            "**Don’t forget the comma.** Without it, R thinks you are picking **columns**. `walks[walks$km >= 5]` gives `Error: undefined columns selected`, because it asks for 13 columns and `walks` has only 5.",
            {h:"Your turn 1 · works on a phone · about 8 minutes"},
            "Open the R scratchpad. Keep the `walks` lines from Lesson 7 at the top: from `walks <- read.csv(` down to the closing `\")`. If they are gone, copy them again from Lesson 7. Delete everything under them, including `str(walks)` if it is still there. Then add these lines and press **▶ Run**. The `[`, `]` and `,` keys are in the key row.",
            {lab:"dl-scratch", t:"Open the R scratchpad, a blank page for your own R code (works on a phone). To come back, use your browser’s Back button."},
            {code:"short <- walks[walks$km < 2.5, ]\nshort\nnrow(short)", lang:"r", label:"Add these lines"},
            {ex:"  id route  km minutes weather\n3  3  Park 2.0      27   Sunny\n9  9  Park 1.8      25    Rain\n[1] 2", label:"Expected output", mono:true},
            "Then delete the comma inside the brackets and run again. Read the error and its note, and put the comma back."
          ]
        },
        {
          h:"subset(): the same, easier to read",
          body:[
            "`subset()` does the same job. Its first argument is the data frame and its second is the condition. Inside `subset()` you can write the column names on their own, without `walks$`:",
            {code:"subset(walks, km >= 5)\nsubset(walks, route == \"Hill\")", lang:"r", label:"subset()"},
            {
              ex:"   id route  km minutes weather\n4   4 River 5.1      66    Rain\n10 10 River 6.0      74   Sunny\n   id route  km minutes weather\n2   2  Hill 3.5      61  Cloudy\n5   5  Hill 4.8      83   Sunny\n8   8  Hill 2.9      49    Rain\n11 11  Hill 4.1      70  Cloudy",
              label:"Output",
              mono:true
            },
            "The first line gives the same two rows as `walks[walks$km >= 5, ]`. The second keeps the four Hill walks. Remember from Lesson 3: `==` has two equals signs, and text comparisons are exact, capitals included. `route == \"hill\"` would find nothing.",
            "The row names on the left (2, 5, 8, 11) are the rows’ positions in `walks`, so you can always see where each row came from.",
            {h:"Your turn 2 · works on a phone · about 6 minutes"},
            "Under the `walks` lines, write one `subset()` line that keeps only the walks in the rain, and one that keeps the walks under 40 minutes. Run them and compare with the expected output.",
            {
              ex:"   id route  km minutes weather\n4   4 River 5.1      66    Rain\n8   8  Hill 2.9      49    Rain\n9   9  Park 1.8      25    Rain\n13 13 River 4.5      NA    Rain\n   id route  km minutes weather\n3   3  Park 2.0      27   Sunny\n6   6  Park 2.5      31  Cloudy\n9   9  Park 1.8      25    Rain\n12 12  Park 3.0      38   Sunny",
              label:"Expected output",
              mono:true
            },
            "The answer code is at the start of the next section."
          ]
        },
        {
          h:"Two conditions: and, or, not",
          body:[
            "**Answer to Your turn 2.** `subset(walks, weather == \"Rain\")` and `subset(walks, minutes < 40)`.",
            "To ask two questions at once, join them. These symbols are called **logical operators**:",
            {
              table:[
                ["Write", "Means", "Keeps a row when…"],
                ["`a & b`", "and", "both are TRUE"],
                ["`a | b`", "or", "at least one is TRUE"],
                ["`!a`", "not", "`a` is FALSE (it flips the answer)"],
                ["`x %in% c(\"Rain\", \"Cloudy\")`", "is one of", "x is any one of the listed values"]
              ]
            },
            {
              code:"subset(walks, route == \"Hill\" & minutes > 60)\nsubset(walks, weather %in% c(\"Rain\", \"Cloudy\") & km > 4)\nsubset(walks, !(route %in% c(\"Hill\", \"Park\")))",
              lang:"r",
              label:"Joining conditions"
            },
            {
              ex:"   id route  km minutes weather\n2   2  Hill 3.5      61  Cloudy\n5   5  Hill 4.8      83   Sunny\n11 11  Hill 4.1      70  Cloudy\n   id route  km minutes weather\n4   4 River 5.1      66    Rain\n11 11  Hill 4.1      70  Cloudy\n13 13 River 4.5      NA    Rain\n   id route  km minutes weather\n1   1 River 4.2      52   Sunny\n4   4 River 5.1      66    Rain\n7   7 River 3.8      47  Cloudy\n10 10 River 6.0      74   Sunny\n13 13 River 4.5      NA    Rain",
              label:"Output",
              mono:true
            },
            {
              ol:[
                "Hill walks that took more than 60 minutes: both conditions must be TRUE.",
                "Walks in rain or cloud that were longer than 4 km. `weather %in% c(\"Rain\", \"Cloudy\")` is a shorter way to write `weather == \"Rain\" | weather == \"Cloudy\"`.",
                "`!` flips the answer: walks that are **not** Hill or Park, which leaves the River walks. The parentheses make `!` apply to the whole question."
              ]
            },
            "The `|` key is in the Data Lab’s key row (look for `|>`, then delete the `>`; or find `|` on your phone’s symbol keyboard). On many Android keyboards, `&` and `%` are on the first page of symbols, after **?123**. On an iPhone, `&` is on the **123** page and `%` on the **#+=** page.",
            {h:"Your turn 3 · works on a phone · about 10 minutes"},
            "Write these three conditions yourself, one `subset()` line each, then run and compare. (1) River walks longer than 4 km. (2) Walks that were sunny **or** shorter than 2.5 km. (3) Walks that were **not** in the rain.",
            "Expected: (1) four rows, ids 1, 4, 10 and 13. (2) six rows, ids 1, 3, 5, 9, 10 and 12. (3) nine rows: every id except 4, 8, 9 and 13.",
            "If your count is different, check `&` against `|`, the capitals in `\"River\"` and `\"Sunny\"`, and the parentheses around a condition after `!`."
          ]
        },
        {
          h:"Missing values: the row of NAs",
          body:[
            "Walk 13 has no time. Watch what happens when you pick rows by minutes:",
            {code:"walks$minutes > 70\nwalks[walks$minutes > 70, ]\nsubset(walks, minutes > 70)", lang:"r", label:"A missing time"},
            {
              ex:" [1] FALSE FALSE FALSE FALSE  TRUE FALSE FALSE FALSE FALSE  TRUE FALSE FALSE\n[13]    NA\n   id route  km minutes weather\n5   5  Hill 4.8      83   Sunny\n10 10 River 6.0      74   Sunny\nNA NA  <NA>  NA      NA    <NA>\n   id route  km minutes weather\n5   5  Hill 4.8      83   Sunny\n10 10 River 6.0      74   Sunny",
              label:"Output",
              mono:true
            },
            "R can’t say whether walk 13 took more than 70 minutes, so the 13th answer is `NA`, not FALSE. Square brackets turn an `NA` answer into a **row full of NAs**. `subset()` keeps only the rows that are definitely TRUE, so it has no extra row.",
            "The function **`which()`** gives the **positions** of the TRUE answers and leaves the NAs out. So `walks[which(walks$minutes > 70), ]` also gives just the two real rows:",
            {code:"which(walks$minutes > 70)\nwalks[which(walks$minutes > 70), ]", lang:"r", label:"which()"},
            {ex:"[1]  5 10\n   id route  km minutes weather\n5   5  Hill 4.8      83   Sunny\n10 10 River 6.0      74   Sunny", label:"Output", mono:true},
            {
              warn:"If you see a row of NAs that you didn’t expect, a value in the column you tested is missing. Use `subset()` (or `which()` inside the brackets), and say in your report how many values were missing."
            },
            {h:"Your turn 4 · works on a phone · about 6 minutes"},
            "Under the `walks` lines, run `walks[walks$minutes < 40, ]` and then `subset(walks, minutes < 40)`. Expected: the first gives the four Park walks and a row of NAs; the second gives only the four Park walks. Explain the difference to yourself in one sentence."
          ]
        },
        {
          h:"Practice in the lab: pick rows and fix errors",
          body:[
            "Two Lab challenges use the survey file from Lesson 7. In the first, keep the people aged 30 or over and count them. The answer has the shape `older <- d[d$age >= 30, ]` or `older <- subset(d, age >= 30)`, and then `nrow()`.",
            {lab:"dl-r-subset", t:"Challenge: Pick rows. Keep the people aged 30 or over (works on a phone)"},
            "In the second, the code has two mistakes. Press ▶ Run, read the message, fix only that, and run again (Lesson 5). You should meet `undefined columns selected` first, which means a comma is missing inside `[ , ]`. Then you meet `object 'Yes' not found`, which means a name has the wrong capital. When both are fixed, the output is `[1] 75.83333`.",
            {lab:"dl-r-fix", t:"Challenge: Fix the errors. Read two error messages and fix the code (works on a phone)"},
            {
              key:"Put a TRUE/FALSE question in the rows part, `d[condition, ]`, or use `subset(d, condition)`. Join questions with `&`, `|` and `!`; use `%in%` for “one of these”. A missing value gives an NA row in `[ ]`, but not in `subset()`."
            }
          ]
        }
      ],
      try:[
        {
          id:"t3u7-l4-x4",
          type:"spot",
          q:"This code should keep the walks of 4 km or more and count them. Tap the parts that are wrong.",
          ask:"is wrong",
          mono:true,
          parts:[
            {t:"walks <- read.csv(\"walks.csv\")", flag:false, why:"Reads the file into a data frame: fine."},
            "\n",
            "long <- ",
            {
              t:"walks[walks$km => 4]",
              flag:true,
              why:"Two problems: R’s “greater than or equal” is `>=` (`=>` is a syntax error), and without the comma R would try to pick columns. Write `walks[walks$km >= 4, ]`."
            },
            "\n",
            "n_long <- ",
            {t:"nrow(long)", flag:false, why:"nrow() counts the rows of a data frame: right."},
            "\n",
            {t:"mean(walks$km >= 4)", flag:false, why:"A correct way to get the proportion of long walks (about 0.46)."}
          ],
          after:0
        },
        {
          id:"t3u7-l4-x3",
          type:"match",
          q:"Match each condition to what it keeps from `walks`.",
          pairs:[
            ["`route == \"Park\"`", "Only Park walks", "`==` tests for an exact match."],
            ["`km > 3 & km < 5`", "Walks between 3 and 5 km", "`&` needs both conditions to be TRUE."],
            [
              "`weather == \"Rain\" | weather == \"Cloudy\"`",
              "Walks in rain or cloud",
              "`|` needs at least one condition to be TRUE."
            ],
            [
              "`!(route %in% c(\"Hill\", \"Park\"))`",
              "Only River walks",
              "`!` flips the answer: not Hill and not Park leaves River."
            ]
          ],
          after:2
        },
        {
          id:"t3u7-l9-x1",
          type:"number",
          q:"How many rows does `subset(walks, route == \"River\" & km > 4)` keep? The River walks are 4.2, 5.1, 3.8, 6.0 and 4.5 km.",
          answer:4,
          tol:0,
          unit:"rows",
          why:"`&` needs both: a River walk **and** more than 4 km. Of the five River walks, 4.2, 5.1, 6.0 and 4.5 are over 4 km; 3.8 isn’t. So **4** rows.",
          wrongs:[
            {v:5, tol:0, why:"That counts every River walk. The 3.8 km walk fails the second condition, and `&` needs both."},
            {v:3, tol:0, why:"Walk 13 (4.5 km) counts too. Its time is missing, but this condition tests only route and km, so the answer for it is TRUE."}
          ],
          after:2
        },
        {
          id:"t3u7-l9-x2",
          type:"mcq",
          q:"Which line keeps the walks whose weather is **not** Sunny?",
          options:[
            {
              t:"`subset(walks, weather != \"Sunny\")`",
              ok:true,
              why:"`!=` asks “is it different?”, so every Cloudy and Rain walk is kept. `subset(walks, !(weather == \"Sunny\"))` works too."
            },
            {t:"`subset(walks, weather == !\"Sunny\")`", why:"`!` flips TRUE and FALSE. It can’t be used on text such as `\"Sunny\"`, so R stops with an error."},
            {
              t:"`subset(walks, weather == \"Cloudy\" & weather == \"Rain\")`",
              why:"One walk can’t be Cloudy and Rain at the same time, so `&` keeps nothing. You would need `|`."
            },
            {t:"`walks[walks$weather != \"Sunny\"]`", why:"The comma is missing, so R tries to pick columns and stops: undefined columns selected."}
          ],
          after:2
        },
        {
          id:"t3u7-l4-x6",
          type:"mcq",
          q:"`walks[walks$minutes > 70, ]` shows walks 5 and 10, plus a row full of `NA`. Why the extra row?",
          options:[
            {
              t:"Walk 13’s minutes is missing, so the test gives NA",
              ok:true,
              why:"“Is it over 70?” is NA, and [ ] turns an NA answer into a row of NAs. R can’t answer TRUE or FALSE for a missing value. `subset(walks, minutes > 70)` or `walks[which(walks$minutes > 70), ]` keep only the definite TRUEs."
            },
            {t:"There’s a blank line at the end of the file", why:"A blank last line doesn’t create an NA row in read.csv(). The NA comes from the comparison."},
            {t:"R adds a totals row", why:"Picking rows never adds a summary row."},
            {t:"The comma in `[ , ]` adds an empty row to the result", why:"The comma means “all columns”; it doesn’t add rows."}
          ],
          after:3
        },
        {
          id:"t3u7-l4-x8",
          type:"explain",
          q:"In the walking-club data, walk 13 has no recorded time. Explain why `walks[walks$minutes > 70, ]` shows an extra row full of NAs, and how to avoid it.",
          model:"`walks$minutes > 70` asks the question of every row and gives TRUE or FALSE, and `[ ]` keeps the TRUE rows. But walk 13’s time is missing, so R can’t say whether it was over 70: the answer for that row is NA, not FALSE. When a row position is NA, the brackets return a row filled with NAs. `subset(walks, minutes > 70)` or `walks[which(walks$minutes > 70), ]` keep only the rows that are definitely TRUE. Report the missing time too.",
          points:[
            "Says the condition gives one TRUE/FALSE per row",
            "Explains that the missing time makes the condition NA, not FALSE",
            "Says an NA row position returns a row of NAs",
            "Gives a fix: `subset()` or `which()`"
          ],
          after:3
        }
      ],
      apply:{
        intro:"Pick rows from data of your own. It **works on a phone** in the R scratchpad.",
        tasks:[
          {
            t:"Questions for your own data (works on a phone, about 15 minutes)",
            how:[
              "Use the small CSV you made in Lesson 7’s Apply task (or the `walks` data).",
              "Write three questions about it in plain words, such as “Which books have more than 300 pages?”. Make one of them need `&` or `|`.",
              "Turn each into a `subset()` line, run it, and check the rows by eye against the data.",
              "Store one result under a new name and count its rows with `nrow()`."
            ],
            write:"My three questions… The subset() lines… How many rows each kept…"
          }
        ],
        proof:"Three questions about your own data answered with `subset()`, one of them with two conditions, and the “Pick rows” and “Fix the errors” challenges solved."
      }
    },
    {
      id:"t3u7-l10",
      title:"Counting, new columns and sorting",
      minutes:100,
      hook:{
        q:"What does R give for `mean(c(TRUE, FALSE, TRUE, TRUE))`?",
        options:["An error: you can’t average TRUE and FALSE", "0.75", "TRUE, because most values are TRUE", "3"],
        answer:1,
        reveal:"It gives **0.75**. In arithmetic, R counts TRUE as 1 and FALSE as 0 (you used this in Unit 6 and Lesson 4). So the mean of TRUE/FALSE values is the **proportion** of TRUEs (3 out of 4), and the sum is the **count** (3). This lesson uses that to count rows in a data frame, then counts every value at once with `table()`, adds new columns and sorts rows."
      },
      goals:[
        "Count rows and find proportions with `sum()` and `mean()` of a condition, with `na.rm = TRUE` when values are missing",
        "Count every value of a column with `table()`, make a two-way table, and turn counts into proportions with `prop.table()`",
        "Add a calculated column with `$`, and change one value",
        "Sort rows with `order()`, and set the order of categories with `factor()`"
      ],
      read:[
        {book:"dcss", where:"R for Social Scientists, “Starting with Data” (section “Factors”)"},
        {book:"r4ds", where:"Chapter 27, “A field guide to base R”, section “Selecting multiple elements with [” (the part on sorting with order())"}
      ],
      learn:[
        {
          h:"Counting with sum() and mean()",
          body:[
            {lead:"Many questions about data start with “how many?” and “what share?”."},
            "**Time for this lesson:** about 20 minutes of reading and about 80 minutes of practice. The practice includes four Your turn tasks, one Lab challenge, the Try questions, the check questions and the Apply task. Everything **works on a phone**.",
            "A condition on a column gives one TRUE or FALSE for every row. `sum()` of those answers is a **count**, and `mean()` is a **proportion** (a share between 0 and 1):",
            {code:"sum(walks$km >= 4)\nmean(walks$km >= 4)\nmean(walks$weather == \"Rain\")", lang:"r", label:"How many, and what share?"},
            {ex:"[1] 6\n[1] 0.4615385\n[1] 0.3076923", label:"Output", mono:true},
            "So 6 of the 13 walks were 4 km or more: 6 ÷ 13 = 0.46, about 46%. And 4 of the 13 were in the rain: 0.31, about 31%. A proportion is between 0 and 1. Multiply by 100 only when you want to show a percentage.",
            "A missing value makes one comparison `NA`, and then the whole count is `NA`. Add `na.rm = TRUE` to count only the known values, and say how many were missing:",
            {code:"sum(walks$minutes > 60)\nsum(walks$minutes > 60, na.rm = TRUE)\nmean(walks$minutes > 60, na.rm = TRUE)", lang:"r", label:"With a missing time"},
            {ex:"[1] NA\n[1] 5\n[1] 0.4166667", label:"Output", mono:true},
            "5 of the 12 timed walks took more than 60 minutes (5 ÷ 12 = 0.42). Walk 13 has no time.",
            {h:"Your turn 1 · works on a phone · about 6 minutes"},
            "In the R scratchpad, keep the `walks` lines at the top and delete anything under them. Add three lines: the number of Park walks, the share of walks under 3 km, and the number of walks that took 50 minutes or less (with `na.rm = TRUE`).",
            {lab:"dl-scratch", t:"Open the R scratchpad, a blank page for your own R code (works on a phone). To come back, use your browser’s Back button."},
            {ex:"[1] 4\n[1] 0.3076923\n[1] 6", label:"Expected output", mono:true},
            "If your answers differ, check `==` (two equals signs), the capital P in `\"Park\"`, and `<=` for “50 or less”. The answer code is at the start of the next section."
          ]
        },
        {
          h:"table(): count every value at once",
          body:[
            "**Answer to Your turn 1.** `sum(walks$route == \"Park\")`, `mean(walks$km < 3)` and `sum(walks$minutes <= 50, na.rm = TRUE)`. Four walks are under 3 km (2.0, 2.5, 2.9 and 1.8), and 4 ÷ 13 = 0.31.",
            "`sum()` counts one value at a time. **`table()`** counts **every** value of a column at once. The result is a **frequency table**. Give it two columns, and you get a **two-way table** (a cross-table) that counts each pair:",
            {code:"table(walks$weather)\ntable(walks$route, walks$weather)", lang:"r", label:"Frequency tables"},
            {
              ex:"\nCloudy   Rain  Sunny \n     4      4      5 \n       \n        Cloudy Rain Sunny\n  Hill       2    1     1\n  Park       1    1     2\n  River      1    2     2",
              label:"Output",
              mono:true
            },
            "Read the two-way table by row and column: 2 of the Hill walks were cloudy, and 2 of the River walks were in the rain. The first column you give (route) makes the rows.",
            "To turn counts into proportions of the total, wrap the table in **`prop.table()`**. `round(…, 2)` keeps two decimals, and `sort()` puts the values in order:",
            {code:"round(prop.table(table(walks$weather)), 2)\nsort(table(walks$weather), decreasing = TRUE)", lang:"r", label:"Shares, and sorted counts"},
            {ex:"\nCloudy   Rain  Sunny \n  0.31   0.31   0.38 \n\n Sunny Cloudy   Rain \n     5      4      4 ", label:"Output", mono:true},
            "`decreasing = TRUE` puts the most common value first.",
            {
              warn:"**Two traps.** First, `table()` leaves out missing values. Add `useNA = \"ifany\"` to see how many there are: `table(walks$minutes > 60, useNA = \"ifany\")` shows FALSE 7, TRUE 5 and `<NA>` 1. Second, text comparisons are exact: `sum(walks$weather == \"rain\")` gives 0, because the file says `Rain`. If a count is surprisingly 0, run `table()` on the column: it shows the exact values that are there."
            },
            {h:"Your turn 2 · works on a phone · about 8 minutes"},
            "Under the `walks` lines, add: a table of the routes, a two-way table of weather (rows) by route (columns), and the routes as proportions, rounded to 2 decimals.",
            {
              ex:"\n Hill  Park River \n    4     4     5 \n        \n         Hill Park River\n  Cloudy    2    1     1\n  Rain      1    1     2\n  Sunny     1    2     2\n\n Hill  Park River \n 0.31  0.31  0.38 ",
              label:"Expected output",
              mono:true
            },
            "The answer code is at the start of the next section. Then solve the Lab challenge: count each answer in the survey and store the share of Yes answers.",
            {lab:"dl-r-table", t:"Challenge: Count answers. Count each answer and find the share of Yes (works on a phone)"}
          ]
        },
        {
          h:"Adding and changing columns",
          body:[
            "**Answer to Your turn 2.** `table(walks$route)`, `table(walks$weather, walks$route)` and `round(prop.table(table(walks$route)), 2)`. The two-way table is the one from the example, turned around.",
            "To add a column, give a new name after `$` and store a vector in it with `<-`. Because columns are vectors, a calculation happens row by row:",
            {
              code:"bakery <- data.frame(\n  item = c(\"Bread\", \"Scone\", \"Muffin\", \"Roll\", \"Bun\"),\n  price = c(3.2, 1.8, 2.5, 0.9, 1.5),\n  sold = c(40, 25, 32, 60, 18),\n  vegan = c(TRUE, FALSE, FALSE, TRUE, TRUE)\n)\nbakery$takings <- bakery$price * bakery$sold\nbakery\nsum(bakery$takings)",
              lang:"r",
              label:"Money taken for each item"
            },
            {
              ex:"    item price sold vegan takings\n1  Bread   3.2   40  TRUE     128\n2  Scone   1.8   25 FALSE      45\n3 Muffin   2.5   32 FALSE      80\n4   Roll   0.9   60  TRUE      54\n5    Bun   1.5   18  TRUE      27\n[1] 334",
              label:"Output",
              mono:true
            },
            "Each row’s price was multiplied by the same row’s number sold: bread 3.2 × 40 = 128. The new column appears at the right.",
            "To change one value, pick it and store a new one. `bakery$price[4] <- 1.0` changes the roll’s price (row 4) to 1.0. This changes the copy in R, not any file it came from. That is a good thing: Unit 2 explained why you {{raw-data-raw|keep raw data raw}}.",
            {h:"Your turn 3 · works on a phone · about 8 minutes"},
            "In the R scratchpad, add this small shop data frame under the `walks` lines. Then add a column `cost`, equal to price times quantity, print `shop`, and print the total cost.",
            {
              code:"shop <- data.frame(\n  item = c(\"Tea\", \"Rice\", \"Soap\"),\n  price = c(4.5, 12, 2.5),\n  qty = c(2, 1, 4)\n)",
              lang:"r",
              label:"Type this, then add your lines"
            },
            {ex:"  item price qty cost\n1  Tea   4.5   2    9\n2 Rice  12.0   1   12\n3 Soap   2.5   4   10\n[1] 31", label:"Expected output", mono:true},
            "In the `price` column, R shows `12.0` so that every price has the same number of decimals. Every cost is a whole number, so the `cost` column has no decimals."
          ]
        },
        {
          h:"Sorting rows with order()",
          body:[
            "**Answer to Your turn 3.** `shop$cost <- shop$price * shop$qty`, then `shop`, then `sum(shop$cost)`.",
            "**`order()`** answers the question “which position comes first, second, third…?”. Start with a vector of three numbers:",
            {code:"x <- c(30, 10, 20)\nsort(x)\norder(x)", lang:"r", label:"sort() and order()"},
            {ex:"[1] 10 20 30\n[1] 2 3 1", label:"Output", mono:true},
            {
              ol:[
                "`sort(x)` gives the **values** in order: 10, 20, 30.",
                "`order(x)` gives the **positions** in order: the smallest value is in position 2, then position 3, then position 1."
              ]
            },
            "Positions are exactly what the rows part of `d[rows, columns]` needs. So `order()` inside the brackets sorts whole rows:",
            {
              code:"order(bakery$takings, decreasing = TRUE)\nbakery[order(bakery$takings, decreasing = TRUE), c(\"item\", \"takings\")]",
              lang:"r",
              label:"Best sellers first"
            },
            {ex:"[1] 1 3 4 2 5\n    item takings\n1  Bread     128\n3 Muffin      80\n4   Roll      54\n2  Scone      45\n5    Bun      27", label:"Output", mono:true},
            "`order(…, decreasing = TRUE)` says: row 1 (bread) has the most takings, then row 3, 4, 2 and 5. Used as the rows part, it puts the rows in that order. The row names travel with their rows (1, 3, 4, 2, 5), which shows where each row came from. Without `decreasing = TRUE`, `order()` puts the smallest first.",
            {h:"Your turn 4 · works on a phone · about 6 minutes"},
            "Under your `shop` lines, print `order(shop$cost)`, then sort the shop rows from the cheapest cost to the most expensive.",
            {
              ex:"[1] 1 3 2\n  item price qty cost\n1  Tea   4.5   2    9\n3 Soap   2.5   4   10\n2 Rice  12.0   1   12",
              label:"Expected output (after the earlier lines)",
              mono:true
            },
            "Then add `decreasing = TRUE` and check that Rice comes first. The answer code is at the start of the next section."
          ]
        },
        {
          h:"Factors: categories in your own order",
          body:[
            "**Answer to Your turn 4.** `order(shop$cost)`, then `shop[order(shop$cost), ]`. With `decreasing = TRUE`: `shop[order(shop$cost, decreasing = TRUE), ]`.",
            "`table()` lists text values in alphabetical order. That is wrong for categories with a natural order, such as sizes or survey answers. A **[[r-factor|factor]]** stores a column of categories together with its allowed values, called **levels**, in an order you choose. Tables and charts then follow that order:",
            {
              code:"size <- c(\"small\", \"large\", \"small\", \"medium\")\ntable(size)\nsize <- factor(size, levels = c(\"small\", \"medium\", \"large\"))\ntable(size)",
              lang:"r",
              label:"Sizes in size order"
            },
            {ex:"size\n large medium  small \n     1      1      2 \nsize\n small medium  large \n     2      1      1 ", label:"Output", mono:true},
            "The counts are the same; only the order changed. Spell the levels exactly as they are in the data: a value that isn’t in `levels` becomes `NA`.",
            "Older R (before version 4.0) turned text into factors by itself when it made data frames. R 4.0 and later keep text as text unless you ask, which avoids many surprises.",
            {
              key:"`sum()` of a condition counts; `mean()` gives the proportion. `table()` counts every value; `prop.table()` turns counts into shares. `d$new <- …` adds a column. `d[order(d$x), ]` sorts rows. A factor fixes the order of categories."
            }
          ]
        }
      ],
      try:[
        {
          id:"t3u7-l4-x5",
          type:"number",
          q:"A survey data frame has 40 rows. `sum(d$answer == \"Yes\")` gives 14. What will `mean(d$answer == \"Yes\")` give?",
          answer:0.35,
          tol:0.001,
          unit:"",
          why:"mean() of a TRUE/FALSE vector is the proportion of TRUEs: 14 ÷ 40 = 0.35.",
          wrongs:[
            {v:35, tol:0.01, why:"That’s the percentage. mean() gives the proportion, between 0 and 1; multiply by 100 yourself for a percentage."},
            {v:14, tol:0, why:"That’s the count, which sum() gives. mean() divides it by the number of rows."},
            {v:0.14, tol:0.001, why:"That divides by 100 instead of by the 40 rows."}
          ],
          after:0
        },
        {
          id:"t3u7-l10-x1",
          type:"number",
          q:"In the two-way table `table(walks$route, walks$weather)`, the Park row is `1 1 2` under Cloudy, Rain and Sunny. How many Park walks are there in total?",
          answer:4,
          tol:0,
          unit:"walks",
          why:"Each number counts one route and weather pair. Park: 1 cloudy + 1 rainy + 2 sunny = **4** walks.",
          wrongs:[
            {v:2, tol:0, why:"2 is the number of sunny Park walks. Add the whole row: 1 + 1 + 2."},
            {v:13, tol:0, why:"13 is every walk. The Park row counts only the Park walks."}
          ],
          after:1
        },
        {
          id:"t3u7-l4-x7",
          type:"mcq",
          q:"Priya runs `table(d$color)` and gets `blue 12  Blue 3  red 9`. What does that tell her?",
          options:[
            {
              t:"The capitals are inconsistent: “blue” and “Blue” differ",
              ok:true,
              why:"They are counted separately: table() counts exact values, and capitals count. It’s a quick way to spot spelling variants before analyzing; tidy them (for example with `tolower()`) and count again."
            },
            {t:"There are 3 different shades of blue recorded in the data", why:"R isn’t judging colors; it’s counting two different spellings."},
            {t:"table() has made a mistake", why:"table() is exact. The data really contains both spellings."},
            {t:"She should use sum() instead", why:"sum() would count one value at a time and hide the variants that table() just revealed."}
          ],
          after:1
        },
        {
          id:"t3u7-l10-x2",
          type:"mcq",
          q:"`d` has columns `km` and `minutes`. Which line adds a column `speed`, in km per hour, to `d`?",
          options:[
            {t:"`d$speed <- d$km / (d$minutes / 60)`", ok:true, why:"A new name after `$` adds a column, and the calculation runs row by row. Minutes ÷ 60 gives hours."},
            {t:"`speed <- km / (minutes / 60)`", why:"`km` and `minutes` aren’t objects on their own; they are inside `d`. And this wouldn’t put anything into `d`."},
            {t:"`d$speed == d$km / (d$minutes / 60)`", why:"`==` asks “is it equal?”. It doesn’t store anything. Use `<-`."},
            {
              t:"`d[speed] <- d$km / (d$minutes / 60)`",
              why:"Inside brackets, a column name needs quotes: `d[\"speed\"]`. Without them, R looks for an object called speed. The `$` form is simpler."
            }
          ],
          after:2
        },
        {
          id:"t3u7-l10-x3",
          type:"number",
          q:"What is the first number that `order(c(8, 3, 5))` prints?",
          answer:2,
          tol:0,
          unit:"",
          why:"`order()` gives positions, smallest value first. The smallest value, 3, is in position **2**. The full answer is `2 3 1`.",
          wrongs:[
            {v:3, tol:0, why:"3 is the smallest **value**, which `sort()` would print first. `order()` prints its **position**: 2."},
            {v:1, tol:0, why:"Position 1 holds 8, the largest value, so it comes last."}
          ],
          after:3
        }
      ],
      apply:{
        intro:"Count, add a column and sort, in the R scratchpad. It **works on a phone**.",
        tasks:[
          {
            t:"Counts and a sorted list (works on a phone, about 15 minutes)",
            how:[
              "Use the `walks` data or a small data frame of your own with a text column and two number columns.",
              "Count one category with `sum()` and find its share with `mean()`. Then count all categories with `table()`, and turn the table into proportions with `prop.table()`.",
              "Add a calculated column with `$`, such as `walks$pace <- walks$minutes / walks$km` (minutes per km).",
              "Sort the rows by the new column with `order()`, and print the top three rows with `head(…, 3)`. For `walks` sorted by pace, the first three ids are 10, 7 and 1."
            ],
            write:"My count and share… My table… My new column… The top three rows after sorting…"
          }
        ],
        proof:"A count, a proportion, a frequency table, a calculated column and a sorted data frame from data you chose, and the “Count answers” challenge solved."
      }
    },
    {
      id:"t3u7-l5",
      title:"Summaries and fair group comparisons",
      minutes:85,
      hook:{
        q:"In the walking club’s data, Park walks have the lowest mean time: about 30 minutes, against about 60 for River walks. Is Park the quickest route to walk?",
        options:[
          "Yes: the lowest mean time means the quickest route",
          "Not necessarily: Park walks may simply be shorter",
          "No: means can’t be compared between groups",
          "Yes, if the difference is more than 10 minutes"
        ],
        answer:1,
        reveal:"**Not necessarily.** Park walks are also the shortest, about 2.3 km on average against 4.7 km for River walks. Total minutes mix up two things: how far and how fast. Minutes per km (the pace) compares like with like. This lesson calculates summaries in R, compares groups with `tapply()` and `aggregate()`, and ends with that fairer comparison."
      },
      goals:[
        "Calculate summaries with `mean()`, `median()`, `sd()`, `var()`, `range()`, `quantile()`, `IQR()` and `summary()`, with `na.rm = TRUE` when values are missing",
        "Compare groups with `tapply()`: values, then groups, then a function",
        "Use `aggregate()` with a formula such as `minutes ~ route`",
        "Make a fairer comparison with a rate, such as minutes per km, before comparing groups"
      ],
      read:[
        {book:"r4ds", where:"Chapter 27, “A field guide to base R”, section “Apply family”", note:"Short, and it shows how base R and the tidyverse relate."},
        {book:"dcss", where:"R for Social Scientists, “Starting with Data” (section “Inspecting data frames”)"}
      ],
      learn:[
        {
          h:"Summary statistics, one function each",
          body:[
            {lead:"Unit 5 built center and spread by hand. In R, each one is a single function."},
            "**Time for this lesson:** about 20 minutes of reading and about 65 minutes of practice. The practice includes four Your turn tasks, one Lab challenge, the Try questions, the check questions and the Apply task. Everything **works on a phone**.",
            {
              code:"mean(walks$minutes, na.rm = TRUE)\nmedian(walks$minutes, na.rm = TRUE)\nsd(walks$minutes, na.rm = TRUE)\nrange(walks$minutes, na.rm = TRUE)\nquantile(walks$minutes, na.rm = TRUE)\nIQR(walks$minutes, na.rm = TRUE)",
              lang:"r",
              label:"Center and spread of the walk times"
            },
            {ex:"[1] 51.91667\n[1] 50.5\n[1] 19.23755\n[1] 25 83\n   0%   25%   50%   75%  100% \n25.00 36.25 50.50 67.00 83.00 \n[1] 30.75", label:"Output", mono:true},
            "Walk 13 has no time, so each call needs `na.rm = TRUE` (Lesson 4). The 12 timed walks took 51.9 minutes on average, and the median was 50.5. The standard deviation was about 19 minutes. The fastest walk took 25 minutes and the slowest 83. The middle half took between 36.25 and 67 minutes, so the interquartile range (IQR) is 67 − 36.25 = 30.75.",
            {
              table:[
                ["Function", "Gives", "Note"],
                ["`mean()`, `median()`", "Center", "The median isn’t pulled by extreme values"],
                ["`sd()`, `var()`", "Standard deviation, variance", "Sample versions (divide by n − 1), like a spreadsheet’s STDEV.S"],
                ["`range()`", "Smallest and largest", "Two numbers"],
                ["`quantile()`", "Quartiles, or any percentile", "`quantile(x, 0.9)` gives the 90th percentile"],
                ["`IQR()`", "Q3 − Q1", "The spread of the middle half"],
                ["`summary()`", "Min, quartiles, median, mean, max, number of NAs", "No `na.rm` needed"]
              ]
            },
            "`quantile()` prints names above its values: `25%` is the first quartile (Q1), `50%` the median and `75%` the third quartile (Q3).",
            "**Quartiles differ between programs.** R’s default rule matches the Formula Lab’s and Excel’s QUARTILE.INC. Other programs and textbooks sometimes use other rules, so small differences are normal (Unit 5, {{percentiles-quartiles}}).",
            {h:"Your turn 1 · works on a phone · about 8 minutes"},
            "In the R scratchpad, keep the `walks` lines at the top and delete anything under them. Add a vector of cups of tea in one week, and summarize it:",
            {lab:"dl-scratch", t:"Open the R scratchpad, a blank page for your own R code (works on a phone). To come back, use your browser’s Back button."},
            {code:"cups <- c(2, 3, 1, 4, 2, 0, 3)\nsd(cups)\nquantile(cups)\nIQR(cups)\nsummary(cups)", lang:"r", label:"Add these lines"},
            {
              ex:"[1] 1.345185\n  0%  25%  50%  75% 100% \n 0.0  1.5  2.0  3.0  4.0 \n[1] 1.5\n   Min. 1st Qu.  Median    Mean 3rd Qu.    Max. \n  0.000   1.500   2.000   2.143   3.000   4.000 ",
              label:"Expected output",
              mono:true
            },
            "Check one number another way: Q3 − Q1 = 3 − 1.5 = 1.5, the same as `IQR(cups)`. If you like, type the seven numbers in the Formula Lab’s practice sheet and use =STDEV.S and =QUARTILE.INC to see the same values."
          ]
        },
        {
          h:"Comparing groups with tapply()",
          body:[
            "Which route takes longest? **`tapply()`** splits one column into groups by another column, and applies a function to each group. Its arguments come in this order: the **values**, then the **groups**, then the **function**:",
            {code:"tapply(walks$minutes, walks$route, mean, na.rm = TRUE)\ntable(walks$route)", lang:"r", label:"Mean time for each route"},
            {ex:" Hill  Park River \n65.75 30.25 59.75 \n\n Hill  Park River \n    4     4     5 ", label:"Output", mono:true},
            {
              fig:"<svg viewBox=\"0 0 340 330\"><defs><marker id=\"t3u7a5\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0,0 L10,5 L0,10 z\"/></marker></defs><text x=\"10\" y=\"20\">tapply(): split, apply, combine</text><text class=\"s\" x=\"10\" y=\"44\">1. split minutes by route</text><rect class=\"d-rose\" x=\"10\" y=\"54\" width=\"100\" height=\"62\" rx=\"8\" stroke-width=\"2\"/><text x=\"60\" y=\"74\" text-anchor=\"middle\">Hill</text><text class=\"s\" x=\"60\" y=\"92\" text-anchor=\"middle\">61 83 49 70</text><rect class=\"d-sage\" x=\"120\" y=\"54\" width=\"100\" height=\"62\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"74\" text-anchor=\"middle\">Park</text><text class=\"s\" x=\"170\" y=\"92\" text-anchor=\"middle\">27 31 25 38</text><rect class=\"d-lup\" x=\"230\" y=\"54\" width=\"100\" height=\"62\" rx=\"8\" stroke-width=\"2\"/><text x=\"280\" y=\"74\" text-anchor=\"middle\">River</text><text class=\"s\" x=\"280\" y=\"92\" text-anchor=\"middle\">52 66 47 74</text><text class=\"s\" x=\"280\" y=\"108\" text-anchor=\"middle\">(and NA)</text><path class=\"d-ink\" d=\"M60,118 L60,160\" stroke-width=\"2\" marker-end=\"url(#t3u7a5)\"/><path class=\"d-ink\" d=\"M170,118 L170,160\" stroke-width=\"2\" marker-end=\"url(#t3u7a5)\"/><path class=\"d-ink\" d=\"M280,118 L280,160\" stroke-width=\"2\" marker-end=\"url(#t3u7a5)\"/><text class=\"s\" x=\"10\" y=\"146\">2. mean()</text><text class=\"s\" x=\"10\" y=\"160\">of each</text><rect class=\"d-panel\" x=\"20\" y=\"166\" width=\"80\" height=\"34\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"60\" y=\"188\" text-anchor=\"middle\">65.75</text><rect class=\"d-panel\" x=\"130\" y=\"166\" width=\"80\" height=\"34\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"170\" y=\"188\" text-anchor=\"middle\">30.25</text><rect class=\"d-panel\" x=\"240\" y=\"166\" width=\"80\" height=\"34\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"280\" y=\"188\" text-anchor=\"middle\">59.75</text><path class=\"d-ink\" d=\"M60,202 L150,240\" stroke-width=\"2\" marker-end=\"url(#t3u7a5)\"/><path class=\"d-ink\" d=\"M170,202 L170,240\" stroke-width=\"2\" marker-end=\"url(#t3u7a5)\"/><path class=\"d-ink\" d=\"M280,202 L190,240\" stroke-width=\"2\" marker-end=\"url(#t3u7a5)\"/><text class=\"s\" x=\"10\" y=\"232\">3. combine</text><rect class=\"d-gold\" x=\"40\" y=\"246\" width=\"260\" height=\"56\" rx=\"8\" stroke-width=\"2\"/><text class=\"mono\" x=\"170\" y=\"268\" text-anchor=\"middle\"> Hill  Park River</text><text class=\"mono\" x=\"170\" y=\"290\" text-anchor=\"middle\">65.75 30.25 59.75</text><text class=\"s\" x=\"170\" y=\"322\" text-anchor=\"middle\">one value per group, with the group names</text></svg>",
              alt:"Three boxes split the minutes by route: Hill 61, 83, 49, 70; Park 27, 31, 25, 38; River 52, 66, 47, 74 and NA. Arrows lead to the mean of each: 65.75, 30.25, 59.75. These combine into one named result: Hill 65.75, Park 30.25, River 59.75.",
              cap:"tapply() splits the values by group, applies the function to each piece, and combines the answers."
            },
            {
              ol:[
                "`walks$minutes` is the values to summarize.",
                "`walks$route` says which group each value belongs to.",
                "`mean` is the function, written **without** parentheses: `tapply()` calls it once for each group.",
                "`na.rm = TRUE` comes last. `tapply()` passes it on to `mean()`. Without it, River’s mean would be `NA`, because walk 13 is a River walk."
              ]
            },
            "Always check how many values are in each group. `table(walks$route)` shows 4, 4 and 5 walks, and one River walk has no time. With so few walks, these means describe this club’s walks only.",
            {h:"Your turn 2 · works on a phone · about 6 minutes"},
            "Under the `walks` lines, find the **median** time for each route, and the mean **distance** (km) for each route.",
            {ex:" Hill  Park River \n 65.5  29.0  59.0 \n Hill  Park River \n3.825 2.325 4.720 ", label:"Expected output", mono:true},
            "The answer code is at the start of the next section."
          ]
        },
        {
          h:"aggregate() and the ~ formula",
          body:[
            "**Answer to Your turn 2.** `tapply(walks$minutes, walks$route, median, na.rm = TRUE)` and `tapply(walks$km, walks$route, mean)`. The km column has no missing values, so the second line doesn’t need `na.rm`.",
            "**`aggregate()`** does the same job and gives the answer as a data frame, which is handy for saving, sorting or charting. Its first argument is a **[[r-formula|formula]]**: `minutes ~ route` reads “minutes, grouped by route”. You met `~` in Unit 7, where `lm(score ~ hours)` meant “score, predicted from hours”. The `~` key is in the Data Lab’s key row.",
            {code:"aggregate(minutes ~ route, data = walks, FUN = mean)", lang:"r", label:"The same means, as a data frame"},
            {ex:"  route minutes\n1  Hill   65.75\n2  Park   30.25\n3 River   59.75", label:"Output", mono:true},
            {
              ol:[
                "`minutes ~ route`: the values on the left of `~`, the groups on the right.",
                "`data = walks` names the data frame, so the formula can use the column names on their own.",
                "`FUN = mean` names the function. `FUN` is written in capitals."
              ]
            },
            "`aggregate()` with a formula leaves out rows with missing values by itself, so it doesn’t need `na.rm = TRUE`.",
            {h:"Your turn 3 · works on a phone · about 6 minutes"},
            "Under the `walks` lines, use `aggregate()` to find the **median** distance for each type of weather.",
            {ex:"  weather   km\n1  Cloudy 3.65\n2    Rain 3.70\n3   Sunny 4.20", label:"Expected output", mono:true},
            "The answer code is at the start of the next section. Then solve the Lab challenge: the mean score for each group in the survey. Either `tapply()` or `aggregate()` passes.",
            {lab:"dl-r-groups", t:"Challenge: Compare groups. Store the mean score for each group (works on a phone)"}
          ]
        },
        {
          h:"Compare like with like",
          body:[
            "**Answer to Your turn 3.** `aggregate(km ~ weather, data = walks, FUN = median)`.",
            "Park walks look quickest. But they are also the shortest: the mean distance is 2.325 km for Park, 3.825 for Hill and 4.72 for River (Your turn 2). Less distance means less time, whatever the route. A fairer measure is the **pace**: minutes per km.",
            {code:"walks$pace <- walks$minutes / walks$km\nround(tapply(walks$pace, walks$route, mean, na.rm = TRUE), 1)", lang:"r", label:"Pace by route"},
            {ex:" Hill  Park River \n 17.2  13.1  12.5 ", label:"Output", mono:true},
            {
              ol:[
                "The first line adds a `pace` column (Lesson 9): each walk’s minutes divided by its km. Walk 13’s pace is NA.",
                "The second line takes the mean pace for each route and rounds it to one decimal."
              ]
            },
            "Now the story is different. Hill walks take about 17 minutes per km. The flat routes take about 12 to 13, and River is no slower than Park. Totals and averages answer different questions. Before you compare groups, ask whether they differ in size, length or time observed. If they do, compare a rate (Unit 1, {{percentages-rates|rates}}).",
            "And with four or five walks per route, these numbers describe this club’s walks. They aren’t firm facts about routes in general (Unit 7 covers {{standard-error-ci|uncertainty}}).",
            {h:"Your turn 4 · works on a phone · about 8 minutes"},
            "Under the `walks` lines, add the `pace` column as above. Then find the **median** pace for each route, rounded to 1 decimal, and the pace of the slowest walk with `max(walks$pace, na.rm = TRUE)`, rounded to 1 decimal.",
            {ex:" Hill  Park River \n 17.2  13.1  12.4 \n[1] 17.4", label:"Expected output", mono:true},
            "The slowest pace, 17.4 minutes per km, is walk 2, on the Hill route.",
            {
              key:"Each summary is one function; add `na.rm = TRUE` when values are missing. `tapply(values, groups, function)` and `aggregate(y ~ group, data = d, FUN = f)` compare groups. Check the group sizes, and compare a rate when groups differ in size or length."
            }
          ]
        }
      ],
      try:[
        {
          id:"t3u7-l5-x1",
          type:"mcq",
          q:"`x <- c(12, 15, NA, 18)`. What does `sd(x)` give?",
          options:[
            {
              t:"NA",
              ok:true,
              why:"Like mean(), sd() returns NA if any value is missing. Use `sd(x, na.rm = TRUE)` for the standard deviation of the three known values (3)."
            },
            {t:"3", why:"That’s `sd(x, na.rm = TRUE)`. Without na.rm, the missing value makes the answer NA."},
            {t:"An error", why:"sd() doesn’t stop with an error on NA; it returns NA."},
            {t:"0", why:"A missing value isn’t treated as zero, and the spread wouldn’t be 0 anyway."}
          ],
          after:0
        },
        {
          id:"t3u7-l5-x9",
          type:"number",
          q:"What does `IQR(c(1, 2, 4, 7, 9))` give? R’s default rule puts Q1 and Q3 here at the 2nd and 4th values.",
          answer:5,
          tol:0,
          unit:"",
          why:"Q1 is the 2nd value, 2. Q3 is the 4th value, 7. The IQR is Q3 − Q1 = 7 − 2 = **5**.",
          wrongs:[
            {v:8, tol:0, why:"8 is the range (9 − 1). The IQR uses the quartiles, not the smallest and largest values."},
            {v:4, tol:0, why:"4 is the median, Q2. The IQR is Q3 − Q1."}
          ],
          after:0
        },
        {
          id:"t3u7-l5-x2",
          type:"order",
          q:"Put the arguments of `tapply()` in the right order to get the mean score for each group of a data frame `d`.",
          items:[
            {t:"`d$score`: the values to summarize", why:"tapply() takes the values first."},
            {t:"`d$group`: what to split them by", why:"Second come the groups."},
            {t:"`mean`: the function to apply to each group", why:"Third, the function, written without parentheses: tapply() calls it for you."},
            {t:"`na.rm = TRUE`: passed on to mean()", why:"Any extra arguments come last and are handed to the function."}
          ],
          after:1
        },
        {
          id:"t3u7-l5-x10",
          type:"mcq",
          q:"`tapply(d$wait, d$clinic, mean)` gives `North 18.2  South NA`. What is the most likely reason for the NA?",
          options:[
            {
              t:"At least one South wait is missing",
              ok:true,
              why:"`mean()` gives NA when any value in the group is missing. Add `na.rm = TRUE` at the end of `tapply()`, and report how many waits were missing."
            },
            {t:"South has no patients at all", why:"A clinic with no rows wouldn’t appear in the result. South is there, so it has rows."},
            {t:"`tapply()` can only work out one group", why:"It works out every group; North has a mean."},
            {t:"The arguments are in the wrong order", why:"The order is right: values, then groups, then the function. A wrong order would affect every group."}
          ],
          after:1
        },
        {
          id:"t3u7-l5-x3",
          type:"mcq",
          q:"Two cafés: Café A served 900 customers in 30 days, Café B 600 in 15 days. `tapply(d$customers, d$cafe, sum)` gives A 900, B 600. What’s the fairer comparison?",
          options:[
            {
              t:"Customers per day: A 30, B 40",
              ok:true,
              why:"The cafés were observed for different lengths of time, so totals mislead. Per day, B was busier. Like pace for walks, a rate compares like with like."
            },
            {t:"Total customers: A is busier", why:"A was open twice as many days; the total mostly reflects that."},
            {t:"The median of the totals", why:"There are only two totals; summarizing them doesn’t fix the unequal time periods."},
            {t:"They can’t be compared", why:"They can, once you divide by the number of days."}
          ],
          after:3
        },
        {
          id:"t3u7-l5-x8",
          type:"explain",
          q:"In the walking-club data, Park walks have the lowest mean time (about 30 minutes). Explain why that doesn’t show Park is the quickest route to walk, and what fairer comparison R can make.",
          model:"Park walks are also the shortest, averaging about 2.3 km against about 3.8 km for Hill and 4.7 km for River, so they take less time partly because there’s less distance. Total minutes mix up length and speed. Dividing minutes by kilometers gives pace, minutes per km, which compares like with like: `walks$pace <- walks$minutes / walks$km`, then `tapply()` by route. By pace, River (12.5) and Park (13.1) are similar and Hill is slowest (17.2). With four or five walks per route, these describe this club only.",
          points:[
            "Says Park walks are shorter, so total time isn’t a fair comparison",
            "Proposes pace (minutes per km)",
            "Shows how to compute it in R, by route",
            "Notes the small numbers of walks, so results describe this club only"
          ],
          after:3
        }
      ],
      apply:{
        intro:"Summarize and compare groups in data you choose. It **works on a phone** in the R scratchpad.",
        tasks:[
          {
            t:"Summarize and compare (works on a phone, about 15 minutes)",
            how:[
              "Use the `walks` data or a small data frame of your own with a group column and a number column.",
              "Calculate the mean, median, standard deviation and IQR of the number column, with `na.rm = TRUE` where needed.",
              "Compare the groups with `tapply()` and with `aggregate()`, and count the group sizes with `table()`.",
              "Ask whether the groups differ in size, length or time. If they do, make a rate column with `$` and compare that instead."
            ],
            write:"Overall center and spread… Group means and group sizes… A fairer comparison, and what changed…"
          }
        ],
        proof:"Summaries of one number column, a group comparison with `tapply()` and `aggregate()`, a fairer comparison with a rate, and the “Compare groups” challenge solved."
      }
    },
    {
      id:"t3u7-l11",
      title:"Base R charts",
      minutes:85,
      hook:{
        q:"You run `hist(walks$minutes)` with nothing else inside the parentheses. What title does R put on the chart?",
        options:["No title", "“Histogram of walks$minutes”", "“minutes”", "“Walking club”"],
        answer:1,
        reveal:"R writes **“Histogram of walks$minutes”**: it builds the title from your code, and the x-axis label is `walks$minutes` too. That is fine while you explore, but nobody else wants to read code on a chart. This lesson draws four kinds of chart with one function each, and adds a title, axis labels and colors with arguments."
      },
      goals:[
        "Draw a histogram with `hist()`, and change its bins with `breaks`",
        "Compare groups with `boxplot(y ~ group, data = d)`",
        "Show two number columns together with `plot(x, y)`, and counts of categories with `barplot(table(x))`",
        "Label any chart with `main`, `xlab` and `ylab`, style it with `col` and `pch`, and save it as an image"
      ],
      read:[
        {book:"r4ds", where:"Chapter 27, “A field guide to base R”, section “Plots”", note:"Short: base R charts next to their ggplot2 versions."}
      ],
      learn:[
        {
          h:"A histogram with hist()",
          body:[
            {lead:"In base R, one function call draws one chart. Arguments add the labels."},
            "**Time for this lesson:** about 15 minutes of reading and about 70 minutes of practice. The practice includes four Your turn tasks, one Lab challenge, the Try questions, the check questions and the Apply task. Everything **works on a phone**.",
            "In the Data Lab, a chart appears under the Output: on a phone, scroll down after you press ▶ Run. In RStudio and Posit Cloud it appears in the **Plots** tab. You drew a histogram of simulated means in Unit 7. Here is one of the walk times, with a title and an axis label:",
            {code:"hist(walks$minutes, main = \"How long the walks took\", xlab = \"Minutes\")", lang:"r", label:"A labeled histogram"},
            {
              fig:"<svg viewBox=\"0 0 340 336\"><text x=\"170\" y=\"24\" text-anchor=\"middle\">How long the walks took</text><text class=\"s\" x=\"232\" y=\"44\">← main =</text><path class=\"d-ink\" d=\"M50,250 L320,250\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M50,250 L50,70\" stroke-width=\"1.5\"/><rect class=\"d-lup\" x=\"56\" y=\"170\" width=\"36\" height=\"80\" stroke-width=\"1.5\"/><rect class=\"d-lup\" x=\"92\" y=\"170\" width=\"36\" height=\"80\" stroke-width=\"1.5\"/><rect class=\"d-lup\" x=\"128\" y=\"170\" width=\"36\" height=\"80\" stroke-width=\"1.5\"/><rect class=\"d-lup\" x=\"164\" y=\"210\" width=\"36\" height=\"40\" stroke-width=\"1.5\"/><rect class=\"d-lup\" x=\"200\" y=\"130\" width=\"36\" height=\"120\" stroke-width=\"1.5\"/><rect class=\"d-lup\" x=\"236\" y=\"210\" width=\"36\" height=\"40\" stroke-width=\"1.5\"/><rect class=\"d-lup\" x=\"272\" y=\"210\" width=\"36\" height=\"40\" stroke-width=\"1.5\"/><text class=\"s\" x=\"56\" y=\"268\" text-anchor=\"middle\">20</text><text class=\"s\" x=\"128\" y=\"268\" text-anchor=\"middle\">40</text><text class=\"s\" x=\"200\" y=\"268\" text-anchor=\"middle\">60</text><text class=\"s\" x=\"272\" y=\"268\" text-anchor=\"middle\">80</text><text class=\"s\" x=\"44\" y=\"254\" text-anchor=\"end\">0</text><text class=\"s\" x=\"44\" y=\"174\" text-anchor=\"end\">2</text><text class=\"s\" x=\"44\" y=\"94\" text-anchor=\"end\">4</text><text class=\"s\" x=\"22\" y=\"130\" text-anchor=\"middle\">Fre-</text><text class=\"s\" x=\"22\" y=\"146\" text-anchor=\"middle\">quency</text><text x=\"180\" y=\"292\" text-anchor=\"middle\">Minutes</text><text class=\"s\" x=\"232\" y=\"292\">← xlab =</text><text class=\"s\" x=\"10\" y=\"312\">Bins 10 wide (R chose them): 20–30 has</text><text class=\"s\" x=\"10\" y=\"328\">2 walks, 60–70 has 3.</text></svg>",
              alt:"A histogram titled How long the walks took, labeled as set by main. The x-axis, labeled Minutes as set by xlab, runs from 20 to 90 in bins of 10. Bar heights: 2, 2, 2, 1, 3, 1, 1. The y-axis is Frequency.",
              cap:"`main` sets the title and `xlab` the x-axis label; R picks the bins unless you set `breaks`."
            },
            {
              ol:[
                "The first argument, `walks$minutes`, is the number column to draw. R leaves out the missing time.",
                "`main` sets the title at the top.",
                "`xlab` sets the label under the x-axis. Include the unit, here minutes. The y-axis says **Frequency**: the number of walks in each bar."
              ]
            },
            "R chose bins 10 minutes wide, from 20 to 90. Each bar counts the walks in one bin: 2 walks between 20 and 30 minutes, and 3 between 60 and 70. The argument **`breaks`** asks for a different number of bins. R treats the number as a suggestion and picks round values close to it, so the bins stay easy to read. The width of the bins changes how a histogram looks (Unit 4, {{distributions|bin width}}).",
            {h:"Your turn 1 · works on a phone · about 8 minutes"},
            "In the R scratchpad, keep the `walks` lines at the top and delete anything under them. Add the `hist()` line above and press **▶ Run**. Scroll down to see the chart; it should match the drawing. Then add `breaks = 4` inside the parentheses, after a comma, and run again:",
            {lab:"dl-scratch", t:"Open the R scratchpad, a blank page for your own R code (works on a phone). To come back, use your browser’s Back button."},
            {code:"hist(walks$minutes, breaks = 4, main = \"How long the walks took\", xlab = \"Minutes\")", lang:"r", label:"Change the line to this"},
            "Expected: four bars, each 20 minutes wide: 20–40, 40–60, 60–80 and 80–100. Their heights are 4, 3, 4 and 1. Which version shows the shape of the data better? With only 12 walks, there is no single right answer."
          ]
        },
        {
          h:"A boxplot for comparing groups",
          body:[
            "A **[[boxplot|boxplot]]** shows the median, the middle half and the spread of each group side by side. `boxplot()` uses the same `~` formula as `aggregate()` (Lesson 10): the number column on the left, the groups on the right.",
            {
              code:"walks$pace <- walks$minutes / walks$km\nboxplot(pace ~ route, data = walks,\n  main = \"Pace by route\", ylab = \"Minutes per km\")",
              lang:"r",
              label:"Pace by route"
            },
            {
              fig:"<svg viewBox=\"0 0 340 330\"><text x=\"180\" y=\"22\" text-anchor=\"middle\">Pace by route</text><path class=\"d-ink\" d=\"M60,44 L60,250 L330,250\" stroke-width=\"1.5\" fill=\"none\"/><path class=\"d-ink\" d=\"M55,250.0 L60,250.0\" stroke-width=\"1\"/><text class=\"s\" x=\"51\" y=\"254.0\" text-anchor=\"end\">12</text><path class=\"d-ink\" d=\"M55,216.7 L60,216.7\" stroke-width=\"1\"/><text class=\"s\" x=\"51\" y=\"220.7\" text-anchor=\"end\">13</text><path class=\"d-ink\" d=\"M55,183.3 L60,183.3\" stroke-width=\"1\"/><text class=\"s\" x=\"51\" y=\"187.3\" text-anchor=\"end\">14</text><path class=\"d-ink\" d=\"M55,150.0 L60,150.0\" stroke-width=\"1\"/><text class=\"s\" x=\"51\" y=\"154.0\" text-anchor=\"end\">15</text><path class=\"d-ink\" d=\"M55,116.7 L60,116.7\" stroke-width=\"1\"/><text class=\"s\" x=\"51\" y=\"120.7\" text-anchor=\"end\">16</text><path class=\"d-ink\" d=\"M55,83.3 L60,83.3\" stroke-width=\"1\"/><text class=\"s\" x=\"51\" y=\"87.3\" text-anchor=\"end\">17</text><path class=\"d-ink\" d=\"M55,50.0 L60,50.0\" stroke-width=\"1\"/><text class=\"s\" x=\"51\" y=\"54.0\" text-anchor=\"end\">18</text><text class=\"s\" x=\"14\" y=\"130\" text-anchor=\"middle\">Min</text><text class=\"s\" x=\"14\" y=\"146\" text-anchor=\"middle\">per</text><text class=\"s\" x=\"14\" y=\"162\" text-anchor=\"middle\">km</text><path class=\"d-ink\" d=\"M105,69.0 L105,71.3 M105,83.8 L105,86.8 M93,69.0 L117,69.0 M93,86.8 L117,86.8\" stroke-width=\"1.5\"/><rect class=\"d-rose\" x=\"75\" y=\"71.3\" width=\"60\" height=\"12.5\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M75,77.3 L135,77.3\" stroke-width=\"3.5\"/><text x=\"105\" y=\"270\" text-anchor=\"middle\">Hill</text><path class=\"d-ink\" d=\"M195,187.0 L195,193.5 M195,232.2 L195,236.7 M183,187.0 L207,187.0 M183,236.7 L207,236.7\" stroke-width=\"1.5\"/><rect class=\"d-lup\" x=\"165\" y=\"193.5\" width=\"60\" height=\"38.7\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M165,213.9 L225,213.9\" stroke-width=\"3.5\"/><text x=\"195\" y=\"270\" text-anchor=\"middle\">Park</text><path class=\"d-ink\" d=\"M285,218.6 L285,228.0 M285,238.3 L285,238.9 M273,218.6 L297,218.6 M273,238.9 L297,238.9\" stroke-width=\"1.5\"/><rect class=\"d-lup\" x=\"255\" y=\"228.0\" width=\"60\" height=\"10.3\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M255,237.5 L315,237.5\" stroke-width=\"3.5\"/><text x=\"285\" y=\"270\" text-anchor=\"middle\">River</text><text class=\"s\" x=\"195\" y=\"292\" text-anchor=\"middle\">route (4 timed walks each)</text><text class=\"s\" x=\"10\" y=\"312\">Thick line: median. Box: middle half.</text><text class=\"s\" x=\"10\" y=\"326\">Whiskers: lowest and highest pace.</text></svg>",
              alt:"A boxplot titled Pace by route. The y-axis shows minutes per km from 12 to 18. Hill’s box is high up, between about 17.0 and 17.4, with its median at 17.2. Park’s box runs from about 12.5 to 13.7, median 13.1. River’s box is lowest and narrow, about 12.35 to 12.7, median 12.4. Each route has 4 timed walks.",
              cap:"Drawn from R’s own numbers for this boxplot. The Hill box is far above the other two."
            },
            {
              ol:[
                "The first line adds the `pace` column (Lesson 10). The second and third lines are one command: R keeps reading until the parentheses close.",
                "`pace ~ route` makes one box for each route.",
                "The thick line in each box is the median. The box covers the middle half of the values, from Q1 to Q3. The lines above and below (the **whiskers**) reach the lowest and highest values here."
              ]
            },
            "The Hill box is far above the other two: hill walks are slower per km. But each box is drawn from only four timed walks, so say that when you show the chart.",
            {h:"Your turn 2 · works on a phone · about 6 minutes"},
            "Under the `walks` lines, add the two pace lines above and run them. Your chart should look like the drawing. Then draw a second boxplot of **minutes** by **weather**, with a title and a y-axis label that you choose. Expected: three boxes, Cloudy, Rain and Sunny, in alphabetical order."
          ]
        },
        {
          h:"A scatterplot with plot()",
          body:[
            "A **[[scatterplot|scatterplot]]** shows two number columns together: one dot for each row. `plot(x, y)` puts the first column across and the second up:",
            {
              code:"plot(walks$km, walks$minutes, main = \"Longer walks take longer\",\n  xlab = \"Distance (km)\", ylab = \"Minutes\", pch = 19)",
              lang:"r",
              label:"Minutes against distance"
            },
            {
              fig:"<svg viewBox=\"0 0 340 336\"><text x=\"190\" y=\"22\" text-anchor=\"middle\">Longer walks take longer</text><path class=\"d-ink\" d=\"M60,34 L60,250 L330,250\" stroke-width=\"1.5\" fill=\"none\"/><path class=\"d-ink\" d=\"M87.0,250 L87.0,255\" stroke-width=\"1\"/><text class=\"s\" x=\"87.0\" y=\"269\" text-anchor=\"middle\">2</text><path class=\"d-ink\" d=\"M141.0,250 L141.0,255\" stroke-width=\"1\"/><text class=\"s\" x=\"141.0\" y=\"269\" text-anchor=\"middle\">3</text><path class=\"d-ink\" d=\"M195.0,250 L195.0,255\" stroke-width=\"1\"/><text class=\"s\" x=\"195.0\" y=\"269\" text-anchor=\"middle\">4</text><path class=\"d-ink\" d=\"M249.0,250 L249.0,255\" stroke-width=\"1\"/><text class=\"s\" x=\"249.0\" y=\"269\" text-anchor=\"middle\">5</text><path class=\"d-ink\" d=\"M303.0,250 L303.0,255\" stroke-width=\"1\"/><text class=\"s\" x=\"303.0\" y=\"269\" text-anchor=\"middle\">6</text><path class=\"d-ink\" d=\"M55,220.0 L60,220.0\" stroke-width=\"1\"/><text class=\"s\" x=\"51\" y=\"224.0\" text-anchor=\"end\">30</text><path class=\"d-ink\" d=\"M55,160.0 L60,160.0\" stroke-width=\"1\"/><text class=\"s\" x=\"51\" y=\"164.0\" text-anchor=\"end\">50</text><path class=\"d-ink\" d=\"M55,100.0 L60,100.0\" stroke-width=\"1\"/><text class=\"s\" x=\"51\" y=\"104.0\" text-anchor=\"end\">70</text><path class=\"d-ink\" d=\"M55,40.0 L60,40.0\" stroke-width=\"1\"/><text class=\"s\" x=\"51\" y=\"44.0\" text-anchor=\"end\">90</text><text class=\"s\" x=\"14\" y=\"140\" text-anchor=\"middle\">Min-</text><text class=\"s\" x=\"14\" y=\"156\" text-anchor=\"middle\">utes</text><text x=\"195\" y=\"290\" text-anchor=\"middle\">Distance (km)</text><circle class=\"d-inkf\" cx=\"205.8\" cy=\"154.0\" r=\"4.5\"/><rect class=\"d-rose\" x=\"162.5\" y=\"121.5\" width=\"11\" height=\"11\" stroke-width=\"1.5\"/><circle class=\"d-inkf\" cx=\"87.0\" cy=\"229.0\" r=\"4.5\"/><circle class=\"d-inkf\" cx=\"254.4\" cy=\"112.0\" r=\"4.5\"/><rect class=\"d-rose\" x=\"232.7\" y=\"55.5\" width=\"11\" height=\"11\" stroke-width=\"1.5\"/><circle class=\"d-inkf\" cx=\"114.0\" cy=\"217.0\" r=\"4.5\"/><circle class=\"d-inkf\" cx=\"184.2\" cy=\"169.0\" r=\"4.5\"/><rect class=\"d-rose\" x=\"130.1\" y=\"157.5\" width=\"11\" height=\"11\" stroke-width=\"1.5\"/><circle class=\"d-inkf\" cx=\"76.2\" cy=\"235.0\" r=\"4.5\"/><circle class=\"d-inkf\" cx=\"303.0\" cy=\"88.0\" r=\"4.5\"/><rect class=\"d-rose\" x=\"194.9\" y=\"94.5\" width=\"11\" height=\"11\" stroke-width=\"1.5\"/><circle class=\"d-inkf\" cx=\"141.0\" cy=\"196.0\" r=\"4.5\"/><rect class=\"d-rose\" x=\"70\" y=\"304\" width=\"11\" height=\"11\" stroke-width=\"1.5\"/><text class=\"s\" x=\"88\" y=\"314\">Hill walk</text><circle class=\"d-inkf\" cx=\"75\" cy=\"327\" r=\"4.5\"/><text class=\"s\" x=\"88\" y=\"331\">River or Park walk</text></svg>",
              alt:"A scatterplot titled Longer walks take longer. Distance in km runs across from 2 to 6, minutes up from 30 to 90. Twelve dots rise from the lower left (1.8 km, 25 minutes) to the upper right (6.0 km, 74 minutes). The four Hill walks are drawn as squares and sit higher than the other dots at the same distance.",
              cap:"In R, all twelve dots look the same. Here the Hill walks are drawn as squares so you can find them; Lesson 12 comes back to them."
            },
            "`pch = 19` draws solid dots instead of R’s default open circles (`pch` is short for “plot character”). Walk 13 has no time, so it has no dot. Longer walks took longer: the dots rise from left to right. Lesson 12 measures how closely they follow a straight line.",
            {h:"Your turn 3 · works on a phone · about 6 minutes"},
            "Under the `walks` lines, type the `plot()` command above (two lines) and run it. Check that you have 12 dots. Then remove `pch = 19` and run again, to see R’s default open circles."
          ]
        },
        {
          h:"A bar chart of counts",
          body:[
            "For a text column, count first with `table()` (Lesson 9), then draw the counts with **`barplot()`**:",
            {code:"barplot(table(walks$weather), main = \"Weather on walks\",\n  ylab = \"Number of walks\", col = \"gray\")", lang:"r", label:"Counts of each weather"},
            "The chart has three bars: Cloudy 4, Rain 4 and Sunny 5. `col = \"gray\"` fills them gray. R knows 657 color names, such as `\"steelblue\"` and `\"orange\"`, and `colors()` lists them all.",
            {
              table:[
                ["Chart", "Base R", "Shows"],
                ["[[histogram-chart|Histogram]]", "`hist(x)`", "The shape of one number column"],
                ["[[boxplot|Boxplot]]", "`boxplot(y ~ group, data = d)`", "A number column compared across groups"],
                ["[[scatterplot|Scatterplot]]", "`plot(x, y)`", "Two number columns together"],
                ["Bar chart", "`barplot(table(x))`", "Counts of each category"]
              ]
            },
            {
              table:[
                ["Argument", "Sets", "Example"],
                ["`main`", "The title", "`main = \"Pace by route\"`"],
                ["`xlab`, `ylab`", "The axis labels (include units)", "`xlab = \"Distance (km)\"`"],
                ["`col`", "The fill or dot color", "`col = \"gray\"`"],
                ["`pch`", "The dot shape in `plot()`", "`pch = 19` (solid dots)"],
                ["`breaks`", "The bins of a histogram", "`breaks = 4`"]
              ]
            },
            "Unit 4’s {{chart-types}} helps you choose the right chart for a question.",
            {h:"Your turn 4 · works on a phone · about 10 minutes"},
            "Under the `walks` lines, draw a bar chart of the **routes**, with a title, a y-axis label and a color of your choice. Expected: three bars, Hill 4, Park 4 and River 5.",
            "Then solve the Lab challenge: a histogram of hours of study with the exact title and x-axis label it asks for. **Check** reads your labels, so copy their spelling and capitals.",
            {lab:"dl-r-hist", t:"Challenge: A histogram. Draw a labeled histogram of hours (works on a phone)"}
          ]
        },
        {
          h:"Saving a chart",
          body:[
            "On a phone, the easiest way to keep a chart from the Data Lab is a screenshot. On a computer you have two ways:",
            {
              list:[
                "**In RStudio or Posit Cloud:** in the Plots tab, choose **Export → Save as Image**, pick a size and a file name, and save.",
                "**From a script:** wrap the chart code between `png()` and `dev.off()`. The image is saved in the working directory (Lesson 7), and nothing appears on screen."
              ]
            },
            {
              code:"png(\"pace.png\", width = 800, height = 600)\nboxplot(pace ~ route, data = walks,\n  main = \"Pace by route\", ylab = \"Minutes per km\")\ndev.off()",
              lang:"r",
              label:"Save a chart as a file (on a computer)"
            },
            "`png()` opens an image file 800 pixels wide and 600 pixels high. The chart is drawn into it. `dev.off()` closes the file (“device off”); until then, the image isn’t finished. `dev.off()` also prints a short line about R’s drawing devices, such as `null device 1`. The exact words may differ: in the Data Lab you may see `canvas 2` or `pdf 2`, depending on what you ran before. You can ignore this line. In the Data Lab this code runs, but there is no file to keep.",
            {
              key:"One function, one chart: `hist()`, `boxplot()`, `plot()`, `barplot()`. Always set `main`, `xlab` and `ylab`, with units. Say how many values each chart is drawn from."
            }
          ]
        }
      ],
      try:[
        {
          id:"t3u7-l5-x5",
          type:"spot",
          q:"Oluwaseun wants a histogram of `d$age` with the title “Ages” and the x-axis label “Age (years)”. Tap the parts that are wrong.",
          ask:"is wrong",
          mono:true,
          parts:[
            {t:"hist(", flag:false, why:"hist() is the right function for a histogram."},
            {t:"d$age", flag:false, why:"The numeric column to draw: fine."},
            ", ",
            {t:"title = \"Ages\"", flag:true, why:"The title argument is `main`, not `title`. Write `main = \"Ages\"`."},
            ", ",
            {t:"xlab = \"Age (years)\"", flag:false, why:"xlab sets the x-axis label, with units: right."},
            {t:")", flag:false, why:"The closing parenthesis ends the call: fine."}
          ],
          after:0
        },
        {
          id:"t3u7-l11-x1",
          type:"number",
          q:"With `breaks = 4`, R draws the walk times in four bins: 20–40, 40–60, 60–80 and 80–100. The 12 times are 52, 61, 27, 66, 83, 31, 47, 49, 25, 74, 70 and 38. How many walks are in the 40–60 bin? (R counts a time of exactly 40 or 60 in the lower bin.)",
          answer:3,
          tol:0,
          unit:"walks",
          why:"Between 40 and 60 there are 52, 47 and 49: **3** walks. (61 and 66 are in 60–80.)",
          wrongs:[
            {v:4, tol:0, why:"4 is the count for 20–40 (27, 31, 25, 38) or for 60–80 (61, 66, 74, 70). Look only for times above 40 and up to 60."},
            {v:2, tol:0, why:"Check again: 52, 47 and 49 are all between 40 and 60."}
          ],
          after:0
        },
        {
          id:"t3u7-l11-x2",
          type:"mcq",
          q:"Ana wants one box for each **class** in a boxplot of `score`. Which line does it?",
          options:[
            {
              t:"`boxplot(score ~ class, data = d)`",
              ok:true,
              why:"The number column goes on the left of `~` and the groups on the right, with `data = d` naming the data frame."
            },
            {t:"`boxplot(class ~ score, data = d)`", why:"That puts the groups on the left. The number column you want boxes of goes on the left of `~`."},
            {t:"`hist(d$score, d$class)`", why:"`hist()` draws one histogram of one column. Its second argument is `breaks`, not a grouping."},
            {t:"`barplot(table(d$class))`", why:"That counts the students in each class. It doesn’t show their scores."}
          ],
          after:1
        },
        {
          id:"t3u7-l5-x4",
          type:"match",
          q:"Match each question to the base R chart that answers it.",
          pairs:[
            [
              "What’s the shape of the waiting times?",
              "`hist(d$wait)`",
              "A histogram shows the distribution of one numeric variable."
            ],
            [
              "Do waiting times differ between clinics?",
              "`boxplot(wait ~ clinic, data = d)`",
              "A boxplot per group compares centers and spreads."
            ],
            [
              "Do longer lines mean longer waits?",
              "`plot(d$line_length, d$wait)`",
              "A scatterplot shows how two numeric variables move together."
            ],
            ["How many visits came from each clinic?", "`barplot(table(d$clinic))`", "A bar chart of counts compares categories."]
          ],
          after:3
        },
        {
          id:"t3u7-l11-x3",
          type:"match",
          q:"Match each argument to what it changes.",
          pairs:[
            ["`main = \"Ages\"`", "The title", "`main` is the chart’s title, at the top."],
            ["`ylab = \"Number of people\"`", "The label of the y-axis", "`xlab` and `ylab` label the axes."],
            ["`pch = 19`", "The shape of the dots", "19 is a solid dot. `pch` works in `plot()`."],
            ["`col = \"orange\"`", "The color", "`col` fills bars and boxes, or colors dots."]
          ],
          after:3
        }
      ],
      apply:{
        intro:"Chart data you choose. It **works on a phone** in the R scratchpad; save the charts with a screenshot.",
        tasks:[
          {
            t:"Three labeled charts (works on a phone, about 15 minutes)",
            how:[
              "Use the `walks` data or your own data frame.",
              "Draw a histogram of one number column, with `main` and an `xlab` that includes units. Try two values of `breaks`.",
              "Draw a boxplot of that column by a group column, with `main` and `ylab`.",
              "Draw a scatterplot of two number columns with `plot(x, y)`, with both axes labeled.",
              "Write one sentence about each chart, and say how many values it is drawn from."
            ],
            write:"What the histogram’s shape shows… What the boxplot shows… What the scatterplot shows…"
          }
        ],
        proof:"Three labeled charts (histogram, boxplot, scatterplot), a sentence about each, and the “A histogram” challenge solved."
      }
    },
    {
      id:"t3u7-l12",
      title:"Correlation and a first straight line",
      minutes:95,
      hook:{
        q:"For the walking club, `cor(km, minutes)` is 0.89. What does that tell you?",
        options:[
          "Each extra km adds 0.89 minutes",
          "The points on a scatterplot lie fairly close to a rising straight line",
          "Walking further causes walks to take longer, 89% of the time",
          "89% of walks were long ones"
        ],
        answer:1,
        reveal:"It says **the points lie fairly close to a rising straight line**: longer walks tended to take longer. Pearson’s r measures how closely points follow a straight line, from −1 to 1. It isn’t a rate per km, a share of walks, or proof of cause (Unit 5). The minutes for each extra km come from a different tool, a straight line fitted with `lm()`, which you met in Unit 7. This lesson does both in R, draws the line, and looks at the points it misses."
      },
      goals:[
        "Calculate Pearson’s r with `cor()`, using `use = \"complete.obs\"` when values are missing",
        "Fit a straight line with `lm()`, read its intercept and slope with `coef()`, and predict a value by hand and with `predict()`",
        "Draw the line on a scatterplot with `abline()`, and read the points above and below it",
        "Say what a correlation and a slope don’t prove, and write a whole analysis as one script"
      ],
      read:[
        {
          book:"ostat",
          where:"Chapter 12, Section 12.3 “The Regression Equation”",
          note:"The slope and intercept of a straight line, calculated by hand, to set beside `lm()`."
        },
        {book:"r4ds", where:"Chapter 6, “Workflow: scripts and projects”, section “Scripts”"}
      ],
      learn:[
        {
          h:"Correlation with cor()",
          body:[
            {lead:"A scatterplot shows a pattern. A correlation puts one number on how close it is to a straight line."},
            "**Time for this lesson:** about 20 minutes of reading and about 75 minutes of practice. The practice includes three Your turn tasks, two Lab challenges, the Try questions, the check questions and the Apply task. Everything **works on a phone**.",
            "`cor(x, y)` gives **[[pearson-r|Pearson’s r]]** (Unit 5, {{correlation-coefficient}}). With a missing value, you must tell it which rows to use:",
            {code:"cor(walks$km, walks$minutes)\ncor(walks$km, walks$minutes, use = \"complete.obs\")", lang:"r", label:"Distance and time"},
            {ex:"[1] NA\n[1] 0.8891209", label:"Output", mono:true},
            {
              ol:[
                "Walk 13 has no time, so the first answer is NA. `cor()` has no `na.rm` argument.",
                "`use = \"complete.obs\"` means “use only the rows where both values are present” (complete observations). The 12 timed walks give r = 0.89."
              ]
            },
            "r = 0.89 says the dots in Lesson 11’s scatterplot lie fairly close to a rising straight line. Two cautions from Unit 5 apply in R just as on paper:",
            {
              list:[
                "**Plot first.** A single r can hide a curve, groups or one extreme point. The scatterplot takes one line, so always draw it.",
                "**Correlation isn’t causation.** Here the link is obvious, but r on its own never shows that one thing causes another."
              ]
            },
            "`cor()` also has `method = \"spearman\"`, a correlation based on ranks. It is less affected by extreme points and works for any steadily rising or falling pattern. Here it gives 0.90. Say which one you report.",
            {h:"Your turn 1 · works on a phone · about 6 minutes"},
            "In the R scratchpad, keep the `walks` lines at the top and delete anything under them. Add the two `cor()` lines above, then a third with `method = \"spearman\"` added after `use = \"complete.obs\"` (with a comma between them), and run.",
            {lab:"dl-scratch", t:"Open the R scratchpad, a blank page for your own R code (works on a phone). To come back, use your browser’s Back button."},
            {ex:"[1] NA\n[1] 0.8891209\n[1] 0.8951049", label:"Expected output", mono:true},
            "Then solve the Lab challenge: the correlation between hours of study and score in the survey file.",
            {lab:"dl-r-cor", t:"Challenge: Correlation. Store r between hours and score (works on a phone)"}
          ]
        },
        {
          h:"A straight line with lm()",
          body:[
            "A correlation says how close the pattern is to a line. A **linear model** draws that line, so you can say **how much** one column changes with the other. In Unit 7 you fitted one with `lm()` (linear model). Here it is on the walks, using a data frame:",
            {code:"fit <- lm(minutes ~ km, data = walks)\nfit\ncoef(fit)", lang:"r", label:"Minutes, predicted from km"},
            {
              ex:"\nCall:\nlm(formula = minutes ~ km, data = walks)\n\nCoefficients:\n(Intercept)           km  \n      3.154       13.390  \n\n(Intercept)          km \n   3.154278   13.390130 ",
              label:"Output",
              mono:true
            },
            "Read the formula `minutes ~ km` as “minutes, predicted from km”. The **outcome** goes on the left of `~` and the **predictor** on the right. `data = walks` lets the formula use the column names on their own. The line is:",
            {ex:"minutes = 3.15 + 13.39 × km", label:"The fitted line", mono:true},
            {
              list:[
                "The **[[slope]]**, 13.39, is the number to read first: each extra kilometer went with about 13.4 more minutes, on average, in these walks.",
                "The **[[intercept]]**, 3.15, is the line’s value at 0 km. Nobody walks 0 km, so here it is just where the line starts. Don’t read meaning into it.",
                "`coef(fit)` gives both numbers with more decimals. `coef(fit)[2]` gives the slope alone."
              ]
            },
            "**A prediction by hand.** For a 5 km walk, put 5 in place of km: 3.15 + 13.39 × 5 = 3.15 + 66.95 = **70.1** minutes. `predict()` does the same with the full decimals:",
            {code:"predict(fit, data.frame(km = 5))", lang:"r", label:"The line’s value at 5 km"},
            {ex:"       1 \n70.10493 ", label:"Output", mono:true},
            "The `1` above the answer is a row name: `data.frame(km = 5)` is a one-row data frame holding the new distance.",
            {h:"Your turn 2 · works on a phone · about 8 minutes"},
            "Under the `walks` lines, fit the model and print `coef(fit)`. Then work out the line’s value for a **3 km** walk by hand, using 3.15 and 13.39. Check it with `predict(fit, data.frame(km = 3))`.",
            {ex:"(Intercept)          km \n   3.154278   13.390130 \n       1 \n43.32467 ", label:"Expected output", mono:true},
            "By hand: 3.15 + 13.39 × 3 = 3.15 + 40.17 = 43.32. The small difference from 43.32467 comes from rounding the slope and intercept."
          ]
        },
        {
          h:"Draw the line and look at the points",
          body:[
            "`abline(fit)` adds the fitted line to a scatterplot you have just drawn. Then look at which points are above it and which are below:",
            {code:"plot(walks$km, walks$minutes, xlab = \"Distance (km)\", ylab = \"Minutes\", pch = 19)\nabline(fit)", lang:"r", label:"The line on the scatterplot"},
            {
              fig:"<svg viewBox=\"0 0 340 336\"><text x=\"190\" y=\"22\" text-anchor=\"middle\">Minutes against distance</text><path class=\"d-ink\" d=\"M60,34 L60,250 L330,250\" stroke-width=\"1.5\" fill=\"none\"/><path class=\"d-ink\" d=\"M87.0,250 L87.0,255\" stroke-width=\"1\"/><text class=\"s\" x=\"87.0\" y=\"269\" text-anchor=\"middle\">2</text><path class=\"d-ink\" d=\"M141.0,250 L141.0,255\" stroke-width=\"1\"/><text class=\"s\" x=\"141.0\" y=\"269\" text-anchor=\"middle\">3</text><path class=\"d-ink\" d=\"M195.0,250 L195.0,255\" stroke-width=\"1\"/><text class=\"s\" x=\"195.0\" y=\"269\" text-anchor=\"middle\">4</text><path class=\"d-ink\" d=\"M249.0,250 L249.0,255\" stroke-width=\"1\"/><text class=\"s\" x=\"249.0\" y=\"269\" text-anchor=\"middle\">5</text><path class=\"d-ink\" d=\"M303.0,250 L303.0,255\" stroke-width=\"1\"/><text class=\"s\" x=\"303.0\" y=\"269\" text-anchor=\"middle\">6</text><path class=\"d-ink\" d=\"M55,220.0 L60,220.0\" stroke-width=\"1\"/><text class=\"s\" x=\"51\" y=\"224.0\" text-anchor=\"end\">30</text><path class=\"d-ink\" d=\"M55,160.0 L60,160.0\" stroke-width=\"1\"/><text class=\"s\" x=\"51\" y=\"164.0\" text-anchor=\"end\">50</text><path class=\"d-ink\" d=\"M55,100.0 L60,100.0\" stroke-width=\"1\"/><text class=\"s\" x=\"51\" y=\"104.0\" text-anchor=\"end\">70</text><path class=\"d-ink\" d=\"M55,40.0 L60,40.0\" stroke-width=\"1\"/><text class=\"s\" x=\"51\" y=\"44.0\" text-anchor=\"end\">90</text><text class=\"s\" x=\"14\" y=\"140\" text-anchor=\"middle\">Min-</text><text class=\"s\" x=\"14\" y=\"156\" text-anchor=\"middle\">utes</text><text x=\"195\" y=\"290\" text-anchor=\"middle\">Distance (km)</text><path class=\"d-ink\" d=\"M70.8,232.2 L319.2,47.5\" stroke-width=\"2\"/><path class=\"d-soft\" d=\"M168.0,127.0 L168.0,159.9\" stroke-width=\"1.5\"/><path class=\"d-soft\" d=\"M238.2,61.0 L238.2,107.7\" stroke-width=\"1.5\"/><path class=\"d-soft\" d=\"M135.6,163.0 L135.6,184.0\" stroke-width=\"1.5\"/><path class=\"d-soft\" d=\"M200.4,100.0 L200.4,135.8\" stroke-width=\"1.5\"/><circle class=\"d-inkf\" cx=\"205.8\" cy=\"154.0\" r=\"4.5\"/><rect class=\"d-rose\" x=\"162.5\" y=\"121.5\" width=\"11\" height=\"11\" stroke-width=\"1.5\"/><circle class=\"d-inkf\" cx=\"87.0\" cy=\"229.0\" r=\"4.5\"/><circle class=\"d-inkf\" cx=\"254.4\" cy=\"112.0\" r=\"4.5\"/><rect class=\"d-rose\" x=\"232.7\" y=\"55.5\" width=\"11\" height=\"11\" stroke-width=\"1.5\"/><circle class=\"d-inkf\" cx=\"114.0\" cy=\"217.0\" r=\"4.5\"/><circle class=\"d-inkf\" cx=\"184.2\" cy=\"169.0\" r=\"4.5\"/><rect class=\"d-rose\" x=\"130.1\" y=\"157.5\" width=\"11\" height=\"11\" stroke-width=\"1.5\"/><circle class=\"d-inkf\" cx=\"76.2\" cy=\"235.0\" r=\"4.5\"/><circle class=\"d-inkf\" cx=\"303.0\" cy=\"88.0\" r=\"4.5\"/><rect class=\"d-rose\" x=\"194.9\" y=\"94.5\" width=\"11\" height=\"11\" stroke-width=\"1.5\"/><circle class=\"d-inkf\" cx=\"141.0\" cy=\"196.0\" r=\"4.5\"/><rect class=\"d-rose\" x=\"70\" y=\"304\" width=\"11\" height=\"11\" stroke-width=\"1.5\"/><text class=\"s\" x=\"88\" y=\"314\">Hill walk (all 4 above the line)</text><circle class=\"d-inkf\" cx=\"75\" cy=\"327\" r=\"4.5\"/><text class=\"s\" x=\"88\" y=\"331\">River or Park walk</text></svg>",
              alt:"The scatterplot of minutes against distance, with the fitted line rising from about 26 minutes at 1.7 km to about 87 at 6.3 km. The four Hill walks, drawn as squares, are all above the line, each joined to it by a short vertical gap. The eight River and Park walks, drawn as dots, are all below the line.",
              cap:"All four Hill walks (squares) are above the line, by 7 to 16 minutes. All eight other walks are below it."
            },
            "The gap between a point and the line is its **[[residual|residual]]**: the real time minus the line’s value. All four Hill walks are above the line (residuals +7.0 to +15.6 minutes), and all eight others are below it. The line ignores the route, so it predicts too little time for hill walks. A group of residuals all on one side of the line means the model leaves out something that matters: here, hills.",
            "Two more things to know. `lm()` left out walk 13, which has no time: `nobs(fit)` gives 12. And `summary(fit)` prints much more, as you saw in Unit 7: standard errors, p-values and [[r-squared|R²]], which is 0.79 here ({{linear-regression}}).",
            {
              warn:"A slope describes a pattern in these data. On its own, it doesn’t prove that one thing causes the other, and it says nothing reliable about values far outside the data, such as a 20 km walk."
            },
            {h:"Your turn 3 · works on a phone · about 10 minutes"},
            "Under the `walks` lines, fit the model and draw the scatterplot with the line, as above. Find the four Hill walks: they are at 2.9, 3.5, 4.1 and 4.8 km. Check that each one is above the line.",
            "Then try a model on numbers of your own. A café counts cold drinks sold on six days with different temperatures. Type and run:",
            {
              code:"temp <- c(14, 18, 21, 25, 29, 31)\nsales <- c(40, 52, 61, 75, 88, 94)\ncor(temp, sales)\nfit2 <- lm(sales ~ temp)\ncoef(fit2)\nplot(temp, sales, pch = 19)\nabline(fit2)",
              lang:"r",
              label:"Add these lines"
            },
            {ex:"[1] 0.9996734\n(Intercept)        temp \n  -5.610592    3.214953 ", label:"Expected output (and a chart)", mono:true},
            "Each extra degree went with about 3.2 more drinks sold, on these six days. The intercept, −5.6, would be the sales at 0 °C, far outside the data, and a negative number of drinks is impossible: another reason not to read meaning into it. Then solve the Lab challenge, which stores a model and its slope.",
            {lab:"dl-r-lm", t:"Challenge: A straight-line model. Fit lm() and store the slope (works on a phone)"}
          ]
        },
        {
          h:"Putting it together in a script",
          body:[
            "Here is the whole walking-club analysis as one script, the kind of file you would save as `walks.R` (Lesson 2). Notes after `#` say **why** each step is there, as R for Data Science advises:",
            {
              code:"# Walking club: how long do walks take, and why?\nwalks <- read.csv(text = \"id,route,km,minutes,weather\n1,River,4.2,52,Sunny\n2,Hill,3.5,61,Cloudy\n3,Park,2.0,27,Sunny\n4,River,5.1,66,Rain\n5,Hill,4.8,83,Sunny\n6,Park,2.5,31,Cloudy\n7,River,3.8,47,Cloudy\n8,Hill,2.9,49,Rain\n9,Park,1.8,25,Rain\n10,River,6.0,74,Sunny\n11,Hill,4.1,70,Cloudy\n12,Park,3.0,38,Sunny\n13,River,4.5,,Rain\")\nstr(walks)                 # 13 walks, 5 columns\ncolSums(is.na(walks))      # walk 13 has no time\n\n# Pace is fairer than total minutes: routes differ in length\nwalks$pace <- walks$minutes / walks$km\nround(tapply(walks$pace, walks$route, mean, na.rm = TRUE), 1)\n\n# How closely do time and distance follow a line?\ncor(walks$km, walks$minutes, use = \"complete.obs\")\nfit <- lm(minutes ~ km, data = walks)\ncoef(fit)\nplot(walks$km, walks$minutes, xlab = \"Distance (km)\", ylab = \"Minutes\", pch = 19)\nabline(fit)",
              lang:"r",
              label:"walks.R"
            },
            "In the Data Lab it runs from top to bottom each time you press ▶ Run. In RStudio, R for Data Science recommends restarting R now and then (**Session → Restart R**) and running the whole script again. If it still works from a clean start, the script holds the analysis, not your memory.",
            {
              key:"Read, check, summarize, compare fairly, chart, and only then fit a model. `cor()` measures how close points are to a line; `lm()` draws the line and gives its slope. Neither proves cause. Keep every step in a script so anyone can rerun it."
            },
            "Unit 9 does the same jobs with the tidyverse: dplyr’s `group_by()` and `summarize()` instead of `tapply()` ({{grouped-summaries}}), and ggplot2 for charts. Because you know base R, you will understand what those tools do for you, and you can still work in the Data Lab, which has base R only."
          ]
        }
      ],
      try:[
        {
          id:"t3u7-l5-x6",
          type:"number",
          q:"A model `lm(price ~ size, data = apartments)` has intercept 20 and slope 3, with price in thousands and size in square meters. What price does the line give for a 50 m² apartment (in thousands)?",
          answer:170,
          tol:0,
          unit:"thousand",
          why:"The line is price = 20 + 3 × size. For 50 m²: 20 + 3 × 50 = 20 + 150 = 170 thousand.",
          wrongs:[
            {v:150, tol:0, why:"That’s just slope × size. Add the intercept, 20."},
            {v:1150, tol:0, why:"That multiplies both numbers by 50 ((20 + 3) × 50). Only the slope multiplies the size; the intercept is added once."},
            {v:73, tol:0, why:"That adds the three numbers (20 + 3 + 50). The slope multiplies the size."}
          ],
          after:1
        },
        {
          id:"t3u7-l12-x1",
          type:"mcq",
          q:"Fatima runs `cor(d$age, d$income)` and gets `NA`. Some incomes are missing. Which line gives the correlation of the rows where both are known?",
          options:[
            {t:"`cor(d$age, d$income, use = \"complete.obs\")`", ok:true, why:"`use = \"complete.obs\"` tells `cor()` to use only the rows where both values are present."},
            {t:"`cor(d$age, d$income, na.rm = TRUE)`", why:"`cor()` has no `na.rm` argument; R stops with an error (unused argument). It uses `use =` instead."},
            {t:"`cor(d$age, d$income) * 0`", why:"Arithmetic with NA gives NA. The missing values have to be left out inside `cor()`."},
            {t:"`mean(cor(d$age, d$income))`", why:"The mean of NA is NA. Tell `cor()` which rows to use."}
          ],
          after:0
        },
        {
          id:"t3u7-l12-x2",
          type:"number",
          q:"`coef(fit)` for `lm(minutes ~ km)` gives intercept 3.15 and slope 13.39. What does the line give for a 2 km walk, in minutes? Give one decimal place.",
          answer:29.9,
          tol:0.05,
          unit:"minutes",
          why:"minutes = 3.15 + 13.39 × 2 = 3.15 + 26.78 = **29.93**, about 29.9 minutes.",
          wrongs:[
            {v:26.8, tol:0.05, why:"That is only the slope part (13.39 × 2). Add the intercept, 3.15."},
            {v:33.1, tol:0.05, why:"That multiplies the intercept by 2 as well ((3.15 + 13.39) × 2). Only the slope multiplies the km."},
            {v:18.5, tol:0.05, why:"That adds the three numbers. The slope multiplies the km."}
          ],
          after:1
        },
        {
          id:"t3u7-l5-x7",
          type:"mcq",
          q:"Ana fits `lm(score ~ hours, data = d)` and gets a slope of 5.6. Which statement is justified?",
          options:[
            {
              t:"In these data, an extra hour went with 5.6 more points on average",
              ok:true,
              why:"That describes the fitted line: the average change in predicted score per extra hour, for these data."
            },
            {
              t:"Studying one more hour will raise any student’s score by 5.6 points",
              why:"A slope from observational data doesn’t prove cause, and it describes an average pattern, not what happens to each person."
            },
            {
              t:"5.6% of the variation in score is explained by hours",
              why:"That’s a misreading. The share of variation explained is R², shown by summary(fit), and it’s a different number."
            },
            {t:"The correlation between hours and score is 5.6", why:"A correlation is always between −1 and 1. The slope is in score points per hour."}
          ],
          after:2
        },
        {
          id:"t3u7-l12-x3",
          type:"mcq",
          q:"After `plot()` and `abline(fit)`, Hana sees that all the evening shifts are below the line and all the morning shifts above it. What does that suggest?",
          options:[
            {
              t:"The time of day matters, and the line leaves it out",
              ok:true,
              why:"When one group’s residuals are all on one side of the line, the model is missing something about that group. Compare the groups, or add the time of day to the analysis later."
            },
            {t:"The evening data are wrong and should be deleted", why:"Nothing suggests mistakes. The pattern is information about the shifts."},
            {t:"The correlation must be negative", why:"The pattern of residuals doesn’t change the direction of the line."},
            {t:"The line fits both groups well", why:"Points that are always on one side of the line are predicted badly: too high for one group, too low for the other."}
          ],
          after:2
        }
      ],
      apply:{
        intro:"Correlate and fit a line to data you choose. It **works on a phone** in the R scratchpad.",
        tasks:[
          {
            t:"A correlation and a careful sentence (works on a phone, about 15 minutes)",
            how:[
              "Use two number columns from the `walks` data, the survey challenge, or data of your own with at least six rows.",
              "Draw the scatterplot first. Then calculate `cor(x, y)`, with `use = \"complete.obs\"` if values are missing.",
              "Fit `fit <- lm(y ~ x, data = d)`, print `coef(fit)`, and add `abline(fit)` to the scatterplot.",
              "Work out one prediction by hand from the intercept and slope, and check it with `predict()`.",
              "Write one sentence about the slope that a careful reader would accept, with no claim of cause. Say which points are far from the line, and whether they share something."
            ],
            write:"r = … The slope means… My prediction by hand and with predict()… Points far from the line… My careful sentence…"
          }
        ],
        proof:"A scatterplot with its fitted line, r and a slope, a prediction checked two ways, and a careful one-sentence reading of the slope. The “Correlation” and “A straight-line model” challenges solved."
      }
    }
  ],
  checkpoint:[
    "t3u7-q08",
    "t3u7-q06",
    "t3u7-q15",
    "t3u7-q14",
    "t3u7-q17",
    "t3u7-q22",
    "t3u7-q30",
    "t3u7-q35",
    "t3u7-q34",
    "t3u7-q37",
    "t3u7-q39",
    "t3u7-q41"
  ],
  cpBank:[
    {
      id:"t3u7-cp01",
      lesson:"t3u7-l1",
      level:1,
      q:"Ali wants to practice base R on his phone during a long bus ride. He can’t install anything, and he wants nothing he types to leave the device. Which option fits?",
      options:[
        {t:"RStudio Desktop, installed on the phone", why:"RStudio Desktop must be installed on a computer, after R itself. It doesn’t run on a phone."},
        {t:"Posit Cloud in the phone’s browser", why:"Posit Cloud needs no install, but the code and files are kept on Posit’s servers, so they do leave the device."},
        {
          t:"The Data Lab, which runs R with webR",
          ok:true,
          why:"webR runs R on the device itself, inside the page. It needs no install, and nothing typed is sent to a server."
        },
        {t:"None: R can only run on a desktop computer", why:"webR is R rebuilt to run inside a web page, so it works on phones and tablets too."}
      ]
    },
    {
      id:"t3u7-cp02",
      lesson:"t3u7-l6",
      level:2,
      q:"Kenji works out his monthly budget by typing lines into RStudio’s console. Next month he wants to do the same with new numbers. What should he do this time?",
      options:[
        {
          t:"Write the lines in a script, save it, and run it again next month with the new numbers",
          ok:true,
          why:"A script keeps every step in a file. Next month he changes the numbers and reruns it, instead of retyping from memory."
        },
        {t:"Keep RStudio open for a month", why:"The History tab keeps past commands, but mixed with every mistake. A saved script is the clean record."},
        {t:"Copy the results, not the code, into a document", why:"Results can’t be rerun. With the code saved, he can repeat every step on the new numbers."},
        {
          t:"Nothing: R remembers every calculation",
          why:"Objects disappear when R closes, unless you save them. The steps are kept only if you save them as a script."
        }
      ]
    },
    {
      id:"t3u7-cp03",
      lesson:"t3u7-l7",
      level:1,
      q:"In R, `x <- c(3, 8, 1, 6)`. What does `x[-2]` give?",
      options:[
        {t:"`[1] 3 1 6`", ok:true, why:"A negative position means “everything except”: position 2 (the 8) is dropped."},
        {t:"`[1] 1 6`", why:"That drops the first two values. `x[-2]` removes only position 2."},
        {t:"`[1] 1`", why:"That would be the value two from the end. R has no counting from the end; `-2` means “all but position 2”."},
        {t:"`[1] 8`", why:"`x[2]` would pick the 8. The minus sign means “leave position 2 out”."}
      ]
    },
    {
      id:"t3u7-cp04",
      lesson:"t3u7-l8",
      level:2,
      q:"Tomás types `x <- c(4, \"5\", 6)` and then `mean(x)`. What happens?",
      options:[
        {t:"`[1] 5`, because R reads \"5\" as a number", why:"R doesn’t guess. One text value turns the whole vector into text: \"4\" \"5\" \"6\"."},
        {
          t:"`[1] NA` with a warning: x is now text",
          ok:true,
          why:"A vector holds one type, so all three values became text. `mean()` can’t average text, so it warns and returns NA."
        },
        {t:"`[1] 5`, after R drops the text value", why:"Nothing is dropped. All three values are now text, so there are no numbers to average."},
        {t:"An error: `unexpected symbol`", why:"The line is valid R. The problem shows up later, as a warning and NA from `mean()`."}
      ]
    },
    {
      id:"t3u7-cp05",
      lesson:"t3u7-l8",
      level:3,
      q:"Mina runs `x <- as.numeric(c(\"12\", \"15\", \"about 20\", \"9\"))` and gets a warning. Then `mean(x, na.rm = TRUE)` gives 12. What should she conclude?",
      options:[
        {
          t:"Everything is fine: the warning can be ignored because the mean worked",
          why:"The mean left out a value that was probably real. The warning points to messy data worth checking."
        },
        {t:"The mean should be 14, because R counted the text as 20", why:"R can’t read “about 20” as 20. It became NA, and na.rm left it out."},
        {
          t:"“about 20” became NA; 12 is the mean of the other three",
          ok:true,
          why:"The warning (NAs introduced by coercion) shows one value couldn’t be converted. 12 = (12 + 15 + 9) ÷ 3. She should check that entry, which was probably a real measurement."
        },
        {t:"`na.rm = TRUE` changed “about 20” into 0", why:"na.rm removes missing values; it doesn’t replace them. With a 0, the mean would be 9."}
      ]
    },
    {
      id:"t3u7-cp06",
      lesson:"t3u7-l10",
      level:1,
      q:"`shop` is a data frame with columns `item`, `price` and `stock`. What does `shop[order(shop$price), ]` give?",
      options:[
        {t:"Just the prices, sorted from lowest to highest", why:"The empty part after the comma means all columns. You get whole rows, not one column."},
        {
          t:"All rows and columns, sorted from cheapest to most expensive",
          ok:true,
          why:"`order()` gives the row positions in price order; using them as the rows part reorders whole rows."
        },
        {t:"All rows, sorted from most to least expensive", why:"`order()` sorts lowest first unless you add `decreasing = TRUE`."},
        {
          t:"The row positions in price order, such as 4 2 5 3 1",
          why:"That is what `order(shop$price)` alone gives. Putting it inside `shop[ , ]` returns the sorted rows."
        }
      ]
    },
    {
      id:"t3u7-cp07",
      lesson:"t3u7-l3",
      level:2,
      q:"`mean(shop$price)` works, but `mean(shop[\"price\"])` gives NA with the warning “argument is not numeric or logical”. Why?",
      options:[
        {
          t:"Single brackets give a one-column data frame",
          ok:true,
          why:"`shop$price` (or `shop[[\"price\"]]`) gives a plain numeric vector. `shop[\"price\"]` keeps the data-frame wrapper."
        },
        {
          t:"The price column contains a missing value",
          why:"Then both versions would give NA without that warning. The difference here is in what the brackets return."
        },
        {t:"Quotes turn the prices into text", why:"The quotes name the column; they don’t change its values. The issue is the data-frame result of single brackets."},
        {
          t:"`mean()` only works on columns picked with a comma",
          why:"`shop[, \"price\"]` would work, as would `$`. Without the comma, single brackets return a one-column data frame."
        }
      ]
    },
    {
      id:"t3u7-cp08",
      lesson:"t3u7-l9",
      level:2,
      q:"Ages in `d` are whole years. Which rows does `subset(d, age >= 18 & age < 65)` keep?",
      options:[
        {t:"Rows where age is 18 to 65, including 65", why:"`< 65` means strictly less than 65, so 65 itself is left out."},
        {t:"Rows where age is under 18 or 65 and over", why:"That would need `|` and reversed conditions. `&` keeps rows where both conditions are TRUE."},
        {t:"Rows where age is from 18 up to 64", ok:true, why:"`&` needs both: at least 18 and below 65. With whole-number ages, that is 18 to 64."},
        {t:"None: you can’t use two conditions in `subset()`", why:"`subset()` takes any TRUE/FALSE condition, including ones joined with `&` or `|`."}
      ]
    },
    {
      id:"t3u7-cp09",
      lesson:"t3u7-l10",
      level:2,
      q:"`nrow(d)` is 30, but `table(d$transport)` shows `bike 7  bus 12  walk 5`, which adds up to 24. What is the most likely reason?",
      options:[
        {t:"`table()` only looks at the first 24 rows", why:"`table()` looks at every value. It just leaves out NAs by default."},
        {t:"6 values are written in capitals and were merged", why:"Text comparisons are exact, so `Bus` would appear as its own category, not vanish."},
        {t:"`table()` hides categories with fewer than 5 values", why:"There is no such rule. Even a category with one value is shown."},
        {
          t:"6 values are NA, which `table()` leaves out",
          ok:true,
          why:"Missing values aren’t counted by default. `useNA = \"ifany\"` adds an NA count so you can see them."
        }
      ]
    },
    {
      id:"t3u7-cp10",
      lesson:"t3u7-l10",
      level:3,
      q:"A clinic records `wait <- c(12, NA, 35, 8, 41, NA, 22, 30)` in minutes. What does `mean(wait > 25, na.rm = TRUE)` give?",
      options:[
        {t:"`[1] 3`", why:"3 is the count of waits over 25 (35, 41, 30), which `sum()` would give. `mean()` of TRUE/FALSE gives the proportion."},
        {t:"`[1] 0.375`", why:"That is 3 ÷ 8, counting the two missing waits as FALSE. With `na.rm = TRUE`, the NAs are dropped, so R divides by 6."},
        {t:"`[1] NA`", why:"Without `na.rm = TRUE`, it would: two comparisons are unknown. Here the missing ones are removed first."},
        {t:"`[1] 0.5`", ok:true, why:"Six waits are known; three of them (35, 41, 30) are over 25. TRUE counts as 1, so the mean is 3 ÷ 6 = 0.5."}
      ]
    },
    {
      id:"t3u7-cp11",
      lesson:"t3u7-l5",
      level:3,
      q:"`quantile(x)` prints `0% 2.00  25% 4.00  50% 6.00  75% 9.25  100% 12.00`. What does `IQR(x)` give?",
      options:[
        {t:"5.25", ok:true, why:"The IQR is Q3 − Q1: the 75% value minus the 25% value, 9.25 − 4 = 5.25."},
        {t:"10", why:"10 is the range, 12 − 2. The IQR uses the quartiles."},
        {t:"6", why:"6 is the median (the 50% value). The IQR is a spread, Q3 − Q1."},
        {t:"3.25", why:"That is Q3 minus the median (9.25 − 6), only the upper part of the middle half. The IQR runs from Q1 to Q3."}
      ]
    },
    {
      id:"t3u7-cp12",
      lesson:"t3u7-l5",
      level:3,
      q:"After `d <- read.csv(\"trips.csv\")`, `str(d)` shows `$ minutes: chr \"34\" \"41\" \"n/a\" …`. `tapply(d$minutes, d$route, mean)` then gives NA for every route. What is the best fix?",
      options:[
        {
          t:"Add `na.rm = TRUE` to `tapply()`; nothing else is needed",
          why:"The column is still text, so `mean()` can’t average it, even with na.rm. Fix the type when reading."
        },
        {
          t:"Read with `na.strings = c(\"NA\", \"n/a\")`, then add `na.rm = TRUE`",
          ok:true,
          why:"Telling R that “n/a” means missing makes the column numeric. Then na.rm skips the missing trips."
        },
        {t:"Use `table()` instead of `tapply()` to get the averages", why:"`table()` counts values; it doesn’t give a mean per route."},
        {t:"Delete the minutes column and use the number of trips instead", why:"That throws away the data you need. The fix is to read “n/a” as missing."}
      ]
    }
  ],
  codex:[
    {
      id:"r-intro",
      title:"R and base R",
      aka:["R", "R language", "R programming", "base R", "CRAN", "R packages", "install.packages", "library()", "R versions"],
      tags:["data", "coding", "statistics"],
      summary:"What R is, where it comes from, what base R and packages are, how to install and load a package, and how R versions work.",
      levels:{
        starter:[
          "[[r-language|R]] is a free programming language, and the program that runs it, made for statistics, data and charts. Instead of clicking through menus, you write short instructions such as `mean(walks$minutes)`, and R carries them out.",
          "Think of R as a well-equipped kitchen. **Base R** is the kitchen as delivered: ovens, knives and pans, enough to cook almost anything. **Packages** are extra gadgets you can add for special jobs, and **[[cran|CRAN]]** is the shop where you get both the kitchen and the gadgets, all free.",
          "Why write code? Because the code is a record. Save it in a script, and anyone can rerun your analysis on new data, check each step, or find a mistake. That is much harder with a series of clicks.",
          "You can run R on a computer (usually with RStudio), in a browser with Posit Cloud, or in this app’s Data Lab, which runs base R inside the page.",
          {key:"R = a language for data. Base R does a lot; packages add more; CRAN is where both come from."}
        ],
        builder:[
          "**Where R comes from.** R was created by Ross Ihaka and Robert Gentleman at the University of Auckland, based on the S language developed at Bell Labs. Version 1.0.0 was released in February 2000. The R Core Team maintains it, and it’s free and open-source software under the GNU GPL.",
          "**Base R** is what you get when you install R: the `base` package plus standard ones such as `stats` (models and tests), `graphics` (charts) and `utils` (including `read.csv()`). They load automatically.",
          "**Packages** add functions, data and documentation. Install once, load each session:",
          {code:"install.packages(\"palmerpenguins\")   # once, needs internet\nlibrary(palmerpenguins)             # each session", lang:"r"},
          "`install.packages()` downloads from CRAN (names go in quotes); `library()` makes the package’s functions available (quotes optional). An error such as `there is no package called ‘palmerpenguins’` means it isn’t installed yet. R for Data Science installs the tidyverse with `install.packages(\"tidyverse\")`; this track’s Unit 9 uses it.",
          "**Versions.** R for Data Science notes that a new “major” version comes out once a year with two or three smaller releases in between. In practice the second number changes each spring (4.4, 4.5, 4.6) and the third marks bug-fix releases (4.6.1, 4.6.2). `R.version.string` shows yours. After a yearly upgrade you usually need to reinstall your packages.",
          "**Which version for this unit?** The native pipe `|>` arrived in R 4.1.0, so anything from 4.1 onwards runs every example. The Data Lab runs R 4.6."
        ],
        pro:[
          "**Help.** `?mean` or `help(mean)` opens a function’s help page; `??\"linear model\"` searches all installed help. Help pages end with runnable examples (`example(mean)`). `browseVignettes()` lists the longer guides (vignettes) that installed packages include.",
          "**Calling without loading.** `pkg::fun()` calls a function from an installed package without `library()`, for example `utils::head(x)`. R for Data Science uses this notation to show where a function comes from. If two loaded packages have functions with the same name, the one loaded last wins (it **masks** the other); `pkg::` removes the doubt.",
          "**Reproducibility.** `sessionInfo()` prints your R version, operating system and loaded package versions; include it when you report a problem or archive an analysis. Packages such as renv record a project’s exact package versions so the code still runs years later (Data Carpentry mentions renv for this).",
          "**Trusting packages.** CRAN runs automated checks on every package, but it doesn’t review whether a package’s statistics are right. Prefer well-documented, widely used packages, check their documentation, and be wary of package names suggested by AI tools: as Track 2, Unit 11 warns, a suggested package may not exist, or may be an impostor ({{ai-code-licensing-security}}).",
          "**Version changes that matter.** R 4.0.0 changed `data.frame()` and `read.csv()` to keep text as text (`stringsAsFactors = FALSE`); older code and tutorials may assume factors. R 4.1.0 added `|>` and the short function syntax `\\(x) x + 1`. R 4.2.0 made UTF-8 the native text encoding on recent Windows systems. When old code behaves strangely, check which R it was written for.",
          "**Base R or tidyverse?** Both are R. R for Data Science teaches the tidyverse for consistency, and its base-R chapter says plainly that mixing approaches is fine. Base R matters because it is always there (including in the Data Lab and on locked-down machines), and because tidyverse functions are built on it."
        ]
      },
      related:["rstudio-posit", "r-objects-vectors", "r-errors", "tidyverse"],
      read:[
        {book:"r4ds", where:"Introduction, “Prerequisites” (R, RStudio, the tidyverse and other packages)"},
        {book:"dcss", where:"R for Social Scientists, “Before we Start” (“What is R? What is RStudio?”, “Why learn R?” and installing packages)"}
      ],
      sources:[
        {t:"R for Data Science (2e) source: Introduction (intro.qmd)", url:"https://github.com/hadley/r4ds/blob/main/intro.qmd"},
        {t:"Data Carpentry, R for Social Scientists source: Before we Start", url:"https://github.com/datacarpentry/r-socialsci/blob/main/episodes/00-intro.Rmd"},
        {t:"R NEWS (changes in each R release), r-source mirror", url:"https://github.com/wch/r-source/blob/trunk/doc/NEWS.Rd"}
      ],
      checked:"2026-11"
    },
    {
      id:"rstudio-posit",
      title:"RStudio, Posit Cloud and webR",
      aka:[
        "RStudio",
        "RStudio Desktop",
        "IDE",
        "Posit",
        "Posit Cloud",
        "RStudio Cloud",
        "webR",
        "R in the browser",
        "Data Lab",
        "RStudio projects",
        "console",
        "script"
      ],
      tags:["data", "coding", "tools"],
      summary:"The main ways to run R: R on its own, RStudio Desktop, Posit Cloud in a browser, and webR (used by this app’s Data Lab), with RStudio’s panes, scripts and projects.",
      levels:{
        starter:[
          "R itself is the engine. You also need somewhere to type. The usual choice is [[rstudio|RStudio]], a free program that wraps R in a friendly window with space for scripts, results, charts and help.",
          {
            list:[
              "**RStudio Desktop**: install R, then RStudio, on your computer.",
              "**[[posit-cloud|Posit Cloud]]**: RStudio in your web browser, running on Posit’s computers. Free account; no installing.",
              "**[[webr|webR]]**: R rebuilt to run inside a web page. This app’s **Data Lab** uses it, so R works on a phone."
            ]
          },
          "Whichever you choose, the R code is the same. Pick by convenience: what you can install, which device you have, and whether your data may leave your computer.",
          {key:"Same R everywhere; only the window and the place it runs change."}
        ],
        builder:[
          "**RStudio’s four panes** (default layout): **Source** (scripts, top left), **Console** (where R runs, bottom left), **Environment/History** (your objects, top right) and **Files/Plots/Packages/Help** (bottom right). Rearrange them in **Tools → Global Options → Pane Layout**.",
          "**Console prompts.** `>` means R is ready. `+` means R is waiting for the rest of a command, usually an unclosed parenthesis, bracket or quote: finish it or press [[kbd:Esc]].",
          "**Scripts.** **File → New File → R Script** opens an editor; save as `something.R`. [[kbd:Ctrl]] + [[kbd:Enter]] ([[kbd:Cmd]] + [[kbd:Return]] on a Mac) runs the current line or selection. [[kbd:Alt]] + [[kbd:-]] types `<-` with spaces.",
          "**Projects.** **File → New Project** makes a folder with an `.Rproj` file. Opening the project sets the working directory to that folder, so relative paths such as `\"data/walks.csv\"` work on any computer.",
          "**Posit Cloud.** Sign up at posit.cloud, open **Your Workspace**, choose **New Project → New RStudio Project**. Upload files in the Files pane. Usage is counted in **compute hours**: (GB of memory + processors) ÷ 2 × hours; a default project (1 GB, 1 processor) uses about one compute hour per hour. Idle projects are suspended after 15 minutes, and that idle time counts. The free plan has a monthly compute-hour allowance and a project cap: see posit.cloud/plans for current figures.",
          "**webR and the Data Lab.** The lab runs base R 4.6. The first R challenge downloads up to 46 MB (saved afterwards). ▶ Run shows output and charts; Check tests your objects, and in most challenges that read a file it repeats the test on a second version of the file with different numbers; Hint, Show an answer and Start again help when stuck. Files are listed above the editor."
        ],
        pro:[
          "**Clean slate.** R for Data Science recommends telling RStudio not to save and restore your workspace (**Tools → Global Options → General**: uncheck restoring `.RData`, and set saving to Never), then regularly restarting R (**Session → Restart R**) and rerunning your script. If it works from scratch, the script holds the truth, not your memory. The book notes that on RStudio Server closing the browser tab doesn’t end the R session, which makes restarting more important; Posit Cloud also runs RStudio on a server, so the same habit helps there.",
          "**Where data goes.** Desktop R keeps data on your machine. Posit Cloud stores files on Posit’s servers (each project has up to 20 GB, and a single upload can be up to 500 MB, per its documentation): check your organization’s rules before uploading personal or confidential data. webR runs in your browser, so the Data Lab’s data never leaves your device.",
          "**webR’s limits.** webR is R compiled to WebAssembly with Emscripten, maintained by the r-wasm project. It can load many packages built for it, but not every CRAN package (some need system libraries that don’t exist in a browser), and it is slower than desktop R for heavy work. The Data Lab deliberately offers base R only. The webR project’s own online console is at webr.sh.",
          "**Other front ends.** R also has a plain console (RGui on Windows, R.app on macOS, `R` in a terminal), runs scripts without a window via `Rscript analysis.R`, and works in other editors such as VS Code (with an R extension), Positron (Posit’s newer editor for data science) and Jupyter notebooks. RStudio remains the most common choice in teaching materials, including both of this unit’s main sources.",
          "**ChromeOS.** In the Linux development environment, `sudo apt install r-base` installs Debian’s R, often older than CRAN’s latest; CRAN also publishes newer Debian builds. RStudio Desktop’s Linux installers support only some processors and particular Ubuntu and Debian releases, so they won’t install on many Chromebooks; check the download page against your Chromebook’s processor and Linux version."
        ]
      },
      related:["r-intro", "reading-csv-r", "r-errors", "shell-on-your-device"],
      read:[
        {book:"dcss", where:"R for Social Scientists, “Before we Start” (“Knowing your way around RStudio”, “Getting set up”, “Interacting with R”)"},
        {book:"r4ds", where:"Chapter 6, “Workflow: scripts and projects”"}
      ],
      sources:[
        {t:"Posit Cloud documentation: Compute Hours and the Background Execution Limit", url:"https://docs.posit.co/cloud/guide/articles/compute-hours.html"},
        {t:"Posit Cloud documentation: Projects", url:"https://docs.posit.co/cloud/guide/projects.html"},
        {t:"webR: R in the browser (r-wasm project, GitHub)", url:"https://github.com/r-wasm/webr"}
      ],
      checked:"2026-11"
    },
    {
      id:"r-objects-vectors",
      title:"Objects, vectors and types in R",
      aka:[
        "object",
        "variable",
        "assignment",
        "<-",
        "vector",
        "c()",
        "indexing",
        "subsetting a vector",
        "numeric",
        "character",
        "logical",
        "integer",
        "NA",
        "NULL",
        "vectorized",
        "recycling",
        "coercion"
      ],
      tags:["coding", "data"],
      summary:"Storing values with `<-`, naming objects, R’s basic types, building and indexing vectors, vectorized arithmetic, coercion, and the special values NA and NULL.",
      levels:{
        starter:[
          "An **[[r-object|object]]** is a value with a name. `price <- 12.5` stores 12.5 under the name `price` (read it as “price gets 12.5”). Type `price` to see it.",
          "A **[[r-vector|vector]]** is a row of values of the same kind, made with `c()`: `steps <- c(4200, 8100, 6550)`. R works on the whole row at once: `steps / 1000` divides every value.",
          "Three kinds (types) of value matter most: **numbers** (`12.5`), **text** in quotes (`\"Rain\"`) and **TRUE/FALSE**. Quotes change everything: `\"12.5\"` is text, and you can’t do sums with it.",
          "Pick values with square brackets. Positions start at 1: `steps[2]` is 8100. A TRUE/FALSE question works too: `steps[steps > 5000]` keeps the big ones.",
          {key:"Objects hold values, not formulas: change `qty` and `total` stays the same until you recalculate it."}
        ],
        builder:[
          "**Names** start with a letter and contain letters, digits, `_` and `.`; capitals count. snake_case (`price_per_kg`) is the common style. Assigning to an existing name overwrites it silently. `ls()` lists objects; `rm(x)` removes one.",
          "**Types.** `class()` reports `\"numeric\"`, `\"character\"`, `\"logical\"` (and `\"integer\"` for whole numbers such as `5L` or `1:3`, and for whole-number columns read from files). Convert with `as.numeric()`, `as.character()`, `as.logical()`. A failed conversion gives NA with the warning `NAs introduced by coercion`.",
          "**Coercion.** A vector holds one type, so mixing converts everything to the most flexible type: logical → numeric → character. `c(1, TRUE)` is `1 1`; `c(1, \"a\")` is `\"1\" \"a\"`.",
          "**Indexing.** `x[2]`, `x[c(1, 3)]`, `x[-1]` (all but the first), `x[x > 5]` (by condition). `x[10]` on a shorter vector gives NA, not an error.",
          "**Vectorized operations.** Arithmetic and comparisons work element by element, so `price * qty` multiplies matching pairs. `sum(x > 5)` counts and `mean(x > 5)` gives the proportion, because TRUE = 1 and FALSE = 0.",
          "**Missing values.** `NA` means unknown. Anything calculated from NA is NA: `NA > 1` is NA, and even `NA == NA` is NA. Test with `is.na(x)`, and use `na.rm = TRUE` in summaries.",
          {code:"x <- c(3, NA, 7)\nis.na(x)\nsum(x, na.rm = TRUE)", lang:"r"},
          {ex:"[1] FALSE  TRUE FALSE\n[1] 10", label:"R prints", mono:true}
        ],
        pro:[
          "**Numeric means double.** `typeof(5)` is `\"double\"`: R stores most numbers as 64-bit floating point, like spreadsheets do, so `0.1 + 0.2 == 0.3` is FALSE. Compare decimals with `isTRUE(all.equal(a, b))` or round first. Integers (`5L`) are exact but rarely needed in analysis.",
          "**Rounding.** `round()` follows the IEC 60559 standard’s “round half to even” for exactly representable halves, so `round(2.5)` is 2 and `round(0.5)` is 0. And many decimals aren’t stored exactly: 0.15 is really a little less than 0.15, so `round(0.15, 1)` gives 0.1 (R’s help page for `round` gives this example). Don’t round until you present results.",
          "**Recycling.** When two vectors differ in length, R repeats the shorter one: `c(1, 2, 3, 4) + c(10, 20)` gives 11 22 13 24. If the longer length isn’t a multiple, you get the warning `longer object length is not a multiple of shorter object length`. Recycling a single value (`x * 2`) is the everyday case; anything else is usually a mistake.",
          "**NA, NULL, NaN and Inf.** `NA` is a missing value of some type (it has a place in the vector). `NULL` is “no object at all”: `length(NULL)` is 0, and a misspelled column after `$` gives NULL. `NaN` (“not a number”) comes from undefined math like `0 / 0`; `Inf` from `1 / 0`. `is.na()` is TRUE for both NA and NaN.",
          "**Assignment forms.** `<-` is standard; `=` also assigns at the top level; `->` assigns rightwards. Inside a function call, `=` names an argument (`round(x, digits = 2)`), which is why style guides keep `=` for arguments and `<-` for assignment.",
          "**Lists.** A vector has one type; a **list**, made with `list()`, can hold anything, including other lists. Data frames are lists of equal-length vectors, and model results from `lm()` are lists too, which is why `fit$coefficients` works."
        ]
      },
      related:["r-intro", "data-frames-r", "summary-stats-r", "r-errors", "py-values-types"],
      read:[
        {book:"r4ds", where:"Chapter 2, “Workflow: basics”"},
        {book:"dcss", where:"R for Social Scientists, “Introduction to R” (“Creating objects in R”, “Vectors and data types”, “Subsetting vectors”, “Missing data”)"}
      ],
      sources:[
        {t:"R for Data Science (2e) source: Workflow: basics (workflow-basics.qmd)", url:"https://github.com/hadley/r4ds/blob/main/workflow-basics.qmd"},
        {
          t:"Data Carpentry, R for Social Scientists source: Introduction to R",
          url:"https://github.com/datacarpentry/r-socialsci/blob/main/episodes/01-intro-to-r.Rmd"
        }
      ],
      checked:"2026-11"
    },
    {
      id:"data-frames-r",
      title:"Data frames in R",
      aka:[
        "data frame",
        "data.frame()",
        "str()",
        "head()",
        "summary()",
        "$",
        "[[ ]]",
        "[rows, columns]",
        "factor",
        "tibble",
        "nrow",
        "ncol"
      ],
      tags:["data", "coding"],
      summary:"R’s table: equal-length column vectors. Making, inspecting, selecting, adding columns, sorting, factors, and how tibbles relate.",
      levels:{
        starter:[
          "A **[[data-frame|data frame]]** is R’s version of a tidy table: one row per observation, one column per variable. Each column is a vector, so each column has one type (numbers, text or TRUE/FALSE), and all columns are the same length.",
          "You usually get a data frame by reading a file with `read.csv()`. You can also build one: `data.frame(item = c(\"Bread\", \"Scone\"), price = c(3.2, 1.8))`.",
          "First, look at it: `str(d)` shows each column’s type, `head(d)` the first rows, `summary(d)` a summary of every column. Then pick a column with `$`: `d$price` is a vector you can take the `mean()` of.",
          {key:"`nrow(d)` counts rows; `length(d)` counts columns, because a data frame is a set of columns."}
        ],
        builder:[
          {
            table:[
              ["Code", "Gives"],
              ["`d$price`, `d[[\"price\"]]`", "One column, as a vector"],
              ["`d[\"price\"]`", "One column, as a data frame"],
              ["`d[2, ]`", "Row 2 (a data frame)"],
              ["`d[, c(\"item\", \"price\")]`", "Two columns"],
              ["`d[d$price > 2, ]`", "Rows meeting a condition"],
              ["`subset(d, price > 2, select = c(item, price))`", "Those rows, and only the item and price columns"]
            ]
          },
          "**Adding and changing.** `d$total <- d$price * d$sold` adds a column, calculated row by row. `d$price[4] <- 1.0` changes one value. `d$total <- NULL` removes a column. These change the copy in R, never the file you read.",
          "**Sorting.** `d[order(d$total, decreasing = TRUE), ]` sorts rows; `order(d$a, d$b)` breaks ties by a second column. `head(d[order(d$total, decreasing = TRUE), ], 3)` gives the top three, a pattern you’ll use often.",
          "**Inspecting.** `str(d)` for types, `head(d)` for a few rows, `summary(d)` for ranges and missing values, `nrow(d)` and `ncol(d)` for size, `names(d)` for exact column names. Run them every time you read or change data.",
          "**Factors.** A factor stores categories with a fixed set of levels in a chosen order, which tables, charts and models follow: `factor(size, levels = c(\"small\", \"medium\", \"large\"))`. Since R 4.0, `data.frame()` and `read.csv()` keep text as character unless you ask (`stringsAsFactors = TRUE`).",
          "**Common slips.** Columns of different lengths give `arguments imply differing number of rows`. A misspelled name after `$` gives `NULL` (no error). Forgetting the comma, `d[d$price > 2]`, makes R pick columns and fail with `undefined columns selected`."
        ],
        pro:[
          "**What a data frame really is.** A list of equal-length vectors with a `names` attribute (column names), `row.names`, and class `\"data.frame\"`. That’s why `length(d)` is the number of columns and why `lapply(d, class)` (or `sapply`) applies a function to each column.",
          "**Simplification.** `d[, \"price\"]` drops to a vector because `[` has `drop = TRUE` by default when one column is selected; `d[, \"price\", drop = FALSE]` keeps a data frame. Selecting rows keeps a data frame too, except from a data frame with only one column, which also drops to a vector unless you add `drop = FALSE`. Tibbles (tidyverse) never drop, which is one of their deliberate differences.",
          "**Partial matching.** `$` on a data frame partially matches names: `d$pri` can return the `price` column (R only warns if you set `options(warnPartialMatchDollar = TRUE)`). `d[[\"pri\"]]` doesn’t match partially. Write full names. Tibbles don’t partially match either.",
          "**Row names.** Base data frames carry row names (by default 1, 2, 3…). After subsetting or sorting they keep the originals, which helps trace rows; `rownames(d) <- NULL` resets them. Tibbles drop row names, and `write.csv()` writes them as an extra first column unless you add `row.names = FALSE`.",
          "**Tibbles.** The tidyverse’s `tibble` is a data frame with stricter, friendlier behavior: it prints only what fits with column types shown, never converts strings, and doesn’t partially match. Most base functions accept tibbles; occasionally old code relying on `drop` behaves differently. Data Carpentry’s R lesson reads data with readr and so works with tibbles throughout.",
          "**Factor pitfalls.** `as.numeric()` on a factor returns the level codes (1, 2, 3…), not the numbers in the labels: use `as.numeric(as.character(f))`. Levels not present still show up in `table()` with count 0, which is useful for survey answers nobody chose; `droplevels()` removes them."
        ]
      },
      related:["r-objects-vectors", "reading-csv-r", "summary-stats-r", "tidy-data-principles", "tidyverse"],
      read:[
        {book:"dcss", where:"R for Social Scientists, “Starting with Data”"},
        {book:"r4ds", where:"Chapter 27, “A field guide to base R”"}
      ],
      sources:[
        {
          t:"Data Carpentry, R for Social Scientists source: Starting with Data",
          url:"https://github.com/datacarpentry/r-socialsci/blob/main/episodes/02-starting-with-data.Rmd"
        },
        {t:"R for Data Science (2e) source: A field guide to base R (base-R.qmd)", url:"https://github.com/hadley/r4ds/blob/main/base-R.qmd"}
      ],
      checked:"2026-11"
    },
    {
      id:"reading-csv-r",
      title:"Reading data files into R",
      aka:[
        "read.csv",
        "read.csv2",
        "read.delim",
        "write.csv",
        "working directory",
        "getwd",
        "setwd",
        "relative path",
        "na.strings",
        "fileEncoding",
        "import data in R"
      ],
      tags:["data", "coding", "files"],
      summary:"The working directory and relative paths, reading CSV and similar files with `read.csv()` and friends, checking what arrived, and writing results back out.",
      levels:{
        starter:[
          "To read a file, R must find it. It looks in one folder, the **[[working-directory-r|working directory]]**. `getwd()` shows which folder that is. A name like `\"walks.csv\"` means “in that folder”; `\"data/walks.csv\"` means “in its data subfolder”.",
          "`walks <- read.csv(\"walks.csv\")` reads a [[csv|CSV]] file into a data frame. The first line becomes the column names; each column gets a type; empty cells become `NA` in number columns and `\"\"` in text columns (add `na.strings = c(\"\", \"NA\")` to make them `NA` too).",
          "Then check: `str(walks)` (types), `summary(walks)` (odd values and NAs), `nrow(walks)` (did all the rows arrive?).",
          "In RStudio, an **RStudio project** sets the working directory for you. In the Data Lab, the challenge’s files are already in R’s folder. No file at all? `read.csv(text = \"…\")` reads data written straight into your code, handy on a phone.",
          "Reading a file never changes it: R works on a copy in memory, so your raw data stays safe.",
          {key:"Read with a relative path, then check before you calculate."}
        ],
        builder:[
          {
            table:[
              ["Function", "For"],
              ["`read.csv(f)`", "Commas between values, period decimals"],
              ["`read.csv2(f)`", "Semicolons between values, comma decimals (common in much of Europe and Latin America)"],
              ["`read.delim(f)`", "Tab-separated (TSV) files"],
              ["`read.csv(text = \"…\")`", "Data typed or pasted straight into the code"]
            ]
          },
          "**Useful arguments.** `na.strings = c(\"\", \"NA\", \"n/a\", \"-99\")` lists the codes that mean missing. `header = FALSE` if there’s no header row. `skip = 2` skips lines at the top (titles, notes). `fileEncoding = \"UTF-8\"` (or `\"UTF-8-BOM\"`, for a file with a byte-order mark) helps with accented letters.",
          "**Signs of trouble.** A numeric column read as `chr` contains some text (units, notes, decimal commas). One giant column means the wrong separator. An odd first column name such as `X...id` or `ï..id` points to a byte-order mark ([[byte-order-mark|BOM]], Unit 2) that R didn’t recognize; add `fileEncoding = \"UTF-8-BOM\"`. (R in a UTF-8 setting, as on macOS, Linux and Windows since R 4.2, skips a BOM by itself.) `cannot open the connection` with the warning `No such file or directory` means a wrong name or working directory.",
          "**A checking routine.** After every read: `str()` (are the types right?), `nrow()` (all rows there?), `summary()` (impossible values, NA counts) and `head()` (do the values look like the file?). Two minutes here saves hours later.",
          "**Writing out.** `write.csv(results, \"results.csv\", row.names = FALSE)` saves a data frame. Without `row.names = FALSE`, R adds the row numbers as an extra unnamed first column. Write results to a separate file (or an output folder), never over the raw data."
        ],
        pro:[
          "**Type guessing.** `read.csv()` reads columns as text and then converts each with `type.convert()`: logical, integer, double, or character if anything doesn’t fit. Force types with `colClasses`, for example `colClasses = c(postal_code = \"character\")` to keep leading zeros in codes such as `02139`, which would otherwise become the number 2139.",
          "**Dates** arrive as text. Convert with `as.Date(x)` for ISO dates (`2026-06-30`) or give a format: `as.Date(\"30/06/2026\", format = \"%d/%m/%Y\")`. Unit 2 explains why {{dates-in-data|ISO dates}} save trouble.",
          "**Paths.** Use `/` in paths on every system (R accepts it on Windows). `file.path(\"data\", \"walks.csv\")` builds a path portably. `list.files()` shows what R can see in the working directory, a quick check when a file “isn’t there”. Avoid `setwd()` with an absolute path in shared scripts; R for Data Science and Data Carpentry both recommend projects instead. The here package builds paths from the project root, as Data Carpentry uses.",
          "**Case sensitivity.** Linux (including Posit Cloud and Chromebooks’ Linux) and webR treat `Walks.csv` and `walks.csv` as different files; Windows and macOS usually don’t. Match names exactly so scripts move between systems.",
          "**Other formats and tools.** readr’s `read_csv()` (tidyverse) is faster, reports the column types it chose, and returns a tibble; readxl reads Excel files; haven reads SPSS, Stata and SAS; jsonlite reads JSON. For very large files, `data.table::fread()` or arrow are common. R for Data Science’s Chapter 7 covers readr, and its later chapters cover spreadsheets, databases and arrow.",
          "**Encodings.** Since R 4.2, R on recent Windows uses UTF-8 as its native encoding, which removed many old problems with accented text. Files saved in an older legacy encoding may still need `fileEncoding = \"latin1\"` or similar."
        ]
      },
      related:["csv-files", "data-frames-r", "missing-values", "rstudio-posit", "csv-python"],
      read:[
        {book:"r4ds", where:"Chapter 6, “Workflow: scripts and projects”, and Chapter 7, “Data import”"},
        {book:"dcss", where:"R for Social Scientists, “Before we Start” (“The working directory”) and “Starting with Data” (“Importing data”)"}
      ],
      sources:[
        {
          t:"R for Data Science (2e) source: Workflow: scripts and projects (workflow-scripts.qmd)",
          url:"https://github.com/hadley/r4ds/blob/main/workflow-scripts.qmd"
        },
        {t:"R for Data Science (2e) source: Data import (data-import.qmd)", url:"https://github.com/hadley/r4ds/blob/main/data-import.qmd"},
        {t:"Data Carpentry, R for Social Scientists source: Before we Start", url:"https://github.com/datacarpentry/r-socialsci/blob/main/episodes/00-intro.Rmd"}
      ],
      checked:"2026-11"
    },
    {
      id:"summary-stats-r",
      title:"Summaries, groups, correlation and lm() in base R",
      aka:[
        "mean",
        "median",
        "sd",
        "quantile",
        "IQR",
        "summary()",
        "table()",
        "prop.table",
        "tapply",
        "aggregate",
        "cor()",
        "lm()",
        "coef",
        "group means"
      ],
      tags:["statistics", "data", "coding"],
      summary:"Base R’s summary functions, counting with `table()`, comparing groups with `tapply()` and `aggregate()`, correlation with `cor()`, and a straight-line model with `lm()`, with the NA rules for each.",
      levels:{
        starter:[
          "Each summary from Unit 5 is one function in R: `mean()`, `median()`, `sd()`, `min()`, `max()`, `quantile()`, `IQR()`. `summary()` gives several at once.",
          "If a column has missing values, add `na.rm = TRUE`: `mean(walks$minutes, na.rm = TRUE)`.",
          "Counting: `table(d$answer)` counts each value. `sum(d$age >= 30)` counts rows that pass a test, and `mean(d$answer == \"Yes\")` gives the share (TRUE counts as 1).",
          "Groups: `tapply(d$score, d$group, mean)` gives the mean for each group. Values first, then groups, then the function.",
          "Two variables: `cor(x, y)` gives Pearson’s r; `lm(y ~ x, data = d)` fits a straight line, and its slope says how much y changes per unit of x, on average.",
          {key:"Compare like with like (rates, not totals), and never read a correlation or slope as proof of cause."}
        ],
        builder:[
          {
            table:[
              ["Task", "Base R"],
              ["Center", "`mean(x)`, `median(x)`"],
              ["Spread", "`sd(x)`, `var(x)`, `IQR(x)`, `range(x)`"],
              ["Percentiles", "`quantile(x, c(0.1, 0.9))`"],
              ["Counts / shares", "`table(x)`, `prop.table(table(x))`"],
              ["Cross-table", "`table(d$a, d$b)`"],
              ["Group summary", "`tapply(d$y, d$g, mean)`, `aggregate(y ~ g, data = d, FUN = mean)`"],
              ["Correlation", "`cor(x, y)`, `cor(x, y, method = \"spearman\")`"],
              ["Straight line", "`fit <- lm(y ~ x, data = d)`, `coef(fit)`"]
            ]
          },
          "**NA rules.** `mean`, `median`, `sd`, `sum`, `min`, `max`, `quantile` and `IQR` take `na.rm = TRUE`. `cor()` uses `use = \"complete.obs\"` instead. `table()` drops NA unless `useNA = \"ifany\"`. `aggregate()` with a formula and `lm()` drop incomplete rows automatically, which is convenient but easy to miss: report how many rows were used (`nobs(fit)`).",
          "**sd is the sample version**, dividing by n − 1 (like STDEV.S in spreadsheets). **Quartiles**: `quantile()` defaults to type 7, the same rule as Excel’s QUARTILE.INC and PERCENTILE.INC; textbooks and other programs may differ slightly (Unit 5).",
          "**Compare like with like.** Before comparing group means, check group sizes (`table(d$g)`) and whether groups differ in how far or how long they were observed, such as distance or time. A rate (minutes per km, visits per day) is often fairer than a total, as the hill-route example in this unit shows.",
          "**Reading lm().** `lm(minutes ~ km, data = walks)` gives an intercept and a slope. The slope is the average change in the outcome per one-unit change in the predictor, within the range of the data. `predict(fit, data.frame(km = 5))` gives the line’s value. `abline(fit)` draws it on a scatterplot."
        ],
        pro:[
          "**summary(fit)** adds standard errors, t values, p-values, the residual standard error and R². Unit 7 of this track explains them ({{linear-regression}}). Check residuals before trusting any of it: `plot(fit)` draws four diagnostic plots; patterns in residuals (curves, groups above or below the line) mean the straight line is missing something, like the hill route in this unit’s example.",
          "**More than one predictor.** `lm(minutes ~ km + route, data = walks)` fits separate intercepts for each route (R turns the text column into indicator variables, with the first level as the baseline). Interpreting such models needs care, and is beyond this unit.",
          "**Formula notation.** `y ~ x` appears across R: `lm()`, `aggregate()`, `boxplot()`, `t.test(y ~ g, data = d)`. The left side is the outcome, the right the predictors or groups; `.` means “all other columns”.",
          "**Several summaries per group.** `aggregate(cbind(minutes, km) ~ route, data = walks, FUN = mean)` summarizes several columns at once. `split(d$y, d$g)` returns a list of pieces for anything more complex, and `sapply(split(d$y, d$g), median)` applies a function to each. In the tidyverse, `group_by()` and `summarize()` do this job ({{grouped-summaries}}).",
          "**Weighted and robust choices.** `weighted.mean(x, w)` for weighted averages (Unit 1’s {{averages-misleading}}); `mean(x, trim = 0.1)` for a trimmed mean; `mad()` for a robust spread. Choose the measure for the question, then say which you used.",
          "**Correlation caveats.** Pearson’s r measures straight-line association only and is sensitive to outliers; Spearman’s works on ranks. `cor.test(x, y)` adds a confidence interval and p-value. Neither tells you about cause, and a small sample gives an unstable r."
        ]
      },
      related:[
        "centre-spread",
        "comparing-groups",
        "correlation-coefficient",
        "base-plots-r",
        "linear-regression",
        "grouped-summaries"
      ],
      read:[
        {book:"r4ds", where:"Chapter 27, “A field guide to base R”, section “Apply family”"},
        {book:"ostat", where:"Chapter 12, Section 12.3 “The Regression Equation”"}
      ],
      sources:[
        {t:"R for Data Science (2e) source: A field guide to base R (base-R.qmd)", url:"https://github.com/hadley/r4ds/blob/main/base-R.qmd"},
        {
          t:"OpenStax Introductory Statistics 2e, 12.3 The Regression Equation",
          url:"https://openstax.org/books/introductory-statistics-2e/pages/12-3-the-regression-equation"
        }
      ],
      checked:"2026-11"
    },
    {
      id:"base-plots-r",
      title:"Base R charts",
      aka:[
        "hist()",
        "boxplot()",
        "plot()",
        "barplot()",
        "abline()",
        "base graphics",
        "main",
        "xlab",
        "ylab",
        "png()",
        "dev.off()",
        "saving a chart in R"
      ],
      tags:["charts", "data", "coding"],
      summary:"Drawing histograms, boxplots, scatterplots and bar charts with base R, labeling them properly, and saving them as image files.",
      levels:{
        starter:[
          "Base R draws a chart with one line:",
          {
            list:[
              "`hist(d$minutes)`: a [[histogram-chart|histogram]] of one numeric column.",
              "`boxplot(minutes ~ route, data = d)`: a [[boxplot]] per group.",
              "`plot(d$km, d$minutes)`: a [[scatterplot]] of two numeric columns.",
              "`barplot(table(d$weather))`: a bar chart of counts."
            ]
          },
          "Always add a title and axis labels with units: `main = \"Walk times\"`, `xlab = \"Minutes\"`, `ylab = \"Number of walks\"`. Without them, R labels the chart with your code.",
          "Charts appear in RStudio’s **Plots** tab (**Export** saves them) and under the output in the Data Lab.",
          "Base charts are quick sketches for looking at data as you work: one line, an instant picture. Draw one before you calculate anything, because a picture shows odd values, gaps and shapes that a single number hides.",
          {key:"Base charts take vectors, so pull columns out with `$`, then label everything."}
        ],
        builder:[
          {
            table:[
              ["Argument", "Does"],
              ["`main`, `xlab`, `ylab`", "Title and axis labels"],
              ["`col`, `border`", "Fill and outline colors, e.g. `col = \"gray\"`"],
              ["`breaks`", "Histogram bins: a number (a suggestion) or exact cut points"],
              ["`pch`, `cex`", "Point symbol (19 = solid dot) and size in plot()"],
              ["`xlim`, `ylim`", "Axis ranges, e.g. `ylim = c(0, 100)`"],
              ["`horiz = TRUE`, `las = 1`", "Horizontal bars; horizontal axis labels"]
            ]
          },
          "**Adding to a chart.** After `plot()`, functions add layers: `abline(fit)` (a model line), `abline(h = 50, lty = 2)` (a dashed reference line), `points()`, `lines()`, `text()`, `legend()`.",
          "**Saving from code.** Open a file device, draw, close it:",
          {
            code:"png(\"pace.png\", width = 800, height = 600)\nboxplot(pace ~ route, data = walks,\n  main = \"Pace by route\", ylab = \"Minutes per km\")\ndev.off()",
            lang:"r"
          },
          "`pdf()` and `svg()` work the same way and give sharp vector images for reports. The file is saved in the working directory.",
          "**Formula style.** `boxplot()` and `plot()` also accept a formula and a data frame, which saves typing `$`: `plot(minutes ~ km, data = walks)` draws the same scatterplot as `plot(walks$km, walks$minutes)` (outcome on the left, as in `lm()`).",
          "**Choosing.** A histogram for one distribution’s shape; boxplots to compare groups (say how many values each box summarizes); a scatterplot for two numeric variables; bars for counts. Unit 4’s {{chart-types}} has the full guide."
        ],
        pro:[
          "**Several charts at once.** `par(mfrow = c(1, 2))` puts the next two charts side by side; `par(mfrow = c(1, 1))` returns to one. `par()` controls margins (`mar`), text size and more; it lasts until changed or the device closes.",
          "**Histogram bins.** `breaks = 10` is only a suggestion (R picks “pretty” cut points near it); give exact cut points with `breaks = seq(20, 90, by = 10)`. R’s bins include the right end by default (`right = TRUE`: 20 < x ≤ 30). `hist(x, plot = FALSE)` returns the breaks and counts without drawing, handy for checking.",
          "**Small groups in boxplots.** With fewer than about ten values, a boxplot hides how few points there are. Add them: `stripchart(pace ~ route, data = walks, vertical = TRUE, add = TRUE, pch = 19)`, or use `stripchart()` alone. Show the data where you can.",
          "**Color and accessibility.** `palette.colors()` (R 4.0 and later) gives the Okabe–Ito palette, designed to be distinguishable with common color-vision deficiencies; `hcl.colors(5, \"viridis\")` gives a sequential palette. Don’t rely on color alone, and give every published chart alt text and a short data table or summary (Unit 4, {{colour-in-charts}}).",
          "**Base graphics vs ggplot2.** R for Data Science notes many people use ggplot2 for its defaults, automatic legends and layered grammar, while base plots stay useful because they’re so concise for quick looks. Base graphics draw immediately and can’t be changed afterwards except by redrawing; ggplot2 builds a plot object you can modify and save ({{ggplot2-basics}}, Unit 9)."
        ]
      },
      related:["chart-types", "distributions", "boxplots", "correlation-coefficient", "summary-stats-r", "ggplot2-basics"],
      read:[
        {book:"r4ds", where:"Chapter 27, “A field guide to base R”, section “Plots”"},
        {book:"wilke", where:"Chapter 5, “Directory of visualizations”", note:"For choosing a chart; it uses ggplot2, but the advice applies to any tool."}
      ],
      sources:[
        {t:"R for Data Science (2e) source: A field guide to base R (base-R.qmd), section Plots", url:"https://github.com/hadley/r4ds/blob/main/base-R.qmd"},
        {t:"R NEWS (palette.colors() added in R 4.0.0), r-source mirror", url:"https://github.com/wch/r-source/blob/trunk/doc/NEWS.Rd"}
      ],
      checked:"2026-11"
    },
    {
      id:"r-errors",
      title:"Reading R errors and warnings",
      aka:[
        "R error messages",
        "object not found",
        "could not find function",
        "non-numeric argument to binary operator",
        "unexpected symbol",
        "unexpected end of input",
        "warning message",
        "NAs introduced by coercion",
        "debugging R",
        "getting help with R"
      ],
      tags:["coding", "troubleshooting"],
      summary:"What R’s most common error and warning messages mean, how to find the line at fault, and how to ask for help well.",
      levels:{
        starter:[
          "An **error** stops your code; a **warning** lets it finish but says something looks wrong. Both are R being precise, not R being cross.",
          {
            table:[
              ["Message", "Usually means"],
              ["`object 'x' not found`", "A misspelled name, wrong capitals, or a line not run yet"],
              ["`could not find function \"f\"`", "A misspelled function, or a package not loaded"],
              ["`non-numeric argument to binary operator`", "Math on text"],
              ["`unexpected symbol` / `','` / `')'`", "A missing operator or comma, or a stray one"],
              ["`unexpected end of input`", "An unclosed parenthesis, bracket or quote"]
            ]
          },
          "Read the message, look at the line it names, then check spelling, capitals, quotes, commas, parentheses and brackets. Most errors are one of those.",
          {key:"Capitals count in R: `mean`, not `Mean`; `walks`, not `Walks`."}
        ],
        builder:[
          "**Where to look.** On a computer, R names the function that failed: `Error in Mean(scores) : could not find function \"Mean\"`. In a script, parse errors give a line and column, like `2:12: unexpected ','`, and the Data Lab names the line for you. Look at that spot and just before it.",
          "**Warnings worth reading.**",
          {
            list:[
              "`NAs introduced by coercion`: `as.numeric()` met text it couldn’t convert. Find it with `x[is.na(as.numeric(x))]`.",
              "`argument is not numeric or logical: returning NA`: `mean()` got text or `NULL`, often a misspelled column after `$`.",
              "`longer object length is not a multiple of shorter object length`: two vectors of mismatched lengths were combined.",
              "`cannot open file '…': No such file or directory` (with the error `cannot open the connection`): wrong file name or working directory."
            ]
          },
          "**Silent problems** are worse than errors: a misspelled column gives `NULL`; `walks[walks$minutes > 70, ]` adds a row of NAs when a value is missing; a column of numbers read as text. Check results against what you expect (`str()`, `nrow()`, a quick plot).",
          "**Work in small steps.** Run one line at a time and look at each result. When something breaks, you know which line did it.",
          "**Search well.** Copy the message’s fixed part (leave out your own object names) into a search engine, and look for answers that explain *why*, as well as giving code to paste. Help pages (`?read.csv`) list every argument and end with examples you can run."
        ],
        pro:[
          "**Tracing.** After an error inside nested function calls, `traceback()` shows the chain of calls that led to it. `options(warn = 2)` turns warnings into errors so you can find where one starts. RStudio’s debugger and `browser()` let you pause inside a function and inspect objects.",
          "**Error messages from packages** follow the same pattern but often add hints (tidyverse functions explain which argument was wrong and why). Read the whole message, including lines starting with `ℹ` or `✖`.",
          "**Asking for help well.** Make a **minimal reproducible example** (a “reprex”): the smallest code and data that still show the problem, with `library()` calls and a small data frame built in the code (`dput(head(d))` prints code that recreates your data). Include the exact message and `sessionInfo()`. Often, making the example reveals the bug. Track 2, Unit 10’s {{asking-for-help}} applies to R as well.",
          "**AI assistants** can explain an error message well, but check what they suggest: they may invent functions or arguments that don’t exist, or packages that aren’t on CRAN. Run the suggestion, read the help page (`?function`), and test the result on data where you know the answer.",
          "**The Data Lab’s help.** The lab adds plain-language explanations to common errors (including “did you mean” suggestions for misspelled names) and, when you press Check, says which test failed and why. On a computer you get R’s own message only, so learning to read it pays off."
        ]
      },
      related:["r-objects-vectors", "data-frames-r", "reading-tracebacks", "asking-for-help", "py-errors-tracebacks"],
      read:[
        {book:"r4ds", where:"Chapter 2, “Workflow: basics”, section “What’s in a name?”, and Chapter 8, “Workflow: getting help”"}
      ],
      sources:[
        {t:"R for Data Science (2e) source: Workflow: basics (workflow-basics.qmd)", url:"https://github.com/hadley/r4ds/blob/main/workflow-basics.qmd"},
        {t:"R for Data Science (2e) source: Workflow: getting help (workflow-help.qmd)", url:"https://github.com/hadley/r4ds/blob/main/workflow-help.qmd"}
      ],
      checked:"2026-11"
    }
  ],
  terms:[
    {
      id:"r-language",
      term:"R",
      def:"A free, open-source programming language, and the program that runs it, designed for statistics, data analysis and charts.",
      codex:"r-intro"
    },
    {
      id:"cran",
      term:"CRAN",
      def:"The Comprehensive R Archive Network: the official network of websites where you download R and most R packages.",
      codex:"r-intro"
    },
    {
      id:"r-package",
      term:"R package",
      def:"An add-on for R that bundles extra functions, data and help pages. Install it once with `install.packages()`, then load it each session with `library()`.",
      codex:"r-intro"
    },
    {
      id:"ide",
      term:"IDE",
      def:"Integrated development environment: a program that combines a code editor, a place to run code, and tools such as file browsers and help in one window. RStudio is an IDE for R.",
      codex:"rstudio-posit"
    },
    {
      id:"rstudio",
      term:"RStudio",
      def:"A free IDE for R, made by Posit. It needs R installed, and shows scripts, the console, your objects, files, charts and help in one window.",
      codex:"rstudio-posit"
    },
    {
      id:"posit-cloud",
      term:"Posit Cloud",
      def:"A website that runs RStudio on Posit’s servers, so you can use R in a web browser without installing anything. The free plan has a monthly limit on compute hours.",
      codex:"rstudio-posit"
    },
    {
      id:"webr",
      term:"webR",
      def:"A version of R rebuilt in WebAssembly so it runs inside a web page, on your own device. This app’s Data Lab uses it.",
      codex:"rstudio-posit"
    },
    {
      id:"webassembly",
      term:"WebAssembly",
      def:"A compact format that lets programs written in languages such as C run inside web browsers at close to normal speed. Often shortened to Wasm.",
      codex:"rstudio-posit"
    },
    {
      id:"r-console",
      term:"Console (R)",
      def:"The place where R runs commands as you type them. `>` means R is ready; `+` means it’s waiting for you to finish a command.",
      codex:"rstudio-posit"
    },
    {
      id:"r-script",
      term:"R script",
      def:"A plain-text file of R code, with a name ending in `.R`, that you save and can run again from top to bottom. It is the record of your analysis.",
      codex:"rstudio-posit"
    },
    {
      id:"r-object",
      term:"Object (R)",
      def:"A value stored under a name, such as `price <- 12.5`. Objects hold values, not formulas: they don’t update when other objects change.",
      codex:"r-objects-vectors"
    },
    {
      id:"assignment-r",
      term:"Assignment (<-)",
      def:"Storing a value under a name with the arrow `<-`, read as “gets”: `total <- price * qty`. `=` also works at the start of a line.",
      codex:"r-objects-vectors"
    },
    {
      id:"r-vector",
      term:"Vector (R)",
      def:"An ordered set of values of one type, made with `c()`, such as `c(4, 8, 6)`. Arithmetic and comparisons work on every element at once.",
      codex:"r-objects-vectors"
    },
    {
      id:"r-function",
      term:"Function (R)",
      def:"A named action you call with parentheses, like `mean(x)` or `round(x, digits = 2)`. The values inside the parentheses are its arguments.",
      codex:"r-objects-vectors"
    },
    {
      id:"data-frame",
      term:"Data frame",
      def:"R’s table: a set of column vectors of equal length, side by side, with one row per observation and one column per variable. Each column has one type.",
      codex:"data-frames-r"
    },
    {
      id:"r-factor",
      term:"Factor",
      def:"A column or vector of categories with a fixed set of allowed values (levels) in a chosen order, which tables, charts and models follow.",
      codex:"data-frames-r"
    },
    {
      id:"working-directory-r",
      term:"Working directory (R)",
      def:"The folder where R looks for files and saves them. `getwd()` shows it; an RStudio project sets it to the project’s folder.",
      codex:"reading-csv-r"
    },
    {
      id:"r-formula",
      term:"Formula (R)",
      def:"An expression with a tilde, such as `minutes ~ km`: the outcome on the left, predictors or groups on the right. Used by `lm()`, `aggregate()` and `boxplot()`.",
      codex:"summary-stats-r"
    }
  ],
  bank:[
    {
      id:"t3u7-q01",
      lesson:"t3u7-l1",
      level:1,
      q:"What is “base R”?",
      options:[
        {
          t:"R as installed, with its standard packages",
          ok:true,
          why:"Base R includes the core language plus packages such as stats, graphics and utils, which load automatically."
        },
        {t:"An older, simpler version of R for beginners", why:"Base R is current R; it isn’t a cut-down edition."},
        {t:"The tidyverse family of packages", why:"The tidyverse is a set of add-on packages you install separately."},
        {t:"The R code that runs on Posit’s servers", why:"Where R runs doesn’t change what base R is."}
      ]
    },
    {
      id:"t3u7-q05",
      lesson:"t3u7-l1",
      level:1,
      q:"In the Data Lab, what does **Check** do that **▶ Run** doesn’t?",
      options:[
        {
          t:"Tests the objects your code makes against what the task asks",
          ok:true,
          why:"Check runs your code and tests its results. In most challenges with a data file, it also repeats the test on a second version of the file with different numbers, so typed-in answers don’t pass."
        },
        {t:"Shows what your code prints", why:"That’s what ▶ Run does (Check shows output too, but its job is testing)."},
        {t:"Shows one correct answer", why:"That’s Show an answer."},
        {t:"Puts the starting code back", why:"That’s Start again."}
      ]
    },
    {
      id:"t3u7-q07",
      lesson:"t3u7-l1",
      level:1,
      q:"What is CRAN?",
      options:[
        {t:"The official archive where you download R and most packages", ok:true, why:"CRAN, the Comprehensive R Archive Network, hosts R and thousands of packages."},
        {t:"The company that makes RStudio", why:"That’s Posit."},
        {t:"R’s chart-drawing package", why:"Base R’s charts are in the graphics package."},
        {t:"A file type for R scripts", why:"R scripts end in `.R`."}
      ]
    },
    {
      id:"t3u7-q08",
      lesson:"t3u7-l1",
      level:2,
      q:"Which reason for using an R script instead of clicking in a spreadsheet is strongest?",
      options:[
        {
          t:"The script records every step, so it can be rerun and checked",
          ok:true,
          why:"Repeatability is the main reason: new data, a reviewer or your future self can rerun and inspect each step."
        },
        {t:"R can’t make mistakes", why:"R does exactly what you write, including mistakes; the script makes them findable."},
        {t:"Scripts don’t need the data file", why:"A script still reads the data; it records what is done with it."},
        {t:"Spreadsheets can’t calculate means or other statistics reliably", why:"They can; the difference is the record of steps."}
      ]
    },
    {
      id:"t3u7-q09",
      lesson:"t3u7-l1",
      level:3,
      q:"Tomás opens a Data Lab R challenge on a train with a weak signal, and it seems stuck on “Starting R…”. What is the likeliest explanation?",
      options:[
        {
          t:"The first time, the lab has to download R",
          ok:true,
          why:"The download is up to 46 MB, which takes a while on a slow connection. webR has to download once; after that it’s saved, and the lab starts quickly."
        },
        {t:"The Data Lab only works on computers", why:"It runs in the browser on phones and tablets too."},
        {t:"His code has an error", why:"He hasn’t run anything yet; R is still starting."},
        {t:"He needs to sign in to Posit Cloud before it can start", why:"The Data Lab doesn’t use Posit Cloud or any account."}
      ]
    },
    {
      id:"t3u7-q50",
      level:2,
      q:"In the Data Lab you run `1:30`. The second line of the output starts with `[26]`. What does `[26]` mean?",
      options:[
        {
          t:"The first value on that line is value number 26",
          ok:true,
          why:"The number in brackets is the position of the first value on the line. Values 1 to 25 fit on the first line."
        },
        {t:"R found 26 problems", why:"Errors start with the word Error. `[26]` is a position."},
        {t:"The line holds 26 values", why:"The second line holds values 26 to 30: five values."},
        {t:"The answer to `1:30` is 26", why:"`1:30` is the 30 whole numbers from 1 to 30. `[26]` only numbers the line."}
      ],
      lesson:"t3u7-l1"
    },
    {
      id:"t3u7-q02",
      lesson:"t3u7-l6",
      level:2,
      q:"Amara has a school laptop where she can’t install software, and she needs RStudio with the tidyverse. Which option fits best?",
      options:[
        {
          t:"Posit Cloud in her browser",
          ok:true,
          why:"Posit Cloud runs RStudio on Posit’s servers, needs no installing, and can install packages such as the tidyverse."
        },
        {t:"The Data Lab", why:"The Data Lab has base R only; it can’t load the tidyverse."},
        {t:"Install RStudio without R", why:"RStudio needs R, and she can’t install either."},
        {t:"Open the `.R` file in a word processor", why:"A word processor can show code but can’t run it."}
      ]
    },
    {
      id:"t3u7-q03",
      lesson:"t3u7-l6",
      level:1,
      q:"Why must R be installed before RStudio?",
      options:[
        {
          t:"RStudio is a window around R and needs it to run",
          ok:true,
          why:"RStudio is an IDE that runs R in the background; R itself does the calculating, so RStudio needs to find it."
        },
        {t:"RStudio replaces R once it’s installed", why:"RStudio never replaces R; it depends on it."},
        {t:"R must be installed first to set up RStudio’s menus", why:"RStudio sets up its own menus. It needs R because R does the calculating."},
        {t:"It doesn’t matter: RStudio Desktop includes its own copy of R", why:"RStudio Desktop doesn’t include R; you install R from CRAN separately."}
      ]
    },
    {
      id:"t3u7-q04",
      lesson:"t3u7-l6",
      level:2,
      q:"Which of these lines leaves RStudio’s console showing `+` after you press Enter?",
      options:[
        {
          t:"`round(3.14159, 2`",
          ok:true,
          why:"The parenthesis of `round(` isn’t closed, so R waits for the rest of the command and shows `+`. Type `)` and press Enter, or press Esc."
        },
        {t:"`round(3.14159, 2)`", why:"This line is complete. R answers `[1] 3.14` and shows `>` again."},
        {t:"`Mean(c(4, 8))`", why:"The line is complete, so R runs it and stops with an error: could not find function \"Mean\". No `+`."},
        {t:"`\"3.14\" * 2`", why:"The line is complete. R runs it and gives an error about math with text, then shows `>` again."}
      ]
    },
    {
      id:"t3u7-q06",
      lesson:"t3u7-l6",
      level:3,
      q:"Lucía works with patient records at a clinic and wants to practice R on them. Which choice keeps the data on her own computer?",
      options:[
        {
          t:"R and RStudio Desktop on her work computer, if allowed",
          ok:true,
          why:"With desktop R the data stays on the machine. Clinic data is sensitive, so she should also follow her organization’s rules."
        },
        {
          t:"Uploading the records to Posit Cloud",
          why:"Posit Cloud stores files on Posit’s servers, so the data leaves her computer. Only do that if her organization has agreed."
        },
        {t:"Emailing the file to herself to use on her phone instead", why:"Email sends the data through other servers; it doesn’t keep it on her computer."},
        {t:"Any option: R data is always encrypted", why:"R doesn’t encrypt your data; where it’s stored depends on how you run R."}
      ]
    },
    {
      id:"t3u7-q49",
      level:2,
      q:"Lucía types her analysis line by line in RStudio’s console. A week later, she can’t remember which steps she ran. What would have helped most?",
      options:[
        {
          t:"Writing the steps in a script and saving it",
          ok:true,
          why:"A script is a saved file of code. She could reopen it, read every step and run it again from the top."
        },
        {t:"Taking a screenshot of the Environment pane", why:"The Environment pane lists the objects she made, not the steps that made them."},
        {t:"Leaving RStudio open all week", why:"The console keeps a History of commands, but it mixes in every mistake and test. A script is the tidy record."},
        {t:"Typing faster", why:"Speed doesn’t keep a record. A saved script does."}
      ],
      lesson:"t3u7-l6"
    },
    {
      id:"t3u7-q51",
      level:1,
      q:"In RStudio’s default layout, which pane lists the objects you have created?",
      options:[
        {t:"Environment", ok:true, why:"The Environment pane, top right, shows each object with a preview of its value."},
        {t:"Console", why:"The console runs commands and shows their results. It doesn’t list your objects."},
        {t:"Source", why:"The Source pane holds your scripts."},
        {t:"Plots", why:"The Plots tab shows charts."}
      ],
      lesson:"t3u7-l6"
    },
    {
      id:"t3u7-q10",
      lesson:"t3u7-l2",
      level:1,
      q:"What does `x <- 7` do?",
      options:[
        {t:"Stores 7 in an object called x", ok:true, why:"`<-` assigns, and nothing is printed. To see the value, type `x` on its own."},
        {
          t:"Checks whether x is less than minus 7",
          why:"With spaces as `x < -7` that would be a comparison; `<-` together is assignment. (Spaces around `<-` make code clearer.)"
        },
        {t:"Prints 7", why:"Assignment is silent."},
        {t:"Makes x always equal to 7, even if reassigned", why:"A later `x <- …` replaces it."}
      ]
    },
    {
      id:"t3u7-q12",
      lesson:"t3u7-l2",
      level:1,
      q:"What type is `\"3.5\"` in R?",
      options:[
        {t:"Character (text)", ok:true, why:"The quotes make it text, even though it contains digits."},
        {t:"Numeric", why:"Without quotes, 3.5 would be numeric."},
        {t:"Logical", why:"Logical values are TRUE and FALSE."},
        {t:"Integer", why:"Integers are whole numbers without quotes, such as `4L`."}
      ]
    },
    {
      id:"t3u7-q15",
      lesson:"t3u7-l2",
      level:2,
      q:"`n <- 5`, then `m <- n + 1`, then `n <- 0`. What does `m * 2` give?",
      options:[
        {t:"12", ok:true, why:"`m` stored 6 when its line ran. Changing `n` later doesn’t change `m`, so `m * 2` is 12."},
        {t:"2", why:"That uses `n <- 0` to work `m` out again (0 + 1 = 1). R objects hold values, not formulas, so `m` is still 6."},
        {t:"0", why:"`m` doesn’t follow `n`. It holds the 6 it got when its line ran."},
        {t:"An error, because n changed", why:"Changing an object is allowed and gives no message."}
      ]
    },
    {
      id:"t3u7-q46",
      level:2,
      q:"`n <- 8`. Which line gives `TRUE`?",
      options:[
        {t:"`n >= 8`", ok:true, why:"`>=` asks “greater than or equal?”. 8 is equal to 8, so the answer is TRUE."},
        {t:"`n > 8`", why:"8 isn’t greater than 8, so this is FALSE. `>=` would include 8."},
        {t:"`n != 8`", why:"`!=` asks “is it different?”. n is 8, so this is FALSE."},
        {t:"`n = 8`", why:"A single `=` stores 8 in n again. It doesn’t ask a question, and it prints nothing."}
      ],
      lesson:"t3u7-l2"
    },
    {
      id:"t3u7-q52",
      level:2,
      q:"What does R print for `(2 + 3) * 4 - 1`?",
      options:[
        {t:"19", ok:true, why:"Parentheses first: 2 + 3 = 5. Then multiply: 5 × 4 = 20. Then subtract: 20 − 1 = 19."},
        {t:"13", why:"That ignores the parentheses (2 + 12 − 1). The part in parentheses is worked out first."},
        {t:"15", why:"That works out 4 − 1 first. Only the part in parentheses comes first; then `*` before `-`."},
        {t:"20", why:"That forgets the `- 1` at the end."}
      ],
      lesson:"t3u7-l2"
    },
    {
      id:"t3u7-q53",
      level:3,
      q:"Mei types `price <- \"12.50\"` and then `price * 2`. R stops with `non-numeric argument to binary operator`. What is wrong?",
      options:[
        {
          t:"The quotes made `price` text, and you can’t do math with text",
          ok:true,
          why:"`\"12.50\"` is character. Write `price <- 12.50` without quotes, or use `as.numeric(price) * 2`."
        },
        {t:"`*` doesn’t work with decimals", why:"`12.5 * 2` works and gives 25. The problem is the quotes."},
        {t:"`price` is a name R keeps for itself", why:"`price` is an ordinary name. You can store anything in it."},
        {t:"She should have used `=` instead of `<-`", why:"`=` would store the same text. The quotes are the problem."}
      ],
      lesson:"t3u7-l2"
    },
    {
      id:"t3u7-q11",
      lesson:"t3u7-l7",
      level:2,
      q:"`v <- c(5, 10, 15, 20)`. What does `sum(v[v >= 10])` give?",
      options:[
        {t:"45", ok:true, why:"`v >= 10` keeps 10, 15 and 20, and `sum()` adds them: 45."},
        {t:"35", why:"That leaves out the 10. `>=` means greater than **or equal**, so 10 is kept."},
        {t:"3", why:"3 is how many values pass the test, which `sum(v >= 10)` would give. Here the brackets pick the values, and `sum()` adds them."},
        {t:"50", why:"That adds all four values. The 5 fails the test and is dropped."}
      ]
    },
    {
      id:"t3u7-q13",
      lesson:"t3u7-l7",
      level:2,
      q:"What does `round(mean(c(2, 3, 5)), 1)` give?",
      options:[
        {t:"3.3", ok:true, why:"Inside first: the mean is 10 ÷ 3 = 3.333…; rounded to 1 decimal place, 3.3."},
        {t:"3.333333", why:"That’s the mean before rounding; the outer round() takes it to 1 decimal place."},
        {t:"3", why:"That would be `round(…)` with the default digits = 0."},
        {t:"10", why:"That’s the sum, not the mean."}
      ]
    },
    {
      id:"t3u7-q14",
      lesson:"t3u7-l7",
      level:3,
      q:"Mei writes `hours <- c(2, 3, NA, 4)` then `total <- sum(hours)`. `total` is NA. What’s the best fix if the missing day should simply be left out?",
      options:[
        {t:"`total <- sum(hours, na.rm = TRUE)`", ok:true, why:"na.rm = TRUE drops missing values first, giving 9; she should mention that one day is missing."},
        {t:"Replace NA with 0 by typing it in", why:"That claims she worked 0 hours that day, which may be false. Leaving it out and saying so is honest."},
        {t:"`total <- sum(hours) - NA`", why:"Arithmetic with NA gives NA."},
        {t:"`total <- sum(\"hours\")`", why:"That passes the text “hours”, not the vector, and gives an error."}
      ]
    },
    {
      id:"t3u7-q54",
      level:1,
      q:"What does `length(c(4, 9, 2, 7))` give?",
      options:[
        {t:"4", ok:true, why:"`length()` counts the values in a vector: four."},
        {t:"22", why:"22 is the sum, which `sum()` gives."},
        {t:"9", why:"9 is the largest value, which `max()` gives."},
        {t:"1", why:"The vector is one object, but it holds four values."}
      ],
      lesson:"t3u7-l7"
    },
    {
      id:"t3u7-q55",
      level:2,
      q:"`x <- c(8, 3, 6)`. What does `x[c(1, 3)]` give?",
      options:[
        {t:"`[1] 8 6`", ok:true, why:"`c(1, 3)` picks the values in positions 1 and 3: 8 and 6."},
        {t:"`[1] 1 3`", why:"1 and 3 are the positions. The brackets give the values in those positions."},
        {t:"`[1] 8 3`", why:"That would be positions 1 and 2, `x[1:2]`."},
        {t:"`[1] 3`", why:"That is `x[2]`, the value in position 2."}
      ],
      lesson:"t3u7-l7"
    },
    {
      id:"t3u7-q56",
      level:3,
      q:"Hana stores her sleep for five nights: `sleep <- c(7, 6.5, NA, 8, 7.5)`. `mean(sleep, na.rm = TRUE)` gives 7.25. How should she report it?",
      options:[
        {
          t:"“Mean 7.25 hours over 4 nights; 1 night wasn’t recorded.”",
          ok:true,
          why:"`na.rm = TRUE` left out the missing night, so the mean is of 4 nights. Saying so is honest."
        },
        {t:"“Mean 7.25 hours over 5 nights.”", why:"Only 4 nights went into the mean. The missing night was left out."},
        {t:"Replace the NA with 0 and report the new mean", why:"That claims she slept 0 hours, which is almost certainly false, and it pulls the mean down to 5.8."},
        {t:"Report NA, because one night is missing", why:"She can report the mean of the known nights, as long as she says one is missing."}
      ],
      lesson:"t3u7-l7"
    },
    {
      id:"t3u7-q16",
      lesson:"t3u7-l8",
      level:1,
      q:"Which line causes `could not find function \"Sum\"`?",
      options:[
        {t:"`Sum(c(1, 2))`", ok:true, why:"R’s function is `sum`, lower case. Capitals count."},
        {t:"`sum(1, 2)`", why:"That’s correct and gives 3: sum() adds all its arguments."},
        {t:"`Sum <- 3`", why:"That creates an object called Sum; no function is called."},
        {t:"`sum(Sum)`", why:"That calls `sum`, which exists. If no object `Sum` exists, R says object 'Sum' not found, not a missing function."}
      ]
    },
    {
      id:"t3u7-q17",
      lesson:"t3u7-l8",
      level:3,
      q:"Dmitri writes `cost <- 4,50` (the way prices are written in his country). What happens, and how should he write it?",
      options:[
        {
          t:"An error (`unexpected ','`); write `cost <- 4.50`",
          ok:true,
          why:"R always uses a period for decimals. A comma separates things, whatever the computer’s language settings."
        },
        {t:"R stores 4.5 because it follows the computer’s settings", why:"R’s code doesn’t follow regional decimal settings."},
        {t:"R stores 450", why:"R doesn’t treat commas as thousands separators either; it’s an error."},
        {t:"R stores two values, 4 and 50", why:"That would need `c(4, 50)`."}
      ]
    },
    {
      id:"t3u7-q18",
      lesson:"t3u7-l8",
      level:2,
      q:"`as.numeric(c(\"12\", \"7\", \"n/a\"))` gives `12 7 NA` with a warning. What does the warning tell you?",
      options:[
        {
          t:"One value couldn’t become a number, so it became NA",
          ok:true,
          why:"`NAs introduced by coercion` means R met text (“n/a”) that isn’t a number. Check the data."
        },
        {t:"The code stopped without a result", why:"A warning lets the code finish; an error stops it."},
        {t:"12 and 7 were changed", why:"They converted correctly."},
        {t:"Nothing important; warnings like this can safely be ignored", why:"Warnings often point at messy data and are worth reading."}
      ]
    },
    {
      id:"t3u7-q57",
      level:1,
      q:"What is the difference between an error and a warning in R?",
      options:[
        {
          t:"An error stops the code; a warning lets it finish but flags a possible problem",
          ok:true,
          why:"After an error, nothing more runs. After a warning, you get a result, which may not be what you wanted."
        },
        {t:"They are the same thing", why:"They behave differently: only an error stops R."},
        {t:"A warning stops the code; an error doesn’t", why:"It is the other way round."},
        {t:"Warnings appear only in RStudio", why:"The Data Lab shows warnings too, under the output."}
      ],
      lesson:"t3u7-l8"
    },
    {
      id:"t3u7-q58",
      level:2,
      q:"In the Data Lab you run `x <- c(1, 2, 3`. What does R say?",
      options:[
        {t:"`unexpected end of input`", ok:true, why:"The parenthesis of `c(` isn’t closed. R reached the end of the code while still waiting for `)`."},
        {t:"`object 'x' not found`", why:"R never got as far as running the line. It couldn’t read it."},
        {t:"`non-numeric argument to binary operator`", why:"There is no math with text here."},
        {t:"`unexpected ','`", why:"The commas are in the right places. The missing piece is the `)` at the end."}
      ],
      lesson:"t3u7-l8"
    },
    {
      id:"t3u7-q59",
      level:3,
      q:"Kenji’s script has four lines. Line 1 stores `x <- c(3, 5, 7)`. Line 2 is `mean(x)`. Line 3 is `Sd(x)`. Line 4 is `max(x)`. What does he see when he runs it?",
      options:[
        {
          t:"`[1] 5`, then an error about `Sd`; line 4 doesn’t run",
          ok:true,
          why:"R runs from the top. Line 2 prints the mean. Line 3 is a running error (could not find function \"Sd\"), so R stops there."
        },
        {
          t:"Only the error; nothing prints",
          why:"That happens with a reading error, such as a missing parenthesis. `Sd(x)` is valid grammar, so lines 1 and 2 run first."
        },
        {t:"`[1] 5`, the error, and then `[1] 7`", why:"After an error, R stops. Line 4 never runs."},
        {t:"`[1] 5`, `[1] 2` and `[1] 7`", why:"R doesn’t correct `Sd` to `sd`. Capitals count."}
      ],
      lesson:"t3u7-l8"
    },
    {
      id:"t3u7-q19",
      lesson:"t3u7-l3",
      level:1,
      q:"Which describes a data frame?",
      options:[
        {t:"Equal-length column vectors side by side, one type per column", ok:true, why:"That’s the structure: columns are vectors; rows are observations."},
        {t:"A grid where each cell can have its own type, like a spreadsheet", why:"In R the type belongs to the whole column."},
        {t:"A single long vector", why:"A data frame has several columns."},
        {t:"A list of column names and their types", why:"That is what `str()` prints about a data frame. The data frame holds the values themselves."}
      ]
    },
    {
      id:"t3u7-q20",
      lesson:"t3u7-l3",
      level:2,
      q:"`d` has 120 rows and 6 columns. What does `dim(d)` give?",
      options:[
        {t:"120 6", ok:true, why:"dim() gives rows, then columns."},
        {t:"6 120", why:"Rows come first."},
        {t:"720", why:"dim() doesn’t multiply; it gives both sizes."},
        {t:"6", why:"That’s ncol(d) or length(d)."}
      ]
    },
    {
      id:"t3u7-q21",
      lesson:"t3u7-l3",
      level:2,
      q:"Which line gives the mean of the `price` column of `shop` as one number?",
      options:[
        {t:"`mean(shop$price)`", ok:true, why:"`$` gives the column as a vector, and mean() averages it."},
        {t:"`mean(shop)`", why:"mean() needs a numeric vector, not a whole data frame; it returns NA with a warning."},
        {t:"`mean(price)`", why:"There’s no object called price on its own; the column is inside shop."},
        {t:"`shop$mean(price)`", why:"`$` picks columns, not functions."}
      ]
    },
    {
      id:"t3u7-q22",
      lesson:"t3u7-l3",
      level:3,
      q:"`names(club)` shows `\"name\" \"age\" \"town\"`. What does `club$Town` print?",
      options:[
        {
          t:"`NULL`",
          ok:true,
          why:"Capitals count, and there is no column called `Town`. `$` with a name that doesn’t exist gives `NULL`, meaning “nothing”, with no error."
        },
        {t:"The town column", why:"The column is `town`, with a small t. R doesn’t correct capitals."},
        {
          t:"`Error: object 'Town' not found`",
          why:"That error comes from a name on its own. After `$`, a missing column gives `NULL` instead, which makes this mistake easy to miss."
        },
        {t:"`NA`", why:"`NA` means a missing value inside a column. Here there is no column at all, so R gives `NULL`."}
      ]
    },
    {
      id:"t3u7-q23",
      lesson:"t3u7-l3",
      level:1,
      q:"What does `d[3, ]` give?",
      options:[
        {t:"Row 3, with all columns", ok:true, why:"The part before the comma picks rows; empty after it means all columns."},
        {t:"Column 3, with all rows", why:"That would be `d[, 3]`."},
        {t:"The first 3 rows", why:"That would be `d[1:3, ]` or `head(d, 3)`."},
        {t:"An error, because the columns part is empty", why:"An empty part means “all”."}
      ]
    },
    {
      id:"t3u7-q26",
      lesson:"t3u7-l3",
      level:2,
      q:"Why does `data.frame(a = c(1, 2, 3), b = c(\"x\", \"y\"))` fail?",
      options:[
        {
          t:"The columns have different lengths (3 and 2)",
          ok:true,
          why:"Every column must have one value per row; R says the arguments imply differing numbers of rows."
        },
        {t:"A data frame can’t mix numbers and text", why:"It can, one type per column."},
        {t:"Column names must be longer than one letter", why:"Short names like a and b are allowed."},
        {t:"Text needs single quotes", why:"Double and single quotes both work."}
      ]
    },
    {
      id:"t3u7-q27",
      lesson:"t3u7-l3",
      level:1,
      q:"Which is the most useful first look at a new data frame’s columns and their types?",
      options:[
        {t:"`str(d)`", ok:true, why:"str() lists rows, columns, each column’s type and first values."},
        {t:"`mean(d)`", why:"That doesn’t work on a whole data frame."},
        {t:"`length(d)`", why:"That only counts columns."},
        {t:"`d[1]`", why:"That shows only the first column."}
      ]
    },
    {
      id:"t3u7-q28",
      lesson:"t3u7-l4",
      level:1,
      q:"What is R’s working directory?",
      options:[
        {t:"The folder where R looks for files and saves them", ok:true, why:"A file name without a folder means “in the working directory”; getwd() shows it."},
        {t:"The folder where the R program itself is installed", why:"That’s a different place; you rarely need it."},
        {t:"The list of objects you’ve created", why:"That’s the environment."},
        {t:"Your Downloads folder, always", why:"It’s wherever R was started or the project is; you can check with getwd()."}
      ]
    },
    {
      id:"t3u7-q29",
      lesson:"t3u7-l4",
      level:2,
      q:"`read.csv(\"sales.csv\")` stops with “cannot open the connection” and a warning “No such file or directory”. What should you check first?",
      options:[
        {
          t:"The file’s exact name and location",
          ok:true,
          why:"R couldn’t find the file in the working directory: check spelling (and capitals on Linux, Posit Cloud and the Data Lab) and run getwd() or list.files()."
        },
        {t:"Whether the CSV has a header row", why:"R didn’t get as far as reading the contents."},
        {t:"Whether R needs updating to a newer version", why:"read.csv() works in every R version; the file wasn’t found."},
        {t:"Whether the numbers use periods", why:"That matters once the file is read; here it wasn’t opened at all."}
      ]
    },
    {
      id:"t3u7-q30",
      lesson:"t3u7-l4",
      level:3,
      q:"Ana reads a CSV from a colleague in Germany. `str()` shows one column called `name.age.score` with values like `\"Jo;31;45\"`. What happened, and what’s the fix?",
      options:[
        {
          t:"Semicolons between values; use `read.csv2()`",
          ok:true,
          why:"The file uses semicolons between values, as is common where decimals are written with a comma. read.csv() looked for commas, found none, and kept each whole line as one value. read.csv2() expects `;` between values and `,` for decimals."
        },
        {t:"The file is damaged; ask the colleague to send it again", why:"It’s a common, valid format; only the separator differs."},
        {t:"Add `header = FALSE`", why:"The header isn’t the problem; the separator is."},
        {t:"Use `as.numeric()` on the column", why:"The values are still glued together; read the file with the right separator first."}
      ]
    },
    {
      id:"t3u7-q36",
      lesson:"t3u7-l4",
      level:3,
      q:"Sione shares a script that starts with `setwd(\"C:/Users/Sione/Desktop/project\")`. Fatima, on a Mac, can’t run it. What’s the better habit?",
      options:[
        {
          t:"Use an RStudio project and relative paths",
          ok:true,
          why:"A relative path looks like `\"data/file.csv\"`. A project sets the working directory to its folder on any computer, so relative paths work everywhere."
        },
        {t:"Fatima should create the same Windows folders on her Mac", why:"That’s fragile and won’t work on every system."},
        {t:"Use backslashes in the path", why:"Backslashes don’t help other computers find Sione’s Desktop (and need doubling in R strings)."},
        {t:"Email the data inside the script", why:"Possible for tiny data, but it doesn’t fix the path habit."}
      ]
    },
    {
      id:"t3u7-q60",
      level:2,
      q:"In a file, a dash (`-`) means a value wasn’t recorded. Which argument of `read.csv()` tells R that?",
      options:[
        {
          t:"`na.strings = c(\"\", \"NA\", \"-\")`",
          ok:true,
          why:"`na.strings` lists the texts that mean “missing”. Those cells become `NA`, and the column can stay numeric."
        },
        {t:"`na.rm = TRUE`", why:"`na.rm` belongs to summary functions such as `mean()`. `read.csv()` uses `na.strings`."},
        {t:"`text = \"-\"`", why:"`text =` gives `read.csv()` the whole file as text. It doesn’t mark missing values."},
        {t:"`header = FALSE`", why:"`header` says whether the first line holds column names. It has nothing to do with missing values."}
      ],
      lesson:"t3u7-l4"
    },
    {
      id:"t3u7-q61",
      level:3,
      q:"Ana reads a survey file. `summary(d$age)` shows `Min. -1` and `Max. 999`. What is the most likely explanation?",
      options:[
        {
          t:"The survey used codes such as -1 and 999 for “unknown”",
          ok:true,
          why:"Ages can’t be negative or 999. Check the survey’s notes, then read those codes as missing (for example with `na.strings`) before you calculate."
        },
        {t:"A few people are very old", why:"Nobody is 999 years old, and nobody is −1. These are codes or typos."},
        {t:"`summary()` made a mistake", why:"`summary()` reports the values that are there. The data contain −1 and 999."},
        {t:"The file used semicolons", why:"A wrong separator glues values together into text; it doesn’t make odd numbers."}
      ],
      lesson:"t3u7-l4"
    },
    {
      id:"t3u7-q31",
      lesson:"t3u7-l9",
      level:2,
      q:"Which line keeps the rows of `d` where `country` is \"Chile\" or \"Peru\"?",
      options:[
        {t:"`subset(d, country %in% c(\"Chile\", \"Peru\"))`", ok:true, why:"%in% tests whether each value is one of the listed ones."},
        {t:"`subset(d, country == \"Chile\" & country == \"Peru\")`", why:"One value can’t be both at once, so this keeps no rows. You want “or” (`|`) or %in%."},
        {t:"`d[country %in% c(\"Chile\", \"Peru\"), ]`", why:"Inside `d[ ]` you need `d$country`; country on its own isn’t found."},
        {
          t:"`d[d$country == c(\"Chile\", \"Peru\")]`",
          why:"`==` with two values compares them in turn (Chile, Peru, Chile, Peru…) instead of testing “one of these”, and the missing comma picks columns, which gives an error."
        }
      ]
    },
    {
      id:"t3u7-q35",
      lesson:"t3u7-l9",
      level:2,
      q:"`d$score` has one missing value. Which line lists the rows with a score over 80 and no extra row of NAs?",
      options:[
        {t:"`subset(d, score > 80)`", ok:true, why:"`subset()` keeps only the rows where the condition is definitely TRUE, so the missing score is left out."},
        {
          t:"`d[d$score > 80, ]`",
          why:"The missing score makes the condition NA for that row, and square brackets turn it into a row of NAs. `d[which(d$score > 80), ]` would avoid it."
        },
        {t:"`d[d$score > 80]`", why:"Without the comma, R tries to pick columns and stops: undefined columns selected."},
        {t:"`d[d$score > 80, na.rm = TRUE]`", why:"Square brackets have no `na.rm` argument; R stops with the error `unused argument`."}
      ]
    },
    {
      id:"t3u7-q48",
      level:3,
      q:"Tomás wants the orders from Lima that cost more than 50. Which line gives them?",
      options:[
        {t:"`subset(orders, city == \"Lima\" & cost > 50)`", ok:true, why:"`&` keeps the rows where both conditions are TRUE: from Lima, and more than 50."},
        {
          t:"`subset(orders, city == \"Lima\" | cost > 50)`",
          why:"`|` keeps rows where at least one is TRUE, so it adds expensive orders from other cities and cheap orders from Lima."
        },
        {t:"`orders[orders$city == \"Lima\" & orders$cost > 50]`", why:"The comma is missing, so R tries to pick columns. Write `orders[… , ]`."},
        {t:"`subset(orders, city = \"Lima\" & cost > 50)`", why:"A single `=` doesn’t compare. Inside `subset()`, write `==`."}
      ],
      lesson:"t3u7-l9"
    },
    {
      id:"t3u7-q62",
      level:1,
      q:"In `walks[walks$km > 4, ]`, what does the empty part after the comma mean?",
      options:[
        {t:"All columns", ok:true, why:"An empty part means “all of them”. The rows part picks the rows; every column is kept."},
        {t:"No columns", why:"Empty means all, not none."},
        {t:"Only the km column", why:"To keep only km, write `walks[walks$km > 4, \"km\"]`."},
        {t:"It is a mistake that causes an error", why:"The comma with an empty columns part is correct and common."}
      ],
      lesson:"t3u7-l9"
    },
    {
      id:"t3u7-q63",
      level:2,
      q:"Which line keeps the walks on the Hill or the Park route?",
      options:[
        {t:"`subset(walks, route %in% c(\"Hill\", \"Park\"))`", ok:true, why:"`%in%` asks whether each route is one of the listed values."},
        {t:"`subset(walks, route == \"Hill\" & route == \"Park\")`", why:"No walk can be on two routes at once, so `&` keeps nothing. You need `|` or `%in%`."},
        {
          t:"`subset(walks, route == \"Hill\" | \"Park\")`",
          why:"Each side of `|` must be a full question. `\"Park\"` alone isn’t one, so R stops with an error. Write `route == \"Hill\" | route == \"Park\"`."
        },
        {t:"`subset(walks, route != \"River\" & route != \"Hill\")`", why:"That leaves out Hill walks too, so it keeps only Park walks."}
      ],
      lesson:"t3u7-l9"
    },
    {
      id:"t3u7-q64",
      level:2,
      q:"What does `which(c(5, 12, NA, 20) > 10)` give?",
      options:[
        {t:"`[1] 2 4`", ok:true, why:"`which()` gives the positions of the TRUE answers: positions 2 (12) and 4 (20). The NA is left out."},
        {t:"`[1] 12 20`", why:"Those are the values. `which()` gives their positions."},
        {t:"`[1] FALSE  TRUE    NA  TRUE`", why:"That is the comparison on its own. `which()` turns it into positions."},
        {t:"`[1] 2 3 4`", why:"Position 3 is NA, not TRUE, and `which()` leaves NAs out."}
      ],
      lesson:"t3u7-l9"
    },
    {
      id:"t3u7-q24",
      lesson:"t3u7-l10",
      level:2,
      q:"How do you add a column `total` equal to `price` times `qty` in data frame `d`?",
      options:[
        {t:"`d$total <- d$price * d$qty`", ok:true, why:"Assigning to a new name after `$` adds the column, calculated row by row."},
        {t:"`total <- price * qty`", why:"price and qty aren’t objects on their own, and this wouldn’t put anything in d."},
        {t:"`d$total = SUM(price, qty)`", why:"R has no SUM function (it’s lower-case sum), and you want a product per row."},
        {t:"`d[total] <- d$price * d$qty`", why:"The column name needs quotes inside brackets: `d[\"total\"]`; `$` is simpler."}
      ]
    },
    {
      id:"t3u7-q25",
      lesson:"t3u7-l10",
      level:3,
      q:"Hana’s survey has answers “Never”, “Sometimes”, “Often”. `table()` lists them alphabetically: Never, Often, Sometimes. How can she show them in their natural order?",
      options:[
        {
          t:"Make it a factor with levels in the order she wants",
          ok:true,
          why:"Use `levels = c(\"Never\", \"Sometimes\", \"Often\")`. A factor’s levels set the order that tables and charts follow."
        },
        {t:"Sort the rows with order()", why:"Sorting rows doesn’t change the order table() lists categories in."},
        {t:"Rename them “1 Never”, “2 Sometimes”, “3 Often” in the data", why:"That works as a hack but changes the data; a factor keeps the real labels."},
        {t:"Use `as.numeric()` on the column", why:"Text that isn’t digits becomes NA."}
      ]
    },
    {
      id:"t3u7-q32",
      lesson:"t3u7-l10",
      level:1,
      q:"What does `table(d$answer)` give?",
      options:[
        {t:"How many times each different answer appears", ok:true, why:"table() makes a frequency table of the values."},
        {t:"The answers sorted alphabetically", why:"It lists the distinct values with their counts, not every answer."},
        {t:"The mean answer", why:"Answers are categories; table() counts them."},
        {t:"A chart of the answers", why:"barplot(table(…)) would draw one."}
      ]
    },
    {
      id:"t3u7-q33",
      lesson:"t3u7-l10",
      level:2,
      q:"A data frame has 50 rows; `mean(d$late)` gives 0.12, where `late` is TRUE/FALSE. How many rows are TRUE?",
      options:[
        {t:"6", ok:true, why:"mean() of TRUE/FALSE is the proportion: 0.12 × 50 = 6."},
        {t:"12", why:"12 would be the percentage, not the count."},
        {t:"0.12", why:"That’s the proportion, not the number of rows."},
        {t:"44", why:"That’s the number of FALSE rows."}
      ]
    },
    {
      id:"t3u7-q34",
      lesson:"t3u7-l10",
      level:3,
      q:"Lucía counts households with `sum(d$income > 30000)` and gets NA. A few incomes are missing. What should she do?",
      options:[
        {
          t:"Add `na.rm = TRUE` and report the missing count",
          ok:true,
          why:"Use `sum(d$income > 30000, na.rm = TRUE)`. Missing values make some comparisons NA; na.rm = TRUE counts the known ones, and reporting the missing count keeps it honest."
        },
        {t:"Delete the column", why:"That throws away all the information."},
        {t:"Use `mean()` instead, which skips missing values", why:"mean() would also give NA, and gives a proportion rather than a count."},
        {t:"Assume the missing incomes are 0 and count again", why:"That invents data and biases the count."}
      ]
    },
    {
      id:"t3u7-q65",
      level:2,
      q:"What does `prop.table(table(c(\"a\", \"b\", \"b\", \"b\")))` give?",
      options:[
        {t:"`a 0.25  b 0.75`", ok:true, why:"`table()` counts a 1 and b 3, and `prop.table()` divides by the total, 4."},
        {t:"`a 1  b 3`", why:"That is `table()` on its own: counts, not proportions."},
        {t:"`a 25  b 75`", why:"Those are percentages. `prop.table()` gives proportions between 0 and 1."},
        {t:"`a 0.5  b 0.5`", why:"There are two different values, but they don’t appear equally often."}
      ],
      lesson:"t3u7-l10"
    },
    {
      id:"t3u7-q37",
      lesson:"t3u7-l5",
      level:2,
      q:"Which line gives the median `wait` for each `clinic` in data frame `d`?",
      options:[
        {t:"`tapply(d$wait, d$clinic, median)`", ok:true, why:"tapply(values, groups, function): the waits, split by clinic, with median applied to each."},
        {t:"`tapply(d$clinic, d$wait, median)`", why:"Values come first, then groups; this tries to take medians of clinic names."},
        {t:"`median(d$wait, d$clinic)`", why:"median() takes one vector; the second argument isn’t a grouping."},
        {t:"`table(d$wait, d$clinic)`", why:"That counts combinations; it doesn’t give medians."}
      ]
    },
    {
      id:"t3u7-q44",
      lesson:"t3u7-l5",
      level:3,
      q:"`trips` has columns `route`, `minutes` and `km`. Some routes are much longer than others. Which line gives the fairest comparison of how fast each route is?",
      options:[
        {t:"`tapply(trips$minutes / trips$km, trips$route, mean)`", ok:true, why:"Minutes per km is a rate, so long and short routes are compared on the same scale."},
        {t:"`tapply(trips$minutes, trips$route, sum)`", why:"Total minutes also depend on how many trips there were and how long they were."},
        {t:"`tapply(trips$minutes, trips$route, mean)`", why:"Mean minutes still mix up distance and speed: a longer route takes longer even at the same pace."},
        {t:"`table(trips$route)`", why:"That counts the trips on each route. It says nothing about speed."}
      ]
    },
    {
      id:"t3u7-q66",
      level:2,
      q:"Some waits in `d$wait` are missing. Which line gives the standard deviation of the known waits?",
      options:[
        {t:"`sd(d$wait, na.rm = TRUE)`", ok:true, why:"`sd()` takes `na.rm = TRUE`, like `mean()`, and leaves the missing values out."},
        {t:"`sd(d$wait)`", why:"With a missing value, `sd()` gives NA."},
        {t:"`var(d$wait, na.rm = TRUE)`", why:"`var()` gives the variance, the square of the standard deviation."},
        {t:"`sd(d$wait, use = \"complete.obs\")`", why:"`use =` belongs to `cor()`. `sd()` uses `na.rm`."}
      ],
      lesson:"t3u7-l5"
    },
    {
      id:"t3u7-q67",
      level:1,
      q:"In `tapply(d$wait, d$clinic, mean)`, what does `d$clinic` do?",
      options:[
        {t:"It says which group each wait belongs to", ok:true, why:"The second argument splits the values into groups; `mean` is then applied to each group."},
        {t:"It is the values that are averaged", why:"The values come first: `d$wait`."},
        {t:"It is the function", why:"The function comes third: `mean`."},
        {t:"It removes missing values", why:"That is `na.rm = TRUE`, which would come after the function."}
      ],
      lesson:"t3u7-l5"
    },
    {
      id:"t3u7-q68",
      level:2,
      q:"What does `aggregate(wait ~ clinic, data = d, FUN = median)` give?",
      options:[
        {
          t:"A data frame with the median wait for each clinic",
          ok:true,
          why:"`wait ~ clinic` means “wait, grouped by clinic”, and `FUN = median` is applied to each group."
        },
        {t:"The median clinic for each wait", why:"The values are on the left of `~` (wait), the groups on the right (clinic)."},
        {t:"One median of all the waits", why:"The formula splits the waits by clinic first."},
        {t:"The number of waits at each clinic", why:"That would be `table(d$clinic)`."}
      ],
      lesson:"t3u7-l5"
    },
    {
      id:"t3u7-q69",
      level:3,
      q:"`tapply(d$score, d$method, mean)` gives `A 92  B 75`. `table(d$method)` gives `A 3  B 40`. A teacher says method A works better. What is the best reply?",
      options:[
        {
          t:"Group A has only 3 students, so its mean could easily change; don’t conclude much yet",
          ok:true,
          why:"A mean of 3 scores can move a lot with one student. Report the group sizes, and say the comparison is weak."
        },
        {t:"Right: 92 is much higher than 75", why:"The difference is large, but it rests on 3 students in group A."},
        {t:"The means can’t be compared because the groups differ in size", why:"They can be compared, but the small group makes A’s mean unreliable. Say so."},
        {t:"Use the total score instead of the mean", why:"Totals would be even less fair: group B has many more students."}
      ],
      lesson:"t3u7-l5"
    },
    {
      id:"t3u7-q38",
      lesson:"t3u7-l11",
      level:1,
      q:"In `hist(x, main = \"Ages\", xlab = \"Years\")`, what does `main` set?",
      options:[
        {t:"The chart’s title", ok:true, why:"main is the title; xlab and ylab label the axes."},
        {t:"The x-axis label", why:"That’s xlab."},
        {t:"The number of bars", why:"That’s breaks."},
        {t:"The color of the bars", why:"Color is set with the col argument."}
      ]
    },
    {
      id:"t3u7-q39",
      lesson:"t3u7-l11",
      level:2,
      q:"Which base R chart best compares the spread of test scores across three classes?",
      options:[
        {t:"`boxplot(score ~ class, data = d)`", ok:true, why:"One box per class shows each group’s median, quartiles and range side by side."},
        {t:"`hist(d$score)`", why:"One histogram mixes all classes together."},
        {t:"`barplot(table(d$class))`", why:"That counts students per class; it doesn’t show scores."},
        {t:"`plot(d$score)`", why:"That plots scores against row number, not by class."}
      ]
    },
    {
      id:"t3u7-q47",
      level:2,
      q:"Mei wants a chart of how many survey answers were Yes, No and Unsure. The answers are in `d$answer`. Which line draws it?",
      options:[
        {t:"`barplot(table(d$answer))`", ok:true, why:"`table()` counts each answer, and `barplot()` draws one bar for each count."},
        {t:"`hist(d$answer)`", why:"`hist()` needs a number column. The answers are text, so R stops with an error."},
        {t:"`plot(d$answer)`", why:"`plot(x, y)` is for two number columns. For counts of categories, count with `table()` and draw a bar chart."},
        {t:"`barplot(d$answer)`", why:"`barplot()` needs numbers for the bar heights. Count the answers with `table()` first."}
      ],
      lesson:"t3u7-l11"
    },
    {
      id:"t3u7-q70",
      level:1,
      q:"Which argument sets the label under the x-axis of a chart?",
      options:[
        {t:"`xlab`", ok:true, why:"`xlab` labels the x-axis, and `ylab` the y-axis. Include units."},
        {t:"`main`", why:"`main` is the title at the top."},
        {t:"`ylab`", why:"`ylab` labels the y-axis, the one that goes up."},
        {t:"`x`", why:"`x` is the data, not a label."}
      ],
      lesson:"t3u7-l11"
    },
    {
      id:"t3u7-q71",
      level:2,
      q:"`walks$route` has three values: Hill, Park and River. How many boxes does `boxplot(pace ~ route, data = walks)` draw?",
      options:[
        {t:"3", ok:true, why:"One box for each group on the right of `~`: Hill, Park and River."},
        {t:"1", why:"One box would be `boxplot(walks$pace)`, with no groups."},
        {t:"13", why:"13 is the number of walks. Each box summarizes all the walks of one route."},
        {t:"2", why:"There are three routes, so three boxes."}
      ],
      lesson:"t3u7-l11"
    },
    {
      id:"t3u7-q72",
      level:3,
      q:"Tomás draws `hist(d$age)` to show at a meeting. The chart is titled “Histogram of d$age”. What should he change?",
      options:[
        {
          t:"Add `main` for a title and `xlab` with the unit, such as `xlab = \"Age (years)\"`",
          ok:true,
          why:"Without them, R builds the labels from the code. A clear title and an axis label with units are for the readers."
        },
        {t:"Use `barplot()` instead", why:"Age is a number column, so a histogram is the right chart. Only the labels need changing."},
        {t:"Nothing: everyone understands `d$age`", why:"People at a meeting don’t read R code. Label the chart in plain words."},
        {t:"Add `col = \"gray\"`", why:"A color doesn’t fix the title or the axis label."}
      ],
      lesson:"t3u7-l11"
    },
    {
      id:"t3u7-q40",
      lesson:"t3u7-l12",
      level:1,
      q:"`cor(x, y)` returns NA. What’s the most likely cause?",
      options:[
        {
          t:"x or y contains a missing value; add `use = \"complete.obs\"`",
          ok:true,
          why:"cor() returns NA when values are missing, unless you tell it which rows to use."
        },
        {t:"There’s no relationship", why:"No relationship gives r near 0, not NA."},
        {t:"x and y must be in the same data frame", why:"cor() takes any two numeric vectors of the same length."},
        {t:"cor() needs `na.rm = TRUE`", why:"cor() has no na.rm argument; R stops with an error (unused argument). It uses `use =` instead."}
      ]
    },
    {
      id:"t3u7-q41",
      lesson:"t3u7-l12",
      level:3,
      q:"A study club finds `cor(hours_online, grade)` is −0.4. A member says “being online lowers grades”. What’s the best reply?",
      options:[
        {
          t:"It shows a moderate downward pattern, not cause",
          ok:true,
          why:"Other factors could explain it. Correlation describes association. Cause would need a design such as an experiment, or careful study of other factors."
        },
        {t:"Right: a negative r proves a harmful effect", why:"No correlation, however strong, proves cause on its own."},
        {t:"Wrong: −0.4 means there’s no relationship", why:"−0.4 is a moderate negative association."},
        {t:"It means grades fall by 0.4 points per hour online", why:"That’s a slope, from lm(); r isn’t in grade points per hour."}
      ]
    },
    {
      id:"t3u7-q42",
      lesson:"t3u7-l12",
      level:2,
      q:"In `lm(weight ~ height, data = d)`, which is the outcome?",
      options:[
        {t:"weight", ok:true, why:"The outcome goes on the left of `~`; the predictor on the right."},
        {t:"height", why:"height is the predictor."},
        {t:"d", why:"d is the data frame the columns come from."},
        {t:"Both equally", why:"A formula has a definite left (outcome) and right (predictor) side."}
      ]
    },
    {
      id:"t3u7-q43",
      lesson:"t3u7-l12",
      level:2,
      q:"For `fit <- lm(score ~ hours, data = d)`, the intercept is 40 and `predict(fit, data.frame(hours = 6))` gives 70. What is the slope?",
      options:[
        {t:"5", ok:true, why:"70 = 40 + slope × 6, so slope × 6 = 30 and the slope is 30 ÷ 6 = 5 points for each extra hour."},
        {t:"30", why:"30 is what the slope adds over 6 hours (70 − 40). Divide by the 6 hours."},
        {t:"11.7", why:"That divides 70 by 6, which forgets the intercept. Take 40 away first."},
        {t:"6", why:"6 is the number of hours you predicted for, not the slope."}
      ]
    },
    {
      id:"t3u7-q45",
      lesson:"t3u7-l12",
      level:3,
      q:"After `plot(d$km, d$minutes)` and `abline(fit)`, Mei sees that all the hill walks are above the line. What does that suggest?",
      options:[
        {
          t:"The line misses something about hills",
          ok:true,
          why:"Route matters as well as distance. A group of residuals all on one side means the model leaves out a factor; hill walks take longer than distance alone predicts."
        },
        {t:"The hill data are wrong and should be deleted", why:"Nothing suggests errors; the pattern is real information about the walks."},
        {t:"The correlation must be negative", why:"The line rises; the hill points are above it, which doesn’t make r negative."},
        {t:"The model is perfect for hill walks", why:"Points consistently above the line mean the line under-predicts them."}
      ]
    },
    {
      id:"t3u7-q73",
      level:3,
      q:"A café fits `lm(sales ~ temp)` on days from 14 °C to 31 °C. The intercept is −5.6. What is the best way to read it?",
      options:[
        {
          t:"It is the line’s value at 0 °C, far outside the data, so don’t read meaning into it",
          ok:true,
          why:"No day was near 0 °C, and negative sales are impossible. The intercept only fixes where the line starts."
        },
        {t:"On a 0 °C day, the café will sell −5.6 drinks", why:"Sales can’t be negative, and 0 °C is far outside the temperatures in the data."},
        {t:"Sales fall by 5.6 drinks for each degree", why:"That would be a slope. The slope here is the number next to `temp`."},
        {
          t:"The model is wrong because the intercept is negative",
          why:"A negative intercept is common when 0 is far from the data. The slope can still describe the pattern well."
        }
      ],
      lesson:"t3u7-l12"
    }
  ]
});

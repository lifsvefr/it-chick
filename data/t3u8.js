/* Track 3 · Unit 9 · R for wrangling and charts (redone Dec 2026: 10 lessons) */
ICA.addUnit({
  id:"t3u8",
  track:"t3",
  n:9,
  title:"R for wrangling and charts",
  icon:"🛠️",
  blurb:"Use the tidyverse to pick, change, group, reshape and join data with readable pipelines, and draw clear charts with ggplot2. Turn the work into a report that rebuilds itself, and check AI-made analysis. Every idea comes with its base R twin, which you write yourself in the Data Lab on any device.",
  goals:[
    "Install and load the tidyverse, and know which code needs a computer and which runs in the Data Lab",
    "Pick rows and columns, sort, and add columns with `filter()`, `select()`, `arrange()` and `mutate()`, and do the same in base R with `subset()`, `order()`, `ifelse()` and `cut()`",
    "Chain steps into readable pipelines with `|>`, and know how it differs from `%>%`",
    "Summarize by group and count with `group_by()`, `summarize()` and `count()`, and in base R with `aggregate()`, `ave()` and `prop.table()`",
    "Reshape tables between wide and long, and join two tables with `merge()`, checking the rows each time",
    "Build charts with ggplot2’s grammar, polish and save them, and draw the base R twins",
    "Outline a reproducible report in Quarto, and check AI-written code, statistics and charts on a known case"
  ],
  read:[
    {
      book:"r4ds",
      where:"Chapter 3, “Data transformation”, Chapter 5, “Data tidying”, and Chapter 19, “Joins”",
      note:"The main reading for Lessons 1 to 6: dplyr’s verbs, the pipe, groups, reshaping and joins."
    },
    {
      book:"r4ds",
      where:"Chapter 1, “Data visualization”, Chapter 9, “Layers”, and Chapter 11, “Communication”",
      note:"ggplot2 from first plot to polished chart (Lessons 7 and 8)."
    },
    {book:"r4ds", where:"Chapter 28, “Quarto”", note:"Reproducible reports (Lesson 9)."},
    {
      book:"dcss",
      where:"R for Social Scientists: “Data Wrangling with dplyr”, “Data Wrangling with tidyr” and “Data Visualisation with ggplot2”",
      note:"The same skills on a real (simplified) survey, with exercises and solutions."
    }
  ],
  lessons:[
    {
      id:"t3u8-l1",
      title:"The tidyverse: keep the rows and columns you need",
      minutes:110,
      hook:{
        q:"On her laptop, Ana reads `survey.csv` and types `filter(survey, age >= 30)`. R replies: `object 'age' not found`, even though the file has an `age` column. What’s the most likely cause?",
        options:[
          "The age column is spelled differently in the file",
          "She hasn’t loaded dplyr, so R used a different, built-in filter() function",
          "filter() only works on data typed in by hand",
          "Column names must be in quotes: \"age\""
        ],
        answer:1,
        reveal:"**She hasn’t loaded the package yet.** Base R already has a function called `filter()`, for smoothing series of numbers over time. It knows nothing about columns. Until you run `library(dplyr)` or `library(tidyverse)`, R uses that one, and it can’t find `age`. This lesson explains packages, how to install and load them, and then teaches dplyr’s first three verbs."
      },
      goals:[
        "Say what the tidyverse and dplyr are, and which code needs a computer and which runs in the Data Lab",
        "Install a package once and load it in every session, and read the Conflicts message",
        "Read a tibble’s printout: its size and its column types",
        "Keep rows with `filter()`, keep columns with `select()` and sort with `arrange()`",
        "Do the same three jobs in base R with `subset()` and `order()`"
      ],
      read:[
        {book:"r4ds", where:"Chapter 3, “Data transformation”: Sections 3.1 “Introduction” to 3.3 “Columns”"},
        {book:"dcss", where:"R for Social Scientists: “Data Wrangling with dplyr” (sections “What is an R package?” and “Selecting columns and filtering rows”)"}
      ],
      learn:[
        {
          h:"What the tidyverse is",
          body:[
            {lead:"The tidyverse is a family of R packages that were built to work together, like a set of kitchen tools from one maker."},
            "**Time for this lesson:** about 30 minutes of reading and about 80 minutes of practice on a phone. The practice time covers the four Your turn tasks, the Try questions, the check questions and Apply task 1, which all **work on a phone**. Apply tasks 2 and 3 **need a computer** and are optional, so they are not in this time (they take about 45 minutes more).",
            "In Unit 8 you used **[[base-r|base R]]**: R as it arrives when you install it. You picked rows with `subset()`, sorted with `order()` and counted with `table()`. A **[[r-package|package]]** adds more functions to R. The **[[tidyverse-term|tidyverse]]** is a well-known collection of packages for data work. Most of *R for Data Science*, this unit’s main book, is written with it.",
            "The packages share one design, so they feel like one toolkit:",
            {
              list:[
                "**Tidy data**: one variable per column, one observation per row, as in {{tidy-data-principles|Unit 2}}.",
                "**Functions named like verbs**: `filter()`, `select()`, `arrange()`. You can often read the code aloud as a sentence.",
                "**The data comes first**: the first argument is a table, and the result is a new table. That makes it easy to chain steps (Lesson 3)."
              ]
            },
            {
              table:[
                ["Package", "Its job", "Lessons"],
                ["**[[dplyr]]**", "Pick, change, group and summarize rows and columns", "1 to 4"],
                ["**tidyr**", "Change the shape of a table", "5"],
                ["**ggplot2**", "Draw charts from layers", "7 and 8"],
                ["**readr**", "Read files such as CSV", "1"]
              ]
            },
            "**How this unit works.** The Data Lab runs base R only, so it can’t load the tidyverse. Every tidyverse example is labeled **needs a computer**. Next to it you get the base R way, labeled **works on a phone**, and every Your turn uses that. The thinking is the same: which rows, which columns, which order. So you can learn the ideas on a phone and use the tidyverse later on a computer.",
            {h:"Your turn 1 · works on a phone · about 8 minutes"},
            "Open the R scratchpad. Delete the note line in the box. Tap **Copy** on the block below, paste it into the box, then type the two lines under it yourself and press **▶ Run**. This makes the survey from the Data Lab’s challenges: 12 people with their `group`, `age`, weekly study `hours`, test `score` and an `answer` (Yes, No or Unsure).",
            {lab:"dl-scratch", t:"Open the R scratchpad, a blank page for your own R code (works on a phone). To come back, use your browser’s Back button."},
            {
              code:"survey <- read.csv(text = \"id,group,age,hours,score,answer\n1,A,24,3,61,Yes\n2,A,31,5,70,Yes\n3,B,45,2,55,No\n4,B,29,6,78,Yes\n5,A,38,4,66,Unsure\n6,B,52,1,49,No\n7,A,27,7,83,Yes\n8,B,33,5,72,Unsure\n9,A,41,3,60,No\n10,B,36,8,88,Yes\n11,A,22,2,52,No\n12,B,30,6,75,Yes\")",
              lang:"r",
              label:"Copy this (the data)"
            },
            {code:"nrow(survey)\nstr(survey)", lang:"r", label:"Type this"},
            {
              code:"[1] 12\n'data.frame':\t12 obs. of  6 variables:\n $ id    : int  1 2 3 4 5 6 7 8 9 10 ...\n $ group : chr  \"A\" \"A\" \"B\" \"B\" ...\n $ age   : int  24 31 45 29 38 52 27 33 41 36 ...\n $ hours : int  3 5 2 6 4 1 7 5 3 8 ...\n $ score : int  61 70 55 78 66 49 83 72 60 88 ...\n $ answer: chr  \"Yes\" \"Yes\" \"No\" \"Yes\" ...",
              lang:"txt",
              label:"Expected output"
            },
            "On a phone, some lines of output are too long for the screen. Swipe sideways on the Output (here and in the Data Lab) to see the whole line.",
            "`read.csv(text = \"…\")` reads the CSV text inside the quotes, so you don’t need a file. Keep these lines at the top of the scratchpad: every Your turn in this unit starts from them. The scratchpad saves your code on this device.",
            {
              tip:"Two phone traps. First, use the `\"` key in the key row under the box. A phone keyboard often types curly quotes (“ ”), and R stops with an error. Second, you don’t have to type the spaces at the start of a line. R ignores them; they only help people read."
            }
          ]
        },
        {
          h:"Installing once, loading every time",
          body:[
            "A package reaches you in two steps. **Installing** downloads it from [[cran|CRAN]] onto your computer. **Loading** makes its functions available in the R session you are using now. It’s like buying a cookbook once, then taking it off the shelf each time you cook.",
            {
              code:"install.packages(\"tidyverse\")   # once per computer\nlibrary(tidyverse)              # every new R session",
              lang:"r",
              label:"R with the tidyverse · needs a computer"
            },
            {
              list:[
                "`install.packages(\"tidyverse\")` downloads the tidyverse and the packages it depends on. It can take a few minutes. You repeat it only to update, or on a new computer. The name goes in quotes.",
                "`library(tidyverse)` loads it. Every time you restart R, you run `library()` again, usually as the first line of your [[r-script|script]]. Here the name needs no quotes."
              ]
            },
            "When it loads, the tidyverse prints a short report. The part to understand is **Conflicts**:",
            {code:"✖ dplyr::filter() masks stats::filter()\n✖ dplyr::lag()    masks stats::lag()", lang:"txt", label:"What R prints (part)"},
            "Two packages can have functions with the same name. `dplyr::filter()` means “the `filter()` from the dplyr package”: the package name, two colons, then the function. “Masks” means that, after loading, plain `filter()` is dplyr’s version, the one you want. Before loading, it is the stats version for time series. That is why Ana’s code in the warm-up failed. You can always write `dplyr::filter()` in full to be certain.",
            {
              warn:"Install packages only by their exact names, from CRAN or a source you trust. AI assistants sometimes invent package names. A look-alike name could be someone else’s code. Check the name on CRAN or in the package’s own documentation first."
            },
            "You can install R, RStudio and the tidyverse on a Windows 10 or 11 laptop or a Mac. On a Chromebook, or a computer where you can’t install programs, use **[[posit-cloud|Posit Cloud]]** (Unit 8, Lesson 2): it runs RStudio in a web browser on Posit’s computers. Each Posit Cloud project installs its own packages, and the free plan limits how much computing time you can use. This lesson’s Apply tasks give the steps. On a phone, keep reading: the next sections are written so you can follow them there."
          ]
        },
        {
          h:"A tibble: the tidyverse’s table",
          body:[
            "On a computer, the tidyverse reads a CSV file with readr’s `read_csv()`, with an underscore. Base R’s `read.csv()`, from Unit 8, has a dot.",
            {code:"library(tidyverse)\nsurvey <- read_csv(\"survey.csv\")\nsurvey", lang:"r", label:"R with the tidyverse · needs a computer"},
            {
              code:"# A tibble: 12 × 6\n      id group   age hours score answer\n   <dbl> <chr> <dbl> <dbl> <dbl> <chr> \n 1     1 A        24     3    61 Yes   \n 2     2 A        31     5    70 Yes   \n 3     3 B        45     2    55 No    \n …\n12    12 B        30     6    75 Yes   ",
              lang:"txt",
              label:"What R prints (rows 4 to 11 left out here)"
            },
            "Before the table, `read_csv()` prints a short note: the number of rows and columns, and the type it guessed for each column (under “Column specification”). That note is normal.",
            "The result is a **[[tibble]]**: the tidyverse’s version of a [[data-frame|data frame]]. It prints three helpful things:",
            {
              list:[
                "Its size on the first line: `12 × 6` means 12 rows and 6 columns.",
                "Each column’s type under its name: `<dbl>` is a number (short for “double”, R’s usual number type) and `<chr>` is text (“character”).",
                "Rows: a tibble prints every row when there are 20 or fewer. For longer tables it shows only the first 10, so your screen doesn’t fill up."
              ]
            },
            "In every other way a tibble **is** a data frame. `nrow()`, `$`, `table()` and `subset()` work on it too. So you can mix base R and the tidyverse in one script, and many people do."
          ]
        },
        {
          h:"filter(): keep the rows you want",
          body:[
            "dplyr’s `filter()` keeps the rows where a condition is TRUE. The first argument is the data. The rest are conditions, written with column names on their own, as in `subset()`:",
            {
              code:"filter(survey, age >= 30)\nfilter(survey, group == \"A\", hours >= 4)\nfilter(survey, group == \"A\" | hours >= 7)\nfilter(survey, answer %in% c(\"Yes\", \"Unsure\"))",
              lang:"r",
              label:"R with the tidyverse · needs a computer"
            },
            {
              ol:[
                "People aged 30 or over: 8 rows. `>=` means “at least”, so the 30-year-old stays.",
                "A **comma** between conditions means **and**: group A and at least 4 hours. That gives 3 rows (ids 2, 5 and 7).",
                "`|` means **or**: group A, or 7 hours or more. That gives 7 rows: all six in group A, plus id 10 from group B.",
                "`%in%` means “is one of”: answer is Yes or Unsure. That gives 8 rows."
              ]
            },
            "The base R twin is `subset()`, which you know from Unit 8. It has no comma for “and”: use `&`. Here are the same questions in base R. To keep the output short, `nrow()` counts the rows of the first, third and fourth questions, and only the second one prints its rows:",
            {
              code:"nrow(subset(survey, age >= 30))\nsubset(survey, group == \"A\" & hours >= 4)\nnrow(subset(survey, group == \"A\" | hours >= 7))\nnrow(subset(survey, answer %in% c(\"Yes\", \"Unsure\")))",
              lang:"r",
              label:"Base R · works on a phone (Data Lab)"
            },
            {
              code:"[1] 8\n  id group age hours score answer\n2  2     A  31     5    70    Yes\n5  5     A  38     4    66 Unsure\n7  7     A  27     7    83    Yes\n[1] 7\n[1] 8",
              lang:"txt",
              label:"Output"
            },
            "**One `=` instead of `==`.** One `=` gives a name; two ask “is it equal?”. dplyr notices the mistake and stops:",
            {
              code:"Error in `filter()`:\n! We detected a named input.\nℹ This usually means that you've used `=` instead of `==`.\nℹ Did you mean `group == \"A\"`?",
              lang:"txt",
              label:"What R prints for filter(survey, group = \"A\")"
            },
            "Base R is less helpful. `subset(survey, group = \"A\")` runs, gives a warning (`extra argument ‘group’ will be disregarded`) and returns **all 12 rows**. Always check the number of rows you get back.",
            "**Missing values.** As in Unit 8, a row whose condition is NA (missing) can’t be TRUE. `filter()` and `subset()` both drop it. Square brackets, `d[d$age > 30, ]`, keep it as a row full of NAs instead.",
            {h:"Your turn 2 · works on a phone · about 8 minutes"},
            "In the R scratchpad, keep the `survey <- read.csv(…)` lines at the top and delete everything under them. Then write two `subset()` lines of your own and press **▶ Run**: (1) group B people who scored more than 70; (2) the **number** of people who are under 30 **or** scored more than 80. Use `nrow()` around the second one.",
            {
              code:"   id group age hours score answer\n4   4     B  29     6    78    Yes\n8   8     B  33     5    72 Unsure\n10 10     B  36     8    88    Yes\n12 12     B  30     6    75    Yes\n[1] 5",
              lang:"txt",
              label:"Expected output"
            },
            "Then type `subset(survey, group = \"A\")` with one `=`, run it, and read the warning. The answer code is at the start of the next section."
          ]
        },
        {
          h:"select(): keep the columns you want",
          body:[
            "**Answer to Your turn 2.** `subset(survey, group == \"B\" & score > 70)` and `nrow(subset(survey, age < 30 | score > 80))`. The five people are ids 1, 4, 7, 10 and 11. Person 7 is under 30 **and** scored over 80, but is counted once.",
            "`filter()` works on rows. `select()` works on **columns**. List the columns to keep. A minus sign drops a column, and a colon picks a range of neighbors:",
            {code:"select(survey, id, age, score)\nselect(survey, -answer)\nselect(survey, age:score)", lang:"r", label:"R with the tidyverse · needs a computer"},
            {
              ol:[
                "Keeps `id`, `age` and `score`, in that order.",
                "Keeps everything except `answer`.",
                "Keeps `age`, `hours` and `score`: every column from `age` to `score`."
              ]
            },
            "In base R, `subset()` has a `select` argument that accepts the same three forms. Put several names inside `c()`:",
            {
              code:"subset(survey, select = c(id, age, score))\nsubset(survey, select = -answer)\nsubset(survey, select = age:score)",
              lang:"r",
              label:"Base R · works on a phone (Data Lab)"
            },
            {ex:"   age hours score\n1   24     3    61\n2   31     5    70\n3   45     2    55\n…", label:"Output of the third line (first 3 of 12 rows)", mono:true},
            "`subset()` can pick rows and columns in one call: the condition first, then `select`. With dplyr you use two verbs, `filter()` then `select()`.",
            {h:"Your turn 3 · works on a phone · about 6 minutes"},
            "In the R scratchpad, keep the `survey <- read.csv(…)` lines at the top and delete everything under them. Then write **one** `subset()` line that keeps the people aged 30 or over and only their `id`, `age` and `score`. Store it as `older` with `<-`, and print `older`.",
            {
              ex:"   id age score\n2   2  31    70\n3   3  45    55\n5   5  38    66\n6   6  52    49\n8   8  33    72\n9   9  41    60\n10 10  36    88\n12 12  30    75",
              label:"Expected output",
              mono:true
            },
            "The row names on the left (2, 3, 5…) show where each row was in `survey`. The answer code is at the start of the next section."
          ]
        },
        {
          h:"arrange(): sort the rows",
          body:[
            "**Answer to Your turn 3.** `older <- subset(survey, age >= 30, select = c(id, age, score))`, then `older` on its own line to print it.",
            "`arrange()` sorts rows by one or more columns, smallest first. Wrap a column in `desc()` for largest first (“descending”). A second column breaks ties:",
            {code:"arrange(survey, score)\narrange(survey, desc(score))\narrange(survey, group, desc(score))", lang:"r", label:"R with the tidyverse · needs a computer"},
            "The last line sorts by group (A before B), and inside each group by score, highest first. In base R, `order()` gives the row positions in sorted order (Unit 8). Two things are new here: a minus sign reverses a number column, and `order()` accepts a second column for ties:",
            {code:"survey[order(survey$group, -survey$score), ]", lang:"r", label:"Base R · works on a phone (Data Lab)"},
            {
              code:"   id group age hours score answer\n7   7     A  27     7    83    Yes\n2   2     A  31     5    70    Yes\n5   5     A  38     4    66 Unsure\n1   1     A  24     3    61    Yes\n9   9     A  41     3    60     No\n11 11     A  22     2    52     No\n10 10     B  36     8    88    Yes\n4   4     B  29     6    78    Yes\n12 12     B  30     6    75    Yes\n8   8     B  33     5    72 Unsure\n3   3     B  45     2    55     No\n6   6     B  52     1    49     No",
              lang:"txt",
              label:"Output"
            },
            "The minus trick works only for numbers. To sort text from Z to A, use `order(survey$answer, decreasing = TRUE)`, as in Unit 8.",
            {
              fig:"<svg viewBox=\"0 0 340 394\"><defs><marker id=\"u8a1\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10 Z\"/></marker></defs><text x=\"10\" y=\"22\" text-anchor=\"start\">filter(age &gt;= 30): keeps some rows</text><rect class=\"d-panel\" x=\"10\" y=\"32\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"27\" y=\"45\" text-anchor=\"middle\">id</text><rect class=\"d-panel\" x=\"44\" y=\"32\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"61\" y=\"45\" text-anchor=\"middle\">age</text><rect class=\"d-panel\" x=\"10\" y=\"50\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"27\" y=\"63\" text-anchor=\"middle\">1</text><rect class=\"d-panel\" x=\"44\" y=\"50\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"61\" y=\"63\" text-anchor=\"middle\">24</text><rect class=\"d-lup\" x=\"10\" y=\"68\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"27\" y=\"81\" text-anchor=\"middle\">2</text><rect class=\"d-lup\" x=\"44\" y=\"68\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"61\" y=\"81\" text-anchor=\"middle\">31</text><rect class=\"d-lup\" x=\"10\" y=\"86\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"27\" y=\"99\" text-anchor=\"middle\">3</text><rect class=\"d-lup\" x=\"44\" y=\"86\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"61\" y=\"99\" text-anchor=\"middle\">45</text><rect class=\"d-panel\" x=\"10\" y=\"104\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"27\" y=\"117\" text-anchor=\"middle\">11</text><rect class=\"d-panel\" x=\"44\" y=\"104\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"61\" y=\"117\" text-anchor=\"middle\">22</text><path class=\"d-ink\" d=\"M92 77 L196 77\" stroke-width=\"2\" marker-end=\"url(#u8a1)\"/><rect class=\"d-panel\" x=\"206\" y=\"32\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"223\" y=\"45\" text-anchor=\"middle\">id</text><rect class=\"d-panel\" x=\"240\" y=\"32\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"257\" y=\"45\" text-anchor=\"middle\">age</text><rect class=\"d-panel\" x=\"206\" y=\"50\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"223\" y=\"63\" text-anchor=\"middle\">2</text><rect class=\"d-panel\" x=\"240\" y=\"50\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"257\" y=\"63\" text-anchor=\"middle\">31</text><rect class=\"d-panel\" x=\"206\" y=\"68\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"223\" y=\"81\" text-anchor=\"middle\">3</text><rect class=\"d-panel\" x=\"240\" y=\"68\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"257\" y=\"81\" text-anchor=\"middle\">45</text><text x=\"10\" y=\"152\" text-anchor=\"start\">select(id, score): keeps some columns</text><rect class=\"d-panel\" x=\"10\" y=\"162\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"27\" y=\"175\" text-anchor=\"middle\">id</text><rect class=\"d-panel\" x=\"44\" y=\"162\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"61\" y=\"175\" text-anchor=\"middle\">grp</text><rect class=\"d-panel\" x=\"78\" y=\"162\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"95\" y=\"175\" text-anchor=\"middle\">age</text><rect class=\"d-panel\" x=\"112\" y=\"162\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"129\" y=\"175\" text-anchor=\"middle\">sc</text><rect class=\"d-lup\" x=\"10\" y=\"180\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"27\" y=\"193\" text-anchor=\"middle\">1</text><rect class=\"d-panel\" x=\"44\" y=\"180\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"61\" y=\"193\" text-anchor=\"middle\">A</text><rect class=\"d-panel\" x=\"78\" y=\"180\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"95\" y=\"193\" text-anchor=\"middle\">24</text><rect class=\"d-lup\" x=\"112\" y=\"180\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"129\" y=\"193\" text-anchor=\"middle\">61</text><rect class=\"d-lup\" x=\"10\" y=\"198\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"27\" y=\"211\" text-anchor=\"middle\">2</text><rect class=\"d-panel\" x=\"44\" y=\"198\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"61\" y=\"211\" text-anchor=\"middle\">A</text><rect class=\"d-panel\" x=\"78\" y=\"198\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"95\" y=\"211\" text-anchor=\"middle\">31</text><rect class=\"d-lup\" x=\"112\" y=\"198\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"129\" y=\"211\" text-anchor=\"middle\">70</text><rect class=\"d-lup\" x=\"10\" y=\"216\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"27\" y=\"229\" text-anchor=\"middle\">3</text><rect class=\"d-panel\" x=\"44\" y=\"216\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"61\" y=\"229\" text-anchor=\"middle\">B</text><rect class=\"d-panel\" x=\"78\" y=\"216\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"95\" y=\"229\" text-anchor=\"middle\">45</text><rect class=\"d-lup\" x=\"112\" y=\"216\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"129\" y=\"229\" text-anchor=\"middle\">55</text><path class=\"d-ink\" d=\"M160 207 L196 207\" stroke-width=\"2\" marker-end=\"url(#u8a1)\"/><rect class=\"d-panel\" x=\"206\" y=\"162\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"223\" y=\"175\" text-anchor=\"middle\">id</text><rect class=\"d-panel\" x=\"240\" y=\"162\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"257\" y=\"175\" text-anchor=\"middle\">sc</text><rect class=\"d-panel\" x=\"206\" y=\"180\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"223\" y=\"193\" text-anchor=\"middle\">1</text><rect class=\"d-panel\" x=\"240\" y=\"180\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"257\" y=\"193\" text-anchor=\"middle\">61</text><rect class=\"d-panel\" x=\"206\" y=\"198\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"223\" y=\"211\" text-anchor=\"middle\">2</text><rect class=\"d-panel\" x=\"240\" y=\"198\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"257\" y=\"211\" text-anchor=\"middle\">70</text><rect class=\"d-panel\" x=\"206\" y=\"216\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"223\" y=\"229\" text-anchor=\"middle\">3</text><rect class=\"d-panel\" x=\"240\" y=\"216\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"257\" y=\"229\" text-anchor=\"middle\">55</text><text x=\"10\" y=\"264\" text-anchor=\"start\">arrange(score): reorders the rows</text><rect class=\"d-panel\" x=\"10\" y=\"274\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"27\" y=\"287\" text-anchor=\"middle\">id</text><rect class=\"d-panel\" x=\"44\" y=\"274\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"61\" y=\"287\" text-anchor=\"middle\">sc</text><rect class=\"d-panel\" x=\"10\" y=\"292\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"27\" y=\"305\" text-anchor=\"middle\">1</text><rect class=\"d-panel\" x=\"44\" y=\"292\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"61\" y=\"305\" text-anchor=\"middle\">61</text><rect class=\"d-panel\" x=\"10\" y=\"310\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"27\" y=\"323\" text-anchor=\"middle\">2</text><rect class=\"d-panel\" x=\"44\" y=\"310\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"61\" y=\"323\" text-anchor=\"middle\">70</text><rect class=\"d-panel\" x=\"10\" y=\"328\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"27\" y=\"341\" text-anchor=\"middle\">3</text><rect class=\"d-panel\" x=\"44\" y=\"328\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"61\" y=\"341\" text-anchor=\"middle\">55</text><rect class=\"d-panel\" x=\"10\" y=\"346\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"27\" y=\"359\" text-anchor=\"middle\">6</text><rect class=\"d-panel\" x=\"44\" y=\"346\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"61\" y=\"359\" text-anchor=\"middle\">49</text><path class=\"d-ink\" d=\"M92 319 L196 319\" stroke-width=\"2\" marker-end=\"url(#u8a1)\"/><rect class=\"d-panel\" x=\"206\" y=\"274\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"223\" y=\"287\" text-anchor=\"middle\">id</text><rect class=\"d-panel\" x=\"240\" y=\"274\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"257\" y=\"287\" text-anchor=\"middle\">sc</text><rect class=\"d-panel\" x=\"206\" y=\"292\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"223\" y=\"305\" text-anchor=\"middle\">6</text><rect class=\"d-panel\" x=\"240\" y=\"292\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"257\" y=\"305\" text-anchor=\"middle\">49</text><rect class=\"d-panel\" x=\"206\" y=\"310\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"223\" y=\"323\" text-anchor=\"middle\">3</text><rect class=\"d-panel\" x=\"240\" y=\"310\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"257\" y=\"323\" text-anchor=\"middle\">55</text><rect class=\"d-panel\" x=\"206\" y=\"328\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"223\" y=\"341\" text-anchor=\"middle\">1</text><rect class=\"d-panel\" x=\"240\" y=\"328\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"257\" y=\"341\" text-anchor=\"middle\">61</text><rect class=\"d-panel\" x=\"206\" y=\"346\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"223\" y=\"359\" text-anchor=\"middle\">2</text><rect class=\"d-panel\" x=\"240\" y=\"346\" width=\"34\" height=\"18\" stroke-width=\"1\"/><text class=\"s\" x=\"257\" y=\"359\" text-anchor=\"middle\">70</text><text class=\"s\" x=\"170\" y=\"386\" text-anchor=\"middle\">grp = group, sc = score</text></svg>",
              alt:"Three small before-and-after tables. filter(age >= 30) keeps two of four rows. select(id, score) keeps two of four columns. arrange(score) keeps all rows but puts them in order: 49, 55, 61, 70.",
              cap:"filter() chooses rows, select() chooses columns, arrange() changes the order of rows."
            },
            {
              key:"dplyr verbs never change your data in place. `arrange(survey, score)` shows a sorted copy, and `survey` stays as it was. To keep a result, store it with `<-`. The same is true of `subset()` and `order()`."
            },
            {h:"Your turn 4 · works on a phone · about 8 minutes"},
            "In the R scratchpad, keep the `survey <- read.csv(…)` lines at the top and delete everything under them. Write the lines for two jobs, run them, and compare. (1) Make `older` as in Your turn 3, then sort it by score, highest first. (2) Sort the whole survey by hours, most first, keep only `id`, `hours` and `score`, and show the first 3 rows with `head(…, 3)`. Hint for (2): the brackets can sort and pick columns in one step, `survey[rows, columns]`. Store the result under a name, then use `head()` on it.",
            {
              ex:"   id age score\n10 10  36    88\n12 12  30    75\n8   8  33    72\n2   2  31    70\n5   5  38    66\n9   9  41    60\n3   3  45    55\n6   6  52    49\n   id hours score\n10 10     8    88\n7   7     7    83\n4   4     6    78",
              label:"Expected output",
              mono:true
            },
            "Person 12 also has 6 hours. Only the first three rows show, so person 4 (row 4) comes first. The answer code is at the start of the next section."
          ]
        },
        {
          h:"Putting the three verbs together",
          body:[
            "**Answer to Your turn 4.** (1) `older[order(-older$score), ]`. (2) `byhours <- survey[order(-survey$hours), c(\"id\", \"hours\", \"score\")]`, then `head(byhours, 3)`.",
            "A real question often needs all three jobs. “Show the people aged 30 or over, with id, age and score, highest score first” looks like this with dplyr, one step per line:",
            {
              code:"older <- filter(survey, age >= 30)\nolder <- select(older, id, age, score)\narrange(older, desc(score))",
              lang:"r",
              label:"R with the tidyverse · needs a computer"
            },
            "Each line takes the result of the line before, stores it again under `older`, and passes it on. It works, but writing `older` again and again is clumsy. Lesson 3 shows the **pipe**, which joins steps without the repeated name.",
            {
              table:[
                ["Job", "dplyr", "Base R"],
                ["Keep rows", "`filter(d, age >= 30)`", "`subset(d, age >= 30)`"],
                ["Keep columns", "`select(d, id, score)`", "`subset(d, select = c(id, score))`"],
                ["Sort, smallest first", "`arrange(d, score)`", "`d[order(d$score), ]`"],
                ["Sort, largest first", "`arrange(d, desc(score))`", "`d[order(-d$score), ]`"]
              ]
            },
            {
              key:"`filter()` keeps rows, `select()` keeps columns and `arrange()` sorts rows. Each takes the data first and returns a new table. In base R, `subset()` does the first two jobs and `order()` the third."
            }
          ]
        }
      ],
      try:[
        {
          id:"t3u8-l1-x1",
          type:"mcq",
          q:"Kaito, a first-year information engineering student, installed the tidyverse on his laptop yesterday. Today he opens R again and `mutate(survey, x = 1)` gives `could not find function \"mutate\"`. What should he do?",
          options:[
            {
              t:"Run `library(tidyverse)` at the start of the session",
              ok:true,
              why:"Right. (`library(dplyr)` also works.) Installing puts the package on the computer once; loading makes its functions available in each new session. A restart forgets what was loaded."
            },
            {
              t:"Run `install.packages(\"tidyverse\")` again to reinstall it",
              why:"It’s already installed, so reinstalling doesn’t help: he’d still need `library()` afterwards. The missing step is loading, not installing."
            },
            {t:"Use `Mutate()` with a capital M", why:"R names are case-sensitive, and the function is `mutate()` in lower case. The problem is that dplyr isn’t loaded."},
            {
              t:"Convert survey to a tibble first",
              why:"`mutate()` works on ordinary data frames too. R can’t find the function at all, which means the package isn’t loaded."
            }
          ],
          after:1
        },
        {
          id:"t3u8-l1-x3",
          type:"number",
          q:"Group A’s six people have these weekly hours (id: hours): 1: 3, 2: 5, 5: 4, 7: 7, 9: 3, 11: 2. How many rows does `filter(survey, group == \"A\", hours >= 4)` return?",
          answer:3,
          tol:0,
          unit:"rows",
          why:"The comma means *and*: the row must be in group A **and** have at least 4 hours. That’s ids 2 (5 h), 5 (4 h) and 7 (7 h): 3 rows.",
          wrongs:[
            {v:2, tol:0, why:"That’s the count for `hours > 4`. `>=` includes exactly 4, so person 5 counts."},
            {v:6, tol:0, why:"That’s every row in group A. The second condition also has to be TRUE."},
            {
              v:7,
              tol:0,
              why:"That’s how many people *in the whole survey* have 4 or more hours, as if the group condition were ignored. (Reading the comma as “or” would give 10: all 6 in group A plus 4 more from B.)"
            }
          ],
          after:3
        },
        {
          id:"t3u8-l1-x5",
          type:"spot",
          q:"Mei wants group A people who answered Yes or Unsure. Tap the parts of her code that are mistakes.",
          ask:"is a mistake",
          mono:true,
          parts:[
            "filter(",
            {t:"survey", flag:false, why:"The data frame goes first. That’s correct."},
            ", ",
            {t:"group = \"A\"", flag:true, why:"One `=` names an argument; it doesn’t compare. Use `group == \"A\"`."},
            ", ",
            {
              t:"answer == \"Yes\" | \"Unsure\"",
              flag:true,
              why:"`| \"Unsure\"` doesn’t compare anything. Write `answer == \"Yes\" | answer == \"Unsure\"`, or `answer %in% c(\"Yes\", \"Unsure\")`."
            },
            ", ",
            {t:"hours >= 0", flag:false, why:"Pointless (everyone has 0 or more hours) but not a mistake: it keeps every row."},
            ")"
          ],
          after:3
        },
        {
          id:"t3u8-l1-x6",
          type:"mcq",
          q:"Tomás’s data has a missing age (NA) for one person. In base R he writes `d[d$age > 30, ]` and sees an extra row full of NA. Why?",
          options:[
            {
              t:"The missing age makes the condition NA",
              ok:true,
              why:"Exactly. R can’t tell whether a missing age is over 30, and brackets turn an NA condition into a row of NAs. `filter()` and `subset()` treat NA as “don’t keep”; plain brackets don’t. `which(d$age > 30)` or `subset()` avoids the surprise."
            },
            {t:"The file is corrupted and needs to be read again", why:"Nothing is wrong with the file; this is how bracket subsetting treats missing values."},
            {t:"He forgot the comma inside the brackets", why:"The comma is there: `d[d$age > 30, ]`. Without it he’d get an error about columns, not an NA row."},
            {t:"`>` can’t be used with ages; he needs `>=`", why:"`>` works fine with numbers. The extra row comes from the missing value."}
          ],
          after:3
        },
        {
          id:"t3u8-l1-x7",
          type:"explain",
          q:"Compare `filter()` and `select()`: what does each one act on, and how would you get just the `id` and `score` of people aged 30 or over?",
          model:"`filter()` works on **rows**: it keeps the rows where a condition is TRUE, such as `age >= 30`, and leaves all the columns. `select()` works on **columns**: it keeps the columns you name, such as `id` and `score`, and leaves all the rows. To get both, filter first and then select: `select(filter(survey, age >= 30), id, score)`. In base R, `subset(d, age >= 30, select = c(id, score))` does both at once. Neither changes `survey`; store the result with `<-` to keep it.",
          points:[
            "Says `filter()` keeps rows that meet a condition",
            "Says `select()` keeps named columns",
            "Combines them to answer the question",
            "Notes the result must be stored, or gives the base R version"
          ],
          after:4
        },
        {
          id:"t3u8-l1-x2",
          type:"sort",
          q:"Which code can run in the Data Lab (base R only), and which needs R with the tidyverse (a computer or Posit Cloud)?",
          buckets:["Runs in the Data Lab", "Needs the tidyverse"],
          items:[
            {t:"`subset(d, age >= 30)`", b:0, why:"`subset()` is part of base R."},
            {t:"`filter(survey, age >= 30)`", b:1, why:"This `filter()` comes from dplyr. (Base R’s own `filter()` does something else entirely.)"},
            {t:"`d[order(-d$score), ]`", b:0, why:"Square brackets and `order()` are base R."},
            {t:"`read_csv(\"survey.csv\")`", b:1, why:"`read_csv()` with an underscore is from readr. Base R’s is `read.csv()` with a dot."},
            {t:"`arrange(survey, desc(score))`", b:1, why:"`arrange()` and `desc()` are dplyr functions."},
            {t:"`d[, c(\"id\", \"score\")]`", b:0, why:"Picking columns by name in brackets is base R."}
          ],
          after:5
        },
        {
          id:"t3u8-l1-x4",
          type:"match",
          q:"Match each dplyr call to the base R code that gives the same rows and columns (for data without missing values).",
          pairs:[
            [
              "`filter(d, score > 70)`",
              "`subset(d, score > 70)`",
              "Both keep the rows where the condition is TRUE, with all columns."
            ],
            [
              "`select(d, id, score)`",
              "`d[, c(\"id\", \"score\")]`",
              "The space before the comma means all rows; the names pick the columns."
            ],
            ["`arrange(d, score)`", "`d[order(d$score), ]`", "`order()` gives row positions from smallest to largest score."],
            [
              "`arrange(d, desc(score))`",
              "`d[order(-d$score), ]`",
              "The minus sign reverses the order of a number column: largest first."
            ]
          ],
          after:5
        }
      ],
      apply:{
        intro:"Task 1 **works on a phone**. Tasks 2 and 3 **need a computer** and are optional: do them when you have your laptop.",
        tasks:[
          {
            t:"Two questions of your own (works on a phone, about 15 minutes)",
            how:[
              "Write two questions about the survey in plain words. Example: “Which people in group A study 4 hours or more, and who scores highest?”",
              "In the R scratchpad, under the `survey` lines, answer each with `subset()` (with `select` if you only need some columns) and `order()`.",
              "Check the rows by eye against the data, and write down how many rows each answer has.",
              "For the example question, the answer is ids 7, 2 and 5, in that order (scores 83, 70 and 66)."
            ],
            write:"My two questions… My code… How many rows each gave…"
          },
          {
            t:"Install R and the tidyverse (needs a computer, about 30 minutes)",
            how:{
              win:[
                "On Windows 10 or 11: install R and RStudio Desktop if you haven’t yet (Unit 8, Lesson 2 has the steps: R from **cran.r-project.org**, then RStudio Desktop from **posit.co**)",
                "Open **RStudio**. In the **Console** pane, type `install.packages(\"tidyverse\")` and press [[kbd:Enter]]",
                "Wait until the `>` prompt comes back (a few minutes), then type `library(tidyverse)`",
                "Check you see “Attaching core tidyverse packages” with checks, and the Conflicts list"
              ],
              mac:[
                "Install R (choose the installer for your Mac’s chip: Apple silicon or Intel) and RStudio Desktop, as in Unit 8, Lesson 2",
                "Open **RStudio**. In the **Console**, type `install.packages(\"tidyverse\")` and press [[kbd:Return]]",
                "When the `>` prompt returns, type `library(tidyverse)`",
                "Check for the list of attached packages and the Conflicts section"
              ],
              chromeos:[
                "Open Chrome and go to **posit.cloud**; sign up for the free plan",
                "Choose **New Project → New RStudio Project** and wait for it to open",
                "In the **Console**, run `install.packages(\"tidyverse\")` (each new project needs its own install), then `library(tidyverse)`"
              ],
              phone:[
                "Installing R isn’t possible on iPhone or Android. Do task 1 in the Data Lab instead, and come back to this task on a computer.",
                "You *can* open **posit.cloud** in Safari (iPhone) or Chrome (Android) and follow the ChromeOS steps, but the screen is small. Turn the phone sideways if you try it."
              ]
            }
          },
          {
            t:"The first three verbs on a computer (needs a computer, about 15 minutes)",
            how:[
              "In RStudio’s Console, paste the `survey <- read.csv(…)` lines from Your turn 1 and run them. Then run `library(tidyverse)` and `survey <- as_tibble(survey)`, which turns the data frame into a tibble.",
              "Run `survey` and read its size and column types. (`read.csv()` stores whole numbers as `<int>`, integers, so you see `<int>` where `read_csv()` would show `<dbl>`.)",
              "Run `filter(survey, group == \"B\", score > 70)`. You should get 4 rows: ids 4, 8, 10 and 12.",
              "Run `arrange(survey, desc(hours))` and check that person 10 (8 hours) comes first."
            ]
          }
        ],
        proof:"Two questions about the survey answered with `subset()` and `order()`, with their row counts. On a computer, also the Conflicts list from `library(tidyverse)` and the 4 rows from `filter()`."
      }
    },
    {
      id:"t3u8-l2",
      title:"New columns: mutate(), ifelse() and cut()",
      minutes:85,
      hook:{
        q:"`survey` has 12 rows. How many values does `ifelse(survey$age >= 40, \"40+\", \"under 40\")` give?",
        options:[
          "1, because ifelse() answers one question",
          "2, one for each label",
          "12, one for each person",
          "3, one for each age group"
        ],
        answer:2,
        reveal:"**12**, one for each row. `survey$age >= 40` asks the question of every age (Unit 8), and `ifelse()` turns each TRUE into \"40+\" and each FALSE into \"under 40\". Twelve labels are exactly what a new column needs. This lesson adds new columns: calculations, yes/no labels and bands of numbers."
      },
      goals:[
        "Add and change columns with dplyr’s `mutate()`, and in base R with `$` and `transform()`",
        "Give each row one of two labels with `if_else()` or base R’s `ifelse()`",
        "Give each row one of several labels with `case_when()`, and explain why the order of its conditions matters",
        "Make number bands with `cut()`, and say what `breaks`, `labels`, `Inf` and `right = FALSE` do"
      ],
      read:[
        {book:"r4ds", where:"Chapter 3, “Data transformation”: Section 3.3.1 “mutate()”"},
        {book:"r4ds", where:"Chapter 12, “Logical vectors”: Section 12.5 “Conditional transformations” (if_else() and case_when())"},
        {book:"dcss", where:"R for Social Scientists: “Data Wrangling with dplyr” (section “Mutate”)"}
      ],
      learn:[
        {
          h:"mutate(): add a column",
          body:[
            {lead:"Adding a column is like typing a formula in a spreadsheet and filling it down: one calculation, done for every row."},
            "**Time for this lesson:** about 20 minutes of reading and about 65 minutes of practice on a phone. The practice time covers the three Your turn tasks, the Try questions, the check questions and Apply task 1, which all **work on a phone**. Apply task 2 **needs a computer** and is optional, so it is not in this time (it takes about 15 minutes more).",
            "dplyr’s **[[mutate-verb|mutate()]]** adds columns. Give each new column a name, then `=`, then a calculation that uses other columns:",
            {code:"mutate(survey,\n  hours_year = hours * 52,\n  hours_day = hours_year / 365\n)", lang:"r", label:"R with the tidyverse · needs a computer"},
            {
              code:"# A tibble: 12 × 8\n     id group   age hours score answer hours_year hours_day\n  <dbl> <chr> <dbl> <dbl> <dbl> <chr>       <dbl>     <dbl>\n1     1 A        24     3    61 Yes           156     0.427\n2     2 A        31     5    70 Yes           260     0.712\n3     3 B        45     2    55 No            104     0.285\n…",
              lang:"txt",
              label:"What R prints (first 3 rows)"
            },
            {
              list:[
                "`hours_year` multiplies each person’s weekly hours by 52 weeks.",
                "`hours_day` divides that by 365 days. Inside one `mutate()`, a later column can use one made earlier in the same call.",
                "The new columns appear at the right. Like every dplyr verb, `mutate()` returns a new table: store it with `<-` to keep it.",
                "Reusing a name **replaces** that column without a warning: `mutate(survey, hours = hours * 60)` turns hours into minutes. Choose a new name unless you mean it."
              ]
            },
            "In base R you already know the `$` way from Unit 8: `survey$hours_year <- survey$hours * 52`. It changes `survey` itself. Base R also has **`transform()`**, the closest twin of `mutate()`. It returns a new table, but it can’t use a column it is making in the same call. Here `a` is made and used in one call:",
            {code:"transform(survey, a = hours * 52, b = a / 365)", lang:"r", label:"Base R · works on a phone (Data Lab)"},
            {ex:"Error: object 'a' not found", label:"What the Data Lab shows", mono:true},
            "Fix it by making `a` first, in its own step, or by writing the whole calculation: `transform(survey, b = hours * 52 / 365)`.",
            {h:"Your turn 1 · works on a phone · about 8 minutes"},
            "In the R scratchpad, keep the `survey <- read.csv(…)` lines at the top and delete everything under them. Then type these three lines and press **▶ Run**. The last line shows only persons 7 and 10, and four columns.",
            {lab:"dl-scratch", t:"Open the R scratchpad, a blank page for your own R code (works on a phone). To come back, use your browser’s Back button."},
            "If your scratchpad is empty, copy the survey lines from Lesson 1 again. Here they are: tap **Copy** and paste them at the top of the box.",
            {
              code:"survey <- read.csv(text = \"id,group,age,hours,score,answer\n1,A,24,3,61,Yes\n2,A,31,5,70,Yes\n3,B,45,2,55,No\n4,B,29,6,78,Yes\n5,A,38,4,66,Unsure\n6,B,52,1,49,No\n7,A,27,7,83,Yes\n8,B,33,5,72,Unsure\n9,A,41,3,60,No\n10,B,36,8,88,Yes\n11,A,22,2,52,No\n12,B,30,6,75,Yes\")",
              lang:"r",
              label:"Copy this (the data, from Lesson 1)"
            },
            {
              code:"survey$hours_year <- survey$hours * 52\nsurvey$hours_day <- round(survey$hours_year / 365, 2)\nsurvey[survey$id %in% c(7, 10), c(\"id\", \"hours\", \"hours_year\", \"hours_day\")]",
              lang:"r",
              label:"Type this"
            },
            {ex:"   id hours hours_year hours_day\n7   7     7        364      1.00\n10 10     8        416      1.14", label:"Expected output", mono:true},
            "Person 7 studies about 1 hour a day: 364 ÷ 365 = 0.997, which rounds to 1.00. Now see the `transform()` error for yourself. Under your three lines, type `transform(survey, hy = hours * 52, hd = round(hy / 365, 2))` and run it. R stops with `Error: object 'hy' not found`, because `transform()` can’t use `hy` in the same call that makes it."
          ]
        },
        {
          h:"Two labels: if_else() and ifelse()",
          body:[
            "Often a new column is a label: pass or resit, under 40 or 40+. dplyr’s **`if_else(condition, yes, no)`** gives the `yes` value where the condition is TRUE and the `no` value where it is FALSE:",
            {code:"mutate(survey,\n  age_band = if_else(age >= 40, \"40+\", \"under 40\")\n)", lang:"r", label:"R with the tidyverse · needs a computer"},
            "Base R’s twin is **`ifelse()`**, without the underscore. It works the same way, one value per row, as the warm-up showed:",
            {code:"survey$age_band <- ifelse(survey$age >= 40, \"40+\", \"under 40\")\ntable(survey$age_band)", lang:"r", label:"Base R · works on a phone (Data Lab)"},
            {ex:"\n     40+ under 40 \n       3        9 ", label:"Output", mono:true},
            "Three people are 40 or older (ages 45, 52 and 41). The difference between the two functions: `if_else()` is stricter. If the yes and no values are different types, such as a number and some text, it stops with an error. `ifelse()` turns both into text without a warning: `ifelse(c(TRUE, FALSE), 1, \"no\")` gives `\"1\" \"no\"`. The error is more helpful, because it catches the mistake early.",
            {h:"Your turn 2 · works on a phone · about 8 minutes"},
            "In the R scratchpad, keep the `survey <- read.csv(…)` lines at the top and delete everything under them. Then write two `ifelse()` lines and two `table()` lines. (1) A column `pass` that is \"pass\" when the score is 60 or more and \"resit\" otherwise; count it with `table()`. (2) A column `busy` that is \"5 or more\" when hours are at least 5 and \"under 5\" otherwise; count it **by group** with `table(survey$group, survey$busy)`.",
            {ex:"\n pass resit \n    9     3 \n   \n    5 or more under 5\n  A         2       4\n  B         4       2", label:"Expected output", mono:true},
            "Group B has more people who study 5 hours or more. The answer code is at the start of the next section."
          ]
        },
        {
          h:"More than two labels: case_when()",
          body:[
            "**Answer to Your turn 2.** `survey$pass <- ifelse(survey$score >= 60, \"pass\", \"resit\")` and `table(survey$pass)`. Then `survey$busy <- ifelse(survey$hours >= 5, \"5 or more\", \"under 5\")` and `table(survey$group, survey$busy)`.",
            "For three or more labels, dplyr has **[[case-when|case_when()]]**. Each line is `condition ~ label`; read the `~` (tilde) as “gives”. R checks the lines **from top to bottom** and uses the first one that is TRUE. `.default` gives the label for everything left over:",
            {
              code:"mutate(survey,\n  band = case_when(\n    age < 30 ~ \"under 30\",\n    age < 45 ~ \"30 to 44\",\n    .default = \"45 and over\"\n  )\n)",
              lang:"r",
              label:"R with the tidyverse · needs a computer"
            },
            "Follow three people through it:",
            {
              table:[
                ["Age", "First TRUE line", "Label"],
                ["24", "`age < 30`", "under 30"],
                ["38", "`age < 45` (the first line was FALSE)", "30 to 44"],
                ["52", "none, so `.default`", "45 and over"]
              ]
            },
            "Because the lines are checked in order, `age < 45` only sees people who weren’t already under 30. So it really means 30 to 44. Swap the first two lines, and a 24-year-old would stop at `age < 45` and get “30 to 44”. Nobody would ever reach “under 30”.",
            "In base R you can put one `ifelse()` inside another: `ifelse(survey$age < 30, \"under 30\", ifelse(survey$age < 45, \"30 to 44\", \"45 and over\"))`. It gives the same labels, but it is hard to read with more than three. For number bands, base R has a better tool, `cut()`."
          ]
        },
        {
          h:"Number bands in base R: cut()",
          body:[
            "**[[cut-r|cut()]]** sorts numbers into bands. You give it the **fence posts** between the bands, and a name for each band:",
            {
              code:"survey$band <- cut(survey$age,\n  breaks = c(-Inf, 30, 45, Inf),\n  labels = c(\"under 30\", \"30 to 44\", \"45 and over\"),\n  right = FALSE\n)\ntable(survey$band)\nsurvey[survey$age %in% c(30, 45), c(\"id\", \"age\", \"band\")]",
              lang:"r",
              label:"Base R · works on a phone (Data Lab)"
            },
            {code:"\n   under 30    30 to 44 45 and over \n          4           6           2 \n   id age        band\n3   3  45 45 and over\n12 12  30    30 to 44", lang:"txt", label:"Output"},
            {
              fig:"<svg viewBox=\"0 0 340 236\"><text x=\"170\" y=\"18\" text-anchor=\"middle\">cut(): fence posts at 30 and 45</text><rect class=\"d-lup\" x=\"30\" y=\"66\" width=\"80\" height=\"44\" stroke-width=\"1.5\"/><rect class=\"d-gold\" x=\"110\" y=\"66\" width=\"120\" height=\"44\" stroke-width=\"1.5\"/><rect class=\"d-sage\" x=\"230\" y=\"66\" width=\"80\" height=\"44\" stroke-width=\"1.5\"/><text x=\"70\" y=\"56\" text-anchor=\"middle\">under 30</text><text x=\"170\" y=\"56\" text-anchor=\"middle\">30 to 44</text><text x=\"270\" y=\"56\" text-anchor=\"middle\">45 and over</text><path class=\"d-ink\" d=\"M22 88 L318 88\" stroke-width=\"2\"/><path class=\"d-ink\" d=\"M110 58 L110 118\" stroke-width=\"3\"/><path class=\"d-ink\" d=\"M230 58 L230 118\" stroke-width=\"3\"/><circle class=\"d-inkf\" cx=\"46\" cy=\"88\" r=\"4.5\"/><circle class=\"d-inkf\" cx=\"62\" cy=\"88\" r=\"4.5\"/><circle class=\"d-inkf\" cx=\"86\" cy=\"88\" r=\"4.5\"/><circle class=\"d-inkf\" cx=\"102\" cy=\"88\" r=\"4.5\"/><circle class=\"d-inkf\" cx=\"110\" cy=\"88\" r=\"4.5\"/><circle class=\"d-inkf\" cx=\"118\" cy=\"88\" r=\"4.5\"/><circle class=\"d-inkf\" cx=\"134\" cy=\"88\" r=\"4.5\"/><circle class=\"d-inkf\" cx=\"158\" cy=\"88\" r=\"4.5\"/><circle class=\"d-inkf\" cx=\"174\" cy=\"88\" r=\"4.5\"/><circle class=\"d-inkf\" cx=\"198\" cy=\"88\" r=\"4.5\"/><circle class=\"d-inkf\" cx=\"230\" cy=\"88\" r=\"4.5\"/><circle class=\"d-inkf\" cx=\"286\" cy=\"88\" r=\"4.5\"/><text class=\"s\" x=\"30\" y=\"134\" text-anchor=\"middle\">−Inf</text><text x=\"110\" y=\"134\" text-anchor=\"middle\">30</text><text x=\"230\" y=\"134\" text-anchor=\"middle\">45</text><text class=\"s\" x=\"310\" y=\"134\" text-anchor=\"middle\">Inf</text><text class=\"s\" x=\"70\" y=\"156\" text-anchor=\"middle\">4 people</text><text class=\"s\" x=\"170\" y=\"156\" text-anchor=\"middle\">6 people</text><text class=\"s\" x=\"270\" y=\"156\" text-anchor=\"middle\">2 people</text><text class=\"s\" x=\"170\" y=\"190\" text-anchor=\"middle\">breaks = c(-Inf, 30, 45, Inf): the posts.</text><text class=\"s\" x=\"170\" y=\"210\" text-anchor=\"middle\">right = FALSE: a value on a post (30, 45)</text><text class=\"s\" x=\"170\" y=\"228\" text-anchor=\"middle\">goes into the band on its right.</text></svg>",
              alt:"A number line of ages with fence posts at 30 and 45, and the 12 ages as dots. The left band, under 30, holds 4 people. The middle band, 30 to 44, holds 6. The right band, 45 and over, holds 2. The ages 30 and 45 sit exactly on the posts. With right = FALSE, each goes into the band on its right.",
              cap:"`breaks` sets the fence posts; `right = FALSE` sends a value on a post to the band on its right."
            },
            {
              ol:[
                "`breaks` are the fence posts. `-Inf` and `Inf` mean minus infinity and infinity: the bands at the ends have no lower or upper limit. Four posts make three bands.",
                "`labels` gives one name per band, in order from left to right. Three bands need three labels.",
                "`right = FALSE` decides where a value **exactly on a post** goes: into the band on its right. So 30 goes into “30 to 44” and 45 into “45 and over”, as with `case_when()` above.",
                "The last line shows the two people on a post. Always check them: they are where band mistakes hide."
              ]
            },
            "Without `right = FALSE`, R puts a value on a post into the band on its **left**. Then 30 counts as “under 30” and 45 as “30 to 44”. The counts become 5, 6 and 1, which is wrong for these labels. `cut()` also keeps the bands in the order of the labels, so `table()` lists them in age order, not alphabetical order. That is because `cut()` makes a [[r-factor|factor]] (Unit 8).",
            {h:"Your turn 3 · works on a phone · about 8 minutes"},
            "In the R scratchpad, keep the `survey <- read.csv(…)` lines at the top and delete everything under them. Then use `cut()` to make a column `level` from the scores: **low** below 60, **mid** from 60 up to 79, **high** from 80 up. Count it with `table()`.",
            {ex:"\n low  mid high \n   3    7    2 ", label:"Expected output", mono:true},
            "Check the post values: person 9 scored exactly 60 and should be “mid”. The answer code is at the start of the next section."
          ]
        },
        {
          h:"Which tool for which column?",
          body:[
            "**Answer to Your turn 3.** `survey$level <- cut(survey$score, breaks = c(-Inf, 60, 80, Inf), labels = c(\"low\", \"mid\", \"high\"), right = FALSE)`, then `table(survey$level)`. The highs are 83 and 88; the lows are 55, 49 and 52.",
            {
              table:[
                ["Job", "dplyr (computer)", "Base R (phone)"],
                ["A calculation", "`mutate(d, y = hours * 52)`", "`d$y <- d$hours * 52` or `transform()`"],
                ["Two labels", "`if_else(cond, yes, no)`", "`ifelse(cond, yes, no)`"],
                ["Several labels", "`case_when(cond ~ label, …)`", "nested `ifelse()`"],
                ["Number bands", "`case_when()`", "`cut(x, breaks, labels, right = FALSE)`"]
              ]
            },
            "Whichever tool you use, check three things. Do the counts of the labels add up to the number of rows (here 12)? Did the values on a boundary get the label you meant? Did a missing value get a label by accident? With `ifelse()`, a missing value gives `NA`. With `case_when()`, `.default` would label it, so if your data have gaps, add a first line such as `is.na(age) ~ NA`.",
            {
              key:"`mutate()` and `$` add columns, one calculation for every row. `if_else()` and `ifelse()` give one of two labels. `case_when()` checks its lines in order and uses the first TRUE one. `cut()` makes number bands from fence posts; check the values that sit on a post."
            }
          ]
        }
      ],
      try:[
        {
          id:"t3u8-l2-x1",
          type:"mcq",
          q:"Priya runs `survey2 <- mutate(survey, hours = hours * 60)`. What does `survey2` contain?",
          options:[
            {
              t:"The same columns, but `hours` now holds minutes (hours × 60)",
              ok:true,
              why:"Right. Reusing an existing column name replaces that column. No new column is added and no warning is given."
            },
            {
              t:"A new seventh column called `hours` next to the old one",
              why:"A data frame can’t hold two columns with the same name this way; mutate() overwrites the existing one."
            },
            {
              t:"An error, because hours already exists",
              why:"No error: replacing a column is allowed, which is why you should choose a new name unless you mean to overwrite."
            },
            {t:"The original survey is changed too", why:"mutate() returns a new tibble; `survey` itself stays the same. Only `survey2` has the change."}
          ],
          after:0
        },
        {
          id:"t3u8-l2-x2",
          type:"number",
          q:"Person 7 studies 7 hours a week. In `mutate(survey, hours_year = hours * 52, hours_day = hours_year / 365)`, what is their `hours_day`? (Two decimal places.)",
          answer:1,
          tol:0.006,
          unit:"hours per day",
          why:"hours_year = 7 × 52 = 364. hours_day = 364 ÷ 365 = 0.997…, which is 1.00 to two decimal places. Inside one mutate(), the second column can use the first.",
          wrongs:[
            {v:364, tol:0.5, why:"That’s hours_year, the first new column. hours_day divides it by 365."},
            {v:0.02, tol:0.006, why:"That’s 7 ÷ 365: weekly hours divided by days in a year, skipping the × 52 step."},
            {v:7, tol:0.01, why:"That’s the weekly hours you started with."}
          ],
          after:0
        },
        {
          id:"t3u8-l2-x9",
          type:"mcq",
          q:"Ravi runs `transform(survey, mins = hours * 60, per_day = mins / 7)` in the Data Lab and gets `object 'mins' not found`. What is wrong?",
          options:[
            {
              t:"`transform()` can’t use a column it makes in the same call",
              ok:true,
              why:"Right. `transform()` works from the original data, where `mins` doesn’t exist yet. Make `mins` first in its own step, or write `per_day = hours * 60 / 7`. (dplyr’s `mutate()` allows it.)"
            },
            {t:"The column should be called `minutes`, not `mins`", why:"Any new name is allowed. The problem is that `per_day` uses `mins` before it exists."},
            {
              t:"`transform()` needs `<-` inside it instead of `=`",
              why:"`transform()`, like `mutate()`, names new columns with `=`. Using `<-` inside it would cause other problems."
            },
            {
              t:"`hours` must be written `survey$hours` inside `transform()`",
              why:"Inside `transform()` you can use column names on their own, as in `subset()`. `hours * 60` works."
            }
          ],
          after:0
        },
        {
          id:"t3u8-l2-x10",
          type:"match",
          q:"Match each job to the base R tool that does it.",
          pairs:[
            [
              "Add a column of hours per year",
              "`survey$hours_year <- survey$hours * 52`",
              "A calculation with `$` and `<-` adds a column, row by row."
            ],
            [
              "Label each score \"pass\" or \"resit\"",
              "`ifelse(survey$score >= 60, \"pass\", \"resit\")`",
              "Two labels: one for TRUE, one for FALSE."
            ],
            [
              "Put ages into three bands",
              "`cut(survey$age, breaks = c(-Inf, 30, 45, Inf), …)`",
              "`cut()` uses fence posts to make bands of numbers."
            ],
            [
              "A new table with an extra column, leaving `survey` as it is",
              "`transform(survey, hours_year = hours * 52)`",
              "`transform()` returns a new table, like `mutate()`."
            ]
          ],
          after:3
        },
        {
          id:"t3u8-l2-x5",
          type:"mcq",
          q:"Sione writes `case_when(age < 45 ~ \"30 to 44\", age < 30 ~ \"under 30\", .default = \"45 and over\")`. What happens to a 24-year-old?",
          options:[
            {
              t:"They’re labeled “30 to 44”: the first TRUE condition wins",
              ok:true,
              why:"Right. 24 < 45 is TRUE, and case_when() checks conditions top to bottom and stops at the first TRUE. Put the narrower condition (`age < 30`) first."
            },
            {
              t:"They’re labeled “under 30”, because R picks the most specific condition",
              why:"R doesn’t judge which condition is more specific; it uses order. The first TRUE condition wins."
            },
            {t:"They get both labels", why:"Each row gets exactly one value: the one from the first matching condition."},
            {t:"They get “45 and over”, the default", why:"The default is only used when no condition is TRUE. Here `age < 45` is TRUE."}
          ],
          after:2
        },
        {
          id:"t3u8-l2-x8",
          type:"number",
          q:"The 12 ages are 24, 31, 45, 29, 38, 52, 27, 33, 41, 36, 22 and 30. How many people are in the band “30 to 44” after `cut(survey$age, breaks = c(-Inf, 30, 45, Inf), labels = c(\"under 30\", \"30 to 44\", \"45 and over\"), right = FALSE)`?",
          answer:6,
          tol:0,
          unit:"people",
          why:"With `right = FALSE`, a band includes its lower post and stops before its upper one: 30 up to but not including 45. That is 31, 38, 33, 41, 36 and 30: **6** people. 45 goes into “45 and over”.",
          wrongs:[
            {v:5, tol:0, why:"That leaves out the 30-year-old. With `right = FALSE`, a value on a post goes into the band on its right, so 30 is in “30 to 44”."},
            {v:7, tol:0, why:"That includes the 45-year-old. 45 is a post, and with `right = FALSE` it goes into the band on its right: “45 and over”."},
            {v:4, tol:0, why:"4 is the number under 30 (24, 29, 27 and 22)."}
          ],
          after:3
        }
      ],
      apply:{
        intro:"Task 1 **works on a phone**. Task 2 **needs a computer** and is optional.",
        tasks:[
          {
            t:"Bands for your own numbers (works on a phone, about 15 minutes)",
            how:[
              "In the R scratchpad, under the `survey` lines, make a small vector of numbers from your life, such as `steps <- c(4200, 8100, 10400, 6500, 12000, 3000, 7700)` (daily steps for a week).",
              "Make bands with `cut()`. Choose your own posts, for example `breaks = c(-Inf, 5000, 10000, Inf)` with `labels = c(\"low\", \"medium\", \"high\")` and `right = FALSE`.",
              "Count the bands with `table()` and check that the counts add up to the number of values. For the example: low 2, medium 3, high 2.",
              "Put one value exactly on a post (change 4200 to 5000) and check which band it goes into."
            ],
            write:"My numbers… My breaks and labels… The counts… Where the value on a post went…"
          },
          {
            t:"mutate() on a computer (needs a computer, about 15 minutes)",
            how:[
              "In RStudio, load the tidyverse and make `survey` as in Lesson 1’s Apply task 3.",
              "Run `survey2 <- mutate(survey, hours_year = hours * 52, band = case_when(age < 30 ~ \"under 30\", age < 45 ~ \"30 to 44\", .default = \"45 and over\"))`.",
              "Run `count(survey2, band)`. Check: 30 to 44 has 6, 45 and over has 2, under 30 has 4. (Lesson 4 explains `count()`.)",
              "Swap the first two lines of `case_when()`, run it again, and see that “under 30” disappears."
            ]
          }
        ],
        proof:"Bands made with `cut()` from your own numbers, with counts that add up, and a note of where a value on a post went."
      }
    },
    {
      id:"t3u8-l7",
      title:"The pipe: one step after another",
      minutes:85,
      hook:{
        q:"In R, `x <- c(4, 9, 16)`. What does `sqrt(x) |> sum()` give?",
        options:["29", "9", "An error", "3"],
        answer:1,
        reveal:"**9.** The pipe `|>` takes what is on its left and passes it into the function on its right. So `sqrt(x) |> sum()` means `sum(sqrt(x))`: the square roots are 2, 3 and 4, and 2 + 3 + 4 = 9. (29 would be `sum(x)`.) This lesson shows how the pipe turns a pile of parentheses into steps you can read from top to bottom, in base R and in the tidyverse."
      },
      goals:[
        "Rewrite nested code as a pipeline with `|>`, and read it aloud with “then”",
        "Explain that `x |> f(y)` means `f(x, y)`, and why the right side needs parentheses",
        "Write base R pipelines with `subset()`, `transform()`, `nrow()` and `head()` in the Data Lab",
        "Use the placeholder `_` when the data isn’t the first argument",
        "Tell `|>` from `%>%`, and lay out a pipeline so others can read it"
      ],
      read:[
        {book:"r4ds", where:"Chapter 3, “Data transformation”: Section 3.4 “The pipe” (with its note on magrittr)"},
        {book:"r4ds", where:"Chapter 4, “Workflow: code style”: Section 4.3 “Pipes”"},
        {book:"dcss", where:"R for Social Scientists: “Data Wrangling with dplyr” (section “Pipes”)"}
      ],
      learn:[
        {
          h:"Three ways to write the same steps",
          body:[
            {lead:"Real questions need several steps in a row. The pipe lets you write them in the order they happen."},
            "**Time for this lesson:** about 20 minutes of reading and about 65 minutes of practice on a phone. The practice time covers the three Your turn tasks, the Try questions, the check questions and Apply task 1, which all **work on a phone**. Apply task 2 **needs a computer** and is optional, so it is not in this time (it takes about 15 minutes more).",
            "Suppose you want group B, only `id`, `hours` and `score`, highest score first. With dplyr from Lesson 1 you can **nest** the calls, one inside another:",
            {
              code:"arrange(\n  select(\n    filter(survey, group == \"B\"),\n    id, hours, score\n  ),\n  desc(score)\n)",
              lang:"r",
              label:"R with the tidyverse · needs a computer"
            },
            "It works, but you read it from the middle outwards, and the arguments of `arrange()` end up far from its name. Or you can store **each step** under a name, as at the end of Lesson 1. That is clearer, but full of names you use once. The **[[pipe-operator|pipe]]** `|>` writes the steps in the order they happen:",
            {
              code:"survey |>\n  filter(group == \"B\") |>\n  select(id, hours, score) |>\n  arrange(desc(score))",
              lang:"r",
              label:"R with the tidyverse · needs a computer"
            },
            {
              code:"     id hours score\n  <dbl> <dbl> <dbl>\n1    10     8    88\n2     4     6    78\n3    12     6    75\n4     8     5    72\n5     3     2    55\n6     6     1    49",
              lang:"txt",
              label:"What R prints (the tibble’s first line, # A tibble: 6 × 3, left out)"
            },
            "Read `|>` aloud as **“then”**: take survey, *then* keep group B, *then* keep three columns, *then* sort by score, highest first. All three versions give the same six rows.",
            "The pipe `|>` is part of base R itself (since R 4.1.0, in 2021), so it works in the Data Lab too. You can try it on a single column first.",
            {h:"Your turn 1 · works on a phone · about 6 minutes"},
            "In the R scratchpad, keep the `survey <- read.csv(…)` lines at the top and delete everything under them. Type these two lines and press **▶ Run**. The `|>` key is in the key row; it adds a space on each side for you.",
            {lab:"dl-scratch", t:"Open the R scratchpad, a blank page for your own R code (works on a phone). To come back, use your browser’s Back button."},
            "If your scratchpad is empty, copy the survey lines from Lesson 1 again. Here they are: tap **Copy** and paste them at the top of the box.",
            {
              code:"survey <- read.csv(text = \"id,group,age,hours,score,answer\n1,A,24,3,61,Yes\n2,A,31,5,70,Yes\n3,B,45,2,55,No\n4,B,29,6,78,Yes\n5,A,38,4,66,Unsure\n6,B,52,1,49,No\n7,A,27,7,83,Yes\n8,B,33,5,72,Unsure\n9,A,41,3,60,No\n10,B,36,8,88,Yes\n11,A,22,2,52,No\n12,B,30,6,75,Yes\")",
              lang:"r",
              label:"Copy this (the data, from Lesson 1)"
            },
            {code:"round(mean(survey$score), 1)\nsurvey$score |> mean() |> round(1)", lang:"r", label:"Type this"},
            {ex:"[1] 67.4\n[1] 67.4", label:"Expected output", mono:true},
            "Both say: take the scores, then find the mean, then round it to 1 decimal. Now write two pipelines of your own: the largest number of hours (`max()`), and the mean age rounded to 1 decimal. Expected: `[1] 8` and `[1] 34`. The answer code is at the start of the next section."
          ]
        },
        {
          h:"How |> works",
          body:[
            "**Answer to Your turn 1.** `survey$hours |> max()` and `survey$age |> mean() |> round(1)`. The mean age is exactly 34, so R prints no decimals.",
            "R rewrites a pipe before it runs anything. **`x |> f(y)` becomes `f(x, y)`**: the left side becomes the **first argument** of the function on the right. You can ask R to show the rewrite with `quote()`, which shows code without running it:",
            {code:"quote(survey |> subset(group == \"B\") |> nrow())", lang:"r", label:"Base R · works on a phone (Data Lab)"},
            {code:"nrow(subset(survey, group == \"B\"))", lang:"txt", label:"Output"},
            "So a pipeline is nested code, written in a friendlier order. That is also why the tidyverse works so well with it: every dplyr verb takes the data as its **first** argument.",
            {
              fig:"<svg viewBox=\"0 0 340 374\"><defs><marker id=\"u8a2\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10 Z\"/></marker></defs><rect class=\"d-gold\" x=\"20\" y=\"8\" width=\"300\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"28\" text-anchor=\"middle\">survey</text><text class=\"s\" x=\"170\" y=\"45\" text-anchor=\"middle\">12 rows × 6 columns</text><path class=\"d-ink\" d=\"M170 56 L170 88\" stroke-width=\"2\" marker-end=\"url(#u8a2)\"/><text x=\"186\" y=\"77\" text-anchor=\"start\">|&gt;</text><text class=\"s\" x=\"206\" y=\"77\" text-anchor=\"start\">then</text><rect class=\"d-lup\" x=\"20\" y=\"92\" width=\"300\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"112\" text-anchor=\"middle\">filter(group == \"B\")</text><text class=\"s\" x=\"170\" y=\"129\" text-anchor=\"middle\">6 rows × 6 columns</text><path class=\"d-ink\" d=\"M170 140 L170 172\" stroke-width=\"2\" marker-end=\"url(#u8a2)\"/><text x=\"186\" y=\"161\" text-anchor=\"start\">|&gt;</text><text class=\"s\" x=\"206\" y=\"161\" text-anchor=\"start\">then</text><rect class=\"d-lup\" x=\"20\" y=\"176\" width=\"300\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"196\" text-anchor=\"middle\">select(id, hours, score)</text><text class=\"s\" x=\"170\" y=\"213\" text-anchor=\"middle\">6 rows × 3 columns</text><path class=\"d-ink\" d=\"M170 224 L170 256\" stroke-width=\"2\" marker-end=\"url(#u8a2)\"/><text x=\"186\" y=\"245\" text-anchor=\"start\">|&gt;</text><text class=\"s\" x=\"206\" y=\"245\" text-anchor=\"start\">then</text><rect class=\"d-lup\" x=\"20\" y=\"260\" width=\"300\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"280\" text-anchor=\"middle\">arrange(desc(score))</text><text class=\"s\" x=\"170\" y=\"297\" text-anchor=\"middle\">same 6 rows, highest first</text><text class=\"s\" x=\"170\" y=\"348\" text-anchor=\"middle\">Each |&gt; hands the result on as the first</text><text class=\"s\" x=\"170\" y=\"364\" text-anchor=\"middle\">argument of the next function.</text></svg>",
              alt:"Four boxes stacked vertically, joined by arrows labeled |> then. First: survey (12 rows by 6 columns). Second: filter(group == \"B\") (6 rows by 6 columns). Third: select(id, hours, score) (6 rows by 3 columns). Fourth: arrange(desc(score)) (same 6 rows, highest first).",
              cap:"A pipeline: each step’s result becomes the first argument of the next step."
            },
            "**One rule trips people up.** The right side of `|>` must be a function **call**, with parentheses, even when nothing goes inside them:",
            {code:"x <- c(4, 9, 16)\nx |> sum", lang:"r", label:"Base R · works on a phone (Data Lab)"},
            {ex:"Error (couldn’t read the code): The pipe operator requires a function call as RHS", label:"What the Data Lab shows", mono:true},
            "RHS means “right-hand side”. R can’t even read the code, so nothing runs. Write `x |> sum()`.",
            {h:"Your turn 2 · works on a phone · about 8 minutes"},
            "In the R scratchpad, keep the `survey <- read.csv(…)` lines at the top and delete everything under them. Then type this pipeline and run it. You may leave out the two spaces at the start of the second and third lines; R doesn’t need them.",
            {code:"survey |>\n  subset(answer == \"Yes\", select = c(id, hours, score)) |>\n  transform(hours_year = hours * 52)", lang:"r", label:"Type this"},
            {
              ex:"   id hours score hours_year\n1   1     3    61        156\n2   2     5    70        260\n4   4     6    78        312\n7   7     7    83        364\n10 10     8    88        416\n12 12     6    75        312",
              label:"Expected output",
              mono:true
            },
            "Read it with “then”: take survey, then keep the Yes answers and three columns, then add hours per year (Lesson 2). Each line ends with `|>`, which tells R that more is coming. Then delete the `()` after a function name, run it, and read the error. The answer to the question “why did R stop?” is at the start of the next section."
          ]
        },
        {
          h:"Pipelines in base R",
          body:[
            "**Answer to Your turn 2.** Without parentheses, the right side is a name, not a call, so R stops before running anything: `The pipe operator requires a function call as RHS`. Put the `()` back.",
            "Base R functions that take a data frame first chain well: `subset()`, `transform()`, `head()`, `nrow()`. Here are three short pipelines and what they give:",
            {
              code:"survey |> subset(group == \"B\") |> nrow()\nsurvey$answer |> table() |> sort(decreasing = TRUE)\nsurvey |> subset(group == \"B\", select = c(id, hours, score)) |> head(3)",
              lang:"r",
              label:"Base R · works on a phone (Data Lab)"
            },
            {ex:"[1] 6\n\n   Yes     No Unsure \n     6      4      2 \n  id hours score\n3  3     2    55\n4  4     6    78\n6  6     1    49", label:"Output", mono:true},
            "Notice `sort(decreasing = TRUE)`. The pipe fills in the first argument (the table), and you add the rest inside the parentheses as usual.",
            "Sorting rows is the awkward step in base R. `survey[order(survey$score), ]` needs the table’s **name** twice, inside and outside the brackets, so it doesn’t fit in the middle of a pipeline. Store the result of the pipeline, then sort it:",
            {
              code:"yes <- survey |>\n  subset(answer == \"Yes\", select = c(id, hours, score)) |>\n  transform(hours_year = hours * 52)\nyes[order(-yes$hours_year), ]",
              lang:"r",
              label:"Base R · works on a phone (Data Lab)"
            },
            {
              ex:"   id hours score hours_year\n10 10     8    88        416\n7   7     7    83        364\n4   4     6    78        312\n12 12     6    75        312\n2   2     5    70        260\n1   1     3    61        156",
              label:"Output",
              mono:true
            },
            "This is one reason people like dplyr: `arrange()` fits in a pipeline like every other step.",
            {h:"Your turn 3 · works on a phone · about 8 minutes"},
            "In the R scratchpad, keep the `survey <- read.csv(…)` lines at the top and delete everything under them. Write **one** pipeline that keeps group A with `id`, `hours` and `score`, then adds a column `per_hour`, the score divided by the hours, rounded to 1 decimal. Use `subset()`, then `transform()`.",
            {
              ex:"   id hours score per_hour\n1   1     3    61     20.3\n2   2     5    70     14.0\n5   5     4    66     16.5\n7   7     7    83     11.9\n9   9     3    60     20.0\n11 11     2    52     26.0",
              label:"Expected output",
              mono:true
            },
            "The answer code is at the start of the next section."
          ]
        },
        {
          h:"When the data isn’t the first argument",
          body:[
            "**Answer to Your turn 3.** `survey |> subset(group == \"A\", select = c(id, hours, score)) |> transform(per_hour = round(score / hours, 1))`.",
            "Some functions want the data somewhere else. `lm()` (Unit 8) takes a formula first and the data later, in `data =`. For these, the pipe has a **placeholder**, the underscore `_`. It marks where the left side should go:",
            {code:"survey |> lm(score ~ hours, data = _) |> coef() |> round(3)", lang:"r", label:"Base R · works on a phone (Data Lab)"},
            {ex:"(Intercept)       hours \n     42.953       5.646 ", label:"Output", mono:true},
            "Take survey, then fit the straight line with survey as its data, then take the coefficients, then round them. The slope says the score goes up about 5.6 points for each extra hour of study (in these 12 people). The `_` has two rules: it needs R 4.2.0 or later, and it must be given to a **named** argument such as `data = _`. `survey |> nrow(_)` stops with `pipe placeholder can only be used as a named argument`. For `nrow()` you don’t need it anyway: `survey |> nrow()`."
          ]
        },
        {
          h:"Two pipes: |> and %>%",
          body:[
            "Before R had its own pipe, the **magrittr** package (2014) brought in `%>%`. It loads with the tidyverse, so you will see it in older books, courses and answers online. For everyday chains the two pipes do the same job. The differences:",
            {
              table:[
                ["", "`|>` (built in)", "`%>%` (magrittr)"],
                ["Needs a package?", "No: R 4.1.0 or later", "Yes: magrittr, which loads with the tidyverse"],
                ["Parentheses on the right", "Always: `x |> sum()`", "Optional: a bare name, `x %>% sum`, also works"],
                ["Placeholder", "`_`, only as a named argument", "`.`, almost anywhere"],
                ["In the Data Lab", "Works", "Doesn’t work: no magrittr"]
              ]
            },
            "With `%>%`, the `lm()` example uses a dot as the placeholder:",
            {code:"library(tidyverse)\nsurvey %>% lm(score ~ hours, data = .)", lang:"r", label:"R with the tidyverse · needs a computer"},
            "On a computer with the tidyverse loaded, this fits the same line as the `|>` version. The Data Lab has no magrittr, so it stops at the pipe itself, before it reaches the dot: `Error: could not find function \"%>%\"`. If you see that error on a computer, run `library(tidyverse)` first.",
            "*R for Data Science* (2nd edition) uses `|>` for new code, because it is always there and simpler. This unit does the same. Recognize `%>%` when you meet it. Mixing both in one script works, but choose one.",
            {
              tip:"In RStudio, [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:M]] ([[kbd:Cmd]] + [[kbd:Shift]] + [[kbd:M]] on a Mac) types a pipe. It types `%>%` unless you turn on **Use native pipe operator, |>** in **Tools → Global Options → Code**."
            },
            {h:"Pipelines people can read"},
            {
              list:[
                "Put a space before `|>` and make it the **last thing on the line**. Start each step on a new line.",
                "Indent every step after the first by two spaces (optional in the Data Lab, but it helps people read).",
                "Keep a pipeline to one job. If it grows past about 10 lines, stop at a sensible point and store that result under a good name.",
                "To find a mistake, run the pipeline one step at a time: delete the last step, run, look, then add it back."
              ]
            },
            {
              key:"A pipeline is a recipe written in the order you do it. `x |> f(y)` means `f(x, y)`. If you can read it aloud with “then” between the steps and it makes sense, it is probably well written."
            }
          ]
        }
      ],
      try:[
        {
          id:"t3u8-l2-x3",
          type:"order",
          q:"Put the steps in order to make a pipeline that gives exactly the same result as `arrange(select(filter(survey, answer == \"Yes\"), id, score), desc(score))`.",
          items:[
            {t:"`survey |>`", why:"Nested code is read from the inside out, and the innermost thing is the data."},
            {t:"`filter(answer == \"Yes\") |>`", why:"filter() is the innermost function, so it runs first."},
            {t:"`select(id, score) |>`", why:"select() wraps the filter() result, so it runs second."},
            {t:"`arrange(desc(score))`", why:"arrange() is outermost: it runs last, and needs no pipe after it."}
          ],
          after:0
        },
        {
          id:"t3u8-l7-x1",
          type:"number",
          q:"`x <- c(3, 5, 10)`. What does `x |> sum() |> sqrt()` give? Round to 2 decimal places.",
          answer:4.24,
          tol:0.006,
          unit:"",
          why:"Read it with “then”: take x, then sum it (3 + 5 + 10 = 18), then take the square root: √18 ≈ **4.24**. The pipe runs the steps from left to right.",
          wrongs:[
            {v:7.13, tol:0.01, why:"That is `sum(sqrt(x))`, the steps in the other order: √3 + √5 + √10 ≈ 1.73 + 2.24 + 3.16. Here `sum()` comes first."},
            {v:18, tol:0, why:"18 is the sum. The pipe then passes it on to `sqrt()`."}
          ],
          after:1
        },
        {
          id:"t3u8-l7-x2",
          type:"mcq",
          q:"Which pipeline means exactly the same as `nrow(subset(survey, group == \"B\"))`?",
          options:[
            {
              t:"`survey |> subset(group == \"B\") |> nrow()`",
              ok:true,
              why:"Right. The innermost thing, `survey`, comes first. Then the inner function, `subset()`, then the outer one, `nrow()`."
            },
            {
              t:"`nrow() |> subset(group == \"B\") |> survey`",
              why:"That is backwards: the data comes first, and the right side of `|>` must be a call. `survey` on its own is not a call."
            },
            {
              t:"`survey |> nrow() |> subset(group == \"B\")`",
              why:"That counts all the rows first (12), then tries to pick rows from a single number. The order of the steps matters."
            },
            {t:"`subset(survey |> nrow(), group == \"B\")`", why:"This passes the number 12 into `subset()` as its data, so it fails. The steps are in the wrong order."}
          ],
          after:1
        },
        {
          id:"t3u8-l2-x7",
          type:"explain",
          q:"Explain what the native pipe `|>` does, using `survey |> filter(group == \"B\") |> select(id, score)` as the example, and why it is easier to read than nesting the calls.",
          model:"R rewrites `x |> f(y)` as `f(x, y)`. The value on the left becomes the first argument of the function on the right. So the example means `select(filter(survey, group == \"B\"), id, score)`. When functions are nested, you read from the middle outwards. Each function’s arguments end up far from its name. With the pipe, the steps are written in the order they happen. You can read `|>` aloud as “then”: take survey, then keep group B, then keep id and score. It chains neatly because tidyverse verbs take the data first.",
          points:[
            "Says the left side becomes the first argument of the next function",
            "Rewrites the example as nested calls",
            "Says the pipe lists steps in the order they happen (“then”)",
            "Mentions that it works because tidyverse functions take the data first"
          ],
          after:1
        },
        {
          id:"t3u8-l2-x6",
          type:"spot",
          q:"Fatima’s pipeline (R with the tidyverse) should add hours per day and show the five highest. Tap the parts that are errors.",
          ask:"is an error",
          mono:true,
          parts:[
            "survey |> ",
            {
              t:"mutate(hours_day = hours_year / 365, hours_year = hours * 52)",
              flag:true,
              why:"hours_day uses hours_year before it has been created. Inside mutate(), columns are made left to right: put hours_year first."
            },
            " |> ",
            {t:"arrange(desc(hours_day))", flag:false, why:"Correct: sorts largest first."},
            " |> ",
            {t:"head", flag:true, why:"The native pipe needs a function call: `head()`, or `head(5)`. A bare `head` is an error with |>."}
          ],
          after:2
        },
        {
          id:"t3u8-l2-x4",
          type:"sort",
          q:"Which pipe does each statement describe? (Some are true of both.)",
          buckets:["Only |>", "Only %>%", "Both"],
          items:[
            {t:"Works in R 4.1+ without loading any package", b:0, why:"`|>` is part of base R; `%>%` needs magrittr (loaded with the tidyverse)."},
            {
              t:"A bare function name without parentheses, as in `x %>% sum`, is allowed",
              b:1,
              why:"magrittr accepts a bare function name. The built-in pipe requires a call: `x |> sum()`."
            },
            {t:"Uses `.` as the placeholder", b:1, why:"magrittr’s placeholder is a dot; the built-in pipe’s is `_`."},
            {t:"Uses `_`, which must be a named argument", b:0, why:"Since R 4.2.0, `|>` accepts `_` as in `data = _`."},
            {t:"Passes the left side as the first argument", b:2, why:"That’s the main job of both pipes."},
            {t:"Works in the Data Lab", b:0, why:"The lab is base R, so `|>` works there; magrittr isn’t available."}
          ],
          after:4
        }
      ],
      apply:{
        intro:"Task 1 **works on a phone**. Task 2 **needs a computer** and is optional.",
        tasks:[
          {
            t:"From nested code to pipelines (works on a phone, about 15 minutes)",
            how:[
              "In the R scratchpad, under the `survey` lines, type these three nested lines and run them: `round(sd(survey$score), 1)`, `nrow(subset(survey, hours >= 5))` and `head(subset(survey, answer == \"No\", select = c(id, score)), 2)`.",
              "Rewrite each one as a pipeline with `|>`, run it, and check that it gives the same answer: `[1] 12.4`, `[1] 6`, and the two rows for ids 3 and 6.",
              "Read each pipeline aloud with “then” between the steps."
            ],
            write:"My three pipelines… What each gave…"
          },
          {
            t:"A tidyverse pipeline (needs a computer, about 15 minutes)",
            how:[
              "In RStudio, load the tidyverse and make `survey` as in Lesson 1’s Apply task 3.",
              "Write one pipeline: start from `survey`, keep the people who answered Yes, add `hours_year = hours * 52` with `mutate()`, keep `id`, `hours_year` and `score`, and sort by `hours_year`, largest first.",
              "Check: the first row is id 10 with 416 hours a year, and there are 6 rows.",
              "Run it again one step at a time, deleting the last step each time, and look at each result."
            ]
          }
        ],
        proof:"Three nested lines rewritten as pipelines that give the same answers. On a computer, also a tidyverse pipeline with id 10 at the top."
      }
    },
    {
      id:"t3u8-l3",
      title:"Groups and counts: group_by(), summarize() and count()",
      minutes:85,
      hook:{
        q:"You want the mean score for each answer in the survey (Yes, No and Unsure). How many rows will the result have?",
        options:["1", "3", "6", "12"],
        answer:1,
        reveal:"**3**, one row per answer. The 12 people are split into three piles by their answer. Each pile is boiled down to one number, its mean score, and the three numbers are put together in a small new table. This lesson does that with dplyr’s `group_by()` and `summarize()`, counts with `count()`, and shows the base R twins."
      },
      goals:[
        "Boil a column down to one summary with `summarize()`, and do it for each group with `group_by()`",
        "Explain split–apply–combine, and always show the size of each group",
        "Use `.by`, `ungroup()` and a grouped `mutate()`, and do the same in base R with `aggregate()` and `ave()`",
        "Count categories with `count()` and `table()`, and turn counts into shares within each group with `prop.table(…, margin = 1)`",
        "Handle missing values in a summary and report how many values were used"
      ],
      read:[
        {book:"r4ds", where:"Chapter 3, “Data transformation”: Section 3.5 “Groups” and Section 3.6 “Case study: aggregates and sample size”"},
        {book:"dcss", where:"R for Social Scientists: “Data Wrangling with dplyr” (section “Split-apply-combine data analysis and the summarize() function”)"}
      ],
      learn:[
        {
          h:"summarize(): many rows into one",
          body:[
            {lead:"`summarize()` boils a whole column down to one number: a mean, a median, a count."},
            "**Time for this lesson:** about 20 minutes of reading and about 65 minutes of practice on a phone. The practice time covers the three Your turn tasks, the Try questions, the check questions and Apply task 1, which all **work on a phone**. Apply task 2 **needs a computer** and is optional, so it is not in this time (it takes about 15 minutes more).",
            {code:"survey |>\n  summarize(n = n(), mean_score = mean(score))", lang:"r", label:"R with the tidyverse · needs a computer"},
            {code:"# A tibble: 1 × 2\n      n mean_score\n  <int>      <dbl>\n1    12       67.4", lang:"txt", label:"What R prints"},
            "Each argument names a result and gives a summary function. **`n()`** counts the rows; it only works inside dplyr verbs. You can also use `median()`, `sd()`, `min()`, `max()` and the other functions from Unit 8.",
            "**A note on spelling.** This unit writes **[[summarise-verb|summarize()]]** with a z. dplyr also has **`summarise()`** with an s: it is the same function under its British name. R’s own messages and the dplyr help pages use the s spelling, so you will see both.",
            "One summary of everyone is useful. Summaries become powerful when you make one for each group."
          ]
        },
        {
          h:"group_by() + summarize(): split, apply, combine",
          body:[
            "**[[group-by|group_by()]]** marks which group each row belongs to. On its own, it changes almost nothing you can see: a printed tibble only gains a line such as `# Groups:   group [2]`. But every verb after it works **group by group**:",
            {
              code:"survey |>\n  group_by(group) |>\n  summarize(\n    n = n(),\n    mean_score = mean(score),\n    sd_score = sd(score)\n  )",
              lang:"r",
              label:"R with the tidyverse · needs a computer"
            },
            {
              code:"# A tibble: 2 × 4\n  group     n mean_score sd_score\n  <chr> <int>      <dbl>    <dbl>\n1 A         6       65.3     10.6\n2 B         6       69.5     14.7",
              lang:"txt",
              label:"What R prints"
            },
            "This pattern is called **split–apply–combine**. Split the rows into groups. Apply a summary to each group. Combine the answers into a new table, one row per group. A spreadsheet [[pivot-table]] does the same, and so does `tapply()` from Unit 8.",
            {
              fig:"<svg viewBox=\"0 0 340 380\"><defs><marker id=\"u8a3\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10 Z\"/></marker></defs><text x=\"170\" y=\"18\" text-anchor=\"middle\">1. Start: 12 rows, groups mixed</text><rect class=\"d-lup\" x=\"14\" y=\"28\" width=\"24\" height=\"34\" rx=\"3\" stroke-width=\"1\"/><text class=\"s\" x=\"26\" y=\"42\" text-anchor=\"middle\">A</text><text class=\"s\" x=\"26\" y=\"57\" text-anchor=\"middle\">61</text><rect class=\"d-lup\" x=\"40\" y=\"28\" width=\"24\" height=\"34\" rx=\"3\" stroke-width=\"1\"/><text class=\"s\" x=\"52\" y=\"42\" text-anchor=\"middle\">A</text><text class=\"s\" x=\"52\" y=\"57\" text-anchor=\"middle\">70</text><rect class=\"d-gold\" x=\"66\" y=\"28\" width=\"24\" height=\"34\" rx=\"3\" stroke-width=\"1\"/><text class=\"s\" x=\"78\" y=\"42\" text-anchor=\"middle\">B</text><text class=\"s\" x=\"78\" y=\"57\" text-anchor=\"middle\">55</text><rect class=\"d-gold\" x=\"92\" y=\"28\" width=\"24\" height=\"34\" rx=\"3\" stroke-width=\"1\"/><text class=\"s\" x=\"104\" y=\"42\" text-anchor=\"middle\">B</text><text class=\"s\" x=\"104\" y=\"57\" text-anchor=\"middle\">78</text><rect class=\"d-lup\" x=\"118\" y=\"28\" width=\"24\" height=\"34\" rx=\"3\" stroke-width=\"1\"/><text class=\"s\" x=\"130\" y=\"42\" text-anchor=\"middle\">A</text><text class=\"s\" x=\"130\" y=\"57\" text-anchor=\"middle\">66</text><rect class=\"d-gold\" x=\"144\" y=\"28\" width=\"24\" height=\"34\" rx=\"3\" stroke-width=\"1\"/><text class=\"s\" x=\"156\" y=\"42\" text-anchor=\"middle\">B</text><text class=\"s\" x=\"156\" y=\"57\" text-anchor=\"middle\">49</text><rect class=\"d-lup\" x=\"170\" y=\"28\" width=\"24\" height=\"34\" rx=\"3\" stroke-width=\"1\"/><text class=\"s\" x=\"182\" y=\"42\" text-anchor=\"middle\">A</text><text class=\"s\" x=\"182\" y=\"57\" text-anchor=\"middle\">83</text><rect class=\"d-gold\" x=\"196\" y=\"28\" width=\"24\" height=\"34\" rx=\"3\" stroke-width=\"1\"/><text class=\"s\" x=\"208\" y=\"42\" text-anchor=\"middle\">B</text><text class=\"s\" x=\"208\" y=\"57\" text-anchor=\"middle\">72</text><rect class=\"d-lup\" x=\"222\" y=\"28\" width=\"24\" height=\"34\" rx=\"3\" stroke-width=\"1\"/><text class=\"s\" x=\"234\" y=\"42\" text-anchor=\"middle\">A</text><text class=\"s\" x=\"234\" y=\"57\" text-anchor=\"middle\">60</text><rect class=\"d-gold\" x=\"248\" y=\"28\" width=\"24\" height=\"34\" rx=\"3\" stroke-width=\"1\"/><text class=\"s\" x=\"260\" y=\"42\" text-anchor=\"middle\">B</text><text class=\"s\" x=\"260\" y=\"57\" text-anchor=\"middle\">88</text><rect class=\"d-lup\" x=\"274\" y=\"28\" width=\"24\" height=\"34\" rx=\"3\" stroke-width=\"1\"/><text class=\"s\" x=\"286\" y=\"42\" text-anchor=\"middle\">A</text><text class=\"s\" x=\"286\" y=\"57\" text-anchor=\"middle\">52</text><rect class=\"d-gold\" x=\"300\" y=\"28\" width=\"24\" height=\"34\" rx=\"3\" stroke-width=\"1\"/><text class=\"s\" x=\"312\" y=\"42\" text-anchor=\"middle\">B</text><text class=\"s\" x=\"312\" y=\"57\" text-anchor=\"middle\">75</text><path class=\"d-ink\" d=\"M170 68 L170 92\" stroke-width=\"2\" marker-end=\"url(#u8a3)\"/><text class=\"s\" x=\"178\" y=\"84\" text-anchor=\"start\">group_by(group)</text><text x=\"170\" y=\"110\" text-anchor=\"middle\">2. Split into groups</text><rect class=\"d-lup\" x=\"14\" y=\"120\" width=\"23\" height=\"26\" rx=\"3\" stroke-width=\"1\"/><text class=\"s\" x=\"25.5\" y=\"138\" text-anchor=\"middle\">61</text><rect class=\"d-lup\" x=\"39\" y=\"120\" width=\"23\" height=\"26\" rx=\"3\" stroke-width=\"1\"/><text class=\"s\" x=\"50.5\" y=\"138\" text-anchor=\"middle\">70</text><rect class=\"d-lup\" x=\"64\" y=\"120\" width=\"23\" height=\"26\" rx=\"3\" stroke-width=\"1\"/><text class=\"s\" x=\"75.5\" y=\"138\" text-anchor=\"middle\">66</text><rect class=\"d-lup\" x=\"89\" y=\"120\" width=\"23\" height=\"26\" rx=\"3\" stroke-width=\"1\"/><text class=\"s\" x=\"100.5\" y=\"138\" text-anchor=\"middle\">83</text><rect class=\"d-lup\" x=\"114\" y=\"120\" width=\"23\" height=\"26\" rx=\"3\" stroke-width=\"1\"/><text class=\"s\" x=\"125.5\" y=\"138\" text-anchor=\"middle\">60</text><rect class=\"d-lup\" x=\"139\" y=\"120\" width=\"23\" height=\"26\" rx=\"3\" stroke-width=\"1\"/><text class=\"s\" x=\"150.5\" y=\"138\" text-anchor=\"middle\">52</text><text class=\"s\" x=\"88\" y=\"162\" text-anchor=\"middle\">group A</text><rect class=\"d-gold\" x=\"180\" y=\"120\" width=\"23\" height=\"26\" rx=\"3\" stroke-width=\"1\"/><text class=\"s\" x=\"191.5\" y=\"138\" text-anchor=\"middle\">55</text><rect class=\"d-gold\" x=\"205\" y=\"120\" width=\"23\" height=\"26\" rx=\"3\" stroke-width=\"1\"/><text class=\"s\" x=\"216.5\" y=\"138\" text-anchor=\"middle\">78</text><rect class=\"d-gold\" x=\"230\" y=\"120\" width=\"23\" height=\"26\" rx=\"3\" stroke-width=\"1\"/><text class=\"s\" x=\"241.5\" y=\"138\" text-anchor=\"middle\">49</text><rect class=\"d-gold\" x=\"255\" y=\"120\" width=\"23\" height=\"26\" rx=\"3\" stroke-width=\"1\"/><text class=\"s\" x=\"266.5\" y=\"138\" text-anchor=\"middle\">72</text><rect class=\"d-gold\" x=\"280\" y=\"120\" width=\"23\" height=\"26\" rx=\"3\" stroke-width=\"1\"/><text class=\"s\" x=\"291.5\" y=\"138\" text-anchor=\"middle\">88</text><rect class=\"d-gold\" x=\"305\" y=\"120\" width=\"23\" height=\"26\" rx=\"3\" stroke-width=\"1\"/><text class=\"s\" x=\"316.5\" y=\"138\" text-anchor=\"middle\">75</text><text class=\"s\" x=\"254\" y=\"162\" text-anchor=\"middle\">group B</text><path class=\"d-ink\" d=\"M88 168 L88 196\" stroke-width=\"2\" marker-end=\"url(#u8a3)\"/><path class=\"d-ink\" d=\"M254 168 L254 196\" stroke-width=\"2\" marker-end=\"url(#u8a3)\"/><text class=\"s\" x=\"170\" y=\"186\" text-anchor=\"middle\">mean(score)</text><text x=\"170\" y=\"214\" text-anchor=\"middle\">3. Apply a summary to each group</text><rect class=\"d-lup\" x=\"44\" y=\"222\" width=\"90\" height=\"28\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"89\" y=\"241\" text-anchor=\"middle\">65.3</text><rect class=\"d-gold\" x=\"210\" y=\"222\" width=\"90\" height=\"28\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"255\" y=\"241\" text-anchor=\"middle\">69.5</text><path class=\"d-ink\" d=\"M89 254 L150 284\" stroke-width=\"2\" marker-end=\"url(#u8a3)\"/><path class=\"d-ink\" d=\"M255 254 L192 284\" stroke-width=\"2\" marker-end=\"url(#u8a3)\"/><text x=\"170\" y=\"304\" text-anchor=\"middle\">4. Combine: one row per group</text><rect class=\"d-panel\" x=\"95\" y=\"312\" width=\"75\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"132.5\" y=\"327\" text-anchor=\"middle\">group</text><rect class=\"d-panel\" x=\"170\" y=\"312\" width=\"75\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"207.5\" y=\"327\" text-anchor=\"middle\">mean_score</text><rect class=\"d-panel\" x=\"95\" y=\"332\" width=\"75\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"132.5\" y=\"347\" text-anchor=\"middle\">A</text><rect class=\"d-panel\" x=\"170\" y=\"332\" width=\"75\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"207.5\" y=\"347\" text-anchor=\"middle\">65.3</text><rect class=\"d-panel\" x=\"95\" y=\"352\" width=\"75\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"132.5\" y=\"367\" text-anchor=\"middle\">B</text><rect class=\"d-panel\" x=\"170\" y=\"352\" width=\"75\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"207.5\" y=\"367\" text-anchor=\"middle\">69.5</text></svg>",
              alt:"Twelve scores in mixed groups A and B are split into group A (61, 70, 66, 83, 60, 52) and group B (55, 78, 49, 72, 88, 75). The mean of each is 65.3 and 69.5, combined into a two-row table of group and mean_score.",
              cap:"Split–apply–combine with group_by(group) and summarize(mean_score = mean(score))."
            },
            "Group B’s mean is 4 points higher, but look at the spread: the standard deviations (10.6 and 14.7) are much bigger than the difference. With 6 people per group, that difference could easily be chance (Unit 7). Always report the size `n` and a spread with a grouped mean. A group mean of 80 from 2 people tells you much less than one from 200.",
            "In base R, `aggregate()` (Unit 8) gives the same table. To summarize **several columns at once**, put them inside `cbind()` (“column bind”) on the left of `~`:",
            {code:"aggregate(cbind(score, hours) ~ group, data = survey, FUN = mean)", lang:"r", label:"Base R · works on a phone (Data Lab)"},
            {ex:"  group    score    hours\n1     A 65.33333 4.000000\n2     B 69.50000 4.666667", label:"Output", mono:true},
            {h:"Your turn 1 · works on a phone · about 8 minutes"},
            "In the R scratchpad, keep the `survey <- read.csv(…)` lines at the top and delete everything under them. Then write one `aggregate()` line that gives the mean **score, hours and age** for each **answer**. Add `table(survey$answer)` to see the group sizes.",
            {lab:"dl-scratch", t:"Open the R scratchpad, a blank page for your own R code (works on a phone). To come back, use your browser’s Back button."},
            "If your scratchpad is empty, copy the survey lines from Lesson 1 again. Here they are: tap **Copy** and paste them at the top of the box.",
            {
              code:"survey <- read.csv(text = \"id,group,age,hours,score,answer\n1,A,24,3,61,Yes\n2,A,31,5,70,Yes\n3,B,45,2,55,No\n4,B,29,6,78,Yes\n5,A,38,4,66,Unsure\n6,B,52,1,49,No\n7,A,27,7,83,Yes\n8,B,33,5,72,Unsure\n9,A,41,3,60,No\n10,B,36,8,88,Yes\n11,A,22,2,52,No\n12,B,30,6,75,Yes\")",
              lang:"r",
              label:"Copy this (the data, from Lesson 1)"
            },
            {
              ex:"  answer    score    hours  age\n1     No 54.00000 2.000000 40.0\n2 Unsure 69.00000 4.500000 35.5\n3    Yes 75.83333 5.833333 29.5\n\n    No Unsure    Yes \n     4      2      6 ",
              label:"Expected output",
              mono:true
            },
            "The Yes group studies more, scores higher and is younger. Notice that Unsure has only 2 people. The answer code is at the start of the next section."
          ]
        },
        {
          h:"Two grouping columns, .by and a grouped mutate()",
          body:[
            "**Answer to Your turn 1.** `aggregate(cbind(score, hours, age) ~ answer, data = survey, FUN = mean)`, then `table(survey$answer)`.",
            "Grouping by two columns gives one row for each **combination**: 2 groups × 3 answers = 6 rows. With two grouping columns, dplyr also prints a message:",
            {code:"survey |>\n  group_by(group, answer) |>\n  summarize(mean_score = mean(score))", lang:"r", label:"R with the tidyverse · needs a computer"},
            {
              code:"`summarise()` has regrouped the output.\nℹ Summaries were computed grouped by group and answer.\nℹ Output is grouped by group.\nℹ Use `summarise(.groups = \"drop_last\")` to silence this message.\nℹ Use `summarise(.by = c(group, answer))` for per-operation grouping\n  (`?dplyr::dplyr_by`) instead.",
              lang:"txt",
              label:"The message, roughly (dplyr 1.2 or later; the exact lines can differ)"
            },
            "The exact wording depends on your dplyr version, so look for three things: the s spelling, `summarise()`; the words **grouped by group**; and a hint about `.groups` or `.by`. It says the 6-row result is **still grouped by `group`**: `summarize()` removed only the last grouping column. Any later verb would still work within each group, which can surprise you. Older versions (dplyr 1.1 and earlier) say it in one line: “`summarise()` has grouped output by 'group'.” Two ways to avoid leftover groups:",
            {
              list:[
                "Add `|> ungroup()` when you are done with groups.",
                "Skip `group_by()` and use the **`.by`** argument for a one-off grouping: `summarize(survey, mean_score = mean(score), .by = c(group, answer))`. It never leaves groups behind."
              ]
            },
            "The base R version needs no message: `aggregate(score ~ group + answer, data = survey, FUN = mean)` gives the same 6 rows. Read `+` in the formula as “and”.",
            "**Grouping works with `mutate()` too.** Then the summary is worked out per group, but every row is kept. This compares each person with their own group:",
            {code:"survey |>\n  group_by(group) |>\n  mutate(vs_group = score - mean(score)) |>\n  ungroup()", lang:"r", label:"R with the tidyverse · needs a computer"},
            "In base R, **`ave()`** does this job. `ave(values, groups)` gives each row the mean of **its own** group, one value per row:",
            {
              code:"survey$group_mean <- ave(survey$score, survey$group)\nsurvey$vs_group <- survey$score - survey$group_mean\nhead(survey[, c(\"id\", \"group\", \"score\", \"group_mean\", \"vs_group\")], 4)",
              lang:"r",
              label:"Base R · works on a phone (Data Lab)"
            },
            {code:"  id group score group_mean   vs_group\n1  1     A    61   65.33333  -4.333333\n2  2     A    70   65.33333   4.666667\n3  3     B    55   69.50000 -14.500000\n4  4     B    78   69.50000   8.500000", lang:"txt", label:"Output"},
            "Person 1 scored 4.3 points below group A’s mean; person 4 scored 8.5 above group B’s.",
            {h:"Your turn 2 · works on a phone · about 8 minutes"},
            "In the R scratchpad, keep the `survey <- read.csv(…)` lines at the top and delete everything under them. Then add a column `vs_answer`: each score minus the mean score of people with the **same answer**, rounded to 1 decimal. Show only the people who answered No, with `id`, `answer`, `score` and `vs_answer`.",
            {
              ex:"   id answer score vs_answer\n3   3     No    55         1\n6   6     No    49        -5\n9   9     No    60         6\n11 11     No    52        -2",
              label:"Expected output",
              mono:true
            },
            "The No group’s mean is 54 (Your turn 1), so person 9’s 60 is 6 above it. The answer code is at the start of the next section."
          ]
        },
        {
          h:"count(), and shares within groups",
          body:[
            "**Answer to Your turn 2.** `survey$vs_answer <- round(survey$score - ave(survey$score, survey$answer), 1)`, then `survey[survey$answer == \"No\", c(\"id\", \"answer\", \"score\", \"vs_answer\")]`.",
            "Counting is so common that dplyr has a shortcut. **[[count-verb|count(x)]]** means `group_by(x) |> summarize(n = n())`:",
            {
              code:"survey |> count(answer)\nsurvey |> count(answer, sort = TRUE)\nsurvey |> count(group, answer)",
              lang:"r",
              label:"R with the tidyverse · needs a computer"
            },
            "The first gives No 4, Unsure 2, Yes 6, in alphabetical order. `sort = TRUE` puts the biggest count first. Two columns count every combination (6 rows here). To turn counts into **shares**, divide by the total:",
            {code:"survey |>\n  count(answer) |>\n  mutate(share = n / sum(n))", lang:"r", label:"R with the tidyverse · needs a computer"},
            {
              code:"# A tibble: 3 × 3\n  answer     n share\n  <chr>  <int> <dbl>\n1 No         4 0.333\n2 Unsure     2 0.167\n3 Yes        6 0.5  ",
              lang:"txt",
              label:"What R prints"
            },
            "In base R, `table()` counts and `prop.table()` turns counts into shares (Unit 8). Two-way tables need one more decision: shares **of what?** The `margin` argument says which total to divide by:",
            {
              code:"tab <- table(survey$group, survey$answer)\ntab\nprop.table(tab, margin = 1)\nrowSums(prop.table(tab, margin = 1))",
              lang:"r",
              label:"Base R · works on a phone (Data Lab)"
            },
            {
              ex:"   \n    No Unsure Yes\n  A  2      1   3\n  B  2      1   3\n   \n           No    Unsure       Yes\n  A 0.3333333 0.1666667 0.5000000\n  B 0.3333333 0.1666667 0.5000000\nA B \n1 1 ",
              label:"Output",
              mono:true
            },
            {
              list:[
                "`margin = 1` divides each **row** by its row total: the share of each answer **within each group**. Half of group A said Yes (3 of 6).",
                "`margin = 2` divides each **column** by its column total: within each answer, the share from each group.",
                "No `margin` divides every cell by the **grand total**, 12. Then group A’s Yes is 3 ÷ 12 = 0.25, which is not “the share of group A”. Lesson 10 shows this mistake in AI-written code.",
                "`rowSums()` adds up each row. With `margin = 1`, every row must add up to 1: a quick check."
              ]
            },
            {h:"Your turn 3 · works on a phone · about 8 minutes"},
            "In the R scratchpad, keep the `survey <- read.csv(…)` lines at the top and delete everything under them. Make a two-way table with the **answers as rows** and the groups as columns. Then show, within each **group**, the share of each answer, rounded to 2 decimals. (Think: is a group a row or a column now?)",
            {
              ex:"        \n         A B\n  No     2 2\n  Unsure 1 1\n  Yes    3 3\n        \n            A    B\n  No     0.33 0.33\n  Unsure 0.17 0.17\n  Yes    0.50 0.50",
              label:"Expected output",
              mono:true
            },
            "Each **column** should add up to 1. The answer code is at the start of the next section."
          ]
        },
        {
          h:"Missing values and group sizes",
          body:[
            "**Answer to Your turn 3.** `tab <- table(survey$answer, survey$group)`, then `round(prop.table(tab, margin = 2), 2)`. The groups are now columns, so `margin = 2`.",
            "**Missing values** spread through summaries. If any score is `NA`, `mean(score)` is NA, because R won’t guess the missing number. `na.rm = TRUE` (Unit 8) uses the values you have:",
            {code:"x <- c(61, NA, 70)\nmean(x)\nmean(x, na.rm = TRUE)\nsum(!is.na(x))", lang:"r", label:"Base R · works on a phone (Data Lab)"},
            {ex:"[1] NA\n[1] 65.5\n[1] 2", label:"Output", mono:true},
            "`sum(!is.na(x))` counts the values that are **not** missing: 2 of 3. In dplyr, `n()` counts **rows**, including the row with a missing score. So in a grouped summary, add both: `n = n()` and `n_scored = sum(!is.na(score))`. Then readers can see what each mean rests on.",
            {
              table:[
                ["Job", "dplyr (computer)", "Base R (phone)"],
                ["Mean per group", "`group_by(g) |> summarize(m = mean(x))`", "`aggregate(x ~ g, data = d, FUN = mean)`"],
                ["Several columns", "`summarize(m1 = mean(x), m2 = mean(y))`", "`aggregate(cbind(x, y) ~ g, data = d, FUN = mean)`"],
                ["Each row vs its group", "`group_by(g) |> mutate(x - mean(x))`", "`d$x - ave(d$x, d$g)`"],
                ["Count each category", "`count(g)`", "`table(d$g)`"],
                ["Shares within groups", "`count(g, a) |> mutate(n / sum(n), .by = g)`", "`prop.table(table(d$g, d$a), margin = 1)`"]
              ]
            },
            {
              key:"Split–apply–combine: split the rows into groups, summarize each one, combine the answers. Always show how many rows (and how many non-missing values) each summary rests on. For shares in a two-way table, decide which total you divide by."
            }
          ]
        }
      ],
      try:[
        {
          id:"t3u8-l3-x1",
          type:"number",
          q:"Group B’s scores are 55, 78, 49, 72, 88 and 75. What is `mean_score` for B in `survey |> group_by(group) |> summarize(mean_score = mean(score))`?",
          answer:69.5,
          tol:0.05,
          unit:"points",
          why:"55 + 78 + 49 + 72 + 88 + 75 = 417, and 417 ÷ 6 = 69.5. group_by() makes summarize() compute this separately for each group.",
          wrongs:[
            {v:67.4, tol:0.1, why:"67.4 is the mean of all 12 people, as if group_by() were missing."},
            {v:73.5, tol:0.05, why:"73.5 is the median of group B (the middle of 72 and 75). The code asks for mean()."},
            {v:417, tol:0, why:"That’s the total. The mean divides by the 6 people."}
          ],
          after:1
        },
        {
          id:"t3u8-l3-x7",
          type:"explain",
          q:"Explain what `survey |> group_by(group) |> summarize(n = n(), mean_score = mean(score))` does, and why including `n = n()` is a good habit.",
          model:"`group_by()` marks which group each row belongs to. `summarize()` then works group by group. The rows are split into groups A and B. Each group’s rows are boiled down to a count and a mean. The answers are combined into a new table with one row per group: here 6 people with mean 65.3 in A and 6 with mean 69.5 in B. This is split–apply–combine, like a pivot table. `n = n()` shows how many rows each mean rests on, and small groups give the most extreme averages.",
          points:[
            "Says `group_by()` marks groups and later verbs work within them",
            "Describes split–apply–combine, giving one row per group",
            "Says `n()` counts the rows in each group",
            "Explains that small groups give less reliable, more extreme means"
          ],
          after:1
        },
        {
          id:"t3u8-l3-x3",
          type:"mcq",
          q:"Hana groups by `group` and `answer` (2 groups × 3 answers, every combination present) and summarizes the mean score. How many rows, and how is the result grouped?",
          options:[
            {
              t:"6 rows, still grouped by `group`",
              ok:true,
              why:"One row per combination (2 × 3 = 6). summarize() peels off the last grouping level (answer) and keeps the rest, which is what its message says. Use ungroup() or .groups to change that."
            },
            {t:"6 rows, no grouping left", why:"summarize() drops only the last grouping level by default; the result is still grouped by group."},
            {t:"2 rows, one per group", why:"With two grouping columns you get one row per combination of both."},
            {t:"12 rows, one per person", why:"That would be a grouped mutate(). summarize() collapses each group to one row."}
          ],
          after:2
        },
        {
          id:"t3u8-l3-x2",
          type:"match",
          q:"Match each question to the code that answers it.",
          pairs:[
            [
              "How many people gave each answer?",
              "`count(survey, answer)`",
              "count() is group_by() + summarize(n = n()) in one step."
            ],
            [
              "What’s the mean score of everyone?",
              "`summarize(survey, m = mean(score))`",
              "No grouping, so one row for the whole table."
            ],
            [
              "What’s the mean score in each group?",
              "`survey |> group_by(group) |> summarize(m = mean(score))`",
              "Grouping first gives one row per group."
            ],
            [
              "How far is each person from their group’s mean?",
              "`survey |> group_by(group) |> mutate(d = score - mean(score))`",
              "A grouped mutate() keeps every row and uses each group’s own mean."
            ]
          ],
          after:3
        },
        {
          id:"t3u8-l3-x8",
          type:"number",
          q:"`tab` is a two-way table. Group A: No 2, Unsure 1, Yes 5 (8 people). Group B: No 3, Unsure 0, Yes 1 (4 people). What does `prop.table(tab, margin = 1)` show for group B, Yes?",
          answer:0.25,
          tol:0.001,
          unit:"",
          why:"`margin = 1` divides each row by its own total. Group B’s row adds up to 4, and 1 said Yes: 1 ÷ 4 = **0.25**.",
          wrongs:[
            {v:0.083, tol:0.002, why:"That is 1 ÷ 12, the grand total. That is what `prop.table(tab)` with no margin gives."},
            {v:0.167, tol:0.002, why:"That is 1 ÷ 6, the Yes column’s total: `margin = 2`. `margin = 1` uses the row total."},
            {v:1, tol:0, why:"1 is the count. A share divides it by the group’s total, 4."}
          ],
          after:3
        },
        {
          id:"t3u8-l3-x4",
          type:"mcq",
          q:"Dmitri’s summary says the mean score is `NA`. He checks: one person’s score is missing. What’s the best next step?",
          options:[
            {
              t:"Use `na.rm = TRUE` and report how many values it uses",
              ok:true,
              why:"`mean(score, na.rm = TRUE)` averages the values you have; reporting the count (for example with `sum(!is.na(score))`) keeps readers informed that one value is missing."
            },
            {t:"Replace the missing score with 0 and recompute", why:"0 is a real score, not “unknown”. It would pull the mean down and misrepresent that person."},
            {t:"Delete the whole column", why:"That throws away 11 good scores to hide one missing one."},
            {t:"Nothing: an NA mean means the scores average to exactly zero", why:"NA means R can’t compute the answer because a value is unknown. It doesn’t mean zero."}
          ],
          after:4
        }
      ],
      apply:{
        intro:"Task 1 **works on a phone**. Task 2 **needs a computer** and is optional.",
        tasks:[
          {
            t:"Compare groups fairly (works on a phone, about 15 minutes)",
            how:[
              "In the R scratchpad, under the `survey` lines, run `aggregate(cbind(score, hours) ~ group, data = survey, FUN = mean)`, `aggregate(score ~ group, data = survey, FUN = sd)` and `table(survey$group)`.",
              "Run `round(prop.table(table(survey$group, survey$answer), margin = 1), 2)`.",
              "Write one or two sentences comparing groups A and B. Include the group sizes, the means **and** the spread, and the share who answered Yes in each group. Example: “Each group had 6 people. Group B’s mean score was 69.5 and group A’s was 65.3, but scores varied a lot in both groups (SD 14.7 and 10.6). Half of each group answered Yes.”"
            ],
            write:"My comparison, with group sizes, means, spread and shares…"
          },
          {
            t:"Do it with dplyr (needs a computer, about 15 minutes)",
            how:[
              "In RStudio, load the tidyverse and make `survey` as in Lesson 1’s Apply task 3.",
              "Run `survey |> group_by(group) |> summarize(n = n(), mean_score = mean(score), sd_score = sd(score), mean_hours = mean(hours))`.",
              "Run `survey |> count(group, answer) |> mutate(share = n / sum(n), .by = group)`. Check that the shares for each group add up to 1.",
              "Check both against your base R results from task 1."
            ]
          }
        ],
        proof:"A comparison of groups A and B that gives the group sizes, means, spread and shares, made with `aggregate()` and `prop.table(…, margin = 1)`."
      }
    },
    {
      id:"t3u8-l8",
      title:"Reshaping: wide and long tables",
      minutes:85,
      hook:{
        q:"A walking club’s table has the columns `name`, `week1`, `week2` and `week3` (km walked). You want a chart with the week along the x-axis. Which column holds the week?",
        options:["`week1`", "None yet: the weeks are hidden in the column names", "`name`", "All four columns"],
        answer:1,
        reveal:"**None yet.** “Week” is a variable, but in this table it is spread across three column **names**. Charts, groups and filters need a variable in **one column**. So you first reshape the table: one row per person per week, with a `week` column and a `km` column. This lesson shows how, in the tidyverse and in base R."
      },
      goals:[
        "Tell a wide table from a long one, and say which shape analysis tools want",
        "Make a table longer with `pivot_longer()` and wider with `pivot_wider()`",
        "Do the same in base R with `reshape()`, and say what each of its five arguments does",
        "Predict the number of rows after reshaping, and check it"
      ],
      read:[
        {book:"r4ds", where:"Chapter 5, “Data tidying”: Sections 5.2 “Tidy data”, 5.3 “Lengthening data” and 5.4 “Widening data”"},
        {book:"dcss", where:"R for Social Scientists: “Data Wrangling with tidyr” (sections on pivot_wider() and pivot_longer())"}
      ],
      learn:[
        {
          h:"The same numbers, two shapes",
          body:[
            {lead:"Reshaping moves numbers to different places in a table. It never changes a number."},
            "**Time for this lesson:** about 20 minutes of reading and about 65 minutes of practice on a phone. The practice time covers the three Your turn tasks, the Try questions, the check questions and Apply task 1, which all **work on a phone**. Apply task 2 **needs a computer** and is optional, so it is not in this time (it takes about 15 minutes more).",
            "Unit 2 showed that one table can come in two shapes ({{tidy-data-principles}}). A **[[wide-format|wide]]** table has one row per person and a column for each week. A **[[long-format|long]]** table has one row per person **per week**, with a `week` column and a `km` column.",
            {
              fig:"<svg viewBox=\"0 0 340 342\"><defs><marker id=\"u8a4\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10 Z\"/></marker></defs><text x=\"170\" y=\"16\" text-anchor=\"middle\">Wide: one row per person</text><rect class=\"d-panel\" x=\"30\" y=\"24\" width=\"70\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"65\" y=\"39\" text-anchor=\"middle\">name</text><rect class=\"d-panel\" x=\"100\" y=\"24\" width=\"70\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"135\" y=\"39\" text-anchor=\"middle\">week1</text><rect class=\"d-panel\" x=\"170\" y=\"24\" width=\"70\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"205\" y=\"39\" text-anchor=\"middle\">week2</text><rect class=\"d-panel\" x=\"240\" y=\"24\" width=\"70\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"275\" y=\"39\" text-anchor=\"middle\">week3</text><rect class=\"d-lup\" x=\"30\" y=\"44\" width=\"70\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"65\" y=\"59\" text-anchor=\"middle\">Amara</text><rect class=\"d-lup\" x=\"100\" y=\"44\" width=\"70\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"135\" y=\"59\" text-anchor=\"middle\">12</text><rect class=\"d-lup\" x=\"170\" y=\"44\" width=\"70\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"205\" y=\"59\" text-anchor=\"middle\">10</text><rect class=\"d-lup\" x=\"240\" y=\"44\" width=\"70\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"275\" y=\"59\" text-anchor=\"middle\">14</text><rect class=\"d-panel\" x=\"30\" y=\"64\" width=\"70\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"65\" y=\"79\" text-anchor=\"middle\">Kenji</text><rect class=\"d-panel\" x=\"100\" y=\"64\" width=\"70\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"135\" y=\"79\" text-anchor=\"middle\">8</text><rect class=\"d-panel\" x=\"170\" y=\"64\" width=\"70\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"205\" y=\"79\" text-anchor=\"middle\">11</text><rect class=\"d-panel\" x=\"240\" y=\"64\" width=\"70\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"275\" y=\"79\" text-anchor=\"middle\">9</text><rect class=\"d-panel\" x=\"30\" y=\"84\" width=\"70\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"65\" y=\"99\" text-anchor=\"middle\">Lucía</text><rect class=\"d-panel\" x=\"100\" y=\"84\" width=\"70\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"135\" y=\"99\" text-anchor=\"middle\">15</text><rect class=\"d-panel\" x=\"170\" y=\"84\" width=\"70\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"205\" y=\"99\" text-anchor=\"middle\">14</text><rect class=\"d-panel\" x=\"240\" y=\"84\" width=\"70\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"275\" y=\"99\" text-anchor=\"middle\">16</text><path class=\"d-ink\" d=\"M24 108 L24 150\" stroke-width=\"2\" marker-end=\"url(#u8a4)\"/><path class=\"d-ink\" d=\"M316 150 L316 108\" stroke-width=\"2\" marker-end=\"url(#u8a4)\"/><text class=\"s\" x=\"170\" y=\"124\" text-anchor=\"middle\">pivot_longer(): wide to long ↓</text><text class=\"s\" x=\"170\" y=\"142\" text-anchor=\"middle\">↑ pivot_wider(): long to wide</text><text x=\"170\" y=\"166\" text-anchor=\"middle\">Long: one row per person per week</text><rect class=\"d-panel\" x=\"65\" y=\"174\" width=\"70\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"100\" y=\"189\" text-anchor=\"middle\">name</text><rect class=\"d-panel\" x=\"135\" y=\"174\" width=\"70\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"170\" y=\"189\" text-anchor=\"middle\">week</text><rect class=\"d-panel\" x=\"205\" y=\"174\" width=\"70\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"240\" y=\"189\" text-anchor=\"middle\">km</text><rect class=\"d-lup\" x=\"65\" y=\"194\" width=\"70\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"100\" y=\"209\" text-anchor=\"middle\">Amara</text><rect class=\"d-lup\" x=\"135\" y=\"194\" width=\"70\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"170\" y=\"209\" text-anchor=\"middle\">week1</text><rect class=\"d-lup\" x=\"205\" y=\"194\" width=\"70\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"240\" y=\"209\" text-anchor=\"middle\">12</text><rect class=\"d-lup\" x=\"65\" y=\"214\" width=\"70\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"100\" y=\"229\" text-anchor=\"middle\">Amara</text><rect class=\"d-lup\" x=\"135\" y=\"214\" width=\"70\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"170\" y=\"229\" text-anchor=\"middle\">week2</text><rect class=\"d-lup\" x=\"205\" y=\"214\" width=\"70\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"240\" y=\"229\" text-anchor=\"middle\">10</text><rect class=\"d-lup\" x=\"65\" y=\"234\" width=\"70\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"100\" y=\"249\" text-anchor=\"middle\">Amara</text><rect class=\"d-lup\" x=\"135\" y=\"234\" width=\"70\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"170\" y=\"249\" text-anchor=\"middle\">week3</text><rect class=\"d-lup\" x=\"205\" y=\"234\" width=\"70\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"240\" y=\"249\" text-anchor=\"middle\">14</text><rect class=\"d-panel\" x=\"65\" y=\"254\" width=\"70\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"100\" y=\"269\" text-anchor=\"middle\">Kenji</text><rect class=\"d-panel\" x=\"135\" y=\"254\" width=\"70\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"170\" y=\"269\" text-anchor=\"middle\">week1</text><rect class=\"d-panel\" x=\"205\" y=\"254\" width=\"70\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"240\" y=\"269\" text-anchor=\"middle\">8</text><rect class=\"d-panel\" x=\"65\" y=\"274\" width=\"70\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"100\" y=\"289\" text-anchor=\"middle\">…</text><rect class=\"d-panel\" x=\"135\" y=\"274\" width=\"70\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"170\" y=\"289\" text-anchor=\"middle\">…</text><rect class=\"d-panel\" x=\"205\" y=\"274\" width=\"70\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"240\" y=\"289\" text-anchor=\"middle\">…</text><rect class=\"d-panel\" x=\"65\" y=\"294\" width=\"70\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"100\" y=\"309\" text-anchor=\"middle\">Lucía</text><rect class=\"d-panel\" x=\"135\" y=\"294\" width=\"70\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"170\" y=\"309\" text-anchor=\"middle\">week3</text><rect class=\"d-panel\" x=\"205\" y=\"294\" width=\"70\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"240\" y=\"309\" text-anchor=\"middle\">16</text><text class=\"s\" x=\"170\" y=\"332\" text-anchor=\"middle\">3 people × 3 weeks = 9 rows (… = rows not shown)</text></svg>",
              alt:"A wide table with columns name, week1, week2, week3 and rows Amara, Kenji, Lucía. pivot_longer turns it into a long table with columns name, week, km. Amara’s three values become three rows. pivot_wider goes back.",
              cap:"pivot_longer() stacks the week columns into rows; pivot_wider() spreads them back out."
            },
            "Wide is easy for people to read. Long is what dplyr and ggplot2 want, because “week” is a variable and belongs in its own column. Once the data are long, you can group by week, filter by week and put week on a chart’s x-axis.",
            "**Count before you reshape.** Every value in the stacked columns becomes its own row. So the long table has (rows of the wide table) × (number of stacked columns) rows: 3 people × 3 weeks = 9 rows.",
            {h:"Your turn 1 · works on a phone · about 5 minutes"},
            "In the R scratchpad, keep the `survey <- read.csv(…)` lines at the top and delete everything under them. Under them, paste the `walks` block below (tap **Copy**), then type the three lines under it and run.",
            {lab:"dl-scratch", t:"Open the R scratchpad, a blank page for your own R code (works on a phone). To come back, use your browser’s Back button."},
            "If your scratchpad is empty, copy the survey lines from Lesson 1 again. Here they are: tap **Copy** and paste them at the top of the box.",
            {
              code:"survey <- read.csv(text = \"id,group,age,hours,score,answer\n1,A,24,3,61,Yes\n2,A,31,5,70,Yes\n3,B,45,2,55,No\n4,B,29,6,78,Yes\n5,A,38,4,66,Unsure\n6,B,52,1,49,No\n7,A,27,7,83,Yes\n8,B,33,5,72,Unsure\n9,A,41,3,60,No\n10,B,36,8,88,Yes\n11,A,22,2,52,No\n12,B,30,6,75,Yes\")",
              lang:"r",
              label:"Copy this (the data, from Lesson 1)"
            },
            {
              code:"walks <- data.frame(\n  name  = c(\"Amara\", \"Kenji\", \"Lucía\"),\n  week1 = c(12, 8, 15),\n  week2 = c(10, 11, 14),\n  week3 = c(14, 9, 16)\n)",
              lang:"r",
              label:"Copy this (the data)"
            },
            {code:"walks\nnrow(walks)\nncol(walks)", lang:"r", label:"Type this"},
            {
              ex:"   name week1 week2 week3\n1 Amara    12    10    14\n2 Kenji     8    11     9\n3 Lucía    15    14    16\n[1] 3\n[1] 4",
              label:"Expected output",
              mono:true
            },
            "Keep the `walks` lines in the scratchpad for this lesson. Before the next section, predict: if the three week columns are stacked, how many rows and how many columns will the long table have? The answer is at the start of the next section."
          ]
        },
        {
          h:"pivot_longer(): wide to long",
          body:[
            "**Answer to Your turn 1.** 9 rows (3 people × 3 weeks) and 3 columns: `name`, `week` and `km`.",
            "The tidyr package’s **[[pivot-longer|pivot_longer()]]** makes a table longer. It needs three things:",
            {
              code:"walks |>\n  pivot_longer(\n    cols = week1:week3,\n    names_to = \"week\",\n    values_to = \"km\"\n  )",
              lang:"r",
              label:"R with the tidyverse · needs a computer"
            },
            {
              code:"# A tibble: 9 × 3\n  name  week     km\n  <chr> <chr> <dbl>\n1 Amara week1    12\n2 Amara week2    10\n3 Amara week3    14\n4 Kenji week1     8\n5 Kenji week2    11\n6 Kenji week3     9\n7 Lucía week1    15\n8 Lucía week2    14\n9 Lucía week3    16",
              lang:"txt",
              label:"What R prints"
            },
            {
              ol:[
                "`cols` says which columns to stack: here every column from `week1` to `week3`.",
                "`names_to` names the new column that holds the old column **names** (week1, week2, week3).",
                "`values_to` names the new column that holds the **values** (the km)."
              ]
            },
            "`cols` also accepts helpers that pick columns by their names: `starts_with(\"week\")` picks every column whose name starts with week. `name` isn’t stacked, so it is repeated: once for each week. Once the data are long, the verbs from Lessons 1 to 4 work as usual. `long |> summarize(total_km = sum(km), .by = name)` gives the total for each person: Amara 36, Kenji 28, Lucía 45."
          ]
        },
        {
          h:"reshape(): wide to long in base R",
          body:[
            "Base R has one function for both directions, **`reshape()`**. Its arguments are harder to remember, so here they are one by one:",
            {
              code:"long <- reshape(walks,\n  direction = \"long\",\n  varying = c(\"week1\", \"week2\", \"week3\"),\n  v.names = \"km\",\n  timevar = \"week\",\n  idvar = \"name\"\n)\nlong\nnrow(long)",
              lang:"r",
              label:"Base R · works on a phone (Data Lab)"
            },
            {
              ex:"         name week km\nAmara.1 Amara    1 12\nKenji.1 Kenji    1  8\nLucía.1 Lucía    1 15\nAmara.2 Amara    2 10\nKenji.2 Kenji    2 11\nLucía.2 Lucía    2 14\nAmara.3 Amara    3 14\nKenji.3 Kenji    3  9\nLucía.3 Lucía    3 16\n[1] 9",
              label:"Output",
              mono:true
            },
            {
              table:[
                ["Argument", "What it says", "Here"],
                ["`direction`", "Which way: \"long\" or \"wide\"", "\"long\""],
                ["`varying`", "The columns to stack", "week1, week2, week3"],
                ["`v.names`", "A name for the column of values", "\"km\""],
                ["`timevar`", "A name for the column that says which one", "\"week\""],
                ["`idvar`", "The column that says whose row it is", "\"name\""]
              ]
            },
            "The `pivot_longer()` words match: `varying` is like `cols`, `v.names` is like `values_to` and `timevar` is like `names_to`. Three differences from the tidyverse result:",
            {
              list:[
                "The `week` column holds the numbers 1, 2, 3 instead of the text week1, week2, week3. (You can choose other labels with `times = c(…)`.)",
                "The rows come week by week: all of week 1 first.",
                "The row names, such as `Amara.1`, join the person and the week. You can ignore them, or remove them with `rownames(long) <- NULL`."
              ]
            },
            {h:"Your turn 2 · works on a phone · about 8 minutes"},
            "Under the `walks` lines in the scratchpad, write the `reshape()` call yourself (from the table above, not by copying), store it as `long`, and check `nrow(long)`. Then find each person’s **total** km and the **mean** km for each **week** with `tapply()` (Unit 8).",
            {
              ex:"[1] 9\nAmara Kenji Lucía \n   36    28    45 \n       1        2        3 \n11.66667 11.66667 13.00000 ",
              label:"Expected output (after nrow, the two tapply lines)",
              mono:true
            },
            "Lucía walked the most. Week 3 had the highest mean. With the wide table, the totals would need adding three columns by hand. The answer code is at the start of the next section."
          ]
        },
        {
          h:"Back to wide: pivot_wider() and reshape()",
          body:[
            "**Answer to Your turn 2.** The `reshape()` call above, then `nrow(long)`, `tapply(long$km, long$name, sum)` and `tapply(long$km, long$week, mean)`.",
            "**[[pivot-wider|pivot_wider()]]** is the reverse. `names_from` says which column gives the new column names, and `values_from` which column fills the cells: `long |> pivot_wider(names_from = week, values_from = km)` rebuilds the wide table.",
            "A useful everyday case is turning counts into a cross-table, like a pivot table:",
            {
              code:"survey |>\n  count(group, answer) |>\n  pivot_wider(\n    names_from = answer,\n    values_from = n,\n    values_fill = 0\n  )",
              lang:"r",
              label:"R with the tidyverse · needs a computer"
            },
            {
              code:"# A tibble: 2 × 4\n  group    No Unsure   Yes\n  <chr> <int>  <int> <int>\n1 A         2      1     3\n2 B         2      1     3",
              lang:"txt",
              label:"What R prints"
            },
            "If a combination never happened (say nobody in group A answered Unsure), its cell would be `NA`. `values_fill = 0` fills those gaps with 0. That is right for **counts**, where “none found” means zero. It is wrong for **measurements**: a missing blood-pressure reading is unknown, not 0.",
            "In base R, `reshape()` goes back with `direction = \"wide\"`. It needs only `idvar` (whose row) and `timevar` (which column says where each value goes):",
            {code:"reshape(long, direction = \"wide\", idvar = \"name\", timevar = \"week\")", lang:"r", label:"Base R · works on a phone (Data Lab)"},
            {ex:"         name km.1 km.2 km.3\nAmara.1 Amara   12   10   14\nKenji.1 Kenji    8   11    9\nLucía.1 Lucía   15   14   16", label:"Output", mono:true},
            "The new column names join the value name and the week: `km.1`, `km.2`, `km.3`. For counts you don’t need `reshape()` at all: `table(survey$group, survey$answer)` already gives the wide cross-table (Lesson 4).",
            {h:"Your turn 3 · works on a phone · about 10 minutes"},
            "In the scratchpad, under your other lines, paste this small table of a shop chain’s monthly sales. Reshape it to long with `reshape()`, with a column `month` and a column `sales`. Use `times = c(\"jan\", \"feb\", \"mar\", \"apr\")` so the months keep their names. Predict the number of rows first. Then find the total sales of each shop and of each month with `tapply()`.",
            {
              code:"sales <- data.frame(\n  shop = c(\"North\", \"South\"),\n  jan = c(20, 35),\n  feb = c(25, 30),\n  mar = c(22, 41),\n  apr = c(30, 38)\n)",
              lang:"r",
              label:"Copy this (the data)"
            },
            {ex:"[1] 8\nNorth South \n   97   144 \napr feb jan mar \n 68  55  55  63 ", label:"Expected output (nrow, then the two totals)", mono:true},
            "`tapply()` lists text values in alphabetical order, so April comes first (Unit 8’s factors can change that). The answer code is at the start of the next section."
          ]
        },
        {
          h:"Check every reshape",
          body:[
            "**Answer to Your turn 3.**",
            {
              code:"long <- reshape(sales, direction = \"long\",\n  varying = c(\"jan\", \"feb\", \"mar\", \"apr\"),\n  v.names = \"sales\", timevar = \"month\",\n  times = c(\"jan\", \"feb\", \"mar\", \"apr\"), idvar = \"shop\")\nnrow(long)\ntapply(long$sales, long$shop, sum)\ntapply(long$sales, long$month, sum)",
              lang:"r",
              label:"Answer"
            },
            "2 shops × 4 months = 8 rows. North sold 20 + 25 + 22 + 30 = 97.",
            "Three checks catch almost every reshaping mistake:",
            {
              list:[
                "**Rows.** After going long: rows × stacked columns. After going wide: one row per id.",
                "**Totals.** The sum of the values is the same before and after: `sum(walks[, 2:4])` and `sum(long$km)` are both 109.",
                "**Gaps.** Going wide can create empty cells. Decide whether each one means zero or unknown."
              ]
            },
            {
              key:"Wide is for reading; long is for analysis and charts. `pivot_longer()` and `reshape(direction = \"long\")` stack columns into rows; `pivot_wider()` and `reshape(direction = \"wide\")` spread them out again. Reshaping never changes a value, so the row count and the total let you check it."
            }
          ]
        }
      ],
      try:[
        {
          id:"t3u8-l3-x6",
          type:"number",
          q:"A wide table records 5 bus routes (rows), with a `route` column and 7 columns of passenger counts, one per day of the week. After `pivot_longer()` on the 7 day columns, how many rows does it have?",
          answer:35,
          tol:0,
          unit:"rows",
          why:"Each route contributes one row per stacked column: 5 routes × 7 days = 35 rows (with columns route, day and passengers).",
          wrongs:[
            {v:12, tol:0, why:"That adds 5 + 7. Each of the 5 rows is repeated 7 times, so multiply."},
            {v:40, tol:0, why:"That counts 8 columns per route (including route itself). Only the 7 day columns are stacked."},
            {v:7, tol:0, why:"That’s the number of day columns. Each one becomes a row for every route."}
          ],
          after:1
        },
        {
          id:"t3u8-l8-x1",
          type:"match",
          q:"Match each `reshape()` argument to what it does in `reshape(walks, direction = \"long\", varying = c(\"week1\", \"week2\", \"week3\"), v.names = \"km\", timevar = \"week\", idvar = \"name\")`.",
          pairs:[
            ["`varying`", "The columns to stack into rows", "week1, week2 and week3 are stacked."],
            ["`v.names`", "The name of the new column of values", "The values go into a column called km."],
            ["`timevar`", "The name of the new column that says which week", "It holds 1, 2 and 3."],
            ["`idvar`", "The column that says whose row it is", "name is repeated, once per week."]
          ],
          after:2
        },
        {
          id:"t3u8-l8-x2",
          type:"number",
          q:"After reshaping `walks` to long, `tapply(long$km, long$week, mean)` gives the mean km for each week. In week 3, Amara walked 14 km, Kenji 9 and Lucía 16. What is the mean for week 3?",
          answer:13,
          tol:0.01,
          unit:"km",
          why:"(14 + 9 + 16) ÷ 3 = 39 ÷ 3 = **13** km. In the long table, the three week-3 rows form one group.",
          wrongs:[
            {v:39, tol:0, why:"39 is the total. `mean` divides it by the 3 people."},
            {v:12, tol:0.01, why:"12 is Amara’s mean over the three weeks. The question groups by week, not by person."}
          ],
          after:2
        },
        {
          id:"t3u8-l8-x3",
          type:"mcq",
          q:"A long table has 30 rows: 6 classrooms (`room`) × 5 days (`day`), with a `temp` column. How many rows does `reshape(long, direction = \"wide\", idvar = \"room\", timevar = \"day\")` give?",
          options:[
            {
              t:"6, one per classroom",
              ok:true,
              why:"Right. Going wide gives one row per id (`room`), with one temperature column per day: `temp.1` to `temp.5` or similar."
            },
            {t:"30, the same as before", why:"Going wide puts the five days side by side, so each classroom needs only one row."},
            {t:"5, one per day", why:"The days become columns. The rows come from `idvar`, the classrooms."},
            {t:"150, 30 × 5", why:"Reshaping never multiplies values. The 30 temperatures are rearranged into 6 rows × 5 columns."}
          ],
          after:3
        },
        {
          id:"t3u8-l3-x5",
          type:"sort",
          q:"Does each call make the table **longer** (more rows) or **wider** (more columns)?",
          buckets:["Longer", "Wider"],
          items:[
            {t:"`pivot_longer(walks, week1:week3, names_to = \"week\", values_to = \"km\")`", b:0, why:"Stacks 3 columns into rows: 3 rows become 9."},
            {t:"`pivot_wider(long, names_from = week, values_from = km)`", b:1, why:"Spreads the week values into columns: 9 rows become 3."},
            {t:"`count(survey, group, answer) |> pivot_wider(names_from = answer, values_from = n)`", b:1, why:"Each answer becomes a column: a cross-table."},
            {t:"`reshape(walks, direction = \"long\", …)`", b:0, why:"Base R’s reshape with direction = \"long\" stacks columns into rows."}
          ],
          after:3
        }
      ],
      apply:{
        intro:"Task 1 **works on a phone**. Task 2 **needs a computer** and is optional.",
        tasks:[
          {
            t:"Reshape a table from your life (works on a phone, about 15 minutes)",
            how:[
              "Write down a small wide table: 2 to 4 rows, with 3 or 4 columns of the same kind of measurement. Examples: weekly spending in three weeks, practice minutes on four days, bills for three months.",
              "Type it into the R scratchpad as a `data.frame()`, as in the `walks` and `sales` blocks.",
              "Predict the number of rows of the long table, then reshape it with `reshape()` and check `nrow()`.",
              "Find a total or a mean for each row of your wide table (each person, shop or bill) with `tapply()` on the long table. Check one of them by hand."
            ],
            write:"My wide table… My predicted and actual rows… The totals or means, and one check by hand…"
          },
          {
            t:"pivot_longer() and pivot_wider() (needs a computer, about 15 minutes)",
            how:[
              "In RStudio, run `library(tidyverse)` and paste the `walks` block from Your turn 1.",
              "Run `long <- walks |> pivot_longer(cols = week1:week3, names_to = \"week\", values_to = \"km\")` and print `long`. Check: 9 rows.",
              "Run `long |> summarize(total_km = sum(km), .by = name)`. Check: Amara 36, Kenji 28, Lucía 45.",
              "Run `long |> pivot_wider(names_from = week, values_from = km)` and check that you are back at the wide table."
            ]
          }
        ],
        proof:"A wide table of your own reshaped to long, with the row count predicted and checked, and a total or mean for each row."
      }
    },
    {
      id:"t3u8-l9",
      title:"Joining two tables with merge()",
      minutes:85,
      hook:{
        q:"A table `people` has 4 rows, one per person. A table `visits` has 7 rows, one per visit to a library, with the visitor’s id. You join them so each visit has the person’s name next to it. How many rows will the result have?",
        options:[
          "4, one per person",
          "7, one per visit",
          "11, the two tables added together",
          "It depends on which ids appear in both tables"
        ],
        answer:3,
        reveal:"**It depends.** A join pairs every row in one table with every **matching** row in the other. A person with three visits appears three times. A person with no visits, or a visit with no matching person, may vanish. So the number of rows can go up or down, and the only safe habit is to check it. This lesson shows how joins work in R, and how to check them."
      },
      goals:[
        "Explain what a key is, and why data often come in several tables",
        "Join two tables with `merge(x, y, by = …)`, and say which rows an inner join keeps",
        "Keep every row of the first table with `all.x = TRUE`, and read the `NA`s it adds",
        "Predict and check the number of rows after a join, and spot repeated keys that multiply rows",
        "Recognize dplyr’s `inner_join()` and `left_join()`"
      ],
      read:[
        {book:"r4ds", where:"Chapter 19, “Joins”: Sections 19.2 “Keys” and 19.3 “Basic joins”"}
      ],
      learn:[
        {
          h:"Two tables, one question",
          body:[
            {lead:"Information about one thing is often stored in more than one table. A join puts the matching rows side by side."},
            "**Time for this lesson:** about 20 minutes of reading and about 65 minutes of practice on a phone. The practice time covers the three Your turn tasks, the Try questions, the check questions and Apply task 1, which all **work on a phone**. Apply task 2 **needs a computer** and is optional, so it is not in this time (it takes about 15 minutes more).",
            "A library keeps one table of members and another of visits. Each member’s name and age are stored **once**, in `people`. Each visit is a row in `visits`, with the member’s `id` but not their name. That saves typing and avoids mistakes: if Amara’s age changes, you change one cell, not every visit.",
            "To answer “how long are Mei’s visits?”, you need both tables. A **[[join]]** combines them: it pairs each row of one table with the rows of the other that have the same value in a **key** column. Here `id` is the key. A key is a column that identifies whose row it is. In `people`, each id appears only once.",
            "You may know this idea from spreadsheets, where a lookup formula finds a value in another table. Unit 10 covers joins in SQL in full ({{sql-joins}}). This lesson does them in R.",
            {h:"Your turn 1 · works on a phone · about 6 minutes"},
            "In the R scratchpad, keep the `survey <- read.csv(…)` lines at the top and delete everything under them. Under them, paste the two blocks below (tap **Copy** on each). Then type the three lines under them and run.",
            {lab:"dl-scratch", t:"Open the R scratchpad, a blank page for your own R code (works on a phone). To come back, use your browser’s Back button."},
            "If your scratchpad is empty, copy the survey lines from Lesson 1 again. Here they are: tap **Copy** and paste them at the top of the box.",
            {
              code:"survey <- read.csv(text = \"id,group,age,hours,score,answer\n1,A,24,3,61,Yes\n2,A,31,5,70,Yes\n3,B,45,2,55,No\n4,B,29,6,78,Yes\n5,A,38,4,66,Unsure\n6,B,52,1,49,No\n7,A,27,7,83,Yes\n8,B,33,5,72,Unsure\n9,A,41,3,60,No\n10,B,36,8,88,Yes\n11,A,22,2,52,No\n12,B,30,6,75,Yes\")",
              lang:"r",
              label:"Copy this (the data, from Lesson 1)"
            },
            {
              code:"people <- data.frame(\n  id = c(1, 2, 3, 4),\n  name = c(\"Amara\", \"Kenji\", \"Mei\", \"Tomas\"),\n  age = c(24, 31, 45, 29)\n)\nvisits <- data.frame(\n  id = c(1, 1, 2, 3, 3, 3, 5),\n  minutes = c(20, 35, 50, 15, 25, 40, 30)\n)",
              lang:"r",
              label:"Copy this (the data)"
            },
            {code:"nrow(people)\nnrow(visits)\ntable(visits$id)", lang:"r", label:"Type this"},
            {ex:"[1] 4\n[1] 7\n\n1 2 3 5 \n2 1 3 1 ", label:"Expected output", mono:true},
            "`table(visits$id)` shows how often each id appears: person 1 has 2 visits, person 2 has 1 and person 3 has 3. Person 4 has none. And there is a visit by id 5, who isn’t in `people`. Keep these lines for the rest of the lesson."
          ]
        },
        {
          h:"merge(): match rows by a key",
          body:[
            "Base R joins tables with **[[merge-r|merge()]]**. Give it the two tables and, in `by`, the name of the key column:",
            {code:"m <- merge(people, visits, by = \"id\")\nm\nnrow(m)", lang:"r", label:"Base R · works on a phone (Data Lab)"},
            {
              ex:"  id  name age minutes\n1  1 Amara  24      20\n2  1 Amara  24      35\n3  2 Kenji  31      50\n4  3   Mei  45      15\n5  3   Mei  45      25\n6  3   Mei  45      40\n[1] 6",
              label:"Output",
              mono:true
            },
            {
              fig:"<svg viewBox=\"0 0 340 470\"><defs><marker id=\"u8j1\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10 Z\"/></marker></defs><text x=\"75\" y=\"18\" text-anchor=\"middle\">people</text><text x=\"250\" y=\"18\" text-anchor=\"middle\">visits</text><rect class=\"d-panel\" x=\"15\" y=\"26\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"45\" y=\"41\" text-anchor=\"middle\">id</text><rect class=\"d-panel\" x=\"75\" y=\"26\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"105\" y=\"41\" text-anchor=\"middle\">name</text><rect class=\"d-lup\" x=\"15\" y=\"46\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"45\" y=\"61\" text-anchor=\"middle\">1</text><rect class=\"d-lup\" x=\"75\" y=\"46\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"105\" y=\"61\" text-anchor=\"middle\">Amara</text><rect class=\"d-gold\" x=\"15\" y=\"66\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"45\" y=\"81\" text-anchor=\"middle\">2</text><rect class=\"d-gold\" x=\"75\" y=\"66\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"105\" y=\"81\" text-anchor=\"middle\">Kenji</text><rect class=\"d-sage\" x=\"15\" y=\"86\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"45\" y=\"101\" text-anchor=\"middle\">3</text><rect class=\"d-sage\" x=\"75\" y=\"86\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"105\" y=\"101\" text-anchor=\"middle\">Mei</text><rect class=\"d-rose\" x=\"15\" y=\"106\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"45\" y=\"121\" text-anchor=\"middle\">4</text><rect class=\"d-rose\" x=\"75\" y=\"106\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"105\" y=\"121\" text-anchor=\"middle\">Tomas</text><rect class=\"d-panel\" x=\"190\" y=\"26\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"220\" y=\"41\" text-anchor=\"middle\">id</text><rect class=\"d-panel\" x=\"250\" y=\"26\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"280\" y=\"41\" text-anchor=\"middle\">minutes</text><rect class=\"d-lup\" x=\"190\" y=\"46\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"220\" y=\"61\" text-anchor=\"middle\">1</text><rect class=\"d-lup\" x=\"250\" y=\"46\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"280\" y=\"61\" text-anchor=\"middle\">20</text><rect class=\"d-lup\" x=\"190\" y=\"66\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"220\" y=\"81\" text-anchor=\"middle\">1</text><rect class=\"d-lup\" x=\"250\" y=\"66\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"280\" y=\"81\" text-anchor=\"middle\">35</text><rect class=\"d-gold\" x=\"190\" y=\"86\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"220\" y=\"101\" text-anchor=\"middle\">2</text><rect class=\"d-gold\" x=\"250\" y=\"86\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"280\" y=\"101\" text-anchor=\"middle\">50</text><rect class=\"d-sage\" x=\"190\" y=\"106\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"220\" y=\"121\" text-anchor=\"middle\">3</text><rect class=\"d-sage\" x=\"250\" y=\"106\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"280\" y=\"121\" text-anchor=\"middle\">15</text><rect class=\"d-sage\" x=\"190\" y=\"126\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"220\" y=\"141\" text-anchor=\"middle\">3</text><rect class=\"d-sage\" x=\"250\" y=\"126\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"280\" y=\"141\" text-anchor=\"middle\">25</text><rect class=\"d-sage\" x=\"190\" y=\"146\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"220\" y=\"161\" text-anchor=\"middle\">3</text><rect class=\"d-sage\" x=\"250\" y=\"146\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"280\" y=\"161\" text-anchor=\"middle\">40</text><rect class=\"d-rose\" x=\"190\" y=\"166\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"220\" y=\"181\" text-anchor=\"middle\">5</text><rect class=\"d-rose\" x=\"250\" y=\"166\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"280\" y=\"181\" text-anchor=\"middle\">30</text><text class=\"s\" x=\"75\" y=\"146\" text-anchor=\"middle\">id 4: no visits</text><text class=\"s\" x=\"250\" y=\"206\" text-anchor=\"middle\">id 5: no person</text><path class=\"d-ink\" d=\"M170 214 L170 244\" stroke-width=\"2\" marker-end=\"url(#u8j1)\"/><text class=\"s\" x=\"182\" y=\"226\">merge(people, visits,</text><text class=\"s\" x=\"182\" y=\"242\">by = \"id\")</text><rect class=\"d-panel\" x=\"80\" y=\"252\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"110\" y=\"267\" text-anchor=\"middle\">id</text><rect class=\"d-panel\" x=\"140\" y=\"252\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"170\" y=\"267\" text-anchor=\"middle\">name</text><rect class=\"d-panel\" x=\"200\" y=\"252\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"230\" y=\"267\" text-anchor=\"middle\">minutes</text><rect class=\"d-lup\" x=\"80\" y=\"272\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"110\" y=\"287\" text-anchor=\"middle\">1</text><rect class=\"d-lup\" x=\"140\" y=\"272\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"170\" y=\"287\" text-anchor=\"middle\">Amara</text><rect class=\"d-lup\" x=\"200\" y=\"272\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"230\" y=\"287\" text-anchor=\"middle\">20</text><rect class=\"d-lup\" x=\"80\" y=\"292\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"110\" y=\"307\" text-anchor=\"middle\">1</text><rect class=\"d-lup\" x=\"140\" y=\"292\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"170\" y=\"307\" text-anchor=\"middle\">Amara</text><rect class=\"d-lup\" x=\"200\" y=\"292\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"230\" y=\"307\" text-anchor=\"middle\">35</text><rect class=\"d-gold\" x=\"80\" y=\"312\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"110\" y=\"327\" text-anchor=\"middle\">2</text><rect class=\"d-gold\" x=\"140\" y=\"312\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"170\" y=\"327\" text-anchor=\"middle\">Kenji</text><rect class=\"d-gold\" x=\"200\" y=\"312\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"230\" y=\"327\" text-anchor=\"middle\">50</text><rect class=\"d-sage\" x=\"80\" y=\"332\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"110\" y=\"347\" text-anchor=\"middle\">3</text><rect class=\"d-sage\" x=\"140\" y=\"332\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"170\" y=\"347\" text-anchor=\"middle\">Mei</text><rect class=\"d-sage\" x=\"200\" y=\"332\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"230\" y=\"347\" text-anchor=\"middle\">15</text><rect class=\"d-sage\" x=\"80\" y=\"352\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"110\" y=\"367\" text-anchor=\"middle\">3</text><rect class=\"d-sage\" x=\"140\" y=\"352\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"170\" y=\"367\" text-anchor=\"middle\">Mei</text><rect class=\"d-sage\" x=\"200\" y=\"352\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"230\" y=\"367\" text-anchor=\"middle\">25</text><rect class=\"d-sage\" x=\"80\" y=\"372\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"110\" y=\"387\" text-anchor=\"middle\">3</text><rect class=\"d-sage\" x=\"140\" y=\"372\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"170\" y=\"387\" text-anchor=\"middle\">Mei</text><rect class=\"d-sage\" x=\"200\" y=\"372\" width=\"60\" height=\"20\" stroke-width=\"1\"/><text class=\"s\" x=\"230\" y=\"387\" text-anchor=\"middle\">40</text><text class=\"s\" x=\"170\" y=\"408\" text-anchor=\"middle\">6 rows: one for each matching visit.</text><text class=\"s\" x=\"170\" y=\"428\" text-anchor=\"middle\">Amara appears twice and Mei three times.</text><text class=\"s\" x=\"170\" y=\"448\" text-anchor=\"middle\">Tomas (id 4) and the visit for id 5 are left out.</text></svg>",
              alt:"Two small tables. people has ids 1 to 4: Amara, Kenji, Mei and Tomas. visits has ids 1, 1, 2, 3, 3, 3 and 5 with minutes. merge by id gives 6 rows: Amara twice, Kenji once and Mei three times, each with the person’s name and the visit’s minutes. Tomas, with no visits, and the visit for id 5, with no person, are left out.",
              cap:"An inner join keeps one row for each match. Rows without a match on the other side are left out."
            },
            {
              ol:[
                "R looks at each person’s `id` and finds every visit with the same `id`.",
                "Each match becomes one row, with the columns of both tables. Amara has two visits, so she appears twice; Mei appears three times.",
                "Tomas (id 4) has no visits, so he isn’t in the result. The visit by id 5 has no person, so it isn’t either.",
                "The key column `id` appears once, at the left."
              ]
            },
            "Keeping only the rows that match on both sides is called an **[[inner-join|inner join]]**. It is what `merge()` does unless you ask for something else. Notice that the result has 6 rows, neither 4 nor 7.",
            {h:"Your turn 2 · works on a phone · about 8 minutes"},
            "In the scratchpad, under your other lines, paste this small table of staff and their work shifts. Join the two tables by `id`, store the result as `m`, print it, and print `nrow(m)`.",
            {
              code:"staff <- data.frame(\n  id = c(1, 2, 3),\n  name = c(\"Hana\", \"Sione\", \"Priya\")\n)\nshifts <- data.frame(\n  id = c(1, 1, 3, 3, 3),\n  hours = c(4, 6, 8, 5, 3)\n)",
              lang:"r",
              label:"Copy this (the data)"
            },
            {ex:"  id  name hours\n1  1  Hana     4\n2  1  Hana     6\n3  3 Priya     8\n4  3 Priya     5\n5  3 Priya     3\n[1] 5", label:"Expected output", mono:true},
            "Before you look at the output, ask yourself: who will be missing? The answer is at the start of the next section."
          ]
        },
        {
          h:"Keep everyone: all.x = TRUE",
          body:[
            "**Answer to Your turn 2.** `m <- merge(staff, shifts, by = \"id\")`, `m`, `nrow(m)`. Sione (id 2) has no shifts, so the inner join leaves him out.",
            "Often you want **everyone** from the first table, with or without a match. Add **`all.x = TRUE`**. The x means the first table you give:",
            {code:"merge(people, visits, by = \"id\", all.x = TRUE)", lang:"r", label:"Base R · works on a phone (Data Lab)"},
            {
              ex:"  id  name age minutes\n1  1 Amara  24      20\n2  1 Amara  24      35\n3  2 Kenji  31      50\n4  3   Mei  45      15\n5  3   Mei  45      25\n6  3   Mei  45      40\n7  4 Tomas  29      NA",
              label:"Output",
              mono:true
            },
            "Tomas is back, with `NA` in `minutes`: there is no visit to take a value from. This is called a **[[left-join|left join]]** (the first table is on the left). `all = TRUE` keeps unmatched rows from **both** tables: it would also add the visit for id 5, with `NA` for name and age.",
            {
              table:[
                ["You want", "merge()", "dplyr (computer)"],
                ["Only rows that match on both sides", "`merge(x, y, by = \"id\")`", "`inner_join(x, y, by = join_by(id))`"],
                ["Every row of x, matched or not", "`merge(x, y, by = \"id\", all.x = TRUE)`", "`left_join(x, y, by = join_by(id))`"],
                ["Every row of both tables", "`merge(x, y, by = \"id\", all = TRUE)`", "`full_join(x, y, by = join_by(id))`"]
              ]
            },
            "In dplyr, `join_by(id)` names the key, and the table piped in is the left one: `people |> left_join(visits, by = join_by(id))`. The rows are the same as with `merge()`; only the order and the printing can differ.",
            "If the key has different names in the two tables, say so: `merge(people, clubs, by.x = \"id\", by.y = \"person\")` matches `id` in the first with `person` in the second.",
            {h:"Your turn 3 · works on a phone · about 8 minutes"},
            "In the scratchpad, join `staff` and `shifts` again, keeping every member of staff. Then do something more useful: first add up each person’s hours with `aggregate()` (Lesson 4), store it as `tot`, and join **that** to `staff`, keeping everyone.",
            {
              ex:"  id  name hours\n1  1  Hana     4\n2  1  Hana     6\n3  2 Sione    NA\n4  3 Priya     8\n5  3 Priya     5\n6  3 Priya     3\n  id  name hours\n1  1  Hana    10\n2  2 Sione    NA\n3  3 Priya    16",
              label:"Expected output",
              mono:true
            },
            "The second table has one row per person: summarizing **before** the join keeps it that way. The answer code is at the start of the next section."
          ]
        },
        {
          h:"When rows multiply",
          body:[
            "**Answer to Your turn 3.** `merge(staff, shifts, by = \"id\", all.x = TRUE)`. Then `tot <- aggregate(hours ~ id, data = shifts, FUN = sum)` and `merge(staff, tot, by = \"id\", all.x = TRUE)`.",
            "A join gives one row **per match**. When a key appears several times on one side, the other side’s values are copied onto each of those rows. That is fine for listing visits. It is a trap for summaries:",
            {code:"m <- merge(people, visits, by = \"id\")\nmean(m$age)\nmean(people$age)", lang:"r", label:"Base R · works on a phone (Data Lab)"},
            {ex:"[1] 35.66667\n[1] 32.25", label:"Output", mono:true},
            "The “mean age” from the joined table is wrong for people. It counts Amara’s age twice and Mei’s three times, and it leaves out Tomas. The true mean age of the four people is 32.25. No error, no warning: just a wrong number. Lesson 10 calls this a **silent failure**.",
            "Three habits protect you:",
            {
              ol:[
                "**Count rows before and after** every join, with `nrow()`. Ask whether the new number makes sense.",
                "**Check the key for repeats** in the table that should have one row per thing: `anyDuplicated(people$id)` gives 0 when no id repeats. (It gives the position of the first repeat otherwise.)",
                "**Summarize first, then join**, as in Your turn 3, when you need one row per person."
              ]
            },
            "dplyr helps a little more: when **both** tables have repeated keys, its joins warn about a “many-to-many relationship”. When only one side repeats, as here, there is no warning in either dplyr or base R.",
            {
              key:"A join pairs rows that share a key. `merge(x, y, by = \"id\")` keeps only matches (an inner join); `all.x = TRUE` keeps every row of x (a left join), with `NA` where nothing matched. Repeated keys multiply rows, so count rows before and after every join."
            }
          ]
        }
      ],
      try:[
        {
          id:"t3u8-l9-x1",
          type:"number",
          q:"`clubs` has 3 rows, with ids 1, 2 and 3. `members` has 5 rows, with club ids 1, 1, 1, 3 and 4. How many rows does `merge(clubs, members, by = \"id\")` give?",
          answer:4,
          tol:0,
          unit:"rows",
          why:"Each match is one row. Club 1 matches three members (3 rows), club 3 matches one (1 row). Club 2 has no members, and the member with id 4 has no club, so neither appears: **4** rows.",
          wrongs:[
            {v:5, tol:0, why:"That keeps all 5 members. The member with id 4 has no club, and an inner join leaves unmatched rows out."},
            {v:3, tol:0, why:"That is one row per club. Club 1 has three members, so it appears three times."},
            {v:8, tol:0, why:"That adds the two tables. A join pairs matching rows; it doesn’t stack the tables."}
          ],
          after:1
        },
        {
          id:"t3u8-l9-x2",
          type:"mcq",
          q:"Hana joins `patients` (200 rows) to `tests` with `merge(patients, tests, by = \"id\")` and gets 180 rows. Every test belongs to a different patient. What most likely happened?",
          options:[
            {
              t:"20 patients have no test, so the inner join left them out",
              ok:true,
              why:"Right. `merge()` keeps only matching rows by default. Add `all.x = TRUE` to keep all 200 patients, with `NA` for the 20 without a test."
            },
            {t:"merge() deleted 20 rows from `patients`", why:"`merge()` never changes the tables you give it. The 20 patients are only missing from the result."},
            {t:"Some ids were repeated, so rows were combined", why:"Repeated keys make **more** rows, not fewer. Fewer rows means some rows had no match."},
            {t:"The key must be called `patient_id`", why:"Any column name works as a key, as long as `by` names it in both tables."}
          ],
          after:2
        },
        {
          id:"t3u8-l9-x3",
          type:"sort",
          q:"`people` has ids 1, 2, 3 and 4; `visits` has visits for ids 1, 2, 3 and 5. Which rows appear in `merge(people, visits, by = \"id\", all.x = TRUE)`?",
          buckets:["In the result", "Not in the result"],
          items:[
            {t:"Person 1 with their visits", b:0, why:"Person 1 matches, so each of their visits gives a row."},
            {t:"Person 4, with `NA` for minutes", b:0, why:"`all.x = TRUE` keeps every person, even with no visit. The visit columns get `NA`."},
            {t:"The visit by id 5", b:1, why:"Id 5 isn’t in `people`. `all.x` keeps unmatched rows of the first table only; `all = TRUE` would keep this one too."},
            {t:"Person 3 with their visits", b:0, why:"Person 3 matches, so each of their visits gives a row."}
          ],
          after:2
        },
        {
          id:"t3u8-l9-x4",
          type:"mcq",
          q:"After `m <- merge(people, visits, by = \"id\")`, Kenji computes `mean(m$age)` and reports it as “the mean age of our members”. What is wrong?",
          options:[
            {
              t:"People with several visits are counted several times, and people with none are left out",
              ok:true,
              why:"Right. The joined table has one row per visit, not per person. Use `mean(people$age)`, or summarize the visits before joining."
            },
            {t:"`mean()` can’t be used on a merged table", why:"It can. The problem is what the rows stand for: visits, not people."},
            {t:"The age column was changed by `merge()`", why:"`merge()` copies the values unchanged. They are just repeated once for each visit."},
            {t:"Nothing, as long as there are no `NA`s", why:"Even with no missing values, repeated rows give some people more weight than others."}
          ],
          after:3
        },
        {
          id:"t3u8-l9-x5",
          type:"match",
          q:"Match each base R call to the dplyr join that keeps the same rows.",
          pairs:[
            ["`merge(x, y, by = \"id\")`", "`inner_join(x, y, by = join_by(id))`", "Only the rows that match on both sides."],
            [
              "`merge(x, y, by = \"id\", all.x = TRUE)`",
              "`left_join(x, y, by = join_by(id))`",
              "Every row of x; `NA` where y has no match."
            ],
            ["`merge(x, y, by = \"id\", all = TRUE)`", "`full_join(x, y, by = join_by(id))`", "Every row of both tables."]
          ],
          after:2
        }
      ],
      apply:{
        intro:"Task 1 **works on a phone**. Task 2 **needs a computer** and is optional.",
        tasks:[
          {
            t:"Teachers for the survey groups (works on a phone, about 15 minutes)",
            how:[
              "In the R scratchpad, under the `survey` lines, make a small table: `groups <- data.frame(group = c(\"A\", \"B\"), teacher = c(\"Ms. Okafor\", \"Mr. Sato\"))`.",
              "Predict how many rows `merge(survey, groups, by = \"group\")` will have. Then run it, store it as `m`, and check `nrow(m)`. (Expected: 12. Each person matches exactly one group.)",
              "Show `id`, `group`, `score` and `teacher` for the first rows, sorted by id: `head(m[order(m$id), c(\"id\", \"group\", \"score\", \"teacher\")], 4)`.",
              "Then add a third row to `groups` for a group C that has no people, run the merge again, and check that the row count doesn’t change. Explain why in one sentence."
            ],
            write:"My prediction… nrow(m)… What happened with group C, and why…"
          },
          {
            t:"Joins in dplyr (needs a computer, about 15 minutes)",
            how:[
              "In RStudio, run `library(tidyverse)` and paste the `people` and `visits` blocks from Your turn 1.",
              "Run `people |> inner_join(visits, by = join_by(id))` and `people |> left_join(visits, by = join_by(id))`. Check: 6 rows and 7 rows.",
              "Run `tot <- visits |> summarize(total = sum(minutes), .by = id)`, then `people |> left_join(tot, by = join_by(id))`. Read the result: which person has `NA`, and why? (Expected: Amara 55, Kenji 50, Mei 80, Tomas `NA`.)"
            ]
          }
        ],
        proof:"A join of `survey` and a small `groups` table, with the row count predicted and checked, and a sentence on why an extra group with no people adds no rows."
      }
    },
    {
      id:"t3u8-l4",
      title:"The grammar of ggplot2",
      minutes:95,
      hook:{
        q:"In R, this code runs without an error: `ggplot(survey, aes(x = hours, y = score, color = \"blue\")) + geom_point()`. What color are the points?",
        options:["Blue", "A reddish pink, with a legend that says “blue”", "Black", "Every point a different color"],
        answer:1,
        reveal:"**Reddish pink, with a legend labeled “blue”.** Anything inside `aes()` is treated as data to be *mapped*. ggplot2 sees a column in which every value is the word \"blue\". It gives that one category its first default color (a salmon pink) and adds a legend for it. To simply *set* a color, put it outside `aes()`: `geom_point(color = \"blue\")`. This lesson explains that difference and the rest of ggplot2’s grammar."
      },
      goals:[
        "Describe a chart as data + aesthetic mappings + geoms, the grammar behind ggplot2",
        "Choose a geom for the question: histogram, boxplot, bar, point or line",
        "Tell mapping (inside `aes()`) from setting (outside), and use more than color to show groups",
        "Split a chart into small multiples with `facet_wrap()`",
        "Draw the same charts in base R, coloring by group and placing panels side by side, and fix the two most common ggplot2 errors"
      ],
      read:[
        {book:"r4ds", where:"Chapter 1, “Data visualization”: Sections 1.2 “First steps” to 1.5 “Visualizing relationships”"},
        {book:"r4ds", where:"Chapter 9, “Layers”: Sections 9.2 “Aesthetic mappings”, 9.3 “Geometric objects” and 9.4 “Facets”"},
        {book:"dcss", where:"R for Social Scientists: “Data Visualisation with ggplot2” (sections “Plotting with ggplot2” to “Faceting”)"}
      ],
      learn:[
        {
          h:"A grammar for charts",
          body:[
            {lead:"Most chart tools ask “which chart type?”. ggplot2 asks “which data, shown how?”, and builds the chart from parts."},
            "**Time for this lesson:** about 25 minutes of reading and about 70 minutes of practice on a phone. The practice time covers the three Your turn tasks, the Try questions, the check questions and Apply task 1. The ggplot2 code **needs a computer**; every Your turn **works on a phone**, in base R. Apply task 2 needs a computer and is optional, so it is not in this time (it takes about 20 minutes more).",
            "**[[ggplot2]]** is based on the **grammar of graphics**: the idea that every chart is made of the same parts, as every sentence is made of nouns and verbs. The parts you need first:",
            {
              list:[
                "**Data**: a tidy data frame.",
                "**[[aesthetic-mapping|Aesthetic mappings]]**: which column decides which visual property. The main properties are x position, y position, color, shape and size.",
                "**[[geom|Geoms]]**: the marks that draw the data: points, bars, lines, boxes.",
                "Optional extras: **facets** (small multiples), **scales** (how values become colors or axis ticks), **labels** and a **theme** (Lesson 8)."
              ]
            },
            "You join the parts with `+`, one layer at a time. Because the parts are separate, swapping `geom_point()` for `geom_line()` changes the chart type and nothing else. That is also why ggplot2 wants **long** data (Lesson 5): each property needs one column to map.",
            {
              fig:"<svg viewBox=\"0 0 340 498\"><defs><marker id=\"u8a5\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10 Z\"/></marker></defs><rect class=\"d-gold\" x=\"14\" y=\"8\" width=\"312\" height=\"48\" rx=\"8\" stroke-width=\"2\"/><text x=\"26\" y=\"28\" text-anchor=\"start\">Data</text><text class=\"s\" x=\"26\" y=\"46\" text-anchor=\"start\">ggplot(survey, …)</text><text x=\"170\" y=\"74\" text-anchor=\"middle\">+</text><rect class=\"d-lup\" x=\"14\" y=\"80\" width=\"312\" height=\"48\" rx=\"8\" stroke-width=\"2\"/><text x=\"26\" y=\"100\" text-anchor=\"start\">Aesthetic mappings</text><text class=\"s\" x=\"26\" y=\"118\" text-anchor=\"start\">aes(x = hours, y = score, color = group)</text><text x=\"170\" y=\"146\" text-anchor=\"middle\">+</text><rect class=\"d-sage\" x=\"14\" y=\"152\" width=\"312\" height=\"48\" rx=\"8\" stroke-width=\"2\"/><text x=\"26\" y=\"172\" text-anchor=\"start\">Geom: the marks</text><text class=\"s\" x=\"26\" y=\"190\" text-anchor=\"start\">geom_point()</text><text x=\"170\" y=\"218\" text-anchor=\"middle\">+</text><rect class=\"d-rose\" x=\"14\" y=\"224\" width=\"312\" height=\"48\" rx=\"8\" stroke-width=\"2\"/><text x=\"26\" y=\"244\" text-anchor=\"start\">Facets (optional)</text><text class=\"s\" x=\"26\" y=\"262\" text-anchor=\"start\">facet_wrap(~ group)</text><text x=\"170\" y=\"290\" text-anchor=\"middle\">+</text><rect class=\"d-panel\" x=\"14\" y=\"296\" width=\"312\" height=\"48\" rx=\"8\" stroke-width=\"2\"/><text x=\"26\" y=\"316\" text-anchor=\"start\">Labels, scales, theme</text><text class=\"s\" x=\"26\" y=\"334\" text-anchor=\"start\">labs(…) + theme_minimal()</text><text class=\"s\" x=\"170\" y=\"372\" text-anchor=\"middle\">Result: one chart, built layer by layer</text><path class=\"d-ink\" d=\"M40 382 L40 472 L300 472\" stroke-width=\"1.5\"/><circle class=\"d-lup\" cx=\"130\" cy=\"441.6\" r=\"5\" stroke-width=\"2\"/><circle class=\"d-lup\" cx=\"190\" cy=\"424.5\" r=\"5\" stroke-width=\"2\"/><rect class=\"d-gold\" x=\"95.5\" y=\"448.5\" width=\"9\" height=\"9\" stroke-width=\"2\"/><rect class=\"d-gold\" x=\"215.5\" y=\"404.8\" width=\"9\" height=\"9\" stroke-width=\"2\"/><circle class=\"d-lup\" cx=\"160\" cy=\"432.1\" r=\"5\" stroke-width=\"2\"/><rect class=\"d-gold\" x=\"65.5\" y=\"459.9\" width=\"9\" height=\"9\" stroke-width=\"2\"/><circle class=\"d-lup\" cx=\"250\" cy=\"399.8\" r=\"5\" stroke-width=\"2\"/><rect class=\"d-gold\" x=\"185.5\" y=\"416.2\" width=\"9\" height=\"9\" stroke-width=\"2\"/><circle class=\"d-lup\" cx=\"130\" cy=\"443.5\" r=\"5\" stroke-width=\"2\"/><rect class=\"d-gold\" x=\"275.5\" y=\"385.8\" width=\"9\" height=\"9\" stroke-width=\"2\"/><circle class=\"d-lup\" cx=\"100\" cy=\"458.7\" r=\"5\" stroke-width=\"2\"/><rect class=\"d-gold\" x=\"215.5\" y=\"410.5\" width=\"9\" height=\"9\" stroke-width=\"2\"/><text class=\"s\" x=\"170\" y=\"488\" text-anchor=\"middle\">hours →</text><text class=\"s\" x=\"36\" y=\"390\" text-anchor=\"end\">score</text><circle class=\"d-lup\" cx=\"250\" cy=\"484\" r=\"5\" stroke-width=\"2\"/><text class=\"s\" x=\"260\" y=\"488\" text-anchor=\"start\">A</text><rect class=\"d-gold\" x=\"281.5\" y=\"479.5\" width=\"9\" height=\"9\" stroke-width=\"2\"/><text class=\"s\" x=\"296\" y=\"488\" text-anchor=\"start\">B</text></svg>",
              alt:"Five stacked layers joined by plus signs. Data: ggplot(survey). Aesthetic mappings: aes(x = hours, y = score, color = group). Geom: geom_point(). Facets: facet_wrap(~ group), optional. Labels, scales, theme. Below, a small scatterplot of score against hours with circles for group A and squares for group B.",
              cap:"A ggplot2 chart is built from layers added with +."
            },
            "Base R charts (Unit 8) work differently. Each function draws at once, like a pen on paper, and you add details with arguments. Every Your turn in this lesson draws the base R twin in the Data Lab. Charts appear under the Output.",
            {h:"Your turn 1 · works on a phone · about 6 minutes"},
            "In the R scratchpad, keep the `survey <- read.csv(…)` lines at the top and delete everything under them. Then type this and press **▶ Run**:",
            {lab:"dl-scratch", t:"Open the R scratchpad, a blank page for your own R code (works on a phone). To come back, use your browser’s Back button."},
            "If your scratchpad is empty, copy the survey lines from Lesson 1 again. Here they are: tap **Copy** and paste them at the top of the box.",
            {
              code:"survey <- read.csv(text = \"id,group,age,hours,score,answer\n1,A,24,3,61,Yes\n2,A,31,5,70,Yes\n3,B,45,2,55,No\n4,B,29,6,78,Yes\n5,A,38,4,66,Unsure\n6,B,52,1,49,No\n7,A,27,7,83,Yes\n8,B,33,5,72,Unsure\n9,A,41,3,60,No\n10,B,36,8,88,Yes\n11,A,22,2,52,No\n12,B,30,6,75,Yes\")",
              lang:"r",
              label:"Copy this (the data, from Lesson 1)"
            },
            {
              code:"plot(score ~ hours, data = survey, pch = 19, col = \"steelblue\",\n  main = \"Score and study hours\",\n  xlab = \"Hours per week\", ylab = \"Test score\")",
              lang:"r",
              label:"Type this"
            },
            "**Expected:** no text output, and one scatterplot under it: 12 blue dots that rise from left to right, with your title and labels. `score ~ hours` means score up the side, hours along the bottom (Unit 8). `pch = 19` makes solid dots, and `col` sets **one** color for every dot. Keep this code: you will change it in Your turn 2."
          ]
        },
        {
          h:"Your first ggplot",
          body:[
            "Here is the same chart in ggplot2:",
            {code:"ggplot(survey, aes(x = hours, y = score)) +\n  geom_point()", lang:"r", label:"R with the tidyverse · needs a computer"},
            "Read it in two parts. `ggplot(survey, aes(x = hours, y = score))` sets up the data and the mappings: an empty canvas with hours along the bottom and score up the side. `+ geom_point()` adds a layer of points, one per row. The result is a [[scatterplot]] in which scores rise with study hours.",
            "Now map a third column. `color = group` inside `aes()` colors the points by group and adds a legend by itself. Mapping **shape** too keeps the groups apart in gray print and for people with color vision deficiency (Unit 4: never rely on color alone):",
            {
              code:"ggplot(survey,\n  aes(x = hours, y = score, color = group, shape = group)) +\n  geom_point(size = 3)",
              lang:"r",
              label:"R with the tidyverse · needs a computer"
            },
            "A second geom adds a second layer on the same mappings. `geom_smooth(method = \"lm\")` draws the straight line from `lm()` (Unit 8) with a gray band that shows its uncertainty. R also prints a short message, `geom_smooth()` using formula = 'y ~ x', which says the line is straight:",
            {
              code:"ggplot(survey, aes(x = hours, y = score)) +\n  geom_point() +\n  geom_smooth(method = \"lm\")",
              lang:"r",
              label:"R with the tidyverse · needs a computer"
            }
          ]
        },
        {
          h:"Mapping or setting?",
          body:[
            "This is the most important idea in ggplot2, and the reason behind the warm-up:",
            {
              table:[
                ["", "Mapping", "Setting"],
                ["Where", "Inside `aes()`", "Outside `aes()`, in the geom"],
                ["Value comes from", "A column of the data", "A fixed value you type"],
                ["Example", "`aes(color = group)`", "`geom_point(color = \"steelblue\")`"],
                ["Legend?", "Yes, to explain the mapping", "No: nothing to explain"]
              ]
            },
            {
              code:"# mapping: color comes from the data\nggplot(survey, aes(x = hours, y = score)) +\n  geom_point(aes(color = group))\n\n# setting: every point is the same color\nggplot(survey, aes(x = hours, y = score)) +\n  geom_point(color = \"steelblue\", size = 3)",
              lang:"r",
              label:"R with the tidyverse · needs a computer"
            },
            "The first chart’s colors change with the group. In the second, every point is steel blue and size 3. Put `color = \"blue\"` inside `aes()` instead, and ggplot2 treats \"blue\" as a data value: one category, a default color and a pointless legend.",
            "Other properties work the same way: `fill` (the inside of bars and boxes), `shape`, `size`, `linewidth` (the thickness of lines) and `alpha` (see-through, from 0 to 1, useful when points overlap).",
            "**In base R you map by hand.** The chart in Your turn 1 **set** one color. To color by group, make a **named vector** of colors, then pick one color per row with the group column:",
            {code:"cols <- c(A = \"darkorange\", B = \"steelblue\")\ndata.frame(group = survey$group, color = cols[survey$group])", lang:"r", label:"Base R · works on a phone (Data Lab)"},
            {
              ex:"   group      color\n1      A darkorange\n2      A darkorange\n3      B  steelblue\n4      B  steelblue\n5      A darkorange\n6      B  steelblue\n…",
              label:"Output (first 6 of 12 rows)",
              mono:true
            },
            "`c(A = \"darkorange\", B = \"steelblue\")` gives each color a name. `cols[survey$group]` looks up the name of each person’s group, so you get 12 colors, one per row, in order. That **is** a mapping, done by hand. Here `data.frame()` puts each person’s group next to the color it picked, so you can see the lookup and the output fits a phone screen. (Typed on its own, `cols[survey$group]` prints the same 12 colors in long rows.) ggplot2 does this lookup, and the legend, for you.",
            {h:"Your turn 2 · works on a phone · about 15 minutes"},
            "In the R scratchpad, keep the `survey <- read.csv(…)` lines at the top and delete everything under them. Then type these lines. The last line draws the legend in the top-left corner.",
            {
              code:"cols <- c(A = \"darkorange\", B = \"steelblue\")\nshapes <- c(A = 19, B = 17)\nplot(score ~ hours, data = survey,\n  col = cols[survey$group], pch = shapes[survey$group],\n  main = \"Score and study hours\",\n  xlab = \"Hours per week\", ylab = \"Test score\")\nlegend(\"topleft\", legend = c(\"A\", \"B\"),\n  col = cols, pch = shapes, title = \"Group\")",
              lang:"r",
              label:"Type this"
            },
            "**Expected:** one scatterplot. Group A’s six people are orange dots and group B’s six are blue triangles (`pch = 17`). A legend in the top-left corner explains both. Then try the setting mistake on purpose: change `col = cols[survey$group]` to `col = \"red\"` and run. Every point turns red, and the legend no longer matches."
          ]
        },
        {
          h:"Choosing a geom for the question",
          body:[
            "Unit 4 matched questions to chart types ({{chart-types}}). Here are the ggplot2 geoms and the base R twins from Unit 8:",
            {
              table:[
                ["Question", "ggplot2 geom", "Base R"],
                ["How is one number spread out?", "`geom_histogram(binwidth = 2)`", "`hist(x)`"],
                ["How do groups compare?", "`geom_boxplot()`", "`boxplot(y ~ group, data = d)`"],
                ["How many in each category?", "`geom_bar()` (counts rows)", "`barplot(table(x))`"],
                ["Already have the counts?", "`geom_col()`", "`barplot(counts)`"],
                ["Do two numbers move together?", "`geom_point()`", "`plot(y ~ x, data = d)`"],
                ["How does it change over time?", "`geom_line()`", "`plot(x, y, type = \"l\")`"]
              ]
            },
            {
              code:"ggplot(survey, aes(x = hours)) +\n  geom_histogram(binwidth = 2)\n\nggplot(survey, aes(x = group, y = score)) +\n  geom_boxplot()\n\nggplot(survey, aes(x = answer)) +\n  geom_bar()",
              lang:"r",
              label:"R with the tidyverse · needs a computer"
            },
            "Choose `binwidth` yourself for a histogram: the default of 30 bins rarely suits your data, and the shape can change with it ([[bin-width|Unit 5]]). `geom_bar()` counts the rows for you: the Yes bar is 6 high, No 4 and Unsure 2. If you have already counted, use `geom_col()`, which draws the y values you give it: `ggplot(answers, aes(x = answer, y = n)) + geom_col()`.",
            "Lines need long data with a time column, such as the walking club after Lesson 5’s reshaping, with `week` as a number. Then `ggplot(long, aes(x = week, y = km, color = name)) + geom_line()` draws the lines. Mapping `color = name` also tells ggplot2 to draw one line per person. Without it, ggplot2 would join all nine points into one zigzag."
          ]
        },
        {
          h:"Facets: small multiples",
          body:[
            "When one chart gets crowded, split it into a panel per group with the same axes: Unit 4’s [[small-multiples]]. In ggplot2 that is one more layer, a [[facet-ggplot|facet]]:",
            {code:"ggplot(survey, aes(x = hours, y = score)) +\n  geom_point() +\n  facet_wrap(~ group)", lang:"r", label:"R with the tidyverse · needs a computer"},
            "`facet_wrap(~ group)` makes one panel for A and one for B. Read `~ group` as “by group”. All panels share the same scales, so you can compare them fairly. `scales = \"free_y\"` gives each panel its own y-axis. That helps when groups differ hugely, but it makes comparison harder, so say so in a note.",
            {warn:"Don’t confuse these with OpenRefine’s facets (Unit 3), which are filters for exploring a column. Here a facet is a panel of a chart."},
            "In base R, `par(mfrow = c(1, 2))` splits the drawing area into 1 row and 2 columns, and each new chart fills the next panel. To share the scales, you set the same axis limits yourself with `xlim` and `ylim`.",
            {h:"Your turn 3 · works on a phone · about 10 minutes"},
            "In the R scratchpad, keep the `survey <- read.csv(…)` lines at the top and delete everything under them. Then type these lines. There are three commands: `par()` and two `plot()` calls. Each `plot()` is split over two lines here, after a comma, so it fits the screen. You can type each one on a single line, or break it after a comma: R doesn’t mind.",
            {
              code:"par(mfrow = c(1, 2))\nplot(score ~ hours, data = subset(survey, group == \"A\"), main = \"Group A\",\n  xlim = c(0, 8), ylim = c(40, 90), pch = 19)\nplot(score ~ hours, data = subset(survey, group == \"B\"), main = \"Group B\",\n  xlim = c(0, 8), ylim = c(40, 90), pch = 19)",
              lang:"r",
              label:"Type this"
            },
            "**Expected:** two small scatterplots side by side, “Group A” and “Group B”, with the same axes: hours 0 to 8 and score 40 to 90. Now delete `xlim` and `ylim` from the second `plot()` and run again. Its axes change to fit group B only, so the panels no longer compare fairly. That is what `scales = \"free\"` does in ggplot2."
          ]
        },
        {
          h:"Two common errors",
          body:[
            "**`+` must end the line, not start it.** R runs a line as soon as it is complete. Below, the first line is a complete plot, so R draws an empty canvas. Then it meets `+ geom_point()` on its own:",
            {code:"ggplot(survey, aes(x = hours, y = score))\n+ geom_point()", lang:"r", label:"R with the tidyverse · needs a computer"},
            {code:"! Cannot use `+` with a single argument.\nℹ Did you accidentally put `+` on a new line?", lang:"txt", label:"The key lines of R’s error (the first line, “Error…”, differs between versions)"},
            "**Layers join with `+`, not a pipe.** ggplot2 is older than the pipe, so its layers use `+`. Using `|>` between layers gives an error that names the mistake:",
            {code:"survey |>\n  ggplot(aes(x = hours, y = score)) |>\n  geom_point()", lang:"r", label:"R with the tidyverse · needs a computer"},
            {
              code:"Error in `geom_point()`:\n! `mapping` must be created by `aes()`.\nℹ Did you use `%>%` or `|>` instead of `+`?",
              lang:"txt",
              label:"The key lines of R’s error (ggplot2 3.5 or later; the wording can differ a little)"
            },
            "It is fine to pipe data **into** `ggplot()` and then switch to `+`. Put the `|>` or the `+` at the end of each line:",
            {
              code:"survey |>\n  filter(group == \"B\") |>\n  ggplot(aes(x = hours, y = score)) +\n  geom_point()",
              lang:"r",
              label:"R with the tidyverse · needs a computer"
            },
            {tip:"The package is **ggplot2** (load it with `library(ggplot2)` or the tidyverse). The function is **ggplot()**, without the 2."},
            {
              key:"Data + mappings + geoms, joined with `+`. Inside `aes()` a property comes from a column and gets a legend (mapping); outside, it is one fixed value (setting). Base R draws the same charts, but you build the mapping, the legend and the shared axes yourself."
            }
          ]
        }
      ],
      try:[
        {
          id:"t3u8-l4-x1",
          type:"sort",
          q:"For each instruction, does the code go inside `aes()` (mapping) or outside it, in the geom (setting)?",
          buckets:["Inside aes()", "Outside aes()"],
          items:[
            {t:"Color each point by its group", b:0, why:"The color depends on a column, so it’s a mapping."},
            {t:"Make every point size 3", b:1, why:"A fixed value for all points is a setting: `geom_point(size = 3)`."},
            {t:"Put hours on the x-axis", b:0, why:"Position comes from a column: `aes(x = hours)`."},
            {t:"Make all bars gray", b:1, why:"One color for everything: `geom_bar(fill = \"gray\")`."},
            {t:"Use a different shape for each answer", b:0, why:"Shape depends on the answer column: `aes(shape = answer)`."},
            {t:"Make every point half transparent", b:1, why:"A fixed transparency: `geom_point(alpha = 0.5)`."}
          ],
          after:2
        },
        {
          id:"t3u8-l4-x7",
          type:"explain",
          q:"Explain the difference between `aes(color = group)` and `geom_point(color = \"steelblue\")` in ggplot2, and what goes wrong with `aes(color = \"blue\")`.",
          model:"Inside `aes()`, color is a **mapping**. Its value comes from a column, so each group gets its own color and ggplot2 adds a legend to explain it. Outside `aes()`, in the geom, color is a **setting**. It is one fixed value for every point, with no legend because nothing varies with the data. `aes(color = \"blue\")` mixes them up. ggplot2 treats “blue” as a data value, a single constant category. It colors every point with its first default color (not blue) and adds a pointless legend.",
          points:[
            "Says inside `aes()` is a mapping from a column of data",
            "Says outside `aes()` is a fixed setting",
            "Mentions that mappings get a legend and settings don’t",
            "Explains that `\"blue\"` inside `aes()` is treated as a data value"
          ],
          after:2
        },
        {
          id:"t3u8-l4-x2",
          type:"match",
          q:"Match each question to the geom that answers it best.",
          pairs:[
            ["How are study hours spread out?", "`geom_histogram()`", "One number’s distribution: bins along x, counts up y."],
            ["Do scores differ between groups A and B?", "`geom_boxplot()`", "Compares medians, spread and outliers across groups."],
            ["How many people gave each answer?", "`geom_bar()`", "Counts the rows in each category for you."],
            ["Do more hours go with higher scores?", "`geom_point()`", "Two numbers, one point per person: a scatterplot."],
            ["How did each walker’s distance change week by week?", "`geom_line()`", "Change over time, one line per person."]
          ],
          after:3
        },
        {
          id:"t3u8-l4-x3",
          type:"number",
          q:"`ggplot(survey, aes(x = answer)) + geom_bar()` on the 12-person survey (6 Yes, 4 No, 2 Unsure). How tall is the tallest bar?",
          answer:6,
          tol:0,
          unit:"people",
          why:"geom_bar() counts the rows in each category. Yes has 6 rows, so its bar reaches 6.",
          wrongs:[
            {v:12, tol:0, why:"12 is the total. geom_bar() draws one bar per answer, each with that answer’s count."},
            {v:0.5, tol:0, why:"0.5 is Yes’s share. geom_bar() shows counts unless you ask for proportions."}
          ],
          after:3
        },
        {
          id:"t3u8-l4-x5",
          type:"mcq",
          q:"Lucía has a table `answers` with columns `answer` and `n` (already counted). Which code draws a bar chart of those counts?",
          options:[
            {t:"`ggplot(answers, aes(x = answer, y = n)) + geom_col()`", ok:true, why:"geom_col() draws the y values it’s given, which are her counts."},
            {t:"`ggplot(answers, aes(x = answer)) + geom_bar()`", why:"geom_bar() counts rows. Each answer has one row in `answers`, so every bar would be 1 high."},
            {t:"`ggplot(answers, aes(x = answer, y = n)) + geom_histogram()`", why:"Histograms bin a numeric x; they’re for distributions, not counts of categories."},
            {t:"`ggplot(answers, aes(x = answer, y = n)) + geom_line()`", why:"A line joins points in order, suggesting change over time, which categories don’t have."}
          ],
          after:3
        },
        {
          id:"t3u8-l4-x6",
          type:"mcq",
          q:"Ana wants separate panels for groups A and B, with the same axes so they’re easy to compare. Which layer does that?",
          options:[
            {t:"`facet_wrap(~ group)`", ok:true, why:"Facets split the chart into small multiples, one per group, sharing scales by default."},
            {t:"`aes(color = group)`", why:"That colors the groups within a single panel; it doesn’t split the chart."},
            {t:"`geom_boxplot()`", why:"A boxplot compares groups in one panel; it doesn’t make panels, and it summarizes rather than showing points."},
            {t:"`group_by(group)`", why:"group_by() is dplyr; it affects later dplyr verbs, not the chart layout."}
          ],
          after:4
        },
        {
          id:"t3u8-l4-x4",
          type:"spot",
          q:"Oluwaseun’s chart code gives an error. Tap the parts that are wrong.",
          ask:"is wrong",
          mono:true,
          parts:[
            "survey |> ",
            {t:"ggplot(aes(x = hours, y = score))", flag:false, why:"Piping data into ggplot() is fine; the data becomes its first argument."},
            {t:" |> ", flag:true, why:"Between layers ggplot2 needs `+`, not a pipe. R even suggests this in its error message."},
            {t:"geom_point(color = \"darkgreen\")", flag:false, why:"Setting one color outside aes() is correct."},
            {t:" + ", flag:false, why:"Correct: + joins layers."},
            {t:"facet_wrap(~ group)", flag:false, why:"Correct: one panel per group."}
          ],
          after:5
        }
      ],
      apply:{
        intro:"Task 1 **works on a phone**. Task 2 **needs a computer** and is optional.",
        tasks:[
          {
            t:"Base R charts that answer questions (works on a phone, about 15 minutes)",
            how:[
              "In the R scratchpad, under the `survey` lines, draw `boxplot(score ~ group, data = survey)` and `barplot(table(survey$answer))`, each with `main`, `xlab` and `ylab`.",
              "Draw the scatterplot from Your turn 2, colored by answer instead of group: `cols <- c(No = \"gray50\", Unsure = \"darkorange\", Yes = \"steelblue\")`, then `col = cols[survey$answer]`, and a legend with all three answers.",
              "For each chart, write one sentence about what it shows. Example for the boxplot: “Group B’s scores are a little higher in the middle, but more spread out.”"
            ],
            write:"My three sentences…"
          },
          {
            t:"ggplot2 charts (needs a computer, about 20 minutes)",
            how:[
              "In RStudio, load the tidyverse and make `survey` as in Lesson 1’s Apply task 3.",
              "Make the scatterplot of score against hours, colored and shaped by group. Add `geom_smooth(method = \"lm\")`. Then try `facet_wrap(~ group)` instead of color.",
              "Make a histogram of hours with `binwidth = 1`, then `binwidth = 3`. Does the story change?",
              "Break it on purpose: put `color = \"blue\"` inside `aes()` and look at the legend; move a `+` to the start of a line and read the error. Fix both."
            ]
          }
        ],
        proof:"Three base R charts of the survey, each with a title, axis labels and one sentence about what it shows. On a computer, also a ggplot2 scatterplot colored by group."
      }
    },
    {
      id:"t3u8-l5",
      title:"Polished charts: labels, colors, themes and saving",
      minutes:85,
      hook:{
        q:"Two groups on a chart are shown in two colors. Which pair of colors is the riskiest choice?",
        options:["Red and green", "Orange and blue", "Black and light gray", "Dark blue and yellow"],
        answer:0,
        reveal:"**Red and green.** The most common kinds of color vision deficiency make red and green hard to tell apart, and many people have one. Orange and blue, or dark blue and yellow, stay different for most readers. This lesson polishes charts so that everyone can read them: titles that say the point, labels with units, safe colors, readable text, and saving at a fixed size."
      },
      goals:[
        "Give a chart a title that states the point, axis labels with units, a caption and alt text, with `labs()` in ggplot2 and with `main`, `sub`, `xlab` and `ylab` in base R",
        "Choose color-blind-safe colors: viridis and ColorBrewer scales in ggplot2, `palette.colors()` and `hcl.colors()` in base R",
        "Change the look of everything that isn’t data with a theme, and make text larger for small screens",
        "Save a chart at a chosen size and resolution with `ggsave()`, and choose between PNG, PDF and SVG"
      ],
      read:[
        {book:"r4ds", where:"Chapter 11, “Communication”: Sections 11.2 “Labels”, 11.4 “Scales” and 11.5 “Themes”"},
        {book:"r4ds", where:"Chapter 1, “Data visualization”: Section 1.6 “Saving your plots”"}
      ],
      learn:[
        {
          h:"Labels that say the point",
          body:[
            {lead:"A chart that is correct but unlabeled makes readers do the work. A few labels fix that."},
            "**Time for this lesson:** about 20 minutes of reading and about 65 minutes of practice on a phone. The practice time covers the four Your turn tasks, the Try questions, the check questions and Apply task 1. The ggplot2 code **needs a computer**; every Your turn **works on a phone**. Apply task 2 needs a computer and is optional, so it is not in this time (it takes about 20 minutes more).",
            "In ggplot2, **`labs()`** sets all the text labels in one place:",
            {
              code:"p <- ggplot(survey,\n  aes(x = hours, y = score, color = group, shape = group)) +\n  geom_point(size = 3) +\n  labs(\n    title = \"More study, higher scores\",\n    subtitle = \"12 people, invented survey data\",\n    x = \"Hours of study per week\",\n    y = \"Test score\",\n    color = \"Group\", shape = \"Group\",\n    caption = \"Data: survey.csv (invented)\",\n    alt = \"Scatterplot: test scores rise with weekly study hours in both groups.\"\n  )\np",
              lang:"r",
              label:"R with the tidyverse · needs a computer"
            },
            {
              fig:"<svg viewBox=\"0 0 340 330\"><text x=\"14\" y=\"22\">More study, higher scores</text><text class=\"s\" x=\"200\" y=\"22\">← title (the point)</text><text class=\"s\" x=\"14\" y=\"42\">12 people, invented survey data</text><text class=\"s\" x=\"226\" y=\"42\">← subtitle</text><path class=\"d-ink\" d=\"M60 60 L60 220 L320 220\" stroke-width=\"1.5\" fill=\"none\"/><circle class=\"d-lup\" cx=\"80\" cy=\"190\" r=\"5\" stroke-width=\"1.5\"/><path class=\"d-gold\" d=\"M100 174 L106 185 L94 185 Z\" stroke-width=\"1.5\"/><circle class=\"d-lup\" cx=\"130\" cy=\"170\" r=\"5\" stroke-width=\"1.5\"/><path class=\"d-gold\" d=\"M150 144 L156 155 L144 155 Z\" stroke-width=\"1.5\"/><circle class=\"d-lup\" cx=\"170\" cy=\"160\" r=\"5\" stroke-width=\"1.5\"/><path class=\"d-gold\" d=\"M190 124 L196 135 L184 135 Z\" stroke-width=\"1.5\"/><circle class=\"d-lup\" cx=\"210\" cy=\"120\" r=\"5\" stroke-width=\"1.5\"/><path class=\"d-gold\" d=\"M230 129 L236 140 L224 140 Z\" stroke-width=\"1.5\"/><circle class=\"d-lup\" cx=\"250\" cy=\"110\" r=\"5\" stroke-width=\"1.5\"/><path class=\"d-gold\" d=\"M270 89 L276 100 L264 100 Z\" stroke-width=\"1.5\"/><circle class=\"d-lup\" cx=\"290\" cy=\"90\" r=\"5\" stroke-width=\"1.5\"/><path class=\"d-gold\" d=\"M305 74 L311 85 L299 85 Z\" stroke-width=\"1.5\"/><text class=\"s\" x=\"190\" y=\"242\" text-anchor=\"middle\">Hours of study per week ← x label</text><text class=\"s\" x=\"40\" y=\"140\" text-anchor=\"middle\" transform=\"rotate(-90 40 140)\">Test score ← y label</text><circle class=\"d-lup\" cx=\"96\" cy=\"266\" r=\"5\" stroke-width=\"1.5\"/><text class=\"s\" x=\"106\" y=\"270\">A</text><path class=\"d-gold\" d=\"M136 260 L142 271 L130 271 Z\" stroke-width=\"1.5\"/><text class=\"s\" x=\"148\" y=\"270\">B</text><text class=\"s\" x=\"14\" y=\"270\">Group:</text><text class=\"s\" x=\"176\" y=\"270\">← legend: color and shape</text><text class=\"s\" x=\"14\" y=\"298\">Data: survey.csv (invented)</text><text class=\"s\" x=\"200\" y=\"298\">← caption</text><text class=\"s\" x=\"14\" y=\"322\">Alt text is stored too, for screen readers.</text></svg>",
              alt:"A sketch of a finished scatterplot with each part labeled. The title, “More study, higher scores”, states the point. A subtitle gives the data. The x and y axis labels name the measures. A legend at the bottom shows group A as circles and group B as triangles. A caption names the data source, and alt text is stored for screen readers.",
              cap:"The parts `labs()` sets, on a finished chart."
            },
            {
              list:[
                "`title` states the **finding** (“More study, higher scores”). A title that only names the topic makes readers find the point themselves ({{annotation-charts|Unit 4: annotation and titles}}).",
                "`subtitle` gives context: who, how many, when. `caption` credits the data source.",
                "`x` and `y` replace column names with words and units.",
                "`color = \"Group\"` renames the legend. Each mapped property gets its own label; give color and shape the same one, and ggplot2 merges them into one legend.",
                "`alt` stores [[alt-text|alt text]] in the chart, for screen readers. Whether a tool attaches it to the image varies, so in a report also set it where the chart is placed (Lesson 9)."
              ]
            },
            "Storing the chart as `p` means you can print it, change it (`p + theme_minimal()`) or save it later.",
            "Base R has the same labels as arguments: `main` (title), `sub` (a line under the chart, like a subtitle), `xlab` and `ylab` (Unit 8). For a bar chart, also set `ylim` so the y-axis starts at 0 and leaves room above the tallest bar.",
            {h:"Your turn 1 · works on a phone · about 8 minutes"},
            "In the R scratchpad, keep the `survey <- read.csv(…)` lines at the top and delete everything under them. Then type this and run:",
            {lab:"dl-scratch", t:"Open the R scratchpad, a blank page for your own R code (works on a phone). To come back, use your browser’s Back button."},
            "If your scratchpad is empty, copy the survey lines from Lesson 1 again. Here they are: tap **Copy** and paste them at the top of the box.",
            {
              code:"survey <- read.csv(text = \"id,group,age,hours,score,answer\n1,A,24,3,61,Yes\n2,A,31,5,70,Yes\n3,B,45,2,55,No\n4,B,29,6,78,Yes\n5,A,38,4,66,Unsure\n6,B,52,1,49,No\n7,A,27,7,83,Yes\n8,B,33,5,72,Unsure\n9,A,41,3,60,No\n10,B,36,8,88,Yes\n11,A,22,2,52,No\n12,B,30,6,75,Yes\")",
              lang:"r",
              label:"Copy this (the data, from Lesson 1)"
            },
            {
              code:"counts <- table(survey$answer)\nbarplot(counts,\n  main = \"Half the group answered Yes\",\n  sub = \"12 people, invented survey data\",\n  xlab = \"Answer\", ylab = \"Number of people\",\n  ylim = c(0, 7))",
              lang:"r",
              label:"Type this"
            },
            "**Expected:** no text output, and a bar chart with three bars (No 4, Unsure 2, Yes 6), the title at the top, the subtitle line under the x-axis label, and a y-axis from 0 to 7. Change the title to one that states a different point, such as “Few people were unsure”, and run again."
          ]
        },
        {
          h:"Colors that everyone can read",
          body:[
            "**Scales** control how data values become visual values. In ggplot2, each property has scale functions named `scale_<property>_<type>()`. The default colors for categories are evenly spaced hues. They are not designed for color vision deficiency. Two good built-in choices:",
            {code:"p + scale_color_brewer(palette = \"Dark2\")\np + scale_color_viridis_d(end = 0.8)", lang:"r", label:"R with the tidyverse · needs a computer"},
            {
              list:[
                "`scale_color_brewer(palette = \"Dark2\")` uses a **ColorBrewer** palette, a set of colors designed for maps and charts. Dark2 is for categories.",
                "`scale_color_viridis_d()` uses **viridis** colors, designed to stay distinct for common kinds of color blindness and in gray print. `_d` is for discrete categories and `_c` for continuous numbers. `end = 0.8` leaves out its palest yellow, which is hard to see on white.",
                "Bars and boxes are filled, so they need the **fill** scales: `scale_fill_brewer()`, `scale_fill_viridis_d()`. Match the scale to the property you mapped."
              ]
            },
            "Base R (version 4.0 and later) has safe palettes built in. `palette.colors()` gives the **Okabe-Ito** palette, designed for color vision deficiency, and `hcl.colors()` gives viridis and others. Each returns colors as **hex codes**: `#` and six characters that say how much red, green and blue to mix.",
            {code:"palette.colors(3, \"Okabe-Ito\")\nhcl.colors(3, \"viridis\")", lang:"r", label:"Base R · works on a phone (Data Lab)"},
            {ex:"[1] \"#000000\" \"#E69F00\" \"#56B4E9\"\n[1] \"#4B0055\" \"#009B95\" \"#FDE333\"", label:"Output", mono:true},
            "The first Okabe-Ito color is black, so for groups you usually take the 2nd and 3rd: orange (`#E69F00`) and sky blue (`#56B4E9`).",
            {h:"Your turn 2 · works on a phone · about 10 minutes"},
            "In the R scratchpad, keep the `survey <- read.csv(…)` lines at the top and delete everything under them. Then type these lines. They redraw your Lesson 7 scatterplot with Okabe-Ito colors, shapes and full labels.",
            {
              code:"cols <- palette.colors(3, \"Okabe-Ito\")[2:3]\nnames(cols) <- c(\"A\", \"B\")\nshapes <- c(A = 19, B = 17)\nplot(score ~ hours, data = survey,\n  col = cols[survey$group], pch = shapes[survey$group],\n  main = \"More study, higher scores\",\n  xlab = \"Hours of study per week\", ylab = \"Test score\")\nlegend(\"topleft\", legend = c(\"A\", \"B\"), col = cols,\n  pch = shapes, title = \"Group\")",
              lang:"r",
              label:"Type this"
            },
            "**Expected:** the scatterplot with group A as orange dots and group B as sky-blue triangles, a legend in the top-left corner, and your title and axis labels. `[2:3]` keeps the 2nd and 3rd colors, and `names(cols) <- …` names them A and B, so `cols[survey$group]` works as in Lesson 7. Then type `cols` on its own line and run, to see the two hex codes."
          ]
        },
        {
          h:"Themes: everything that isn’t data",
          body:[
            "A [[ggplot-theme|theme]] controls the parts that aren’t data: the background, grid lines, fonts and where the legend goes. A complete theme changes everything at once; `theme()` changes single parts:",
            {
              code:"p + theme_minimal()\np + theme_bw(base_size = 14)\np +\n  theme_minimal(base_size = 14) +\n  theme(legend.position = \"bottom\")",
              lang:"r",
              label:"R with the tidyverse · needs a computer"
            },
            {
              table:[
                ["Theme", "Look"],
                ["`theme_gray()`", "The default: gray panel, white grid"],
                ["`theme_bw()`", "White panel with a border and grid"],
                ["`theme_minimal()`", "No border or background; light grid"],
                ["`theme_classic()`", "Axis lines, no grid, like many journals"]
              ]
            },
            "`base_size = 14` makes all the text bigger, a quick win for slides and phone screens. `legend.position = \"bottom\"` moves the legend under the chart, which suits narrow screens. Add `theme()` **after** the complete theme: a complete theme added later resets everything, including your change.",
            "In base R, `par()` sets the look for the charts that follow. `par(cex = 1.3)` makes text and points 1.3 times bigger, and `las = 1` turns the numbers on the y-axis so they read across.",
            {h:"Your turn 3 · works on a phone · about 6 minutes"},
            "In the R scratchpad, keep the `survey <- read.csv(…)` lines at the top and delete everything under them. Then type these two lines and run:",
            {code:"par(cex = 1.3)\nbarplot(table(survey$answer), main = \"Answers\", las = 1)", lang:"r", label:"Type this"},
            "**Expected:** a bar chart with bigger text than usual, and y-axis numbers (0 to 6) that read across instead of up. Run it again without `las = 1` and compare the y-axis."
          ]
        },
        {
          h:"Saving charts with ggsave()",
          body:[
            "`ggsave()` writes a chart to a file. The file’s extension picks the format:",
            {
              code:"ggsave(\"scores.png\", plot = p,\n  width = 16, height = 10, units = \"cm\", dpi = 300)\nggsave(\"scores.pdf\", plot = p,\n  width = 16, height = 10, units = \"cm\")",
              lang:"r",
              label:"R with the tidyverse · needs a computer"
            },
            {
              list:[
                "**PNG** is a **pixel** image: a grid of colored dots, for web pages, slides and documents. **[[dpi]]** means “dots per inch”: how many pixels go into each inch. So the width in pixels is inches × dpi. 16 cm is 16 ÷ 2.54 = 6.3 inches, and 6.3 × 300 ≈ 1,890 pixels.",
                "**PDF** and **SVG** are **vector** formats: they store shapes, not dots, so they stay sharp at any size. They are good for print. (SVG needs the svglite package.)",
                "Without `plot =`, `ggsave()` saves the last chart you looked at. Naming the chart is safer in scripts.",
                "Without `width` and `height`, the size comes from your plot window, so it changes from day to day. Set them, and you get the same file every time."
              ]
            },
            "In base R you save with `png()` … `dev.off()` (Unit 8, on a computer). `png(\"scores.png\", width = 1890, height = 1181)` sets the size in pixels.",
            {
              warn:"Avoid saving charts by screenshot or copy and paste for anything you will update. `ggsave()` in a script makes the same file every time from the same data. That is a first step toward the reproducible reports of Lesson 9."
            },
            {h:"Your turn 4 · works on a phone · about 4 minutes"},
            "In the scratchpad, let R do the pixel arithmetic. Type these two lines: the width and the height in pixels of a chart saved 16 cm by 10 cm at 300 dpi.",
            {code:"16 / 2.54 * 300\n10 / 2.54 * 300", lang:"r", label:"Type this"},
            {ex:"[1] 1889.764\n[1] 1181.102", label:"Expected output", mono:true},
            "So the PNG is about 1,890 × 1,181 pixels. Change 300 to 150, a lower resolution, and the pixels halve."
          ]
        },
        {
          h:"Before you share a chart",
          body:[
            "Check each chart against this list. It takes a minute, and readers notice.",
            {
              list:[
                "The title states the point; the subtitle or caption says what data and how many.",
                "Axis labels have words and units, not column names.",
                "A bar chart’s axis starts at 0 ({{axes-baselines|Unit 4}}).",
                "Groups differ in shape or label as well as color, and the colors are color-blind-safe ({{colour-in-charts|color in charts}}).",
                "Text is big enough on a phone.",
                "The chart has alt text, and it was saved from code at a fixed size."
              ]
            },
            {
              key:"Polish is part of honesty: a title that states the point, labels with units, safe colors and a zero baseline for bars. In ggplot2 use `labs()`, a scale, a theme and `ggsave()`; in base R, `main`, `xlab`, `ylab`, `palette.colors()` and `par()`."
            }
          ]
        }
      ],
      try:[
        {
          id:"t3u8-l5-x1",
          type:"mcq",
          q:"Kenji’s chart maps `color = group`. The legend title says “group” and he wants “Study group”. Which addition does that?",
          options:[
            {t:"`labs(color = \"Study group\")`", ok:true, why:"Each mapped aesthetic’s legend is labeled through labs(), using the aesthetic’s name: color here."},
            {t:"`labs(legend = \"Study group\")`", why:"There’s no `legend` label; legends are named after the aesthetic they explain (color, fill, shape…)."},
            {t:"`labs(title = \"Study group\")`", why:"That sets the chart’s title, not the legend’s."},
            {t:"`theme(legend.position = \"Study group\")`", why:"legend.position moves the legend (\"bottom\", \"none\"…); it doesn’t set its text."}
          ],
          after:0
        },
        {
          id:"t3u8-l5-x9",
          type:"mcq",
          q:"In base R, Ana wants two colors for groups A and B that most people with color vision deficiency can tell apart. Which line gives them?",
          options:[
            {
              t:"`palette.colors(3, \"Okabe-Ito\")[2:3]`",
              ok:true,
              why:"Right. The Okabe-Ito palette was designed for color vision deficiency. Its first color is black, so `[2:3]` takes orange and sky blue."
            },
            {t:"`c(\"red\", \"green\")`", why:"Red and green are the pair that the most common kinds of color vision deficiency confuse."},
            {
              t:"`c(\"darkgreen\", \"darkred\")`",
              why:"Dark green and dark red differ mainly in red and green, which many people with color vision deficiency can’t tell apart."
            },
            {
              t:"`rainbow(2)`",
              why:"`rainbow()` spreads colors evenly around the color wheel. It isn’t designed for color vision deficiency, and with more groups its reds and greens clash."
            }
          ],
          after:1
        },
        {
          id:"t3u8-l5-x10",
          type:"mcq",
          q:"Kenji will show a ggplot2 chart on slides and on phones, and the text is too small. What is the quickest fix?",
          options:[
            {t:"Add `theme_minimal(base_size = 16)`", ok:true, why:"`base_size` makes all the text in the theme bigger at once: titles, labels and legend."},
            {t:"Add `labs(size = 16)`", why:"`labs()` sets the text of labels (and the legend title for a size mapping), not how big the text is."},
            {t:"Save it with a higher `dpi`", why:"Higher dpi gives more pixels, but the text stays the same size compared with the chart."},
            {t:"Use `geom_point(size = 16)`", why:"That makes the points huge and leaves the text as it was."}
          ],
          after:2
        },
        {
          id:"t3u8-l5-x8",
          type:"sort",
          q:"Pixel image or vector image?",
          buckets:["Pixel (like PNG)", "Vector (like PDF or SVG)"],
          items:[
            {t:"Stores a grid of colored dots", b:0, why:"A pixel image is a grid of dots; its sharpness depends on how many."},
            {t:"Stores shapes, so it stays sharp at any size", b:1, why:"Vector formats describe lines and letters as shapes, which can be drawn at any size."},
            {t:"Its size can be given in dpi", b:0, why:"dpi (dots per inch) only makes sense for an image made of dots."},
            {t:"Good for a printed poster that will be enlarged", b:1, why:"A vector chart doesn’t blur when it is enlarged."},
            {t:"Can blur when you enlarge it a lot", b:0, why:"Enlarging a pixel image spreads the same dots over more space."}
          ],
          after:3
        },
        {
          id:"t3u8-l5-x2",
          type:"number",
          q:"`ggsave(\"chart.png\", width = 16, height = 10, units = \"cm\", dpi = 300)`. About how many pixels wide is the PNG? (1 inch = 2.54 cm.)",
          answer:1890,
          tol:3,
          unit:"pixels",
          why:"16 cm ÷ 2.54 = 6.30 inches; 6.30 × 300 dots per inch ≈ 1,890 pixels. (The saved file may be 1,889 or 1,890 pixels wide, depending on how the saving tool rounds.)",
          wrongs:[
            {v:4800, tol:5, why:"That’s 16 × 300: it treats centimeters as inches. Convert to inches first (÷ 2.54)."},
            {v:189, tol:2, why:"That would be at 30 dpi. Check the multiplication: 6.3 × 300."},
            {v:16, tol:0, why:"16 is the width in centimeters, not pixels."}
          ],
          after:3
        }
      ],
      apply:{
        intro:"Task 1 **works on a phone**. Task 2 **needs a computer** and is optional.",
        tasks:[
          {
            t:"A chart you would share (works on a phone, about 15 minutes)",
            how:[
              "In the R scratchpad, under the `survey` lines, draw a boxplot of score by answer: `boxplot(score ~ answer, data = survey)`.",
              "Polish it. Add a title that states a point, such as “Yes answers went with higher scores”, and a `sub` line about the data. Add axis labels, colors from `palette.colors(4, \"Okabe-Ito\")[2:4]` in `col`, and `las = 1`.",
              "Check it against the list in the last section. Write one line of alt text for it, such as “Boxplot: the Yes group’s scores are highest; the No group’s are lowest.”",
              "Take a screenshot if you want to keep it."
            ],
            write:"My title… My alt text… What I changed after checking the list…"
          },
          {
            t:"Polish and save a ggplot2 chart (needs a computer, about 20 minutes)",
            how:[
              "In RStudio, make the scatterplot `p` from the first section, with `labs()`.",
              "Add `scale_color_viridis_d(end = 0.8)` and `theme_minimal(base_size = 14) + theme(legend.position = \"bottom\")`.",
              "Save it with `ggsave(\"scores.png\", plot = p, width = 16, height = 10, units = \"cm\", dpi = 300)` and open the file. Check its size in pixels in your file viewer’s properties: about 1,890 × 1,181.",
              "Save it again as `scores.pdf`, zoom in on both files, and compare how sharp they stay."
            ]
          }
        ],
        proof:"A polished base R chart with a title that states a point, axis labels, safe colors and one line of alt text. On a computer, also a saved PNG of a ggplot2 chart at 16 × 10 cm and 300 dpi."
      }
    },
    {
      id:"t3u8-l10",
      title:"Reproducible reports with Quarto",
      minutes:85,
      hook:{
        q:"Sione’s report quotes a mean score of 67.4, typed in by hand, along with a pasted chart. Then two late survey responses arrive. With a Quarto report, what does updating the numbers and chart take?",
        options:[
          "Retyping every number and re-pasting every chart",
          "Rendering the report again: the code recomputes every number and redraws every chart",
          "Nothing: Quarto watches the file and edits the old PDF",
          "Rewriting the analysis code from scratch"
        ],
        answer:1,
        reveal:"**Render again.** In a Quarto report the numbers and charts aren’t pasted; they’re produced by code inside the document each time it is rendered. New data in, render, and every figure updates, with no copying mistakes. This lesson shows how a Quarto report works, and lets you try the same idea in the Data Lab."
      },
      goals:[
        "Explain what makes an analysis reproducible, and how copied numbers go out of date",
        "Name the parts of a Quarto document: YAML header, Markdown text, code chunks, chunk options and inline code",
        "Say what happens when a Quarto report is rendered, and why it must load its own packages and data",
        "Build sentences from data with `paste()`, the idea behind inline code, and rerun them on new data",
        "Use the habits that keep work reproducible: relative paths, `set.seed()` and a record of versions"
      ],
      read:[
        {book:"r4ds", where:"Chapter 28, “Quarto”: Sections 28.2 “Quarto basics”, 28.5 “Code chunks” and 28.10 “YAML header”; and Chapter 29, “Quarto formats”"},
        {book:"dcss", where:"R for Social Scientists: “Getting started with R Markdown (Optional)”, the older format that Quarto replaces, which works the same way"}
      ],
      learn:[
        {
          h:"What a reproducible report is",
          body:[
            {lead:"A report is reproducible when anyone with the same data and code gets exactly the same results."},
            "**Time for this lesson:** about 25 minutes of reading and about 60 minutes of practice on a phone. The practice time covers the three Your turn tasks, the Try questions, the check questions and Apply task 1, which all **work on a phone**. Rendering a real report (Apply task 2) **needs a computer** and is optional, so it is not in this time (it takes about 30 minutes more).",
            "Here is how a report usually breaks. Numbers are copied by hand from R into a document, and charts are pasted in. Then one data value changes, and nobody is sure which numbers are current. An analysis is **[[reproducible-analysis|reproducible]]** when someone else, or you next year, can take the same data and code and get exactly the same results.",
            "**[[quarto|Quarto]]** solves this by keeping the text, the code and the results in one file. It is a free, open-source publishing system from Posit that works with R, Python and Julia. Recent versions of RStudio include it. It replaces R Markdown, which works the same way and which you will still see in older material.",
            "A Quarto document is a plain text file ending `.qmd`. It has three kinds of content:",
            {
              ol:[
                "A **[[yaml-header|YAML header]]** between two `---` lines: the title, the author, the output format. YAML is a simple format for settings: `name: value`, one per line.",
                "**Text** written in **[[markdown|Markdown]]**: plain text with a few simple marks. `## Results` makes a heading, `**bold**` makes bold text, and a line starting `- ` makes a list item.",
                "**[[code-chunk|Code chunks]]**: R code between a line of three backticks followed by `{r}`, and a closing line of three backticks. The code runs each time the document is built."
              ]
            },
            "And one more trick: **[[inline-code|inline code]]**, a little R inside a sentence, which is replaced by its result. That is how a number in the text stays in step with the data. You can try the idea in the Data Lab with `paste()`, which glues text and values into one sentence.",
            {h:"Your turn 1 · works on a phone · about 8 minutes"},
            "In the R scratchpad, keep the `survey <- read.csv(…)` lines at the top and delete everything under them. Then type these two lines and run:",
            {lab:"dl-scratch", t:"Open the R scratchpad, a blank page for your own R code (works on a phone). To come back, use your browser’s Back button."},
            "If your scratchpad is empty, copy the survey lines from Lesson 1 again. Here they are: tap **Copy** and paste them at the top of the box.",
            {
              code:"survey <- read.csv(text = \"id,group,age,hours,score,answer\n1,A,24,3,61,Yes\n2,A,31,5,70,Yes\n3,B,45,2,55,No\n4,B,29,6,78,Yes\n5,A,38,4,66,Unsure\n6,B,52,1,49,No\n7,A,27,7,83,Yes\n8,B,33,5,72,Unsure\n9,A,41,3,60,No\n10,B,36,8,88,Yes\n11,A,22,2,52,No\n12,B,30,6,75,Yes\")",
              lang:"r",
              label:"Copy this (the data, from Lesson 1)"
            },
            {code:"paste(\"We asked\", nrow(survey), \"people.\")\npaste(\"The mean score was\", round(mean(survey$score), 1))", lang:"r", label:"Type this"},
            {ex:"[1] \"We asked 12 people.\"\n[1] \"The mean score was 67.4\"", label:"Expected output", mono:true},
            "`paste()` puts a space between its parts. Now write a third sentence of your own that says how many people answered Yes, using `sum(survey$answer == \"Yes\")`. Expected: `[1] \"6 of 12 people answered Yes.\"` The answer code is at the start of the next section."
          ]
        },
        {
          h:"A Quarto report, in outline",
          body:[
            "**Answer to Your turn 1.** `paste(sum(survey$answer == \"Yes\"), \"of\", nrow(survey), \"people answered Yes.\")`.",
            "Here is a whole small report. The numbers in its sentences come from inline code, as your `paste()` lines did:",
            {
              code:"---\ntitle: \"Study hours and scores\"\nauthor: \"Priya Nair\"\ndate: today\nformat: html\n---\n\n## Data\n\n```{r}\n#| label: setup\n#| message: false\nlibrary(tidyverse)\nsurvey <- read_csv(\"survey.csv\")\n```\n\nWe asked `r nrow(survey)` people how many hours\nthey study each week.\n\n## Results\n\n```{r}\n#| label: fig-scores\n#| fig-cap: \"Score against weekly study hours.\"\n#| fig-alt: \"Scatterplot: scores rise with study hours.\"\n#| echo: false\nggplot(survey, aes(x = hours, y = score)) +\n  geom_point()\n```\n\nThe mean score was `r round(mean(survey$score), 1)`.",
              lang:"txt",
              label:"Quarto file (report.qmd) · read it here; rendering needs a computer"
            },
            {
              list:[
                "`format: html` makes a web page. `docx` makes a Word file. `pdf` makes a PDF through **LaTeX**, a typesetting program you install separately (Quarto suggests TinyTeX: `quarto install tinytex`). `typst` makes a PDF with the Typst program that comes inside Quarto, so there is nothing extra to install.",
                "Lines starting `#|` inside a chunk are **[[chunk-option|chunk options]]**. `label` names the chunk. `message: false` hides messages such as the tidyverse start-up list. `echo: false` hides the code but shows its result. `eval: false` shows the code without running it. `include: false` runs it but shows nothing.",
                "`fig-cap` gives a figure a caption, and `fig-alt` gives it alt text for screen readers. A label starting `fig-` makes it a numbered figure.",
                "Inline code is written as `r nrow(survey)` between single backticks. Here it becomes “We asked 12 people”, and the mean sentence becomes 67.4. Add two responses and render again: both sentences update."
              ]
            },
            "Notice that the report reads `survey.csv` with a short name, not `C:/Users/…/Desktop/survey.csv`. A short name like this is a **[[relative-path|relative path]]**: R looks for the file in the report’s own folder. Copy the folder to another computer and it still works."
          ]
        },
        {
          h:"Render: what happens when you press the button",
          body:[
            "In RStudio, click **Render** (or press [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:K]]; [[kbd:Cmd]] + [[kbd:Shift]] + [[kbd:K]] on a Mac). Two programs do the work. **knitr** runs every R chunk from top to bottom, in a **fresh** R session, and writes a Markdown file with the results in place. Then **Pandoc** turns that file into HTML, Word or PDF.",
            {
              fig:"<svg viewBox=\"0 0 340 396\"><defs><marker id=\"u8a6\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10 Z\"/></marker></defs><rect class=\"d-gold\" x=\"60\" y=\"8\" width=\"220\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"28\" text-anchor=\"middle\">report.qmd</text><text class=\"s\" x=\"170\" y=\"45\" text-anchor=\"middle\">text + code chunks + YAML</text><path class=\"d-ink\" d=\"M170 56 L170 82\" stroke-width=\"2\" marker-end=\"url(#u8a6)\"/><rect class=\"d-lup\" x=\"60\" y=\"84\" width=\"220\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"104\" text-anchor=\"middle\">knitr</text><text class=\"s\" x=\"170\" y=\"121\" text-anchor=\"middle\">runs every R chunk</text><path class=\"d-ink\" d=\"M170 132 L170 158\" stroke-width=\"2\" marker-end=\"url(#u8a6)\"/><rect class=\"d-sage\" x=\"60\" y=\"160\" width=\"220\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"180\" text-anchor=\"middle\">report.md</text><text class=\"s\" x=\"170\" y=\"197\" text-anchor=\"middle\">text + code + results</text><path class=\"d-ink\" d=\"M170 208 L170 234\" stroke-width=\"2\" marker-end=\"url(#u8a6)\"/><rect class=\"d-lup\" x=\"60\" y=\"236\" width=\"220\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"256\" text-anchor=\"middle\">Pandoc</text><text class=\"s\" x=\"170\" y=\"273\" text-anchor=\"middle\">converts the document</text><path class=\"d-ink\" d=\"M170 284 L170 310\" stroke-width=\"2\" marker-end=\"url(#u8a6)\"/><rect class=\"d-rose\" x=\"20\" y=\"312\" width=\"92\" height=\"36\" rx=\"8\" stroke-width=\"2\"/><text x=\"66\" y=\"335\" text-anchor=\"middle\">HTML</text><rect class=\"d-rose\" x=\"124\" y=\"312\" width=\"92\" height=\"36\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"335\" text-anchor=\"middle\">PDF</text><rect class=\"d-rose\" x=\"228\" y=\"312\" width=\"92\" height=\"36\" rx=\"8\" stroke-width=\"2\"/><text x=\"274\" y=\"335\" text-anchor=\"middle\">Word</text><text class=\"s\" x=\"170\" y=\"370\" text-anchor=\"middle\">Press Render (or run quarto render)</text><text class=\"s\" x=\"170\" y=\"386\" text-anchor=\"middle\">and the whole chain runs again</text></svg>",
              alt:"Vertical flow: report.qmd (text, code chunks and YAML) goes to knitr (runs every R chunk). That produces report.md (text, code and results). Then Pandoc (converts the document) produces HTML, PDF or Word.",
              cap:"What happens when you render a Quarto document."
            },
            "Because rendering starts from a fresh session, the report only works if the file itself loads its packages and reads its data. Something you loaded in the Console earlier doesn’t count. That is a good thing: if it renders, the code in the file really does produce the results.",
            "The Data Lab works the same way: each press of **▶ Run** starts fresh, and only the code in the box counts. So you can see the “render again” idea there. Add two late responses to the survey and rerun your sentences.",
            {h:"Your turn 2 · works on a phone · about 8 minutes"},
            "In the scratchpad, keep your `survey` lines and your two `paste()` lines from Your turn 1. **Between** them, add these lines. `rbind()` (“row bind”) adds rows to a data frame; the new rows need the same columns.",
            {
              code:"new <- data.frame(id = c(13, 14), group = c(\"A\", \"B\"),\n  age = c(35, 28), hours = c(9, 3), score = c(90, 58),\n  answer = c(\"Yes\", \"No\"))\nsurvey <- rbind(survey, new)",
              lang:"r",
              label:"Type this"
            },
            {ex:"[1] \"We asked 14 people.\"\n[1] \"The mean score was 68.4\"", label:"Expected output", mono:true},
            "You didn’t retype a number: both sentences changed because the data changed. Check the mean by hand: the 12 scores add up to 809, so (809 + 90 + 58) ÷ 14 = 957 ÷ 14 = 68.36, which rounds to 68.4."
          ]
        },
        {
          h:"Habits that keep work reproducible",
          body:[
            {
              list:[
                "**Keep raw data raw** ({{raw-data-raw|Unit 2}}): read the original file and do every cleaning step in code, never by hand in the data.",
                "**Load packages at the top** of each script or report, so it runs from a fresh start.",
                "**Use relative paths** inside a project folder (Unit 8, Lesson 2), not paths that exist only on your computer.",
                "**Set a seed** with `set.seed()` before anything random, so a simulation gives the same result each time (Unit 6).",
                "**Record versions.** `sessionInfo()` prints your R version and the packages in use. Results can change slightly when packages update.",
                "**Track changes** with Git (Track 2) if the project matters."
              ]
            },
            {h:"Your turn 3 · works on a phone · about 6 minutes"},
            "In the scratchpad, delete everything and type these lines. Run them twice.",
            {code:"set.seed(42)\nsample(1:12, 3)\nsample(1:12, 3)\nR.version.string", lang:"r", label:"Type this"},
            {code:"[1]  1  5 12\n[1]  9 10  4\n[1] \"R version 4.6.0 (2026-04-24)\"", lang:"txt", label:"Expected output (the version line may differ if the Data Lab has been updated)"},
            "`sample(1:12, 3)` picks 3 of the 12 survey ids at random, as you might when choosing people to interview. Each run gives the **same** two picks, because the seed restarts the random numbers at the same place. Delete the `set.seed(42)` line and run twice more: now the picks change every time. `R.version.string` is the line to copy into your notes as the version you used."
          ]
        },
        {
          h:"Reproducible is not the same as correct",
          body:[
            "A reproducible report can rebuild the same mistake perfectly every time. Reproducibility doesn’t make an analysis right. It makes mistakes findable and fixable, because every number can be traced back to the line of code that made it. Lesson 10 adds checks for correctness.",
            {
              tip:"No computer today? You can still plan a report on paper or in a notes app. Write the question, the data source, and each step as a verb (read, filter, mutate, summarize). Add the chart you would draw and the sentence it supports, and mark every number that should come from inline code. That is the skeleton of every Quarto report."
            },
            {
              key:"Quarto keeps text, code and results in one `.qmd` file. Rendering reruns every chunk in a fresh session, and inline code puts computed values into sentences. So new data in, render, and every number and chart updates. Reproducible doesn’t mean correct, but it makes every number traceable."
            }
          ]
        }
      ],
      try:[
        {
          id:"t3u8-l5-x3",
          type:"sort",
          q:"In a Quarto `.qmd` file, where does each line belong?",
          buckets:["YAML header", "Code chunk", "Markdown text"],
          items:[
            {t:"`title: \"Study hours and scores\"`", b:0, why:"Document settings like the title go in the YAML header between --- lines."},
            {t:"`format: html`", b:0, why:"The output format is a YAML setting."},
            {t:"`#| echo: false`", b:1, why:"Lines starting #| are chunk options, at the top of a code chunk."},
            {t:"`survey <- read_csv(\"survey.csv\")`", b:1, why:"R code to run goes in a chunk."},
            {t:"`## Results`", b:2, why:"A Markdown heading in the text."},
            {t:"`The mean score was **67.4**.`", b:2, why:"Ordinary prose with Markdown bold. (Better still, compute the number with inline code.)"}
          ],
          after:1
        },
        {
          id:"t3u8-l5-x5",
          type:"match",
          q:"Match each chunk option to what you’ll see in the rendered report.",
          pairs:[
            ["`echo: false`", "The result, but not the code", "Hides the code; the chunk still runs and shows output."],
            ["`eval: false`", "The code, but it isn’t run", "Useful for showing an example without running it."],
            ["`include: false`", "Nothing, though the code runs", "Good for setup chunks whose objects are used later."],
            ["`message: false`", "Output without R’s messages", "Hides notes such as the tidyverse start-up list."]
          ],
          after:1
        },
        {
          id:"t3u8-l5-x4",
          type:"order",
          q:"Put the steps of rendering a Quarto report in order.",
          items:[
            {t:"You write report.qmd: YAML, text and R chunks", why:"Everything starts from the plain-text source file."},
            {t:"You click Render (or run quarto render)", why:"Rendering is what triggers the rest."},
            {t:"knitr runs every R chunk, top to bottom, in a fresh session", why:"The code runs first, so results are current."},
            {t:"knitr writes a Markdown (.md) file with text, code and results", why:"The results are woven into the text."},
            {t:"Pandoc converts it into HTML, Word or PDF", why:"Pandoc does the final conversion into the format in the YAML."}
          ],
          after:2
        },
        {
          id:"t3u8-l5-x6",
          type:"mcq",
          q:"Yến, a master’s student in information engineering, has a Quarto report that renders on her laptop but fails on a colleague’s with `could not find function \"read_csv\"`. In RStudio’s Console she had run `library(tidyverse)` before rendering, and the report has no library line. What’s the fix?",
          options:[
            {
              t:"Add `library(tidyverse)` in a chunk at the top of the report",
              ok:true,
              why:"Rendering starts a fresh R session that doesn’t see what was loaded in the Console. A report must load its own packages (and the colleague needs them installed)."
            },
            {t:"Ask the colleague to restart their computer", why:"A restart doesn’t load packages. The report itself needs the library() line."},
            {t:"Switch the format from html to pdf", why:"The format only affects the final conversion; the R code fails before that."},
            {t:"Replace the code chunk with the numbers typed by hand", why:"That would “work” but loses reproducibility, which is the point of the report."}
          ],
          after:2
        },
        {
          id:"t3u8-l5-x7",
          type:"explain",
          q:"Explain why writing a report in Quarto, with inline code such as `r nrow(survey)`, is more reproducible than copying numbers and charts from R into a word-processor document.",
          model:"When numbers and charts are copied by hand, one change to the data leaves nobody sure which figures are current. In Quarto, text, code and results are in one `.qmd` file. Rendering runs every chunk from top to bottom in a fresh session. So the file must load its own packages and read its own data. Inline code puts computed values straight into sentences. Change the data and render again, and every number and chart updates. Reproducible doesn’t mean correct, but every number can be traced to its code.",
          points:[
            "Says copied numbers can go out of date without anyone noticing",
            "Says Quarto keeps text, code and results in one file",
            "Explains that rendering reruns everything from a fresh session",
            "Says inline code and charts update automatically when the data change"
          ],
          after:2
        }
      ],
      apply:{
        intro:"Task 1 **works on a phone**. Task 2 **needs a computer** and is optional.",
        tasks:[
          {
            t:"Plan a reproducible report (works on a phone, about 15 minutes)",
            how:[
              "Pick a question about data you care about: club attendance, household spending, a class survey.",
              "In a notes app, write the YAML lines (`title:`, `format: html`) between two `---` lines, then one `##` heading per section.",
              "Under each heading, write the steps as verbs (read, filter, mutate, summarize, ggplot), and the sentence each result will support.",
              "Mark every number in your sentences that should come from inline code, and write the R code for one of them. Test that one with `paste()` in the R scratchpad."
            ],
            write:"My report plan… The inline code for one number, and what paste() printed…"
          },
          {
            t:"Render a Quarto report (needs a computer, about 30 minutes)",
            how:{
              win:[
                "On Windows 10 or 11, in RStudio: **File → New File → Quarto Document…**, give it a title, choose HTML, click **Create**",
                "Replace the content with this lesson’s report outline and save it as report.qmd in a new folder",
                "Put survey.csv in the same folder: choose **Session → Set Working Directory → To Source File Location**, then in the Console run the `survey <- read.csv(…)` lines from Lesson 1 and `write.csv(survey, \"survey.csv\", row.names = FALSE)`",
                "Click **Render** ([[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:K]])",
                "Change one score in survey.csv, render again, and check that the mean sentence changes"
              ],
              mac:[
                "In RStudio: **File → New File → Quarto Document…**, choose HTML, click **Create**",
                "Paste the report outline and save it as report.qmd in a new folder",
                "Put survey.csv in the same folder: choose **Session → Set Working Directory → To Source File Location**, then in the Console run the `survey <- read.csv(…)` lines from Lesson 1 and `write.csv(survey, \"survey.csv\", row.names = FALSE)`",
                "Click **Render** ([[kbd:Cmd]] + [[kbd:Shift]] + [[kbd:K]])",
                "Change one score in survey.csv, render again, and watch the numbers update"
              ],
              chromeos:[
                "In a Posit Cloud RStudio project, use **File → New File → Quarto Document…**",
                "If RStudio offers to install packages it needs (such as rmarkdown), accept",
                "Paste the outline, save as report.qmd in the project folder with survey.csv, and click **Render**",
                "The HTML report opens in the Viewer or a new browser tab"
              ],
              phone:[
                "Rendering needs R on a computer or in Posit Cloud. On a phone, do task 1 instead.",
                "If you try Posit Cloud in a phone browser, the ChromeOS steps work, but expect a small screen."
              ]
            }
          }
        ],
        proof:"A written report plan with each computed number marked, and one sentence built with `paste()` in the scratchpad. On a computer, also a rendered report whose numbers changed after you edited the data."
      }
    },
    {
      id:"t3u8-l6",
      title:"Checking AI-made statistics, code and charts",
      minutes:120,
      hook:{
        q:"Priya pastes her 12-person survey into an AI chatbot that has no tool for running code, and asks for the mean score. It replies: “The mean score is 68.2.” Where did that number come from?",
        options:[
          "It added the 12 scores and divided by 12, as a calculator would",
          "It wrote a likely-looking answer; without running code, no calculation is guaranteed",
          "It found the survey online and copied a published mean",
          "It rounded the true mean, so 68.2 is right to one decimal place"
        ],
        answer:1,
        reveal:"**It wrote a likely-looking answer.** A chat model produces text one piece at a time. It may get small sums right, but unless it runs code, nothing guarantees the number, and here it’s wrong: 809 ÷ 12 ≈ 67.4. Some assistants can run code and show it, and then you can check that code. This lesson shows how to check AI-written R, AI statistics and AI charts, and how to record what you did."
      },
      goals:[
        "Say what AI assistants do well and badly in data work, and why",
        "Test AI-written R on a small known case, and check rows, missing values and every line",
        "Catch made-up numbers, wrong tests, misread p-values and invented citations",
        "Find wrong summaries, cut axes and poor color choices in AI-made charts",
        "Keep an AI log, record versions, and write a short disclosure statement"
      ],
      read:[
        {book:"r4ds", where:"Chapter 8, “Workflow: getting help”: section “Making a reprex” (small, self-contained examples that reproduce a problem)"},
        {book:"ostat", where:"Chapter 10, Section 10.4 “Matched or Paired Samples”"},
        {book:"wilke", where:"Chapter 17, “The principle of proportional ink”, and Chapter 19, “Common pitfalls of color use”"},
        {book:"missing", where:"“Agentic Coding” → What to watch out for"}
      ],
      learn:[
        {
          h:"What AI assistants do well, and badly, with data",
          body:[
            {lead:"AI assistants are fast, fluent helpers for data work. They’re also confident when they’re wrong, and they never see your data the way you do."},
            "**Time for this lesson:** about 30 minutes of reading and about 90 minutes of practice on a phone. The practice time covers the three Your turn tasks, the Try questions, the check questions and all three Apply tasks (about 50 minutes of them). Everything **works on a phone** except the optional computer part of Apply task 2.",
            "Chatbots and coding assistants run on [[large-language-model|large language models]] (Track 1, Unit 6 explains how in {{ai-chatbot-accuracy}}). Some only write text. Others can also **run code** in a sandbox and show you the code and its output. Either way, what comes back is a draft to check, not a result to quote.",
            {
              table:[
                ["Usually helpful", "Check every time"],
                ["Explaining an error message or a function", "Any number stated without code behind it"],
                ["Drafting code that you then read and test", "Code that runs but answers a different question"],
                ["Translating between R, Python and SQL", "Missing values, odd codes and repeated rows"],
                ["Suggesting chart types and labels", "Which statistical test fits your design"],
                ["Writing comments and documentation", "References, quotes and “studies show” claims"]
              ]
            },
            "The pattern: an assistant knows what code *usually* looks like, not what *your* file contains. It doesn’t know that 99 means “no answer”, that one person has three rows, or that before and after scores come from the same people. It can also invent functions and arguments (Track 2, Unit 11 covers AI code in general: {{ai-code-review}}).",
            {
              warn:"Think before you paste. Data about people (names, health, grades) may not be yours to upload to an outside service. Follow your organization’s rules. Give the assistant only the column names or invented sample rows, and run the code on the real data yourself."
            },
            {key:"The assistant drafts; you verify. Responsibility for every number stays with you."}
          ]
        },
        {
          h:"Test the code on a small known case",
          body:[
            {lead:"The fastest way to catch wrong code is to run it on data so small that you already know the answer."},
            "Amara asks an assistant for base R that shows, for each group, the share of people giving each answer. It replies:",
            {code:"tab <- table(survey$group, survey$answer)\nprop.table(tab)", lang:"r", label:"Base R · AI-written · works on a phone"},
            {code:"   \n            No     Unsure        Yes\n  A 0.16666667 0.08333333 0.25000000\n  B 0.16666667 0.08333333 0.25000000", lang:"txt", label:"Output"},
            "It runs, and “a quarter of group A said Yes” sounds believable. Before trusting it, Amara makes a **[[known-case-test|known case]]**: four rows where she knows the answer. Group A has one Yes and one No (50% Yes); group B has two Yes (100%).",
            {
              code:"test <- data.frame(\n  group  = c(\"A\", \"A\", \"B\", \"B\"),\n  answer = c(\"Yes\", \"No\", \"Yes\", \"Yes\")\n)\nprop.table(table(test$group, test$answer))",
              lang:"r",
              label:"Base R · works on a phone (Data Lab)"
            },
            {ex:"   \n      No  Yes\n  A 0.25 0.25\n  B 0.00 0.50", label:"Output", mono:true},
            "The code says group B is 50% Yes; she knows it is 100%. `prop.table()` divided every count by the **whole table’s** total (4), not by each group’s total. You met the fix in Lesson 4: `margin = 1` divides each row by its own total. A [[sanity-check|sanity check]] catches it too: each group’s shares must add up to 1, and `rowSums(prop.table(tab))` shows that the AI’s rows add up to only 0.5.",
            {
              tip:"Build the known case to catch likely mistakes: unequal group sizes, a missing value, a value exactly on a boundary. The Data Lab works the same way: every challenge is checked again on a second, hidden file."
            },
            {h:"Your turn 1 · works on a phone · about 8 minutes"},
            "In the R scratchpad, keep the `survey <- read.csv(…)` lines at the top and delete everything under them. Type the four `test` lines from above, then run the AI’s line and the fixed line on them:",
            {lab:"dl-scratch", t:"Open the R scratchpad, a blank page for your own R code (works on a phone). To come back, use your browser’s Back button."},
            "If your scratchpad is empty, copy the survey lines from Lesson 1 again. Here they are: tap **Copy** and paste them at the top of the box.",
            {
              code:"survey <- read.csv(text = \"id,group,age,hours,score,answer\n1,A,24,3,61,Yes\n2,A,31,5,70,Yes\n3,B,45,2,55,No\n4,B,29,6,78,Yes\n5,A,38,4,66,Unsure\n6,B,52,1,49,No\n7,A,27,7,83,Yes\n8,B,33,5,72,Unsure\n9,A,41,3,60,No\n10,B,36,8,88,Yes\n11,A,22,2,52,No\n12,B,30,6,75,Yes\")",
              lang:"r",
              label:"Copy this (the data, from Lesson 1)"
            },
            {
              code:"prop.table(table(test$group, test$answer))\nprop.table(table(test$group, test$answer), margin = 1)",
              lang:"r",
              label:"Type these (after the test lines)"
            },
            {ex:"   \n      No  Yes\n  A 0.25 0.25\n  B 0.00 0.50\n   \n     No Yes\n  A 0.5 0.5\n  B 0.0 1.0", label:"Expected output", mono:true},
            "Only the second matches the answers you worked out by hand: A 50% Yes, B 100%. Now run the fixed line on the real survey: `prop.table(table(survey$group, survey$answer), margin = 1)`. Expected: Yes is 0.5 in both groups."
          ]
        },
        {
          h:"Silent failures: missing values, joins and translations",
          body:[
            "Code can pass a tidy test and still fail on real data, often as a **[[silent-failure|silent failure]]**: no error, wrong answer. After each step, check the rows (`nrow()`), the missing values (`colSums(is.na(survey))`) and the ranges (`range()`). Suppose person 5 left their score blank. Nobody did in this survey, so the second line below makes it blank on purpose:",
            {
              code:"survey$score[survey$id == 5] <- NA\nnrow(survey)\ncolSums(is.na(survey))\nmean(survey$score)\nmean(survey$score, na.omit = TRUE)\nmean(survey$score, na.rm = TRUE)",
              lang:"r",
              label:"Base R · works on a phone (Data Lab)"
            },
            {code:"[1] 12\n    id  group    age  hours  score answer \n     0      0      0      0      1      0 \n[1] NA\n[1] NA\n[1] 67.54545", lang:"txt", label:"Output"},
            "`mean()` gives NA because one score is missing. But `na.omit = TRUE`, a believable argument an assistant might write, is **ignored without any message**: `mean()` accepts extra arguments it doesn’t use. Only `na.rm = TRUE` drops missing values, and then the mean is of 11 people, not 12. Say so in your report.",
            "**Joins** are the other big trap, as Lesson 6 showed: a key that repeats copies rows, and an inner join drops people. An assistant asked for “each person’s mean age, with their visits” may join first and average after. Then the people with many visits count many times. Count rows before and after every join.",
            "Then **read every line** and say what it does. Look up anything you can’t explain with `?` and the function name, such as `?prop.table`. Be suspicious of lines you didn’t ask for: an extra filter, a number typed in (`n <- 12`), `suppressWarnings()`, or `na.rm = TRUE` added without a word.",
            "**Translations.** Assistants often translate code between languages, and the defaults can differ. In Python’s pandas package, `df[\"score\"].mean()` **skips** missing values. R’s `mean(survey$score)` gives NA. With person 5’s blank score, the Python line gives 67.5454… while the R line gives NA. Neither shows an error, so a translation can change a result silently. (The Codex page {{known-case-testing}} has more pandas checks.)",
            {h:"Your turn 2 · works on a phone · about 8 minutes"},
            "In the R scratchpad, keep the `survey <- read.csv(…)` lines at the top and delete everything under them. Then add the `NA` line from above and these three lines, and run:",
            {
              code:"survey$score[survey$id == 5] <- NA\nsum(!is.na(survey$score))\ntapply(survey$score, survey$group, mean)\ntapply(survey$score, survey$group, mean, na.rm = TRUE)",
              lang:"r",
              label:"Type this"
            },
            {ex:"[1] 11\n   A    B \n  NA 69.5 \n   A    B \n65.2 69.5 ", label:"Expected output", mono:true},
            "Group A’s mean is NA until you add `na.rm = TRUE`. Then it is 65.2, from **5** people, not 6. A report should say “11 of 12 people have a score”. Now change `na.rm` to `na.omit` in the last line and run: group A is NA again, with no warning."
          ]
        },
        {
          h:"AI-made statistics: four ways they go wrong",
          body:[
            {lead:"When an assistant reports a statistic, ask where the number came from, whether the method fits, and what the words claim."},
            "**1. Made-up or miscalculated numbers.** A number with no code behind it is a guess until you recompute it. Ask for the code, run it yourself, and check that numbers agree: shares that add to 100%, counts that match the rows, a mean inside the data’s range.",
            "**2. The wrong test.** Assistants match tests to words in your prompt; they can’t see how the data were collected. Six people took a 25-point quiz before and after a workshop. An assistant wrote `t.test(after, before)`, which treats the two columns as unrelated groups. Each pair is the same person, so the test should be [[paired-t-test|paired]] ({{t-tests}}):",
            {
              code:"before <- c(12, 15, 9, 20, 14, 11)\nafter  <- c(14, 16, 11, 23, 15, 13)\nt.test(after, before)$p.value\nt.test(after, before, paired = TRUE)$p.value",
              lang:"r",
              label:"Base R · works on a phone (Data Lab)"
            },
            {ex:"[1] 0.4441919\n[1] 0.001894247", label:"Output", mono:true},
            "Every person improved, by 1 to 3 points, yet the unpaired test gives p ≈ 0.44. Differences *between* people swamp the change. Another classic is `chisq.test()` on percentages. With 20 people per group, 6 versus 12 saying Yes gives p ≈ 0.11 from the counts. But 30% versus 60% typed in as if they were counts gives p ≈ 0.00004. Chi-square needs real counts ({{chi-square-tests}}).",
            "**3. Misread p-values.** AI explanations can repeat the misreadings that the American Statistical Association warned about in 2016 ({{statistical-significance-basics}}):",
            {
              table:[
                ["The AI says", "What’s true"],
                ["“p = 0.03, so there’s a 97% chance the effect is real”", "A p-value isn’t the probability that a hypothesis is true"],
                ["“p = 0.44 proves the workshop does nothing”", "Data compatible with no effect don’t prove there is none"],
                [
                  "“Highly significant, so the effect is big”",
                  "p doesn’t measure size or importance; look at the effect and its interval"
                ]
              ]
            },
            "**4. Invented citations.** In a 2023 study in *Scientific Reports*, 55% of the references GPT-3.5 gave in short literature reviews were fabricated, and 18% of GPT-4’s. Tools have changed since, but a real-looking reference, or even a real link, may not say what the answer claims ([[hallucinated-citation]]). Find each source outside the chatbot, open it and read the relevant part (Track 4, Unit 3 shows how: {{ai-reading-tools}}).",
            {h:"Your turn 3 · works on a phone · about 6 minutes"},
            "In the scratchpad, under your other lines, type the `before` and `after` lines from above. Then compute each person’s change, and test the changes:",
            {code:"after - before\nt.test(after - before)$p.value", lang:"r", label:"Type these (after the before and after lines)"},
            {ex:"[1] 2 1 2 3 1 2\n[1] 0.001894247", label:"Expected output", mono:true},
            "Every change is positive. Testing the six changes against zero gives exactly the paired test’s p-value: a paired test **is** a test of the differences. That is why the pairing matters."
          ]
        },
        {
          h:"AI-made charts",
          body:[
            {lead:"Chart code can run perfectly and still mislead. Check what each bar or point stands for before you look at the shape."},
            "Asked for “a bar chart of the mean score in each group”, an assistant wrote:",
            {code:"ggplot(survey, aes(x = group, y = score)) +\n  geom_col()", lang:"r", label:"R with the tidyverse · needs a computer"},
            "`geom_col()` draws values as they are. When several rows share an x position, it **stacks** them. So each bar is six scores piled up: 392 for A and 417 for B, on a test out of 100. The axis shows the problem, if you read it. Summarize first (Lesson 4), then draw:",
            {
              code:"survey |>\n  summarize(mean_score = mean(score), .by = group) |>\n  ggplot(aes(x = group, y = mean_score)) +\n  geom_col()",
              lang:"r",
              label:"R with the tidyverse · needs a computer"
            },
            {
              code:"tapply(survey$score, survey$group, sum)    # what the stacked bars show\ntapply(survey$score, survey$group, mean)   # what was asked\nbarplot(tapply(survey$score, survey$group, mean), ylim = c(0, 100))",
              lang:"r",
              label:"Base R · works on a phone (Data Lab)"
            },
            {ex:"  A   B \n392 417 \n       A        B \n65.33333 69.50000 ", label:"Output (and a bar chart of the means)", mono:true},
            {
              fig:"<svg viewBox=\"0 0 340 516\"><text x=\"10\" y=\"16\">1. AI’s chart: geom_col() on raw rows</text><text class=\"s\" x=\"10\" y=\"33\">Each bar is 6 scores stacked: totals</text><path class=\"d-ink\" d=\"M64 44 L64 138 L300 138\" fill=\"none\" stroke-width=\"1.5\"/><path class=\"d-soft\" d=\"M60 138.0 L64 138.0\" stroke-width=\"1.5\"/><text class=\"s\" x=\"56\" y=\"142.0\" text-anchor=\"end\">0</text><path class=\"d-soft\" d=\"M60 98.0 L64 98.0\" stroke-width=\"1.5\"/><text class=\"s\" x=\"56\" y=\"102.0\" text-anchor=\"end\">200</text><path class=\"d-soft\" d=\"M60 58.0 L64 58.0\" stroke-width=\"1.5\"/><text class=\"s\" x=\"56\" y=\"62.0\" text-anchor=\"end\">400</text><rect class=\"d-rose\" x=\"110\" y=\"59.6\" width=\"60\" height=\"78.4\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M110 125.8 L170 125.8\" stroke-width=\"1\"/><path class=\"d-ink\" d=\"M110 111.8 L170 111.8\" stroke-width=\"1\"/><path class=\"d-ink\" d=\"M110 98.6 L170 98.6\" stroke-width=\"1\"/><path class=\"d-ink\" d=\"M110 82.0 L170 82.0\" stroke-width=\"1\"/><path class=\"d-ink\" d=\"M110 70.0 L170 70.0\" stroke-width=\"1\"/><text x=\"140\" y=\"53.6\" text-anchor=\"middle\">392</text><text x=\"140\" y=\"155\" text-anchor=\"middle\">A</text><rect class=\"d-rose\" x=\"210\" y=\"54.6\" width=\"60\" height=\"83.4\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M210 127.0 L270 127.0\" stroke-width=\"1\"/><path class=\"d-ink\" d=\"M210 111.4 L270 111.4\" stroke-width=\"1\"/><path class=\"d-ink\" d=\"M210 101.6 L270 101.6\" stroke-width=\"1\"/><path class=\"d-ink\" d=\"M210 87.2 L270 87.2\" stroke-width=\"1\"/><path class=\"d-ink\" d=\"M210 69.6 L270 69.6\" stroke-width=\"1\"/><text x=\"240\" y=\"48.6\" text-anchor=\"middle\">417</text><text x=\"240\" y=\"155\" text-anchor=\"middle\">B</text><text x=\"10\" y=\"188\">2. What was asked: mean score</text><text class=\"s\" x=\"10\" y=\"205\">Axis from 0: means 65.3 and 69.5</text><path class=\"d-ink\" d=\"M64 216 L64 310 L300 310\" fill=\"none\" stroke-width=\"1.5\"/><path class=\"d-soft\" d=\"M60 310.0 L64 310.0\" stroke-width=\"1.5\"/><text class=\"s\" x=\"56\" y=\"314.0\" text-anchor=\"end\">0</text><path class=\"d-soft\" d=\"M60 265.0 L64 265.0\" stroke-width=\"1.5\"/><text class=\"s\" x=\"56\" y=\"269.0\" text-anchor=\"end\">50</text><path class=\"d-soft\" d=\"M60 220.0 L64 220.0\" stroke-width=\"1.5\"/><text class=\"s\" x=\"56\" y=\"224.0\" text-anchor=\"end\">100</text><rect class=\"d-lup\" x=\"110\" y=\"251.2\" width=\"60\" height=\"58.8\" stroke-width=\"1.5\"/><text x=\"140\" y=\"245.2\" text-anchor=\"middle\">65.3</text><text x=\"140\" y=\"327\" text-anchor=\"middle\">A</text><rect class=\"d-lup\" x=\"210\" y=\"247.4\" width=\"60\" height=\"62.6\" stroke-width=\"1.5\"/><text x=\"240\" y=\"241.4\" text-anchor=\"middle\">69.5</text><text x=\"240\" y=\"327\" text-anchor=\"middle\">B</text><text x=\"10\" y=\"360\">3. Same means, axis cut at 60</text><text class=\"s\" x=\"10\" y=\"377\">B looks 1.8× as tall; it’s only 1.06×</text><path class=\"d-ink\" d=\"M64 388 L64 482 L300 482\" fill=\"none\" stroke-width=\"1.5\"/><path class=\"d-soft\" d=\"M60 482.0 L64 482.0\" stroke-width=\"1.5\"/><text class=\"s\" x=\"56\" y=\"486.0\" text-anchor=\"end\">60</text><path class=\"d-soft\" d=\"M60 437.0 L64 437.0\" stroke-width=\"1.5\"/><text class=\"s\" x=\"56\" y=\"441.0\" text-anchor=\"end\">66</text><path class=\"d-soft\" d=\"M60 392.0 L64 392.0\" stroke-width=\"1.5\"/><text class=\"s\" x=\"56\" y=\"396.0\" text-anchor=\"end\">72</text><rect class=\"d-rose\" x=\"110\" y=\"442.0\" width=\"60\" height=\"40.0\" stroke-width=\"1.5\"/><text x=\"140\" y=\"436.0\" text-anchor=\"middle\">65.3</text><text x=\"140\" y=\"499\" text-anchor=\"middle\">A</text><rect class=\"d-rose\" x=\"210\" y=\"410.8\" width=\"60\" height=\"71.2\" stroke-width=\"1.5\"/><text x=\"240\" y=\"404.8\" text-anchor=\"middle\">69.5</text><text x=\"240\" y=\"499\" text-anchor=\"middle\">B</text></svg>",
              alt:"Three small bar charts of groups A and B. 1: the AI’s chart stacks six scores per bar, giving totals of 392 and 417 on an axis marked 0, 200 and 400. 2: the means, 65.3 and 69.5, on an axis from 0 to 100. The bars look almost equal. 3: the same means on an axis from 60 to 72. Here B’s bar looks 1.8 times as tall as A’s, although the means differ by only 6%.",
              cap:"Check what each bar shows (total or mean) and where the axis starts."
            },
            {
              list:[
                "**Axes.** Bars need an axis that starts at zero ({{axes-baselines}}). Asked to “make the difference clearer”, an assistant may cut the axis at 60, so B looks 1.8 times as tall as A when the means differ by 6% ([[truncated-axis]]).",
                "**Summaries.** Does each mark show a sum, mean, median or count? When groups differ in size, the mean of the group means can differ from the overall mean.",
                "**Color.** Defaults aren’t always color-blind-safe, and red versus green alone fails many readers. Match the palette to the data ({{colour-in-charts}}): qualitative for groups, sequential for amounts, diverging around a meaningful middle."
              ]
            }
          ]
        },
        {
          h:"A routine and a checklist",
          body:[
            "Put the checks in an order you can repeat. It takes minutes, whoever wrote the code: an assistant, a colleague or you last month.",
            {
              fig:"<svg viewBox=\"0 0 340 372\"><defs><marker id=\"u8l6a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10 Z\"/></marker></defs><rect class=\"d-lup\" x=\"44\" y=\"8\" width=\"270\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"179\" y=\"28\" text-anchor=\"middle\">1. Read every line</text><text class=\"s\" x=\"179\" y=\"45\" text-anchor=\"middle\">Can you say what each line does?</text><path class=\"d-ink\" d=\"M179 56 L179 72\" stroke-width=\"2\" marker-end=\"url(#u8l6a)\"/><rect class=\"d-lup\" x=\"44\" y=\"74\" width=\"270\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"179\" y=\"94\" text-anchor=\"middle\">2. Run a tiny known case</text><text class=\"s\" x=\"179\" y=\"111\" text-anchor=\"middle\">Answer worked out by hand first</text><path class=\"d-ink\" d=\"M179 122 L179 138\" stroke-width=\"2\" marker-end=\"url(#u8l6a)\"/><rect class=\"d-lup\" x=\"44\" y=\"140\" width=\"270\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"179\" y=\"160\" text-anchor=\"middle\">3. Run on the real data</text><text class=\"s\" x=\"179\" y=\"177\" text-anchor=\"middle\">Rows, NAs and ranges as expected?</text><path class=\"d-ink\" d=\"M179 188 L179 204\" stroke-width=\"2\" marker-end=\"url(#u8l6a)\"/><rect class=\"d-lup\" x=\"44\" y=\"206\" width=\"270\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"179\" y=\"226\" text-anchor=\"middle\">4. Cross-check another way</text><text class=\"s\" x=\"179\" y=\"243\" text-anchor=\"middle\">Second method, tool or person</text><path class=\"d-ink\" d=\"M179 254 L179 270\" stroke-width=\"2\" marker-end=\"url(#u8l6a)\"/><rect class=\"d-sage\" x=\"44\" y=\"272\" width=\"270\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"179\" y=\"292\" text-anchor=\"middle\">5. Record and disclose</text><text class=\"s\" x=\"179\" y=\"309\" text-anchor=\"middle\">Prompt, code, versions, date</text><path class=\"d-ink\" d=\"M44 97 L20 97\" fill=\"none\" stroke-width=\"2\"/><path class=\"d-ink\" d=\"M44 163 L20 163\" fill=\"none\" stroke-width=\"2\"/><path class=\"d-ink\" d=\"M44 229 L20 229 L20 31 L42 31\" fill=\"none\" stroke-width=\"2\" marker-end=\"url(#u8l6a)\"/><text class=\"s\" x=\"170\" y=\"342\" text-anchor=\"middle\">A check fails? Fix the code or the prompt,</text><text class=\"s\" x=\"170\" y=\"359\" text-anchor=\"middle\">then go round again from step 1.</text></svg>",
              alt:"Five steps in a column: 1 read every line, 2 run a tiny known case, 3 run on the real data and check rows, NAs and ranges, 4 cross-check another way, 5 record and disclose. Lines from steps 2, 3 and 4 loop back to step 1. If a check fails, fix the code or the prompt and start again.",
              cap:"A routine for any AI-written analysis code."
            },
            "Then, before you share any AI-assisted result, check off this list:",
            {
              list:[
                "Every number comes from code I ran, and I can point to the line that made it.",
                "Row counts and missing values are reported (“11 of 12 people answered”).",
                "The test fits how the data were collected (paired? counts?).",
                "The words match the numbers: no “proves”, no “causes” from a correlation, p-values read correctly.",
                "Each chart shows the summary I meant, bars start at zero, colors are readable.",
                "I opened every source, and it says what I claim.",
                "No personal data went into a tool that wasn’t approved for it."
              ]
            }
          ]
        },
        {
          h:"Disclosure and reproducibility",
          body:[
            {lead:"If someone asks “how did you get this?”, you should be able to show them, including what the AI did."},
            "AI output isn’t reproducible on its own. The same prompt can give a different answer each time you ask, and providers update their models, so a prompt from March may give different code in June. What **is** reproducible is the code you checked and ran. So keep an [[ai-log|AI log]]:",
            {
              list:[
                "**Prompts and replies**, saved as text in the project folder.",
                "**The tool, the model or version it shows, and the date.**",
                "**The final code**, in a script or Quarto report (Lesson 9), with a comment saying what you changed and how you tested it.",
                "**Software versions**: `R.version.string` or `sessionInfo()` in R."
              ]
            },
            {
              ex:"2026-11-20 · AI assistant (model name as shown in the app)\nAsked: base R for the share of each answer per group\nGot: prop.table(tab), which divides by the whole table\nTested: 4-row known case; fixed with margin = 1\nChecked: each row sums to 1; A matches a hand count (3/6)\nVersions: R 4.6.0 (Data Lab)",
              label:"An AI log entry · plain text: write it in any notes app, on a phone or a computer",
              mono:true
            },
            "Then **disclose**. Many journals, universities and courses now have rules on saying how you used AI tools, and some workplaces do too. The ICMJE is a group whose recommendations many medical journals follow. It says journals should ask authors at submission whether and how they used AI. It says a chatbot can’t be an author. It also says the humans are responsible for checking its output. Rules vary, so check yours ({{ai-research-policies}}, [[ai-disclosure]]). One plain sentence is often enough: “An AI assistant (name and version) drafted the R code for Table 1; we tested it on a known case, corrected one error and checked every result.”",
            {key:"Keep the trail: prompt → code → test → result. Then anyone, including you next year, can check the work."}
          ]
        }
      ],
      try:[
        {
          id:"t3u8-l6-x2",
          type:"number",
          q:"Amara’s known case: group A has one Yes and one No; group B has two Yes. What share of group B answered Yes? (Give a proportion between 0 and 1.)",
          answer:1,
          tol:0,
          unit:"",
          why:"Both people in group B said Yes: 2 ÷ 2 = 1 (100%). That’s the answer `prop.table(tab, margin = 1)` gives, and the one the AI’s code had to match.",
          wrongs:[
            {
              v:0.5,
              tol:0,
              why:"0.5 is what the AI’s `prop.table(tab)` printed: 2 Yes divided by all 4 people in the table. A group’s share divides by that group’s size, 2."
            },
            {v:0.75, tol:0, why:"That’s the share of all four people who said Yes (3 of 4). The question asks about group B only."},
            {v:2, tol:0, why:"2 is the count of Yes answers. A share divides the count by the group’s size: 2 ÷ 2."}
          ],
          after:1
        },
        {
          id:"t3u8-l6-x8",
          type:"explain",
          q:"An AI assistant gives you R code to calculate the share of each answer within each group, and its output looks believable. Explain how a tiny known case can reveal a bug the real output hides.",
          model:"On real data, a wrong formula can produce numbers that look plausible. A known case is a few rows where you already know the answer. For example, group A has one Yes and one No (50% Yes), and group B has two Yes (100%). Run the code on it. `prop.table(table(...))` reports group B as 50% Yes. This exposes that it divided by the whole table’s total instead of each group’s. `margin = 1` fixes it. A sanity check helps too: each group’s shares must add up to 1.",
          points:[
            "Says plausible-looking output can still be wrong",
            "Describes building a tiny dataset with a known answer",
            "Compares the code’s output with the known answer to find the bug",
            "Mentions a sanity check, such as shares adding to 1 per group"
          ],
          after:1
        },
        {
          id:"t3u8-l6-x3",
          type:"spot",
          q:"Ravi asked an assistant for the mean score of group A, from a file where one score is blank. Tap the lines that are problems.",
          ask:"is a problem",
          mono:true,
          parts:[
            {t:"d <- read.csv(\"survey.csv\")", flag:false, why:"Reads the file; the blank score becomes NA. Fine."},
            "\n",
            {
              t:"d <- d[d$score > 50, ]",
              flag:true,
              why:"Nobody asked for this filter. It drops everyone scoring 50 or less, and the blank score’s NA condition adds a row of NAs."
            },
            "\n",
            "a <- ",
            {t:"d[d$group == \"A\", ]", flag:false, why:"Keeps group A’s rows with all columns: what was asked."},
            "\n",
            "m <- ",
            {
              t:"mean(a$score, na.omit = TRUE)",
              flag:true,
              why:"`na.omit` isn’t an argument of mean(), so R silently ignores it and m stays NA. The argument is `na.rm = TRUE`; then report how many scores the mean uses."
            },
            "\n",
            {t:"n <- 6", flag:true, why:"A number typed in, not counted. With a blank score or new data it’s wrong. Count it: `sum(!is.na(a$score))`."},
            "\n",
            {t:"round(m, 1)", flag:false, why:"Rounding at the end, only for display: fine."}
          ],
          after:2
        },
        {
          id:"t3u8-l6-x1",
          type:"mcq",
          q:"Oluwaseun pastes 300 delivery times into a chatbot that can’t run code and asks for the median. It answers “41.5 minutes”. What should he do before using it?",
          options:[
            {
              t:"Recompute it himself with `median()` in R or a spreadsheet",
              ok:true,
              why:"Right. Without code, nothing guarantees the number was calculated. One line of R (or MEDIAN() in a spreadsheet) gives the real median, and then the chatbot’s answer doesn’t matter."
            },
            {t:"Ask “Are you sure?” and use it if the chatbot says yes", why:"A chatbot can confidently confirm its own mistake. Checks have to happen outside the tool."},
            {
              t:"Use it as given, because medians are too simple to get wrong",
              why:"Simple for a calculator, but a chat model writes likely-looking text. With 300 values, nothing guarantees it sorted them and found the middle."
            },
            {t:"Round it to 42 minutes to allow for small errors", why:"Rounding doesn’t fix a number that may be wrong by any amount. Recompute it."}
          ],
          after:3
        },
        {
          id:"t3u8-l6-x5",
          type:"mcq",
          q:"An AI summary says: “The groups differed significantly (p = 0.03), so there’s a 97% chance the new schedule works.” Which correction is right?",
          options:[
            {
              t:"p = 0.03 is about the data, assuming no difference; it isn’t the chance the schedule works",
              ok:true,
              why:"Right. A p-value is about the data, assuming no real difference. It isn’t the probability of any hypothesis, as the ASA’s 2016 statement stresses."
            },
            {t:"It should say there’s a 3% chance the schedule works", why:"That misreads p the other way. p isn’t the probability that the schedule works or doesn’t."},
            {
              t:"It’s correct: 1 − p is the chance the effect is real",
              why:"This is the classic misreading. The chance that an effect is real depends on much more than one p-value."
            },
            {
              t:"It should say the effect is large, since p is below 0.05",
              why:"p doesn’t measure size. A tiny effect can be significant in a big sample; look at the effect and its interval."
            }
          ],
          after:3
        },
        {
          id:"t3u8-l6-x4",
          type:"match",
          q:"Match each problem in AI-made work to the check that catches it best.",
          pairs:[
            [
              "`merge()` turns 4 people into 6 rows",
              "Compare `nrow()` before and after",
              "Repeated keys multiply rows, and unmatched ones vanish; the row count shows both."
            ],
            [
              "A mean comes out as NA",
              "Count missing values with `colSums(is.na(d))`",
              "One missing value makes mean() return NA; counting NAs shows where and how many."
            ],
            [
              "Shares that may use the wrong denominator",
              "Run it on a 4-row case worked out by hand",
              "On a case you know, a wrong denominator gives an obviously wrong share."
            ],
            [
              "A bar of 417 for a test scored out of 100",
              "Ask whether the value is even possible",
              "A mean can’t exceed the maximum score; an impossible value means the wrong summary."
            ],
            [
              "A reference to a 2021 journal article",
              "Find it outside the chatbot and open it",
              "Invented references look real; only the source itself can confirm it."
            ]
          ],
          after:4
        },
        {
          id:"t3u8-l6-x6",
          type:"sort",
          q:"An assistant made these chart choices. Which need fixing, and which are fine?",
          buckets:["Needs fixing", "Fine as it is"],
          items:[
            {
              t:"`geom_col()` on the raw rows, for a chart of each group’s mean",
              b:0,
              why:"geom_col() stacks the rows, so each bar shows a total. Summarize to means first."
            },
            {
              t:"A bar chart of two means with the y-axis from 60 to 72",
              b:0,
              why:"Bars are judged by length, so the axis must start at 0. Here a 6% difference looks like nearly 80%."
            },
            {
              t:"A line chart of daily temperatures with the y-axis from 10 to 25 °C",
              b:1,
              why:"Line charts show change by position, not length, so an axis that fits the data is fine (Unit 4)."
            },
            {t:"`scale_color_viridis_d()` to tell two groups apart", b:1, why:"viridis is designed to read for common color vision deficiencies and in grayscale."},
            {t:"Only red and green to tell two groups apart", b:0, why:"Many people can’t tell red from green. Use a color-blind-safe palette, or add shapes or labels."},
            {t:"Means calculated first, then `geom_col()`, with the axis from 0", b:1, why:"Each bar shows the intended summary on an honest baseline."}
          ],
          after:4
        },
        {
          id:"t3u8-l6-x7",
          type:"order",
          q:"Put the routine for checking AI-written analysis code in order.",
          items:[
            {t:"Read every line and say what it does", why:"Reading first catches invented functions, unwanted filters and typed-in numbers before anything runs."},
            {t:"Run it on a tiny known case worked out by hand", why:"You can only judge the output if you already know the right answer."},
            {t:"Run it on the real data and check rows, NAs and ranges", why:"Real data brings missing values, repeats and odd codes the tiny case may not have."},
            {t:"Cross-check the key numbers another way", why:"A second method, tool or person catches what one route can hide."},
            {t:"Record the prompt, code and versions, and disclose", why:"Last, keep the trail so others can check the work, and say how AI was used."}
          ],
          after:5
        }
      ],
      apply:{
        intro:"Task 1 and task 3 **work on a phone**. Task 2 has a phone version and a computer version. If you don’t use AI tools, use the AI-written code from this lesson instead.",
        tasks:[
          {
            t:"Test AI-written base R in the Data Lab (works on a phone, about 20 minutes)",
            how:[
              "Open the Data Lab’s **Compare groups** challenge (mean score for each group) and copy its task text",
              "Paste the task into an AI assistant you’re allowed to use, adding: “base R only, the data frame is d with columns id, group, age, hours, score, answer”. Share no personal data",
              "Before running it, write one line per line of code saying what it does. Mark anything you can’t explain and look it up",
              "Make a known case in the editor, such as `test <- data.frame(group = c(\"A\", \"A\", \"B\"), score = c(50, 70, 90))` (A’s mean is 60, B’s is 90). Run the AI’s code on it, with `d <- test` in place of its read.csv() line",
              "Then put the read.csv() line back, run it on survey.csv and press **Check**: the lab tests it again on a second, hidden file. Note anything you had to fix"
            ]
          },
          {
            t:"Check an AI-made chart and test (part needs a computer, about 20 minutes)",
            how:[
              "Ask an assistant for “a ggplot2 bar chart of mean score by group” and “a test of whether groups A and B differ in score” for survey.csv",
              "Run the chart code. Check what each bar shows (compare with `tapply(survey$score, survey$group, mean)`), where the axis starts, and whether the colors are color-blind-safe",
              "Read the test code: which test is it, and does it fit 12 different people in two groups? (A paired test would not.) Check how the assistant describes the p-value against this lesson’s table",
              "On a phone instead: in the R scratchpad, keep only the `survey` lines (delete the `NA` line from Your turn 2), then run `barplot(tapply(survey$score, survey$group, sum))` and `barplot(tapply(survey$score, survey$group, mean), ylim = c(0, 100))`, and explain the difference in one sentence."
            ]
          },
          {
            t:"Start an AI log and write a disclosure (works on a phone, about 10 minutes)",
            how:[
              "Make a note or text file called AI-log in your project folder or notes app",
              "For task 1 or 2, record the date, the tool and the model name it shows, your prompt, and what came back. Also record how you tested it, what you fixed, and the R version (`R.version.string` in the Data Lab)",
              "Write one disclosure sentence you could put in a report: what the AI did, and how you checked it"
            ]
          }
        ],
        proof:"An AI log entry with your prompt, the code you got, the known case you tested it on and its result, any fix, the R version, and a one-sentence disclosure. Also the Data Lab’s “Compare groups” challenge marked as passed (or, without AI, the same checks on this lesson’s code)."
      }
    }
  ],
  checkpoint:[
    "t3u8-q02",
    "t3u8-q05",
    "t3u8-q14",
    "t3u8-q11",
    "t3u8-q21",
    "t3u8-q24",
    "t3u8-q63",
    "t3u8-q29",
    "t3u8-q32",
    "t3u8-q38",
    "t3u8-q42",
    "t3u8-q51"
  ],
  cpBank:[
    {
      id:"t3u8-cp01",
      lesson:"t3u8-l1",
      level:1,
      q:"The survey tibble has the columns id, group, age, hours, score and answer, in that order. Which columns does `select(survey, group:hours)` keep?",
      options:[
        {t:"group and hours only", why:"The colon means a range of neighboring columns, so everything between them is kept too."},
        {t:"group, age and hours", ok:true, why:"`group:hours` keeps every column from group to hours: group, age and hours."},
        {t:"id, group, age and hours", why:"The range starts at group, so id (before it) is not included."},
        {t:"Every column except group and hours", why:"Dropping columns needs a minus sign, such as `-group`. The colon picks a range to keep."}
      ]
    },
    {
      id:"t3u8-cp02",
      lesson:"t3u8-l1",
      level:2,
      q:"In the 12-person survey, the people under 30 are ids 1, 4, 7 and 11, and the people who scored over 80 are ids 7 and 10. How many rows does `filter(survey, age < 30 | score > 80)` return?",
      options:[
        {t:"1", why:"That is the count for *and* (a comma or `&`): only id 7 is both. `|` means or."},
        {t:"6", why:"That counts id 7 twice. A row is kept once if either condition is TRUE."},
        {t:"5", ok:true, why:"`|` keeps rows where at least one condition is TRUE: ids 1, 4, 7, 10 and 11."},
        {t:"2", why:"2 is just the number who scored over 80. Rows meeting the age condition are kept too."}
      ]
    },
    {
      id:"t3u8-cp03",
      lesson:"t3u8-l7",
      level:1,
      q:"R rewrites code that uses the native pipe before running it. Which line means exactly the same as `survey |> filter(age > 40)`?",
      options:[
        {t:"`filter(age > 40, survey)`", why:"The pipe puts the left side in as the **first** argument, not the last."},
        {t:"`survey(filter(age > 40))`", why:"`survey` is data, not a function. The pipe passes survey into filter()."},
        {t:"`filter(survey) > 40`", why:"The condition stays inside filter(). The pipe only adds survey as the first argument."},
        {t:"`filter(survey, age > 40)`", ok:true, why:"`x |> f(y)` becomes `f(x, y)`: the left side becomes the first argument."}
      ]
    },
    {
      id:"t3u8-cp04",
      lesson:"t3u8-l2",
      level:2,
      q:"Survey scores are 61, 70, 55, 78, 66, 49, 83, 72, 60, 88, 52 and 75. After `mutate(band = case_when(score >= 80 ~ \"high\", score >= 60 ~ \"mid\", .default = \"low\"))`, `count(band)` shows how many in \"mid\"?",
      options:[
        {t:"9", why:"That puts 83 and 88 in “mid” too. case_when uses the first TRUE condition, so they are already “high”."},
        {t:"7", ok:true, why:"Conditions are checked top to bottom. 83 and 88 are high; 61, 70, 78, 66, 72, 60 and 75 are mid (7); 55, 49 and 52 are low."},
        {t:"5", why:"Check each score against 60: seven scores are from 60 to 79."},
        {t:"10", why:"That counts every score of 55 or more. The `.default` covers scores below 60, which are “low”."}
      ]
    },
    {
      id:"t3u8-cp05",
      lesson:"t3u8-l3",
      level:3,
      q:"Group B’s scores are 55, 78, 49, 72, 88 and 75. In `survey |> group_by(group) |> mutate(vs_group = score - mean(score)) |> ungroup()`, what is `vs_group` for person 10 (group B, score 88)?",
      options:[
        {t:"About 20.6", why:"That uses the mean of all 12 people (67.4). After group_by(), mean(score) is computed within each group."},
        {
          t:"0, because mutate() after group_by() returns one row per group",
          why:"That is what summarize() does. Grouped mutate() keeps every row and adds the group’s value to each."
        },
        {t:"88, because the mean is subtracted only in summarize()", why:"mutate() does the calculation for every row. Here it subtracts B’s mean from each B score."},
        {t:"18.5", ok:true, why:"B’s mean is 417 ÷ 6 = 69.5. Grouped mutate() keeps every row: 88 − 69.5 = 18.5."}
      ]
    },
    {
      id:"t3u8-cp06",
      lesson:"t3u8-l3",
      level:1,
      q:"In the survey, `answer` is Yes, No or Unsure. How many rows does `summarize(survey, m = mean(score), .by = answer)` return?",
      options:[
        {t:"1", why:"Without `.by`, summarize() gives one row. With `.by = answer`, it gives one row per answer."},
        {t:"12", why:"summarize() boils rows down; it doesn’t keep one row per person. That would be mutate()."},
        {t:"3", ok:true, why:"`.by` groups for this one summary: one row each for Yes, No and Unsure."},
        {t:"6", why:"6 would be the combinations of group and answer. Here the grouping is by answer alone."}
      ]
    },
    {
      id:"t3u8-cp07",
      lesson:"t3u8-l3",
      level:2,
      q:"The four people who answered No scored 55, 49, 60 and 52. In `survey |> group_by(answer) |> summarize(mean_score = mean(score))`, what is `mean_score` for No?",
      options:[
        {t:"54", ok:true, why:"(55 + 49 + 60 + 52) ÷ 4 = 216 ÷ 4 = 54. Each answer gets its own mean."},
        {t:"67.4", why:"That is the mean of all 12 scores. group_by(answer) makes summarize() work within each answer."},
        {t:"53.5", why:"That is the median of the four scores (52 and 55 averaged). mean() adds them and divides by 4."},
        {t:"216", why:"That is the sum. mean() divides it by the 4 people."}
      ]
    },
    {
      id:"t3u8-cp08",
      lesson:"t3u8-l8",
      level:3,
      q:"A wide table has 6 rows (classrooms) and the columns `room`, `floor` and `temp_mon` to `temp_fri`. After `pivot_longer(cols = starts_with(\"temp_\"), names_to = \"day\", values_to = \"temp\")`, how many rows does `summarize(m = mean(temp), .by = day)` return?",
      options:[
        {t:"6, one per classroom", why:"That would need `.by = room`. Here the grouping column is day, which holds 5 values (temp_mon to temp_fri)."},
        {t:"30, one for each room and day", why:"30 (6 × 5) is the size of the long table. summarize() boils each group down to one row."},
        {
          t:"5, one per day",
          ok:true,
          why:"pivot_longer() makes 6 × 5 = 30 rows, with a day column holding 5 different values. Grouping by day gives one summary row for each."
        },
        {t:"1, the mean of all readings", why:"Without `.by`, summarize() would give one row. `.by = day` gives one row per day."}
      ]
    },
    {
      id:"t3u8-cp09",
      lesson:"t3u8-l4",
      level:2,
      q:"Which line makes each point’s size depend on study hours, with a legend explaining it?",
      options:[
        {t:"`geom_point(aes(size = hours))`", ok:true, why:"Inside `aes()` is a mapping: size comes from the hours column, and ggplot2 adds a legend."},
        {t:"`geom_point(size = hours)`", why:"Outside `aes()` is a setting, which expects a fixed value. R looks for an object called hours and doesn’t find one."},
        {t:"`geom_point(size = 3)`", why:"That sets every point to size 3. Nothing depends on the data, so there is no legend."},
        {t:"`geom_point(aes(size = \"hours\"))`", why:"In quotes, “hours” is one fixed value, so every point gets the same size and the legend is pointless."}
      ]
    },
    {
      id:"t3u8-cp10",
      lesson:"t3u8-l4",
      level:3,
      q:"In group B, two people answered No, three Yes and one Unsure. How tall is the tallest bar in `survey |> filter(group == \"B\") |> ggplot(aes(x = answer)) + geom_bar()`?",
      options:[
        {t:"6, the number of rows in group B", why:"geom_bar() draws one bar per answer, each counting its own rows. The six rows are split into 2, 3 and 1."},
        {t:"3, the Yes bar", ok:true, why:"filter() keeps group B’s 6 rows; geom_bar() counts rows for each answer. Yes has 3."},
        {t:"6, the Yes bar for the whole survey", why:"The pipe passes only group B into ggplot(). Across all 12 people Yes is 6, but here it is 3."},
        {t:"An error, because a pipe can’t lead into ggplot()", why:"Piping data into ggplot() is fine. Only the layers after it must be joined with `+`."}
      ]
    },
    {
      id:"t3u8-cp11",
      lesson:"t3u8-l10",
      level:2,
      q:"A Quarto report says “The mean score was `r round(mean(survey$score), 1)`.” The 12 scores add up to 809. Two new responses, scoring 90 and 58, are added and the report is rendered again. What does the sentence say now?",
      options:[
        {t:"67.4, because inline values are fixed once written", why:"Inline code is rerun at every render. That’s what keeps the sentence in step with the data."},
        {t:"74.0, the mean of the two new scores", why:"mean() uses every score in the data, old and new: 14 in all."},
        {t:"68.4", ok:true, why:"(809 + 90 + 58) ÷ 14 = 957 ÷ 14 ≈ 68.36, which rounds to 68.4. The render recomputes it."},
        {t:"79.8, because the new total is divided by 12", why:"There are now 14 responses, so the total is divided by 14."}
      ]
    },
    {
      id:"t3u8-cp12",
      lesson:"t3u8-l5",
      level:3,
      q:"Ravi’s bar chart maps `fill = group`. He adds `scale_color_viridis_d()`, but the bars keep their default colors. Why, and what is the fix?",
      options:[
        {
          t:"viridis only works on scatterplots; use a Brewer palette instead",
          why:"viridis scales work with any geom. The problem is which aesthetic the scale is for."
        },
        {t:"The scale must come before `geom_col()`; move it up", why:"Layer order doesn’t matter for scales. The scale has to match the aesthetic that was mapped."},
        {
          t:"The bars use fill, not color; use `scale_fill_viridis_d()`",
          ok:true,
          why:"Each scale controls one aesthetic. A color scale changes outlines and points; a fill scale changes bar insides."
        },
        {t:"`_d` is for numbers; use `scale_color_viridis_c()`", why:"`_d` is for discrete categories, which group is. The fix is a fill scale, not a continuous one."}
      ]
    }
  ],
  codex:[
    {
      id:"tidyverse",
      title:"The tidyverse",
      aka:["tidyverse packages", "library(tidyverse)"],
      tags:["r", "data", "tools"],
      summary:"A family of R packages (dplyr, tidyr, ggplot2, readr and more) that share one design for working with tidy data.",
      levels:{
        starter:[
          "R comes with many functions built in, often called **base R**. People also write **packages**: bundles of extra functions anyone can install. The **tidyverse** is a popular collection of packages that were designed together, so they feel like one toolkit.",
          "Think of a set of kitchen tools from one maker: the handles fit the same hand, and they stack in the same drawer. In the tidyverse, every function takes a table of data first and gives back a table, and the function names are verbs: filter, select, arrange, mutate, summarize.",
          "You install it once on a computer with `install.packages(\"tidyverse\")`, then load it at the start of each session with `library(tidyverse)`. It runs in R on your computer or in Posit Cloud (RStudio in a browser). This app’s Data Lab runs base R only, so there you use base R versions of the same ideas.",
          "You don’t need the tidyverse to use R well, but it makes long chains of data steps much easier to read."
        ],
        builder:[
          "Loading `tidyverse` attaches nine core packages: **ggplot2** (charts), **dplyr** (manipulating data), **tidyr** (reshaping), **readr** (reading files), **tibble** (data frames), **purrr** (repeating tasks), **stringr** (text), **forcats** (categories) and **lubridate** (dates). Installing it also brings related packages such as readxl (Excel files) that you load separately.",
          "The shared ideas:",
          {
            list:[
              "**Tidy data**: one variable per column, one observation per row, one value per cell.",
              "**Data first**: the first argument is the data frame, so steps chain with the pipe `|>`.",
              "**Verbs**: each function does one clear job and returns a new data frame without changing the original.",
              "**Tibbles**: data frames that print neatly, showing size and column types."
            ]
          },
          "When it loads, the tidyverse lists **conflicts**, such as `dplyr::filter() masks stats::filter()`. This means two packages have a function with the same name, and the most recently loaded one wins. Write `package::function()` to choose explicitly.",
          {
            table:[
              ["Where", "Can run the tidyverse?"],
              ["R + RStudio Desktop", "Yes, after installing"],
              ["Posit Cloud", "Yes, installed per project"],
              ["Data Lab (webR)", "No: base R only"]
            ]
          },
          "Where to start learning: *R for Data Science* (2nd edition), free online, teaches R through the tidyverse from the first chapter; Data Carpentry’s *R for Social Scientists* does the same with a survey of households. If a tutorial uses `library(tidyverse)`, you need it installed; if it uses only base functions such as `subset()` and `aggregate()`, it will also run in the Data Lab. When code fails with “could not find function”, the usual cause is a package that isn’t loaded in this session."
        ],
        pro:[
          "Packages come from CRAN, R’s official archive, which checks that each package installs and passes its own checks on several platforms. `install.packages()` also installs dependencies; on Linux, packages may be compiled from source, which is slower and may need system libraries. `update.packages()` updates installed packages, and results can change slightly when they do, so record versions with `sessionInfo()` for reproducible work (the renv package can lock versions per project).",
          "The tidyverse uses **tidy evaluation**: inside verbs you write bare column names (`filter(d, age > 30)`) rather than `d$age`. That’s convenient interactively but needs care when writing your own functions (look up “embracing” with `{{ }}` in dplyr’s programming vignette).",
          "Version notes as of 2026: the `tidyverse` meta-package is at 2.0.0, and current dplyr and tidyr releases need R 4.1 or later. dplyr 1.2.0 made the `.by` argument and `reframe()` stable, added `filter_out()` for dropping rows, and soft-deprecated `case_match()` in favor of `recode_values()`. ggplot2 4.0.0 moved to a new internal object system (S7) and no longer translates `size` to `linewidth` for the outlines of `geom_bar()` and `geom_col()`; for lines, `size` has been deprecated since 3.4.0 in favor of `linewidth`. Code in this unit avoids those edge cases, but older tutorials may use them.",
          "Base R and the tidyverse mix freely: a tibble is a data frame, and base functions such as `nrow()`, `table()` and `lm()` work on it. *R for Data Science* (2e) has a chapter, “A field guide to base R”, mapping dplyr verbs to base equivalents."
        ]
      },
      related:["dplyr-verbs", "pipes-r", "ggplot2-basics", "rstudio-posit", "tidy-data-principles"],
      read:[
        {book:"r4ds", where:"“Introduction” (Prerequisites: the tidyverse) and Chapter 27, “A field guide to base R”"}
      ],
      sources:[
        {t:"tidyverse: R packages for data science", url:"https://www.tidyverse.org/"},
        {t:"R for Data Science (2e): Introduction", url:"https://r4ds.hadley.nz/intro.html"},
        {t:"Posit Cloud documentation: Compute hours and the background execution limit", url:"https://docs.posit.co/cloud/guide/articles/compute-hours.html"}
      ],
      checked:"2026-11"
    },
    {
      id:"dplyr-verbs",
      title:"dplyr verbs: filter, select, arrange, mutate",
      aka:["dplyr", "filter()", "select()", "arrange()", "mutate()"],
      tags:["r", "data", "wrangling"],
      summary:"Four dplyr functions that keep rows, keep columns, sort rows and add columns, each with a base R equivalent.",
      levels:{
        starter:[
          "**dplyr** is the tidyverse package for changing tables. Its functions are named like instructions you’d give a helper:",
          {
            list:[
              "`filter()`: keep only the rows that match a rule (people aged 30 or over).",
              "`select()`: keep only some columns.",
              "`arrange()`: sort the rows.",
              "`mutate()`: add a new column calculated from others."
            ]
          },
          "Each takes the table first, then the details, and gives back a new table, leaving the original unchanged. To keep the result, give it a name with `<-`.",
          "These are the same jobs you might do in a spreadsheet with a filter, hiding columns, sort, and a formula filled down. The difference is that the steps are written down, so you can rerun them on new data in a second.",
          "Most real questions use several verbs in a row: keep group B, keep three columns, sort by score. Lesson 3’s pipe joins them into one readable recipe."
        ],
        builder:[
          {
            table:[
              ["dplyr", "Base R equivalent"],
              ["`filter(d, age >= 30)`", "`subset(d, age >= 30)` or `d[d$age >= 30, ]`"],
              ["`select(d, id, score)`", "`d[, c(\"id\", \"score\")]`"],
              ["`arrange(d, desc(score))`", "`d[order(-d$score), ]`"],
              ["`mutate(d, y = hours * 52)`", "`d$y <- d$hours * 52` or `transform(d, y = hours * 52)`"]
            ]
          },
          "Conditions in `filter()`: `==` equals (one `=` is an error dplyr detects), `!=` not equal, `>`, `>=`, `<`, `<=`; a comma or `&` means and; `|` means or; `%in%` means “is one of”. A common mistake is `x == \"a\" | \"b\"`, which doesn’t compare x with \"b\"; write `x %in% c(\"a\", \"b\")`.",
          "`select()` accepts names, ranges (`age:score`), minus signs (`-answer`) and helpers (`starts_with()`, `ends_with()`, `contains()`). `arrange()` sorts smallest first; `desc()` reverses; extra columns break ties. `mutate()` can use a column created earlier in the same call, and reusing a name overwrites that column. For two outcomes use `if_else()`; for several, `case_when()`, whose conditions are checked in order (first TRUE wins).",
          "Other useful verbs: `distinct()` (unique rows), `rename()`, `relocate()`, `slice_max()` / `slice_min()` (rows with the largest or smallest values) and `count()`.",
          "Every verb returns a **new** data frame and leaves the input unchanged, so `arrange(d, score)` on its own only prints a sorted copy. Store results with `<-`, either under a new name (`older <- filter(d, age >= 30)`) or, once you’re sure, over the old one. In a script, keeping the raw data under its own name and building new objects from it makes every step easy to rerun and check. Because the data is always the first argument, the verbs chain naturally with the pipe: `d |> filter(age >= 30) |> arrange(desc(score))`."
        ],
        pro:[
          "**Missing values.** `filter()` keeps only rows where the condition is TRUE, so NA rows are dropped. Base bracket subsetting `d[cond, ]` returns a row of NAs for each NA in `cond`; `subset()` and `d[which(cond), ]` drop them. `arrange()` always puts NA last, even with `desc()`.",
          "**Types.** `if_else()` errors if the true and false values have different types, where base `ifelse()` silently coerces (and drops attributes such as dates). `case_when()` gained `.default` in dplyr 1.1.0; dplyr 1.2.0 added `.unmatched = \"error\"` for when you believe every case is covered, plus `replace_when()`, `recode_values()` and `replace_values()`, and `filter_out()` for stating which rows to drop (it also keeps NA rows, avoiding the classic `x != 0 | is.na(x)`).",
          "**Base R details.** `-d$x` only reverses numeric columns; for text use `order(x, decreasing = TRUE)` or `-rank(x)`. `transform()` evaluates all its arguments against the original data, so it can’t refer to a column it is creating. `subset()` is handy, but its help page warns it’s intended for interactive use: inside functions, use `[` to avoid surprises with how it finds names.",
          "**Order matters.** Filtering before mutating does less work on large data; selecting early can drop a column a later step needs. In a pipeline, think about which columns each step requires."
        ]
      },
      related:["tidyverse", "pipes-r", "grouped-summaries", "sort-filter", "data-frames-r"],
      read:[
        {book:"r4ds", where:"Chapter 3, “Data transformation”, Sections 3.2 “Rows” and 3.3 “Columns”"},
        {book:"dcss", where:"R for Social Scientists: “Data Wrangling with dplyr”"}
      ],
      sources:[
        {t:"R for Data Science (2e): Data transformation", url:"https://r4ds.hadley.nz/data-transform.html"},
        {t:"R for Data Science (2e): A field guide to base R", url:"https://r4ds.hadley.nz/base-R.html"},
        {t:"dplyr documentation", url:"https://dplyr.tidyverse.org/"}
      ],
      checked:"2026-11"
    },
    {
      id:"pipes-r",
      title:"The pipe in R: |> and %>%",
      aka:["native pipe", "magrittr pipe", "|>", "%>%"],
      tags:["r", "code"],
      summary:"Operators that pass the result on the left into the function on the right, so steps read in order.",
      levels:{
        starter:[
          "A **pipe** joins steps into a chain. `x |> f()` means “take x, *then* do f to it”. Instead of wrapping functions inside each other, you write them in the order they happen, one per line:",
          {ex:"survey |>\n  filter(group == \"B\") |>\n  arrange(desc(score))", label:"Read it as: take survey, then keep group B, then sort by score", mono:true},
          "R has two pipes. `|>` is built into R (since version 4.1.0) and works anywhere, including this app’s Data Lab. `%>%` is older and comes from the magrittr package, loaded with the tidyverse. For everyday chains they do the same thing.",
          "It’s like a factory line: each station does one job and passes the product to the next.",
          "You’ll often see the shortcut Ctrl + Shift + M (Cmd + Shift + M on a Mac) in RStudio, which types a pipe for you."
        ],
        builder:[
          "The pipe passes its left side as the **first argument** of the call on its right: `x |> f(y)` is `f(x, y)`. That’s why tidyverse verbs, which all take data first, chain neatly.",
          {
            table:[
              ["", "|>", "%>%"],
              ["Comes from", "Base R 4.1.0+", "magrittr (tidyverse)"],
              ["Bare function name, as in `x %>% f`", "Error: needs `f()`", "Allowed"],
              ["Placeholder", "`_` (R 4.2.0+), named argument only", "`.`, almost anywhere"]
            ]
          },
          "The placeholder is for functions that want the data somewhere else: `survey |> lm(score ~ hours, data = _)` or `survey %>% lm(score ~ hours, data = .)`.",
          "Style (tidyverse style guide): a space before the pipe, the pipe at the end of the line, each step on its own line indented two spaces, and break very long pipelines (over about 10–15 lines) into named pieces. In RStudio, Ctrl/Cmd + Shift + M types a pipe; check “Use native pipe operator” in Tools → Global Options → Code to get `|>`.",
          "*R for Data Science* (2e) recommends `|>` for new code. You’ll still see `%>%` widely in older material.",
          "Without a pipe you either nest calls, read from the inside out (`arrange(filter(d, g == \"B\"), x)`), or create a throwaway object for every step. The pipe version reads top to bottom in the order the steps happen, which is why most modern R material uses it. Because `|>` is base R, it also works with base functions, including in the Data Lab: `d |> subset(age >= 30) |> nrow()`. To check a pipeline, run it one step at a time and look at each intermediate result."
        ],
        pro:[
          "The native pipe is a **syntax transformation**: the parser rewrites `x |> f(y)` into `f(x, y)` before evaluation (`quote(x |> f(y))` prints `f(x, y)`). So it adds no function-call overhead and leaves nothing in tracebacks. magrittr’s `%>%` is an ordinary function (rewritten in C for magrittr 2.0), which allows extra features: bare function names, the dot placeholder used several times or nested (`x %>% f(y = nrow(.))`), and the special pipes `%<>%` (assignment), `%T>%` (tee) and `%$%` (exposition).",
          "Native pipe rules: the right-hand side must be a call; `_` must be used once, as a **named** argument (since R 4.2.0), and since R 4.3.0 it may also start an extraction chain such as `x |> lm(y ~ z, data = _) |> _$coef`. To pipe into an anonymous function, call it: `x |> (\\(v) v + 1)()`.",
          "Precedence: pipes bind more tightly than `+`, so `d |> filter(…) |> ggplot(aes(…)) + geom_point()` works: the pipeline produces the plot, then `+` adds the layer.",
          "Debugging: a long pipeline is easiest to debug by running it one step at a time (highlight up to, but not including, a pipe and run), or by assigning intermediate results."
        ]
      },
      related:["dplyr-verbs", "tidyverse", "pipes-redirection"],
      read:[
        {book:"r4ds", where:"Chapter 3, “Data transformation”, Section 3.4 “The pipe”, and Chapter 4, “Workflow: code style”, Section 4.3 “Pipes”"}
      ],
      sources:[
        {t:"R for Data Science (2e): Data transformation (The pipe)", url:"https://r4ds.hadley.nz/data-transform.html"},
        {t:"R for Data Science (2e): Workflow: code style", url:"https://r4ds.hadley.nz/workflow-style.html"},
        {t:"magrittr documentation", url:"https://magrittr.tidyverse.org/"}
      ],
      checked:"2026-11"
    },
    {
      id:"grouped-summaries",
      title:"Grouped summaries: group_by(), summarize() and count()",
      aka:["split-apply-combine", "summarize", "aggregate", "tapply"],
      tags:["r", "data", "statistics"],
      summary:"Split rows into groups, compute a summary for each, and combine the results into one row per group.",
      levels:{
        starter:[
          "Often the question isn’t about one person but about groups: “What’s the average score in each class?” or “How many people answered Yes?”",
          "dplyr answers these in two steps. `group_by(group)` sorts the rows into piles, one per group. `summarize(mean_score = mean(score))` then works out the average of each pile and puts the answers in a small new table, one row per group.",
          "This is called **split–apply–combine**: split into groups, apply a calculation, combine the results. It’s the same idea as a spreadsheet pivot table.",
          "For counting there’s a shortcut: `count(answer)` gives the number of rows for each answer.",
          "In base R (and in the Data Lab), `tapply(d$score, d$group, mean)` and `table(d$answer)` do the same jobs.",
          "Always look at how many rows are in each group as well as the summary itself: an average of two people tells you much less than an average of two hundred.",
          "dplyr spells the function both ways: `summarize()` and `summarise()` are the same. R’s own messages use the s spelling."
        ],
        builder:[
          {ex:"survey |>\n  group_by(group) |>\n  summarize(n = n(), mean_score = mean(score))", label:"One row per group, with its size", mono:true},
          "Useful summary functions: `n()` (rows), `mean()`, `median()`, `sd()`, `min()`, `max()`, `sum()`, `n_distinct()` and `quantile(x, 0.25)`. Always include `n()`: a mean from 3 people is far less stable than one from 300, and extreme group averages often come from the smallest groups.",
          "`count(x)` equals `group_by(x) |> summarize(n = n())`; `sort = TRUE` puts the largest first; several columns count combinations. Divide by the total for shares: `mutate(share = n / sum(n))`.",
          "Missing values: one NA makes `mean()` NA. Add `na.rm = TRUE`, and report how many values were used (`sum(!is.na(x))`).",
          {
            table:[
              ["dplyr", "Base R"],
              ["`group_by(g) |> summarize(m = mean(x))`", "`tapply(d$x, d$g, mean)`, `aggregate(x ~ g, data = d, FUN = mean)`"],
              ["`count(g)`", "`table(d$g)`"],
              ["`group_by(g) |> mutate(m = mean(x))`", "`ave(d$x, d$g)`"],
              ["`count(g, a) |> mutate(share = n / sum(n), .by = g)`", "`prop.table(table(d$g, d$a), margin = 1)`"]
            ]
          },
          "Keep the grouping columns few and meaningful: grouping by two columns gives one row per combination, so 5 regions × 4 age bands gives up to 20 rows, some possibly tiny. To compare groups fairly, report a measure of spread (such as `sd()` or the IQR) as well as the center, and remember that a grouped `mutate()` keeps every row, which is the way to compare each person with their own group (`score - mean(score)`). In base R, `aggregate(cbind(score, hours) ~ group, data = d, FUN = mean)` summarizes several columns at once."
        ],
        pro:[
          "**Grouping that lingers.** After `summarize()` with several grouping columns, dplyr drops the last level and keeps the rest, printing a message about `.groups`. Later verbs then act within groups, which can surprise you (a later `mutate(share = n / sum(n))` would compute shares within each remaining group). Use `.groups = \"drop\"`, `ungroup()`, or the per-operation `.by` argument (`summarize(d, m = mean(x), .by = g)`), stable since dplyr 1.2.0, which never leaves grouping behind and keeps groups in order of first appearance rather than sorting them.",
          "`summarize()` should return one row per group; for summaries that return several values (like `quantile(x, c(0.25, 0.75))`) use `reframe()`.",
          "**Base R shapes.** `tapply()` returns an array (a named vector for one factor, a matrix for two); `aggregate()` returns a data frame and by default drops rows with NA in the formula variables (its `na.action`). `table()` excludes NA unless `useNA = \"ifany\"`; `count()` keeps NA as its own group. These differences can make base and dplyr counts disagree on messy data, so check NA handling when comparing.",
          "**Statistics.** A grouped mean describes the groups in this data. Whether a difference between groups is larger than chance would produce is a question for inference (standard errors, confidence intervals and tests), and whether it’s causal is a question of study design."
        ]
      },
      related:["dplyr-verbs", "comparing-groups", "pivot-tables", "reshaping-data", "summary-stats-r"],
      read:[
        {book:"r4ds", where:"Chapter 3, “Data transformation”, Sections 3.5 “Groups” and 3.6 “Case study: aggregates and sample size”"}
      ],
      sources:[
        {t:"R for Data Science (2e): Data transformation (Groups)", url:"https://r4ds.hadley.nz/data-transform.html"},
        {t:"dplyr reference: summarize()", url:"https://dplyr.tidyverse.org/reference/summarise.html"},
        {t:"dplyr reference: count()", url:"https://dplyr.tidyverse.org/reference/count.html"}
      ],
      checked:"2026-11"
    },
    {
      id:"reshaping-data",
      title:"Reshaping data: pivot_longer() and pivot_wider()",
      aka:["pivoting", "long and wide", "reshape()", "melt and cast"],
      tags:["r", "data", "tidy data"],
      summary:"Move a table between wide (a column per time or category) and long (a row per measurement) without changing any values.",
      levels:{
        starter:[
          "The same numbers can be laid out in a table in two ways. **Wide**: one row per person, with a column for each week. **Long**: one row per person per week, with a `week` column and a `km` column.",
          "Wide is easy to read at a glance. Long is what analysis and chart tools want, because “week” is a variable and belongs in its own column.",
          "In R, the tidyr package moves between them. `pivot_longer()` stacks several columns into rows; `pivot_wider()` spreads rows back out into columns. Nothing is added or lost: 3 people × 3 weeks is 9 numbers either way, in 3 wide rows or 9 long ones.",
          "Base R has `reshape()` for the same job, which also works in the Data Lab, but its arguments are harder to remember."
        ],
        builder:[
          {ex:"walks |>\n  pivot_longer(\n    cols = week1:week3,\n    names_to = \"week\",\n    values_to = \"km\"\n  )", label:"Wide to long", mono:true},
          "`cols` chooses the columns to stack (names, ranges or helpers like `starts_with(\"week\")`); `names_to` names the new column holding the old column names; `values_to` names the column holding the values. Clean names as you go: `names_prefix = \"week\"` strips a prefix and `names_transform = as.integer` converts the result to numbers.",
          "`pivot_wider(names_from = week, values_from = km)` goes back. It’s also how you make a cross-table from counts: `count(d, group, answer) |> pivot_wider(names_from = answer, values_from = n, values_fill = 0)`. `values_fill = 0` is right for counts, where a missing combination really means zero, but wrong for measurements, where it means unknown.",
          "Check yourself: rows after pivot_longer() = original rows × number of stacked columns.",
          "Which shape is “tidy” depends on what you count as a variable. If “week” is something you want to group, filter or plot by, it belongs in a column, so the long shape is tidy. Wide shapes are still useful for presenting a table to people, for the input to some statistical functions, and for data entry. A common workflow is: read wide data, `pivot_longer()` it, do the analysis with dplyr and ggplot2, and `pivot_wider()` only the final summary table for display."
        ],
        pro:[
          "**Several variables in column names.** Names like `bp_morning`, `bp_evening`, `hr_morning` hold two variables. Use `names_to = c(\"measure\", \"time\"), names_sep = \"_\"` (or `names_pattern` with a regular expression). The special name `\".value\"` in `names_to` keeps part of the name as an output column: `names_to = c(\".value\", \"time\")` gives columns `bp` and `hr`.",
          "**Missing cells.** `values_drop_na = TRUE` in pivot_longer() drops rows whose value is NA, useful when wide data had empty cells by design. In pivot_wider(), absent combinations become NA unless you set `values_fill`.",
          "**Duplicate keys.** If pivot_wider() finds several values for the same row and column, it warns and produces list-columns. Usually that means the identifying columns don’t uniquely identify a row; fix the data, or summarize with `values_fn = mean` (or `length` to count).",
          "**Base R.** `reshape(d, direction = \"long\", varying, v.names, timevar, times, idvar)` and `direction = \"wide\"` mirror the two pivots; the long result has row names like `Amara.1` and wide names like `km.1` (set `sep`). `stack()` stacks columns into `values` and `ind` but drops identifier columns. For counts, `table()` and `xtabs()` give cross-tables directly. Older tidyverse code used `gather()` and `spread()`, which are superseded by the pivots."
        ]
      },
      related:["tidy-data-principles", "grouped-summaries", "ggplot2-basics", "pivot-tables"],
      read:[
        {book:"r4ds", where:"Chapter 5, “Data tidying”"},
        {book:"dcss", where:"R for Social Scientists: “Data Wrangling with tidyr”"}
      ],
      sources:[
        {t:"R for Data Science (2e): Data tidying", url:"https://r4ds.hadley.nz/data-tidy.html"},
        {t:"tidyr: Pivoting (vignette)", url:"https://tidyr.tidyverse.org/articles/pivot.html"}
      ],
      checked:"2026-11"
    },
    {
      id:"ggplot2-basics",
      title:"ggplot2: the grammar of graphics",
      aka:["ggplot", "aes()", "geoms", "facets", "ggsave()"],
      tags:["r", "charts", "visualization"],
      summary:"Build charts from data, aesthetic mappings and geoms, add facets, labels, scales and themes with +, and save them with ggsave().",
      levels:{
        starter:[
          "**ggplot2** is the tidyverse package for charts. Instead of choosing a chart type from a menu, you describe the chart in parts:",
          {
            list:[
              "the **data** (a table),",
              "the **mappings**: which column goes on the x-axis, which on the y-axis, which decides color,",
              "the **geom**: what shape marks to draw (points, bars, lines, boxes)."
            ]
          },
          "You join the parts with `+`: `ggplot(survey, aes(x = hours, y = score)) + geom_point()` draws one dot per person. Swap `geom_point()` for another geom and you get a different chart from the same data.",
          "Extra layers add polish: `facet_wrap()` splits the chart into small panels, `labs()` adds a title and axis labels, and a theme changes the look. `ggsave()` saves the chart as an image or PDF.",
          "ggplot2 needs R on a computer or Posit Cloud. In the Data Lab, base R’s `plot()`, `hist()`, `boxplot()` and `barplot()` draw similar charts."
        ],
        builder:[
          {
            table:[
              ["Question", "Geom"],
              ["Distribution of one number", "`geom_histogram(binwidth = …)`"],
              ["Groups compared", "`geom_boxplot()`"],
              ["Counts of categories", "`geom_bar()` (counts rows); `geom_col()` (uses your y)"],
              ["Two numbers", "`geom_point()`, plus `geom_smooth(method = \"lm\")`"],
              ["Change over time", "`geom_line()` (long data)"]
            ]
          },
          "**Mapping vs setting.** Inside `aes()`, a value comes from a column and gets a legend: `aes(color = group)`. Outside, in the geom, it’s fixed for every mark: `geom_point(color = \"steelblue\", size = 3)`. Putting a constant inside aes() (`aes(color = \"blue\")`) creates a fake category with default colors and a legend.",
          "Map shape or linetype as well as color so groups stay distinguishable without color. `facet_wrap(~ group)` makes small multiples with shared scales.",
          "Polish: `labs(title, subtitle, x, y, color, caption, alt)`; color-blind-safe scales such as `scale_color_viridis_d()` or `scale_color_brewer(palette = \"Dark2\")`; themes such as `theme_minimal(base_size = 14)`, then `theme(legend.position = \"bottom\")`.",
          "Two errors: `+` must end a line (starting a line with it fails), and layers are joined with `+`, not `|>`.",
          "To save, store the plot (`p <- ggplot(...) + ...`) and call `ggsave(\"chart.png\", plot = p, width = 16, height = 10, units = \"cm\", dpi = 300)`. The extension picks the format: PNG for screens and documents, PDF or SVG for print. In the Data Lab, base R’s `plot()`, `hist()`, `boxplot(score ~ group, data = d)` and `barplot(table(d$answer))` draw similar charts, though colors and legends have to be added by hand."
        ],
        pro:[
          "The **layered grammar** has seven parts: data, mappings, geoms, statistical transformations (stats: `geom_bar()` uses `stat_count()`, `geom_histogram()` uses `stat_bin()`), position adjustments (`position = \"dodge\"`, `\"fill\"`, `\"jitter\"`), coordinate systems (`coord_flip()`, `coord_cartesian()`) and facets. Any chart can be described as a combination of these.",
          "**Zooming vs limits.** `scale_y_continuous(limits = …)` removes data outside the limits *before* computing stats (with a warning about removed rows), which can change boxplots and smooths; `coord_cartesian(ylim = …)` only zooms. Use the second to zoom without changing the data.",
          "**Saving.** `ggsave(filename, plot, width, height, units = c(\"in\", \"cm\", \"mm\", \"px\"), dpi = 300)` picks the device from the extension (png, pdf, svg via svglite, jpeg, tiff). Without `plot`, it saves the last plot displayed; without size, it uses the current device’s size, so always set it in scripts. PNG pixels = inches × dpi (16 cm at 300 dpi ≈ 1,890 px). Text sizes are in points, so a chart saved small looks to have larger text than one saved large.",
          "**Accessibility.** `labs(alt = …)` stores alt text in the plot object (`get_alt_text()`); in Quarto, set `fig-alt` on the chunk, which is attached to the image. ggplot2 4.0.0 (2025) moved to the S7 object system. `size` for line thickness has been deprecated since 3.4.0 (it still works for lines, with a warning, but 4.0.0 no longer translates it for bar outlines); use `linewidth`."
        ]
      },
      related:["chart-types", "colour-in-charts", "base-plots-r", "reshaping-data", "reproducible-reports"],
      read:[
        {book:"r4ds", where:"Chapter 1, “Data visualization”, Chapter 9, “Layers”, and Chapter 11, “Communication”"},
        {book:"dcss", where:"R for Social Scientists: “Data Visualisation with ggplot2”"}
      ],
      sources:[
        {t:"R for Data Science (2e): Layers", url:"https://r4ds.hadley.nz/layers.html"},
        {t:"R for Data Science (2e): Communication", url:"https://r4ds.hadley.nz/communication.html"},
        {t:"ggplot2 documentation", url:"https://ggplot2.tidyverse.org/"}
      ],
      checked:"2026-11"
    },
    {
      id:"reproducible-reports",
      title:"Reproducible reports with Quarto",
      aka:["Quarto", ".qmd", "R Markdown", "literate programming"],
      tags:["r", "reports", "reproducibility"],
      summary:"Write text, code and results in one file that rebuilds every number and chart from the data each time it is rendered.",
      levels:{
        starter:[
          "A report is **reproducible** when anyone with the same data and code gets exactly the same results. The usual way reports break: numbers copied by hand, charts pasted in, and after the data changes nobody knows which figures are current.",
          "**Quarto** fixes this by keeping everything in one plain-text file ending `.qmd`: your writing, the R code, and settings such as the title. When you press **Render**, Quarto runs the code and builds a finished web page, Word document or PDF with the results in place.",
          "If new data arrives, you render again and every number and chart updates. A number in a sentence can be computed too, so it can never fall out of step with the data.",
          "Quarto is free and comes built into recent versions of RStudio. It replaces R Markdown, which works in a similar way."
        ],
        builder:[
          "A `.qmd` file has three parts:",
          {
            list:[
              "A **YAML header** between `---` lines: `title`, `author`, `date`, `format` (html, docx, pdf, typst…).",
              "**Markdown text**: `## headings`, `**bold**`, lists, links.",
              "**Code chunks**: R code fenced by three backticks and `{r}`, with options on `#|` lines."
            ]
          },
          {
            table:[
              ["Chunk option", "Effect"],
              ["`echo: false`", "Show results, hide code"],
              ["`eval: false`", "Show code, don’t run it"],
              ["`include: false`", "Run, show nothing"],
              ["`message: false` / `warning: false`", "Hide messages / warnings"],
              ["`fig-cap`, `fig-alt`", "Figure caption and alt text"]
            ]
          },
          "Inline code, such as `r nrow(survey)` between single backticks, puts a computed value into a sentence.",
          "Rendering: Quarto sends the file to **knitr**, which runs every R chunk in a fresh session and writes Markdown with the results; **Pandoc** converts it to the output format. Because the session is fresh, the document must load its own packages and read its own data.",
          "PDF output via `format: pdf` needs a LaTeX installation (Quarto suggests TinyTeX: `quarto install tinytex`); `format: typst` makes PDFs with the Typst engine bundled in Quarto.",
          "In RStudio, **File → New File → Quarto Document…** creates a starter file, and **Render** (Ctrl/Cmd + Shift + K) builds it. RStudio offers a Visual editor (a word-processor view) and a Source editor (the plain text); both edit the same file. Older projects use R Markdown (`.Rmd` files, rendered with the rmarkdown package), which has the same three parts and mostly the same chunk options; Quarto can render most `.Rmd` files unchanged."
        ],
        pro:[
          "Quarto is a command-line program (`quarto render report.qmd`, `quarto preview`), not an R package, so its help is at quarto.org rather than in `?`. RStudio 2022.07 and later bundle it; the `quarto` R package can call it from R (`quarto::quarto_render()`). It also supports Python and Julia (via Jupyter) and projects such as websites and books (*R for Data Science* itself is a Quarto book).",
          "Reproducibility habits beyond the document: keep raw data unchanged and read it with relative paths inside a project folder; set seeds for randomness; record versions (`sessionInfo()`, or renv to lock package versions); keep the project under version control; and render from a clean session before sharing. `cache: true` speeds up slow chunks but can hide stale results when upstream data changes, so clear the cache before a final render.",
          "**Parameters** in the YAML (`params:`) let one report render for different inputs (a region, a year). Cross-references (`@fig-scores` for a chunk labeled `fig-scores`) and citations (a `bibliography:` file and `[@key]`) work across formats.",
          "Reproducible is not the same as correct, or as *replicable* (getting consistent results from new data). It’s the floor: it makes errors traceable and lets others check your work."
        ]
      },
      related:["ggplot2-basics", "tidyverse", "raw-data-raw", "git-basics"],
      read:[
        {book:"r4ds", where:"Chapter 28, “Quarto”, and Chapter 29, “Quarto formats”"}
      ],
      sources:[
        {t:"R for Data Science (2e): Quarto", url:"https://r4ds.hadley.nz/quarto.html"},
        {t:"Quarto: Using R", url:"https://quarto.org/docs/computations/r.html"},
        {t:"Quarto: Typst basics", url:"https://quarto.org/docs/output-formats/typst.html"}
      ],
      checked:"2026-11"
    },
    {
      id:"checking-ai-data-work",
      title:"Checking AI-assisted data analysis",
      aka:["AI-written code", "AI statistics", "AI-made charts", "verifying AI output", "LLM data analysis", "AI log"],
      tags:["ai", "r", "statistics", "charts", "reproducibility"],
      summary:"Where AI assistants help and where they go wrong in data work, and a routine for checking their code, statistics, charts and sources before you use or share them.",
      levels:{
        starter:[
          "AI chatbots and coding assistants can explain an error, draft R or Python, suggest a chart or translate code between languages in seconds. That makes them useful helpers for data work. But they write what *usually* comes next, not what is true of *your* data.",
          "A chat model that doesn’t run code may give a number that was never calculated. Code it writes may run perfectly and answer a different question: dividing by the wrong total, dropping people with missing values, or counting some people twice after a join. Its explanation of a p-value may be the classic misreading, and its references may not exist.",
          "So treat AI output as a draft. Run the code yourself, first on a tiny example where you know the answer, then on the real data, checking how many rows and missing values you have. Open every source. Keep a short log of what you asked, what you got and how you checked it, and say in your work how you used AI.",
          {key:"The assistant drafts; you verify. You stay responsible for every number."}
        ],
        builder:[
          {h:"A routine for AI-written code"},
          {
            ol:[
              "**Read every line** and say what it does. Look up anything you can’t explain; question lines you didn’t ask for (an extra filter, a typed-in number, `suppressWarnings()`).",
              "**Run a known case**: a few rows whose answer you worked out by hand, including a missing value and unequal groups.",
              "**Run the real data** and check `nrow()`, `colSums(is.na(d))` and `range()` after each step.",
              "**Cross-check** key numbers another way (a second function, a pivot table, a hand count).",
              "**Record and disclose**: prompt, reply, final code, tool and software versions, date."
            ]
          },
          {h:"Statistics"},
          {
            list:[
              "**Numbers with no code** are guesses until recomputed. Check that shares add up, counts match rows, and means are inside the data’s range.",
              "**Tests**: the assistant can’t see the design. Paired data need a paired test; chi-square needs counts, not percentages; groups of different sizes need care.",
              "**p-values**: p is not the chance a hypothesis is true, a large p doesn’t prove “no effect”, and significance isn’t size.",
              "**Citations**: find and open every source outside the chatbot."
            ]
          },
          {h:"Charts"},
          "Check what each mark shows (`geom_col()` on raw rows stacks them into totals), where a bar chart’s axis starts (zero), and whether colors suit the data and readers with color vision deficiency."
        ],
        pro:[
          "**Why the errors are silent.** Many failures produce no error: R’s `mean()` passes unknown arguments to `...`, so `na.omit = TRUE` is ignored; `prop.table()` without `margin` divides by the grand total; `merge()` defaults to an inner join and multiplies rows when keys repeat; pandas’ `mean()` skips NaN by default while R’s returns NA, so a faithful-looking translation changes the result. Defaults are where translations and AI drafts most often go wrong.",
          "**Evidence on references.** Walters and Wilder (2023, *Scientific Reports*) checked 636 references in 84 short literature reviews written by ChatGPT: 55% of GPT-3.5’s and 18% of GPT-4’s were fabricated, and many real ones contained substantive errors. Tools have changed since, so treat the figures as a snapshot, not a current rate; the check (open the source) is the same.",
          "**Reproducibility.** Model output varies between runs and versions, so the prompt is not the method: the checked code is. Keep the code in a script or Quarto report, record `sessionInfo()` (or `sys.version` and package versions), and keep the AI log beside it.",
          "**Disclosure and responsibility.** The ICMJE says journals should require authors to disclose at submission whether they used AI-assisted technologies, and to describe how (in the cover letter and, where relevant, the manuscript); it says chatbots should not be listed as authors because they can’t take responsibility, and holds humans accountable for checking AI output; COPE takes the same line. Institutions and courses set their own rules. Don’t upload personal or confidential data to tools that aren’t approved for it."
        ]
      },
      related:[
        "known-case-testing",
        "ai-code-review",
        "ai-chatbot-accuracy",
        "statistical-significance-basics",
        "misleading-charts",
        "ai-research-policies",
        "reproducible-reports"
      ],
      read:[
        {book:"r4ds", where:"Chapter 8, “Workflow: getting help”"},
        {book:"missing", where:"“Agentic Coding” → What to watch out for"}
      ],
      sources:[
        {
          t:"Walters & Wilder (2023), Fabrication and errors in the bibliographic citations generated by ChatGPT, Scientific Reports",
          url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC10484980/"
        },
        {t:"ICMJE: AI use by authors", url:"https://www.icmje.org/recommendations/browse/artificial-intelligence/ai-use-by-authors.html"},
        {t:"Wasserstein & Lazar (2016), The ASA Statement on p-Values: Context, Process, and Purpose", url:"https://doi.org/10.1080/00031305.2016.1154108"}
      ],
      checked:"2026-11"
    },
    {
      id:"known-case-testing",
      title:"Testing analysis code on a known case",
      aka:["known-answer test", "toy data", "test data", "sanity checks", "row-count checks", "silent failure"],
      tags:["r", "python", "testing", "data"],
      summary:"Check analysis code by running it on tiny data whose answer you worked out by hand, then checking rows, missing values and ranges on the real data.",
      levels:{
        starter:[
          "How do you know a piece of analysis code is right? Running without an error isn’t enough: code can run perfectly and still give the wrong answer.",
          "The simplest test borrows from the kitchen: before cooking for twenty, make one portion and taste it. Make a tiny table, three or four rows, where you can work out the answer in your head. Group A: scores 50 and 70, so the mean is 60. Run the code on it. If it doesn’t say 60, the code is wrong, and you found out before it mattered.",
          "Then, on the real data, do quick **sanity checks**: is the number of rows what you expect? Are any values missing? Is every result possible (a share between 0 and 1, a mean inside the data’s range)? These checks catch most mistakes, whoever wrote the code: you, a colleague or an AI assistant."
        ],
        builder:[
          {h:"Building a good known case"},
          {
            list:[
              "Make it small enough to check by hand (3–8 rows).",
              "Include the traps: unequal group sizes, a missing value, a tie, a value exactly on a boundary (30 when the rule is “30 or over”), a repeated id.",
              "Write the expected answer down **before** running the code."
            ]
          },
          {
            code:"test <- data.frame(group = c(\"A\", \"A\", \"B\"),\n  score = c(50, NA, 90))\ntapply(test$score, test$group, mean, na.rm = TRUE)\n# expected: A 50, B 90",
            lang:"r",
            label:"R · base R, runs in the Data Lab"
          },
          {h:"Checks on the real data"},
          {
            table:[
              ["Check", "Base R", "pandas"],
              ["Rows", "`nrow(d)`", "`len(df)`"],
              ["Missing values", "`colSums(is.na(d))`", "`df.isna().sum()`"],
              ["Ranges", "`range(d$x)`, `summary(d)`", "`df.describe()`"],
              ["Repeated keys", "`anyDuplicated(d$id)`", "`df[\"id\"].duplicated().sum()`"]
            ]
          },
          "Run them after every step that can change rows: reading, filtering, joining, reshaping."
        ],
        pro:[
          "**Silent failures to know.** In R, unknown arguments to `mean()` disappear into `...`; `d[d$x > 30, ]` adds NA rows when `x` has NAs; `prop.table()` without `margin` uses the grand total; `merge()` is an inner join by default (`all.x = TRUE` keeps unmatched rows) and gives one row per match, so rows multiply when keys repeat. In pandas, `mean()` and `groupby` skip NaN by default, and `value_counts()` drops NaN unless `dropna=False`; `groupby().agg([\"count\", \"size\"])` shows non-missing values beside rows.",
          "**From checks to tests.** A known case you keep is a test. In R, `stopifnot(nrow(m) == nrow(people))` stops a script when an assumption breaks; the testthat package formalizes tests for functions. In Python, `assert` and pytest do the same (Track 2, Unit 11).",
          "**Minimal examples.** The same small data make a reproducible example (“reprex”) when you ask for help: `dput(head(d))` prints code that rebuilds your data, and the reprex package formats code and output for sharing (R for Data Science, “Workflow: getting help”).",
          "**pandas, step by step.** With one blank score in the survey, `df[\"score\"].mean()` gives 67.545… because pandas skips the missing value, while R’s `mean()` gives NA. `df.groupby(\"group\")[\"score\"].agg([\"mean\", \"count\", \"size\"])` shows, for each group, the mean, the number of non-missing values (`count`) and the number of rows (`size`). Here group A has count 5 and size 6: its mean rests on fewer people than the table suggests.",
          {
            code:"import pandas as pd\ndf = pd.read_csv(\"survey.csv\")   # person 5’s score blank\nprint(df[\"score\"].mean())\nprint(df.groupby(\"group\")[\"score\"].agg([\"mean\", \"count\", \"size\"]))",
            lang:"py",
            label:"Python with pandas · needs a computer"
          },
          {
            ex:"67.54545454545455\n       mean  count  size\ngroup                   \nA      65.2      5     6\nB      69.5      6     6",
            label:"What Python prints",
            mono:true
          }
        ]
      },
      related:["checking-ai-data-work", "r-errors", "missing-values", "sql-joins", "testing-basics", "reproducible-reports"],
      read:[
        {book:"r4ds", where:"Chapter 8, “Workflow: getting help”: section “Making a reprex”"}
      ],
      sources:[
        {t:"R documentation: mean (Arithmetic Mean)", url:"https://stat.ethz.ch/R-manual/R-devel/library/base/html/mean.html"},
        {t:"R documentation: merge (Merge Two Data Frames)", url:"https://stat.ethz.ch/R-manual/R-devel/library/base/html/merge.html"},
        {t:"pandas documentation: DataFrame.mean", url:"https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.mean.html"}
      ],
      checked:"2026-11"
    },
    {
      id:"joins-r",
      title:"Joining tables in R: merge() and dplyr joins",
      aka:["merge()", "inner_join()", "left_join()", "full_join()", "join_by()"],
      tags:["r", "data", "wrangling"],
      summary:"Combine two tables by matching a key column, and check the number of rows each time, because repeated keys multiply rows and unmatched rows can vanish.",
      levels:{
        starter:[
          "Data about one thing is often split over several tables: members in one, their visits in another. Each visit carries the member’s **id**, a **key** that says whose row it is.",
          "A **join** puts matching rows side by side. In base R, `merge(people, visits, by = \"id\")` pairs every person with every visit that has the same id. A person with three visits appears three times. A person with no visits is left out, unless you add `all.x = TRUE`.",
          "It is like a lookup formula in a spreadsheet, done for a whole table at once. The habit that matters most: count the rows before and after (`nrow()`), and ask whether the new number makes sense."
        ],
        builder:[
          {
            table:[
              ["You want", "Base R", "dplyr"],
              ["Matches only (inner join)", "`merge(x, y, by = \"id\")`", "`inner_join(x, y, by = join_by(id))`"],
              ["Every row of x (left join)", "`merge(x, y, by = \"id\", all.x = TRUE)`", "`left_join(x, y, by = join_by(id))`"],
              ["Every row of both (full join)", "`merge(x, y, by = \"id\", all = TRUE)`", "`full_join(x, y, by = join_by(id))`"]
            ]
          },
          "Unmatched rows in a left or full join get `NA` in the other table’s columns. If the key has different names, use `by.x = \"id\", by.y = \"person\"` in `merge()`, or `join_by(id == person)` in dplyr.",
          "**Repeated keys.** A join gives one row per match. If the key repeats in one table, the other table’s values are copied onto each of those rows. That is right for a list of visits and wrong for a summary of people: the mean age of the joined table counts frequent visitors many times. Summarize the many-side first (`aggregate(minutes ~ id, data = visits, FUN = sum)`), then join, to keep one row per person.",
          "Checks: `nrow()` before and after; `anyDuplicated(people$id)` should be 0 for a table with one row per person; `sum(!(visits$id %in% people$id))` counts visits with no matching person."
        ],
        pro:[
          "`merge()` sorts the result by the key unless `sort = FALSE`, and it renames clashing non-key columns with suffixes `.x` and `.y` (dplyr uses the same suffixes). It matches keys exactly, so `1` and `\"1\"` or `\"Mei\"` and `\"Mei \"` don’t match; clean and check key types first.",
          "dplyr’s joins (1.1.0 and later) warn when both tables have repeated keys (“many-to-many relationship”), and accept `relationship = \"one-to-many\"` or `\"many-to-one\"` to state what you expect, so a broken assumption becomes an error. `unmatched = \"error\"` makes rows without a match an error. `semi_join()` and `anti_join()` keep or drop rows of x by whether they have a match, without adding columns: `anti_join(visits, people, by = join_by(id))` lists orphan visits.",
          "SQL’s `JOIN … ON` does the same work inside a database (Unit 10)."
        ]
      },
      related:["sql-joins", "grouped-summaries", "known-case-testing", "dplyr-verbs"],
      read:[
        {book:"r4ds", where:"Chapter 19, “Joins”"}
      ],
      sources:[
        {t:"R documentation: merge (Merge Two Data Frames)", url:"https://stat.ethz.ch/R-manual/R-devel/library/base/html/merge.html"},
        {t:"R for Data Science (2e): Joins", url:"https://r4ds.hadley.nz/joins.html"},
        {t:"dplyr reference: Mutating joins", url:"https://dplyr.tidyverse.org/reference/mutate-joins.html"}
      ],
      checked:"2026-12"
    }
  ],
  terms:[
    {
      id:"tidyverse-term",
      term:"tidyverse",
      def:"A collection of R packages (dplyr, tidyr, ggplot2, readr and others) designed to work together on tidy data. Load it with `library(tidyverse)`.",
      codex:"tidyverse"
    },
    {
      id:"base-r",
      term:"base R",
      def:"The functions that come with R itself, without installing extra packages, such as `subset()`, `table()` and `plot()`. The Data Lab runs base R only.",
      codex:"tidyverse"
    },
    {
      id:"tibble",
      term:"tibble",
      def:"The tidyverse’s version of a data frame. It prints its size and each column’s type; for long tables it shows only the first 10 rows. Base R functions still work on it.",
      codex:"tidyverse"
    },
    {
      id:"dplyr",
      term:"dplyr",
      def:"The tidyverse package for manipulating data frames with verbs such as `filter()`, `select()`, `mutate()` and `summarize()`.",
      codex:"dplyr-verbs"
    },
    {
      id:"filter-verb",
      term:"filter()",
      def:"The dplyr verb that keeps the rows where a condition is TRUE, for example `filter(survey, age >= 30)`. Base R: `subset()`.",
      codex:"dplyr-verbs"
    },
    {id:"select-verb", term:"select()", def:"The dplyr verb that keeps (or drops, with a minus sign) columns by name.", codex:"dplyr-verbs"},
    {
      id:"arrange-verb",
      term:"arrange()",
      def:"The dplyr verb that sorts rows by one or more columns, smallest first; `desc()` reverses. Base R: `d[order(d$x), ]`.",
      codex:"dplyr-verbs"
    },
    {
      id:"mutate-verb",
      term:"mutate()",
      def:"The dplyr verb that adds new columns, or replaces existing ones, using calculations on other columns.",
      codex:"dplyr-verbs"
    },
    {
      id:"pipe-operator",
      term:"pipe (|> or %>%)",
      def:"An operator that passes the result on its left as the first argument of the function on its right, so `x |> f()` means `f(x)`. Read it as “then”. `|>` is built into R; `%>%` comes from the magrittr package.",
      codex:"pipes-r"
    },
    {
      id:"group-by",
      term:"group_by()",
      def:"The dplyr verb that marks rows as belonging to groups, so that later verbs such as `summarize()` work group by group.",
      codex:"grouped-summaries"
    },
    {
      id:"summarise-verb",
      term:"summarize()",
      def:"The dplyr verb that boils rows down to summary values, such as a mean or a count; one row per group after `group_by()`. `summarise()` with an s is the same function, and R’s messages use that spelling.",
      codex:"grouped-summaries"
    },
    {
      id:"count-verb",
      term:"count()",
      def:"A dplyr shortcut that counts the rows for each value (or combination of values), giving a column `n`. Base R: `table()`.",
      codex:"grouped-summaries"
    },
    {
      id:"pivot-longer",
      term:"pivot_longer()",
      def:"The tidyr function that makes a table longer by stacking several columns into rows: their names go into one new column and their values into another.",
      codex:"reshaping-data"
    },
    {
      id:"pivot-wider",
      term:"pivot_wider()",
      def:"The tidyr function that makes a table wider by spreading the values of one column out into several new columns.",
      codex:"reshaping-data"
    },
    {
      id:"ggplot2",
      term:"ggplot2",
      def:"The tidyverse package for charts, built on the grammar of graphics: data, aesthetic mappings and geoms, added together in layers with `+`.",
      codex:"ggplot2-basics"
    },
    {
      id:"aesthetic-mapping",
      term:"aesthetic mapping",
      def:"In ggplot2, a link from a column of data to a visual property such as x position, color or shape, written inside `aes()`.",
      codex:"ggplot2-basics"
    },
    {
      id:"geom",
      term:"geom",
      def:"In ggplot2, the kind of mark that draws the data: `geom_point()`, `geom_bar()`, `geom_line()`, `geom_boxplot()` and others.",
      codex:"ggplot2-basics"
    },
    {
      id:"facet-ggplot",
      term:"facet (in ggplot2)",
      def:"A panel of a chart showing one subset of the data; `facet_wrap(~ group)` makes one panel per group with shared axes (small multiples).",
      codex:"ggplot2-basics"
    },
    {
      id:"ggplot-theme",
      term:"theme (in ggplot2)",
      def:"The settings for a chart’s non-data parts: background, grid lines, fonts and legend position, such as `theme_minimal()`.",
      codex:"ggplot2-basics"
    },
    {
      id:"quarto",
      term:"Quarto",
      def:"A free, open-source publishing system that turns a `.qmd` file of text and code into HTML, Word or PDF, running the code each time so results stay current.",
      codex:"reproducible-reports"
    },
    {
      id:"yaml-header",
      term:"YAML header",
      def:"The settings block at the top of a Quarto (or R Markdown) file, between two `---` lines: title, author, output format.",
      codex:"reproducible-reports"
    },
    {
      id:"code-chunk",
      term:"code chunk",
      def:"A block of code inside a Quarto document, fenced by three backticks and `{r}`, which runs when the document is rendered; `#|` lines set its options.",
      codex:"reproducible-reports"
    },
    {
      id:"known-case-test",
      term:"known-case test",
      def:"Running code on a tiny dataset whose correct answer you worked out by hand first, to see whether the code gets it right.",
      codex:"known-case-testing"
    },
    {
      id:"sanity-check",
      term:"sanity check",
      def:"A quick test of whether a result is even possible: shares that add up to 1, a mean inside the data’s range, a row count you expected.",
      codex:"known-case-testing"
    },
    {
      id:"silent-failure",
      term:"silent failure",
      def:"Code that runs with no error or warning but gives a wrong result, such as `mean(x, na.omit = TRUE)`, where R ignores the wrong argument name.",
      codex:"known-case-testing"
    },
    {
      id:"ai-log",
      term:"AI log",
      def:"A dated record of how you used an AI tool in a piece of work: the tool and version, your prompts, its replies, what you changed and how you checked it.",
      codex:"checking-ai-data-work"
    },
    {
      id:"case-when",
      term:"case_when()",
      def:"A dplyr function that gives each row one of several labels. Each line is `condition ~ label`; the lines are checked from top to bottom and the first TRUE one wins. `.default` labels the rest.",
      codex:"dplyr-verbs"
    },
    {
      id:"cut-r",
      term:"cut()",
      def:"A base R function that sorts numbers into bands. `breaks` gives the fence posts between bands, `labels` names the bands, and `right = FALSE` puts a value on a post into the band on its right.",
      codex:"dplyr-verbs"
    },
    {
      id:"merge-r",
      term:"merge()",
      def:"The base R function that joins two tables by a key column: `merge(x, y, by = \"id\")`. By default it keeps only matching rows; `all.x = TRUE` keeps every row of x.",
      codex:"joins-r"
    },
    {
      id:"inner-join",
      term:"inner join",
      def:"A join that keeps only the rows whose key appears in both tables, one row for each match. `merge()` does this by default; dplyr calls it `inner_join()`.",
      codex:"joins-r"
    },
    {
      id:"markdown",
      term:"Markdown",
      def:"A way of writing formatted text with simple marks in plain text: `## Heading`, `**bold**`, `- list item`. Quarto documents are written in it.",
      codex:"reproducible-reports"
    },
    {
      id:"dpi",
      term:"dpi (dots per inch)",
      def:"How many pixels go into each inch of a printed image. A chart 6.3 inches wide at 300 dpi is about 1,890 pixels wide.",
      codex:"ggplot2-basics"
    },
    {
      id:"inline-code",
      term:"inline code (Quarto)",
      def:"A little R inside a sentence of a Quarto document, written as `r` and the code between single backticks. It is replaced by its result each time the document is rendered.",
      codex:"reproducible-reports"
    },
    {
      id:"chunk-option",
      term:"chunk option",
      def:"A setting at the top of a Quarto code chunk, on a line starting `#|`, such as `#| echo: false` (show the result but not the code).",
      codex:"reproducible-reports"
    },
    {
      id:"reproducible-analysis",
      term:"reproducible analysis",
      def:"An analysis that gives exactly the same results when someone else runs the same code on the same data. It makes mistakes traceable, but it doesn’t make them correct.",
      codex:"reproducible-reports"
    }
  ],
  bank:[
    {
      id:"t3u8-q01",
      lesson:"t3u8-l1",
      level:1,
      q:"What is the tidyverse?",
      options:[
        {
          t:"A collection of R packages that work together on tidy data",
          ok:true,
          why:"dplyr, tidyr, ggplot2, readr and others share one design: data first, verbs, tidy tables."
        },
        {t:"A separate programming language that replaces R for data work", why:"It’s a set of R packages; you still write R."},
        {t:"The built-in part of R that needs no installing", why:"That’s base R. The tidyverse is installed with install.packages()."},
        {t:"A website for sharing data sets", why:"It’s software (packages), not a data site."}
      ]
    },
    {
      id:"t3u8-q02",
      lesson:"t3u8-l1",
      level:1,
      q:"How often do you need to run `install.packages(\"tidyverse\")` and `library(tidyverse)`?",
      options:[
        {
          t:"Install once per computer (or to update); load in every new R session",
          ok:true,
          why:"Installing puts the files on the computer; loading makes the functions available in the current session."
        },
        {t:"Both every time you open R", why:"Reinstalling each time is unnecessary and slow; only loading is needed per session."},
        {t:"Both only once, ever", why:"A new session forgets loaded packages, so library() is needed each time."},
        {t:"Load once per computer; install every session", why:"It’s the other way round."}
      ]
    },
    {
      id:"t3u8-q03",
      lesson:"t3u8-l1",
      level:2,
      q:"After `library(tidyverse)`, R prints `dplyr::filter() masks stats::filter()`. What does that mean?",
      options:[
        {
          t:"Plain `filter()` now means dplyr’s version",
          ok:true,
          why:"stats’ version is still reachable as `stats::filter()`. Two packages have a function with that name; the one loaded last wins. `package::function()` chooses explicitly."
        },
        {t:"An error: the tidyverse didn’t load", why:"It’s an informational note; loading succeeded."},
        {t:"stats::filter() has been deleted from your computer", why:"Nothing is deleted; it’s only hidden behind the newer name."},
        {t:"You must uninstall the stats package", why:"stats is part of R and shouldn’t be removed; the note is normal."}
      ]
    },
    {
      id:"t3u8-q04",
      lesson:"t3u8-l1",
      level:2,
      q:"Which code runs in the app’s Data Lab?",
      options:[
        {t:"`subset(d, group == \"B\")`", ok:true, why:"subset() is base R, which is all the lab has."},
        {t:"`filter(d, group == \"B\")`", why:"dplyr isn’t available in the lab; base R’s own filter() is a different function and fails here."},
        {t:"`library(dplyr)`", why:"The lab can’t install or load packages."},
        {t:"`read_csv(\"survey.csv\")`", why:"read_csv() is from readr; the lab has base R’s read.csv()."}
      ]
    },
    {
      id:"t3u8-q05",
      lesson:"t3u8-l1",
      level:2,
      q:"Which call keeps the rows where answer is Yes **or** Unsure?",
      options:[
        {t:"`filter(survey, answer %in% c(\"Yes\", \"Unsure\"))`", ok:true, why:"%in% tests whether each value is one of the listed values."},
        {t:"`filter(survey, answer == \"Yes\" | \"Unsure\")`", why:"The part after | doesn’t compare anything with answer; it’s an error."},
        {t:"`filter(survey, answer == \"Yes\", answer == \"Unsure\")`", why:"A comma means and: no answer can be both, so no rows."},
        {t:"`filter(survey, answer = c(\"Yes\", \"Unsure\"))`", why:"One = is a naming mistake, and dplyr stops with an error."}
      ]
    },
    {
      id:"t3u8-q06",
      lesson:"t3u8-l1",
      level:2,
      q:"Which base R code gives the same result as `arrange(d, desc(score))` for a numeric score?",
      options:[
        {t:"`d[order(-d$score), ]`", ok:true, why:"order() of the negated scores lists rows from largest to smallest score."},
        {t:"`d[order(d$score), ]`", why:"That sorts smallest first, like arrange(d, score)."},
        {t:"`sort(d$score, decreasing = TRUE)`", why:"That sorts only the score values, not whole rows."},
        {t:"`d[-order(d$score), ]`", why:"A minus in front of positions *drops* those rows; here it drops them all."}
      ]
    },
    {
      id:"t3u8-q07",
      lesson:"t3u8-l1",
      level:3,
      q:"Ama runs `arrange(survey, score)` and sees a sorted table. Later, `head(survey)` shows the original order. Why?",
      options:[
        {
          t:"dplyr verbs return a new table, and she didn’t store it",
          ok:true,
          why:"So survey is unchanged. To keep the sorted version: `survey_sorted <- arrange(survey, score)`."
        },
        {t:"arrange() only sorts temporarily, for about five minutes", why:"There’s no timer; the sorted result was simply never stored."},
        {t:"head() always unsorts data", why:"head() shows the first rows in their current order."},
        {t:"She needed `sort = TRUE`", why:"arrange() has no sort argument; the sorting worked, it just wasn’t saved."}
      ]
    },
    {
      id:"t3u8-q08",
      lesson:"t3u8-l1",
      level:3,
      q:"Chen’s teaching laptop can’t install software, and his students use Chromebooks. They need dplyr and ggplot2. What’s the most practical option?",
      options:[
        {
          t:"Posit Cloud, which runs RStudio in the browser",
          ok:true,
          why:"Each project can install the tidyverse, and it needs only a browser and account. Check the free plan’s compute-hour limit before relying on it for a whole class."
        },
        {t:"The app’s Data Lab", why:"The lab runs base R only; it can’t load dplyr or ggplot2."},
        {
          t:"Email the code to one student with a laptop to run for everyone",
          why:"Possible, but then the other students never run R themselves. Posit Cloud gives each of them R in the browser."
        },
        {t:"There’s no way to do it without installing R locally", why:"Posit Cloud runs R on a server, so nothing is installed on the Chromebook."}
      ]
    },
    {
      id:"t3u8-q09",
      lesson:"t3u8-l1",
      level:3,
      q:"Some ages in Mei’s data are NA. `nrow(d[d$age > 40, ])` gives 7, but `nrow(subset(d, age > 40))` gives 5. What explains the difference?",
      options:[
        {
          t:"Brackets return an all-NA row for each missing age; subset() drops them, so 2 ages are probably missing",
          ok:true,
          why:"An NA condition can’t be TRUE or FALSE; brackets keep a placeholder row, subset() and filter() drop it."
        },
        {t:"subset() has a bug", why:"It’s deliberate: subset() keeps only rows where the condition is TRUE."},
        {t:"Brackets count the header row", why:"nrow() never counts the header; the extra rows are NA rows."},
        {t:"`>` behaves differently in brackets", why:"The comparison is the same; the difference is how NA results are treated."}
      ]
    },
    {
      id:"t3u8-q10",
      lesson:"t3u8-l2",
      level:1,
      q:"What does `mutate()` do?",
      options:[
        {
          t:"Adds new columns (or replaces existing ones) calculated from other columns",
          ok:true,
          why:"Every row gets the calculation, like filling a formula down a spreadsheet column."
        },
        {t:"Removes rows that don’t match a condition", why:"That’s filter()."},
        {t:"Changes the order of rows", why:"That’s arrange()."},
        {t:"Combines two tables into one", why:"That is a join, such as `merge()` (Lesson 6). `mutate()` works on one table."}
      ]
    },
    {
      id:"t3u8-q11",
      lesson:"t3u8-l7",
      level:2,
      q:"`x <- c(1, 4, 9)`. What does `x |> sum() |> sqrt()` return?",
      options:[
        {t:"About 3.74", ok:true, why:"Take x, then sum it (14), then take the square root: √14 ≈ 3.74. The steps run from left to right."},
        {t:"6", why:"That is `sum(sqrt(x))`: the square roots 1, 2 and 3 added up. Here `sum()` comes first."},
        {t:"14", why:"14 is the sum. The pipe passes it on to `sqrt()`."},
        {t:"An error", why:"Both functions have parentheses, so the built-in pipe is happy."}
      ]
    },
    {
      id:"t3u8-q12",
      lesson:"t3u8-l7",
      level:1,
      q:"Which pipe works in the Data Lab without loading any package?",
      options:[
        {t:"`|>`", ok:true, why:"The built-in pipe is part of base R (since 4.1.0), so it works anywhere R runs, including the Data Lab."},
        {t:"`%>%`", why:"`%>%` comes from the magrittr package, which the Data Lab doesn’t have."},
        {t:"Both", why:"Only `|>` is built in. `%>%` needs magrittr, which loads with the tidyverse."},
        {t:"Neither: pipes need the tidyverse", why:"The built-in pipe needs no package."}
      ]
    },
    {
      id:"t3u8-q13",
      lesson:"t3u8-l7",
      level:2,
      q:"Which is valid with the native pipe?",
      options:[
        {t:"`survey |> lm(score ~ hours, data = _)`", ok:true, why:"`_` used once as a named argument is allowed (R 4.2.0+)."},
        {t:"`survey |> nrow`", why:"The right side must be a call: `nrow()`."},
        {t:"`survey |> lm(score ~ hours, data = .)`", why:"The dot is magrittr’s placeholder; with |> it’s just an unknown object named `.`."},
        {t:"`survey |> nrow(_)`", why:"`_` must be a named argument, so this is an error."}
      ]
    },
    {
      id:"t3u8-q14",
      lesson:"t3u8-l2",
      level:2,
      q:"Pass is 50 or more and distinction is 80 or more. Which call gives a score of 85 the label \"distinction\"?",
      options:[
        {
          t:"`case_when(score >= 80 ~ \"distinction\", score >= 50 ~ \"pass\", .default = \"resit\")`",
          ok:true,
          why:"The stricter condition comes first, so 85 stops at `score >= 80`. Conditions are checked top to bottom."
        },
        {
          t:"`case_when(score >= 50 ~ \"pass\", score >= 80 ~ \"distinction\", .default = \"resit\")`",
          why:"85 ≥ 50 is TRUE on the first line, so it gets \"pass\" and never reaches the second line."
        },
        {
          t:"`case_when(score > 85 ~ \"distinction\", score >= 50 ~ \"pass\", .default = \"resit\")`",
          why:"85 is not **more than** 85, so it falls through to \"pass\". Use `>=`."
        },
        {
          t:"`case_when(score >= 50 ~ \"pass\", .default = \"distinction\")`",
          why:"Every score of 50 or more gets \"pass\", and `.default` would label everything below 50 \"distinction\"."
        }
      ]
    },
    {
      id:"t3u8-q15",
      lesson:"t3u8-l2",
      level:2,
      q:"In base R, `transform(d, a = hours * 52, b = a / 365)` fails with `object 'a' not found`. Which fixes it while keeping base R?",
      options:[
        {
          t:"Create `a` first, then `b` in a second step (for example `d$a <- d$hours * 52; d$b <- d$a / 365`)",
          ok:true,
          why:"transform() evaluates against the original data. So a column it creates isn’t visible to its other arguments."
        },
        {t:"Swap the order: `b` first, then `a`", why:"b would still need a, which doesn’t exist yet."},
        {t:"Use `==` instead of `=`", why:"`=` is right for naming new columns; `==` compares."},
        {t:"Wrap it in `library(dplyr)`", why:"That isn’t base R (and can’t load in the Data Lab). In dplyr, mutate() would allow it."}
      ]
    },
    {
      id:"t3u8-q16",
      lesson:"t3u8-l7",
      level:3,
      q:"Lucía finds tutorial code using `%>%`. She uses `|>` in her own scripts. What’s good advice?",
      options:[
        {
          t:"Recognize both, and use one consistently in new code",
          ok:true,
          why:"Either works: for everyday chains they behave the same; R for Data Science recommends |> for new code."
        },
        {t:"%>% code is broken and must be rewritten", why:"It runs fine whenever magrittr (or the tidyverse) is loaded."},
        {t:"|> only works on tibbles", why:"|> works with any function call, including base R functions on data frames."},
        {t:"Mixing the two pipes in one script causes wrong answers", why:"Mixing works; it’s just less tidy."}
      ]
    },
    {
      id:"t3u8-q17",
      lesson:"t3u8-l7",
      level:3,
      q:"Oluwaseun’s pipeline is 25 lines long and hard to debug. What does the tidyverse style guide suggest?",
      options:[
        {
          t:"Break it up and give the intermediate result a good name",
          ok:true,
          why:"Pipelines over about 10–15 lines get hard to follow; named pieces can be checked one at a time."
        },
        {t:"Put it all on one line", why:"That makes it harder to read, not easier."},
        {t:"Switch from |> to %>%", why:"The pipe type doesn’t change the length or readability."},
        {t:"Nest every function inside the next one instead of piping", why:"Nesting is harder to read than a pipeline."}
      ]
    },
    {
      id:"t3u8-q18",
      lesson:"t3u8-l2",
      level:3,
      q:"Hana has a single number column `rain_mm`. She wants a column `wet` that’s \"yes\" when rain_mm is over 1 and \"no\" otherwise, in base R in the Data Lab. Which works?",
      options:[
        {t:"`d$wet <- ifelse(d$rain_mm > 1, \"yes\", \"no\")`", ok:true, why:"Base ifelse() needs no package and gives one value per row."},
        {t:"`d <- mutate(d, wet = if_else(rain_mm > 1, \"yes\", \"no\"))`", why:"mutate() and if_else() are dplyr; the lab can’t load it."},
        {t:"`d$wet <- if (d$rain_mm > 1) \"yes\" else \"no\"`", why:"`if` needs one TRUE or FALSE, not a whole column; R 4.2+ gives an error."},
        {t:"`d$wet == ifelse(d$rain_mm > 1, \"yes\", \"no\")`", why:"`==` compares; it doesn’t store a new column."}
      ]
    },
    {
      id:"t3u8-q19",
      lesson:"t3u8-l3",
      level:1,
      q:"What does `group_by(group)` on its own do to a table?",
      options:[
        {
          t:"Marks the groups for later verbs; the rows don’t change",
          ok:true,
          why:"Printing shows `# Groups: group [2]`; the effect appears with summarize() or mutate()."
        },
        {t:"Sorts the rows by group", why:"It doesn’t reorder rows; use arrange() for that."},
        {t:"Collapses the table to one row per group, like a summary", why:"That’s summarize() after group_by()."},
        {t:"Deletes the group column", why:"Nothing is deleted."}
      ]
    },
    {
      id:"t3u8-q20",
      lesson:"t3u8-l3",
      level:2,
      q:"Group A’s weekly hours are 3, 5, 4, 7, 3 and 2. What’s `median(hours)` for group A?",
      options:[
        {t:"3.5", ok:true, why:"Sorted: 2, 3, 3, 4, 5, 7. The median is halfway between the 3rd and 4th values: (3 + 4) ÷ 2 = 3.5."},
        {t:"4", why:"4 is the mean (24 ÷ 6). The median is the middle of the sorted values."},
        {t:"3", why:"3 is the most common value (the mode)."},
        {t:"7", why:"7 is the maximum."}
      ]
    },
    {
      id:"t3u8-q21",
      lesson:"t3u8-l3",
      level:2,
      q:"Which base R line matches `survey |> group_by(group) |> summarize(m = mean(score))`?",
      options:[
        {t:"`tapply(d$score, d$group, mean)`", ok:true, why:"tapply(values, groups, function): the mean score for each group."},
        {t:"`tapply(d$group, d$score, mean)`", why:"Values and groups are swapped; R would try to average the group letters."},
        {t:"`mean(d$score)`", why:"That’s one mean for everyone, without groups."},
        {t:"`table(d$group)`", why:"That counts people per group; it doesn’t average scores."}
      ]
    },
    {
      id:"t3u8-q22",
      lesson:"t3u8-l3",
      level:2,
      q:"`count(survey, answer)` gives No 4, Unsure 2, Yes 6. Adding `|> mutate(share = n / sum(n))` gives what share for No?",
      options:[
        {t:"0.333", ok:true, why:"4 ÷ 12 = 0.333: a third of the people."},
        {t:"4", why:"That’s the count, n."},
        {t:"0.4", why:"That’s 4 ÷ 10; the total is 4 + 2 + 6 = 12."},
        {t:"33", why:"That’s a percentage. The code gives a proportion between 0 and 1."}
      ]
    },
    {
      id:"t3u8-q23",
      lesson:"t3u8-l3",
      level:3,
      q:"Tomás reports “Group C has the highest mean satisfaction: 9.5”. His summary shows group C has n = 2, while others have n = 150 or more. What’s the best response?",
      options:[
        {
          t:"Report the group sizes; a mean from 2 people is unstable",
          ok:true,
          why:"It shouldn’t be headlined: small groups produce extreme averages by chance; always show n alongside a grouped mean."
        },
        {t:"Delete group C from the data", why:"Hiding data isn’t honest; report it with its size and a caution."},
        {t:"Average the three group means and report that instead", why:"That hides the problem, and it weights a 2-person group the same as a 150-person one."},
        {t:"Nothing: a mean is a mean", why:"The same mean is far less trustworthy from 2 people than from 150."}
      ]
    },
    {
      id:"t3u8-q24",
      lesson:"t3u8-l8",
      level:2,
      q:"A wide table has 4 rows (one per shop) and columns `shop`, `jan`, `feb`, `mar`. After `pivot_longer(cols = jan:mar, names_to = \"month\", values_to = \"sales\")`, what are its dimensions?",
      options:[
        {
          t:"12 rows, 3 columns (shop, month, sales)",
          ok:true,
          why:"4 shops × 3 months = 12 rows; the three month columns become one name column and one value column."
        },
        {t:"4 rows, 3 columns", why:"The row count grows: each shop gets one row per month."},
        {t:"12 rows, 4 columns", why:"jan, feb and mar disappear into month and sales, leaving 3 columns."},
        {t:"3 rows, 4 columns", why:"That’s more like the wide shape turned sideways."}
      ]
    },
    {
      id:"t3u8-q25",
      lesson:"t3u8-l8",
      level:2,
      q:"In `pivot_wider(names_from = answer, values_from = n, values_fill = 0)`, what does `values_fill = 0` do?",
      options:[
        {t:"Puts 0 where a combination doesn’t occur", ok:true, why:"Without it, those cells would be NA. For counts, an absent combination really is zero."},
        {t:"Replaces every value in the table with 0", why:"Only the missing cells are filled."},
        {t:"Removes any columns that contain a 0", why:"It adds zeros; it doesn’t remove columns."},
        {t:"Starts the counts from 0 instead of 1", why:"Counts are unchanged; only gaps are filled."}
      ]
    },
    {
      id:"t3u8-q26",
      lesson:"t3u8-l8",
      level:3,
      q:"Sione has blood-pressure readings in a wide table and uses `values_fill = 0` when widening, so missing readings become 0. What’s wrong?",
      options:[
        {
          t:"A missing reading is unknown, not zero",
          ok:true,
          why:"0 would wrongly pull averages down. values_fill = 0 suits counts, where absence means none, not measurements, where absence means unknown. Leave them NA."
        },
        {t:"Nothing; 0 is the standard code for missing", why:"0 is a real value; NA is R’s code for missing."},
        {t:"values_fill only accepts text", why:"It accepts numbers; the problem is the meaning."},
        {t:"pivot_wider() can’t be used on measurements", why:"It can; just don’t invent zeros."}
      ]
    },
    {
      id:"t3u8-q27",
      lesson:"t3u8-l8",
      level:3,
      q:"Kenji wants to chart each walker’s distance over the weeks with ggplot2, but his data has columns `name, week1, week2, week3`. What should he do first?",
      options:[
        {
          t:"pivot_longer() the week columns into `week` and `km`",
          ok:true,
          why:"Then each aesthetic has one column to map. ggplot2 maps columns to x, y and color; the week variable must be in a column, not spread across names."
        },
        {t:"pivot_wider() the table", why:"It’s already wide; it needs to get longer."},
        {t:"Delete two of the week columns", why:"That throws away data instead of reshaping it."},
        {t:"Nothing; ggplot2 reads the column names as the x values", why:"ggplot2 maps columns, not column names, to aesthetics."}
      ]
    },
    {
      id:"t3u8-q28",
      lesson:"t3u8-l4",
      level:1,
      q:"In ggplot2, what does `aes()` do?",
      options:[
        {t:"Maps data columns to visual properties such as x and y", ok:true, why:"aes() is short for aesthetic mappings, such as x, y and color."},
        {t:"Adds a title", why:"That’s labs(title = …)."},
        {t:"Saves the chart", why:"That’s ggsave()."},
        {t:"Chooses the type of mark to draw, such as points or bars", why:"That’s the geom."}
      ]
    },
    {
      id:"t3u8-q29",
      lesson:"t3u8-l4",
      level:2,
      q:"Which code draws every point dark green?",
      options:[
        {t:"`ggplot(d, aes(hours, score)) + geom_point(color = \"darkgreen\")`", ok:true, why:"Setting a fixed color goes outside aes(), in the geom."},
        {
          t:"`ggplot(d, aes(hours, score, color = \"darkgreen\")) + geom_point()`",
          why:"Inside aes(), \"darkgreen\" is treated as a data value: default color and a legend saying darkgreen."
        },
        {t:"`ggplot(d, aes(hours, score)) + geom_point(aes(color = group))`", why:"That colors by group."},
        {t:"`ggplot(d, aes(hours, score)) + labs(color = \"darkgreen\")`", why:"labs() sets legend titles, not colors."}
      ]
    },
    {
      id:"t3u8-q30",
      lesson:"t3u8-l4",
      level:2,
      q:"Which geom should you use for the distribution of one numeric column, such as weekly hours?",
      options:[
        {t:"`geom_histogram()` with a chosen binwidth", ok:true, why:"A histogram bins the values to show their shape."},
        {t:"`geom_line()`", why:"Lines suggest change over an ordered variable such as time."},
        {t:"`geom_col()`", why:"geom_col() needs a y value you supply, like precomputed counts."},
        {t:"`facet_wrap()`", why:"That’s not a geom; it splits a chart into panels."}
      ]
    },
    {
      id:"t3u8-q31",
      lesson:"t3u8-l4",
      level:2,
      q:"What’s the difference between `geom_bar()` and `geom_col()`?",
      options:[
        {t:"geom_bar() counts rows; geom_col() draws the y values given", ok:true, why:"Use geom_col() when the counts (or other values) are already in a column."},
        {t:"geom_bar() draws horizontal bars and geom_col() draws vertical ones", why:"Both draw vertical bars by default; orientation is changed by mapping."},
        {t:"geom_col() is only for colors", why:"The “col” is short for column (as in bar), not color."},
        {t:"They’re identical", why:"They differ in where the bar heights come from."}
      ]
    },
    {
      id:"t3u8-q32",
      lesson:"t3u8-l4",
      level:3,
      q:"Fatima’s code is `ggplot(d, aes(hours, score))` on one line and `+ geom_point()` on the next. R draws an empty chart and gives an error. Why?",
      options:[
        {
          t:"The `+` must go at the end of the first line",
          ok:true,
          why:"R ran the first line as complete. A line ending with + tells R more is coming. A line starting with + is a new command."
        },
        {t:"geom_point() needs its own aes() inside the parentheses", why:"It inherits the mappings from ggplot(); the problem is the line break."},
        {t:"hours and score need quotes", why:"aes() uses bare column names."},
        {t:"She must use |> instead of +", why:"Layers are joined with +, never |>."}
      ]
    },
    {
      id:"t3u8-q33",
      lesson:"t3u8-l5",
      level:3,
      q:"Priya’s scatterplot colors two groups red and green. A colleague with red–green color blindness can’t tell them apart. Which change helps most?",
      options:[
        {
          t:"Map shape to group too, and use a safer palette",
          ok:true,
          why:"Use `aes(color = group, shape = group)` and a color-blind-safe palette. A second channel (shape) doesn’t rely on color at all, and palettes such as viridis or Dark2 are designed to stay distinguishable."
        },
        {t:"Make the points bigger so the colors are easier to see", why:"Size alone doesn’t separate the two colors."},
        {t:"Add a title", why:"Useful, but it doesn’t help tell the groups apart."},
        {t:"Use theme_dark() so the colors stand out more", why:"A dark background doesn’t solve the red–green confusion."}
      ]
    },
    {
      id:"t3u8-q34",
      lesson:"t3u8-l4",
      level:2,
      q:"Which base R code, runnable in the Data Lab, draws one box per group of score?",
      options:[
        {t:"`boxplot(score ~ group, data = d)`", ok:true, why:"The formula score ~ group means score split by group."},
        {t:"`ggplot(d, aes(group, score)) + geom_boxplot()`", why:"Correct ggplot2, but the lab can’t load ggplot2."},
        {t:"`hist(d$score)`", why:"That’s one histogram of all scores."},
        {t:"`barplot(d$score)`", why:"That draws one bar per person’s score."}
      ]
    },
    {
      id:"t3u8-q35",
      lesson:"t3u8-l4",
      level:3,
      q:"Ana makes `facet_wrap(~ region)` with 6 regions. One region has 10 times as many people as the others, and its points crowd the panel. She sets `scales = \"free_y\"`. What’s the trade-off?",
      options:[
        {
          t:"Easier to read each panel, harder to compare across panels",
          ok:true,
          why:"Each panel fits its own y-axis, so heights are no longer comparable. Shared scales allow fair comparison; free scales help reading within a panel. Say so in a note if you use them."
        },
        {t:"No trade-off; free scales are always better than shared ones", why:"They make cross-panel comparison misleading if readers assume shared axes."},
        {t:"It removes the large region", why:"No data is removed."},
        {t:"It changes the data values", why:"Only the axis ranges change."}
      ]
    },
    {
      id:"t3u8-q45",
      lesson:"t3u8-l4",
      level:2,
      q:"Which code draws one line per walker from long data with columns name, week (a number) and km?",
      options:[
        {
          t:"`ggplot(long, aes(x = week, y = km, color = name)) + geom_line()`",
          ok:true,
          why:"Mapping color to name also groups the points, so each walker gets their own line."
        },
        {t:"`ggplot(long, aes(x = week, y = km)) + geom_line()`", why:"Without a grouping, ggplot2 joins all nine points into one zig-zag line."},
        {t:"`ggplot(long, aes(x = name, y = km)) + geom_line()`", why:"That puts names on the x-axis; lines should follow time (week)."},
        {t:"`ggplot(walks, aes(x = week1, y = week2)) + geom_line()`", why:"That plots week 1 against week 2 from the wide table, not change over time."}
      ]
    },
    {
      id:"t3u8-q36",
      lesson:"t3u8-l5",
      level:1,
      q:"Which ggplot2 function sets the title, axis labels and caption?",
      options:[
        {t:"`labs()`", ok:true, why:"labs(title, subtitle, x, y, caption, color…, alt) covers the text labels."},
        {t:"`theme()`", why:"theme() controls appearance (fonts, grid, legend position), not the label text."},
        {t:"`aes()`", why:"aes() maps data to visual properties."},
        {t:"`ggsave()`", why:"ggsave() writes the chart to a file."}
      ]
    },
    {
      id:"t3u8-q37",
      lesson:"t3u8-l5",
      level:2,
      q:"Dmitri writes `p + theme(legend.position = \"bottom\") + theme_minimal()` and the legend is still on the right. Why?",
      options:[
        {
          t:"The complete theme added afterwards resets it",
          ok:true,
          why:"Put theme() after theme_minimal(). Later layers override earlier ones; a complete theme replaces all theme settings."
        },
        {t:"legend.position doesn’t accept \"bottom\" as a value", why:"\"bottom\" is a valid value."},
        {t:"theme_minimal() has no legend", why:"It does; the legend just moved back to its default."},
        {t:"He must save the plot first", why:"Saving doesn’t affect theme order."}
      ]
    },
    {
      id:"t3u8-q38",
      lesson:"t3u8-l5",
      level:2,
      q:"Which `ggsave()` call gives a repeatable, print-quality PNG of chart `p`?",
      options:[
        {
          t:"`ggsave(\"p.png\", plot = p, width = 16, height = 10, units = \"cm\", dpi = 300)`",
          ok:true,
          why:"Naming the plot and fixing size and resolution makes the same file every time."
        },
        {t:"`ggsave(\"p.png\")`", why:"It saves the last plot shown at the current window size, which changes between sessions."},
        {t:"A screenshot of the plot window", why:"Size and resolution depend on the screen, and it can’t be rerun from code."},
        {t:"`ggsave(p)`", why:"The first argument is the file name; this fails."}
      ]
    },
    {
      id:"t3u8-q39",
      lesson:"t3u8-l10",
      level:1,
      q:"What are the three kinds of content in a Quarto `.qmd` file?",
      options:[
        {t:"A YAML header, Markdown text and code chunks", ok:true, why:"Settings at the top, prose, and code that runs when rendered."},
        {t:"Slides, tables and charts", why:"Those can be outputs; the source is header, text and chunks."},
        {t:"HTML, CSS and JavaScript", why:"Those may be produced in HTML output, but you don’t write them."},
        {t:"Only R code", why:"The point is mixing text and code in one file."}
      ]
    },
    {
      id:"t3u8-q40",
      lesson:"t3u8-l10",
      level:2,
      q:"A chunk has `#| echo: false`. What appears in the rendered report?",
      options:[
        {t:"The chunk’s results (such as a chart), without its code", ok:true, why:"echo: false hides the code; the chunk still runs."},
        {t:"The code, without results", why:"That’s eval: false."},
        {t:"Nothing at all, but the code runs", why:"That’s include: false."},
        {t:"An error", why:"It’s a normal option."}
      ]
    },
    {
      id:"t3u8-q41",
      lesson:"t3u8-l10",
      level:2,
      q:"What does inline code like `r nrow(survey)` (between backticks) in a Quarto sentence do?",
      options:[
        {
          t:"Inserts the computed value into the sentence",
          ok:true,
          why:"The sentence updates when the data changes. It becomes “12” today and a new number after new data, with no retyping."
        },
        {t:"Shows the code in gray, without running it", why:"It’s run and replaced by its result."},
        {t:"Creates a new chunk", why:"Inline code is inside the sentence."},
        {t:"Only works when the report is rendered to PDF", why:"It works in every format."}
      ]
    },
    {
      id:"t3u8-q42",
      lesson:"t3u8-l10",
      level:3,
      q:"Mei wants a PDF from Quarto but can’t install LaTeX on a work computer. What can she try?",
      options:[
        {
          t:"`format: typst`, which needs no LaTeX",
          ok:true,
          why:"It uses the Typst engine bundled with Quarto. Typst makes PDFs without a separate TeX installation; `format: pdf` needs LaTeX (for example TinyTeX)."
        },
        {t:"`format: html` and rename the file to .pdf", why:"Renaming doesn’t convert the file."},
        {t:"There’s no way to make PDFs without LaTeX", why:"Typst is a bundled alternative."},
        {t:"`format: docx`, then retype it", why:"Word output works, but retyping loses reproducibility."}
      ]
    },
    {
      id:"t3u8-q43",
      lesson:"t3u8-l10",
      level:3,
      q:"Amara’s report renders on her computer but a colleague gets `cannot open file 'C:/Users/amara/Desktop/survey.csv'`. What’s the best fix?",
      options:[
        {
          t:"Keep the file in the project and use a relative path",
          ok:true,
          why:"Put survey.csv in the project folder and read it with `read_csv(\"survey.csv\")`. Relative paths work wherever the project folder is copied."
        },
        {t:"Ask the colleague to create a folder called amara on their C drive", why:"A workaround that breaks again on the next computer."},
        {t:"Paste the data values into the text", why:"Then the analysis can’t be rerun on updated data."},
        {t:"Render to PDF instead of HTML", why:"The format doesn’t change where R looks for the file."}
      ]
    },
    {
      id:"t3u8-q44",
      lesson:"t3u8-l10",
      level:3,
      q:"Which statement about reproducible reports is accurate?",
      options:[
        {
          t:"Every number traces to code, but a mistake repeats exactly",
          ok:true,
          why:"Reproducibility makes errors findable and fixable; it doesn’t guarantee correctness."
        },
        {t:"A reproducible report is guaranteed to give correct results", why:"Wrong code gives the same wrong answer every time."},
        {t:"Reproducible means new data will give the same results", why:"That’s closer to replicable. Reproducible means same data + same code = same results."},
        {t:"They need paid software", why:"R, RStudio Desktop and Quarto are free and open source."}
      ]
    },
    {
      id:"t3u8-q46",
      lesson:"t3u8-l6",
      level:2,
      q:"Kenji’s AI-written code gives each group’s share of Yes answers as 0.25 and 0.25, on data where he knows half of each group said Yes. What is the most likely bug?",
      options:[
        {
          t:"`table()` silently dropped every No and Unsure answer",
          why:"table() counts every value it sees, so No and Unsure are still there. The shares are too small, which points to the wrong denominator."
        },
        {
          t:"`read.csv()` mixed up the group and answer columns",
          why:"Mixed-up columns would give odd labels, not neat quarters. The numbers are exactly half of the right ones: the whole-table total was used."
        },
        {
          t:"`prop.table()` divided by the whole table’s total",
          ok:true,
          why:"Without `margin = 1`, prop.table() divides every count by the grand total, so with two equal groups each share comes out at half its true value."
        },
        {t:"`prop.table()` rounds each share down to a quarter", why:"prop.table() doesn’t round. The values are exact; they’re just divided by the wrong total."}
      ]
    },
    {
      id:"t3u8-q47",
      lesson:"t3u8-l6",
      level:1,
      q:"What does `mean(x, na.omit = TRUE)` return in R when x contains an NA?",
      options:[
        {t:"The mean of the values that aren’t missing", why:"That needs `na.rm = TRUE`. `na.omit` isn’t an argument of mean(), so it changes nothing."},
        {
          t:"An error saying na.omit is not an argument",
          why:"mean() passes unknown arguments to `...` without complaint, so there’s no error. That’s what makes it a silent failure."
        },
        {
          t:"NA: the unknown argument is ignored",
          ok:true,
          why:"R ignores `na.omit = TRUE`, and one missing value makes the mean NA. The right argument is `na.rm = TRUE`."
        },
        {t:"Zero, because missing values count as 0", why:"R never treats NA as 0. A missing value makes the plain mean NA."}
      ]
    },
    {
      id:"t3u8-q48",
      lesson:"t3u8-l6",
      level:3,
      q:"After an AI-written `merge(people, visits, by = \"id\")`, Lucía’s 50 people have become 140 rows, and 6 people are missing. What explains both?",
      options:[
        {t:"merge() sorts the rows and copies the last one", why:"merge() doesn’t copy rows at random. The extra rows come from people with several visits."},
        {
          t:"Repeated visits repeat people; no visits drops them",
          ok:true,
          why:"merge() gives one row per match, so someone with three visits appears three times, and by default (an inner join) people with no visits are left out. `all.x = TRUE` keeps them."
        },
        {
          t:"The id column was read as text, so ids were mixed up",
          why:"Text ids still match exactly when they’re written the same way. The row changes come from the join itself."
        },
        {
          t:"merge() adds NA rows for every missing match",
          why:"By default merge() drops unmatched people; only `all.x = TRUE` keeps them, with NAs. Neither explains the extra rows, which come from repeated visits."
        }
      ]
    },
    {
      id:"t3u8-q49",
      lesson:"t3u8-l6",
      level:3,
      q:"An assistant translates `mean(d$score)` from R into pandas as `df[\"score\"].mean()`. The score column has one missing value. What changes?",
      options:[
        {
          t:"Nothing: both return NA until missing values are removed",
          why:"pandas’ mean() has `skipna=True` by default, so it skips the missing value and returns a number."
        },
        {t:"Nothing: both skip the missing value and average the rest", why:"R’s mean() doesn’t skip NAs unless you add `na.rm = TRUE`; it returns NA."},
        {
          t:"R returns NA; pandas skips the NA and returns a number",
          ok:true,
          why:"The defaults differ: R’s mean() returns NA, pandas skips missing values (`skipna=True`). A translation can change the result without any error."
        },
        {
          t:"pandas stops with an error that names the missing row",
          why:"pandas raises no error here; it skips the missing value. That’s why you check with `df.isna().sum()`."
        }
      ]
    },
    {
      id:"t3u8-q50",
      lesson:"t3u8-l6",
      level:2,
      q:"Fatima has quiz scores for the same 20 students before and after a workshop. An assistant runs `t.test(after, before)`. What should she change?",
      options:[
        {
          t:"Add `paired = TRUE`, because each pair is one student",
          ok:true,
          why:"Each before score and after score belong to the same student. A paired test looks at each student’s change, which the unpaired test ignores."
        },
        {
          t:"Nothing: R’s default t-test suits every comparison",
          why:"R’s default is a Welch test for two independent groups. These scores aren’t independent: they come in pairs."
        },
        {t:"Use `chisq.test()`, because these are quiz scores", why:"Chi-square tests compare counts in categories, not mean scores."},
        {
          t:"Add `var.equal = TRUE`, so the two groups are pooled",
          why:"That switches to the pooled two-sample test, which still treats the two columns as unrelated groups."
        }
      ]
    },
    {
      id:"t3u8-q51",
      lesson:"t3u8-l6",
      level:2,
      q:"In 20 people per group, 6 versus 12 said Yes. An assistant runs `chisq.test()` on the percentages (30% and 60%) instead of the counts. Why is that wrong?",
      options:[
        {
          t:"It needs counts; percentages act like 100 people",
          ok:true,
          why:"Chi-square treats the numbers as counts, so 30 and 60 out of 100 look like five times as much data. Here p falls from about 0.11 to about 0.00004."
        },
        {
          t:"Chi-square tests compare means, not proportions",
          why:"Chi-square tests do compare counts in categories (and so proportions). The mistake is giving it percentages instead of counts."
        },
        {t:"The percentages should be rounded to whole tens first", why:"30% and 60% are already whole tens. Rounding doesn’t turn percentages into counts."},
        {t:"Nothing: the test gives the same p for both", why:"It doesn’t: p ≈ 0.11 from the counts and p ≈ 0.00004 from the percentages."}
      ]
    },
    {
      id:"t3u8-q52",
      lesson:"t3u8-l6",
      level:1,
      q:"An AI summary reports p = 0.03. Which reading is correct?",
      options:[
        {t:"There is a 97% chance that the effect is real", why:"A p-value isn’t the probability that a hypothesis is true or false."},
        {
          t:"There’s a 3% chance the results are due to chance alone",
          why:"The ASA’s 2016 statement warns against exactly this reading. p assumes no effect; it doesn’t give the chance that chance alone was at work."
        },
        {
          t:"Data this extreme would be unusual if there were no effect",
          ok:true,
          why:"p is the probability of results at least this extreme if there were no real effect (and the model holds)."
        },
        {t:"The effect is large enough to matter in practice", why:"p doesn’t measure size or importance. Look at the effect and its confidence interval."}
      ]
    },
    {
      id:"t3u8-q53",
      lesson:"t3u8-l6",
      level:3,
      q:"An assistant’s summary cites “Okafor & Lin (2021), *Journal of Data Habits* 14(2)” with a DOI. What’s the best check before Hana cites it?",
      options:[
        {
          t:"Ask the assistant to confirm that the paper is real",
          why:"A chatbot can confidently confirm a reference it invented. The check has to happen outside the tool."
        },
        {
          t:"Check that the reference follows APA style exactly",
          why:"Invented references are often perfectly formatted. Style says nothing about whether the paper exists."
        },
        {t:"Open it via the DOI or a library search and read it", ok:true, why:"Only the source itself shows that it exists and says what the summary claims."},
        {t:"Keep it if the journal and authors sound plausible", why:"Fabricated references are built to sound plausible. Look the source up and read it."}
      ]
    },
    {
      id:"t3u8-q54",
      lesson:"t3u8-l6",
      level:3,
      q:"An AI-made bar chart of the mean score per group shows bars of 392 and 417, for a test scored out of 100. What happened?",
      options:[
        {
          t:"`geom_col()` stacked every row’s score into a total",
          ok:true,
          why:"geom_col() draws values as they are and stacks rows that share an x position, so each bar is six scores added up. Summarize to means first."
        },
        {
          t:"The axis was truncated, which makes the gap look far bigger",
          why:"A truncated axis changes how big the gap looks, not the values on the bars. Values of 392 and 417 are impossible as mean scores out of 100."
        },
        {t:"The color palette isn’t color-blind-safe", why:"Color can make a chart hard to read, but it can’t change bar heights."},
        {t:"R turned the scores into percentages", why:"Percentages of a score out of 100 would still be at most 100. These bars are totals."}
      ]
    },
    {
      id:"t3u8-q55",
      lesson:"t3u8-l6",
      level:2,
      q:"Mei used an AI assistant to draft the R code in her report. Which record lets someone check her work a year later?",
      options:[
        {
          t:"Prompts, final tested code, versions and the date",
          ok:true,
          why:"The checked code is what reproduces the results; prompts, tool and software versions and the date show how it was made."
        },
        {t:"A screenshot of each chart and the final numbers", why:"Screenshots show results but not how they were made, so nobody can rerun or check the analysis."},
        {
          t:"The tool’s name, since asking again regenerates the code",
          why:"Asking again can give different code: outputs vary and models are updated. Keep the code itself."
        },
        {t:"Nothing: the same prompt always gives the same code", why:"The same prompt can give different answers each time, and models change over time."}
      ]
    },
    {
      id:"t3u8-q56",
      lesson:"t3u8-l2",
      level:2,
      q:"`cut(c(10, 20, 30), breaks = c(-Inf, 20, Inf), labels = c(\"low\", \"high\"), right = FALSE)`. Which label does the value 20 get?",
      options:[
        {t:"high", ok:true, why:"20 sits exactly on the post. With `right = FALSE`, a value on a post goes into the band on its right: “high”."},
        {t:"low", why:"That is what happens without `right = FALSE`: by default a value on a post goes into the band on its left."},
        {t:"NA, because 20 is on the boundary", why:"Every value between −Inf and Inf gets a band. The question is only which one."},
        {t:"Both labels", why:"Each value gets exactly one band."}
      ]
    },
    {
      id:"t3u8-q57",
      lesson:"t3u8-l2",
      level:3,
      q:"Mei writes `d$size <- ifelse(d$kg > 10, \"big\", \"small\")`. A few `kg` values are missing (NA). What do those rows get in `size`?",
      options:[
        {
          t:"NA",
          ok:true,
          why:"`d$kg > 10` is NA for a missing weight, and `ifelse()` passes the NA through. That is honest: the size is unknown. Count them with `sum(is.na(d$size))`."
        },
        {t:"\"small\"", why:"`ifelse()` gives \"small\" only where the condition is FALSE. For a missing weight it is NA, not FALSE."},
        {t:"\"big\"", why:"The condition isn’t TRUE for a missing weight, so it doesn’t get \"big\" either."},
        {t:"An error that stops the code", why:"`ifelse()` doesn’t stop on NA. It gives NA for that row and carries on."}
      ]
    },
    {
      id:"t3u8-q58",
      lesson:"t3u8-l7",
      level:2,
      q:"Tomás’s pipeline has four steps and gives a number that looks wrong. What is a good way to find the faulty step?",
      options:[
        {
          t:"Run it one step at a time, looking at the result after each step",
          ok:true,
          why:"Delete the last step, run, look; then add the steps back one by one. The first surprising result points to the faulty step."
        },
        {t:"Rewrite it as nested function calls", why:"Nesting does the same steps in a harder-to-read form, and makes the faulty step harder to find."},
        {t:"Change `|>` to `%>%`", why:"For everyday steps both pipes behave the same, so this changes nothing."},
        {t:"Add more steps at the end to correct the number", why:"That hides the problem instead of finding it."}
      ]
    },
    {
      id:"t3u8-q59",
      lesson:"t3u8-l3",
      level:2,
      q:"What does `ave(c(10, 20, 60), c(\"x\", \"x\", \"y\"))` return?",
      options:[
        {t:"15 15 60", ok:true, why:"`ave()` gives each value the mean of its own group: group x is (10 + 20) ÷ 2 = 15, group y is 60. One value per row."},
        {t:"30 30 30", why:"That is the overall mean, (10 + 20 + 60) ÷ 3, given to every row. `ave()` uses each row’s own group."},
        {t:"15 60", why:"That is one value per group, like `tapply()`. `ave()` keeps one value per row."},
        {t:"10 20 60", why:"Those are the values themselves. `ave()` replaces each with its group’s mean."}
      ]
    },
    {
      id:"t3u8-q60",
      lesson:"t3u8-l8",
      level:1,
      q:"In `reshape(walks, direction = \"long\", …)`, which argument lists the columns to stack into rows?",
      options:[
        {t:"`varying`", ok:true, why:"`varying` names the columns whose values are stacked, such as week1, week2 and week3."},
        {t:"`v.names`", why:"`v.names` names the new column of values (such as km)."},
        {t:"`timevar`", why:"`timevar` names the new column that says which of the stacked columns a row came from (the week)."},
        {t:"`idvar`", why:"`idvar` is the column that says whose row it is (such as name)."}
      ]
    },
    {
      id:"t3u8-q61",
      lesson:"t3u8-l8",
      level:3,
      q:"Fatima’s wide table has 50 students and 4 test columns. She expects her long table to have 200 rows, but `nrow()` gives 150. What should she suspect first?",
      options:[
        {
          t:"One test column was left out of the columns to stack",
          ok:true,
          why:"50 × 3 = 150, so only three columns were stacked. Check `varying` (or `cols` in `pivot_longer()`)."
        },
        {
          t:"Nothing: reshaping often loses some rows",
          why:"Reshaping never loses values on its own. A row count that doesn’t match rows × columns means something is wrong."
        },
        {t:"Some students have missing scores", why:"Missing scores still become rows, with NA in them, unless you ask to drop them."},
        {t:"The table has 50 rows too many", why:"The wide table has 50 rows; the long one should have 50 × 4. The long table is short, not long."}
      ]
    },
    {
      id:"t3u8-q62",
      lesson:"t3u8-l9",
      level:1,
      q:"Which rows does `merge(x, y, by = \"id\")` keep, by default?",
      options:[
        {
          t:"Only rows whose id appears in both tables",
          ok:true,
          why:"By default `merge()` makes an inner join: one row for each match, and unmatched rows on either side are left out."
        },
        {t:"Every row of x", why:"That needs `all.x = TRUE` (a left join)."},
        {t:"Every row of both tables", why:"That needs `all = TRUE`."},
        {t:"The first matching row for each id", why:"A merge keeps **every** match, so a repeated id gives several rows."}
      ]
    },
    {
      id:"t3u8-q63",
      lesson:"t3u8-l9",
      level:2,
      q:"`people` has 4 rows with ids 1, 2, 3 and 4. `orders` has 5 rows with ids 1, 1, 1, 2 and 4. How many rows does `merge(people, orders, by = \"id\")` give?",
      options:[
        {t:"5", ok:true, why:"Each match is a row: id 1 matches three orders, id 2 one and id 4 one. Person 3 has no orders and is left out: 3 + 1 + 1 = 5."},
        {t:"4", why:"That is one row per person. Person 1 has three orders, so they appear three times, and person 3 drops out."},
        {t:"9", why:"That adds the two tables. A join pairs matching rows; it doesn’t stack the tables."},
        {t:"6", why:"That would keep person 3 too, with no order. Only `all.x = TRUE` keeps unmatched people."}
      ]
    },
    {
      id:"t3u8-q64",
      lesson:"t3u8-l9",
      level:3,
      q:"Priya joins `customers` to `orders` and wants **every** customer in the result, including those who haven’t ordered yet. Which call?",
      options:[
        {
          t:"`merge(customers, orders, by = \"id\", all.x = TRUE)`",
          ok:true,
          why:"`all.x = TRUE` keeps every row of the first table. Customers with no orders get `NA` in the order columns."
        },
        {t:"`merge(customers, orders, by = \"id\")`", why:"The default inner join leaves out customers with no orders."},
        {t:"`merge(customers, orders, by = \"id\", all.y = TRUE)`", why:"That keeps every row of the **second** table, orders, not every customer."},
        {t:"`merge(orders, customers, by = \"id\")`", why:"Swapping the tables doesn’t change an inner join: customers without orders are still left out."}
      ]
    },
    {
      id:"t3u8-q65",
      lesson:"t3u8-l9",
      level:3,
      q:"Before a join, the mean age of a club’s 40 members is 34. After joining members to their visits, `mean(m$age)` gives 41. What is the most likely reason?",
      options:[
        {
          t:"Older members visit more often, so their ages are repeated more",
          ok:true,
          why:"The joined table has one row per visit. Members with many visits count many times, and members with none drop out. Use the members table for the mean age."
        },
        {t:"`merge()` changed some ages", why:"`merge()` copies values unchanged; it only repeats them."},
        {t:"The joined table has missing ages", why:"Missing ages would give NA, not a higher number."},
        {t:"Rounding in `mean()`", why:"Rounding can’t move a mean by 7 years."}
      ]
    },
    {
      id:"t3u8-q66",
      lesson:"t3u8-l9",
      level:2,
      q:"`people` should have one row per person. Which line checks that no id is repeated?",
      options:[
        {t:"`anyDuplicated(people$id)`, which should give 0", ok:true, why:"`anyDuplicated()` gives 0 when no value repeats, or the position of the first repeat."},
        {t:"`nrow(people)`", why:"That counts rows, but can’t tell you whether an id appears twice."},
        {t:"`table(people$name)`", why:"Names can repeat for different people, and ids are the key, not names."},
        {t:"`mean(people$id)`", why:"A mean says nothing about repeats."}
      ]
    },
    {
      id:"t3u8-q67",
      lesson:"t3u8-l9",
      level:2,
      q:"Which `merge()` call keeps the same rows as dplyr’s `left_join(people, visits, by = join_by(id))`?",
      options:[
        {t:"`merge(people, visits, by = \"id\", all.x = TRUE)`", ok:true, why:"A left join keeps every row of the first (left) table, as `all.x = TRUE` does."},
        {t:"`merge(people, visits, by = \"id\")`", why:"That is an inner join, like `inner_join()`."},
        {t:"`merge(people, visits, by = \"id\", all = TRUE)`", why:"That keeps every row of both tables, like `full_join()`."},
        {t:"`merge(visits, people, by = \"id\")`", why:"That is still an inner join, with the tables in the other order."}
      ]
    },
    {
      id:"t3u8-q68",
      lesson:"t3u8-l5",
      level:1,
      q:"In `ggsave(…, dpi = 300)`, what does dpi set?",
      options:[
        {
          t:"Dots per inch: how many pixels go into each inch of the saved image",
          ok:true,
          why:"Width in pixels = width in inches × dpi. More dpi gives a sharper, larger PNG."
        },
        {t:"The file format", why:"The extension (.png, .pdf) sets the format."},
        {t:"The text size", why:"Text size comes from the theme (`base_size`), not dpi."},
        {t:"How many charts are saved", why:"`ggsave()` saves one chart per call."}
      ]
    },
    {
      id:"t3u8-q69",
      lesson:"t3u8-l5",
      level:2,
      q:"Sione’s chart will be printed on a large poster. Which format stays sharp when it is enlarged?",
      options:[
        {t:"PDF or SVG, which are vector formats", ok:true, why:"Vector files store shapes, so they can be drawn sharply at any size."},
        {t:"PNG at 72 dpi", why:"A low-resolution pixel image blurs when it is enlarged."},
        {t:"A screenshot of the chart", why:"A screenshot is a pixel image at screen resolution, and it can’t be remade from code."},
        {t:"Any format, because posters are printed from far away", why:"People look at posters closely too, and blurred text is hard to read."}
      ]
    },
    {
      id:"t3u8-q70",
      lesson:"t3u8-l5",
      level:3,
      q:"Ravi’s chart title is “Bar chart of answer”. Which title helps readers most?",
      options:[
        {t:"“Half the group answered Yes”", ok:true, why:"A title that states the finding tells readers what to look for. The chart type and column name add nothing."},
        {t:"“answer”", why:"A column name is not a title, and it says nothing about the result."},
        {t:"“Figure 1”", why:"A number helps refer to the chart, but it says nothing about it."},
        {t:"“Survey results”", why:"That names the topic, not the point."}
      ]
    }
  ]
});

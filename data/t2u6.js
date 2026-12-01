/* Track 2 · Unit 6 · The command line */
ICA.addUnit({
  id:"t2u6", track:"t2", n:6, title:"The command line", icon:"⌨️",
  blurb:"Talk to your computer in typed commands. You open a shell on your computer, or on an Android phone with the free Termux app, and type every command yourself. You find your way around folders, make, copy, move and delete files in a practice folder, search and count text, and join commands with pipes. You also learn to read error messages, get help, and decide calmly whether a command from a website or an AI tool is safe to run.",
  goals:[
    "Explain what a shell, a terminal and the command line are, open one on your device, and read a command as a program, flags and arguments",
    "Find your way around folders with `pwd`, `ls` and `cd`, using absolute and relative paths, `..`, `~`, Tab completion and quotes",
    "Make, write, copy, move, rename and delete files and folders in a practice folder, and check wildcards before you delete",
    "Read, count and search text with `cat`, `head`, `tail`, `wc` and `grep`, join commands with pipes and `sort`, and save output with `>` and `>>`",
    "Get help from `--help` and `man`, read the common error messages, and judge `sudo` and copied commands before you run them, in bash and in PowerShell"
  ],
  read:[
    {book:"swc", where:"The Unix Shell: 1. Introducing the Shell; 2. Navigating Files and Directories; 3. Working With Files and Directories; 4. Pipes and Filters; 7. Finding Things", note:"A gentle, well-tested workshop lesson. Every command is shown with its output, so you can follow along by reading even without a computer. Episodes 5 and 6 (Loops, Shell Scripts) go further than this unit."},
    {book:"missing", where:"Lecture 1, “Course Overview + Introduction to the Shell”; Lecture 2, “Command-line Environment” (sections “Arguments”, “Streams” and “AI in the Shell”)", note:"Written for computer science students, so it moves fast. Read it after the lessons; skip anything that feels too far ahead."}
  ],
  lessons:[
  /* ===================== LESSON 1 · Meet the shell ===================== */
  {id:"t2u6-l1", title:"Meet the shell: your first commands", minutes:65,
   hook:{q:"Mei opens a terminal, types `date` and presses Enter. What happens?", options:["A calendar app opens","Today’s date and time appear as a line of text","Nothing, until she clicks OK","An error: she needs an administrator password first"], answer:1, reveal:"A line of text appears with today’s date and time. In a terminal, you type a short command and press Enter, and the computer answers with text in the same window. No app opens and nothing needs clicking. This lesson shows you how to open a terminal on your own device and type your first commands."},
   goals:[
     "Say what a shell is and why people use one",
     "Tell apart the terminal, the shell and the command line, and name the usual shell on Windows, Mac, ChromeOS, Linux and Android",
     "Open a terminal on your device and recognize the prompt",
     "Run `echo`, `date`, `whoami` and `clear`, and get unstuck with Ctrl + C"
   ],
   learn:[
    {h:"Talking to your computer in text", body:[
      {lead:"Most of the time you tell a computer what to do by pointing and tapping. A shell lets you tell it in typed sentences instead."},
      "**Time for this lesson:** about 20 minutes of reading and about 45 minutes of practice. The practice is three short **Your turn** tasks, the Try questions, the check questions and one Apply task. Everything **works on a phone** with the free Termux app (Android), or on a computer. If you can’t install an app, each Your turn also has a version you do on paper.",
      "Think of ordering in a café. You can point at pictures on a menu board, which is easy and needs no practice. Or you can say exactly what you want: “a large tea, no sugar, and two cookies to go”. Pointing is a **graphical interface** (windows, icons, buttons). Saying it exactly is a **[[command-line|command-line interface]]**: you type a line of text, press [[kbd:Enter]], and the computer replies with text.",
      "The program that reads your typed line and carries it out is called a **[[shell]]**. The name is old: it is the outer layer you touch, around the core of the system.",
      {h:"Why people use it"},
      {list:[
        "**Exact steps.** A command says exactly what to do, and the same command does the same thing every time. You can save it in your notes or send it to a friend.",
        "**Repetition.** Renaming 400 photos by hand takes an afternoon. In a shell it can be one line.",
        "**Combining tools.** Small programs can be joined: find the lines that mention tomatoes, then count them. Lesson 9 shows how.",
        "**Reach.** Many programming tools, such as Git (Unit 7) and Python (Unit 8), are used by typing commands. Web servers often have no screen to click at all."
      ]},
      "None of this is hacking, and you don’t need to be a programmer. Scientists, librarians, data analysts and system administrators use shells every day for ordinary work."
    ]},
    {h:"Terminal, shell, command line: three words, three things", body:[
      "People use these words as if they meant the same thing. They are related, but different:",
      {table:[
        ["Word","What it is","Café version"],
        ["[[terminal|Terminal]]","The window app that shows text and passes your typing on","The counter you speak across"],
        ["[[shell|Shell]]","The program that reads each line and runs it","The person who takes your order"],
        ["[[command-line|Command line]]","The way of working: typed commands, text replies. Also the line where you type","Ordering by speaking, not pointing"]
      ]},
      {fig:'<svg viewBox="0 0 340 312"><defs><marker id="t2u6a1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><rect class="d-panel" x="10" y="10" width="270" height="44" rx="8" stroke-width="1.5"/><text x="145" y="30" text-anchor="middle">You type: date</text><text class="s" x="145" y="46" text-anchor="middle">and press Enter</text><path class="d-ink" d="M145,54 L145,76" stroke-width="2" marker-end="url(#t2u6a1)"/><rect class="d-lup" x="10" y="80" width="270" height="48" rx="8" stroke-width="1.5"/><text x="145" y="100" text-anchor="middle">Terminal (the window)</text><text class="s" x="145" y="118" text-anchor="middle">shows text, passes your keys on</text><path class="d-ink" d="M145,128 L145,150" stroke-width="2" marker-end="url(#t2u6a1)"/><rect class="d-rose" x="10" y="154" width="270" height="48" rx="8" stroke-width="1.5"/><text x="145" y="174" text-anchor="middle">Shell: bash, zsh or PowerShell</text><text class="s" x="145" y="192" text-anchor="middle">reads the line, finds the program date</text><path class="d-ink" d="M145,202 L145,224" stroke-width="2" marker-end="url(#t2u6a1)"/><rect class="d-sage" x="10" y="228" width="270" height="48" rx="8" stroke-width="1.5"/><text x="145" y="248" text-anchor="middle">The program date runs</text><text class="s" x="145" y="266" text-anchor="middle">asks the system for the time</text><path class="d-ink" d="M300,252 L300,40" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#t2u6a1)"/><text class="s" x="322" y="150" text-anchor="middle" transform="rotate(-90 322 150)">output comes back</text><text class="s" x="10" y="300">The date appears in the terminal window.</text></svg>', alt:"A vertical flow. At the top, you type date and press Enter. An arrow leads to the terminal, the window that shows text and passes your keys on. Next is the shell, bash, zsh or PowerShell, which reads the line and finds the program date. At the bottom, the program date runs and asks the system for the time. A dashed arrow on the right runs back up to the top, labeled output comes back: the date appears in the terminal window.", cap:"What happens when you press Enter. The terminal is the window; the shell reads your line and runs a program; the program’s answer comes back to the window."},
      "Several shells exist, and each device has a usual one:",
      {list:[
        "**[[bash]]**: the usual shell on Linux, in the Linux part of a Chromebook, and in the Termux app on Android phones.",
        "**[[zsh]]** (say “zee-shell”): the default on Macs since macOS 10.15 Catalina. It understands nearly everything bash does.",
        "**[[powershell|PowerShell]]**: Microsoft’s shell, built into Windows 10 and 11. It has its own command names, but it also understands short names such as `ls` and `cd`. Windows also has an older shell, Command Prompt, which this unit doesn’t use."
      ]},
      "This unit shows bash first, because the same commands work on Linux, ChromeOS, Termux, a Mac and in most online guides. Where PowerShell is different, you see the PowerShell version next to it."
    ]},
    {h:"Opening a terminal on your device", body:[
      {table:[
        ["Device","Where to find it","Shell you get"],
        ["Windows 10","Click the search box on the taskbar, type **PowerShell**, and open **Windows PowerShell**","PowerShell 5.1"],
        ["Windows 11","Right-click **Start** and choose **Terminal**","PowerShell, in the Terminal app"],
        ["Mac","Press [[kbd:Cmd]] + [[kbd:Space]], type **Terminal**, press [[kbd:Return]]","zsh"],
        ["Chromebook","Turn on Linux first: **Settings → About ChromeOS → Developers → Linux development environment → Set up**. Then open **Terminal** from the Launcher","bash"],
        ["Android phone","Install the free **Termux** app (below), then open it","bash"],
        ["iPhone","No terminal is built in. The free a-Shell app gives a similar shell, but some commands differ","Varies"]
      ]},
      "On a Chromebook, Google’s help page says Linux setup can take 10 minutes or more. On a school or work Chromebook, the administrator may have switched Linux off.",
      {h:"Termux: a terminal on an Android phone"},
      "**Termux** is a free, open-source app from the Termux project. It gives your phone a small Linux system with bash and the same basic tools as this unit, so the lesson’s commands work in it. It needs **Android 11 or newer** if you install it from **Google Play**. (The project also offers it on F-Droid, which works from Android 7, but needs an extra app store.)",
      {list:[
        "Install only the app named **Termux** from Google Play or F-Droid. Look-alike apps with similar names are not from the Termux project.",
        "Termux has its own private folder. It can’t see your photos or other files, and you don’t need to give it any permissions for this unit. If it asks for storage access, you can say no.",
        "Above the keyboard, Termux shows a row of extra keys, such as **CTRL**, **TAB** and arrows. You need them for some steps."
      ]},
      {tip:"If your phone is older than Android 11, or you prefer not to install an app, you can still practice. Every Your turn has a **paper version**: you write the command and what you expect it to show. Then you check on the next card."}
    ]},
    {h:"The prompt: the shell is listening", body:[
      "When the window opens, you see a short line of text that ends in a symbol, with a blinking cursor after it. That’s the **[[prompt]]**: the shell’s way of saying “ready, type something”. It often shows your user name, the computer’s name and the folder you are in. Some typical prompts:",
      {code:['amara@garden-laptop:~$','amara@Amaras-Mac ~ %','PS C:\\Users\\amara>','~ $'].join("\n"), lang:"txt", label:"Prompts in bash, zsh, PowerShell and Termux", cap:"bash usually ends in `$`, zsh in `%`, PowerShell in `>`. Termux shows just `~ $`. The `~` is short for your home folder (Lesson 3). A prompt that ends in `#` means you are the all-powerful administrator account: be extra careful there."},
      "Your prompt will look a little different. That’s normal. The symbol at the end is what matters: it means the shell is waiting for you.",
      {key:"Never type the prompt itself. In guides, including this one, a line shown as `$ date` means: type `date` and press Enter. The `$` only shows which lines are typed and which are the computer’s reply."},
      "In this unit, code boxes labeled **Command line** contain only what you type, so the **Copy** button gives you something you can paste. Boxes labeled **What you see** show a conversation: the typed lines start with `$`, and the lines without `$` are the computer’s reply.",
      {h:"Your turn 1 · works on a phone (Termux) or a computer · about 6 minutes"},
      {ol:[
        "Open a terminal on your device (see the table on the last card). Find the prompt and its last symbol.",
        "Type the line below and press [[kbd:Enter]]. Type it yourself; don’t paste it. On Windows, type it **with** the quote marks: `echo \"Hello from the shell\"`.",
        "**Paper version:** write the command in your notes, and under it the line you expect the computer to show.",
        "Compare with the next card."
      ]},
      {code:'echo Hello from the shell', lang:"sh", label:"Command line"}
    ]},
    {h:"Your first commands", body:[
      {h:"Check Your turn 1"},
      {code:['$ echo Hello from the shell','Hello from the shell'].join("\n"), lang:"txt", label:"What you see", cap:"After the reply, the prompt comes back on a new line. On Windows, `echo` without quotes prints **each word on its own line** (`Hello`, `from`, `the`, `shell`). The quotes keep the words together. Lesson 2 explains why."},
      "Here are four safe commands. None of them changes anything on your device:",
      {list:[
        "`echo` repeats the words you give it. It is how scripts print messages, and a safe way to see how the shell reads a line.",
        "`date` shows the date and time. In PowerShell it prints them in a longer form, such as `Friday, November 6, 2026 9:15:42 AM`. The exact format depends on your region settings.",
        "`whoami` (“who am I”) shows which user account the shell is running as. On Windows it shows the computer’s name too, like `garden-laptop\\amara`. In Termux it shows a name such as `u0_a245`: Android gives each app its own user name.",
        "`clear` wipes the window so you can start fresh. Nothing is lost. [[kbd:Ctrl]] + [[kbd:L]] does the same in most shells."
      ]},
      {code:['$ date','Fri Nov  6 09:15:42 UTC 2026','$ whoami','amara'].join("\n"), lang:"txt", label:"What you see (bash)", cap:"Your date, time zone and user name will be different."},
      {h:"Your turn 2 · works on a phone (Termux) or a computer · about 5 minutes"},
      "Type each line, press [[kbd:Enter]], and read the reply before you type the next one. In the third line, put your own first name after `is`. Before you press Enter each time, say or write what you expect.",
      {code:['date','whoami','echo My name is Amara','clear'].join("\n"), lang:"sh", label:"Command line"},
      "**Paper version:** write the four commands, and next to each one what you think it shows. Then compare with the next card."
    ]},
    {h:"Output, silence and getting stuck", body:[
      {h:"Check Your turn 2"},
      {table:[
        ["Command","What you should see"],
        ["`date`","Today’s date and time, in one line"],
        ["`whoami`","Your user name. Windows adds the computer’s name and a `\\`; Termux shows a name like `u0_a245`"],
        ["`echo My name is Amara`","`My name is Amara` (with your name). On Windows: each word on its own line"],
        ["`clear`","An empty window with the prompt at the top"]
      ]},
      "Each reply is called the command’s **[[standard-output|output]]**. After it, the prompt comes back: the shell has finished and is listening again. Many commands that **change** something print **nothing at all** when they succeed. In the shell, silence usually means success. Problems are reported in an error message.",
      {h:"Getting unstuck"},
      {table:[
        ["What you see","What’s happening","What to do"],
        ["`command not found` (PowerShell: “is not recognized”)","No program has that name: usually a typo","Check the spelling and try again. Nothing happened."],
        ["A `>` prompt instead of your usual one (PowerShell `>>`)","You typed a quote mark `\"` and no closing one; the shell is waiting for the rest","Press [[kbd:Ctrl]] + [[kbd:C]] and type the line again"],
        ["No prompt comes back","The program is still running, or waiting for you to type","Press [[kbd:Ctrl]] + [[kbd:C]] to stop it"]
      ]},
      {key:"[[kbd:Ctrl]] + [[kbd:C]] is the shell’s “stop”. It interrupts the running command. In Termux, tap **CTRL** in the extra-keys row, then tap **C**. Copying in a terminal uses other keys: [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:C]] on Linux and ChromeOS, [[kbd:Cmd]] + [[kbd:C]] on a Mac. On Windows, select the text and press [[kbd:Ctrl]] + [[kbd:C]]."},
      {h:"Your turn 3 · works on a phone (Termux) or a computer · about 5 minutes"},
      {ol:[
        "Type `ech hello` (a typo: the `o` is missing) and press [[kbd:Enter]]. Read the error. Nothing has changed.",
        "Type `cat` and press [[kbd:Enter]]. The cursor waits on an empty line, and no prompt comes back. (`cat` shows files, Lesson 5. With no file name, it waits for you to type.) Press [[kbd:Ctrl]] + [[kbd:C]].",
        "**Paper version:** write what you would do if no prompt came back, and what you expect the typo to print. Then compare with the next card."
      ]}
    ]},
    {h:"Common misconceptions", body:[
      {h:"Check Your turn 3"},
      {code:['$ ech hello','bash: ech: command not found'].join("\n"), lang:"txt", label:"What you see (bash)", cap:"zsh on a Mac says `zsh: command not found: ech`. Termux words it differently and may list similar command names. PowerShell starts with `ech : The term 'ech' is not recognized as the name of a cmdlet…` in red."},
      "For `cat`, bash shows nothing until you press [[kbd:Ctrl]] + [[kbd:C]]; then the prompt comes back. PowerShell is different: it asks for a file name with `Path[0]:`. [[kbd:Ctrl]] + [[kbd:C]] stops that too.",
      {list:[
        "**“The terminal is the shell.”** The terminal is the window; the shell is the program inside it that reads your commands. One terminal app can run different shells.",
        "**“The command line is only for programmers or hackers.”** It is an ordinary tool used by researchers, analysts, librarians and administrators.",
        "**“I should type the `$`.”** The `$` (or `%`, or `PS …>`) is the prompt. Type only what comes after it.",
        "**“No output means it didn’t work.”** Many commands print nothing when they succeed. Errors are what get reported.",
        "**“One wrong command can wreck my computer.”** Most commands only look. The few that change things are covered carefully in Lessons 5 to 7, in a practice folder."
      ]}
    ]}
   ],
   try:[
    {id:"t2u6-l1-x1", type:"sort", after:0, q:"Which are reasons people use a shell, and which are myths?", buckets:["A real reason","A myth"], items:[
      {t:"Running the same exact steps again next month", b:0, why:"Commands are text, so they can be saved, repeated and shared. That’s one of the main strengths."},
      {t:"Controlling a web server that has no screen", b:0, why:"Servers are usually managed over the network by typing commands; there may be no desktop to click at all."},
      {t:"Joining small tools, such as “find these lines, then count them”", b:0, why:"Pipes let one program’s output feed the next (Lesson 9)."},
      {t:"It’s mainly used for breaking into computers", b:1, why:"Films show it that way, but shells are ordinary work tools for researchers, analysts and administrators."},
      {t:"You must be a programmer to use one", b:1, why:"You need a handful of commands and some care, not programming knowledge."},
      {t:"Renaming hundreds of files in one go", b:0, why:"Repetitive file jobs are where a shell saves hours."}
    ]},
    {id:"t2u6-l1-x2", type:"match", after:3, q:"Match each word with what it means.", pairs:[
      ["Terminal","The window app that shows text and passes your typing on","The terminal is the window; it doesn’t understand commands itself."],
      ["Shell","The program that reads each line you type and runs it","bash, zsh and PowerShell are shells."],
      ["Prompt","The text the shell shows when it’s ready for a command","It often ends in `$`, `%` or `>`."],
      ["zsh","The default shell on current Macs","Apple made zsh the default in macOS 10.15 Catalina."],
      ["PowerShell","Microsoft’s shell, built into Windows","It has its own command names, and also understands short names such as `ls` and `cd`."]
    ]},
    {id:"t2u6-l1-x3", type:"spot", after:3, q:"Mei is copying lines from a tutorial. Which parts should she **not** type?", ask:"not typed", mono:true, parts:[
      {t:"$", flag:true, why:"That’s the prompt, shown to mark a line you type. Typing it would make `$` part of the command."}, " ", {t:"echo \"Good morning\"", flag:false, why:"This is the command itself; type it exactly, quotes included."}, "\n", {t:"Good morning", flag:true, why:"This is the computer’s reply (output), not something to type."}, "\n", {t:"$", flag:true, why:"Another prompt marking the next typed line."}, " ", {t:"whoami", flag:false, why:"A command to type."}, "\n", {t:"mei", flag:true, why:"The output of `whoami`: the shell prints the user name."}
    ]},
    {id:"t2u6-l1-x8", type:"number", after:4, q:"On her Windows 10 laptop, Ana types `echo Good morning everyone` in PowerShell, without quote marks. How many lines of output does she get?", answer:3, tol:0, unit:"lines", why:"In PowerShell, `echo` prints **each word on its own line**: `Good`, `morning`, `everyone`. That’s **3** lines. With quote marks, `echo \"Good morning everyone\"` prints one line, as bash does without quotes.", wrongs:[
      {v:1, tol:0, why:"That’s what bash prints. PowerShell’s `echo` puts each word on its own line unless the words are inside quote marks."},
      {v:4, tol:0, why:"Count the words after `echo`: Good, morning, everyone. The command name itself isn’t printed."}
    ]},
    {id:"t2u6-l1-x6", type:"mcq", after:6, q:"Sione types `cat` and presses Enter. No prompt comes back and the cursor just waits. What’s the best thing to do?", options:[
      {t:"Press Ctrl + C to stop the command, then check what it needs", ok:true, why:"Right. With no file name, `cat` waits for you to type text. Ctrl + C interrupts it and gives you the prompt back. Nothing is harmed."},
      {t:"Restart the computer or phone", why:"Far more than needed. Ctrl + C stops the waiting command in a second."},
      {t:"Type `$` to get the prompt back", why:"The `$` is something the shell shows, not something you type. Typing it just sends more text to `cat`."},
      {t:"Wait: it’s downloading something", why:"`cat` doesn’t download anything. It’s waiting for input from the keyboard because no file was named."}
    ]}
   ],
   apply:{intro:"Open a real shell on your own device, run the first commands, and write down what you saw.", tasks:[
     {t:"Open a terminal and run four commands (works on a phone with Termux, about 15 minutes)", how:{
       win:["**Windows 10:** click the search box on the taskbar, type `PowerShell`, and open **Windows PowerShell**. **Windows 11:** right-click **Start** and choose **Terminal**. Don’t choose an option marked **(Admin)**: nothing in this unit needs it.","Find the prompt. It looks like `PS C:\\Users\\yourname>`.","Type `echo \"Hello from the shell\"` (with the quotes), then `date`, then `whoami`. Press Enter after each one.","Now type `echo Hello from the shell` **without** quotes. Count the lines PowerShell prints.","Type `clear`."],
       mac:["Press [[kbd:Cmd]] + [[kbd:Space]], type `Terminal` and press [[kbd:Return]].","Find the prompt. It ends in `%`. If you see a message about zsh being the default shell, your account still uses bash; either is fine for this unit.","Type `echo Hello from the shell`, then `date`, then `whoami`. Press Return after each one.","Type `clear`."],
       chromeos:["Select the time at the bottom right, then **Settings → About ChromeOS → Developers**.","Next to **Linux development environment**, select **Set up** and follow the steps. It can take 10 minutes or more.","When it finishes, a Terminal window opens with a prompt ending in `$`. Later, open it from the Launcher by searching for Terminal.","Type `echo Hello from the shell`, then `date`, then `whoami`, then `clear`.","If the Developers option is missing or grayed out, your administrator may have turned Linux off. Use the Phone or tablet steps."],
       phone:["**Android:** open Google Play, search for **Termux**, and install the app called Termux. It needs Android 11 or newer. Open it. After a short welcome text, you see the prompt `~ $`.","Tap the screen to show the keyboard. Type `echo Hello from the shell`, then `date`, then `whoami`. Tap the keyboard’s Enter key after each one.","Type `clear`.","**iPhone, or no app:** write the four commands in your notes app, and next to each one the reply you expect. Check them against the lesson’s **What you see** boxes."]
     }, write:"Copy one command and its output. What does `whoami` show on your device?"}
   ], proof:"A terminal open on your device (or the four commands written out with their expected replies), and the output of `echo`, `date` and `whoami`."},
   read:[
     {book:"swc", where:"The Unix Shell → 1. Introducing the Shell (sections “What is the Shell?”, “Why use the shell?” and “Command not found”)"},
     {book:"missing", where:"Course Overview + Introduction to the Shell → “What is the shell?” and “Why should you care about it?”"}
   ]
  },
  /* ===================== LESSON 2 · How the shell reads a line (new) ===================== */
  {id:"t2u6-l6", title:"How the shell reads a line", minutes:60,
   hook:{q:"In a terminal, Kenji types `echo Hello,    world` with four spaces between the two words, and presses Enter. What appears?", options:["Hello,    world (four spaces, exactly as typed)","Hello, world (one space)","An error: echo can’t handle extra spaces","Nothing, until he adds quotes"], answer:1, reveal:"In bash and zsh it prints “Hello, world” with one space. Before `echo` runs, the shell splits the line into words wherever there are spaces, however many, and hands `echo` two words: `Hello,` and `world`. `echo` prints its words with one space between them. Put the text in quotes and the spaces stay. This lesson explains how the shell reads what you type."},
   goals:[
     "Explain how the shell splits a line into words, and how quotes keep words together",
     "Read a command as a program name, flags and arguments",
     "Use `ls` with the flags `-a` and `-l`, and say what each one changes",
     "Spot the typing mistakes that break a command: a missing space, a wrong capital, an open quote"
   ],
   learn:[
    {h:"The shell splits your line into words", body:[
      {lead:"Before anything runs, the shell cuts your line into words at the spaces. Everything else follows from that."},
      "**Time for this lesson:** about 20 minutes of reading and about 40 minutes of practice. The three **Your turn** tasks **work on a phone** with Termux, or on a computer, and each has a paper version.",
      "When you press [[kbd:Enter]], the shell reads your line from left to right and splits it into **words** wherever there is a space. One space or ten makes no difference: they all just separate words. The **first word** is the name of the program to run. The other words are handed to that program.",
      {code:['$ echo Hello,    world','Hello, world','$ echo \"Hello,    world\"','Hello,    world'].join("\n"), lang:"txt", label:"What you see (bash or zsh)"},
      {ol:[
        "In line 1, the shell finds three words: `echo`, `Hello,` and `world`. It runs `echo` and hands it the other two. `echo` prints its words with one space between them, so the extra spaces are gone.",
        "In line 3, the quote marks make everything between them **one word**, spaces included. The shell removes the quote marks and hands `echo` that one word. All four spaces stay."
      ]},
      {tip:"**PowerShell (Windows 10 and 11)** also splits at spaces, but its `echo` prints **each word on its own line**. A comma there joins words into a list, so `echo Hello,    world` prints `Hello` and `world` on two lines. With quote marks, PowerShell prints `Hello,    world` with all four spaces, just like bash."},
      {h:"Your turn 1 · works on a phone (Termux) or a computer · about 5 minutes"},
      "Before you press [[kbd:Enter]] each time, write down what you expect. Then type the line and compare. **Paper version:** write only your predictions. The answers are on the next card.",
      {code:['echo one     two','echo \"one     two\"','echo \"   spaces at the start\"'].join("\n"), lang:"sh", label:"Command line", cap:"Type five spaces between one and two. In the last line, type three spaces after the first quote mark."}
    ]},
    {h:"Commands, flags and arguments", body:[
      {h:"Check Your turn 1"},
      {table:[
        ["You typed","bash, zsh, Termux","PowerShell"],
        ["`echo one     two`","`one two`","`one` and `two` on two lines"],
        ["`echo \"one     two\"`","`one     two`","`one     two`"],
        ["`echo \"   spaces at the start\"`","`   spaces at the start`","the same"]
      ]},
      "The words after the program’s name have names too. To see them, meet a new command: `ls` (list). It shows what is in a folder. On its own, it lists the folder the shell is in now. Lesson 3 says more about folders.",
      {fig:'<svg viewBox="0 0 340 196"><rect class="d-rose" x="10" y="14" width="56" height="36" rx="6" stroke-width="2"/><text x="38" y="37" text-anchor="middle">ls</text><rect class="d-gold" x="84" y="14" width="56" height="36" rx="6" stroke-width="2"/><text x="112" y="37" text-anchor="middle">-l</text><rect class="d-sage" x="158" y="14" width="124" height="36" rx="6" stroke-width="2"/><text x="220" y="37" text-anchor="middle">Documents</text><text class="s" x="75" y="68" text-anchor="middle">space</text><text class="s" x="149" y="68" text-anchor="middle">space</text><text x="10" y="98">ls: the command</text><text class="s" x="10" y="114">which program to run</text><text x="10" y="140">-l: a flag (option)</text><text class="s" x="10" y="156">changes how it works: “long” list</text><text x="180" y="98">Documents:</text><text x="180" y="114">an argument</text><text class="s" x="180" y="130">what to work on</text><text class="s" x="10" y="186">Spaces separate the words; extra spaces don’t count.</text></svg>', alt:"The command ls -l Documents split into three boxes separated by spaces. ls is the command: which program to run. -l is a flag, or option: it changes how the program works, here a long list. Documents is an argument: what to work on. A note says that spaces separate the words and extra spaces don’t count.", cap:"Reading a command: program name, then flags, then arguments."},
      {list:[
        "The **command** is the program’s name: `ls`.",
        "A **[[flag]]** (also called an **option**) changes how the program behaves. A short flag is a dash and one letter, like `-l` (long format). Long flags use two dashes and a word, like `--all` on Linux and in Termux. (A Mac’s `ls` may not accept long flags.) Short flags can be joined: `ls -l -a` and `ls -la` mean the same.",
        "An **[[argument-shell|argument]]** says what to work on: here, the folder `Documents`. Strictly, every word after the program’s name is an argument, flags included. In everyday speech, “arguments” means the parts that aren’t flags."
      ]}
    ]},
    {h:"Flags change what ls shows", body:[
      "Here is what Amara sees on her Linux laptop, in her home folder. Your list will show your own folders.",
      {code:['$ ls',' Documents   Downloads  \'Garden club\'   Pictures','$ ls -a',' .   ..   .bashrc   Documents   Downloads  \'Garden club\'   Pictures'].join("\n"), lang:"txt", label:"What you see (Linux)", cap:"Linux puts quote marks around a name with spaces, so you can see where it ends. A Mac shows the name without quotes."},
      {list:[
        "`-a` (all) adds **[[hidden-file|hidden files]]**: names that start with a dot, such as `.bashrc`. They aren’t secret. They are usually settings files, left out of normal lists to keep them short. `-a` also shows two special names, `.` and `..`, which Lesson 4 explains.",
        "`-l` (long) shows one item per line, with details."
      ]},
      {code:['$ ls -l Documents','total 8','-rw-r--r-- 1 amara amara    3 Nov  6 15:43 notes.txt','drwxr-xr-x 2 amara amara 4096 Nov  6 15:43 recipes'].join("\n"), lang:"txt", label:"What you see (Linux)"},
      "The first character of each line says what the item is: `d` for a directory (a folder), `-` for an ordinary file. The next nine characters are **[[permissions]]**: who may read (`r`), change (`w`) or run (`x`) it. Then come the owner, a group, the size in bytes, the date it last changed, and the name. For now, noticing `d` versus `-` is enough.",
      {warn:"**PowerShell is different here.** Its `ls` always shows a table with details, and it doesn’t understand `-l` or `-a`: typing them gives an error in red. To include hidden items, type `ls -Force`."},
      {h:"Your turn 2 · works on a phone (Termux) or a computer · about 6 minutes"},
      {ol:[
        "Open a terminal. Type `ls` and press [[kbd:Enter]]. Count the names.",
        "Type `ls -a`. Write down which names are new.",
        "Type `ls -l`. Find one line that starts with `d` and one that starts with `-`, if you have both.",
        "**Windows:** type `ls`, then `ls -Force`, instead of steps 2 and 3. Find the hidden items: their **Mode** column contains an `h`.",
        "**Paper version:** use Amara’s lists above. Write which names `-a` added, and which of her items are folders."
      ]}
    ]},
    {h:"Spaces, capitals and open quotes", body:[
      {h:"Check Your turn 2"},
      "Your lists depend on your device. A new **Termux** home folder is empty, so `ls` prints nothing, and that silence is correct. `ls -a` shows at least `.` and `..`, and `ls -l` shows `total 0`. A **Chromebook**’s new Linux home folder is almost empty too. On Amara’s laptop, `-a` added `.`, `..` and `.bashrc`, and her folders are Documents, Downloads, Garden club and Pictures.",
      "Because the shell splits at spaces, three small typing mistakes cause most early errors:",
      {list:[
        "**A missing space.** `ls-l` is one word, and there’s no program with that name: `bash: ls-l: command not found`.",
        "**A wrong capital.** In bash and zsh, capitals matter: `ls -a` and `ls -A` are different flags. (`-A` lists hidden files but leaves out `.` and `..`.) PowerShell ignores capitals in its own command names, but it is wise to copy spelling exactly everywhere.",
        "**An open quote.** If you type a quote mark and no closing one, the shell thinks your line isn’t finished. It shows a different prompt, such as `>`, and waits for the rest. Press [[kbd:Ctrl]] + [[kbd:C]] and type the line again."
      ]},
      {h:"Your turn 3 · works on a phone (Termux) or a computer · about 4 minutes"},
      {ol:[
        "Type `ls-a` (no space) and read the error.",
        "Type `echo \"Good morning` (no closing quote mark) and press [[kbd:Enter]]. Look at the prompt you get. Press [[kbd:Ctrl]] + [[kbd:C]].",
        "Type the line again with both quote marks: `echo \"Good morning\"`.",
        "**Paper version:** for steps 1 and 2, write what you expect to see. Check on the next card."
      ]}
    ]},
    {h:"Common misconceptions", body:[
      {h:"Check Your turn 3"},
      {code:['$ ls-a','bash: ls-a: command not found','$ echo \"Good morning','> ','$ echo \"Good morning\"','Good morning'].join("\n"), lang:"txt", label:"What you see (bash)", cap:"The `> ` line is bash waiting for the closing quote. zsh shows `dquote>` there, and PowerShell shows `>>`. After Ctrl + C, the normal prompt comes back."},
      {list:[
        "**“Extra spaces are kept.”** Only inside quote marks. Outside them, any number of spaces just separates words.",
        "**“The quote marks are printed.”** The shell uses them to group words, then removes them. `echo` never sees them.",
        "**“A flag is a kind of file.”** A flag changes how a command works. The file or folder to work on is an argument.",
        "**“`-la` is a different flag from `-l -a`.”** Short flags can be joined; both mean long format plus hidden files.",
        "**“Hidden files are secret or dangerous.”** They are usually settings files, hidden only to keep lists short."
      ]}
    ]}
   ],
   try:[
    {id:"t2u6-l1-x5", type:"mcq", after:0, q:"Hana types `echo \"Nice    to meet you\"` (four spaces after Nice, inside the quotes). What does she see in bash?", options:[
      {t:"Nice    to meet you, with the four spaces kept", ok:true, why:"Right. Quotes make everything inside them one word, so the shell doesn’t split it and the spaces stay."},
      {t:"Nice to meet you, with single spaces", why:"That happens without quotes, when the shell splits the line into separate words. Quotes stop the splitting."},
      {t:"The quotes as well: \"Nice    to meet you\"", why:"The shell removes the quotes after using them to group the words; `echo` never sees them."},
      {t:"An error, because echo takes only one word", why:"`echo` takes any number of words. Here it gets exactly one."}
    ]},
    {id:"t2u6-l1-x4", type:"match", after:1, q:"In `ls -l Documents`, match each part with its role.", pairs:[
      ["`ls`","The command: which program runs","The first word is always the program’s name."],
      ["`-l`","A flag: changes how the program behaves","A dash and a letter; here it asks for the long, detailed format."],
      ["`Documents`","An argument: what to work on","The folder whose contents will be listed."]
    ]},
    {id:"t2u6-l6-x1", type:"sort", after:1, q:"Sort these words from real commands: flag, or argument that says what to work on?", buckets:["Flag","Argument (what to work on)"], items:[
      {t:"`-l` in `ls -l Pictures`", b:0, why:"A dash and a letter: it changes how `ls` lists things."},
      {t:"`Pictures` in `ls -l Pictures`", b:1, why:"No dash: it names the folder to list."},
      {t:"`--all` in `ls --all`", b:0, why:"Two dashes and a word: a long flag."},
      {t:"`-la` in `ls -la`", b:0, why:"Two short flags joined: `-l` and `-a`."},
      {t:"`\"Garden club\"` in `ls \"Garden club\"`", b:1, why:"A folder name in quotes: one argument, because the quotes keep the two words together."},
      {t:"`notes.txt` in `ls -l notes.txt`", b:1, why:"A file name: `ls -l` shows the details of that one file."}
    ]},
    {id:"t2u6-l2-x5", type:"mcq", after:2, q:"Lucía runs `ls` in her home folder and sees `Documents  Music  notes.txt`. Her friend says there’s also a settings file called `.zshrc` there. Why didn’t `ls` show it?", options:[
      {t:"Dot-files are hidden from normal listings", ok:true, why:"Right. Names starting with a dot are usually settings, left out to keep lists short. `ls -a` lists everything."},
      {t:"It’s been deleted", why:"Hidden isn’t deleted. The file is there; `ls` skips names starting with a dot unless you ask with `-a`."},
      {t:"`ls` only shows folders", why:"`ls` shows files too: `notes.txt` is a file."},
      {t:"She needs administrator power to see that file", why:"It’s her own file in her own home folder. She only needs the `-a` flag."}
    ]},
    {id:"t2u6-l1-x7", type:"explain", after:4, q:"Explain how the shell reads `ls -l Documents`, naming each part, and why typing `ls-l Documents` fails.", size:"2–3 sentences", hint:"Where does the shell split a line? What does the first word name?", model:"The shell splits the line at spaces into words. The first word, `ls`, names the program to run (it lists a folder’s contents). `-l` is a flag that changes how it behaves (a long, detailed list). `Documents` is the argument that says what to work on. In `ls-l Documents` there is no space after `ls`, so the first word is `ls-l`. There is no program with that name, so the shell reports that the command isn’t found.", points:["Says the shell splits the line at spaces", "Says the first word is the program (command)", "Identifies `-l` as a flag and `Documents` as the argument", "Explains that `ls-l` is one word with no matching program"]}
   ],
   apply:{intro:"Use flags and quotes on your own device, and record what changed.", tasks:[
     {t:"Compare ls with and without flags (works on a phone with Termux, about 10 minutes)", how:{
       win:["Open PowerShell (Windows 10) or Terminal (Windows 11).","Type `ls`. Then type `ls -Force`. Write down one item that appears only with `-Force`.","Type `ls -a` on purpose and read the red error. That flag is for bash and zsh.","Type `echo \"Hello,    world\"` and then `echo Hello,    world`. Write how the outputs differ."],
       mac:["Open Terminal. Type `ls`, then `ls -a`, then `ls -la`.","Write down one hidden name that `-a` showed, such as `.zshrc` or `.zsh_history`.","In the `ls -la` list, find a line starting with `d` (a folder).","Type `echo Hello,    world` and then the same with quote marks around the text. Write what changed."],
       chromeos:["Open Terminal. Type `ls`, then `ls -a`, then `ls -la`. A new Linux home folder has few visible files but several hidden ones, such as `.bashrc`.","Type `ls --all` and check that it shows the same names as `ls -a`.","Type `echo Hello,    world` and then the same with quote marks around the text. Write what changed."],
       phone:["**Android (Termux):** type `ls -a`, then `ls -la`. Your home folder is new, so you may see only `.` and `..` and one or two hidden names.","Type `echo Hello,    world` and then the same with quote marks around the text. Write what changed.","**No app:** in your notes, split these three commands into command, flags and arguments: `ls -la Pictures`, `echo \"Hi there\"`, `ls --all`. Check with the lesson’s diagram."]
     }, write:"Which flag showed hidden names on your device? What did the quote marks change?"}
   ], proof:"A list of your home folder with and without hidden names, and a note of what quote marks did to the spaces."},
   read:[
     {book:"swc", where:"The Unix Shell → 2. Navigating Files and Directories (sections on `ls`, “General Syntax of a Shell Command” and “Getting help”)"},
     {book:"missing", where:"Command-line Environment → “Arguments”", note:"Background reading: it moves fast."}
   ]
  },
  /* ===================== LESSON 3 · Folders and paths ===================== */
  {id:"t2u6-l2", title:"Folders and paths: where am I?", minutes:55,
   hook:{q:"A friend says her file is at `/home/mei/Documents/plan.txt`. What does the very first `/` mean?", options:["The top folder of the whole system, called the root","The start of a web address","Mei’s home folder","Nothing: it’s just decoration"], answer:0, reveal:"It means the root: the top folder that every other folder is inside. Read the path from left to right: start at the root, go into `home`, then `mei`, then `Documents`, and there is `plan.txt`. This lesson draws the folder tree and shows how to ask the shell where it is."},
   goals:[
     "Picture the file system as a tree with a root, and find your home folder in it",
     "Read and write a path, and tell an absolute path from a relative one",
     "Use `pwd` to see where the shell is, and `ls` with a folder name to look into another folder"
   ],
   learn:[
    {h:"Folders form a tree", body:[
      {lead:"Every file is inside a folder, which is inside another folder, all the way up to one folder at the top."},
      "**Time for this lesson:** about 15 minutes of reading and about 40 minutes of practice. The three **Your turn** tasks **work on a phone** with Termux, or on a computer. The last one is on paper.",
      "Draw your folders and they look like an upside-down tree, with the trunk at the top. The top folder is called the **root**. In the shell world, folders are usually called **directories**. The two words mean the same thing.",
      "A **[[path]]** is the list of folders you pass through to reach something, with a **separator** between the names. On Linux, ChromeOS, Android and Macs, the separator is `/`, and the root is just `/`. So `/home/amara/Documents` means: start at the root, go into `home`, then `amara`, then `Documents`.",
      {fig:'<svg viewBox="0 0 340 352"><rect class="d-panel" x="10" y="12" width="80" height="26" rx="6" stroke-width="1.5"/><text x="50" y="30" text-anchor="middle">/ (root)</text><path class="d-ink" d="M30,38 L30,65 L40,65" stroke-width="1.5" fill="none"/><rect class="d-panel" x="40" y="52" width="70" height="26" rx="6" stroke-width="1.5"/><text x="75" y="70" text-anchor="middle">home</text><text class="s" x="120" y="70">On a Mac: /Users</text><path class="d-ink" d="M60,78 L60,105 L70,105" stroke-width="1.5" fill="none"/><rect class="d-lup" x="70" y="92" width="110" height="26" rx="6" stroke-width="1.5"/><text x="125" y="110" text-anchor="middle">amara (~)</text><path class="d-ink" d="M90,118 L90,265 M90,145 L100,145 M90,225 L100,225 M90,265 L100,265" stroke-width="1.5" fill="none"/><rect class="d-gold" x="100" y="132" width="110" height="26" rx="6" stroke-width="2.5"/><text x="155" y="150" text-anchor="middle">Documents</text><text x="216" y="150">◀ you are here</text><path class="d-ink" d="M120,158 L120,185 L130,185" stroke-width="1.5" fill="none"/><rect class="d-panel" x="130" y="172" width="90" height="26" rx="6" stroke-width="1.5"/><text x="175" y="190" text-anchor="middle">recipes</text><rect class="d-panel" x="100" y="212" width="100" height="26" rx="6" stroke-width="1.5"/><text x="150" y="230" text-anchor="middle">Pictures</text><rect class="d-panel" x="100" y="252" width="110" height="26" rx="6" stroke-width="1.5"/><text x="155" y="270" text-anchor="middle">Downloads</text><text x="10" y="306">Absolute path, from the root:</text><text class="s" x="10" y="322">/home/amara/Documents/recipes</text><text x="10" y="340">Relative path, from Documents: recipes</text></svg>', alt:"A folder tree. At the top is the root, written as a slash. Inside it is home (on a Mac this is /Users). Inside home is amara, marked with a tilde as the home folder. Inside amara are Documents, Pictures and Downloads; Documents is highlighted with the label you are here, and it contains recipes. Below, the absolute path from the root is /home/amara/Documents/recipes, and the relative path from Documents is just recipes.", cap:"The file system as a tree. An absolute path starts at the root; a relative path starts where you are."},
      "Each account has a **[[home-directory|home folder]]** for its own files: `/home/amara` on Linux and ChromeOS, `/Users/amara` on a Mac. In Termux it is `/data/data/com.termux/files/home`. The shell has a nickname for your home folder: `~` (a tilde). So `~/Documents` means “Documents inside my home folder”, whoever you are.",
      "**Windows** works the same way, with two differences. Each drive has its own root, such as `C:\\`, and the separator is a backslash `\\`. Amara’s home folder there is `C:\\Users\\amara`. PowerShell also accepts `/` and understands `~`."
    ]},
    {h:"Where am I? pwd", body:[
      "A shell always has one folder it is “standing in”, called the **[[working-directory|working directory]]**. Think of it as the room you are in. When you say “the box on the table”, people know which table, because they know which room.",
      "[[pwd|`pwd`]] (print working directory) tells you which room:",
      {code:['$ pwd','/home/amara'].join("\n"), lang:"txt", label:"What you see (Linux or ChromeOS)", cap:"A new terminal usually starts in your home folder."},
      "PowerShell also understands `pwd`, but answers with a small table:",
      {code:['PS C:\\Users\\amara> pwd','','Path','----','C:\\Users\\amara'].join("\n"), lang:"txt", label:"What you see (PowerShell)"},
      {tip:"When you feel lost, type `pwd`. It changes nothing and always tells you where you are."},
      {h:"Your turn 1 · works on a phone (Termux) or a computer · about 3 minutes"},
      {ol:[
        "Open a new terminal and type `pwd`.",
        "Write the answer in your notes. Underline the part that is your user name, if there is one.",
        "**Paper version:** write the answer you expect on your device. Compare with the next card."
      ]}
    ]},
    {h:"Looking into another folder", body:[
      {h:"Check Your turn 1"},
      {table:[
        ["Device","`pwd` in a new terminal"],
        ["Linux, Chromebook","`/home/yourname`"],
        ["Mac","`/Users/yourname`"],
        ["Termux","`/data/data/com.termux/files/home` (no user name here)"],
        ["Windows","A table with `C:\\Users\\yourname` under **Path**"]
      ]},
      "`ls` lists the working directory. Give it a folder name as an argument, and it lists that folder instead. You don’t move anywhere: you just look in.",
      {code:['$ ls Documents','notes.txt  recipes','$ ls /home/amara/Documents','notes.txt  recipes'].join("\n"), lang:"txt", label:"What you see (Amara, in /home/amara)"},
      "Both lines list the same folder, written in two ways:",
      {table:[
        ["Kind","Starts from","Example"],
        ["**[[absolute-path|Absolute path]]**","The root: it begins with `/` (or `C:\\` on Windows)","`/home/amara/Documents` means the same place from anywhere"],
        ["**[[relative-path-shell|Relative path]]**","The working directory","`Documents` works only if Documents is right here"]
      ]},
      {h:"Your turn 2 · works on a phone (Termux) or a computer · about 6 minutes"},
      {ol:[
        "**Termux or Chromebook only:** your new home folder is empty, so first make the folders from the drawing. Type this line exactly: `mkdir -p Documents/recipes Pictures Downloads` (Lesson 5 explains `mkdir`).",
        "Type `ls Documents`. **Windows:** type `ls Downloads` instead. Your Documents folder may be inside OneDrive, but Downloads is always in your home folder.",
        "Now type the same folder as an absolute path. Start with what `pwd` showed, then `/Documents`. For example: `ls /home/yourname/Documents`, or on Windows `ls C:\\Users\\yourname\\Downloads`.",
        "Check that both commands list the same names. **Paper version:** for Amara, write the relative and the absolute path to her `recipes` folder, starting from her home folder."
      ]}
    ]},
    {h:"Writing paths by hand", body:[
      {h:"Check Your turn 2"},
      "Both commands should list the same names. In Termux or on a Chromebook, `ls Documents` shows `recipes`. If the absolute path fails with `No such file or directory`, compare it letter by letter with `pwd`: capitals count. For Amara, the relative path from her home folder is `Documents/recipes`, and the absolute path is `/home/amara/Documents/recipes`.",
      "The shell shows the same folders and files as your file manager (File Explorer, Finder or Files). It just shows them as text. Delete a file in one, and it’s gone from the other. Termux is the exception: its home folder is private, so the phone’s Files app doesn’t show it.",
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "Use the tree in the drawing. On paper or in your notes, write each path. Then compare with the next card.",
      {ex:"a) The absolute path of Pictures\nb) The relative path to Pictures, from amara\nc) The absolute path of recipes, on a Mac (home is /Users/amara)\nd) The same folder as c), on Windows (home is C:\\Users\\amara)", label:"Write the path", mono:true}
    ]},
    {h:"Common misconceptions", body:[
      {h:"Answers to Your turn 3"},
      {table:[
        ["Question","Path"],
        ["a)","`/home/amara/Pictures`"],
        ["b)","`Pictures`"],
        ["c)","`/Users/amara/Documents/recipes`"],
        ["d)","`C:\\Users\\amara\\Documents\\recipes`"]
      ]},
      {list:[
        "**“The shell’s folders are separate from my normal ones.”** On a computer, they are the same files that your file manager shows.",
        "**“A relative path works from anywhere.”** It starts from the working directory, so the same command can work in one place and fail in another. Lesson 4 shows how to move.",
        "**“`ls Documents` moves me into Documents.”** It only looks inside. `pwd` still shows the same folder.",
        "**“The root is my home folder.”** The root `/` is the top of the whole system. Your home folder is a few levels below it."
      ]}
    ]}
   ],
   try:[
    {id:"t2u6-l2-x8", type:"mcq", after:1, q:"Kenji opens a terminal on his Mac and types `pwd`. It prints `/Users/kenji`. What does that tell him?", options:[
      {t:"The shell is in his home folder", ok:true, why:"Right. `pwd` shows the working directory. On a Mac, home folders are inside `/Users`, and a new terminal usually starts in the home folder."},
      {t:"His password is kenji", why:"`pwd` means “print working directory”. It has nothing to do with passwords."},
      {t:"He is at the root of the system", why:"The root is just `/`. `/Users/kenji` is two levels below it."},
      {t:"The folder is empty", why:"`pwd` says where you are, not what’s there. `ls` shows what’s there."}
    ]},
    {id:"t2u6-l2-x9", type:"match", after:2, q:"Match each home folder with the device it belongs to.", pairs:[
      ["`/home/mei`","Linux or a Chromebook","Linux puts home folders inside `/home`."],
      ["`/Users/mei`","A Mac","macOS uses `/Users` instead of `/home`."],
      ["`C:\\Users\\mei`","Windows","Windows starts with a drive letter and uses backslashes."],
      ["`/data/data/com.termux/files/home`","Termux on an Android phone","Termux keeps its home folder inside the app’s own private storage."]
    ]},
    {id:"t2u6-l2-x10", type:"number", after:4, q:"How many folders do you pass through, counting from the root, to reach `/home/amara/Documents/recipes`? Count `home`, `amara`, `Documents` and `recipes`, but not the root itself.", answer:4, tol:0, unit:"folders", why:"After the root `/`, the path names four folders: `home`, `amara`, `Documents`, `recipes`. So **4**.", wrongs:[
      {v:5, tol:0, why:"That counts the root as well. The question counts only the named folders after it."},
      {v:3, tol:0, why:"Count every name between the slashes: home, amara, Documents and recipes."}
    ]}
   ],
   apply:{intro:"Map your own home folder from the shell. Nothing here changes any files, except the Termux and Chromebook setup line.", tasks:[
     {t:"Map your home folder (works on a phone with Termux, about 10 minutes)", how:{
       win:["Open PowerShell. Type `pwd`. You should see something like `C:\\Users\\yourname` under **Path**.","Type `ls` to see your folders, and `ls Downloads` to look inside one.","Type `ls C:\\Users\\yourname\\Downloads` with your own user name. It should list the same files.","In your notes, draw your home folder and three folders inside it as a small tree."],
       mac:["Open Terminal. Type `pwd`: you should see `/Users/yourname`.","Type `ls`, then `ls Documents`. If macOS asks whether Terminal may access your Documents folder, that’s a normal privacy check; allow it if you’re happy to.","Type `ls /Users/yourname/Documents` with your own user name.","Draw your home folder and three folders inside it as a small tree."],
       chromeos:["Open Terminal. Type `pwd`: you’ll see `/home/yourname`. The Files app shows this folder as **Linux files**.","If you haven’t yet, type `mkdir -p Documents/recipes Pictures Downloads`.","Type `ls`, then `ls Documents`, then the same folder as an absolute path.","Open the Files app → **Linux files** and find the same folders."],
       phone:["**Android (Termux):** type `pwd`, then `mkdir -p Documents/recipes Pictures Downloads` if you haven’t yet.","Type `ls`, then `ls Documents`, then `ls /data/data/com.termux/files/home/Documents`.","**No app:** open your phone’s Files app and find a folder with a folder inside it. Write the path to the inner one in shell style, like `Download/recipes`."]
     }, write:"What is your home folder’s full path? Write one relative and one absolute path to a folder inside it."}
   ], proof:"The full path of your home folder, and one folder written both as a relative and as an absolute path."},
   read:[
     {book:"swc", where:"The Unix Shell → 2. Navigating Files and Directories (especially “Home Directory Variation” and “Slashes”)"},
     {book:"missing", where:"Course Overview + Introduction to the Shell → “Navigating in the shell”"}
   ]
  },
  /* ===================== LESSON 4 · Moving around (new) ===================== */
  {id:"t2u6-l7", title:"Moving around: cd, .. and Tab", minutes:65,
   hook:{q:"Amara’s shell is in the folder `/home/amara/Documents`. She types `cd ..` and presses Enter, then types `cd ..` again. Where is she now?", options:["/home/amara/Documents (cd .. does nothing)","/home","/ (the very top)","/home/amara/Documents/.."], answer:1, reveal:"She’s in `/home`. In a path, `..` means “the folder one level up”, called the parent. The first `cd ..` moves from Documents up to `/home/amara`; the second moves up again to `/home`. This lesson shows how to move around the tree by name, and how to let the shell do most of the typing."},
   goals:[
     "Move to another folder with `cd`, and check where you are with `pwd`",
     "Use the shortcuts `..`, `.`, `~` and `/` in paths",
     "Choose between an absolute and a relative path, and fix a relative path that fails",
     "Let the shell type for you with Tab completion and the command history, and handle names with spaces"
   ],
   learn:[
    {h:"cd moves the shell", body:[
      {lead:"`pwd` tells you which room you are in. `cd` walks you into another one."},
      "**Time for this lesson:** about 20 minutes of reading and about 45 minutes of practice. The three **Your turn** tasks **work on a phone** with Termux, or on a computer, and each has a paper version.",
      "[[cd|`cd`]] (change directory) moves the shell to another folder. When it works, it prints **nothing**. The prompt often changes to show the new folder, and `pwd` confirms it.",
      {code:['$ cd Documents','$ pwd','/home/amara/Documents'].join("\n"), lang:"txt", label:"What you see"},
      "The folder name is a relative path, so it must be inside the folder you are in now. If it isn’t, `cd` says so, and you stay where you were:",
      {code:['$ cd Music','bash: cd: Music: No such file or directory'].join("\n"), lang:"txt", label:"What you see"},
      "`cd` works the same way in PowerShell. Its error message is longer and in red, and it says that it cannot find the path.",
      {h:"Your turn 1 · works on a phone (Termux) or a computer · about 4 minutes"},
      {ol:[
        "**Termux or Chromebook:** if you didn’t make the practice folders in Lesson 3, type `mkdir -p Documents/recipes Pictures Downloads` first.",
        "Type `cd Documents`, then `pwd`. **Windows:** type `cd Downloads`, then `pwd`.",
        "Type `cd ~`, then `pwd` again.",
        "**Paper version:** write what `pwd` shows after each `cd` for Amara, whose home folder is `/home/amara`. Check on the next card."
      ]}
    ]},
    {h:"Going up: .. and other shortcuts", body:[
      {h:"Check Your turn 1"},
      "After `cd Documents`, `pwd` shows your home folder with `/Documents` at the end, for example `/home/amara/Documents`. On Windows it ends in `\\Downloads`. After `cd ~`, you are back in your home folder.",
      "Four shortcuts appear in paths all the time:",
      {list:[
        "`..` means the **parent**: the folder one level up. `cd ..` goes up; `cd ../..` goes up two levels. `../Pictures` means “up one, then into Pictures”: across to a folder next to this one.",
        "`.` means **this folder**. You rarely need it with `cd`, but you’ll see it in commands such as `./tidy.sh` (“the file tidy.sh, here”).",
        "`~` means **your home folder**, so `cd ~` takes you home from anywhere. In bash and zsh, `cd` on its own does the same. (On a phone keyboard, `~` is usually on the second page of symbols.)",
        "`/` on its own means **the root**: `cd /` goes to the very top. On Windows, `cd C:\\` goes to the top of drive C."
      ]},
      {fig:'<svg viewBox="0 0 340 262"><defs><marker id="t2u6a4" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><rect class="d-lup" x="105" y="12" width="130" height="32" rx="6" stroke-width="1.5"/><text x="170" y="33" text-anchor="middle">amara (~)</text><path class="d-ink" d="M170,44 L170,64 M85,64 L255,64 M85,64 L85,90 M255,64 L255,90" stroke-width="1.5" fill="none"/><rect class="d-gold" x="20" y="90" width="130" height="32" rx="6" stroke-width="2"/><text x="85" y="111" text-anchor="middle">Documents</text><rect class="d-panel" x="190" y="90" width="130" height="32" rx="6" stroke-width="1.5"/><text x="255" y="111" text-anchor="middle">Pictures</text><path class="d-ink" d="M85,122 L85,170" stroke-width="1.5" fill="none"/><rect class="d-panel" x="20" y="170" width="130" height="32" rx="6" stroke-width="1.5"/><text x="85" y="191" text-anchor="middle">recipes</text><path class="d-ink" d="M110,128 L110,164" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#t2u6a4)"/><text class="s" x="118" y="150">cd recipes</text><path class="d-ink" d="M60,164 L60,128" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#t2u6a4)"/><text class="s" x="8" y="150">cd ..</text><path class="d-ink" d="M150,116 Q170,150 192,122" stroke-width="2" stroke-dasharray="4 3" fill="none" marker-end="url(#t2u6a4)"/><text class="s" x="255" y="142" text-anchor="middle">cd ../Pictures</text><text class="s" x="10" y="232">From anywhere: cd ~ goes home,</text><text class="s" x="10" y="250">and cd / goes to the root.</text></svg>', alt:"A small folder tree. amara, the home folder marked with a tilde, contains Documents and Pictures. Documents contains recipes. Dashed arrows show moves: cd recipes goes down from Documents into recipes; cd .. goes up from recipes to Documents; cd ../Pictures goes from Documents up and across into Pictures. A note says that from anywhere, cd ~ goes home and cd / goes to the root.", cap:"`..` climbs one level. A path like `../Pictures` climbs, then goes down into a folder next door."},
      {ex:"Amara is in /home/amara/Documents/recipes.\nEach line starts from there:\ncd ..             → /home/amara/Documents\ncd ../..          → /home/amara\ncd ../../Pictures → /home/amara/Pictures\ncd ~              → /home/amara", label:"Worked example", mono:true},
      {h:"Your turn 2 · works on a phone (Termux) or a computer · about 6 minutes"},
      "Before each `pwd`, write the answer you expect. Then type the lines one at a time.",
      {code:['cd ~/Documents/recipes','pwd','cd ..','pwd','cd ../Pictures','pwd','cd ~'].join("\n"), lang:"sh", label:"Command line (bash, zsh, Termux)"},
      {code:['cd ~/Downloads','pwd','cd ..','pwd','cd ..','pwd','cd ~'].join("\n"), lang:"sh", label:"PowerShell (Windows 10 and 11)"},
      "**Paper version:** write the three `pwd` answers for Amara. Check on the next card."
    ]},
    {h:"Absolute or relative?", body:[
      {h:"Check Your turn 2"},
      {code:['$ pwd','/home/amara/Documents/recipes','$ cd ..','$ pwd','/home/amara/Documents','$ cd ../Pictures','$ pwd','/home/amara/Pictures'].join("\n"), lang:"txt", label:"What you see (bash)", cap:"Your paths start with your own home folder. In PowerShell, the three answers are `C:\\Users\\yourname\\Downloads`, `C:\\Users\\yourname` and `C:\\Users`."},
      "You can write any destination in two ways. Lesson 3 met them with `ls`; they work the same with `cd`:",
      {table:[
        ["Kind","Starts from","Example"],
        ["Absolute path","The root (`/`, or `C:\\`)","`cd /home/amara/Pictures` works from anywhere"],
        ["Relative path","The working directory","`cd Pictures` works only if Pictures is right here"],
        ["Path from home","Your home folder (`~`)","`cd ~/Pictures` works from anywhere"]
      ]},
      {key:"Absolute paths work from anywhere but are long. Relative paths are short but depend on where you are. When a relative path fails, type `pwd` first."}
    ]},
    {h:"Let the shell type: Tab and history", body:[
      "Typing long names exactly is tiring, and typos are easy. Shells help in two ways.",
      {h:"Tab completion"},
      "Type the start of a name and press [[kbd:Tab]]. If only one name fits, the shell fills in the rest. Type `cd Doc` and press [[kbd:Tab]], and it becomes `cd Documents/`. Sometimes several names fit: `Documents` and `Downloads` both start with `Do`. Then bash fills in what they share and waits. Press [[kbd:Tab]] twice to see the choices. zsh shows the choices at once. PowerShell goes through them one by one each time you press [[kbd:Tab]]. In Termux, use the **TAB** key in the extra-keys row.",
      "This is called **[[tab-completion|Tab completion]]**. It also checks your spelling: if Tab completes a name, that name **really exists**. If nothing happens, you are probably in the wrong folder, or there is a typo.",
      {h:"History"},
      "The shell remembers what you typed. Press [[kbd:↑]] to bring back your last command, and again to go further back; [[kbd:↓]] comes forward. You can change the line with [[kbd:←]] and [[kbd:→]] before pressing Enter. `history` lists your recent commands. In bash and zsh, [[kbd:Ctrl]] + [[kbd:R]] searches them as you type.",
      {tip:"History is great for fixing typos: press ↑, move to the mistake, correct it, and press Enter. But read an old command again before you run it, especially one that deletes things."},
      {h:"Your turn 3 · works on a phone (Termux) or a computer · about 5 minutes"},
      {ol:[
        "Go home with `cd ~`. Type `cd Doc` and press [[kbd:Tab]]. (Windows: `cd Dow` and Tab.) Press [[kbd:Enter]], then type `pwd`.",
        "Press [[kbd:↑]] twice. Which command came back?",
        "Type `history` and find your first command of this lesson.",
        "**Paper version:** write what `cd Doc` becomes after Tab in Amara’s home folder, and what [[kbd:↑]] would bring back after `cd Documents/` and `pwd`."
      ]}
    ]},
    {h:"Names with spaces", body:[
      {h:"Check Your turn 3"},
      "Tab turns `cd Doc` into `cd Documents/` (PowerShell: `cd .\\Downloads\\`). After `cd` and `pwd`, pressing [[kbd:↑]] twice brings back the `cd` line, because ↑ goes back one command each time. `history` shows numbered lines, oldest first.",
      "Lesson 2 showed that the shell splits lines at spaces. So what happens with a folder called `Garden club`?",
      {code:['$ cd Garden club','bash: cd: too many arguments'].join("\n"), lang:"txt", label:"What you see"},
      "The shell handed `cd` two words, `Garden` and `club`, and `cd` can only go to one place. (zsh shows a more confusing message, `cd: string not in pwd: Garden`, for the same reason. PowerShell complains in red about the extra word `club`.) There are two fixes:",
      {code:['cd \"Garden club\"','cd Garden\\ club'].join("\n"), lang:"sh", label:"Command line (bash and zsh)", cap:"Quote marks keep the name together as one word. A backslash before a space means “this space is part of the name”. Tab completion adds the backslash for you. In PowerShell, use the quote marks."},
      {key:"For files you’ll use in a shell, choose names without spaces: `garden-club`, `garden_club` or `GardenClub`. Lowercase with hyphens is a common choice. It saves a lot of quoting."}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“cd shows me the files.”** `cd` only moves you. Use `ls` to see what’s there.",
        "**“No message after cd means it failed.”** Silence means success. Errors are reported, such as `No such file or directory`.",
        "**“`cd ..` goes back to where I was before.”** It goes **up** one level, to the parent folder, wherever you came from.",
        "**“Tab is only for saving keystrokes.”** It also proves that the name exists and is spelled right."
      ]}
    ]}
   ],
   try:[
    {id:"t2u6-l2-x4", type:"match", after:1, q:"Match each symbol in a path with its meaning.", pairs:[
      ["`~`","Your home folder","`cd ~` takes you home from anywhere."],
      ["`..`","The folder one level up (the parent)","`cd ..` climbs one level."],
      ["`.`","The folder you’re in now","Used in commands like `./script.sh`."],
      ["`/` at the start","The root, the top of the tree","Paths starting with `/` are absolute."]
    ]},
    {id:"t2u6-l2-x2", type:"number", after:1, q:"Tomás is in `/home/tomas/Documents/recipes`. How many times must he type `cd ..` to reach `/home`?", answer:3, tol:0, unit:"times", why:"Each `cd ..` climbs one level: recipes → Documents (1), Documents → tomas (2), tomas → home (3). So **3**. (He could also type `cd ../../..` once, or `cd /home`.)", wrongs:[
      {v:2, tol:0, why:"Two steps reach `/home/tomas`, his home folder, which is one level below `/home`."},
      {v:4, tol:0, why:"Four steps would go past `/home` up to the root `/`."},
      {v:1, tol:0, why:"`cd ..` goes up only one level each time, not straight to the top."}
    ]},
    {id:"t2u6-l2-x1", type:"sort", after:2, q:"Which of these are absolute paths, and which are relative?", buckets:["Absolute","Relative"], items:[
      {t:"`/home/amara/Pictures`", b:0, why:"It starts with `/`, the root, so it means the same place from anywhere."},
      {t:"`Pictures`", b:1, why:"No leading `/`: it means “Pictures inside the folder I’m in now”."},
      {t:"`../Downloads`", b:1, why:"It starts from where you are, goes up one level, then into Downloads."},
      {t:"`/Users/kenji/Desktop`", b:0, why:"A Mac path starting at the root."},
      {t:"`C:\\Users\\priya\\Music`", b:0, why:"On Windows, a path starting with a drive letter like `C:\\` begins at that drive’s root."},
      {t:"`recipes/soup.txt`", b:1, why:"It starts with a folder name, so it’s relative to the current folder."}
    ]},
    {id:"t2u6-l2-x3", type:"mcq", after:2, q:"Priya is in `/home/priya/Documents`. She wants to go to `/home/priya/Pictures`. Which command does **not** get her there?", options:[
      {t:"`cd Pictures`", ok:true, why:"Right, this one fails. A relative path starts where she is, and there’s no Pictures inside Documents. She gets `No such file or directory`."},
      {t:"`cd ../Pictures`", why:"This works: up one to `/home/priya`, then into Pictures."},
      {t:"`cd ~/Pictures`", why:"This works from anywhere: `~` is her home folder, `/home/priya`."},
      {t:"`cd /home/priya/Pictures`", why:"This works: an absolute path means the same place from anywhere."}
    ]},
    {id:"t2u6-l2-x7", type:"explain", after:2, q:"`cd Documents/garden` works in one terminal window, but in another it says “No such file or directory”. Explain why, and how to check and fix it.", size:"2–3 sentences", hint:"Where does a relative path start from? Is that the same in both windows?", model:"`Documents/garden` is a relative path: it starts from the shell’s current working directory, and each window can be in a different folder. In the first window the shell was in the home folder, where `Documents` exists; in the second it was somewhere else. Typing `pwd` shows where you are. To make it work from anywhere, use an absolute path, or start from home with `~/Documents/garden`, or `cd ~` first.", points:["Says it is a relative path that starts from the working directory", "Says the two windows were in different folders", "Suggests checking with `pwd`", "Suggests an absolute path or `~/…` that works from anywhere"]},
    {id:"t2u6-l2-x6", type:"mcq", after:4, q:"Oluwaseun types `cd Family photos` and gets `bash: cd: too many arguments`. What’s the fix?", options:[
      {t:"`cd \"Family photos\"`", ok:true, why:"Right. Quotes keep the two words together as one argument, so `cd` receives one folder name. `cd Family\\ photos` or Tab completion also work."},
      {t:"`cd Family-photos`", why:"That names a different folder (with a hyphen), which doesn’t exist. Renaming the folder would work, but this command alone won’t."},
      {t:"`cd -a Family photos`", why:"A flag doesn’t fix the problem: the shell still splits the name into two words."},
      {t:"`cd Family` then `cd photos`", why:"There’s no folder called just `Family`. The space is part of a single name."}
    ]}
   ],
   apply:{intro:"Walk around your own folders from the shell, using each shortcut at least once. Nothing here changes any files.", tasks:[
     {t:"A walk around your folders (works on a phone with Termux, about 10 minutes)", how:{
       win:["Open PowerShell. Type `cd ~`, then `cd Dow` and press [[kbd:Tab]], then Enter.","Type `pwd`, then `cd ..`, then `pwd`.","Type `cd C:\\`, then `pwd`, then `cd ~` to go home.","Press [[kbd:↑]] a few times to see your commands again, then type `history`."],
       mac:["Open Terminal. Type `cd ~`, then `cd Doc` and press [[kbd:Tab]], then Return.","Type `pwd`, then `cd ..`, then `pwd`.","Type `cd /`, then `ls`, then `cd` on its own to go home.","Press [[kbd:↑]] to see your commands again, then type `history`."],
       chromeos:["Open Terminal. Type `cd ~`, then `cd Doc` and press [[kbd:Tab]], then Enter.","Type `cd recipes`, `pwd`, `cd ../..`, `pwd`.","Type `cd /`, then `ls`, then `cd` on its own to go home.","Type `history`."],
       phone:["**Android (Termux):** type `cd ~`, then `cd Doc` and tap **TAB**, then Enter.","Type `cd recipes`, `pwd`, `cd ../..`, `pwd`. Then go into Documents again with `cd Documents`, and across with `cd ../Pictures` and `pwd`.","Type `cd` on its own to go home, then `history`.","**No app:** in Amara’s tree, write the `cd` command for each move: Documents → recipes, recipes → Documents, Documents → Pictures, anywhere → home."]
     }, write:"Write one route you took, as a list of `cd` commands and the `pwd` after each one."}
   ], proof:"A route of at least four `cd` commands that uses `..` and `~`, with the folder you ended in."},
   read:[
     {book:"swc", where:"The Unix Shell → 2. Navigating Files and Directories (especially “Two More Shortcuts” and “Absolute vs Relative Paths”)"},
     {book:"missing", where:"Course Overview + Introduction to the Shell → “Navigating in the shell”"}
   ]
  },
  /* ===================== LESSON 5 · Making folders and files ===================== */
  {id:"t2u6-l3", title:"Making folders and files", minutes:70,
   hook:{q:"Lucía types `echo \"Buy milk\" > list.txt`, and then `echo \"Buy eggs\" > list.txt`. What is in `list.txt` now?", options:["Both lines, Buy milk and then Buy eggs","Only Buy eggs","Only Buy milk","Nothing: the second command fails because the file exists"], answer:1, reveal:"Only “Buy eggs”. The `>` sign sends a command’s output into a file, and it **replaces** whatever the file held before, without a warning. To add a line at the end instead, you use `>>`. This lesson shows how to make folders and files, and how to put text into a file safely."},
   goals:[
     "Make a practice folder, and check where you are before changing anything",
     "Create folders with `mkdir` (and `mkdir -p`), and empty files with `touch` (or `New-Item` in PowerShell)",
     "Write text into a file with `>`, add to it with `>>`, and show it with `cat`",
     "Explain why `>` can lose data without a warning"
   ],
   learn:[
    {h:"A safe place to practice", body:[
      {lead:"From this lesson on, commands change things. So you’ll practice them where nothing matters."},
      "**Time for this lesson:** about 20 minutes of reading and about 50 minutes of practice. The three **Your turn** tasks **work on a phone** with Termux, or on a computer, and each has a paper version.",
      "Make a folder just for practice, inside your home folder, and do everything there. If something goes wrong, you lose only practice files.",
      {code:['cd ~','mkdir shell-practice','cd shell-practice','pwd'].join("\n"), lang:"sh", label:"Command line", cap:"These four lines work in bash, zsh, Termux and PowerShell. `pwd` should end in `/shell-practice` (or `\\shell-practice` on Windows)."},
      {key:"Before any command that changes or deletes files, check where you are with `pwd`, and what’s there with `ls`. Most shell accidents happen in the wrong folder."},
      {h:"Your turn 1 · works on a phone (Termux) or a computer · about 4 minutes"},
      {ol:[
        "Type the four lines above, one at a time, and press [[kbd:Enter]] after each.",
        "Type `ls`. What do you expect a new folder to contain?",
        "**Paper version:** write what `pwd` and `ls` will show for Amara. Check on the next card."
      ]}
    ]},
    {h:"Making folders: mkdir", body:[
      {h:"Check Your turn 1"},
      {code:['$ pwd','/home/amara/shell-practice','$ ls','$ '].join("\n"), lang:"txt", label:"What you see (bash)", cap:"A new folder is empty, so `ls` prints nothing. In PowerShell, `mkdir` also prints a small table that describes the new folder. That’s normal."},
      "[[mkdir|`mkdir`]] (make directory) creates a folder. You can create several at once. In bash, separate the names with spaces; in PowerShell, with commas.",
      {code:['mkdir drafts','mkdir photos music','mkdir -p trip/2026/photos'].join("\n"), lang:"sh", label:"Command line (bash, zsh, Termux)"},
      {code:['mkdir drafts','mkdir photos, music','mkdir trip','mkdir trip/2026','mkdir trip/2026/photos'].join("\n"), lang:"sh", label:"PowerShell (Windows 10 and 11)"},
      {list:[
        "`-p` (parents) creates a whole chain of folders in one go: `trip`, then `2026` inside it, then `photos` inside that. Without `-p`, bash refuses, because `trip` doesn’t exist yet: `mkdir: cannot create directory ‘trip/2026/photos’: No such file or directory`.",
        "If a folder already exists, `mkdir` refuses rather than replacing it: `mkdir: cannot create directory ‘drafts’: File exists`. That’s a safe kind of error. (A Mac words these messages a little differently. The meaning is the same.)"
      ]},
      {h:"Making empty files: touch"},
      "[[touch|`touch`]] creates an empty file, or several:",
      {code:['touch notes.txt todo.txt'].join("\n"), lang:"sh", label:"Command line (bash, zsh, Termux)"},
      "Its first job is to update a file’s “last changed” time, as if you had touched it. If the file doesn’t exist yet, `touch` creates it, empty. Touching a file that exists doesn’t change what’s inside.",
      "PowerShell has no `touch`. Use `New-Item` with `-ItemType File`, and commas between the names. Unlike `touch`, it refuses if a file already exists.",
      {code:['New-Item notes.txt, todo.txt -ItemType File'].join("\n"), lang:"sh", label:"PowerShell (Windows 10 and 11)"},
      {h:"Your turn 2 · works on a phone (Termux) or a computer · about 6 minutes"},
      {ol:[
        "In `shell-practice`, make the folders `drafts`, `photos` and `music`, and the chain `trip/2026/photos`, with the commands above for your shell.",
        "Make the empty files `notes.txt` and `todo.txt`.",
        "Before you type `ls`, write the list you expect. Then type `ls` and compare.",
        "**Paper version:** write only the list you expect. Check on the next card."
      ]}
    ]},
    {h:"Writing text into a file: > and >>", body:[
      {h:"Check Your turn 2"},
      {code:['$ ls','drafts  music  notes.txt  photos  todo.txt  trip'].join("\n"), lang:"txt", label:"What you see (bash)", cap:"The names are in alphabetical order. Your terminal may show them in more lines or columns. PowerShell shows them in a table, folders first."},
      "Normally, a command’s output appears on the screen. **[[redirection|Redirection]]** sends it into a file instead. The `>` sign means “put the output into this file”. Nothing appears on the screen, because the text went into the file.",
      "To see what a file holds, use [[cat|`cat`]]. It prints a whole file. (The name comes from “concatenate”, which means “join”: give it two files and it prints one after the other.) In PowerShell, `cat` also works.",
      {code:['$ echo \"Buy seeds\" > notes.txt','$ cat notes.txt','Buy seeds'].join("\n"), lang:"txt", label:"What you see"},
      {table:[
        ["Symbol","Meaning","If the file already exists"],
        ["`>`","Write the output into this file (create it if needed)","**Empties it first**, then writes. No warning."],
        ["`>>`","Add the output to the end of this file","Keeps what’s there and adds a line"]
      ]},
      {fig:'<svg viewBox="0 0 340 250"><defs><marker id="t2u6a5" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><text x="87" y="20" text-anchor="middle">&gt; replaces</text><text x="253" y="20" text-anchor="middle">&gt;&gt; adds</text><rect class="d-panel" x="10" y="30" width="155" height="62" rx="6" stroke-width="1.5"/><text class="s" x="20" y="50">Buy seeds</text><text class="s" x="20" y="66">Water the beans</text><text class="s" x="20" y="82">Call Mei</text><rect class="d-panel" x="175" y="30" width="155" height="62" rx="6" stroke-width="1.5"/><text class="s" x="185" y="50">Buy seeds</text><text class="s" x="185" y="66">Water the beans</text><text class="s" x="87" y="112" text-anchor="middle">echo Oops</text><text class="s" x="87" y="128" text-anchor="middle">&gt; notes.txt</text><text class="s" x="253" y="112" text-anchor="middle">echo Call Mei</text><text class="s" x="253" y="128" text-anchor="middle">&gt;&gt; notes.txt</text><path class="d-ink" d="M87,134 L87,156" stroke-width="2" marker-end="url(#t2u6a5)"/><path class="d-ink" d="M253,134 L253,156" stroke-width="2" marker-end="url(#t2u6a5)"/><rect class="d-rose" x="10" y="160" width="155" height="62" rx="6" stroke-width="2"/><text class="s" x="20" y="180">Oops</text><rect class="d-sage" x="175" y="160" width="155" height="62" rx="6" stroke-width="2"/><text class="s" x="185" y="180">Buy seeds</text><text class="s" x="185" y="196">Water the beans</text><text class="s" x="185" y="212">Call Mei</text><text class="s" x="170" y="244" text-anchor="middle">One arrow replaces. Two arrows add.</text></svg>', alt:"Two columns. Left, titled replaces: a file holding Buy seeds, Water the beans and Call Mei. After echo Oops with one arrow into notes.txt, the file holds only Oops. Right, titled adds: a file holding Buy seeds and Water the beans. After echo Call Mei with two arrows into notes.txt, the file holds all three lines. A note says one arrow replaces, two arrows add.", cap:"`>` empties the file before writing. `>>` keeps what’s there and adds to the end."},
      {warn:"`>` overwrites without asking. If you meant to add a line but typed one arrow, the old lines are gone, and there is no undo. When you add to a list, check that you typed two arrows."},
      {tip:"**PowerShell** uses the same `>` and `>>`. Windows PowerShell 5.1 (on Windows 10, and the default on Windows 11) saves these files in a text format called UTF-16. PowerShell reads them correctly. Some other programs show them with odd spacing, and lines added later in a different format can look garbled. In this unit, write each file with `>` and `>>` only, and it stays readable."},
      {h:"Your turn 3 · works on a phone (Termux) or a computer · about 8 minutes"},
      "Type these lines one at a time. Before each `cat`, write what you expect it to print.",
      {code:['echo \"Buy seeds\" > notes.txt','cat notes.txt','echo \"Water the beans\" >> notes.txt','echo \"Call Mei\" >> notes.txt','cat notes.txt','echo \"Oops\" > notes.txt','cat notes.txt'].join("\n"), lang:"sh", label:"Command line (all shells)", cap:"Press [[kbd:↑]] to bring back the last `echo` line, then change the words. It saves typing."},
      "**Paper version:** write what each of the three `cat` lines prints. Check on the next card."
    ]},
    {h:"Common misconceptions", body:[
      {h:"Check Your turn 3"},
      {code:['$ cat notes.txt','Buy seeds','$ cat notes.txt','Buy seeds','Water the beans','Call Mei','$ cat notes.txt','Oops'].join("\n"), lang:"txt", label:"What you see (the three cat lines)", cap:"The last `>` emptied the file before writing “Oops”, so the three earlier lines are gone."},
      "`cat` with a name that doesn’t exist prints an error and changes nothing: `cat: nothing.txt: No such file or directory`.",
      {list:[
        "**“`>` adds to a file.”** `>` replaces; `>>` adds.",
        "**“The shell will ask before replacing a file.”** It doesn’t. One arrow empties the file at once.",
        "**“touch changes the file’s contents.”** It only updates the time, or creates an empty file.",
        "**“mkdir replaces a folder that already exists.”** It refuses with `File exists`, which keeps your files safe.",
        "**“`echo` printed nothing, so it failed.”** With `>`, the output went into the file instead of onto the screen. `cat` shows it."
      ]}
    ]}
   ],
   try:[
    {id:"t2u6-l3-x8", type:"mcq", after:1, q:"In an empty folder, Kenji types `mkdir projects/2026/photos` in bash and gets `No such file or directory`. What should he type instead?", options:[
      {t:"`mkdir -p projects/2026/photos`", ok:true, why:"Right. `-p` makes every missing folder in the chain: projects, then 2026, then photos."},
      {t:"`mkdir projects 2026 photos`", why:"That makes three separate folders side by side, not one inside another."},
      {t:"`touch projects/2026/photos`", why:"`touch` makes files, not folders, and it also fails when the folders above don’t exist."},
      {t:"`cd projects/2026/photos`", why:"`cd` moves into folders that already exist. It never creates them."}
    ]},
    {id:"t2u6-l3-x10", type:"match", after:3, q:"Match each job with the command that does it (bash).", pairs:[
      ["Make a folder called `invoices`","`mkdir invoices`","`mkdir` makes directories."],
      ["Make an empty file called `ideas.txt`","`touch ideas.txt`","`touch` creates an empty file if none exists."],
      ["Put the line `Hello` into `ideas.txt`, replacing what was there","`echo \"Hello\" > ideas.txt`","One arrow writes into the file, replacing its old contents."],
      ["Add the line `Bye` to the end of `ideas.txt`","`echo \"Bye\" >> ideas.txt`","Two arrows add to the end."],
      ["Show what `ideas.txt` holds","`cat ideas.txt`","`cat` prints the whole file."]
    ]},
    {id:"t2u6-l4-x4", type:"number", after:3, q:"`notes.txt` has 5 lines. Kenji runs:\n\n`echo \"call Mei\" >> notes.txt`\n`echo \"buy seeds\" >> notes.txt`\n`echo \"water beans\" > notes.txt`\n\nHow many lines does `notes.txt` have now?", answer:1, tol:0, unit:"lines", why:"The two `>>` lines append: 5 → 6 → 7. Then the single `>` empties the file and writes one line. Result: **1 line**, “water beans”. The other seven are gone.", wrongs:[
      {v:8, tol:0, why:"That treats all three as appends. The last one uses a single `>`, which overwrites."},
      {v:7, tol:0, why:"That’s the count after the two appends, before the last line. `>` then replaces everything."},
      {v:6, tol:0, why:"Check each arrow: two `>>` appends make 7, and the final `>` leaves only 1."}
    ]},
    {id:"t2u6-l3-x9", type:"spot", after:3, q:"Tap each command that **changes** something in the folder (creates a file or folder, or changes a file’s contents).", ask:"changes something", mono:true, parts:[
      {t:"pwd", flag:false, why:"`pwd` only shows where you are."}, "\n", {t:"mkdir music", flag:true, why:"Creates a new folder."}, "\n", {t:"ls -a", flag:false, why:"Only lists names. Nothing changes."}, "\n", {t:"echo \"Hi\" > hello.txt", flag:true, why:"Creates `hello.txt`, or replaces what it held."}, "\n", {t:"cat hello.txt", flag:false, why:"Only shows the file."}, "\n", {t:"echo \"Bye\" >> hello.txt", flag:true, why:"Adds a line to the file."}, "\n", {t:"echo \"Hi\"", flag:false, why:"Without `>`, the text only appears on the screen."}
    ]}
   ],
   apply:{intro:"Build your practice folder: you’ll use it in the next three lessons.", tasks:[
     {t:"Build the practice folder (works on a phone with Termux, about 15 minutes)", how:{
       win:["Open PowerShell. Type `cd ~`, then `mkdir shell-practice` (skip it if it exists), then `cd shell-practice`, then `pwd`.","Make folders: `mkdir drafts, photos`. Make a file: `New-Item todo.txt -ItemType File`. If you made them in Your turn 2, PowerShell says they already exist. That’s fine: nothing was replaced.","Write a list: `echo \"Pick tomatoes\" > todo.txt`, then `echo \"Fix the gate\" >> todo.txt`.","Check with `cat todo.txt`. Then type `explorer .` to open the same folder in File Explorer."],
       mac:["Open Terminal: `cd ~`, `mkdir shell-practice` (skip it if it exists), `cd shell-practice`, `pwd`.","`mkdir drafts photos`, then `touch todo.txt`. If the folders are there from Your turn 2, `mkdir` says `File exists`. That’s fine.","`echo \"Pick tomatoes\" > todo.txt`, then `echo \"Fix the gate\" >> todo.txt`.","`cat todo.txt`. Then type `open .` to see the same folder in Finder."],
       chromeos:["In Terminal: `cd ~`, `mkdir shell-practice` (skip it if it exists), `cd shell-practice`, `pwd`.","`mkdir drafts photos`, then `touch todo.txt`. If the folders are there from Your turn 2, `mkdir` says `File exists`. That’s fine.","`echo \"Pick tomatoes\" > todo.txt`, then `echo \"Fix the gate\" >> todo.txt`.","`cat todo.txt`. Then open the Files app → **Linux files → shell-practice**."],
       phone:["**Android (Termux):** `cd ~`, `mkdir shell-practice` (skip it if it exists), `cd shell-practice`, `pwd`.","`mkdir drafts photos`, then `touch todo.txt`. If the folders are there from Your turn 2, `mkdir` says `File exists`. That’s fine.","`echo \"Pick tomatoes\" > todo.txt`, then `echo \"Fix the gate\" >> todo.txt`, then `cat todo.txt`.","**No app:** write the commands above in your notes, and under each `cat`, the lines you expect."]
     }, write:"What did `cat todo.txt` print? What would one `>` instead of `>>` have changed?"}
   ], proof:"A `shell-practice` folder with `drafts`, `photos`, `notes.txt` and a two-line `todo.txt`."},
   read:[
     {book:"swc", where:"The Unix Shell → 3. Working With Files and Directories (sections “Creating directories” and “Create a text file”)"},
     {book:"swc", where:"The Unix Shell → 4. Pipes and Filters (sections “Capturing output from commands” and “What Does >> Mean?”)"}
   ]
  },
  /* ===================== LESSON 6 · Copying, moving and renaming (new) ===================== */
  {id:"t2u6-l8", title:"Copying, moving and renaming", minutes:60,
   hook:{q:"In bash, which command renames `draft.txt` to `final.txt`?", options:["`rename draft.txt final.txt`","`mv draft.txt final.txt`","`cp draft.txt final.txt`","There’s no way: use the file manager"], answer:1, reveal:"`mv` (move). Renaming a file is the same as moving it to a new name in the same folder. `cp` would make a copy and keep the old file. This lesson covers copying, moving and renaming, and the two ways they can replace a file without a warning."},
   goals:[
     "Copy files and folders with `cp` and `cp -r`, giving the source first and the destination second",
     "Move and rename with `mv`",
     "Know that `cp` and `mv` can replace an existing file without asking, and use `-i` to be asked",
     "Avoid the typo that renames a file when you meant to move it"
   ],
   learn:[
    {h:"Copying: cp", body:[
      {lead:"Copying and moving both take two names: where from, then where to."},
      "**Time for this lesson:** about 15 minutes of reading and about 45 minutes of practice. The three **Your turn** tasks **work on a phone** with Termux, or on a computer. Do them in your `shell-practice` folder from Lesson 5.",
      "[[cp|`cp`]] (copy) takes a **source** and a **destination**, in that order: from, then to. The original stays where it was.",
      {code:['cp notes.txt notes-backup.txt','cp notes.txt drafts/','cp -r drafts drafts-copy'].join("\n"), lang:"sh", label:"Command line (bash, zsh, Termux)"},
      {list:[
        "Line 1 makes a copy with a new name, in the same folder.",
        "Line 2 copies `notes.txt` **into** the `drafts` folder, with the same name. The `/` at the end shows that you mean a folder.",
        "Line 3 copies a whole folder and everything in it. Folders need `-r` (recursive: “and everything inside, all the way down”). Without it, `cp` skips the folder: `cp: -r not specified; omitting directory 'drafts'`."
      ]},
      "In PowerShell, `cp` runs a command called `Copy-Item`. Lines 1 and 2 work as they are. For a folder, use `cp drafts drafts-copy -Recurse`: without `-Recurse`, PowerShell copies only the empty folder.",
      {h:"Your turn 1 · works on a phone (Termux) or a computer · about 6 minutes"},
      {ol:[
        "Type `cd ~/shell-practice` and `ls`. You should see `drafts`, `notes.txt` and `todo.txt`, among others.",
        "Type the three `cp` lines above (PowerShell: use `-Recurse` in line 3).",
        "Before you look, write what `ls` and `ls drafts-copy` will show. Then type them.",
        "**Paper version:** start from the folder in Lesson 5 and write the two lists. Check on the next card."
      ]}
    ]},
    {h:"Moving and renaming: mv", body:[
      {h:"Check Your turn 1"},
      "`ls` now shows `notes-backup.txt` and `drafts-copy` as well as the older names. `ls drafts-copy` shows `notes.txt`: the copy of `drafts` came with the file inside it. Your list may have other names from your own practice.",
      {fig:'<svg viewBox="0 0 340 236"><defs><marker id="t2u6a6" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><text x="87" y="20" text-anchor="middle">cp copies</text><text x="253" y="20" text-anchor="middle">mv moves or renames</text><rect class="d-panel" x="10" y="30" width="155" height="40" rx="6" stroke-width="1.5"/><text class="s" x="87" y="55" text-anchor="middle">notes.txt</text><rect class="d-panel" x="175" y="30" width="155" height="40" rx="6" stroke-width="1.5"/><text class="s" x="253" y="55" text-anchor="middle">notes.txt</text><text class="s" x="87" y="92" text-anchor="middle">cp notes.txt</text><text class="s" x="87" y="108" text-anchor="middle">notes-backup.txt</text><text class="s" x="253" y="92" text-anchor="middle">mv notes.txt</text><text class="s" x="253" y="108" text-anchor="middle">old-notes.txt</text><path class="d-ink" d="M87,116 L87,138" stroke-width="2" marker-end="url(#t2u6a6)"/><path class="d-ink" d="M253,116 L253,138" stroke-width="2" marker-end="url(#t2u6a6)"/><rect class="d-sage" x="10" y="142" width="155" height="56" rx="6" stroke-width="2"/><text class="s" x="87" y="164" text-anchor="middle">notes.txt</text><text class="s" x="87" y="182" text-anchor="middle">notes-backup.txt</text><rect class="d-gold" x="175" y="142" width="155" height="56" rx="6" stroke-width="2"/><text class="s" x="253" y="174" text-anchor="middle">old-notes.txt</text><text class="s" x="170" y="226" text-anchor="middle">cp keeps the original. mv doesn’t.</text></svg>', alt:"Two columns. Left, cp copies: a folder holds notes.txt. After cp notes.txt notes-backup.txt, it holds notes.txt and notes-backup.txt. Right, mv moves or renames: a folder holds notes.txt. After mv notes.txt old-notes.txt, it holds only old-notes.txt. A note says cp keeps the original and mv doesn’t.", cap:"After `cp` there are two files. After `mv` there is still one, with a new name or in a new place."},
      "[[mv|`mv`]] (move) also takes a source and a destination. It does two jobs, which are really the same job:",
      {code:['mv todo.txt drafts/','mv notes-backup.txt old-notes.txt'].join("\n"), lang:"sh", label:"Command line (all shells)", cap:"Line 1 moves `todo.txt` into `drafts`. Line 2 **renames** the file: it “moves” it to a new name in the same folder."},
      "bash has no separate rename command: renaming is moving to a new name. `mv` also works on folders, without `-r`: `mv drafts old-drafts` renames a whole folder. In PowerShell, `mv` runs `Move-Item`, and there is also `Rename-Item`.",
      {h:"Your turn 2 · works on a phone (Termux) or a computer · about 5 minutes"},
      {ol:[
        "Still in `shell-practice`, type the two `mv` lines above.",
        "Before you look, write what `ls` and `ls drafts` will show. Then type them.",
        "**Paper version:** write the two lists. Check on the next card."
      ]}
    ]},
    {h:"Replacing without a warning", body:[
      {h:"Check Your turn 2"},
      "`todo.txt` and `notes-backup.txt` are gone from the list, and `old-notes.txt` is new. `ls drafts` shows `notes.txt` and `todo.txt`. Nothing was copied: each file is still there once, in a new place or with a new name.",
      "Now the danger. In bash, zsh and Termux, if the destination file already exists, `cp` and `mv` **replace it without asking**. Here `>` and `cat` from Lesson 5 show what happens:",
      {code:['$ echo first > a.txt','$ echo second > b.txt','$ mv a.txt b.txt','$ cat b.txt','first'].join("\n"), lang:"txt", label:"Worked example: mv replaces b.txt", cap:"The text “second” is gone, and `a.txt` no longer exists. No warning appeared."},
      "Add `-i` (interactive) to be asked first. `cp -i a.txt b.txt` asks `cp: overwrite 'b.txt'?`. Type `y` to go ahead, or `n` to keep the old file. (A Mac words the question a little differently.)",
      {tip:"**PowerShell differs here.** Its `cp` also replaces an existing file. But its `mv` refuses, with the error `Cannot create a file when that file already exists.` That refusal protects you."},
      {h:"A typo that renames"},
      "If you mean to move a file into a folder but mistype the folder’s name, `mv notes.txt drafst` doesn’t fail. There’s no folder called `drafst`, so `mv` renames your file to `drafst`. Add a slash, `mv notes.txt drafst/`, and it fails safely instead: `mv: cannot move 'notes.txt' to 'drafst/': Not a directory`. Tab completion avoids the typo altogether.",
      {h:"Your turn 3 · works on a phone (Termux) or a computer · about 6 minutes"},
      "Type these lines in `shell-practice`. When `cp -i` asks, type `n` and press [[kbd:Enter]]. Before each `cat`, write what you expect.",
      {code:['echo first > a.txt','echo second > b.txt','cp -i a.txt b.txt','cat b.txt','mv a.txt b.txt','cat b.txt'].join("\n"), lang:"sh", label:"Command line (bash, zsh, Termux)"},
      {code:['echo first > a.txt','echo second > b.txt','mv a.txt b.txt','cat b.txt','cp a.txt b.txt','cat b.txt'].join("\n"), lang:"sh", label:"PowerShell (Windows 10 and 11)"},
      "**Paper version:** write what each `cat` prints in bash. Check on the next card."
    ]},
    {h:"Common misconceptions", body:[
      {h:"Check Your turn 3"},
      {table:[
        ["Shell","First `cat b.txt`","Second `cat b.txt`"],
        ["bash, zsh, Termux","`second` (you answered `n`)","`first` (`mv` replaced it)"],
        ["PowerShell","`second` (`mv` refused with an error)","`first` (`cp` replaced it)"]
      ]},
      {list:[
        "**“cp and mv will warn me before replacing a file.”** In bash and zsh they don’t. Use `-i`.",
        "**“Renaming needs a special command.”** In bash and zsh it’s `mv old-name new-name`.",
        "**“mv leaves a copy behind.”** It doesn’t. After `mv`, the file exists only in its new place or under its new name.",
        "**“The order of the names doesn’t matter.”** It always goes from the first name to the second. Swap them and you copy the wrong way."
      ]}
    ]}
   ],
   try:[
    {id:"t2u6-l8-x1", type:"match", after:1, q:"Match each command with what it does.", pairs:[
      ["`cp plan.txt plan-copy.txt`","Makes a second file with the same contents","`cp` keeps the original."],
      ["`mv plan.txt drafts/`","Puts the file into the drafts folder","With an existing folder as the destination, `mv` moves the file into it."],
      ["`mv plan.txt final.txt`","Gives the file a new name","Moving to a new name in the same folder is renaming."],
      ["`cp -r photos photos-backup`","Copies a folder and everything inside it","Folders need `-r`."]
    ]},
    {id:"t2u6-l8-x2", type:"number", after:3, q:"In an empty folder, Mei runs these lines in bash, in order. How many files are in the folder at the end?\n\n`touch a.txt b.txt`\n`cp a.txt c.txt`\n`cp b.txt d.txt`\n`mv c.txt e.txt`", answer:4, tol:0, unit:"files", why:"Start: a, b (2). Two copies add c and d (4). `mv c.txt e.txt` renames c to e, so the count stays 4: a, b, d, e. So **4 files**.", wrongs:[
      {v:5, tol:0, why:"That counts `mv` as if it made a new file. Renaming keeps the number of files the same."},
      {v:3, tol:0, why:"`mv` doesn’t delete anything; it gives c.txt a new name."},
      {v:2, tol:0, why:"Each `cp` adds a file; the originals stay."}
    ]},
    {id:"t2u6-l3-x3", type:"mcq", after:3, q:"Hana wants to move `notes.txt` into her `drafts` folder but types `mv notes.txt drfats`. There’s no folder called `drfats`. What happens?", options:[
      {t:"The file is renamed to `drfats`, with no error", ok:true, why:"Right. When the destination isn’t an existing folder, `mv` treats it as a new name. Writing `drfats/` with a slash would make it fail safely instead, and Tab completion avoids the typo."},
      {t:"An error: no such folder", why:"That only happens with a slash at the end (`drfats/`). Without it, `mv` renames."},
      {t:"A new folder `drfats` is created and the file moved into it", why:"`mv` never creates folders. That would need `mkdir` first."},
      {t:"The file is deleted", why:"Nothing is deleted; the file now has the name `drfats`. `ls` will show it."}
    ]},
    {id:"t2u6-l8-x3", type:"mcq", after:3, q:"On Windows, Amara runs `mv a.txt b.txt` in PowerShell. A file `b.txt` already exists. What happens?", options:[
      {t:"PowerShell refuses with an error, and both files stay as they were", ok:true, why:"Right. PowerShell’s `mv` (Move-Item) won’t replace an existing file unless you add `-Force`. bash’s `mv` would replace it."},
      {t:"`b.txt` is replaced by `a.txt`, as in bash", why:"That’s bash’s behavior. PowerShell’s `mv` refuses when the destination file exists."},
      {t:"PowerShell asks `overwrite?` and waits for y or n", why:"That’s bash with `-i`. PowerShell’s `mv` gives an error instead."},
      {t:"The two files are joined into one", why:"Neither shell joins files with `mv`."}
    ]}
   ],
   apply:{intro:"Reorganize your practice folder with copies, moves and a rename, then check the result.", tasks:[
     {t:"Tidy the practice folder (works on a phone with Termux, about 10 minutes)", how:{
       win:["Open PowerShell and type `cd ~/shell-practice`, then `ls`.","Make a backup folder: `cp drafts drafts-backup -Recurse`. Check with `ls drafts-backup`.","Rename a file: `mv old-notes.txt notes-2026.txt`.","Try `mv b.txt notes-2026.txt` on purpose, and read the error. Then type `explorer .` to see the folder."],
       mac:["Open Terminal and type `cd ~/shell-practice`, then `ls`.","Make a backup folder: `cp -r drafts drafts-backup`. Check with `ls drafts-backup`.","Rename a file: `mv old-notes.txt notes-2026.txt`.","Try `cp -i b.txt notes-2026.txt` and answer `n`. Then type `open .` to see the folder in Finder."],
       chromeos:["In Terminal, type `cd ~/shell-practice`, then `ls`.","`cp -r drafts drafts-backup`, then `ls drafts-backup`.","`mv old-notes.txt notes-2026.txt`.","Try `cp -i b.txt notes-2026.txt` and answer `n`. Open the Files app → **Linux files → shell-practice** to see the result."],
       phone:["**Android (Termux):** `cd ~/shell-practice`, then `ls`.","`cp -r drafts drafts-backup`, then `ls drafts-backup`.","`mv old-notes.txt notes-2026.txt`, then `ls`.","Try `cp -i b.txt notes-2026.txt` and answer `n`.","**No app:** write the four commands, and the `ls` list you expect after each one."]
     }, write:"What did `ls` show at the end? Which command needed `-r` or `-Recurse`, and why?"}
   ], proof:"A practice folder with a `drafts-backup` copy and a renamed file, and a note on what `-i` (or PowerShell’s refusal) did."},
   read:[
     {book:"swc", where:"The Unix Shell → 3. Working With Files and Directories (sections “Moving files and directories” and “Copying files and directories”)"}
   ]
  },
  /* ===================== LESSON 7 · Deleting safely, and wildcards (new) ===================== */
  {id:"t2u6-l9", title:"Deleting safely, and wildcards", minutes:70,
   hook:{q:"Dmitri deletes a file by mistake with `rm report.txt` in his terminal. Where can he get it back from?", options:["The Recycle Bin or Trash, like any deleted file","Press Ctrl + Z to undo","Only from a backup copy, if he has one","The shell keeps deleted files for 30 days"], answer:2, reveal:"Only from a backup. `rm` doesn’t use the Recycle Bin or Trash, and the shell has no undo. Special recovery tools sometimes find traces of a deleted file, but nobody should count on that. This lesson shows how to delete files and folders in your practice folder, with habits that make mistakes rare."},
   goals:[
     "Delete files with `rm` and empty folders with `rmdir`, knowing there is no undo",
     "Use `rm -i` (or PowerShell’s `-WhatIf` and `-Confirm`) to check before deleting, and know why `rm -rf` is risky",
     "Use the wildcards `*` and `?`, and preview what they match before you delete with them"
   ],
   learn:[
    {h:"Deleting: rm and rmdir", body:[
      {lead:"Deleting in the shell is fast and final. So this lesson is as much about checking as about deleting."},
      "**Time for this lesson:** about 20 minutes of reading and about 50 minutes of practice. The three **Your turn** tasks **work on a phone** with Termux, or on a computer. Do every one of them **inside your `shell-practice` folder**, and nowhere else.",
      "[[rm|`rm`]] (remove) deletes files. `rmdir` (remove directory) deletes **empty** folders.",
      {code:['rm old.txt','rmdir music','rm -r drafts-copy'].join("\n"), lang:"sh", label:"Command line (bash, zsh, Termux)"},
      {list:[
        "`rm` on a folder fails: `rm: cannot remove 'drafts': Is a directory`.",
        "`rmdir` on a folder that still holds files fails: `rmdir: failed to remove 'drafts': Directory not empty`. These errors protect you.",
        "`rm -r` (recursive) removes a folder **and everything inside it**. Read that line twice before you press Enter."
      ]},
      {fig:'<svg viewBox="0 0 340 290"><defs><marker id="t2u6a2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><text x="87" y="20" text-anchor="middle">File manager</text><text x="253" y="20" text-anchor="middle">Shell</text><rect class="d-panel" x="10" y="32" width="155" height="44" rx="8" stroke-width="1.5"/><text x="87" y="52" text-anchor="middle">Delete</text><text class="s" x="87" y="68" text-anchor="middle">notes.txt</text><rect class="d-panel" x="175" y="32" width="155" height="44" rx="8" stroke-width="1.5"/><text x="253" y="52" text-anchor="middle">rm notes.txt</text><text class="s" x="253" y="68" text-anchor="middle">press Enter</text><path class="d-ink" d="M87,76 L87,100" stroke-width="2" marker-end="url(#t2u6a2)"/><path class="d-ink" d="M253,76 L253,100" stroke-width="2" marker-end="url(#t2u6a2)"/><rect class="d-sage" x="10" y="104" width="155" height="56" rx="8" stroke-width="2"/><text x="87" y="128" text-anchor="middle">Recycle Bin</text><text x="87" y="146" text-anchor="middle">or Trash</text><rect class="d-rose" x="175" y="104" width="155" height="56" rx="8" stroke-width="2"/><text x="253" y="128" text-anchor="middle">No bin:</text><text x="253" y="146" text-anchor="middle">removed now</text><path class="d-ink" d="M87,160 L87,184" stroke-width="2" marker-end="url(#t2u6a2)"/><path class="d-ink" d="M253,160 L253,184" stroke-width="2" marker-end="url(#t2u6a2)"/><rect class="d-sage" x="10" y="188" width="155" height="56" rx="8" stroke-width="1.5"/><text x="87" y="212" text-anchor="middle">Restore it</text><text class="s" x="87" y="230" text-anchor="middle">any time until emptied</text><rect class="d-rose" x="175" y="188" width="155" height="56" rx="8" stroke-width="1.5"/><text x="253" y="212" text-anchor="middle">Back only from</text><text class="s" x="253" y="230" text-anchor="middle">a backup you made</text><text class="s" x="170" y="276" text-anchor="middle">No Ctrl + Z in the shell. Check, then press Enter.</text></svg>', alt:"Two columns. On the left, deleting notes.txt in a file manager sends it to the Recycle Bin or Trash. You can restore it any time until the bin is emptied. On the right, rm notes.txt in the shell has no bin. The file is removed at once. It can come back only from a backup you made. A note at the bottom says there is no Ctrl + Z in the shell: check, then press Enter.", cap:"Deleting in the shell skips the safety net your file manager gives you."},
      "**No undo, no bin.** `rm` removes the file at once. Special recovery tools can sometimes find traces of deleted data, so `rm` isn’t a safe way to destroy private files either. But don’t count on getting anything back.",
      {tip:"**PowerShell:** `rm` and `rmdir` both run `Remove-Item`, which also skips the Recycle Bin. If a folder still has items in it, PowerShell doesn’t refuse: it asks “The item at … has children and the Recurse parameter was not specified. … Are you sure you want to continue?” Answer `N` unless you are sure."},
      {h:"Your turn 1 · works on a phone (Termux) or a computer · about 5 minutes"},
      {ol:[
        "Type `cd ~/shell-practice`, then `pwd`, to check where you are.",
        "Make a file and delete it: `echo \"delete me\" > old.txt`, then `rm old.txt`, then `ls`.",
        "Delete the empty folder `music`: `rmdir music`. (If you don’t have it, make it first with `mkdir music`.)",
        "Try `rmdir drafts`. `drafts` holds two files, so read what happens. **Windows:** PowerShell asks a question; type `N` and press Enter.",
        "**Paper version:** write what you expect after each step. Check on the next card."
      ]}
    ]},
    {h:"Asking first: -i, and the danger of rm -rf", body:[
      {h:"Check Your turn 1"},
      "After `rm old.txt`, `ls` no longer lists `old.txt`, and `rm` printed nothing. `rmdir music` also prints nothing. `rmdir drafts` fails with `rmdir: failed to remove 'drafts': Directory not empty` (PowerShell asks its question instead). Nothing inside `drafts` was touched.",
      "`rm` doesn’t ask “are you sure?”. Add `-i` (interactive), and it asks about each file:",
      {code:['$ rm -i keep.txt','rm: remove regular file \'keep.txt\'? n','$ ls','keep.txt'].join("\n"), lang:"txt", label:"What you see (bash)", cap:"Type `y` to delete or `n` to keep. For an empty file, the question says “regular empty file”. A Mac words it differently; the meaning is the same."},
      "You’ll also see `rm -rf` in tutorials. `-r` means recursive, and `-f` means **force**: don’t ask, don’t complain, just delete. It has no safety catch. Never run it on a path you haven’t checked, never with `/` or `~` as the target, and never with `sudo` in front (Lesson 11).",
      "PowerShell has two useful extras for `Remove-Item` and many other commands. `-WhatIf` only **describes** what it would do, without doing it. `-Confirm` asks before each item.",
      {code:['PS> Remove-Item keep.txt -WhatIf','What if: Performing the operation \"Remove File\" on target \"C:\\Users\\amara\\shell-practice\\keep.txt\".'].join("\n"), lang:"txt", label:"What you see (PowerShell)"},
      {h:"Your turn 2 · works on a phone (Termux) or a computer · about 5 minutes"},
      {code:['echo \"keep me\" > keep.txt','rm -i keep.txt','ls','rm -i keep.txt','ls'].join("\n"), lang:"sh", label:"Command line (bash, zsh, Termux)", cap:"Answer `n` the first time and `y` the second time."},
      {code:['echo \"keep me\" > keep.txt','Remove-Item keep.txt -WhatIf','ls','Remove-Item keep.txt -Confirm','ls'].join("\n"), lang:"sh", label:"PowerShell (Windows 10 and 11)", cap:"At the `-Confirm` question, type `Y` and press Enter."},
      "Before each `ls`, write whether `keep.txt` will be in the list. **Paper version:** write only those predictions. Check on the next card."
    ]},
    {h:"Wildcards: one pattern, many names", body:[
      {h:"Check Your turn 2"},
      "After the first `rm -i` (answered `n`) or `-WhatIf`, `keep.txt` is still listed. After the second (answered `y`), it is gone.",
      "A **[[wildcard]]** is a pattern that matches many names. The two you’ll use most:",
      {table:[
        ["Pattern","Matches","Example"],
        ["`*`","Any number of characters (even none)","`*.txt` matches `a.txt` and `list.txt`"],
        ["`?`","Exactly one character","`?.txt` matches `a.txt` but not `list.txt`"]
      ]},
      "In bash and zsh, **the shell turns the pattern into a list of names before the command runs**. `rm *.txt` never sees `*.txt`. It receives the names, for example `rm a.txt b.txt list.txt`. So you can preview exactly what a command will get, by putting `echo` or `ls` in front. Wildcards skip hidden names (those starting with a dot).",
      {fig:'<svg viewBox="0 0 340 268"><defs><marker id="t2u6a7" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><rect class="d-panel" x="10" y="10" width="320" height="40" rx="8" stroke-width="1.5"/><text x="170" y="35" text-anchor="middle">You type: rm *.txt</text><path class="d-ink" d="M170,50 L170,72" stroke-width="2" marker-end="url(#t2u6a7)"/><rect class="d-gold" x="10" y="76" width="320" height="74" rx="8" stroke-width="1.5"/><text x="170" y="96" text-anchor="middle">The shell checks the names here</text><text class="s" x="170" y="118" text-anchor="middle">1.csv  22.csv  a.txt  b.txt</text><text class="s" x="170" y="136" text-anchor="middle">list.txt  notes.md</text><path class="d-ink" d="M170,150 L170,172" stroke-width="2" marker-end="url(#t2u6a7)"/><rect class="d-rose" x="10" y="176" width="320" height="50" rx="8" stroke-width="2"/><text x="170" y="198" text-anchor="middle">rm receives:</text><text class="s" x="170" y="216" text-anchor="middle">rm a.txt b.txt list.txt</text><text class="s" x="170" y="252" text-anchor="middle">rm never sees the *. Preview with echo or ls.</text></svg>', alt:"A vertical flow. You type rm *.txt. The shell checks the names in the folder: 1.csv, 22.csv, a.txt, b.txt, list.txt and notes.md. Then rm receives only rm a.txt b.txt list.txt. A note says rm never sees the star, so you can preview the list with echo or ls.", cap:"The shell swaps the pattern for the matching names before the command runs."},
      {warn:"**PowerShell works differently.** There, each command handles the pattern itself, so `echo rm *.txt` just prints `rm` and `*.txt`. To preview in PowerShell, use `ls *.txt` or `Remove-Item *.txt -WhatIf`."},
      {h:"Your turn 3 · works on a phone (Termux) or a computer · about 8 minutes"},
      "Make a small folder of test files inside `shell-practice`, then preview some patterns. Before each line, write the names you expect.",
      {code:['cd ~/shell-practice','mkdir tidy','cd tidy','touch a.txt b.txt list.txt notes.md 1.csv 22.csv','ls *.txt','echo rm *.txt','ls ?.csv','echo rm * .txt'].join("\n"), lang:"sh", label:"Command line (bash, zsh, Termux)", cap:"The last line has a space between `*` and `.txt`. Only `echo` runs: nothing is deleted."},
      {code:['cd ~/shell-practice','mkdir tidy','cd tidy','New-Item a.txt, b.txt, list.txt, notes.md, 1.csv, 22.csv -ItemType File','ls *.txt','Remove-Item *.txt -WhatIf','ls ?.csv'].join("\n"), lang:"sh", label:"PowerShell (Windows 10 and 11)"},
      "**Paper version:** write what the four preview lines will show. Check on the next card."
    ]},
    {h:"One space, very different result", body:[
      {h:"Check Your turn 3"},
      {code:['$ ls *.txt','a.txt  b.txt  list.txt','$ echo rm *.txt','rm a.txt b.txt list.txt','$ ls ?.csv','1.csv','$ echo rm * .txt','rm 1.csv 22.csv a.txt b.txt list.txt notes.md .txt'].join("\n"), lang:"txt", label:"What you see (bash)", cap:"`22.csv` has two characters before the dot, so `?.csv` doesn’t match it. In PowerShell, `-WhatIf` prints one “What if” line for each of the three .txt files."},
      "Look at the last line. The extra space split the pattern into two words: `*`, which matches **every** name in the folder, and `.txt`. Without `echo`, that command would try to delete everything here. The dry run caught it.",
      "If a pattern matches nothing, shells react differently. bash passes the pattern on unchanged, so `ls *.jpg` says `ls: cannot access '*.jpg': No such file or directory`. zsh stops before running anything: `zsh: no matches found: *.jpg`. Either way, nothing happened.",
      {key:"Safe deletion routine: `pwd` to check the folder, `ls` with the same pattern to see the matches, then `rm -i` with that pattern, then `ls` again to confirm. And keep backups of anything that matters."},
      "When you are done, delete the test folder. You are inside it, so go up first, check where you are, then remove it: `cd ..`, `pwd` (it should end in `shell-practice`), `rm -r tidy`. In PowerShell: `cd ..`, `pwd`, `Remove-Item tidy -Recurse`."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“Deleted files go to the Trash.”** Not from the shell. `rm` and `Remove-Item` have no bin and no undo.",
        "**“`rm *.txt` only deletes .txt files, so it’s always safe.”** It deletes every .txt file **in the current folder**, which might not be the folder you think. Check `pwd` and preview with `ls *.txt`.",
        "**“`-f` makes rm more careful.”** It means force: no questions at all.",
        "**“rmdir can delete any folder.”** Only empty ones. That makes it a safe choice.",
        "**“`echo rm *` deletes files.”** `echo` only prints. That’s why it makes a good preview."
      ]}
    ]}
   ],
   try:[
    {id:"t2u6-l3-x1", type:"match", after:1, q:"Match each job with the command that does it.", pairs:[
      ["Make a new folder called `invoices`","`mkdir invoices`","`mkdir` makes directories."],
      ["Create an empty file `todo.txt`","`touch todo.txt`","`touch` creates an empty file if none exists (in PowerShell, `New-Item todo.txt -ItemType File`)."],
      ["Rename `draft.txt` to `final.txt`","`mv draft.txt final.txt`","Renaming is moving to a new name."],
      ["Copy a whole folder `photos` to `photos-backup`","`cp -r photos photos-backup`","Folders need `-r` to copy everything inside."],
      ["Remove an empty folder `old`","`rmdir old`","`rmdir` only removes empty folders, which makes it a safe choice."]
    ]},
    {id:"t2u6-l3-x2", type:"number", after:1, q:"In an empty practice folder, Fatima runs these lines in order. How many files are left?\n\n`touch a.txt b.txt c.txt`\n`cp a.txt d.txt`\n`mv b.txt c.txt`\n`rm a.txt`", answer:2, tol:0, unit:"files", why:"Start: a, b, c (3). `cp` adds d (4). `mv b.txt c.txt` renames b onto c, replacing the old c, so b is gone (3: a, c, d). `rm a.txt` removes a. Left: **c.txt and d.txt, 2 files**.", wrongs:[
      {v:3, tol:0, why:"That counts `mv` as if it kept both files. Moving b onto c replaces c, so one name disappears."},
      {v:4, tol:0, why:"That treats `mv` like `cp`. `mv` moves; it doesn’t leave the original behind."},
      {v:1, tol:0, why:"`cp a.txt d.txt` made d, and `rm` only removed a, so both c and d remain."}
    ]},
    {id:"t2u6-l3-x6", type:"sort", after:1, q:"Sort these by whether you can get the deleted item back without a backup.", buckets:["Usually recoverable","Treat as gone"], items:[
      {t:"A file deleted in File Explorer, Finder or the Files app", b:0, why:"It goes to the Recycle Bin or Trash, where you can restore it until the bin is emptied."},
      {t:"A file removed with `rm` in bash or zsh", b:1, why:"No bin and no undo. Only a backup is a reliable way back."},
      {t:"A file removed with `Remove-Item` in PowerShell", b:1, why:"PowerShell’s delete also skips the Recycle Bin."},
      {t:"A folder removed with `rm -r`", b:1, why:"The folder and everything inside it is removed at once."},
      {t:"A file you overwrote with `cp` or `mv`", b:1, why:"The old contents were replaced. There’s no copy of them unless you had a backup."},
      {t:"A file moved into a folder with `mv`", b:0, why:"Moving isn’t deleting: it’s in the new folder, and `mv` can move it back."}
    ]},
    {id:"t2u6-l3-x5", type:"mcq", after:3, q:"Ana runs `echo rm * .txt` in a folder containing `budget.xlsx`, `notes.txt` and `photo.jpg`. What does it print, and what does that tell her?", options:[
      {t:"`rm budget.xlsx notes.txt photo.jpg .txt`: every file would go", ok:true, why:"Right. The space makes `*` a separate word, which matches every name in the folder. The dry run caught a disaster before it happened."},
      {t:"`rm notes.txt`: only the text file would be deleted, as she wanted", why:"That’s what `rm *.txt` (no space) would do. With the space, `*` stands alone and matches everything."},
      {t:"An error, because echo can’t take wildcards", why:"In bash, the shell expands wildcards before any command runs, `echo` included. That’s exactly why `echo` makes a good preview."},
      {t:"It deletes the files, then prints their names", why:"`echo` only prints. The `rm` here is just a word being printed, not a command being run."}
    ]},
    {id:"t2u6-l3-x4", type:"order", after:3, q:"Yến wants to delete every `.log` file in her practice folder, safely. Put the steps in order.", items:[
      {t:"`pwd`, to confirm she’s in the practice folder", why:"First make sure of the place: the same command in the wrong folder deletes the wrong files."},
      {t:"`ls *.log`, to see exactly which files match", why:"The shell expands the pattern the same way for `ls` as for `rm`, so this is a preview."},
      {t:"`rm -i *.log`, answering `y` for each file", why:"`-i` asks about each file, a last chance to keep one."},
      {t:"`ls`, to check what’s left", why:"Confirm the result: the .log files are gone and nothing else is."}
    ]},
    {id:"t2u6-l3-x7", type:"explain", after:3, q:"Explain why it’s wise to run `ls *.txt` before `rm *.txt`, and why deleting in the shell needs more care than deleting in a file manager.", hint:"When does the shell turn `*.txt` into a list of names? Where do files deleted with `rm` go?", model:"`rm` deletes at once: there is no bin, no undo, and by default it doesn’t ask “are you sure?”. With a wildcard, the shell expands the pattern into a list of names before the command runs, so `rm` just receives those names. Running `ls` with the same pattern first shows exactly which files `rm` will get. That catches mistakes such as being in the wrong folder, or an extra space in `rm * .txt`, where `*` matches every file. A safe routine is `pwd`, `ls` with the pattern, `rm -i` with the pattern, then `ls` again.", points:["Says `rm` has no bin or undo and doesn’t ask by default", "Says the shell expands the wildcard before the command runs", "Says `ls` with the same pattern previews what will be deleted", "Mentions checking the folder with `pwd` or using `rm -i`"]}
   ],
   apply:{intro:"Practice the safe deletion routine in a throwaway folder, so mistakes cost nothing.", tasks:[
     {t:"Delete safely, with a dry run (works on a phone with Termux, about 10 minutes)", how:{
       win:["Open PowerShell: `cd ~/shell-practice`, then `mkdir cleanup`, then `cd cleanup`, then `pwd`.","Make files: `New-Item a.log, b.log, keep.txt -ItemType File`.","Preview: `ls *.log`. Only the two .log files should be listed. Then `Remove-Item *.log -WhatIf`.","Delete with a question for each: `Remove-Item *.log -Confirm`, and answer `Y`.","Run `ls` and check that `keep.txt` is still there. Then `cd ..`, `pwd` (it should end in `shell-practice`), and `Remove-Item cleanup -Recurse`."],
       mac:["Open Terminal: `cd ~/shell-practice`, `mkdir cleanup`, `cd cleanup`, `pwd`.","`touch a.log b.log keep.txt`.","Preview: `ls *.log`, then `echo rm *.log`.","`rm -i *.log`, answering `y` to each.","`ls`: `keep.txt` should still be there. Then `cd ..`, `pwd`, `rm -r cleanup`."],
       chromeos:["In Terminal: `cd ~/shell-practice`, `mkdir cleanup`, `cd cleanup`, `pwd`.","`touch a.log b.log keep.txt`.","Preview: `ls *.log`, then `echo rm *.log`.","`rm -i *.log`, answering `y` to each.","`ls`: `keep.txt` should still be there. Then `cd ..`, `pwd`, `rm -r cleanup`."],
       phone:["**Android (Termux):** `cd ~/shell-practice`, `mkdir cleanup`, `cd cleanup`, `pwd`.","`touch a.log b.log keep.txt`, then `ls *.log` and `echo rm *.log`.","`rm -i *.log`, answering `y` to each, then `ls`.","`cd ..`, `pwd`, `rm -r cleanup`.","**No app:** write the safe routine for deleting the .log files, and what each step shows."]
     }, write:"What did the preview show? What did `ls` show at the end?"}
   ], proof:"Notes from a dry run (`ls` and `echo`, or `-WhatIf`) before a deletion, and an `ls` showing that only the intended files were removed."},
   read:[
     {book:"swc", where:"The Unix Shell → 3. Working With Files and Directories (sections “Removing files and directories”, “Deleting Is Forever”, “Using rm Safely” and “Wildcards”)"},
     {book:"missing", where:"Command-line Environment → “Arguments” (how wildcards are expanded before a program runs)", note:"Background reading: it moves quickly into topics beyond this lesson."}
   ]
  },
  /* ===================== LESSON 8 · Looking inside files ===================== */
  {id:"t2u6-l4", title:"Looking inside files: head, tail, wc and grep", minutes:75,
   hook:{q:"A file has a line that says `Tue Tomatoes 4 Hana`, with a capital T. Priya searches the file with `grep tomatoes harvest.txt`. Is Hana’s line in the result?", options:["Yes: grep finds the word whatever the capitals","No: grep treats T and t as different letters","Only if the file is short","Only on a Mac"], answer:1, reveal:"No. `grep` is case-sensitive: to it, `T` and `t` are different letters, so `Tomatoes` doesn’t match `tomatoes`. One small flag, `-i`, changes that. This lesson shows how to look inside text files, count their lines and search them."},
   goals:[
     "Show a whole text file with `cat`, or only its start or end with `head` and `tail`",
     "Count lines and words with `wc`",
     "Search for lines with `grep`, and use `-i`, `-n`, `-c` and `-v`",
     "Do the same jobs in PowerShell with `Get-Content` and `Select-String`"
   ],
   learn:[
    {h:"A small file to work with", body:[
      {lead:"Many useful files are plain text: notes, lists, logs, and data saved as CSV. The shell is very good at reading and searching them."},
      "**Time for this lesson:** about 25 minutes of reading and about 50 minutes of practice. The three **Your turn** tasks **work on a phone** with Termux, or on a computer, and each has a paper version.",
      "Picture a community garden that logs each day’s harvest in a text file: one line per pick, with the day, the crop, the kilograms and who picked it. You’ll build it yourself with `echo`, `>` and `>>` from Lesson 5, in a new folder so that nothing else gets in the way.",
      {code:['cd ~/shell-practice','mkdir garden','cd garden','echo \"Mon tomatoes 3 Amara\" > harvest.txt','echo \"Mon beans 2 Kenji\" >> harvest.txt','echo \"Tue Tomatoes 4 Hana\" >> harvest.txt','echo \"Wed squash 1 Priya\" >> harvest.txt','echo \"Wed tomatoes 2 Dmitri\" >> harvest.txt','echo \"Thu beans 5 Mei\" >> harvest.txt','echo \"Fri herbs 1 Sione\" >> harvest.txt'].join("\n"), lang:"sh", label:"Command line (all shells)", cap:"The first `echo` uses one arrow, to start the file. The other six use two arrows, to add lines. Hana wrote “Tomatoes” with a capital T: that will matter soon."},
      {h:"Your turn 1 · works on a phone (Termux) or a computer · about 10 minutes"},
      {ol:[
        "Type the ten lines above, one at a time. To save typing, press [[kbd:↑]] after each `echo` line, then change the words. Check that every line after the first has **two** arrows.",
        "Type `cat harvest.txt`.",
        "**Paper version:** write the ten lines in your notes, and the output you expect from `cat`. Check on the next card."
      ]}
    ]},
    {h:"Start and end: head and tail", body:[
      {h:"Check Your turn 1"},
      {code:['$ cat harvest.txt','Mon tomatoes 3 Amara','Mon beans 2 Kenji','Tue Tomatoes 4 Hana','Wed squash 1 Priya','Wed tomatoes 2 Dmitri','Thu beans 5 Mei','Fri herbs 1 Sione'].join("\n"), lang:"txt", label:"What you see", cap:"Seven lines. If you see only one line, you typed `>` instead of `>>` somewhere: start again from the first `echo`."},
      "For a long file, `cat` floods the screen. Often you only need the start or the end. `head` shows the first lines and `tail` the last ones. `-n` says how many; without it you get 10.",
      {code:['$ head -n 3 harvest.txt','Mon tomatoes 3 Amara','Mon beans 2 Kenji','Tue Tomatoes 4 Hana','$ tail -n 2 harvest.txt','Thu beans 5 Mei','Fri herbs 1 Sione'].join("\n"), lang:"txt", label:"What you see"},
      "`tail` is a favorite for **log files**, where the newest lines are at the bottom. `head` is handy for peeking at a big data file to see its column headings.",
      "`less` shows a file one screen at a time: [[kbd:Space]] for the next page, [[kbd:B]] to go back, `/` and a word to search, [[kbd:Q]] to quit. (If your system says `less` isn’t installed, use `cat`; a short file fits on one screen anyway.)",
      {tip:"**PowerShell:** `cat harvest.txt` works. For the start and the end, use `Get-Content harvest.txt -Head 3` and `Get-Content harvest.txt -Tail 2`. For page-by-page reading, `more harvest.txt` works."},
      {h:"Your turn 2 · works on a phone (Termux) or a computer · about 5 minutes"},
      "Before each line, write what it will show. Then type it.",
      {code:['head -n 1 harvest.txt','tail -n 1 harvest.txt','head -n 4 harvest.txt'].join("\n"), lang:"sh", label:"Command line (bash, zsh, Termux)"},
      {code:['Get-Content harvest.txt -Head 1','Get-Content harvest.txt -Tail 1','Get-Content harvest.txt -Head 4'].join("\n"), lang:"sh", label:"PowerShell (Windows 10 and 11)"},
      "**Paper version:** write only your predictions. Check on the next card."
    ]},
    {h:"Counting: wc", body:[
      {h:"Check Your turn 2"},
      {table:[
        ["Command","Output"],
        ["`head -n 1`","`Mon tomatoes 3 Amara`"],
        ["`tail -n 1`","`Fri herbs 1 Sione`"],
        ["`head -n 4`","The first four lines, ending with `Wed squash 1 Priya`"]
      ]},
      "`wc` (word count) counts lines, words and bytes:",
      {code:['$ wc harvest.txt','  7  28 134 harvest.txt','$ wc -l harvest.txt','7 harvest.txt'].join("\n"), lang:"txt", label:"What you see", cap:"7 lines, 28 words, 134 bytes. A Mac pads the numbers with more spaces. With `-l`, `wc` counts lines only: with one line per record, `wc -l` counts records."},
      "Questions like “how many orders today?” or “how many rows did the export give me?” come up all the time. PowerShell has no `wc`. There, `(Get-Content harvest.txt).Count` counts the lines and prints `7`."
    ]},
    {h:"Searching: grep", body:[
      "[[grep|`grep`]] prints every line that contains a pattern. Give it the pattern first, then the file:",
      {code:['$ grep tomatoes harvest.txt','Mon tomatoes 3 Amara','Wed tomatoes 2 Dmitri'].join("\n"), lang:"txt", label:"What you see"},
      "Only two lines? Hana’s line says “Tomatoes”, and grep is **case-sensitive**: `T` and `t` are different letters to it. Flags fix that and add useful details:",
      {table:[
        ["Flag","Meaning","`grep … tomatoes harvest.txt` gives"],
        ["`-i`","Ignore case","3 lines, including Hana’s “Tomatoes”"],
        ["`-n`","Show line numbers","`1:Mon tomatoes 3 Amara` and `5:Wed tomatoes 2 Dmitri`"],
        ["`-c`","Count matching lines","`2` (with `-i` too: `3`)"],
        ["`-v`","Invert: lines that **don’t** match","With `-i`: the 4 lines about other crops"]
      ]},
      {code:['$ grep -in tomatoes harvest.txt','1:Mon tomatoes 3 Amara','3:Tue Tomatoes 4 Hana','5:Wed tomatoes 2 Dmitri'].join("\n"), lang:"txt", label:"What you see", cap:"Short flags join: `-in` is `-i` plus `-n`."},
      "If nothing matches, grep prints **nothing**, and the prompt comes back. That isn’t an error. It means no line contains that pattern. Check your spelling and capitals before you decide the file doesn’t have it.",
      {tip:"**PowerShell:** use `Select-String tomatoes harvest.txt`. It **ignores case by default**, so it finds all three lines, and it shows the file name and line number with each one, like `harvest.txt:3:Tue Tomatoes 4 Hana`. Add `-CaseSensitive` to behave like grep, `-NotMatch` for grep’s `-v`. To count, type `(Select-String beans harvest.txt).Count`."},
      {h:"Your turn 3 · works on a phone (Termux) or a computer · about 8 minutes"},
      "Before each line, write how many lines of output you expect. Then type it.",
      {code:['grep tomatoes harvest.txt','grep -i tomatoes harvest.txt','grep -c beans harvest.txt','grep -v -i tomatoes harvest.txt','grep potatoes harvest.txt'].join("\n"), lang:"sh", label:"Command line (bash, zsh, Termux)"},
      {code:['Select-String tomatoes harvest.txt -CaseSensitive','Select-String tomatoes harvest.txt','(Select-String beans harvest.txt).Count','Select-String tomatoes harvest.txt -NotMatch','Select-String potatoes harvest.txt'].join("\n"), lang:"sh", label:"PowerShell (Windows 10 and 11)"},
      "**Paper version:** write only your predictions. Check on the next card."
    ]},
    {h:"Common misconceptions", body:[
      {h:"Check Your turn 3"},
      {table:[
        ["Command","Lines of output"],
        ["`grep tomatoes`","2 (Amara’s and Dmitri’s)"],
        ["`grep -i tomatoes`","3 (Hana’s too)"],
        ["`grep -c beans`","1 line, the number `2`"],
        ["`grep -v -i tomatoes`","4 (beans, squash, beans, herbs)"],
        ["`grep potatoes`","0: nothing matched, and that’s not an error"]
      ]},
      "The name “grep” comes from an old editor command: **g**lobally search for a **r**egular **e**xpression and **p**rint. A regular expression is a pattern language for things like “any line that starts with Wed”. A plain word is the simplest pattern.",
      {list:[
        "**“grep finds words in any case.”** It’s case-sensitive. Use `-i` to ignore case. (PowerShell’s `Select-String` is the opposite.)",
        "**“No output from grep means an error.”** It means no line matched.",
        "**“`-c` counts how many times the word appears.”** It counts matching **lines**. A line with the word twice counts once.",
        "**“head and tail change the file.”** They only show part of it. The file stays the same."
      ]}
    ]}
   ],
   try:[
    {id:"t2u6-l4-x9", type:"mcq", after:1, q:"Kenji’s log file has 500 lines, and the newest entries are at the bottom. He wants to see the 20 newest. Which command does it?", options:[
      {t:"`tail -n 20 log.txt`", ok:true, why:"Right. `tail` shows the end of a file, and `-n 20` asks for 20 lines."},
      {t:"`head -n 20 log.txt`", why:"`head` shows the start of the file: the 20 oldest entries here."},
      {t:"`cat -n 20 log.txt`", why:"`cat` prints the whole file. (Its `-n` numbers the lines; it doesn’t limit them.)"},
      {t:"`wc -l log.txt`", why:"`wc -l` counts the lines. It doesn’t show any of them."}
    ]},
    {id:"t2u6-l4-x1", type:"match", after:4, q:"Match each goal with the command for `harvest.txt`.", pairs:[
      ["See the last 5 lines","`tail -n 5 harvest.txt`","`tail` shows the end of a file; `-n` says how many lines."],
      ["Count how many lines it has","`wc -l harvest.txt`","`wc -l` counts lines."],
      ["Read it page by page","`less harvest.txt`","Space for the next page, Q to quit."],
      ["See every line mentioning beans","`grep beans harvest.txt`","grep prints the matching lines."],
      ["See the first 3 lines","`head -n 3 harvest.txt`","`head` shows the start of a file."]
    ]},
    {id:"t2u6-l4-x2", type:"mcq", after:4, q:"Amara runs `grep tomatoes harvest.txt` and gets 2 lines, but she knows 3 people picked tomatoes. What’s the most likely reason?", options:[
      {t:"One line has “Tomatoes”, with a capital T", ok:true, why:"Right. Hana wrote “Tomatoes”, and grep is case-sensitive. `grep -i` ignores case and finds all 3."},
      {t:"grep only shows the first two matches it finds", why:"grep shows every matching line, however many."},
      {t:"The file is too big for grep", why:"grep handles files of millions of lines. Seven lines are nothing."},
      {t:"She needs `-n` to see all the lines", why:"`-n` adds line numbers; it doesn’t find more lines."}
    ]},
    {id:"t2u6-l4-x8", type:"number", after:4, q:"A file `visits.txt` has these four lines:\n\n`Mon Ana library`\n`Tue Ben park`\n`Wed ana pool`\n`Thu Cai library`\n\nWhat number does `grep -ic ana visits.txt` print?", answer:2, tol:0, unit:"", why:"`-i` ignores case and `-c` counts matching lines. “Ana” (Mon) and “ana” (Wed) match. So the answer is **2**.", wrongs:[
      {v:1, tol:0, why:"That’s the count without `-i`. With `-i`, the small-letter “ana” on Wednesday matches too."},
      {v:4, tol:0, why:"`-c` counts only the lines that match, not every line in the file."}
    ]}
   ],
   apply:{intro:"Ask real questions about the harvest log, and answer them with the shell.", tasks:[
     {t:"Question the harvest log (works on a phone with Termux, about 15 minutes)", how:{
       win:["In PowerShell, go to the file: `cd ~/shell-practice/garden`. (If it doesn’t exist, build it with the ten lines from the lesson.)","Who picked on Wednesday? `Select-String Wed harvest.txt -CaseSensitive`.","Which lines are not about beans? `Select-String beans harvest.txt -NotMatch`.","How many lines mention Mon? `(Select-String Mon harvest.txt).Count`.","Write your own question and answer it with `Select-String` or `Get-Content`."],
       mac:["In Terminal: `cd ~/shell-practice/garden` (build the file first if needed).","Who picked on Wednesday? `grep Wed harvest.txt`.","Which lines are not about beans? `grep -v beans harvest.txt`.","How many lines mention Mon? `grep -c Mon harvest.txt`.","Write your own question and answer it with `grep`, `head`, `tail` or `wc`."],
       chromeos:["In Terminal: `cd ~/shell-practice/garden` (build the file first if needed).","`grep Wed harvest.txt`, then `grep -v beans harvest.txt`, then `grep -c Mon harvest.txt`.","Open it page by page with `less harvest.txt`; press Q to leave.","Write your own question and answer it."],
       phone:["**Android (Termux):** `cd ~/shell-practice/garden` (build the file first if needed).","`grep Wed harvest.txt`, then `grep -v beans harvest.txt`, then `grep -c Mon harvest.txt`.","Write your own question and answer it.","**No app:** copy the seven harvest lines into your notes. Write what `grep Wed`, `grep -v beans` and `grep -c Mon` would print."]
     }, write:"Write your own question, the command that answered it, and the answer."}
   ], proof:"A `harvest.txt` file with seven lines, and three questions about it answered with `grep` (or `Select-String`), `head`, `tail` or `wc`."},
   read:[
     {book:"swc", where:"The Unix Shell → 4. Pipes and Filters (the parts on `wc`, `head` and `tail`)"},
     {book:"swc", where:"The Unix Shell → 7. Finding Things (the first part, on grep)", note:"The second part of this episode, on `find`, goes beyond this unit."}
   ]
  },
  /* ===================== LESSON 9 · Pipes (new) ===================== */
  {id:"t2u6-l10", title:"Pipes: joining commands, and sort", minutes:70,
   hook:{q:"Priya has a file `guests.txt` with 40 names in random order. She runs `sort guests.txt > guests.txt`, hoping to sort the file in place. What’s in `guests.txt` afterwards?", options:["The 40 names, sorted","The 40 names, unchanged","Nothing: the file is empty","An error message, and the file is untouched"], answer:2, reveal:"The file ends up empty. Before `sort` even starts, the shell sees `> guests.txt` and empties that file, ready to receive the output. Then `sort` reads the now-empty file and sorts nothing. No warning appears. This lesson shows how to join commands with pipes, put lines in order, and save the result safely."},
   goals:[
     "Join two commands with a pipe `|`, so one command’s output becomes the next one’s input",
     "Put lines in order with `sort`, and use `-n`, `-r` and `-k`",
     "Save a pipeline’s result with `>`, without overwriting the file you are reading",
     "Use a wildcard to count or search several files at once"
   ],
   learn:[
    {h:"One command’s output into the next", body:[
      {lead:"Each small command does one job. A pipe lets you join them into a new tool."},
      "**Time for this lesson:** about 20 minutes of reading and about 50 minutes of practice. The three **Your turn** tasks **work on a phone** with Termux, or on a computer. Work in the `garden` folder from Lesson 8.",
      "A **[[pipe]]** is written `|`, a vertical bar. On most computer keyboards it is [[kbd:Shift]] + [[kbd:\\]]. On a phone keyboard, look on the second page of symbols. A pipe joins two commands: the output of the left one becomes the input of the right one. Nothing goes to the screen in between, and no file is saved.",
      {code:['$ grep -i tomatoes harvest.txt | wc -l','3'].join("\n"), lang:"txt", label:"What you see"},
      {fig:'<svg viewBox="0 0 340 338"><defs><marker id="t2u6a3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><rect class="d-panel" x="40" y="10" width="200" height="44" rx="8" stroke-width="1.5"/><text x="140" y="30" text-anchor="middle">harvest.txt</text><text class="s" x="140" y="46" text-anchor="middle">7 lines</text><path class="d-ink" d="M140,54 L140,78" stroke-width="2" marker-end="url(#t2u6a3)"/><rect class="d-rose" x="40" y="82" width="200" height="48" rx="8" stroke-width="2"/><text x="140" y="102" text-anchor="middle">grep -i tomatoes</text><text class="s" x="140" y="120" text-anchor="middle">keeps lines that match</text><rect class="d-soft" x="128" y="130" width="24" height="44" stroke-width="1.5"/><text x="140" y="157" text-anchor="middle">|</text><text x="164" y="150">pipe</text><text class="s" x="164" y="166">3 lines flow through</text><rect class="d-gold" x="40" y="174" width="200" height="48" rx="8" stroke-width="2"/><text x="140" y="194" text-anchor="middle">wc -l</text><text class="s" x="140" y="212" text-anchor="middle">counts the lines it receives</text><path class="d-ink" d="M140,222 L140,246" stroke-width="2" marker-end="url(#t2u6a3)"/><rect class="d-sage" x="40" y="250" width="200" height="40" rx="8" stroke-width="2"/><text x="140" y="275" text-anchor="middle">3, shown on screen</text><text class="s" x="10" y="314">Replace “| wc -l” with “> tomatoes.txt”</text><text class="s" x="10" y="330">and the 3 lines go into a file instead.</text></svg>', alt:"A vertical flow. The file harvest.txt, 7 lines, feeds grep -i tomatoes, which keeps the lines that match. A short pipe section marked with a vertical bar carries 3 lines down to wc -l, which counts the lines it receives. Its result, 3, is shown on the screen. A note says that replacing the pipe and wc -l with > tomatoes.txt sends the 3 lines into a file instead.", cap:"A pipe connects two programs. Each one does one small job; together they answer a question."},
      "Read a pipeline from left to right, like a sentence: “find the lines that mention tomatoes, in any case, **then** count them.”",
      {tip:"**PowerShell** has pipes too, with the same `|`. `Select-String tomatoes harvest.txt | Measure-Object` shows `Count : 3` among a few other lines. Lesson 11 explains how PowerShell’s pipes differ."},
      {h:"Your turn 1 · works on a phone (Termux) or a computer · about 5 minutes"},
      "Before each line, write what it will print. The last one is a puzzle: `head` keeps the first three lines, then `tail` keeps the last of those.",
      {code:['grep -i tomatoes harvest.txt | wc -l','grep beans harvest.txt | wc -l','head -n 3 harvest.txt | tail -n 1'].join("\n"), lang:"sh", label:"Command line (bash, zsh, Termux)"},
      {code:['Select-String tomatoes harvest.txt | Measure-Object','Select-String beans harvest.txt | Measure-Object','Get-Content harvest.txt -Head 3 | Select-Object -Last 1'].join("\n"), lang:"sh", label:"PowerShell (Windows 10 and 11)"},
      "**Paper version:** write only your predictions. Check on the next card."
    ]},
    {h:"Putting lines in order: sort", body:[
      {h:"Check Your turn 1"},
      "The three answers are `3`, `2` and `Tue Tomatoes 4 Hana`. (In PowerShell, look for `Count : 3` and `Count : 2`.)",
      "[[sort-command|`sort`]] prints the lines of a file in order. It doesn’t change the file.",
      {code:['$ sort harvest.txt','Fri herbs 1 Sione','Mon beans 2 Kenji','Mon tomatoes 3 Amara','Thu beans 5 Mei','Tue Tomatoes 4 Hana','Wed squash 1 Priya','Wed tomatoes 2 Dmitri'].join("\n"), lang:"txt", label:"What you see", cap:"Alphabetical order, starting from the first letter of each line."},
      "Three flags change the order:",
      {list:[
        "`-n` sorts **numbers** by their size. Without it, `sort` compares text letter by letter, so `100` comes before `9` (because `1` comes before `9`).",
        "`-r` **reverses** the order: largest or last first.",
        "`-k3` sorts by the **3rd word** of each line, instead of the whole line. In the harvest log, the 3rd word is the kilograms."
      ]},
      {code:['$ sort -k3 -n harvest.txt','Fri herbs 1 Sione','Wed squash 1 Priya','Mon beans 2 Kenji','Wed tomatoes 2 Dmitri','Mon tomatoes 3 Amara','Tue Tomatoes 4 Hana','Thu beans 5 Mei'].join("\n"), lang:"txt", label:"What you see", cap:"Smallest harvest first. Where two lines have the same number, `sort` puts them in alphabetical order."},
      "`sort` is a natural partner for pipes. `grep beans harvest.txt | sort -k3 -n -r` keeps the bean lines, then sorts them by kilograms, largest first: Mei’s 5 kg, then Kenji’s 2 kg.",
      {tip:"**PowerShell:** `Get-Content harvest.txt | Sort-Object` sorts the lines alphabetically. Sorting by the 3rd word as a number takes more code there, so practice `-k` and `-n` in bash or Termux."},
      {h:"Your turn 2 · works on a phone (Termux) or a computer · about 6 minutes"},
      "Who picked the most in one day? Build the answer step by step. Before each line, write what you expect.",
      {code:['sort -k3 -n harvest.txt | head -n 1','sort -k3 -n -r harvest.txt | head -n 1','grep beans harvest.txt | sort -k3 -n -r'].join("\n"), lang:"sh", label:"Command line (bash, zsh, Termux)"},
      "**Paper version (and PowerShell):** use the sorted list above to write the three answers. Check on the next card."
    ]},
    {h:"Saving the result, and many files at once", body:[
      {h:"Check Your turn 2"},
      {code:['$ sort -k3 -n harvest.txt | head -n 1','Fri herbs 1 Sione','$ sort -k3 -n -r harvest.txt | head -n 1','Thu beans 5 Mei','$ grep beans harvest.txt | sort -k3 -n -r','Thu beans 5 Mei','Mon beans 2 Kenji'].join("\n"), lang:"txt", label:"What you see"},
      "Mei picked the most in one day: 5 kg of beans.",
      "From Lesson 5, `>` sends output into a file. It works at the end of a pipeline too: `grep -i tomatoes harvest.txt > tomatoes.txt` saves the three tomato lines, and nothing appears on the screen.",
      {warn:"Never send output into the file you are reading. In `sort harvest.txt > harvest.txt`, the shell empties `harvest.txt` **before** `sort` starts, so `sort` reads an empty file and you lose everything, as in the warm-up. Write to a **new** name: `sort harvest.txt > sorted.txt`. Check it, then rename it if you want."},
      "Wildcards from Lesson 7 work with reading commands too. With several files, `wc` adds a total, and `grep` puts the file name in front of each result:",
      {code:['$ wc -l *.txt','  7 harvest.txt','  3 tomatoes.txt',' 10 total','$ grep -c -i tomatoes *.txt','harvest.txt:3','tomatoes.txt:3'].join("\n"), lang:"txt", label:"What you see (in the garden folder)"},
      {h:"Your turn 3 · works on a phone (Termux) or a computer · about 8 minutes"},
      "Type these lines in the `garden` folder. The last four show the classic mistake on a throwaway copy. Before each `cat` or `wc`, write what you expect.",
      {code:['grep -i tomatoes harvest.txt > tomatoes.txt','cat tomatoes.txt','wc -l *.txt','cp harvest.txt test.txt','sort test.txt > test.txt','wc -l test.txt'].join("\n"), lang:"sh", label:"Command line (bash, zsh, Termux)"},
      {code:['Select-String tomatoes harvest.txt | ForEach-Object Line > tomatoes.txt','cat tomatoes.txt','Get-Content harvest.txt | Sort-Object > sorted.txt','cat sorted.txt'].join("\n"), lang:"sh", label:"PowerShell (Windows 10 and 11)", cap:"`ForEach-Object Line` keeps only the text of each matching line, without the file name and line number."},
      "**Paper version:** write what `cat tomatoes.txt`, `wc -l *.txt` and `wc -l test.txt` will show. Check on the next card."
    ]},
    {h:"Filters, and common misconceptions", body:[
      {h:"Check Your turn 3"},
      "`cat tomatoes.txt` shows the three tomato lines: Amara’s, Hana’s and Dmitri’s. `wc -l *.txt` shows `7 harvest.txt`, `3 tomatoes.txt` and `10 total`. `wc -l test.txt` shows `0 test.txt`: the copy is empty, because `>` emptied it before `sort` read it. (In PowerShell, `sorted.txt` holds the seven lines in alphabetical order.)",
      "Programs that read lines, change them and pass them on are called **filters**. `grep`, `sort`, `head`, `tail` and `wc` are all filters. Software Carpentry calls this way of joining small tools one of the shell’s most powerful features.",
      {tip:"Build pipelines one step at a time. Run `grep -i tomatoes harvest.txt` first and look at the result; then press ↑ and add `| wc -l`. If the answer surprises you, you know which step to check."},
      {list:[
        "**“A pipe saves a file somewhere.”** The lines flow straight from one program to the next. Nothing is saved unless you use `>`.",
        "**“`sort file > file` sorts it in place.”** It empties the file. Write to a new file.",
        "**“`sort` understands numbers.”** Only with `-n`. Without it, `100` comes before `9`.",
        "**“The order in a pipeline doesn’t matter.”** It does: `grep … | wc -l` counts the matches, but `wc -l … | grep …` searches a count."
      ]}
    ]}
   ],
   try:[
    {id:"t2u6-l4-x3", type:"order", after:0, q:"Put the steps of `grep -i beans harvest.txt | wc -l` in the order they happen.", items:[
      {t:"The shell reads the line and sets up a pipe between `grep` and `wc`", why:"The shell organizes everything before the programs do their work."},
      {t:"grep reads `harvest.txt`", why:"The file is grep’s argument, so grep opens it."},
      {t:"grep sends each matching line into the pipe instead of to the screen", why:"Its output goes to `wc`, not to you."},
      {t:"wc counts the lines arriving through the pipe", why:"wc reads its input from the pipe because no file was named."},
      {t:"The count appears on the screen", why:"wc is the last command, so its output comes to the terminal."}
    ]},
    {id:"t2u6-l4-x6", type:"mcq", after:0, q:"Tomás wants to know how many lines of `orders.txt` mention “refund”, in any capitalization. Which command answers it in one go?", options:[
      {t:"`grep -i refund orders.txt | wc -l`", ok:true, why:"Right. grep finds the lines, ignoring case, and the pipe hands them to `wc -l` to count. (`grep -ic refund orders.txt` gives the same number.)"},
      {t:"`grep refund orders.txt > wc -l`", why:"`>` sends output to a **file**: this creates a file named `wc` and passes `-l` to grep. Use `|` to feed another command."},
      {t:"`wc -l orders.txt | grep -i refund`", why:"The order is backwards: this counts all lines first, then searches the count (just a number and a file name) for “refund”."},
      {t:"`grep refund orders.txt | wc -l`", why:"Close, but without `-i` it misses “Refund” and “REFUND”."}
    ]},
    {id:"t2u6-l10-x1", type:"number", after:1, q:"`scores.txt` holds four lines: `12`, `9`, `100` and `30`. What is the first line printed by `sort scores.txt` (with **no** `-n`)?", answer:100, tol:0, unit:"", why:"Without `-n`, `sort` compares text character by character. `1` comes before `3` and `9`, and `100` comes before `12` because `0` comes before `2`. So the first line is **100**. With `-n`, it would be 9.", wrongs:[
      {v:9, tol:0, why:"That’s the answer with `-n`, which sorts by size. Without it, sort compares the characters, and `9` comes last."},
      {v:12, tol:0, why:"Both 12 and 100 start with 1, so look at the second character: `0` comes before `2`, so 100 is first."}
    ]},
    {id:"t2u6-l4-x5", type:"spot", after:3, q:"Tap each command that will leave a file **empty or with its old contents lost**.", ask:"loses data", mono:true, parts:[
      {t:"sort names.txt > names.txt", flag:true, why:"The shell empties `names.txt` before `sort` reads it. The result is an empty file."}, "\n", {t:"sort names.txt > sorted.txt", flag:false, why:"Safe: the output goes to a new file, and the original is untouched."}, "\n", {t:"echo \"Mei\" >> names.txt", flag:false, why:"Two arrows append: the old contents stay."}, "\n", {t:"echo \"Mei\" > names.txt", flag:true, why:"One arrow replaces the whole file with one line."}, "\n", {t:"grep -i mei names.txt | wc -l", flag:false, why:"This only reads and counts. Nothing is written."}, "\n", {t:"head -n 3 names.txt > top3.txt", flag:false, why:"Safe: it reads `names.txt` and writes a different file."}
    ]},
    {id:"t2u6-l4-x7", type:"explain", after:3, q:"Explain, step by step, what `grep -i tomatoes harvest.txt | wc -l` does, and why pipes like this are useful.", hint:"Read it left to right like a sentence. Where does grep’s output go?", model:"`grep` prints every line of `harvest.txt` that contains “tomatoes”. `-i` makes it ignore case, so a line with “Tomatoes” matches too. The pipe `|` sends grep’s output straight into the next command as its input, instead of to the screen. `wc -l` then counts those lines. So the answer is how many harvest lines mention tomatoes. Pipes let small single-purpose programs (filters such as grep, sort and wc) be combined into new tools. You can build a pipeline one step at a time, checking each part.", points:["Says grep finds lines containing the pattern", "Says `-i` ignores case", "Says the pipe passes one command’s output to the next as input", "Says `wc -l` counts the lines, giving the answer", "Says pipes let small single-purpose tools be combined"]}
   ],
   apply:{intro:"Answer questions about the harvest log with pipelines you build one step at a time.", tasks:[
     {t:"Build three pipelines (works on a phone with Termux, about 15 minutes)", how:{
       win:["In PowerShell: `cd ~/shell-practice/garden`.","How many lines mention beans? `Select-String beans harvest.txt | Measure-Object`.","Add a Saturday harvest: `echo \"Sat tomatoes 6 Ana\" >> harvest.txt`, then `Get-Content harvest.txt -Tail 2`.","Save a sorted copy: `Get-Content harvest.txt | Sort-Object > sorted.txt`, then `cat sorted.txt`.","Write your own question about the log and answer it with a pipeline."],
       mac:["In Terminal: `cd ~/shell-practice/garden`.","How many lines mention beans? `grep beans harvest.txt | wc -l`.","Add a Saturday harvest: `echo \"Sat tomatoes 6 Ana\" >> harvest.txt`, then `tail -n 2 harvest.txt`.","Who picked the most now? `sort -k3 -n -r harvest.txt | head -n 1`.","Write your own question and answer it with a pipeline."],
       chromeos:["In Terminal: `cd ~/shell-practice/garden`.","`grep beans harvest.txt | wc -l`.","`echo \"Sat tomatoes 6 Ana\" >> harvest.txt`, then `tail -n 2 harvest.txt`.","`sort -k3 -n -r harvest.txt | head -n 1`.","Write your own question and answer it with a pipeline."],
       phone:["**Android (Termux):** `cd ~/shell-practice/garden`.","`grep beans harvest.txt | wc -l`.","`echo \"Sat tomatoes 6 Ana\" >> harvest.txt`, then `tail -n 2 harvest.txt`.","`sort -k3 -n -r harvest.txt | head -n 1`.","**No app:** add Ana’s line to your notes copy of the log, and write what `sort -k3 -n -r … | head -n 1` would print now."]
     }, write:"Write your own question, the pipeline that answered it, and the answer."}
   ], proof:"Three working pipelines with their answers, including who picked the most after Ana’s Saturday harvest (Ana, 6 kg)."},
   read:[
     {book:"swc", where:"The Unix Shell → 4. Pipes and Filters (especially “Redirecting to the same file”, “Passing output to another command” and “Combining multiple commands”)"},
     {book:"missing", where:"Command-line Environment → “Streams”"}
   ]
  },
  /* ===================== LESSON 10 · Getting help and reading errors ===================== */
  {id:"t2u6-l5", title:"Getting help and reading errors", minutes:60,
   hook:{q:"Kenji types `cat notes.txt` and sees `cat: notes.txt: No such file or directory`. Which part tells him what went wrong?", options:["`cat:`","`notes.txt:`","`No such file or directory`","None of it: the message is random"], answer:2, reveal:"The last part, `No such file or directory`. Most shell errors have three parts: the program that is speaking, the thing it was working on, and what went wrong. Once you can split a message like that, it stops looking scary. This lesson shows how to read errors and where to look things up."},
   goals:[
     "Get help with `--help`, `man` and `Get-Help`, and read a usage line",
     "Split an error message into program, item and problem",
     "Know what to check first for the most common error messages"
   ],
   learn:[
    {h:"Nobody remembers it all: --help", body:[
      {lead:"Experienced people look things up all the time. The skill is knowing where to look and how to read what you find."},
      "**Time for this lesson:** about 20 minutes of reading and about 40 minutes of practice. Your turn 1 and 3 **work on a phone** with Termux, or on a computer. Your turn 2 has a version for each.",
      "Most commands on Linux, ChromeOS and Termux print a short summary of their flags when you add `--help`:",
      {code:['$ wc --help','Usage: wc [OPTION]... [FILE]...','  or:  wc [OPTION]... --files0-from=F','Print newline, word, and byte counts for each FILE, and a total line if','more than one FILE is specified.  …'].join("\n"), lang:"txt", label:"What you see (Linux, ChromeOS, Termux)", cap:"A list of flags follows. If it scrolls past, use a pipe from Lesson 9: `wc --help | less`."},
      "The first line is the **usage line**, a short grammar for the command:",
      {list:[
        "Words in CAPITALS are things you fill in: `FILE` means “put a file name here”.",
        "**Square brackets** `[ ]` mean optional.",
        "**Three dots** `...` mean “you can give more than one”."
      ]},
      "So `wc [OPTION]... [FILE]...` says: `wc`, then any number of options, then any number of files, all optional.",
      {list:[
        "**Mac:** many of the Mac’s commands come from a different family (BSD), and some don’t understand `--help`. You get an error or a one-line usage message instead. Use `man` (next card).",
        "**PowerShell:** use `Get-Help` with a command’s name, for example `Get-Help Get-Content`. The first time, PowerShell may say its full help isn’t installed and suggest `Update-Help`. The same help pages are on Microsoft’s website."
      ]},
      {h:"Your turn 1 · works on a phone (Termux) or a computer · about 5 minutes"},
      {ol:[
        "Type `wc --help`. Find the line for `-w`. What does it print?",
        "Find the line for `-l` too.",
        "**Mac:** type `man wc` instead, and press Q to leave. **Windows:** type `Get-Help Measure-Object`, and find which parameter counts words.",
        "**Paper version:** use the usage line above. Write in your own words what `wc [OPTION]... [FILE]...` allows. Check on the next card."
      ]}
    ]},
    {h:"The manual: man", body:[
      {h:"Check Your turn 1"},
      "In `wc --help`, the line `-w, --words` says “print the word counts”, and `-l, --lines` says “print the newline counts”: one per line. In PowerShell, `Measure-Object` has a `-Word` parameter. The usage line allows `wc` alone, `wc` with flags, `wc` with files, or both.",
      "On Mac, Linux and ChromeOS, `man` opens a command’s **[[man-page|manual page]]**, its full reference:",
      {code:['man ls','man grep'].join("\n"), lang:"sh", label:"Command line", cap:"The page opens in a viewer that works like `less`: Space for the next page, `/` to search, Q to quit."},
      "Manual pages follow the same layout: **NAME** (one line on what it does), **SYNOPSIS** (the usage line), **DESCRIPTION** (each flag explained), and often **EXAMPLES** near the end. To find a flag, type `/` and then, say, `-c`.",
      {list:[
        "Commands that are part of the shell itself, such as `cd`, may have no page of their own. In bash, `help cd` explains them.",
        "Some small systems leave the manual out to save space, and Termux doesn’t include `man` at first. Then use `--help`, or the manuals on the web: the GNU manuals at gnu.org for Linux tools, and learn.microsoft.com for PowerShell.",
        "The community **tldr pages** (“too long; didn’t read”) give a few common examples per command, in plain words. You can read them on the project’s website."
      ]},
      {h:"Your turn 2 · about 5 minutes"},
      {ol:[
        "**Mac, Linux or Chromebook (needs a computer):** type `man grep`. Type `/-c` and press Enter. Read what `-c` does. Press Q.",
        "**Termux or Windows (works on a phone):** in your browser, search for “GNU grep manual” and open the page on gnu.org. Find what `-c` (also written `--count`) does.",
        "**Paper version:** write what you think `-c` does, from Lesson 8. Check on the next card."
      ]}
    ]},
    {h:"Reading error messages", body:[
      {h:"Check Your turn 2"},
      "`-c` (`--count`) prints a **count of matching lines** instead of the lines themselves, as you saw with `grep -c beans` in Lesson 8.",
      "Shell errors are short and follow a pattern. Read them in parts:",
      {fig:'<svg viewBox="0 0 340 272"><text x="10" y="20">cat: notes.txt: No such file or directory</text><rect class="d-rose" x="10" y="36" width="320" height="56" rx="8" stroke-width="1.5"/><text x="22" y="58">cat:</text><text class="s" x="22" y="78">Who is speaking: the program with the problem</text><rect class="d-gold" x="10" y="102" width="320" height="56" rx="8" stroke-width="1.5"/><text x="22" y="124">notes.txt:</text><text class="s" x="22" y="144">What it was working on when it failed</text><rect class="d-sage" x="10" y="168" width="320" height="56" rx="8" stroke-width="1.5"/><text x="22" y="190">No such file or directory</text><text class="s" x="22" y="210">What went wrong</text><text class="s" x="10" y="248">So check the name (ls, Tab) and the place (pwd).</text><text class="s" x="10" y="264">Nothing was changed: the command stopped.</text></svg>', alt:"The error message cat: notes.txt: No such file or directory, split into three parts. First, cat: who is speaking, the program that hit the problem. Second, notes.txt: what it was working on when it failed. Third, No such file or directory: what went wrong. A note says to check the name with ls or Tab, and the place with pwd; nothing was changed because the command stopped.", cap:"Most shell errors read as: program, then the thing it was working on, then the problem."},
      {table:[
        ["Message","Usually means","Check first"],
        ["`command not found`","No program by that name: a typo, or it isn’t installed","Spelling. Then whether the tool needs installing"],
        ["`No such file or directory`","The name or path doesn’t exist from where you are","`pwd`, `ls`, capitals, spaces; use Tab"],
        ["`Permission denied`","Your account isn’t allowed to do that here","Are you in the right place? Should you change this at all?"],
        ["`Not a directory` / `Is a directory`","A file where a folder was expected, or the other way round","`ls -l` (`d` means folder)"],
        ["`File exists` / `Directory not empty`","A safety refusal from `mkdir` or `rmdir`","Usually good news: nothing was replaced"],
        ["`invalid option` / `missing operand`","A flag the command doesn’t know, or a missing name","`--help` or `man` for the right form"]
      ]},
      "`Permission denied` often appears when you try to change something that belongs to the system or to another account, such as `touch /etc/test`. That protection is usually right. Lesson 11 explains why adding `sudo` is rarely the answer.",
      "`command not found` right after you installed a tool usually means the shell doesn’t know where to look for it yet. Close the terminal and open a new one. If that doesn’t help, check the tool’s install guide.",
      {tip:"In PowerShell, errors appear in red and are longer. They have the same parts: what you ran, the item (often after “Cannot find path”), and the reason."},
      {h:"Your turn 3 · works on a phone (Termux) or a computer · about 8 minutes"},
      "In your `shell-practice` folder, make four errors on purpose. For each one, write the three parts: program, item, problem.",
      {code:['cd ~/shell-practice','cat missing.txt','cd notes.txt','gerp hello','ls -z'].join("\n"), lang:"sh", label:"Command line (bash, zsh, Termux)", cap:"`notes.txt` is the file from Lesson 5. If you deleted it, make it again with `touch notes.txt`."},
      "**Windows:** type the same lines in PowerShell. Your messages will be longer; find the same three parts. **Paper version:** write the messages you expect. Check on the next card."
    ]},
    {h:"Common misconceptions", body:[
      {h:"Check Your turn 3"},
      {code:['$ cat missing.txt','cat: missing.txt: No such file or directory','$ cd notes.txt','bash: cd: notes.txt: Not a directory','$ gerp hello','bash: gerp: command not found','$ ls -z','ls: invalid option -- \'z\'','Try \'ls --help\' for more information.'].join("\n"), lang:"txt", label:"What you see (bash)", cap:"In the second and third messages, `bash` speaks first, because the shell itself found the problem. Termux words the `gerp` message differently and may list similar command names. A Mac words some messages differently."},
      "Then type `ls`: nothing changed. Each command stopped at the error.",
      {list:[
        "**“An error means I broke something.”** Almost always, the command stopped before doing anything.",
        "**“I should memorize every flag.”** Nobody does. Knowing how to look things up is the skill.",
        "**“The capitals in a usage line must be typed in capitals.”** They mark places to fill in, such as `FILE`.",
        "**“`Permission denied` means I need more power.”** First ask why you were stopped. Often you are in the wrong folder."
      ]}
    ]}
   ],
   try:[
    {id:"t2u6-l5-x1", type:"mcq", after:0, q:"A simplified usage line for `cp` reads `cp [OPTION]... SOURCE DEST`. What does it tell you?", options:[
      {t:"Options are optional, but SOURCE and DEST aren’t", ok:true, why:"Right. Square brackets mean optional, three dots mean “more than one allowed”, and capitalized words without brackets are things you must fill in, in that order."},
      {t:"You must give exactly one option", why:"The square brackets mean options are optional, and the dots allow several."},
      {t:"The destination comes first, then the source", why:"The usage line shows the order: SOURCE, then DEST. From, then to."},
      {t:"Words in capitals must be typed in capitals", why:"Capitals mark placeholders: replace SOURCE with your file’s name."}
    ]},
    {id:"t2u6-l5-x9", type:"mcq", after:1, q:"On her Mac, Hana types `ls --help` and gets an error instead of a list of flags. What’s the best next step?", options:[
      {t:"Type `man ls`", ok:true, why:"Right. Many Mac commands come from the BSD family and don’t understand `--help`. The manual page describes the Mac’s own version."},
      {t:"Reinstall macOS", why:"Nothing is broken. The Mac’s `ls` simply doesn’t use `--help`."},
      {t:"Type `sudo ls --help`", why:"`sudo` gives a command more power; it doesn’t make it understand a flag it doesn’t know."},
      {t:"Give up: Macs have no help for commands", why:"`man` works on every Mac."}
    ]},
    {id:"t2u6-l5-x8", type:"spot", after:3, q:"In this error message, tap the part that says **what went wrong**.", ask:"what went wrong", mono:true, parts:[
      {t:"touch:", flag:false, why:"That’s the program speaking: `touch`."}, " ", {t:"cannot touch", flag:false, why:"This says what `touch` failed to do, not why it failed."}, " ", {t:"'report/notes.txt':", flag:false, why:"That’s the item it was working on."}, " ", {t:"No such file or directory", flag:true, why:"Right: this is the reason. There is no folder called `report` here, so `touch` can’t make a file inside it. Check with `ls`, or make the folder first with `mkdir report`."}
    ]},
    {id:"t2u6-l5-x2", type:"match", after:3, q:"Match each error message with the most likely cause.", pairs:[
      ["`bash: gerp: command not found`","A typo in the program’s name","There’s no program called gerp; the user meant grep."],
      ["`cat: Notes.txt: No such file or directory`","The file is really called `notes.txt`, with a small n","Names are case-sensitive on Linux; check with `ls` or Tab."],
      ["`touch: cannot touch '/etc/test': Permission denied`","Trying to create a file in a system folder as an ordinary user","`/etc` belongs to the system; the protection is working."],
      ["`rmdir: failed to remove 'photos': Directory not empty`","The folder still has files in it","`rmdir` only removes empty folders: a safety refusal."],
      ["`cd: notes.txt: Not a directory`","Trying to `cd` into a file","You can only change into folders."]
    ]}
   ],
   apply:{intro:"Practice finding help and reading errors on your own device.", tasks:[
     {t:"Get help three ways (works on a phone with Termux, about 10 minutes)", how:{
       win:["In PowerShell, type `Get-Help Get-ChildItem`. If it offers to update help, you can say no and read the summary, or use the online version.","Try `Get-Help Remove-Item -Examples` and read one example.","Type `Get-Alias ls` to see which real command `ls` runs."],
       mac:["Type `man ls` and find the `-a` flag (type `/-a` and press Return; Q to quit).","Type `man grep` and find what `-v` does.","Try `ls --help`, and notice how the Mac version responds."],
       chromeos:["Type `ls --help | less` and find `-a` (type `/-a`, then Q to quit).","Type `grep --help` and find what `-v` does.","Try `man ls`. If it says there’s no manual entry, that’s the “small system” case from the lesson: use `--help`."],
       phone:["**Android (Termux):** type `ls --help | less` and find `-a` (type `/-a`, then Q to quit).","Type `grep --help` and find what `-v` does.","**No app:** search the web for “GNU grep manual” and “PowerShell Select-String”. Open the official pages (gnu.org and learn.microsoft.com), and find what `-v` and `-NotMatch` do."]
     }, write:"What does grep’s `-v` do? Where did you find it?"}
   ], proof:"Notes showing a flag you looked up and where you found it, and one error message split into its three parts."},
   read:[
     {book:"swc", where:"The Unix Shell → 2. Navigating Files and Directories (“Getting help”, “Help for built-in commands”, “Unsupported command-line options” and “Manual pages on the web”); and 1. Introducing the Shell (“Command not found”)"},
     {book:"missing", where:"Course Overview + Introduction to the Shell → “Navigating in the shell” (on `man`, `--help` and `tldr`)"}
   ]
  },
  /* ===================== LESSON 11 · Staying safe (new) ===================== */
  {id:"t2u6-l11", title:"Staying safe: sudo and copied commands", minutes:65,
   hook:{q:"A forum reply says: “Getting ‘Permission denied’? Just put `sudo` in front of the command.” What does adding `sudo` do?", options:["Fixes a spelling mistake in the command","Runs the command with administrator (root) power, past the protection that just stopped it","Makes the command run faster","Asks the file’s owner for permission over the network"], answer:1, reveal:"`sudo` runs the command as the all-powerful administrator account, called root. “Permission denied” is often a protection doing its job, and `sudo` switches that protection off for one command, mistakes included. Sometimes that’s right; often it isn’t. This lesson shows how to judge a command before you run it, and how bash and PowerShell compare."},
   goals:[
     "Explain what `sudo` and “Run as administrator” do, and why to be careful with them",
     "Judge a command copied from a website or an AI tool before running it, and recognize red flags",
     "Preview a risky command safely with `echo` or `-WhatIf`",
     "Translate everyday commands between bash and PowerShell"
   ],
   learn:[
    {h:"sudo and administrator power", body:[
      {lead:"Your everyday account is protected from changing the system. That protection is a feature, not a problem."},
      "**Time for this lesson:** about 25 minutes of reading and about 40 minutes of practice. All three **Your turn** tasks **work on a phone**: one in Termux or on a computer, two on paper.",
      "Mac and Linux systems have one all-powerful account, **root**, which can change anything, including the files that keep the system running. Your everyday account can’t. That protects the system from accidents and from harmful programs you might run.",
      "**[[sudo]]** (“superuser do”) runs **one** command as root. It asks for **your** password. On most systems, **nothing appears** as you type the password, not even dots; a few newer ones show a `*` for each key. Either way, that’s normal: type it and press Enter.",
      {code:['$ sudo apt update','[sudo] password for amara:'].join("\n"), lang:"txt", label:"What you see (Linux)", cap:"An example where `sudo` is needed: updating the system’s list of software. You don’t need to run this now. Termux has no `sudo`: it runs without root on purpose."},
      "On **Windows**, the same power is called **[[administrator]]** rights. You get it by choosing **Run as administrator** (or **Terminal (Admin)**), which shows a User Account Control question first. Windows 11 version 24H2 and later also has an optional `sudo` command. It stays off until someone turns on **Settings → System → Advanced → Enable sudo**. Windows 10 doesn’t have it.",
      {h:"Why to be careful"},
      {list:[
        "**It removes the safety net.** A typo in an ordinary `rm` can only delete your own files. The same typo with `sudo` can delete the system’s.",
        "**“Permission denied” is information, not an obstacle.** Ask why you were stopped. Often you are in the wrong folder, or the file belongs to the system for a good reason.",
        "**Whatever runs, runs with full power.** If the command, or a script it downloads, is harmful, `sudo` hands it the whole computer.",
        "**Mistakes stay around.** Files created with `sudo` belong to root, so later your normal account gets `Permission denied` on them."
      ]},
      {key:"Use `sudo` or administrator rights only when you know exactly what the command does, and why it needs that power. Nothing in this unit’s practice needs it."},
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "On paper or in your notes, take this command apart before anyone runs it. Then compare with the next card.",
      {ex:"sudo rm -rf /var/log/old-app\n\na) Which program finally runs?\nb) What do -r and -f mean?\nc) What will it change, and where?\nd) Why is sudo there, and what is the risk?", label:"Read before you run", mono:true}
    ]},
    {h:"Commands from websites and AI tools", body:[
      {h:"Answers to Your turn 1"},
      {table:[
        ["Question","Answer"],
        ["a)","`rm`, run as root because of `sudo`"],
        ["b)","`-r`: the folder and everything inside it. `-f`: force, no questions"],
        ["c)","It deletes the folder `/var/log/old-app` and all its contents, in a system folder"],
        ["d)","Ordinary accounts can’t change `/var`. With `sudo`, one typo in the path could delete system files, with no undo"]
      ]},
      "Much of what you’ll run will be copied from a tutorial, a forum or an AI assistant. That’s normal; professionals do it all the time. They also read before they run. Before you paste a command, ask:",
      {ol:[
        "**Do I know what each word does?** Look up any command or flag you don’t know with `--help`, `man` or a trusted page.",
        "**What will it change, and where?** Look for `rm`, `mv`, `>`, `sudo` and wildcards, and check which folder it acts on.",
        "**Is the source trustworthy and current?** Official documentation first. Forum answers can be old or written for another system.",
        "**Does it match my system?** bash and PowerShell commands differ, and Mac flags sometimes differ from Linux ones.",
        "**Can I try it safely first?** Use a practice folder, `echo` or `ls` to preview wildcards, `-i`, or PowerShell’s `-WhatIf`."
      ]},
      {h:"Red flags"},
      {table:[
        ["Pattern","Why to stop and check"],
        ["`curl … | sh`, `wget … | bash`, or PowerShell `irm … | iex`","Downloads a script and runs it at once, without you ever seeing it. Download it, read it, then decide."],
        ["`sudo`, Run as administrator","Full power for whatever follows"],
        ["`rm -rf`, `Remove-Item -Recurse -Force`","Deletes folders with no questions"],
        ["Long scrambled text, such as `-enc` followed by letters, or `base64 -d`","Hides what will really run"],
        ["`chmod -R 777`","Lets every account change the files; rarely the right fix"],
        ["A web page asking you to open a terminal or the Run box and paste something to “prove you’re human” or “fix an error”","A scam. Real websites don’t ask this. Close the page."]
      ]},
      {warn:"**Paste with care.** If the text you copy ends with a new line, many terminals run it the moment you paste it. Paste, then read the whole line before you press Enter. Never paste passwords, access keys or other secrets into a command, a forum post or an AI chat: commands are saved in your history too."},
      "A **script** is a file full of commands, and it runs with all your permissions, so running a script someone sent you is the same decision, only bigger. On Windows, PowerShell’s **execution policy** may refuse to run script files. Microsoft says clearly that it isn’t a security boundary: it helps prevent accidents, but it is no reason to trust a script.",
      "**AI tools** are good at suggesting and explaining commands, and Missing Semester has a whole section on using them in the shell. They can also be confidently wrong. They may invent flags, mix up Mac, Linux and PowerShell, or suggest software packages that don’t exist. Attackers sometimes publish harmful packages under such made-up names (Unit 11 covers this). Ask the tool to explain each part, check unfamiliar pieces against `--help` or official documentation, and test in a practice folder.",
      {h:"Your turn 2 · works on a phone (Termux) or a computer · about 5 minutes"},
      "An AI tool suggests `rm -rf build/ *` to “clean the build folder”. Don’t run it. Preview it with `echo` in your practice folder instead, and look at what `rm` would receive.",
      {code:['cd ~/shell-practice','mkdir build','echo rm -rf build/ *'].join("\n"), lang:"sh", label:"Command line (bash, zsh, Termux)", cap:"Only `echo` runs. Nothing is deleted."},
      {code:['cd ~/shell-practice','mkdir build','ls *'].join("\n"), lang:"sh", label:"PowerShell (Windows 10 and 11)", cap:"PowerShell’s `echo` doesn’t expand `*`, so `ls *` shows what `*` would match."},
      "**Paper version:** write what you think `echo` prints, and why it matters. Check on the next card."
    ]},
    {h:"PowerShell and bash side by side", body:[
      {h:"Check Your turn 2"},
      "`echo` prints `rm -rf build/` followed by **every name in your practice folder**, such as `b.txt build drafts drafts-backup drafts-copy garden …`. The space before `*` made it a separate word, so `*` matches everything here. The command would have deleted far more than the build folder. (In PowerShell, `ls *` lists the same names.) The safe version is `rm -rf build/*`, with no space, or just `rm -r build`. Remove your test folder with `rmdir build`.",
      "PowerShell borrows familiar names, but the commands behind them are its own, so flags often differ. Here are this unit’s everyday jobs in both:",
      {table:[
        ["Job","bash or zsh","PowerShell"],
        ["Where am I?","`pwd`","`pwd` (Get-Location)"],
        ["List, with hidden items","`ls -la`","`ls -Force` (Get-ChildItem)"],
        ["Change folder","`cd ..`","`cd ..` (Set-Location)"],
        ["New folder","`mkdir drafts`","`mkdir drafts`"],
        ["New empty file","`touch a.txt`","`New-Item a.txt -ItemType File`"],
        ["Copy a folder","`cp -r a b`","`cp a b -Recurse` (Copy-Item)"],
        ["Move or rename","`mv a b`","`mv a b` (Move-Item) or `Rename-Item`"],
        ["Delete, asking first","`rm -i a.txt`","`Remove-Item a.txt -Confirm`"],
        ["Show a file","`cat a.txt`","`cat a.txt` (Get-Content)"],
        ["First 5 lines","`head -n 5 a.txt`","`Get-Content a.txt -Head 5`"],
        ["Search, ignoring case","`grep -i word a.txt`","`Select-String word a.txt`"],
        ["Count lines","`wc -l a.txt`","`(Get-Content a.txt).Count`"],
        ["Help","`man ls`, `ls --help`","`Get-Help Get-ChildItem`"]
      ]},
      "Four differences matter beyond the names:",
      {list:[
        "**`echo`.** PowerShell’s `echo` prints each word on its own line, and it doesn’t expand wildcards.",
        "**Objects, not text.** In bash, a pipe passes lines of text. In PowerShell it passes **objects** with named parts, such as a file’s `Name` and `Length`, so you can write `ls | Sort-Object Length` without picking text apart.",
        "**Capitals.** PowerShell ignores capitals in command names, flags and (by default) in `Select-String` searches. bash, zsh and `grep` don’t.",
        "**Some short names are Windows-only.** PowerShell can also run on Mac and Linux. There, names like `ls`, `cp`, `rm` and `cat` run the system’s own tools instead, so the same line can behave differently."
      ]},
      "Microsoft recommends using full names (`Get-ChildItem`, not `ls`) in scripts, and keeping the short names for typing at the prompt.",
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "On paper or in your notes, translate each bash command into PowerShell, using the table. Then compare with the next card.",
      {ex:"a) ls -a\nb) cp -r photos photos-backup\nc) tail -n 3 log.txt\nd) wc -l list.txt", label:"bash → PowerShell", mono:true}
    ]},
    {h:"Common misconceptions", body:[
      {h:"Answers to Your turn 3"},
      {table:[
        ["bash","PowerShell"],
        ["a) `ls -a`","`ls -Force`"],
        ["b) `cp -r photos photos-backup`","`cp photos photos-backup -Recurse`"],
        ["c) `tail -n 3 log.txt`","`Get-Content log.txt -Tail 3`"],
        ["d) `wc -l list.txt`","`(Get-Content list.txt).Count`"]
      ]},
      {list:[
        "**“`sudo` fixes Permission denied.”** It overrides the protection. First find out why you were stopped.",
        "**“A command on a big website or from an AI tool must be safe.”** It may be old, meant for another system, or wrong. Read every part before you run it.",
        "**“PowerShell understands all bash commands.”** Only some names are shared, and the flags behind them differ.",
        "**“Execution policy keeps me safe from bad scripts.”** Microsoft says it isn’t a security boundary. Judge the script yourself."
      ]}
    ]}
   ],
   try:[
    {id:"t2u6-l5-x3", type:"mcq", after:0, q:"Sione runs `mkdir /opt/garden` and gets `Permission denied`. A friend says “just use `sudo mkdir /opt/garden`”. What’s the best response?", options:[
      {t:"First ask whether it really needs a system folder", ok:true, why:"Right. `/opt` is a system folder, and the error is a protection. If the folder doesn’t need to be there, `mkdir ~/garden` in the home folder needs no special power. Use `sudo` only when you know the system location is really needed."},
      {t:"Always add sudo when you see Permission denied", why:"That turns off a protection without knowing why it was there, and files made with `sudo` then belong to root."},
      {t:"Run the same command again and again until it works", why:"The answer won’t change: the account still lacks permission."},
      {t:"Restart the computer to reset permissions", why:"Permissions are settings on files and folders, not a temporary glitch."}
    ]},
    {id:"t2u6-l5-x7", type:"explain", after:0, q:"A command fails with “Permission denied”, and a forum reply says “just put sudo in front”. Explain why you should stop and think first.", hint:"What is “Permission denied” protecting? What power does sudo give a command?", model:"“Permission denied” appears when you try to change something that belongs to the system or another account. It is the safety net working, so it is information, not an obstacle. First ask why you were stopped. `sudo` runs the command as root, which can change anything. A typo could damage the system as well as your own files. Anything harmful in the command, or in a script it downloads, runs with full power. Files created with sudo also belong to root and cause problems later. Use it only when you know exactly what the command does and why it needs that power.", points:["Says “Permission denied” protects system or other users’ files", "Says sudo runs the command with full (root) power", "Gives a risk: typos, harmful code, or root-owned files", "Says to use it only when you understand the command and why it needs it"]},
    {id:"t2u6-l5-x4", type:"sort", after:1, q:"Sort these copied commands: fine to run in a practice folder after reading, or stop and investigate first?", buckets:["Fine after reading","Stop and investigate"], items:[
      {t:"`ls -la`", b:0, why:"Only lists files. It changes nothing."},
      {t:"`curl -fsSL https://example.com/setup.sh | sudo bash`", b:1, why:"Downloads a script and runs it at once as root, unseen. Download it, read it, and check it’s from the official source first."},
      {t:"`grep -in error log.txt | wc -l`", b:0, why:"Reads and counts. Nothing is written."},
      {t:"`sudo rm -rf /var/lib/something`", b:1, why:"Deletes a system folder with full power and no questions."},
      {t:"`mkdir -p notes/2026`", b:0, why:"Creates folders, and refuses to replace anything."},
      {t:"`powershell -enc SQBFAFgA…`", b:1, why:"`-enc` runs an encoded command, so you can’t see what it does. A common way to hide harmful code."}
    ]},
    {id:"t2u6-l5-x5", type:"mcq", after:3, q:"An AI assistant gives Lucía this for her Windows laptop: `ls -la ~/Documents | grep -i invoice`. She’s using PowerShell. What should she expect?", options:[
      {t:"It probably won’t work as written: PowerShell’s `ls` uses different flags and Windows has no `grep`. She should ask for a PowerShell version and check it", ok:true, why:"Right. AI tools sometimes mix up shells. In PowerShell this would be something like `Get-ChildItem ~/Documents -Force | Where-Object Name -like \"*invoice*\"`. Checking which shell a command is written for is part of reading before running."},
      {t:"It will work, because PowerShell understands all bash commands", why:"Only some names are shared, and the flags behind them differ. `grep` isn’t built into Windows."},
      {t:"It will delete her invoices", why:"Nothing here deletes anything; it lists and filters. The problem is that it’s for a different shell."},
      {t:"AI suggestions are always correct, so the laptop must be faulty", why:"AI tools can be confidently wrong, especially about which system a command is for. Always check."}
    ]},
    {id:"t2u6-l5-x6", type:"match", after:3, q:"Match each bash command with its PowerShell equivalent.", pairs:[
      ["`touch notes.txt`","`New-Item notes.txt -ItemType File`","PowerShell has no `touch`; `New-Item` creates the file."],
      ["`grep -i seeds list.txt`","`Select-String seeds list.txt`","Select-String ignores case by default, so it matches `grep -i`."],
      ["`head -n 5 list.txt`","`Get-Content list.txt -Head 5`","`-Head` (also called `-TotalCount`) limits the lines."],
      ["`rm -i old.txt`","`Remove-Item old.txt -Confirm`","Both ask before deleting."],
      ["`man ls`","`Get-Help Get-ChildItem`","PowerShell’s help is per command; `ls` is a short name for Get-ChildItem."]
    ]}
   ],
   apply:{intro:"Judge some commands you might meet online, and check one AI explanation against the real help.", tasks:[
     {t:"Judge before you run (works on a phone, about 15 minutes)", how:[
       "Look at these without running them: `curl -fsSL https://example.com/install.sh | bash`, `rm -rf ~/shell-practice/*`, `grep -c beans harvest.txt`.",
       "For each one, write what it would do, what it would change, and whether you’d run it now.",
       "Ask an AI assistant to explain `sort -k3 -n -r harvest.txt | head -n 1` word by word. Then check one of its claims with `sort --help` (Termux, Linux, ChromeOS), `man sort` (Mac), or the GNU manual on the web.",
       "On a computer or in Termux, preview the second command safely: `echo rm -rf ~/shell-practice/*`. Read the list of names it would delete. Don’t run it without `echo`."
     ], write:"Which command would you not run, and what would you do instead? Did the AI’s explanation match the help?"}
   ], proof:"Your verdicts on the three commands, an `echo` preview of a deleting command, and one AI claim you checked against `--help`, `man` or a manual."},
   read:[
     {book:"swc", where:"The Unix Shell → 3. Working With Files and Directories (“Using rm Safely”)"},
     {book:"missing", where:"Command-line Environment → “AI in the Shell”"}
   ]
  }
  ],
  checkpoint:["t2u6-q02","t2u6-q06","t2u6-q13","t2u6-q12","t2u6-q31","t2u6-q26","t2u6-q24","t2u6-q32","t2u6-q30","t2u6-q39","t2u6-q42","t2u6-q44"],
  cpBank:[
    {id:"t2u6-cp01", lesson:"t2u6-l1", level:1, q:"On Windows 11, Ana opens the Terminal app, and a PowerShell prompt appears inside it. Which of the two is the shell?", options:[{t:"Windows Terminal, because it’s the app she opened", why:"The terminal is the window. Different shells, such as PowerShell or bash, can run inside it."}, {t:"PowerShell, the program that reads and runs each line", ok:true, why:"The shell interprets what you type. The terminal is the window app that shows the text and passes your typing on."}, {t:"Both, because the two words mean the same thing", why:"People use the words loosely, but they’re different: the terminal is the window, the shell is the program inside it."}, {t:"Neither: the shell is the line where she types", why:"That line is the command line. The shell is the program that reads it and runs commands."}]},
    {id:"t2u6-cp02", lesson:"t2u6-l6", level:2, q:"Kemi types `ls-l` and sees `command not found`. What’s wrong?", options:[{t:"The shell looks for a program named `ls-l`", ok:true, why:"Spaces separate a command from its flags. `command not found` means there is no program with that exact name."}, {t:"`ls` isn’t installed on her computer", why:"`ls` is a basic command that’s always there. The missing space created a different name."}, {t:"She needs `sudo` before she can list files", why:"Listing her own files needs no extra power. The message is about the name, not permission."}, {t:"`-l` isn’t a real flag for the `ls` command", why:"`-l` is a real flag. Without the space, the shell never even reaches `ls`."}]},
    {id:"t2u6-cp03", lesson:"t2u6-l7", level:1, q:"Juma has wandered deep into his folders. Which command takes him straight back to his home folder?", options:[{t:"`cd /`", why:"`/` is the top of the whole file system, not your home folder."}, {t:"`cd ..`", why:"`..` goes up only one folder. From deep inside, that isn’t home yet."}, {t:"`pwd`", why:"`pwd` tells you where you are. It doesn’t move you anywhere."}, {t:"`cd ~`", ok:true, why:"`~` means your home folder, so `cd ~` takes you home from anywhere. In bash and zsh, `cd` on its own does too."}]},
    {id:"t2u6-cp04", lesson:"t2u6-l7", level:2, q:"Sam is in `/home/sam/Documents/cv`. He runs `cd ../../Pictures`, then `cd ../Music`. What does `pwd` print now?", options:[{t:"`/home/sam/Pictures/Music`", why:"The second `..` first climbs out of `Pictures`, so `Music` is looked for beside it, not inside it."}, {t:"`/home/Music`", why:"That climbs one level too many. From `/home/sam/Pictures`, one `..` reaches `/home/sam`."}, {t:"`/home/sam/Music`", ok:true, why:"`../..` from `cv` reaches `/home/sam`, then he goes into `Pictures`. From there, `..` goes back to `/home/sam` and then into `Music`."}, {t:"`/home/sam/Documents/Music`", why:"The first command already left `Documents`: two `..` from `cv` reach `/home/sam`."}]},
    {id:"t2u6-cp05", lesson:"t2u6-l9", level:3, q:"A folder contains `notes.txt`, `plan.txt` and a hidden file called `.settings`. In bash, what does `echo rm *` print?", options:[{t:"`rm notes.txt plan.txt .settings`", why:"Hidden names are skipped by `*` unless the pattern itself starts with a dot."}, {t:"`rm notes.txt plan.txt`", ok:true, why:"The shell expands `*` into names before the command runs, and in bash and zsh wildcards skip names that start with a dot."}, {t:"`rm *`", why:"The shell replaces the pattern with the matching names before `echo` runs, so you see the list."}, {t:"Nothing, and the three files are deleted", why:"`echo` only prints the line it receives. Nothing is deleted, which is why this is a safe dry run."}]},
    {id:"t2u6-cp06", lesson:"t2u6-l9", level:2, q:"A folder holds `1.csv`, `2.csv`, `10.csv` and `notes.csv`. Which files does `ls ?.csv` list?", options:[{t:"All four files", why:"That would be `*.csv`. `?` matches exactly one character."}, {t:"`1.csv`, `2.csv` and `10.csv`", why:"`10` is two characters, so a single `?` can’t match it."}, {t:"Only a file literally named `?.csv`", why:"In the shell, `?` is a wildcard. It is expanded into matching names before `ls` runs."}, {t:"`1.csv` and `2.csv`", ok:true, why:"`?` matches exactly one character, so only names with a single character before `.csv` match."}]},
    {id:"t2u6-cp07", lesson:"t2u6-l8", level:2, q:"Lior runs `mv budget.csv receipts` to put the file in a folder. No error appears. Now `ls -l` shows `receipts` as a file, with no `d`, and no `budget.csv`. What happened?", options:[{t:"There was no `receipts` folder here, so `mv` renamed the file", ok:true, why:"If the destination isn’t an existing folder, `mv` treats it as a new name. His data is safe in `receipts`; `mv receipts budget.csv` puts the name back."}, {t:"`mv` deleted his file and made an empty file called `receipts`", why:"`mv` never empties a file. The same contents are still there, now under the name `receipts`."}, {t:"The file moved into the folder, and `ls -l` hides what’s inside", why:"A folder would show a `d` at the start of its `ls -l` line. Here `receipts` is a plain file: his renamed CSV."}, {t:"`mv` copied the file, and the original is now a hidden file", why:"Hidden names start with a dot, and `mv` never hides files. `mv` moves or renames; it doesn’t copy."}]},
    {id:"t2u6-cp08", lesson:"t2u6-l9", level:3, q:"Rosa runs `rmdir old-photos` and gets `rmdir: failed to remove 'old-photos': Directory not empty`. What’s the best next step?", options:[{t:"Run `sudo rmdir old-photos` so it has the power to remove it", why:"This isn’t a permission problem. `rmdir` removes only empty folders, with or without `sudo`."}, {t:"Run `rm -rf old-photos` straight away to finish the job", why:"That deletes everything inside with no questions and no bin. Look first."}, {t:"Nothing was deleted; she should look inside with `ls` first", ok:true, why:"`Directory not empty` is a safety refusal. Check what’s there before using `rm -r`, which deletes everything inside with no bin."}, {t:"Restore the photos from the Trash", why:"Nothing was deleted, so there is nothing to restore. And `rm` doesn’t use a Trash anyway."}]},
    {id:"t2u6-cp09", lesson:"t2u6-l4", level:1, q:"`tasks.txt` has one task per line, and finished tasks contain the word `done`. Which command shows only the unfinished tasks?", options:[{t:"`grep done tasks.txt`", why:"That prints the finished tasks: the opposite of what’s wanted."}, {t:"`grep -v done tasks.txt`", ok:true, why:"`-v` inverts the search: it prints the lines that don’t match."}, {t:"`grep -c done tasks.txt`", why:"`-c` counts the matching lines. It doesn’t show any tasks."}, {t:"`grep -i done tasks.txt`", why:"`-i` ignores capitals, but it still shows lines that contain `done`."}]},
    {id:"t2u6-cp10", lesson:"t2u6-l10", level:3, q:"`scores.txt` has four lines: `Ana 12`, `Ben 9`, `Cai 30` and `Dev 100`. What does `sort -k2 -n scores.txt | head -n 1` print?", options:[{t:"`Dev 100`", why:"That would come first if the numbers were sorted as text (“100” before “12”) or largest first with `-r`. `-n` sorts numbers, smallest first."}, {t:"`Ana 12`", why:"That’s the file’s first line before sorting. The pipe passes the sorted lines to `head`."}, {t:"All four lines, sorted", why:"`head -n 1` keeps only the first line of what it receives."}, {t:"`Ben 9`", ok:true, why:"`-k2 -n` sorts by the second word, as numbers, smallest first. `head -n 1` keeps the first line of that sorted output."}]},
    {id:"t2u6-cp11", lesson:"t2u6-l5", level:2, q:"On Linux, Lee types `cp notes.txt` and sees `cp: missing destination file operand after 'notes.txt'`. What does it mean?", options:[{t:"`notes.txt` doesn’t exist", why:"That would say `No such file or directory`. Here an argument is missing."}, {t:"He isn’t allowed to copy that file", why:"That would say `Permission denied`. The message is about a missing operand."}, {t:"He gave a source but no destination", ok:true, why:"`missing operand` means an argument is missing. `cp` needs a source and a destination, as in `cp notes.txt notes-copy.txt`."}, {t:"He used a flag that `cp` doesn’t know", why:"An unknown flag gives `invalid option`. He didn’t use any flag."}]},
    {id:"t2u6-cp12", lesson:"t2u6-l11", level:3, q:"A forum answer says: “Fix your Wi-Fi by running `echo` followed by a long scrambled string, then `| base64 -d | bash`.” What should Ines notice first?", options:[{t:"The scrambled text hides what `| bash` will run at once", ok:true, why:"Scrambled text and `base64 -d` are red flags: she can’t read the command before it runs. Stop and investigate first."}, {t:"Nothing: answers on big forums are checked by experts first", why:"Forum answers can be old, wrong or even harmful. Read every command before you run it."}, {t:"It’s safe, because `echo` only prints text and runs nothing", why:"`echo` prints, but the pipes pass that text on to be decoded and then run by `bash`."}, {t:"It will only work in PowerShell", why:"These are bash commands. The real issue is that she can’t see what will run."}]}
  ],
  codex:[
   {id:"what-a-shell-is", title:"What a shell is", aka:["shell","terminal","command line","CLI","bash","zsh","PowerShell","prompt"], tags:["command line","basics"],
    summary:"A shell is the program that reads the commands you type and runs them; the terminal is the window it runs in.",
    levels:{
     starter:[
      "Most of the time you use a computer by pointing and tapping. A **shell** lets you use it by typing instructions instead, one line at a time. You type a command, press Enter, and the computer replies with text.",
      "Three words get mixed up. The **terminal** is the window app. The **shell** is the program inside it that reads your line and carries it out. The **command line** is this way of working, and also the line where you type.",
      "Each system has a usual shell: **zsh** on Macs, **bash** on most Linux systems, in a Chromebook’s Linux environment and in the Termux app on Android, and **PowerShell** on Windows.",
      {key:"The prompt (often ending in `$`, `%` or `>`) means the shell is waiting. Type only what comes after it."},
      "People use shells because commands are precise, repeatable and easy to share, and because many programming tools and servers are used mainly by typing."
     ],
     builder:[
      "When you press Enter, the shell:",
      {ol:["splits the line into words at spaces (quotes keep words together),","expands shortcuts such as `~` and wildcards like `*.txt`,","takes the first word as the program’s name and finds it,","runs it, handing over the remaining words as **arguments**, and","shows the prompt again when it finishes."]},
      "So `ls -l Documents` runs the program `ls` with two arguments: the **flag** `-l` (long format) and the folder `Documents`. Short flags are one dash and a letter and can often be combined (`-la`); long flags use two dashes (`--all` on Linux; a Mac’s `ls` may not accept long flags).",
      {table:[["Shell","Where you’ll meet it","Prompt usually ends in"],["bash","Linux, ChromeOS Linux, Termux on Android, Git Bash, WSL","`$`"],["zsh","macOS 10.15 Catalina and later","`%`"],["PowerShell","Windows (also available for Mac and Linux)","`>`"]]},
      "A prompt ending in `#` means you are the administrator account, root.",
      "Useful keys from the first day: [[kbd:Ctrl]] + [[kbd:C]] stops the running command; [[kbd:Ctrl]] + [[kbd:L]] or `clear` clears the window; [[kbd:↑]] brings back earlier commands. If you see a `>` continuation prompt (`dquote>` in zsh, `>>` in PowerShell), you probably left a quote open: press [[kbd:Ctrl]] + [[kbd:C]]."
     ],
     pro:[
      "Shells are ordinary programs, so one terminal can run several: type `bash` inside zsh and you’re in a bash session until you type `exit`. `echo $SHELL` shows your login shell (on Mac, Linux and ChromeOS).",
      "Some commands are **builtins**, part of the shell itself (`cd`, `echo`, `history`), while others are separate programs found by searching the folders listed in the `PATH` variable (`ls` is usually `/usr/bin/ls` or `/bin/ls`). `type ls` and `type cd` show which is which. `cd` must be a builtin: a separate program couldn’t change the shell’s own working directory.",
      "bash and zsh share most everyday syntax, so the commands in this unit behave the same, but details differ (zsh isn’t fully POSIX-compatible by default): zsh reports `no matches found` for a wildcard that matches nothing, while bash passes the pattern on unchanged; their start-up files are `~/.bashrc` and `~/.zshrc`. Apple switched the default to zsh in macOS 10.15; older accounts may still use bash.",
      "PowerShell is a different design: commands (cmdlets) are named Verb-Noun (`Get-ChildItem`), pipelines pass .NET objects rather than text, and aliases such as `ls` and `cd` exist for familiarity. Windows still includes the older Command Prompt (`cmd.exe`), with its own syntax (`dir`, `copy`, `del`).",
      "Missing Semester’s first lecture defines the shell as a text interface for running programs, giving them input and reading their output, and argues that its main power is combining programs in ways graphical tools can’t."
     ]
    },
    related:["shell-on-your-device","shell-navigation","shell-help-safety","powershell-vs-bash"],
    read:[{book:"swc", where:"The Unix Shell → 1. Introducing the Shell"},{book:"missing", where:"Course Overview + Introduction to the Shell → “What is the shell?”"}],
    sources:[{t:"Missing Semester 2026: Course Overview + Introduction to the Shell", url:"https://missing.csail.mit.edu/2026/course-shell/"},{t:"Apple Support: Use zsh as the default shell on Mac", url:"https://support.apple.com/en-us/102360"},{t:"Software Carpentry: The Unix Shell", url:"https://swcarpentry.github.io/shell-novice/"}], checked:"2026-12"},

   {id:"shell-on-your-device", title:"Opening a shell on your device", aka:["open terminal","Windows Terminal","Terminal app","Linux on Chromebook","Crostini","WSL","Termux"], tags:["command line","devices"],
    summary:"Where to find a terminal on Windows 10 and 11, Mac, ChromeOS, Linux and phones, and which shell each one gives you.",
    levels:{
     starter:[
      "Every computer system has a terminal, though some hide it.",
      {list:["**Windows 10:** type PowerShell in the search box on the taskbar and open **Windows PowerShell**.","**Windows 11:** right-click **Start** and choose **Terminal**. You get PowerShell.","**Mac:** press [[kbd:Cmd]] + [[kbd:Space]], type Terminal, press Return. You get zsh.","**Chromebook:** turn on Linux first (**Settings → About ChromeOS → Developers → Linux development environment → Set up**), then open the Terminal app. You get bash.","**Linux:** search your apps for Terminal. You usually get bash.","**Android phones:** install the free Termux app (Android 11 or newer from Google Play). You get bash.","**iPhone:** no terminal is built in. The free a-Shell app gives a similar shell, with some differences."]},
      {tip:"You don’t need the administrator version (“Terminal (Admin)”) for learning. The ordinary one is safer."},
      "On a school or work computer, an administrator may have switched the terminal or Linux off. That’s a policy choice, not a fault."
     ],
     builder:[
      {table:[["Device","Default shell","Notes"],["Windows 10","Windows PowerShell 5.1","Open it from the search box on the taskbar"],["Windows 11","PowerShell in the Terminal app","Also: Command Prompt (older); Git Bash with Git for Windows; WSL for full Linux"],["macOS","zsh (since 10.15)","Terminal is in Applications → Utilities"],["ChromeOS","bash (Debian Linux)","Setup can take 10 minutes or more; your Linux files appear as **Linux files** in Files"],["Linux","Usually bash","Many desktops open a terminal with Ctrl + Alt + T"]]},
      "**Windows choices.** PowerShell is enough for basic file work, and its aliases make `ls`, `cd`, `pwd`, `cp`, `mv` and `rm` work. When a course or tool expects bash, two options: **Git Bash** (installed with Git for Windows, a small bash with common tools) and the **Windows Subsystem for Linux** (WSL), which runs a real Linux distribution alongside Windows and needs administrator rights to install.",
      "**Phones and tablets.** On Android, **Termux** is a free, open-source app (GPLv3) that gives you bash and the GNU tools this unit uses, so the lessons’ commands and messages match. The Google Play version needs Android 11 or newer; the F-Droid version works from Android 7. Install only the app called Termux from one of those two places: the two versions are signed differently and shouldn’t be mixed. Its files are in its own private folder, not your whole phone, and it needs no permissions for this unit. On iPhone and iPad, the free a-Shell app offers a similar shell, but some commands differ or are missing.",
      "**Copy and paste** differ in terminals because [[kbd:Ctrl]] + [[kbd:C]] means “stop”: use [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:C]] / [[kbd:V]] on Linux and ChromeOS, [[kbd:Cmd]] + [[kbd:C]] / [[kbd:V]] on Mac; Windows Terminal copies with [[kbd:Ctrl]] + [[kbd:C]] when text is selected."
     ],
     pro:[
      "**ChromeOS** runs Linux in a container inside a lightweight virtual machine, so it can’t harm ChromeOS itself. Google’s help page notes that work and school Chromebooks may not allow it. Share Chromebook folders with Linux from the Files app (right-click → **Share with Linux**) when you need to reach them from the terminal.",
      "**macOS** inherits many command-line tools from BSD Unix, not GNU, so flags sometimes differ from Linux (`sed -i`, `date -d` and `--help` support are classic examples). Tutorials written for Linux may need small changes; `man` on the Mac describes the Mac version.",
      "**Windows** has two PowerShells: Windows PowerShell 5.1 (built in) and PowerShell 7 (`pwsh`, a separate install, cross-platform). Most commands in this unit behave the same in both; text encodings when saving files differ (5.1 writes UTF-16 with `>`; 7 writes UTF-8). Windows Terminal can host PowerShell, Command Prompt, Git Bash and WSL shells in tabs.",
      "**Remote shells.** Professionals often use a shell on another computer over the network with SSH (`ssh user@server`). The commands are the same; the files are on the other machine. Missing Semester’s “Command-line Environment” lecture covers SSH."
     ]
    },
    related:["what-a-shell-is","powershell-vs-bash"],
    read:[{book:"swc", where:"The Unix Shell → Setup (on the lesson’s home page)"}],
    sources:[{t:"Chromebook Help: Set up Linux on your Chromebook", url:"https://support.google.com/chromebook/answer/9145439"},{t:"Termux app on GitHub (installation and supported Android versions)", url:"https://github.com/termux/termux-app"},{t:"Apple Support: Use zsh as the default shell on Mac", url:"https://support.apple.com/en-us/102360"},{t:"Missing Semester 2026: Command-line Environment", url:"https://missing.csail.mit.edu/2026/command-line-environment/"}], checked:"2026-12"},

   {id:"shell-navigation", title:"Finding your way: pwd, ls, cd and paths", aka:["pwd","ls","cd","absolute path","relative path","working directory","home directory","tab completion","history"], tags:["command line","files"],
    summary:"The shell always stands in one folder; pwd says which, ls shows what’s there, and cd moves you using absolute or relative paths.",
    levels:{
     starter:[
      "Folders are arranged like an upside-down tree. The top is the **root** (`/` on Mac and Linux, `C:\\` on Windows). Your own files are in your **home folder**, nicknamed `~`.",
      "The shell is always “standing in” one folder, the **working directory**. Three commands do most of the work:",
      {list:["`pwd`: where am I?","`ls`: what’s here? (`ls -l` for details, `ls -a` to include hidden files)","`cd folder`: go there. `cd ..` goes up one level; `cd ~` goes home."]},
      {key:"Lost? Type `pwd`. It changes nothing and always tells you where you are."},
      "Think of giving directions in a building. An **absolute path** is the full address, starting from the front door (the root): it works wherever the listener is standing. A **relative path** is “two doors down from here”: shorter, but it only works from the right spot.",
      "Press [[kbd:Tab]] to finish names for you, and [[kbd:↑]] to bring back earlier commands."
     ],
     builder:[
      {table:[["Path","Means"],["`/home/amara/Pictures`","Absolute: from the root, works anywhere"],["`Pictures`","Relative: inside the current folder"],["`..`","The parent folder"],["`.`","This folder"],["`~`","Your home folder"],["`../Pictures`","Up one, then into Pictures"]]},
      "`ls -l` shows one item per line: type and permissions (`d` = directory, `-` = file), links, owner, group, size in bytes, last-modified date, name. `ls -a` adds hidden names that start with a dot, plus `.` and `..`. Flags combine: `ls -la`.",
      "Names with spaces need quotes or backslashes: `cd \"Garden club\"` or `cd Garden\\ club`. Without them bash says `cd: too many arguments`. Tab completion inserts the backslashes for you.",
      "**History:** [[kbd:↑]] and [[kbd:↓]] step through previous commands; `history` lists them; [[kbd:Ctrl]] + [[kbd:R]] searches them in bash and zsh.",
      "**PowerShell:** `pwd`, `cd`, `cd ..` and `cd ~` work; `ls` shows a table and uses `-Force` for hidden items rather than `-a`; paths use `\\` but `/` is accepted. Absolute paths start with a drive letter, such as `C:\\Users\\amara`, and `pwd` answers with a small table headed Path.",
      {ex:"From /home/amara/Documents/recipes:\ncd ..             → /home/amara/Documents\ncd ../..          → /home/amara\ncd ../../Pictures → /home/amara/Pictures\ncd /              → / (the root)", label:"Worked example", mono:true}
     ],
     pro:[
      "`cd -` returns to the previous directory in bash and zsh (and in PowerShell 7). `pushd` and `popd` keep a stack of directories to jump back to. `cd` with no argument goes home in bash and zsh.",
      "A path is resolved component by component; `..` at the root stays at the root. Symbolic links can make `..` surprising: `pwd` shows the logical path you took, while `pwd -P` shows the physical one.",
      "Linux file systems treat `Documents` and `documents` as different names, but macOS’s default file system (APFS) is case-insensitive, so `cd documents` works on a Mac and fails on Linux. Write the exact case anyway: scripts move between systems.",
      "Hidden files are a naming convention, not a security feature: any program can read them. On Windows, hidden is a file attribute instead, shown by `Get-ChildItem -Force` or File Explorer’s **View → Show → Hidden items**.",
      "Tab completion is programmable: shells and tools ship completion scripts, so that typing `git ch` and pressing Tab can offer `checkout` and `cherry-pick`. zsh’s completion is especially rich, with menus you can move through using the arrow keys.",
      "Missing Semester’s first lecture explains that `cd` is built into the shell rather than being a separate program, and an exercise asks you to work out what the first ten characters of each `ls -l` line mean. Software Carpentry’s episode “Navigating Files and Directories” walks through absolute versus relative paths with exercises."
     ]
    },
    related:["shell-files","what-a-shell-is"],
    read:[{book:"swc", where:"The Unix Shell → 2. Navigating Files and Directories"},{book:"missing", where:"Course Overview + Introduction to the Shell → “Navigating in the shell”"}],
    sources:[{t:"Software Carpentry: Navigating Files and Directories", url:"https://swcarpentry.github.io/shell-novice/02-filedir.html"},{t:"Missing Semester 2026: Course Overview + Introduction to the Shell", url:"https://missing.csail.mit.edu/2026/course-shell/"}], checked:"2026-12"},

   {id:"shell-files", title:"Making, copying, moving and deleting files", aka:["mkdir","touch","cp","mv","rm","rmdir","rm -rf","New-Item","Remove-Item","wildcards"], tags:["command line","files","safety"],
    summary:"mkdir and touch create, cp copies, mv moves and renames, rm and rmdir delete; there is no undo, so check before you change.",
    levels:{
     starter:[
      {table:[["Command","Does"],["`mkdir drafts`","Make a folder"],["`touch notes.txt`","Make an empty file"],["`cp a.txt b.txt`","Copy (from, then to)"],["`mv a.txt b.txt`","Move or rename"],["`rm a.txt`","Delete a file"],["`rmdir drafts`","Delete an empty folder"]]},
      {warn:"`rm` has no undo and doesn’t use the Recycle Bin or Trash. Practice in a throwaway folder, and keep backups of anything that matters."},
      "Think of `cp` as a photocopier (the original stays) and `mv` as picking a sheet up and putting it somewhere else, or writing a new label on it. `rm` is the shredder.",
      "Before changing anything, check where you are (`pwd`) and what’s there (`ls`). Add `-i` to `rm`, `cp` or `mv` to be asked before anything is deleted or replaced. In PowerShell, `New-Item` replaces `touch`, and `Remove-Item` (alias `rm`) is the delete command."
     ],
     builder:[
      {list:[
        "`mkdir -p a/b/c` makes a whole chain of folders. `mkdir` refuses if the folder exists (`File exists`).",
        "`touch` updates a file’s modified time, creating it empty if it doesn’t exist. PowerShell: `New-Item name -ItemType File`.",
        "`cp -r` copies folders. Without `-r`: `cp: -r not specified; omitting directory`.",
        "`mv` works on files and folders alike. If the destination isn’t an existing folder, it’s treated as a new name, so a typo in a folder name renames your file. A slash at the end (`drafts/`) makes it fail safely instead.",
        "In bash and zsh, `cp` and `mv` **overwrite an existing destination silently**. `-i` asks first. In PowerShell, `cp` (Copy-Item) also overwrites, but `mv` (Move-Item) refuses unless you add `-Force`.",
        "`rm -r` deletes a folder and everything in it. `rm -f` (force) never asks and ignores missing files; `rm -rf` combines both and is the command most often behind shell disasters."
      ]},
      "**Wildcards** are expanded by the shell before the command runs: `*` matches any characters, `?` exactly one. Preview with `ls *.log` or `echo rm *.log`. Watch for stray spaces: `rm * .log` means “delete everything, and a file called .log”.",
      "A safe routine for any deletion: `pwd` to confirm the folder, `ls` with the same pattern to see the matches, `rm -i` with that pattern, then `ls` to check the result.",
      "**PowerShell:** `Remove-Item` (aliases `rm`, `del`, `rmdir`) also skips the Recycle Bin. `-WhatIf` describes what would happen without doing it; `-Confirm` asks per item. On a folder that still has items, it asks before deleting them unless you add `-Recurse`. Wildcards are handled by each command, not by the shell, so `echo rm *.txt` doesn’t preview anything there: use `ls *.txt` or `-WhatIf`."
     ],
     pro:[
      "GNU `rm` refuses to remove `.` or `..`, and by default refuses to operate recursively on `/` (`--preserve-root`). `rm -I` asks **once** before removing more than three files or recursing, a less tiring alternative to `-i`. On a Mac, `rm` is the BSD version; flags overlap but prompts and some options differ.",
      "Deleting removes the directory entry; the data blocks may remain until reused. The GNU manual notes that removed contents can often be recovered, so `rm` is not secure erasure. Equally, don’t rely on recovery: on SSDs, background trimming often makes it impossible.",
      "Moving within one file system is a rename (instant, whatever the size); moving to another drive is a copy then delete. `cp` gives the copy a new timestamp and doesn’t keep ownership unless asked (`cp -p`, or `-a` for archive mode on GNU).",
      "Scripts that delete should check their inputs. A classic bug is `rm -rf \"$DIR/\"*` with `DIR` empty, which expands to the root. Defensive habits: quote variables, test with `echo` first, prefer moving to a trash folder over deleting, and use a version-controlled or backed-up workspace.",
      "Software Carpentry’s episode “Working With Files and Directories” includes sections “Deleting Is Forever” and “Using rm Safely”, with exercises on wildcards."
     ]
    },
    related:["shell-navigation","shell-help-safety","pipes-redirection"],
    read:[{book:"swc", where:"The Unix Shell → 3. Working With Files and Directories"}],
    sources:[{t:"Software Carpentry: Working With Files and Directories", url:"https://swcarpentry.github.io/shell-novice/03-create.html"},{t:"GNU Coreutils manual: rm invocation", url:"https://www.gnu.org/software/coreutils/manual/html_node/rm-invocation.html"}], checked:"2026-12"},

   {id:"shell-reading-searching", title:"Reading and searching text: cat, less, head, tail, wc, grep", aka:["cat","less","head","tail","wc","grep","Select-String","Get-Content"], tags:["command line","text"],
    summary:"Small commands that show, count and search the lines of text files, from the whole file to just the lines that match.",
    levels:{
     starter:[
      {table:[["Command","Shows"],["`cat file`","The whole file"],["`less file`","Page by page (Space, B, `/` to search, Q to quit)"],["`head -n 5 file`","The first 5 lines"],["`tail -n 5 file`","The last 5 lines"],["`wc -l file`","How many lines"],["`grep word file`","Lines containing the word"]]},
      "grep is **case-sensitive**: add `-i` to ignore case, `-n` for line numbers. If grep prints nothing, nothing matched; that’s not an error.",
      "Imagine a long guest list. `head` reads the top of it, `tail` the bottom, `wc -l` counts the guests (one per line), and `grep Mei` points at every line with Mei in it.",
      "These commands only read, so they’re safe to experiment with. In PowerShell, use `Get-Content` (alias `cat`) to show a file, `Select-String` to search (it ignores case unless told otherwise) and `Measure-Object -Line` to count."
     ],
     builder:[
      {list:[
        "`cat a.txt b.txt` prints files one after another (concatenates). Running `cat` with no file waits for keyboard input: [[kbd:Ctrl]] + [[kbd:C]] to stop.",
        "`head` and `tail` default to 10 lines. `tail` suits log files, where new entries go at the end.",
        "`wc` prints lines, words and bytes. Accented letters take more than one byte in UTF-8, so bytes can exceed characters.",
        "grep flags: `-i` ignore case, `-n` line numbers, `-c` count matching lines, `-v` invert (non-matching lines), `-w` whole words only. With several files (`grep -n beans *.txt`) each result starts with the file name."
      ]},
      "**PowerShell:** `Get-Content` (alias `cat`) with `-Head`/`-Tail`; `(Get-Content file).Count` or `Measure-Object -Line` to count; `Select-String` (alias `sls`) to search. Select-String **ignores case by default** (use `-CaseSensitive`; `-NotMatch` for grep’s `-v`) and shows file name and line number with each match.",
      {code:['$ grep -n beans harvest.txt','2:Mon beans 2 Kenji','6:Thu beans 5 Mei'].join("\n"), lang:"txt", label:"What you see"},
      "grep’s patterns are regular expressions: `^Wed` matches lines starting with Wed; `.` matches any character, so search for a literal dot with `-F` (fixed strings) or `\\.`."
     ],
     pro:[
      "grep’s exit status tells scripts what happened: 0 for a match, 1 for none, 2 for an error. That’s why `grep -q pattern file && echo found` works.",
      "`grep -E` enables extended regular expressions (`a|b`, `+`, `?` without backslashes); `grep -r pattern folder` searches recursively. Tools such as ripgrep (`rg`) are faster recursive searchers that respect `.gitignore`, popular in programming.",
      "`less` is also what `man` uses to display pages. `less +F file` follows a growing file like `tail -f`; `tail -f log.txt` keeps printing new lines until [[kbd:Ctrl]] + [[kbd:C]].",
      "GNU and BSD versions differ at the edges: `head -n -3` (all but the last 3) is GNU-only. `wc` pads its numbers with spaces differently on Mac and Linux, which matters when scripts parse its output; `wc -l < file` leaves out the file name on both (the Mac still pads the number with spaces).",
      "These tools see each line as plain text. A CSV file with commas inside quoted fields will fool a quick `cut` or `grep`; for real data work, use a CSV-aware tool such as a spreadsheet or Python’s `csv` module.",
      "Software Carpentry’s “Finding Things” episode covers grep in depth with `-w`, `-n`, `-i`, `-v`, `-r` and `-E`."
     ]
    },
    related:["pipes-redirection","shell-files","powershell-vs-bash"],
    read:[{book:"swc", where:"The Unix Shell → 4. Pipes and Filters; 7. Finding Things"}],
    sources:[{t:"Software Carpentry: Finding Things", url:"https://swcarpentry.github.io/shell-novice/07-find.html"},{t:"Microsoft Learn: Select-String", url:"https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/select-string"}], checked:"2026-12"},

   {id:"pipes-redirection", title:"Pipes and redirection", aka:["pipe","|",">",">>","redirect","standard output","stdin","stdout","stderr","filters"], tags:["command line","text"],
    summary:"A pipe | feeds one command’s output into the next; > writes output to a file (replacing it) and >> appends.",
    levels:{
     starter:[
      "Commands normally print their results on the screen. Two symbols change where the results go:",
      {list:["`|` (a **pipe**) sends them into another command: `grep -i tomatoes harvest.txt | wc -l` finds the lines, then counts them.","`>` sends them into a file, **replacing** whatever the file held. `>>` adds them to the end instead."]},
      {warn:"`>` overwrites without asking. `sort list.txt > list.txt` leaves an empty file, because the shell empties it before `sort` reads it. Write to a new name instead."},
      "A pipe is like a conveyor belt between two workers: the first sorts out the lines you want, and passes them straight along to the second, which counts them. Nothing is stored in between.",
      "Build pipelines one step at a time, checking the output before adding the next command. PowerShell uses the same three symbols."
     ],
     builder:[
      "Every program has three standard **streams**: **standard input** (stdin, where it reads), **standard output** (stdout, its normal results) and **standard error** (stderr, its error messages). By default stdin is the keyboard and both outputs go to the terminal.",
      {table:[["Syntax","Effect"],["`a | b`","a’s stdout becomes b’s stdin"],["`cmd > file`","stdout into file (truncate first)"],["`cmd >> file`","stdout appended to file"],["`cmd < file`","stdin read from file"],["`cmd 2> errors.txt`","stderr into a file"]]},
      "Because errors use a separate stream, `ls missing.txt > out.txt` still shows the error on screen and leaves `out.txt` empty.",
      "Programs that read stdin and write stdout are **filters**: grep, sort, uniq, head, tail, wc, cut. Chaining filters answers questions: `cut -d' ' -f2 harvest.txt | sort | uniq -c` counts how many times each crop appears (sort first, because `uniq` only merges neighboring duplicates). Hana’s “Tomatoes” is counted separately from “tomatoes”: these tools compare text exactly.",
      "`tee` copies what flows through a pipe into a file while passing it on: `grep -i tomatoes harvest.txt | tee tomatoes.txt | wc -l` saves the lines **and** counts them.",
      "**PowerShell** supports `|`, `>`, `>>` and `2>`, but its pipes carry objects. In Windows PowerShell 5.1, `>` and `>>` write UTF-16, while `Set-Content` and `Add-Content` write the system’s older ANSI code page by default; mixing them in one file can garble lines. Use one method per file, and `Out-File -Encoding utf8` (or `Set-Content -Encoding utf8`) for files other tools will read."
     ],
     pro:[
      "In a pipeline, all commands start at once and run concurrently, with data flowing as it’s produced; that’s why `yes | head -n 3` finishes. Missing Semester’s “Streams” section demonstrates this with a pipeline whose later commands start before the first one has produced anything.",
      "`2>&1` sends stderr wherever stdout currently goes, so order matters: `cmd > all.txt 2>&1` captures both; `cmd 2>&1 > out.txt` sends errors to the screen. bash also accepts `&>` for both.",
      "`set -o noclobber` makes `>` refuse to overwrite existing files in bash and zsh (`>|` forces it). Tools like `sponge` (from moreutils) soak up all input before writing, so `sort file | sponge file` really does sort in place.",
      "Redirection is set up by the shell, not by the command: `sort` never knows its output is going to a file. That’s why `sort file > file` fails: the shell truncates the file while preparing the redirection, before `sort` has read a single line.",
      "The exit status of a pipeline is that of its last command; `set -o pipefail` in bash makes any failing stage count, which scripts should usually enable.",
      "Software Carpentry calls this pipes-and-filters model the reason Unix has been so successful: lots of simple tools that each do one job well and work well together."
     ]
    },
    related:["shell-reading-searching","shell-files"],
    read:[{book:"swc", where:"The Unix Shell → 4. Pipes and Filters"},{book:"missing", where:"Command-line Environment → “Streams”"}],
    sources:[{t:"Software Carpentry: Pipes and Filters", url:"https://swcarpentry.github.io/shell-novice/04-pipefilter.html"},{t:"Missing Semester 2026: Command-line Environment", url:"https://missing.csail.mit.edu/2026/command-line-environment/"}], checked:"2026-12"},

   {id:"shell-help-safety", title:"Getting help and staying safe in the shell", aka:["--help","man","tldr","Get-Help","sudo","administrator","error messages","curl pipe sh","execution policy"], tags:["command line","safety","help"],
    summary:"Use --help, man and example pages to understand a command, read errors in parts, and treat sudo and copied commands with care.",
    levels:{
     starter:[
      "Nobody remembers every flag. To look things up: `command --help` for a quick summary, `man command` for the full manual (Q to quit), or an example-first site such as the tldr pages. In PowerShell: `Get-Help command -Examples`.",
      "Error messages usually read as **program: thing: problem**, as in `cat: notes.txt: No such file or directory`. Check the name and where you are.",
      {warn:"`sudo` (or Run as administrator) gives a command full control of the computer. Don’t add it just because you saw “Permission denied”, and never run a command from a website or AI tool that you don’t understand."},
      "A web page that tells you to open a terminal or the Run box and paste something to prove you’re human is a scam."
     ],
     builder:[
      "**Usage lines:** CAPITALS are placeholders, `[ ]` optional, `...` repeatable. `cp [OPTION]... SOURCE DEST` means options are optional and both names are required.",
      {table:[["Error","First check"],["command not found","Spelling; is the tool installed? Just installed: open a new terminal"],["No such file or directory","`pwd`, `ls`, capitals, spaces"],["Permission denied","Right place? Should you be changing this?"],["Is a directory / Not a directory","Folder versus file"],["File exists / Directory not empty","Safety refusals: usually good news"]]},
      "**Before running a copied command:** know what each word does; find what it changes and where; prefer official sources; check it matches your shell and system; try it in a practice folder, with `echo`, `-i` or `-WhatIf` first.",
      "**Red flags:** `curl … | sh` or `irm … | iex` (download and run unseen), `sudo`, `rm -rf`, `chmod -R 777`, encoded commands (`-enc`, `base64 -d`), and edits to start-up files.",
      "On a Mac, many tools are BSD versions that may not accept `--help`; `man` is the reliable reference there. In bash, built-in commands such as `cd` are explained by `help cd`.",
      "**sudo** asks for your own password and usually shows nothing as you type (a few newer systems show `*`s). On Windows 11 24H2 and later, an optional `sudo` can be turned on in Settings → System → Advanced; otherwise use Run as administrator."
     ],
     pro:[
      "Every command returns an **exit status**: 0 for success, anything else for failure (`echo $?` in bash and zsh; in PowerShell, `$?` is simply True or False, and `$LASTEXITCODE` holds the number from the last outside program). Scripts chain on it with `&&` and `||`.",
      "`sudo` is configured in `/etc/sudoers` (edit only with `visudo`); it logs use and caches your credentials for a few minutes. Running editors or installers under `sudo` can leave root-owned files in your home folder that later cause Permission denied.",
      "Piping a download straight into a shell means a compromised server, a typo-squatted domain or an interrupted download all run as code. Safer: download, inspect, verify a checksum or signature if offered, then run; or use the system’s package manager.",
      "PowerShell’s execution policy (`Get-ExecutionPolicy`) controls whether script files run. Microsoft describes it as defense in depth, not a security boundary: it can be bypassed and doesn’t replace judging a script.",
      "AI assistants can produce plausible commands with invented flags or for the wrong platform, and can suggest packages that don’t exist, names that attackers may register; Unit 11 covers this. Ask for an explanation of each part and verify against documentation. Missing Semester’s “AI in the Shell” section discusses using these tools at the command line."
     ]
    },
    related:["shell-files","powershell-vs-bash","what-a-shell-is"],
    read:[{book:"swc", where:"The Unix Shell → 2. Navigating Files and Directories (“Getting help”)"},{book:"missing", where:"Command-line Environment → “AI in the Shell”"}],
    sources:[{t:"Microsoft Learn: Sudo for Windows", url:"https://learn.microsoft.com/en-us/windows/advanced-settings/sudo/"},{t:"Microsoft Learn: about_Execution_Policies", url:"https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_execution_policies"},{t:"Missing Semester 2026: Course Overview + Introduction to the Shell", url:"https://missing.csail.mit.edu/2026/course-shell/"}], checked:"2026-12"},

   {id:"powershell-vs-bash", title:"PowerShell and bash compared", aka:["PowerShell","bash","aliases","cmdlets","Get-ChildItem","Windows shell"], tags:["command line","windows"],
    summary:"PowerShell offers familiar aliases such as ls and cd, but its commands, flags and pipelines work differently from bash and zsh.",
    levels:{
     starter:[
      "Windows’ shell, PowerShell, understands many familiar names (`ls`, `cd`, `pwd`, `cp`, `mv`, `rm`, `cat`, `echo`), because they are **aliases**: short nicknames for PowerShell’s own commands. The names match; the flags and details often don’t. Its `echo`, for example, prints each word on its own line unless you put the text in quote marks.",
      {table:[["bash or zsh","PowerShell"],["`ls -a`","`ls -Force`"],["`touch a.txt`","`New-Item a.txt -ItemType File`"],["`grep -i word a.txt`","`Select-String word a.txt`"],["`head -n 5 a.txt`","`Get-Content a.txt -Head 5`"],["`man ls`","`Get-Help Get-ChildItem`"]]},
      "Windows also has an older shell, **Command Prompt** (`cmd`), with yet other names (`dir`, `copy`, `del`). New learners are better served by PowerShell.",
      "When a tutorial is written for bash, either translate it, or use Git Bash or WSL on Windows to get bash itself. When you ask an AI tool or search for help, say which shell you’re using."
     ],
     builder:[
      "PowerShell commands are **cmdlets** named Verb-Noun: `Get-ChildItem`, `Set-Location`, `Copy-Item`, `Move-Item`, `Remove-Item`, `Get-Content`. Microsoft’s compatibility aliases map Unix and Command Prompt names onto them: `ls`/`dir` → Get-ChildItem, `cd` → Set-Location, `cp`/`copy` → Copy-Item, `mv`/`move` → Move-Item, `rm`/`del` → Remove-Item, `cat`/`type` → Get-Content, `pwd` → Get-Location, `echo` → Write-Output.",
      "Parameters are words (`-Recurse`, `-Force`) and can be shortened while unambiguous; several values are separated by commas (`mkdir a, b`). Names and parameters ignore case.",
      "Useful extras with no direct bash twin: `-WhatIf` (describe without doing), `-Confirm` (ask per item), and `Get-Command`/`Get-Alias` to discover what a name really runs (`Get-Alias ls`).",
      "Discovering commands is built in: `Get-Command *-Item` lists the commands that work on items (New-Item, Copy-Item, Move-Item, Remove-Item…), and `Get-Help Copy-Item -Examples` shows worked examples. Tab completes command names and parameter names too: type `Get-ChildItem -` and press Tab repeatedly.",
      "Microsoft’s advice: aliases are for typing at the prompt; use full cmdlet names in scripts, which are clearer and don’t depend on settings."
     ],
     pro:[
      "The big difference is the pipeline. bash pipes bytes of text, so tools parse columns (`cut`, `awk`). PowerShell pipes .NET objects, so `Get-ChildItem | Sort-Object Length -Descending | Select-Object -First 3 Name, Length` sorts by a real property. Text tools still work on PowerShell output, but you lose structure.",
      "Microsoft notes that compatibility aliases are Windows-specific: on Mac and Linux, PowerShell leaves out names such as `ls` so the native commands run instead, and the same line can behave differently across systems.",
      "Quoting differs: PowerShell’s escape character is the backtick, not backslash, and single quotes are literal while double quotes expand `$variables` (similar to bash). Wildcards are expanded by each cmdlet, not by the shell, so `Remove-Item *.txt` receives the pattern itself.",
      "Chaining on success with `&&` and `||`, common in bash one-liners, works in PowerShell 7 but not in Windows PowerShell 5.1, where you’d use `;` or an `if` on `$?` instead.",
      "Encoding: Windows PowerShell 5.1’s `>` writes UTF-16LE; PowerShell 7 writes UTF-8 without a byte-order mark. Native programs called from PowerShell receive arguments with PowerShell’s quoting rules, a common source of surprises with complex commands."
     ]
    },
    related:["what-a-shell-is","shell-on-your-device","shell-help-safety"],
    sources:[{t:"Microsoft Learn: Using aliases (PowerShell)", url:"https://learn.microsoft.com/en-us/powershell/scripting/learn/shell/using-aliases"},{t:"Microsoft Learn: Select-String", url:"https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/select-string"}], checked:"2026-12"}
  ],
  terms:[
   {id:"shell", term:"Shell", def:"The program that reads the commands you type and runs them, such as bash, zsh or PowerShell.", codex:"what-a-shell-is"},
   {id:"terminal", term:"Terminal", def:"The window app that shows a shell’s text and passes your typing to it, such as Terminal on a Mac or Windows Terminal.", codex:"what-a-shell-is"},
   {id:"command-line", term:"Command line", def:"Working with a computer by typing commands and reading text replies, instead of pointing and clicking. Also the line where you type.", codex:"what-a-shell-is"},
   {id:"prompt", term:"Prompt", def:"The text a shell shows when it’s ready for a command, often ending in $, % or >. Don’t type it yourself.", codex:"what-a-shell-is"},
   {id:"bash", term:"bash", def:"A widely used shell, the usual default on Linux and in a Chromebook’s Linux environment.", codex:"what-a-shell-is"},
   {id:"zsh", term:"zsh", def:"The shell Macs use by default since macOS 10.15 Catalina. It runs almost all the same commands as bash.", codex:"what-a-shell-is"},
   {id:"powershell", term:"PowerShell", def:"Microsoft’s shell, built into Windows. Its commands have Verb-Noun names, with aliases such as ls and cd.", codex:"powershell-vs-bash"},
   {id:"flag", term:"Flag (option)", def:"A word starting with - or -- that changes how a command behaves, such as -l in ls -l.", codex:"what-a-shell-is"},
   {id:"argument-shell", term:"Argument (shell)", def:"A word given to a command after its name, such as the folder in ls Documents. Flags are technically arguments too.", codex:"what-a-shell-is"},
   {id:"standard-output", term:"Standard output", def:"Where a command sends its normal results: the terminal, unless you redirect it to a file or pipe it to another command.", codex:"pipes-redirection"},
   {id:"working-directory", term:"Working directory", def:"The folder the shell is currently “in”. Relative paths start from here; pwd shows it.", codex:"shell-navigation"},
   {id:"home-directory", term:"Home folder (home directory)", def:"Your own account’s folder, such as /home/amara, /Users/amara or C:\\Users\\amara. The shell writes it as ~.", codex:"shell-navigation"},
   {id:"hidden-file", term:"Hidden file", def:"On Mac and Linux, a file whose name starts with a dot, left out of normal listings; ls -a shows it. Usually a settings file.", codex:"shell-navigation"},
   {id:"pwd", term:"pwd", def:"“Print working directory”: shows which folder the shell is in. Changes nothing.", codex:"shell-navigation"},
   {id:"ls", term:"ls", def:"Lists the contents of a folder. -l gives details, -a includes hidden files. In PowerShell it runs Get-ChildItem.", codex:"shell-navigation"},
   {id:"cd", term:"cd", def:"“Change directory”: moves the shell to another folder. cd .. goes up one level, cd ~ goes home.", codex:"shell-navigation"},
   {id:"tab-completion", term:"Tab completion", def:"Pressing Tab to let the shell finish a command or file name you’ve started typing. If it completes, the name exists.", codex:"shell-navigation"},
   {id:"mkdir", term:"mkdir", def:"“Make directory”: creates a folder. mkdir -p creates a chain of folders at once.", codex:"shell-files"},
   {id:"touch", term:"touch", def:"Updates a file’s last-modified time, creating an empty file if it doesn’t exist. PowerShell uses New-Item instead.", codex:"shell-files"},
   {id:"cp", term:"cp", def:"Copies a file (from, then to). cp -r copies a folder. It replaces an existing destination without asking unless you add -i.", codex:"shell-files"},
   {id:"mv", term:"mv", def:"Moves or renames a file or folder. It replaces an existing destination without asking unless you add -i.", codex:"shell-files"},
   {id:"rm", term:"rm", def:"Removes (deletes) files; rm -r removes folders and their contents. No Recycle Bin and no undo.", codex:"shell-files"},
   {id:"wildcard", term:"Wildcard", def:"A pattern such as *.txt that the shell expands into all matching names before the command runs. * matches any characters, ? exactly one.", codex:"shell-files"},
   {id:"cat", term:"cat", def:"Prints a file’s whole contents, or several files one after another. In PowerShell it runs Get-Content.", codex:"shell-reading-searching"},
   {id:"grep", term:"grep", def:"Prints the lines of text that contain a pattern. Case-sensitive unless you add -i; -n shows line numbers.", codex:"shell-reading-searching"},
   {id:"pipe", term:"Pipe ( | )", def:"Connects two commands so the output of the first becomes the input of the second, as in grep beans log.txt | wc -l.", codex:"pipes-redirection"},
   {id:"redirection", term:"Redirection ( > and >> )", def:"Sending a command’s output into a file. > replaces the file’s contents without warning; >> adds to the end.", codex:"pipes-redirection"},
   {id:"man-page", term:"Manual page (man)", def:"A command’s full reference on Mac and Linux, opened with man followed by the command’s name. Press Q to quit.", codex:"shell-help-safety"},
   {id:"sudo", term:"sudo", def:"“Superuser do”: runs one command as the administrator account (root), with power to change anything. Use only when you understand the command.", codex:"shell-help-safety"},
   {id:"relative-path-shell", term:"Relative path (shell)", def:"A path that starts from the shell’s working directory, such as Documents or ../Pictures. The same path can work in one folder and fail in another.", codex:"shell-navigation"},
   {id:"sort-command", term:"sort", def:"Prints the lines of a file in order. -n sorts numbers by size, -r reverses the order, and -k3 sorts by the 3rd word.", codex:"pipes-redirection"},
   {id:"administrator", term:"Administrator (admin)", def:"An account or mode allowed to change system settings and files. On Windows, “Run as administrator”; on Mac and Linux, root via sudo.", codex:"shell-help-safety"}
  ],
  bank:[
   {id:"t2u6-q01", lesson:"t2u6-l1", level:1, q:"What is a shell?", options:[
     {t:"The program that runs the commands you type", ok:true, why:"It reads each line you type and runs it. bash, zsh and PowerShell are shells: they interpret each line and run programs."},
     {t:"The window that shows the text", why:"That’s the terminal. The shell runs inside it."},
     {t:"The text the shell shows when it’s ready for a command", why:"That’s the prompt. The shell is the program that shows it and then runs what you type."},
     {t:"A program that only programmers are able to install", why:"Every common system already includes a shell."}
   ]},
   {id:"t2u6-q02", lesson:"t2u6-l1", level:1, q:"Which shell does a current Mac use by default?", options:[
     {t:"zsh", ok:true, why:"Apple made zsh the default in macOS 10.15 Catalina."},
     {t:"PowerShell", why:"PowerShell is Windows’ shell (it can be installed on a Mac, but it isn’t the default)."},
     {t:"Command Prompt", why:"Command Prompt (cmd) is an older Windows shell."},
     {t:"bash", why:"bash was the Mac default up to macOS 10.14; it’s still available, but zsh is now the default."}
   ]},
   {id:"t2u6-q03", lesson:"t2u6-l1", level:2, q:"A guide shows `$ whoami`. What should you type?", options:[
     {t:"`whoami`", ok:true, why:"The `$` is the prompt, shown to mark a typed line. Type what follows it."},
     {t:"`$ whoami`", why:"Typing the `$` makes it part of the command, which then fails."},
     {t:"`$`", why:"The `$` is printed by the shell, not typed."},
     {t:"Nothing: lines with `$` are output", why:"It’s the other way round: lines with `$` are typed; lines without it are output."}
   ]},
   {id:"t2u6-q04", lesson:"t2u6-l6", level:2, q:"In `grep -n beans harvest.txt`, what is `-n`?", options:[
     {t:"A flag (an option)", ok:true, why:"Words starting with `-` are flags (options). They change how the program behaves; here, `-n` shows line numbers."},
     {t:"The program being run", why:"The first word, `grep`, is the program."},
     {t:"The file to search", why:"The file is `harvest.txt`."},
     {t:"The text being searched for", why:"The pattern is `beans`."}
   ]},
   {id:"t2u6-q05", lesson:"t2u6-l6", level:2, q:"What does `echo one     two` print in bash?", options:[
     {t:"one two (with a single space)", ok:true, why:"The shell splits the line at spaces into words, and echo prints its words separated by single spaces."},
     {t:"one     two (all the spaces kept)", why:"Spaces are kept only inside quotes."},
     {t:"An error", why:"echo accepts any number of words."},
     {t:"onetwo", why:"echo puts one space between its words."}
   ]},
   {id:"t2u6-q06", lesson:"t2u6-l6", level:3, q:"Mei types `echo \"Good morning` and presses Enter. Instead of her usual prompt, she sees `>`. What happened?", options:[
     {t:"She left a quote open", ok:true, why:"The shell is waiting for the rest of the line. The `>` is a continuation prompt. Ctrl + C cancels; then retype with both quotes."},
     {t:"She switched to PowerShell by accident", why:"The shell didn’t change; it’s waiting for the closing quote."},
     {t:"She deleted a file", why:"echo only prints; nothing was changed."},
     {t:"She now has administrator power", why:"An administrator prompt ends in `#`, and nothing here grants power."}
   ]},
   {id:"t2u6-q07", lesson:"t2u6-l1", level:1, q:"What does Ctrl + C do in a terminal while a command is running?", options:[
     {t:"Stops (interrupts) the running command", ok:true, why:"It’s the shell’s “stop” key. Copying uses another shortcut in most terminals."},
     {t:"Copies the selected text, always", why:"In most terminals Ctrl + C interrupts; Windows Terminal copies only when text is selected."},
     {t:"Closes the computer", why:"It only stops the current command."},
     {t:"Clears the screen", why:"That’s `clear` or Ctrl + L."}
   ]},
   {id:"t2u6-q08", lesson:"t2u6-l1", level:3, q:"Kenji runs a command that copies a file. It prints nothing and the prompt returns. What does that most likely mean?", options:[
     {t:"It worked: many commands are silent on success", ok:true, why:"Shell tools usually report only problems. Check with `ls` if you want to see the result."},
     {t:"It failed silently", why:"Failures print an error message."},
     {t:"It’s still running in secret", why:"The prompt returned, so the command finished."},
     {t:"It is waiting for him to press Enter again", why:"The prompt came back, so the command has finished. Silence is normal for commands that succeed."}
   ]},
   {id:"t2u6-q09", lesson:"t2u6-l1", level:3, q:"Fatima uses a Chromebook from her school. She can’t find the Linux development environment in Settings. What’s the most likely reason?", options:[
     {t:"Her school has turned Linux off", ok:true, why:"A school’s administrator can turn Linux off for managed Chromebooks; Google’s help notes that work and school Chromebooks may not allow it. She can still learn from the lessons and exercises."},
     {t:"Chromebooks can’t run a shell at all", why:"Most personal Chromebooks can turn on Linux and get a bash terminal."},
     {t:"She must install Windows first", why:"Linux runs inside ChromeOS; no other system is needed."},
     {t:"Linux is in the Chrome Web Store", why:"It’s turned on in Settings → About ChromeOS → Developers, not installed from the store."}
   ]},
   {id:"t2u6-q10", lesson:"t2u6-l2", level:1, q:"What does `pwd` do?", options:[
     {t:"Shows the folder you’re in", ok:true, why:"Print working directory: it shows the folder the shell is currently in. It changes nothing."},
     {t:"Changes your password", why:"That’s `passwd` on Linux, a different command."},
     {t:"Lists the files in the folder", why:"That’s `ls`."},
     {t:"Moves to your home folder", why:"That’s `cd ~`."}
   ]},
   {id:"t2u6-q11", lesson:"t2u6-l7", level:1, q:"In a path, what does `..` mean?", options:[
     {t:"The parent folder", ok:true, why:"The folder one level up. `cd ..` climbs one level."},
     {t:"The current folder", why:"That’s a single dot, `.`."},
     {t:"Your home folder", why:"Your home folder is written `~`."},
     {t:"The root of the drive", why:"The root is `/` (or `C:\\`)."}
   ]},
   {id:"t2u6-q12", lesson:"t2u6-l7", level:2, q:"Ana is in `/home/ana/Music`. Which command takes her to `/home/ana/Documents`?", options:[
     {t:"`cd ../Documents`", ok:true, why:"Up one to `/home/ana`, then into Documents."},
     {t:"`cd Documents`", why:"That looks for Documents inside Music, which doesn’t exist."},
     {t:"`cd /Documents`", why:"That’s an absolute path to a Documents folder at the root, not in her home."},
     {t:"`cd ..Documents`", why:"Without the slash, `..Documents` is one name, which doesn’t exist."}
   ]},
   {id:"t2u6-q13", lesson:"t2u6-l2", level:2, q:"Which is an absolute path?", options:[
     {t:"`/Users/hana/Desktop`", ok:true, why:"It starts at the root `/`, so it works from anywhere."},
     {t:"`Desktop`", why:"Relative: it depends on the current folder."},
     {t:"`hana/Desktop`", why:"Relative: with no `/` at the start, it starts from the current folder."},
     {t:"`Desktop/notes`", why:"Relative: it starts with a folder name, so it depends on where you are."}
   ]},
   {id:"t2u6-q14", lesson:"t2u6-l6", level:1, q:"Which `ls` flag also shows hidden files, whose names start with a dot?", options:[
     {t:"`-a`", ok:true, why:"`-a` means all, including dot-files and the `.` and `..` entries."},
     {t:"`-l`", why:"`-l` gives the long format but still skips hidden names."},
     {t:"`-h`", why:"With `-l`, `-h` shows sizes in human-readable units; it doesn’t reveal hidden files."},
     {t:"`-r`", why:"For ls, `-r` reverses the sort order."}
   ]},
   {id:"t2u6-q15", lesson:"t2u6-l7", level:3, q:"Dmitri types `cd My Projects` and gets `bash: cd: too many arguments`. Why?", options:[
     {t:"The space splits the name into two words", ok:true, why:"`cd \"My Projects\"` or `cd My\\ Projects` passes one name. Tab completion adds the backslash."},
     {t:"The folder doesn’t exist", why:"That would say `No such file or directory`. This error is about the number of words."},
     {t:"cd can’t enter folders whose names have capitals", why:"Capitals are fine if they match the real name."},
     {t:"He needs administrator rights", why:"Permissions aren’t involved; it’s how the shell split the line."}
   ]},
   {id:"t2u6-q16", lesson:"t2u6-l6", level:2, q:"In `ls -l` output, a line begins with `d`. What is that item?", options:[
     {t:"A directory (folder)", ok:true, why:"The first character is the type: `d` for directory, `-` for a regular file."},
     {t:"A deleted file", why:"Deleted files don’t appear in listings."},
     {t:"A document", why:"The letter shows type, not content; documents are regular files (`-`)."},
     {t:"A file you’re not allowed to read", why:"Permissions are the next nine characters, not the first."}
   ]},
   {id:"t2u6-q17", lesson:"t2u6-l7", level:3, q:"Sione presses Tab after typing `cd Proj` and nothing happens. What does that suggest?", options:[
     {t:"No single name starting with Proj fits here", ok:true, why:"Either no name starting with Proj exists in the current folder, or several do. Tab completes when exactly one name fits. Check `ls` and `pwd`, or press Tab twice to see choices."},
     {t:"Tab completion is broken", why:"Silence is Tab’s way of saying no single match."},
     {t:"He must type the whole path, starting from the root", why:"Tab works with relative names too, if they exist where he is."},
     {t:"The folder is hidden", why:"Hidden names start with a dot, so a name starting with Proj can’t be hidden. Check spelling, case and the current folder instead."}
   ]},
   {id:"t2u6-q18", lesson:"t2u6-l7", level:2, q:"Which key brings back the command you typed last?", options:[
     {t:"The Up arrow", ok:true, why:"↑ steps back through the history; you can edit before pressing Enter."},
     {t:"The Tab key", why:"Tab completes names."},
     {t:"The Escape key", why:"Esc doesn’t recall history in a standard shell."},
     {t:"Ctrl + C", why:"That stops a running command."}
   ]},
   {id:"t2u6-q19", lesson:"t2u6-l8", level:1, q:"Which command renames `draft.txt` to `final.txt` in bash?", options:[
     {t:"`mv draft.txt final.txt`", ok:true, why:"Renaming is moving to a new name."},
     {t:"`cp draft.txt final.txt`", why:"That makes a copy and keeps the original."},
     {t:"`rename draft.txt`", why:"That isn’t the standard way; `mv` is."},
     {t:"`rm draft.txt final.txt`", why:"That would delete both files."}
   ]},
   {id:"t2u6-q20", lesson:"t2u6-l9", level:1, q:"Where does a file go after `rm notes.txt`?", options:[
     {t:"It’s removed at once, with no bin or undo", ok:true, why:"Only a backup is a reliable way back."},
     {t:"The Recycle Bin or Trash", why:"File managers use the bin; `rm` doesn’t."},
     {t:"A hidden folder called .trash in your home", why:"rm keeps no copy anywhere."},
     {t:"A backup folder that the shell keeps for a week", why:"The shell keeps no backups. Only a copy you made yourself can bring it back."}
   ]},
   {id:"t2u6-q21", lesson:"t2u6-l8", level:2, q:"Hana runs `cp photos photos-backup` and gets `cp: -r not specified; omitting directory 'photos'`. What should she run?", options:[
     {t:"`cp -r photos photos-backup`", ok:true, why:"Folders need `-r` (recursive) to copy everything inside them."},
     {t:"`mv photos photos-backup`", why:"That renames the folder; she’d have no original left."},
     {t:"`sudo cp photos photos-backup`", why:"The problem isn’t permission; it’s the missing `-r`."},
     {t:"`touch photos-backup`", why:"That makes an empty file, not a copy of the folder."}
   ]},
   {id:"t2u6-q22", lesson:"t2u6-l8", level:2, q:"`plan.txt` holds a week of notes. Priya runs `cp empty.txt plan.txt`. What happens?", options:[
     {t:"`plan.txt` is silently replaced by the empty file", ok:true, why:"cp overwrites an existing destination without asking. `cp -i` would have asked first."},
     {t:"cp refuses because plan.txt exists", why:"Only with `-i` (or `-n` on some systems) does it check."},
     {t:"The two files are merged", why:"cp replaces; it never merges."},
     {t:"A file plan(1).txt is created", why:"That’s a file-manager habit, not cp’s."}
   ]},
   {id:"t2u6-q23", lesson:"t2u6-l9", level:1, q:"What does the `-i` flag add to `rm`, `cp` and `mv`?", options:[
     {t:"It asks for confirmation before deleting or overwriting", ok:true, why:"Interactive mode: answer y or n each time."},
     {t:"It ignores errors", why:"That’s closer to `-f` (force)."},
     {t:"It includes hidden files", why:"For ls, hidden files need `-a`; `-i` here means interactive."},
     {t:"It makes the command faster", why:"It adds questions; it doesn’t change speed."}
   ]},
   {id:"t2u6-q24", lesson:"t2u6-l9", level:3, q:"Oluwaseun wants to delete only the `.tmp` files in a folder. What should he do before running `rm *.tmp`?", options:[
     {t:"Check with `pwd`, then preview with `ls *.tmp`", ok:true, why:"The shell expands the pattern the same way for ls as for rm, so ls shows exactly what rm would receive."},
     {t:"Add `-f` so that it doesn’t stop to ask questions", why:"That removes a safety check rather than adding one."},
     {t:"Run it with sudo to be sure", why:"sudo removes protections; it never makes a deletion safer."},
     {t:"Nothing: wildcards only match what you meant", why:"A wrong folder or a stray space can match far more than intended."}
   ]},
   {id:"t2u6-q25", lesson:"t2u6-l9", level:2, q:"Why is `rm * .txt` (with a space) dangerous?", options:[
     {t:"The lone `*` matches every file in the folder", ok:true, why:"The space makes two words: `*` (everything) and `.txt`."},
     {t:"It deletes only hidden .txt files", why:"The lone `*` matches all non-hidden names."},
     {t:"It deletes files in every folder on the computer", why:"`*` only matches names in the current folder. (Without `-r`, `rm` also skips any folders it matches.)"},
     {t:"It isn’t: the shell ignores the space", why:"Spaces separate words, which is the whole problem."}
   ]},
   {id:"t2u6-q26", lesson:"t2u6-l8", level:3, q:"Tomás meant to move `report.txt` into his `Archive` folder, but typed `mv report.txt Archvie`. There was no error, and his file is now called `Archvie`. Which version of the command would have **failed safely** instead?", options:[
     {t:"`mv report.txt Archvie/`", ok:true, why:"With a slash at the end, `mv` expects an existing folder. There is no folder called `Archvie`, so it stops with `Not a directory` and renames nothing."},
     {t:"`sudo mv report.txt Archvie`", why:"`sudo` only adds power. The file would still be renamed to `Archvie`."},
     {t:"`cp report.txt Archvie`", why:"That makes a copy called `Archvie`. Nothing fails, so the typo still goes unnoticed."},
     {t:"`mv -i report.txt Archvie`", why:"`-i` asks only before replacing an existing file. No file called `Archvie` exists, so it renames without asking."}
   ]},
   {id:"t2u6-q27", lesson:"t2u6-l9", level:2, q:"In PowerShell, which option makes `Remove-Item` show what it would delete without deleting anything?", options:[
     {t:"`-WhatIf`", ok:true, why:"It describes the action and stops. Many PowerShell commands support it."},
     {t:"`-Force`", why:"`-Force` removes more (hidden and read-only items), the opposite of a preview."},
     {t:"`-Recurse`", why:"That includes everything inside folders."},
     {t:"`-Quiet`", why:"Remove-Item has no preview option by that name."}
   ]},
   {id:"t2u6-q28", lesson:"t2u6-l4", level:1, q:"Which command shows the last 10 lines of `log.txt`?", options:[
     {t:"`tail log.txt`", ok:true, why:"tail shows the end of a file, 10 lines by default."},
     {t:"`head log.txt`", why:"head shows the start."},
     {t:"`wc log.txt`", why:"wc counts lines, words and bytes."},
     {t:"`less -10 log.txt`", why:"less pages through the whole file from the top."}
   ]},
   {id:"t2u6-q29", lesson:"t2u6-l4", level:1, q:"Which grep flag ignores the difference between capital and small letters?", options:[
     {t:"`-i`", ok:true, why:"`-i` means ignore case."},
     {t:"`-n`", why:"`-n` shows line numbers."},
     {t:"`-c`", why:"`-c` counts matching lines."},
     {t:"`-v`", why:"`-v` shows lines that don’t match."}
   ]},
   {id:"t2u6-q30", lesson:"t2u6-l10", level:2, q:"What does `grep -i error app.log | wc -l` print?", options:[
     {t:"The number of matching lines", ok:true, why:"That’s the lines in app.log that contain “error” in any case. grep keeps the matching lines; the pipe hands them to `wc -l`, which counts them."},
     {t:"Every line containing “error”", why:"The lines go into wc, which prints only a count."},
     {t:"The number of lines in the whole file", why:"wc only sees the lines grep passed on."},
     {t:"A new file called wc", why:"A pipe sends output to a command, not a file."}
   ]},
   {id:"t2u6-q31", lesson:"t2u6-l3", level:1, q:"What’s the difference between `>` and `>>`?", options:[
     {t:"`>` overwrites; `>>` appends", ok:true, why:"`>` replaces the file’s contents; `>>` adds to the end. One arrow overwrites, two arrows append."},
     {t:"`>>` replaces; `>` adds", why:"It’s the other way round."},
     {t:"They are the same", why:"The difference is exactly overwrite versus append."},
     {t:"`>>` sends output to two files", why:"It appends to one file."}
   ]},
   {id:"t2u6-q32", lesson:"t2u6-l4", level:2, q:"Kenji runs `grep potatoes harvest.txt` and the prompt returns with no output. What does that mean?", options:[
     {t:"No line contains “potatoes” exactly as typed", ok:true, why:"grep prints nothing when nothing matches. Try `-i` in case of capitals, and check spelling."},
     {t:"grep crashed", why:"A crash would print an error message."},
     {t:"The file is empty", why:"Possibly, but the general meaning is simply “no matches”."},
     {t:"grep needs sudo", why:"Reading your own file needs no special power."}
   ]},
   {id:"t2u6-q33", lesson:"t2u6-l10", level:3, q:"Lucía wants a sorted version of `members.txt`. Which is safest?", options:[
     {t:"`sort members.txt > members-sorted.txt`", ok:true, why:"Writing to a new name leaves the original untouched. Check it, then rename if you like."},
     {t:"`sort members.txt > members.txt`", why:"The shell empties members.txt before sort reads it, so it ends up empty."},
     {t:"`sort members.txt >> members.txt`", why:"That appends a sorted copy under the original, doubling the list."},
     {t:"`sort > members.txt`", why:"sort would wait for keyboard input, and members.txt would already be emptied."}
   ]},
   {id:"t2u6-q34", lesson:"t2u6-l10", level:2, q:"What does `wc -l *.csv` do in a folder with three CSV files?", options:[
     {t:"Shows each CSV file’s line count, plus a total", ok:true, why:"The shell expands `*.csv` into the three names; wc reports each and adds a total."},
     {t:"Counts the number of CSV files", why:"It counts lines inside them. `ls *.csv | wc -l` would count the files."},
     {t:"Merges the files", why:"wc only counts."},
     {t:"Fails, because wc can only take one file at a time", why:"wc accepts many files."}
   ]},
   {id:"t2u6-q35", lesson:"t2u6-l4", level:3, q:"Amara runs `Select-String tomatoes harvest.txt` in PowerShell and gets one more line than `grep tomatoes harvest.txt` gave on her Mac. Why?", options:[
     {t:"Select-String ignores case by default", ok:true, why:"That’s why it also matched “Tomatoes”. grep is case-sensitive unless you add `-i`; Select-String is the opposite and needs `-CaseSensitive`."},
     {t:"PowerShell reads each file twice and repeats a line", why:"It reads once; the difference is case handling."},
     {t:"The Mac’s grep is broken", why:"grep did exactly what it should: case-sensitive matching."},
     {t:"Select-String counts blank lines", why:"Blank lines don’t contain “tomatoes”."}
   ]},
   {id:"t2u6-q36", lesson:"t2u6-l4", level:1, q:"Which key quits `less`?", options:[
     {t:"Q", ok:true, why:"Q returns you to the prompt."},
     {t:"Space", why:"Space shows the next page."},
     {t:"Enter", why:"Enter moves down a line."},
     {t:"/", why:"/ starts a search."}
   ]},
   {id:"t2u6-q37", lesson:"t2u6-l5", level:1, q:"Which is the quickest way to see a summary of a Linux command’s flags?", options:[
     {t:"`command --help`", ok:true, why:"Most GNU tools print their options with --help. `man` gives the full manual."},
     {t:"`help --command`", why:"That isn’t the convention."},
     {t:"`sudo command`", why:"sudo runs the command with full power; it doesn’t explain it."},
     {t:"`command > help.txt`", why:"That runs the command and saves its output."}
   ]},
   {id:"t2u6-q38", lesson:"t2u6-l5", level:1, q:"In a usage line such as `ls [OPTION]... [FILE]...`, what do square brackets mean?", options:[
     {t:"That part is optional", ok:true, why:"Brackets mark optional parts; the dots mean you can give several."},
     {t:"Type the brackets as shown", why:"They’re notation, not something to type."},
     {t:"That part is required", why:"Required parts appear without brackets."},
     {t:"That part needs administrator rights", why:"Brackets say nothing about permissions."}
   ]},
   {id:"t2u6-q39", lesson:"t2u6-l5", level:2, q:"Read this message: `mv: cannot stat 'budget.xlsx': No such file or directory`. What should you check first?", options:[
     {t:"That budget.xlsx is really in this folder", ok:true, why:"mv is speaking, budget.xlsx is what it worked on, and it couldn’t find it. Check the folder and the exact spelling with `pwd` and `ls`, or use Tab."},
     {t:"Whether you need sudo", why:"The problem is a missing name, not permission."},
     {t:"Whether mv is installed", why:"mv ran: it printed the error."},
     {t:"Whether the destination folder is already full", why:"The message is about the source file."}
   ]},
   {id:"t2u6-q40", lesson:"t2u6-l11", level:1, q:"What does `sudo` do?", options:[
     {t:"Runs one command as the administrator (root) account", ok:true, why:"“Superuser do”. Use it only when you understand the command."},
     {t:"Undoes the last command", why:"There’s no undo in the shell."},
     {t:"Shows help for a command", why:"That’s `--help` or `man`."},
     {t:"Makes a command run slower but more safely", why:"It makes a command more powerful, not safer."}
   ]},
   {id:"t2u6-q41", lesson:"t2u6-l11", level:2, q:"Hana types her password after `sudo` and nothing appears on screen. What’s going on?", options:[
     {t:"That’s normal for passwords", ok:true, why:"Most systems show nothing at all while you type a password in the terminal (a few newer ones show a `*` per key). Type it and press Enter."},
     {t:"The keyboard has stopped working", why:"The keys are being read; they just aren’t shown."},
     {t:"She must click the window first", why:"The window already has the input."},
     {t:"Her account has no password", why:"Hidden typing is a deliberate privacy feature."}
   ]},
   {id:"t2u6-q42", lesson:"t2u6-l11", level:3, q:"A pop-up on a website says: “To verify you’re human, press Windows + R, paste this and press Enter.” What should Kenji do?", options:[
     {t:"Close the page without pasting anything", ok:true, why:"It’s a scam to run a command on his computer. Legitimate sites never ask this. The pasted text would run with his permissions."},
     {t:"Paste it, since CAPTCHAs are normal", why:"Real human checks happen in the browser, never in the Run box or a terminal."},
     {t:"Paste it into PowerShell instead of the Run box", why:"Same danger, different window."},
     {t:"Run it as administrator to make sure it works", why:"That would give the attacker full control."}
   ]},
   {id:"t2u6-q43", lesson:"t2u6-l11", level:2, q:"Why is `curl -fsSL https://example.com/install.sh | bash` worth pausing over?", options:[
     {t:"It runs a script you haven’t read", ok:true, why:"It downloads a script and runs it immediately, without you seeing what it does. Safer: download it, read it, check it’s from the official source, then run it."},
     {t:"curl can’t download scripts", why:"It can download any file."},
     {t:"The pipe saves the script to your desktop", why:"The pipe passes it straight to bash; nothing is saved."},
     {t:"It only works on Windows", why:"It’s a bash pipeline, typical on Mac and Linux."}
   ]},
   {id:"t2u6-q44", lesson:"t2u6-l11", level:3, q:"An AI assistant suggests `rm -rf build/ *` to “clean the build folder”. What should Amara notice?", options:[
     {t:"The space before `*` makes it delete everything here too", ok:true, why:"`build/` and `*` are separate arguments: the `*` matches every name here. Ask for an explanation and preview with `echo` first."},
     {t:"Nothing: AI suggestions are always tested before they’re shown", why:"AI tools can produce plausible but harmful commands. Read before running."},
     {t:"`-rf` makes it ask before each file", why:"`-f` means force: no questions."},
     {t:"It only deletes empty folders", why:"`rm -r` deletes folders with all their contents."}
   ]},
   {id:"t2u6-q45", lesson:"t2u6-l11", level:2, q:"In PowerShell, which command does the same job as `grep -v done tasks.txt` (show the lines that **don’t** contain “done”)?", options:[
     {t:"`Select-String done tasks.txt -NotMatch`", ok:true, why:"`-NotMatch` is PowerShell’s version of grep’s `-v`: it keeps the lines that don’t match. (Unlike grep, it also ignores capitals.)"},
     {t:"`grep -v done tasks.txt`", why:"Windows has no `grep` command, so PowerShell can’t find it."},
     {t:"`Select-String done tasks.txt`", why:"That shows the lines that **do** contain “done”: the opposite."},
     {t:"`Get-Content tasks.txt -Tail done`", why:"`-Tail` takes a number of lines from the end. It doesn’t search."}
   ]},
   {id:"t2u6-q46", lesson:"t2u6-l6", level:1, q:"Which command means the same as `ls -l -a`?", options:[
     {t:"`ls -la`", ok:true, why:"Short flags can be joined behind one dash: `-la` is `-l` plus `-a`."},
     {t:"`ls -l-a`", why:"With no space, `-l-a` is one strange word, not two flags. `ls` rejects it."},
     {t:"`ls --la`", why:"Two dashes start a long flag, and there is no long flag called `la`."},
     {t:"`ls la`", why:"Without a dash, `la` is an argument: `ls` looks for a file or folder called `la`."}
   ]},
   {id:"t2u6-q47", lesson:"t2u6-l2", level:1, q:"What does `~` stand for in a path such as `~/Documents`?", options:[
     {t:"Your home folder", ok:true, why:"The shell replaces `~` with your home folder, such as `/home/amara` or `/Users/amara`."},
     {t:"The root of the whole system", why:"The root is `/`. Your home folder is a few levels below it."},
     {t:"Any folder, like a wildcard", why:"`~` always means one folder: your own home folder."},
     {t:"The Documents folder", why:"`Documents` is the part after the slash. `~` is the folder it is inside."}
   ]},
   {id:"t2u6-q48", lesson:"t2u6-l2", level:1, q:"On Windows, which character separates the folders in `C:\\Users\\amara\\Downloads`?", options:[
     {t:"The backslash `\\`", ok:true, why:"Windows uses backslashes between folders. (PowerShell also accepts forward slashes.)"},
     {t:"The colon `:`", why:"The colon comes once, after the drive letter: `C:`."},
     {t:"The space", why:"There are no spaces in this path. Spaces would split it into several words."},
     {t:"The dot `.`", why:"Dots usually come before a file extension, such as `.txt`."}
   ]},
   {id:"t2u6-q49", lesson:"t2u6-l2", level:2, q:"Hana is in `/home/hana`. She types `ls Pictures`, then `pwd`. What does `pwd` print?", options:[
     {t:"`/home/hana`", ok:true, why:"`ls Pictures` only looks inside Pictures. The shell stays where it was."},
     {t:"`/home/hana/Pictures`", why:"That would be true after `cd Pictures`. `ls` doesn’t move you."},
     {t:"`Pictures`", why:"`pwd` always prints the full path from the root."},
     {t:"Nothing, because `ls` changed the folder", why:"`ls` changes nothing, and `pwd` always prints something."}
   ]},
   {id:"t2u6-q50", lesson:"t2u6-l2", level:2, q:"Ana opens Termux on her Android phone and types `pwd`. It prints `/data/data/com.termux/files/home`. What is this folder?", options:[
     {t:"Termux’s own home folder, private to the app", ok:true, why:"Termux keeps its files in its own storage. The phone’s Files app doesn’t show this folder, and Termux can’t see her photos."},
     {t:"The root of her whole phone", why:"The root is just `/`. This path is several levels below it."},
     {t:"The folder with her photos", why:"Termux’s home folder starts empty and is separate from her photos."},
     {t:"An error message", why:"`pwd` printed a path, which is its normal answer."}
   ]},
   {id:"t2u6-q51", lesson:"t2u6-l7", level:2, q:"Juma types `cd Documents`. The prompt comes back with no message. What happened?", options:[
     {t:"The shell moved into Documents", ok:true, why:"`cd` prints nothing when it works. `pwd` will confirm the new place."},
     {t:"It failed, because there was no message", why:"Failures print an error, such as `No such file or directory`."},
     {t:"It listed the files, but they were hidden", why:"`cd` never lists files. Use `ls` for that."},
     {t:"It is still running", why:"The prompt came back, so the command has finished."}
   ]},
   {id:"t2u6-q52", lesson:"t2u6-l3", level:2, q:"In an empty folder, what does `mkdir -p a/b/c` do in bash?", options:[
     {t:"Makes `a`, then `b` inside it, then `c` inside that", ok:true, why:"`-p` (parents) makes every missing folder in the path."},
     {t:"Makes three folders side by side: a, b and c", why:"That would be `mkdir a b c`. The slashes put each folder inside the one before."},
     {t:"Fails, because `a` doesn’t exist", why:"Without `-p` it would fail. `-p` is there to make the missing folders."},
     {t:"Makes an empty file called `c`", why:"`mkdir` makes folders, never files."}
   ]},
   {id:"t2u6-q53", lesson:"t2u6-l3", level:2, q:"`notes.txt` holds three lines. Mei runs `touch notes.txt`. What happens to the three lines?", options:[
     {t:"They stay as they were; only the file’s time changes", ok:true, why:"For a file that exists, `touch` only updates its “last changed” time."},
     {t:"They are deleted, and the file is empty", why:"That’s what `echo … > notes.txt` can do. `touch` never removes contents."},
     {t:"A blank line is added at the end", why:"`touch` doesn’t write anything into the file."},
     {t:"`touch` refuses, because the file exists", why:"`touch` works on existing files; that was its first job."}
   ]},
   {id:"t2u6-q54", lesson:"t2u6-l3", level:1, q:"In PowerShell, which command makes an empty file called `todo.txt`?", options:[
     {t:"`New-Item todo.txt -ItemType File`", ok:true, why:"PowerShell has no `touch`; `New-Item` with `-ItemType File` makes the file."},
     {t:"`touch todo.txt`", why:"PowerShell has no command called `touch`, so it reports an error."},
     {t:"`mkdir todo.txt`", why:"That makes a folder called `todo.txt`, not a file."},
     {t:"`cat todo.txt`", why:"`cat` shows a file that already exists. It doesn’t create one."}
   ]},
   {id:"t2u6-q55", lesson:"t2u6-l3", level:2, q:"Tomás has a shopping list in `list.txt`, 10 lines long. Which command adds `milk` without losing the 10 lines?", options:[
     {t:"`echo \"milk\" >> list.txt`", ok:true, why:"Two arrows add the line to the end and keep what’s there."},
     {t:"`echo \"milk\" > list.txt`", why:"One arrow empties the file first. Only `milk` would be left."},
     {t:"`touch milk list.txt`", why:"That makes an empty file called `milk`, and updates the time on `list.txt`. Nothing is added to the list."},
     {t:"`cat milk >> list.txt`", why:"`cat milk` looks for a file called `milk`, which doesn’t exist, so it only prints an error."}
   ]},
   {id:"t2u6-q56", lesson:"t2u6-l3", level:1, q:"What does `cat notes.txt todo.txt` do?", options:[
     {t:"Prints notes.txt, then todo.txt, one after the other", ok:true, why:"`cat` prints each file it is given, in order. That’s where its name, from “concatenate”, comes from."},
     {t:"Copies notes.txt into todo.txt", why:"That would be `cp notes.txt todo.txt`. `cat` only prints."},
     {t:"Joins the two files into a new file", why:"Nothing is saved unless you add `>` and a new file name."},
     {t:"Gives an error, because cat takes only one file", why:"`cat` takes any number of files."}
   ]},
   {id:"t2u6-q57", lesson:"t2u6-l8", level:2, q:"In bash, there is a folder `drafts` but no `old-drafts`. What does `mv drafts old-drafts` do?", options:[
     {t:"Renames the folder to `old-drafts`, with everything inside it", ok:true, why:"`mv` works on folders without any flag. A new name means a rename."},
     {t:"Fails, because folders need `-r`", why:"`cp` needs `-r` for folders; `mv` doesn’t."},
     {t:"Makes a copy called `old-drafts`", why:"`mv` never copies. Afterwards there is no folder called `drafts`."},
     {t:"Moves `drafts` inside a new folder called `old-drafts`", why:"`mv` doesn’t create folders. That would happen only if `old-drafts` already existed."}
   ]},
   {id:"t2u6-q58", lesson:"t2u6-l8", level:2, q:"Priya wants a copy of `notes.txt` inside her `backup` folder, with the same name, and the original kept where it is. Which command does it?", options:[
     {t:"`cp notes.txt backup/`", ok:true, why:"Source first, then the destination folder. The copy keeps its name, and the original stays."},
     {t:"`cp backup/ notes.txt`", why:"The order is backwards: from comes first, then to."},
     {t:"`mv notes.txt backup/`", why:"That moves the file. The original would no longer be where it was."},
     {t:"`cp -r backup notes.txt`", why:"That tries to copy the whole backup folder to a new name: the wrong way round."}
   ]},
   {id:"t2u6-q59", lesson:"t2u6-l9", level:2, q:"In PowerShell, Yuki types `echo rm *.txt` to preview which files `rm *.txt` would delete. What does she see?", options:[
     {t:"`rm` and `*.txt`, each on its own line: no preview", ok:true, why:"In PowerShell, each command handles wildcards itself, and `echo` doesn’t. To preview, use `ls *.txt` or `Remove-Item *.txt -WhatIf`."},
     {t:"A list of the .txt files, as in bash", why:"That’s bash, where the shell expands `*.txt` before `echo` runs. PowerShell doesn’t."},
     {t:"The .txt files are deleted", why:"`echo` only prints; it never deletes."},
     {t:"An error, because `*` isn’t allowed in PowerShell", why:"PowerShell commands such as `ls` and `Remove-Item` accept `*`; `echo` just prints it as it is."}
   ]},
   {id:"t2u6-q60", lesson:"t2u6-l4", level:1, q:"`guests.txt` has 40 names, one per line. What does `wc -l guests.txt` print?", options:[
     {t:"`40 guests.txt`", ok:true, why:"`-l` counts lines, and `wc` adds the file name after the number."},
     {t:"The first 40 lines of the file", why:"That would be `head -n 40`. `wc` only counts."},
     {t:"The number of words in the file", why:"That’s `wc -w`. `-l` counts lines."},
     {t:"The size of the file in bytes", why:"That’s `wc -c`. `-l` counts lines."}
   ]},
   {id:"t2u6-q61", lesson:"t2u6-l10", level:1, q:"`nums.txt` holds one number per line. Which command shows them from smallest to largest, by size?", options:[
     {t:"`sort -n nums.txt`", ok:true, why:"`-n` makes sort compare numbers by size, smallest first."},
     {t:"`sort nums.txt`", why:"Without `-n`, sort compares characters, so `100` comes before `9`."},
     {t:"`sort -r nums.txt`", why:"`-r` reverses the order, and without `-n` it still compares characters."},
     {t:"`head -n nums.txt`", why:"`head -n` needs a number of lines; it doesn’t sort anything."}
   ]},
   {id:"t2u6-q62", lesson:"t2u6-l10", level:2, q:"Each line of `harvest.txt` is day, crop, kilograms, name. What does `sort -k3 -n -r harvest.txt | head -n 1` show?", options:[
     {t:"The line with the largest number of kilograms", ok:true, why:"`-k3 -n -r` sorts by the 3rd word as a number, largest first, and `head -n 1` keeps the top line."},
     {t:"The line with the smallest number of kilograms", why:"That would be without `-r`."},
     {t:"The first line of the file, unsorted", why:"The pipe passes the sorted lines to `head`, not the file as it is."},
     {t:"The third line of the file", why:"`-k3` means the 3rd word of each line, not the 3rd line."}
   ]},
   {id:"t2u6-q63", lesson:"t2u6-l10", level:3, q:"Kenji wants the bean lines of `harvest.txt` saved in a new file, `beans.txt`. Which command does it safely?", options:[
     {t:"`grep beans harvest.txt > beans.txt`", ok:true, why:"`>` sends grep’s output into the new file. `harvest.txt` is only read."},
     {t:"`grep beans harvest.txt | beans.txt`", why:"A pipe needs a command on its right. The shell would look for a program called `beans.txt`."},
     {t:"`grep beans beans.txt > harvest.txt`", why:"The names are swapped: this empties `harvest.txt` and searches a file that doesn’t exist."},
     {t:"`grep beans harvest.txt >> harvest.txt`", why:"That adds the bean lines to the end of the log itself, so they appear twice there."}
   ]},
   {id:"t2u6-q64", lesson:"t2u6-l5", level:1, q:"You opened a manual page with `man grep`. How do you search it for `-v`?", options:[
     {t:"Type `/-v` and press Enter", ok:true, why:"In `man` and `less`, `/` starts a search. Q quits."},
     {t:"Press Ctrl + F", why:"That’s the search key in many apps, but not in `man`."},
     {t:"Type `grep -v`", why:"Inside the manual viewer, typed words are keys for the viewer, not commands."},
     {t:"Press Q, then type `-v`", why:"Q quits the manual. Then `-v` alone is not a command."}
   ]},
   {id:"t2u6-q65", lesson:"t2u6-l5", level:2, q:"Amara has just installed a new tool. Typing its name gives `command not found`, and the spelling is right. What should she try first?", options:[
     {t:"Close the terminal, open a new one, and try again", ok:true, why:"A terminal that was open before the install may not know where to find the new tool yet. If that doesn’t help, check the tool’s install guide."},
     {t:"Put `sudo` in front of the name", why:"`sudo` adds power; it doesn’t help the shell find a program."},
     {t:"Delete the tool’s folder with `rm -rf`", why:"That destroys the install without solving anything."},
     {t:"Reinstall the whole operating system", why:"Far more than needed. A new terminal window usually fixes it."}
   ]},
   {id:"t2u6-q66", lesson:"t2u6-l5", level:2, q:"Ben sees `ls: invalid option -- 'z'`. What does it mean?", options:[
     {t:"`ls` doesn’t know a flag called `-z`", ok:true, why:"“invalid option” means a flag the command doesn’t understand. `ls --help` or `man ls` lists the real ones."},
     {t:"There is no file called z", why:"That would say `No such file or directory`."},
     {t:"He isn’t allowed to list this folder", why:"That would say `Permission denied`."},
     {t:"The folder is empty", why:"An empty folder gives no message at all; `ls` just prints nothing."}
   ]}
  ]
});

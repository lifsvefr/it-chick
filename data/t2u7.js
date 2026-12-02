/* Track 2 · Unit 7 · Git and GitHub */
ICA.addUnit({
  id:"t2u7", track:"t2", n:7, title:"Git and GitHub", icon:"🌿",
  blurb:"Git keeps the whole history of a project, so you can save meaningful versions, try ideas on branches and undo mistakes calmly. GitHub is one place to share that history with others. Every lesson has tasks you do on GitHub’s website, on a phone or a computer, and Git commands to type on a computer. You go from your first commit to your first pull request without losing work.",
  goals:[
    "Explain what version control is, and how Git (a program) differs from GitHub (a website). Set Git up with a private commit email",
    "Make commits with `git add` and `git commit`, read history with `git log` and `git diff`, and undo mistakes with the safe tool for each situation",
    "Create branches, merge them, and resolve a merge conflict calmly, on a computer and on GitHub’s website",
    "Connect a repository to GitHub and sign in safely. Push, clone and pull, and update a GitHub Pages site",
    "Work with others through pull requests, reviews and issues, and keep secrets and clutter out with `.gitignore`"
  ],
  read:[
    {book:"progit", where:"Chapter 1, “Getting Started”; Chapter 2, “Git Basics”; Chapter 3, “Git Branching” (3.1–3.3); Chapter 6, “GitHub” (6.1–6.2)", note:"The official Git book, free online. Chapters 1–3 are the core of this unit."},
    {book:"swc", where:"Version Control with Git: episodes 1–9, “Automated Version Control” to “Conflicts”, then 11, “Licensing”", note:"A hands-on workshop that follows two researchers through the same steps as this unit."},
    {book:"missing", where:"2026 lecture “Version Control and Git”", note:"Faster and deeper: it explains how Git stores snapshots and commits, which every command is built on."},
    {book:"ghdocs", where:"Get started → Git basics (Set up Git, About remote repositories, Ignoring files); Pull requests; Issues"}
  ],
  lessons:[
  /* ===================== LESSON 1 · What version control is (id l1) ===================== */
  {id:"t2u7-l1", title:"What version control is", minutes:60,
   hook:{q:"You’re on a long train ride with no internet. You have Git installed on your laptop and a project you also keep on GitHub. What can you do with Git until you’re back online?", options:["Nothing: Git needs a connection to GitHub to work","Only read the history; saving new versions needs GitHub","Almost everything: save new versions and read the whole history. Only copying work to or from GitHub has to wait","Edit files, but Git can’t record anything until you reconnect"], answer:2, reveal:"Almost everything. Git is a program that runs on your own computer, and your copy of the project holds its complete history. GitHub is a separate website where you can keep another copy and share it. Only the steps that copy work to or from GitHub need a connection. This lesson separates Git from GitHub and shows what a saved version, a commit, really is. Then you make your first commits on GitHub’s website, on your phone or a computer."},
   goals:[
     "Explain what problem version control solves",
     "Tell Git (a program on your computer) apart from GitHub (a website)",
     "Say what a repository and a commit are, and name the four things a commit records",
     "Make a repository and two commits on GitHub’s website, then read their history"
   ],
   learn:[
    {h:"The “final_v2_REAL.docx” problem", body:[
      {lead:"Most of us have a folder that looks like this: `report.docx`, `report_final.docx`, `report_final_v2.docx`, `report_final_v2_REAL.docx`."},
      "**Time for this lesson:** about 20 minutes of reading and about 40 minutes of practice: three short **Your turn** tasks, the Try questions and the check questions. Everything **works on a phone**, in your browser.",
      "Each copy in that folder said “keep this version, just in case”. That works until you need answers. Which copy did the printer get? What changed between v2 and REAL? Who removed the paragraph about the budget, and why? The file names can’t tell you.",
      "**[[version-control|Version control]]** is a system that answers those questions. You keep **one** set of files. The system keeps a history of the versions you choose to save. For each version it records what changed, when, who changed it, and a short note saying why. You can look at any earlier version or bring it back.",
      "You may know a simple kind already: the [[version-history|version history]] in online documents, which saves a version every few minutes on its own. That is good for one document. People who build websites and programs need more:",
      {list:[
        "**Whole projects at once.** A website is many files (HTML, CSS, images) that must match each other. A useful version records all of them together.",
        "**Versions you choose, with reasons.** One version called “Fix broken menu link” is more useful than 300 automatic saves.",
        "**Several lines of work at the same time.** You can try a new design without breaking the working site, then combine the two.",
        "**Many people, many computers.** Everyone’s changes can be combined, and you can see who did what."
      ]},
      "**[[git|Git]]** does all of this. It is the most widely used version control system for code. It is free and open source, which means anyone may use it and read its code. It works for any project made of text files: websites, programs, notes, and data in CSV files.",
      {key:"Version control replaces “many copies with hopeful names” with one set of files plus a history of saved versions. Each version has a note saying what changed and why."}
    ]},
    {h:"Git is not GitHub", body:[
      "These two names cause more confusion than anything else in this unit, so let’s separate them now.",
      {list:[
        "**Git** is a **program**. You install it on a computer. It keeps the history of your project in a [[hidden-file|hidden folder]] inside the project. It needs no account and no internet connection. Linus Torvalds created it in 2005 to manage the Linux kernel (the core of the Linux system), and many volunteers have worked on it since.",
        "**[[github|GitHub]]** is a **website**, run by a company, where you can store a copy of a Git project online, share it, and work on it with other people. It adds things Git doesn’t have: a web page for every project, discussions, reviews, and website hosting with GitHub Pages."
      ]},
      "An analogy: Git is like your camera, and GitHub is like a photo-sharing website. The camera works perfectly well on its own. The website is where you put copies to share them. And there is more than one such website:",
      {table:[
        ["Service","Run by","Notes"],
        ["GitHub","GitHub, a Microsoft company","The largest; free public and private projects; GitHub Pages"],
        ["GitLab","GitLab Inc.","Also offers the software to run your own server"],
        ["Codeberg","Codeberg e.V., a German non-profit","Community-run, for free and open-source projects"],
        ["Bitbucket","Atlassian","Common in companies that use Atlassian’s other tools"]
      ]},
      "All of them store ordinary Git projects, so the Git commands in this unit work with any of them. This unit uses GitHub because you already have an account from Unit 5, where you published a site with [[github-pages|GitHub Pages]].",
      {tip:"GitHub’s website runs Git for you behind the scenes. In Unit 5, each time you uploaded files and pressed the commit button, GitHub saved a version with Git. In this lesson you do that on purpose, and then you read the history it builds."}
    ]},
    {h:"Repositories and commits", body:[
      "A **[[repository|repository]]** (or **repo**) is a project folder that Git looks after. On your computer it looks like any other folder, with one addition: a hidden folder called `.git` inside it. That is where Git stores the history. If you delete `.git`, the folder becomes an ordinary folder again, with only the current files and no history.",
      "A **[[commit-git|commit]]** is one saved version of the **whole project**: a snapshot of every file in it, as they were at that moment. Each commit also records four things:",
      {list:[
        "**A message** you write, such as “Add opening hours to home page”.",
        "**The author**: a name and an email address, plus the date and time.",
        "**Its parent**: the commit that came just before it. These links turn separate snapshots into a history.",
        "**A unique ID**, called a [[commit-hash|hash]]. It is 40 characters long (digits and the letters a to f), such as `aa74433f218d081470d3bf8bba33b34058196137`. Git works it out from the commit’s contents. People usually use only the first seven characters: `aa74433`."
      ]},
      {fig:'<svg viewBox="0 0 340 314"><defs><marker id="t2u7a1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><circle class="d-lup" cx="20" cy="30" r="9" stroke-width="2"/><text class="mono" x="40" y="26">aa74433</text><text x="110" y="26">Add About page</text><rect class="d-sage" x="40" y="36" width="92" height="26" rx="5" stroke-width="1.5"/><text x="86" y="54" text-anchor="middle">index.html</text><rect class="d-panel" x="140" y="36" width="92" height="26" rx="5" stroke-width="1.5"/><text x="186" y="54" text-anchor="middle">style.css</text><rect class="d-sage" x="240" y="36" width="92" height="26" rx="5" stroke-width="1.5"/><text x="286" y="54" text-anchor="middle">about.html</text><path class="d-ink" d="M20,41 L20,113" stroke-width="2" marker-end="url(#t2u7a1)"/><circle class="d-lup" cx="20" cy="126" r="9" stroke-width="2"/><text class="mono" x="40" y="122">6c5e38a</text><text x="110" y="122">Change meeting time</text><rect class="d-sage" x="40" y="132" width="92" height="26" rx="5" stroke-width="1.5"/><text x="86" y="150" text-anchor="middle">index.html</text><rect class="d-panel" x="140" y="132" width="92" height="26" rx="5" stroke-width="1.5"/><text x="186" y="150" text-anchor="middle">style.css</text><path class="d-ink" d="M20,137 L20,209" stroke-width="2" marker-end="url(#t2u7a1)"/><circle class="d-lup" cx="20" cy="222" r="9" stroke-width="2"/><text class="mono" x="40" y="218">e5a98f1</text><text x="110" y="218">Add home page</text><rect class="d-sage" x="40" y="228" width="92" height="26" rx="5" stroke-width="1.5"/><text x="86" y="246" text-anchor="middle">index.html</text><rect class="d-sage" x="140" y="228" width="92" height="26" rx="5" stroke-width="1.5"/><text x="186" y="246" text-anchor="middle">style.css</text><rect class="d-sage" x="10" y="274" width="18" height="14" rx="3" stroke-width="1.5"/><text class="s" x="36" y="286">new or changed: Git stores this version</text><rect class="d-panel" x="10" y="294" width="18" height="14" rx="3" stroke-width="1.5"/><text class="s" x="36" y="306">unchanged: Git reuses the copy it has</text></svg>', alt:"Three commits, newest at the top, each pointing down to its parent. The oldest, e5a98f1, Add home page, has index.html and style.css, both new. The next, 6c5e38a, Change meeting time, has a changed index.html and an unchanged style.css. The newest, aa74433, Add About page, has a changed index.html, an unchanged style.css and a new about.html. A key says new or changed files are stored, and unchanged files reuse the copy Git already has.", cap:"Each commit is a snapshot of the whole project and points to its parent. Unchanged files aren’t stored again, so snapshots are small."},
      "“A snapshot of everything” sounds wasteful, but it isn’t. If a file didn’t change, the new commit simply points to the copy Git already stored. Git also compresses what it keeps, so a small website’s complete history is often smaller than one phone photo.",
      {warn:"Git is built for **text** files, where it can show line-by-line changes. It can store images, Word files and PDFs too, but it can’t show what changed inside them, and large ones make the repository big. For those, cloud storage with version history is often the better tool."}
    ]},
    {h:"Your turn: a repository on GitHub", body:[
      "Now make a repository and two commits yourself. You need your GitHub account from Unit 5 and a browser. Everything here works on a phone or a computer.",
      {tip:"**If a button is missing on your phone.** GitHub’s pages fit small screens, but now and then a menu is hidden. If you can’t find a button from these steps, switch your browser to the desktop version of the page. In Chrome on Android, tap **⋮** and check **Desktop site**. In Safari on iPhone, tap **aA** in the address bar and choose **Request Desktop Website**."},
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      {ol:[
        "Sign in at **github.com**. Then open the address **github.com/new**. (On a computer you can also select **+** at the top right, then **New repository**.)",
        "In **Repository name**, type `git-practice`.",
        "Under visibility, choose **Private**. A private repository can be seen only by you and by people you invite. That is right for practice.",
        "Turn **Add README** on. A **README** is a short text file that describes the project; GitHub shows it on the repository’s front page.",
        "Tap **Create repository**."
      ]},
      "**Expected result:** a page called `git-practice` with one file, `README.md`, and the words **git-practice** shown under the file list. GitHub has already made your first commit: it saved the new README.",
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      {ol:[
        "Tap **README.md** to open it. Tap the **pencil** button (Edit this file) at the top right of the file.",
        "Tap at the end of the text, start a new line, and type: `I am learning Git, one commit at a time.`",
        "Tap **Preview** above the text, then turn on **Show diff**. Your new line has a green background: green means **added**.",
        "Tap **Commit changes…**. In **Commit message**, type `Add a line about learning Git`.",
        "Leave **Commit directly to the main branch** selected, and tap **Commit changes**."
      ]},
      "**Expected result:** the README now shows your sentence. You have just made a commit with your own message.",
      {h:"Your turn 3 · works on a phone · about 6 minutes"},
      "Predict first: how many commits does `git-practice` have now? Write your answer down, then check.",
      {ol:[
        "Go back to the repository’s front page (tap **git-practice** at the top).",
        "Near the top of the file list, find the clock icon with the word **Commits**, and tap it. This is the repository’s history.",
        "Count the commits, and read each message. Find the short hash (seven characters) on each row.",
        "Tap your commit, **Add a line about learning Git**. Its page shows the green line you added. Look for the word **parent**, followed by a short hash: it is the hash of the commit before yours."
      ]}
    ]},
    {h:"What you just saw", body:[
      "Your history has **two** commits, newest first:",
      {table:[
        ["Commit","Who made it","What it saved"],
        ["Add a line about learning Git","You, with the pencil and **Commit changes**","README.md with your new line"],
        ["Initial commit","GitHub, when you turned on **Add README**","The first README.md"]
      ]},
      "Your commit’s **parent** is the **Initial commit**. The Initial commit has no parent, because nothing came before it. Every later commit will point back to the one before it, and that chain of parents is the history.",
      "Notice what you did **not** do: you didn’t save copies called `README_v2.md`. There is still one file. The old version is kept in the history, and GitHub can show you exactly what changed.",
      {h:"Common misconceptions"},
      {list:[
        "**“Git and GitHub are the same thing.”** Git is a program; GitHub is one website for sharing Git repositories. You can use Git with no account at all.",
        "**“Git saves my work automatically.”** It doesn’t. Git records a version only when you make a commit. Your editor saves files; Git saves the snapshots you choose.",
        "**“Git is only for programmers.”** It suits anything made of text files: websites, notes, data, writing.",
        "**“Every commit stores a full copy of every file, so the history gets huge.”** Unchanged files are reused, and everything is compressed."
      ]}
    ]}
   ],
   try:[
    {id:"t2u7-l1-x1", type:"mcq", after:0, q:"Fatima keeps `budget.xlsx`, `budget_old.xlsx`, `budget_final.xlsx` and `budget_final_fixed.xlsx`. Which question is version control specifically designed to answer that her file names can’t?", options:[
      {t:"What exactly changed, who changed it and why", ok:true, why:"Right. Each commit records the changes, the author, the date and a message, so the history explains itself."},
      {t:"How to make the spreadsheet calculate faster", why:"Version control records versions; it has nothing to do with how fast a spreadsheet calculates."},
      {t:"How to stop anyone else from opening the file", why:"That’s about permissions and sharing, not version history."},
      {t:"How to make the file smaller", why:"Git compresses its own storage, but making a file smaller isn’t its purpose."}
    ]},
    {id:"t2u7-l1-x2", type:"sort", after:1, q:"Git or GitHub? Sort each statement.", buckets:["Git (the program)","GitHub (the website)"], items:[
      {t:"Installed on your computer and works without internet", b:0, why:"Git is a program that runs locally; it needs no connection."},
      {t:"Has a web page for each project, with discussions and reviews", b:1, why:"Project pages, discussions and reviews are features of the hosting website."},
      {t:"Keeps the project’s history in a hidden `.git` folder", b:0, why:"The `.git` folder is how Git stores history on your computer."},
      {t:"Can publish a website with Pages", b:1, why:"GitHub Pages is a GitHub service, not part of Git."},
      {t:"Created in 2005 to manage the Linux kernel", b:0, why:"Git was created in 2005 by Linus Torvalds."},
      {t:"Needs an account before you can store your own projects there", b:1, why:"Git needs no account. GitHub, like GitLab or Codeberg, is a service you sign up for and sign in to."}
    ]},
    {id:"t2u7-l1-x3", type:"match", after:2, q:"Match each part of a commit with what it’s for.", pairs:[
      ["The message","Says in words what changed and why","You write it, and it’s what you’ll read when you look back through the history."],
      ["The hash, such as `1413f5f`","A unique ID for referring to exactly this commit","Worked out from the commit’s contents, so no two commits share one. Commands use it to point at a commit."],
      ["The parent","Links the commit to the one before it, forming the history","Without parent links, commits would be unrelated snapshots rather than a history."],
      ["The author","Records who made the change, with a name and email","Taken from your `user.name` and `user.email` settings."]
    ]},
    {id:"t2u7-l1-x4", type:"mcq", after:2, q:"Kenji’s project has 40 files. He changes one line in one file and makes a commit. What does Git store for the 39 files he didn’t touch?", options:[
      {t:"Nothing new: the commit points to the copies Git already has", ok:true, why:"Right. A commit is a snapshot of the whole project, but unchanged files are reused rather than stored again."},
      {t:"A full new copy of each, which is why Git repositories grow quickly", why:"Git reuses unchanged content and compresses what it stores, so history stays small."},
      {t:"Nothing at all: the commit only knows about the one changed file", why:"The commit does include all 40 files in its snapshot; it just reuses stored copies for the unchanged ones."},
      {t:"A list of differences, so the old files must be rebuilt step by step", why:"Git’s model is snapshots, not chains of differences: every commit describes the complete project. Git can show differences, and it compresses its storage behind the scenes, but that never changes what a commit is."}
    ]},
    {id:"t2u7-l1-x9", type:"number", after:4, q:"Lucía creates a new repository on GitHub with **Add README** turned on. Then she edits the README and commits. Later she edits it again and commits again. How many commits does her history show?", answer:3, tol:0, unit:"commits", why:"Turning on **Add README** makes the first commit (GitHub calls it “Initial commit”). Each of her two edits adds one more: 1 + 2 = **3**.", wrongs:[
      {v:2, tol:0, why:"Don’t forget the commit GitHub makes when it creates the repository with a README. That is the first one."},
      {v:1, tol:0, why:"Each **Commit changes** makes a new commit. Git keeps every one; it doesn’t replace the old commit."},
      {v:4, tol:0, why:"Creating the repository makes one commit, not two. Then her two edits make two more: 3 in all."}
    ]},
    {id:"t2u7-l1-x8", type:"explain", after:4, q:"A classmate says: “I don’t want my project online, so I can’t use Git.” Explain why that is a misunderstanding.", hint:"Think of a camera and a photo-sharing website.", model:"Git and GitHub are different things. Git is a program you install on your own computer. It keeps your project’s history in a hidden `.git` folder inside the project. It records snapshots called commits, each with a message saying what changed. It works perfectly well offline and alone. GitHub is one website, run by a company. You can choose to store a copy of a Git project there to share it, back it up or work with others. There are other such sites. It is like a camera and a photo-sharing site: nothing goes online unless you send it there.", points:["Says Git is a program on your own computer", "Says Git keeps the history (commits) locally and works offline", "Says GitHub is one website for storing a copy online", "Says nothing goes online unless you choose to send it"]}
   ],
   apply:{intro:"Read a real project’s history, the same way you read your own. This works on a phone or a computer.", tasks:[
     {t:"Read a real project’s history (works on a phone, about 10 minutes)", how:["In a browser, open one of your own repositories from Unit 5, or any public project on GitHub.","Tap the clock icon with the word **Commits** near the top of the file list.","Pick three commits. For each, read the message, the author, the date and the short hash. Open one and look at the green (added) and red (removed) lines.","Decide which of the three messages would help someone most in a year’s time, and why."], write:"Copy one clear commit message and one unclear one. What makes the difference?"}
   ], proof:"A private `git-practice` repository with two commits, and notes on three commits you read in another project."},
   read:[
     {book:"progit", where:"Chapter 1, “Getting Started”: 1.1 About Version Control, 1.3 What is Git?"},
     {book:"swc", where:"Version Control with Git → “Automated Version Control”"},
     {book:"missing", where:"“Version Control and Git” → “Git’s data model” (“Snapshots” and “Modeling history: relating snapshots”)", note:"Goes deeper into how snapshots and commits fit together."}
   ]
  },
  /* ===================== LESSON 2 · Installing and setting up Git (id l6) ===================== */
  {id:"t2u7-l6", title:"Installing and setting up Git", minutes:65,
   hook:{q:"Which of these does Git need before you can save your first commit on a computer?", options:["A GitHub account","An internet connection","Your name and an email address","A paid license"], answer:2, reveal:"Your name and an email address. Every commit records who made it, so Git asks you to set them once. It needs no account, no internet connection and no license. In this lesson you install Git on a computer, introduce yourself to it, and keep your real email address private. The phone tasks set up the GitHub side."},
   goals:[
     "Install Git on a Windows, Mac or ChromeOS computer and check it with `git --version`",
     "Keep your email private with GitHub’s noreply address",
     "Set your name, email and default branch name with `git config --global`, and check them",
     "Know the options that need no typed commands: GitHub Desktop, code editors and the website"
   ],
   learn:[
    {h:"Git runs in a terminal", body:[
      {lead:"Git is a program without windows or buttons. You use it by typing commands in a terminal."},
      "**Time for this lesson:** about 15 minutes of reading and about 50 minutes of practice. Two **Your turn** tasks **work on a phone**. Two **need a computer**: Windows 10 or 11, a Mac, or a Chromebook. If you have only a phone today, do the phone tasks now and the computer tasks later.",
      "Unit 6 introduced the [[terminal|terminal]]: a window where you type a command, press [[kbd:Enter]], and read the answer the computer prints. In this unit, each command is shown on its own, and its output is shown in a second box below it, like this:",
      {code:"git --version", lang:"sh", label:"Type this"},
      {code:"$ git --version\ngit version 2.43.0", lang:"txt", label:"Output"},
      {list:[
        "The first box is what **you type**. Type it exactly, then press [[kbd:Enter]].",
        "In the output box, the line that starts with `$` repeats the command, so you can see which command printed what. Don’t type the `$`: it stands for the [[prompt|prompt]], the text your terminal shows when it is ready for a command. On your computer the prompt may look different, such as `PS C:\\Users\\Amara>` in PowerShell.",
        "The lines after it are what Git printed. Your version number will probably be higher than `2.43.0`. Any version from the last few years is fine for this unit."
      ]},
      "On Windows, the commands in this unit work the same in **PowerShell** and in **Git Bash**, a terminal that comes with Git. Where they differ, the lesson says so."
    ]},
    {h:"Installing Git", body:[
      "Git is a program, so you install it once per computer:",
      {table:[
        ["Device","How to get Git"],
        ["Windows 10 or 11","Install **Git for Windows** from git-scm.com. It adds Git to PowerShell and also installs **Git Bash**. It includes **Git Credential Manager**, which will sign you in to GitHub later (Lesson 7)."],
        ["Mac","Open **Terminal** and type `git --version`. If Git isn’t there, macOS offers to install Apple’s **command line developer tools**, which include Git."],
        ["Chromebook","Turn on the **Linux development environment** (Settings → About ChromeOS → Developers). Then install Git in its Terminal app (steps below). Some school and work Chromebooks don’t allow Linux."],
        ["Phone or tablet","Git doesn’t come with phones. Use GitHub’s website: every lesson has phone tasks there."]
      ]},
      {h:"Your turn 1 · needs a computer · about 15 minutes"},
      {ol:[
        "**Windows:** open **git-scm.com** and go to the **Windows** download page. Download the installer for 64-bit Windows and run it. The default choices are fine: keep selecting **Next**, then **Install**.",
        "**Mac:** open **Terminal** (press [[kbd:Cmd]] + [[kbd:Space]] and type Terminal). Type `git --version` and press [[kbd:Return]]. If a window offers to install the **command line developer tools**, select **Install** and wait. It can take several minutes.",
        "**Chromebook:** open **Settings → About ChromeOS → Developers**. Next to **Linux development environment**, select **Set up** and follow the steps. Open the **Terminal** app and choose **penguin**. Type `sudo apt update`, press [[kbd:Enter]], then `sudo apt install git` and answer `Y`.",
        "Open a terminal (on Windows: **PowerShell**, found by searching in Start). Type `git --version` and press [[kbd:Enter]]."
      ]},
      "**Expected result:** one line that starts with `git version` and a number. If you see “not recognized” or “command not found” instead, close the terminal, open a new one, and try again. A terminal that was already open before the install doesn’t know about Git yet.",
      {warn:"[[sudo|`sudo`]] (on ChromeOS and Linux) runs one command with administrator rights. It is right for installing software from your system’s own package list, as above. Don’t put `sudo` in front of Git commands, or in front of anything a stranger tells you to paste."}
    ]},
    {h:"Your commit email is public", body:[
      "Every commit records an author: a name and an email address. Here is something many people learn too late: **the email in your commits is public** once you share them. Anyone can read it in the history of a public repository, and spammers collect these addresses.",
      "GitHub gives every account a private **[[noreply-email|noreply address]]** for this reason. It looks like `12345678+amara-m@users.noreply.github.com`: your account’s ID number, a plus sign, your username, then `@users.noreply.github.com`. (Accounts made before July 18, 2017 may see a shorter form without the number.) Commits made with it still link to your GitHub account, but your real address stays hidden.",
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      {ol:[
        "Sign in to GitHub and open the address **github.com/settings/emails**. (Or tap your profile picture at the top right, then **Settings**, then **Emails** in the **Access** section.)",
        "Check **Keep my email addresses private**.",
        "Under that box, GitHub now shows your noreply address. Copy it into your phone’s notes app, or write it down. You need it in Your turn 3."
      ]},
      "**Expected result:** a note with an address that ends in `@users.noreply.github.com`. From now on, commits you make on GitHub’s website also use this address."
    ]},
    {h:"Tell Git who you are", body:[
      "On a computer, you tell Git your name and email with `git config`. You do this **once per computer**. Here is what Amara typed:",
      {code:'git config --global user.name "Amara Mensah"\ngit config --global user.email "12345678+amara-m@users.noreply.github.com"\ngit config --global init.defaultBranch main', lang:"sh", label:"Three commands, one per line"},
      "Each line prints nothing when it works. Silence is success here. What each part means:",
      {list:[
        "`git config` changes a Git setting. The setting’s name comes next, then its value.",
        "`--global` means “for every repository on this computer”, not just one.",
        "`user.name` is the name shown on your commits. It doesn’t have to match your GitHub username; most people use the name they’re known by. The quotes keep a name with a space together.",
        "`user.email` is the email shown on your commits. Use your noreply address.",
        "`init.defaultBranch main` gives new repositories a first **branch** called `main`, the same name GitHub uses. A branch is one line of commits; Lesson 5 explains branches. Without this setting, many versions of Git use the name `master` and print a long hint about it."
      ]},
      "To check your settings, ask Git to list them:",
      {code:"git config --global --list", lang:"sh", label:"Type this"},
      {code:"$ git config --global --list\nuser.name=Amara Mensah\nuser.email=12345678+amara-m@users.noreply.github.com\ninit.defaultbranch=main", lang:"txt", label:"Output", cap:"Git shows setting names in small letters, so `init.defaultBranch` appears as `init.defaultbranch`. It’s the same setting."},
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "Prepare your commands now, so they are ready for your computer. In your notes app, write the three `git config` lines above with **your** name and **your** noreply address inside the quotes. Use straight quotes (`\"`), not curly ones (“ ”). Most phone keyboards add curly quotes, so check each one.",
      {h:"Your turn 4 · needs a computer · about 5 minutes"},
      {ol:[
        "In your terminal, type your three `git config` lines, pressing [[kbd:Enter]] after each. Each one prints nothing.",
        "Type `git config --global --list` and press [[kbd:Enter]]."
      ]},
      "**Expected result:** three lines, `user.name=…`, `user.email=…` and `init.defaultbranch=main`, with your own name and noreply address. A typo? Run the same `git config` line again with the right value; the new value replaces the old one.",
      {tip:"Changing your email later only affects **future** commits. Commits already made keep the address they were made with, so set this up before you share anything."}
    ]},
    {h:"If you’d rather not type commands", body:[
      "The command line is worth learning, because it works the same on every computer and every guide uses it. But you don’t need it to use Git:",
      {list:[
        "**GitHub Desktop** is GitHub’s free app for **Windows and macOS** (not ChromeOS or Linux). It shows your changed files, lets you choose what goes into a commit, write a message and send your commits to GitHub, all with buttons.",
        "**Code editors** such as VS Code have Git built in: a **Source Control** panel lists your changes and makes commits, using the Git you installed.",
        "**GitHub’s website** can edit files, make commits and more in any browser, including a phone’s. The **GitHub Mobile** app (iPhone and Android) is mainly for following and reviewing work, and for notifications."
      ]},
      "All of these do the same things underneath. This unit teaches the ideas with commands, because once you understand them, the buttons in every app make sense.",
      {h:"Common misconceptions"},
      {list:[
        "**“Git uses my GitHub username automatically.”** Git on your computer knows nothing about your GitHub account. You set `user.name` and `user.email` yourself.",
        "**“My commit email is private.”** It’s public in any history you share. Use your noreply address.",
        "**“No output means the command failed.”** For `git config`, no output means it worked. Errors are always printed.",
        "**“I need the newest version of Git.”** Any version from the last few years works for this unit."
      ]}
    ]}
   ],
   try:[
    {id:"t2u7-l6-x1", type:"mcq", after:0, q:"A lesson shows this output box:\n\n`$ git --version`\n`git version 2.43.0`\n\nWhat should Kofi type in his terminal?", options:[
      {t:"`git --version`", ok:true, why:"Right. The `$` stands for the prompt, which the terminal shows by itself. The second line is what Git prints back."},
      {t:"`$ git --version`", why:"The `$` is the prompt, shown by the terminal. If you type it, the terminal tries to run a command called `$`."},
      {t:"Both lines, one after the other", why:"Only the first line is a command. The second line, `git version 2.43.0`, is Git’s answer."},
      {t:"`git version 2.43.0`", why:"That is the output Git printed, not a command. Kofi’s own version number may also be different."}
    ]},
    {id:"t2u7-l1-x6", type:"mcq", after:2, q:"Lucía set `user.email` to her personal address and has made commits. She’s about to share the repository publicly. What should she know?", options:[
      {t:"Her address is visible in those commits", ok:true, why:"Right. The email is stored in each commit. She should switch to her noreply address now; changing the setting only affects commits made afterwards."},
      {t:"GitHub hides the author email in public repositories automatically", why:"Commit authors, including email addresses, can be read by anyone who looks at or downloads the history."},
      {t:"Changing the setting now will update the email in all her old commits", why:"Settings apply to new commits only. Existing commits keep the email they were made with."},
      {t:"The email doesn’t matter because Git never uses it", why:"Git records it in every commit, and GitHub uses it to link commits to accounts."}
    ]},
    {id:"t2u7-l6-x2", type:"mcq", after:3, q:"Ivo ran `git config --global user.email \"ivo@example.com\"` and nothing was printed. What does that mean?", options:[
      {t:"The setting was saved: `git config` prints nothing when it works", ok:true, why:"Right. Git prints a message only when something goes wrong. `git config --global --list` shows the saved value."},
      {t:"It failed, because Git always confirms a change", why:"`git config` is silent on success. Errors are always printed, so silence is good news here."},
      {t:"It saved the setting for one repository only", why:"`--global` saves it for every repository on this computer."},
      {t:"It will be saved after he restarts the computer", why:"Settings are saved at once, in a settings file. No restart is needed."}
    ]},
    {id:"t2u7-l1-x5", type:"order", after:3, q:"Lucía has already copied her GitHub noreply address. Put the rest of her first-time setup on a new laptop in order.", items:[
      {t:"Install Git (or turn on Linux on a Chromebook, then install it)", why:"Nothing else works until Git is installed."},
      {t:"Run `git --version` to check it’s installed", why:"A quick check before using Git for anything."},
      {t:"Set `user.name`, and `user.email` to her noreply address, with `git config --global`", why:"Every commit records these, so they must be set before her first commit."},
      {t:"Check the result with `git config --global --list`", why:"Confirms the settings are stored as she meant, before anything is recorded with them."},
      {t:"Start her project and make her first commit", why:"Last: the commit will now carry her name and private email."}
    ]},
    {id:"t2u7-l1-x7", type:"mcq", after:4, q:"Sione wants to use Git but is nervous about the command line. He uses a Windows laptop. Which statement is accurate?", options:[
      {t:"GitHub Desktop can make commits and send them to GitHub with buttons", ok:true, why:"Right. It’s a free GitHub app for Windows and macOS, and it uses the same ideas as the commands. Understanding the commands still helps, because the buttons do the same things."},
      {t:"Git can only ever be used by typing commands", why:"GitHub Desktop, code editors such as VS Code, and GitHub’s website all offer point-and-click Git."},
      {t:"GitHub Desktop replaces Git with a different, simpler system", why:"It uses Git underneath: the repository it makes is an ordinary Git repository."},
      {t:"He must install Linux first", why:"Git for Windows and GitHub Desktop both run on Windows directly."}
    ]}
   ],
   apply:{intro:"Finish your setup on the device you will use for Git. If you have no computer yet, the phone steps prepare everything for later.", tasks:[
     {t:"Set up Git and check it (about 10 minutes)", how:{
       win:["Open **PowerShell** and run `git --version`. If it isn’t found, install Git for Windows from git-scm.com first (Your turn 1).","Run your three `git config --global` lines, with your name and noreply address.","Run `git config --global --list` and compare the three lines with your notes."],
       mac:["Open **Terminal** and run `git --version`. Install the command line developer tools if macOS offers them.","Run your three `git config --global` lines, with your name and noreply address.","Run `git config --global --list` and compare the three lines with your notes."],
       chromeos:["Open the **Terminal** app, choose **penguin**, and run `git --version`. Install Git with `sudo apt install git` if needed.","Run your three `git config --global` lines. To paste into the Linux Terminal, press [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:V]].","Run `git config --global --list` and check the three lines."],
       phone:["Open **github.com/settings/emails** and check that **Keep my email addresses private** is still on.","Open **github.com/settings/security** (**Password and authentication**) and check that two-factor authentication is on, as in Unit 5.","Keep your three `git config` lines in your notes for when you have a computer."]
     }, write:"Paste the output of `git config --global --list`, or your three prepared lines."}
   ], proof:"`git --version` works on your computer, and `git config --global --list` shows your name, your noreply email and `main`. On a phone only: email privacy on, and your three commands ready in your notes."},
   read:[
     {book:"progit", where:"Chapter 1, “Getting Started”: 1.5 Installing Git, 1.6 First-Time Git Setup"},
     {book:"swc", where:"Version Control with Git → “Setting Up Git”"}
   ]
  },
  /* ===================== LESSON 3 · Your first commits (id l2) ===================== */
  {id:"t2u7-l2", title:"Your first commits", minutes:85,
   hook:{q:"Amara edits `index.html` in her code editor, saves it, and closes the editor. She hasn’t typed any Git command. Does her repository’s history now hold the new version?", options:["Yes: Git records a version every time you save","Yes, but only after a minute or so","No: Git records a version only when she makes a commit","No: Git only records versions on GitHub"], answer:2, reveal:"No. Saving changes the file in her folder, and nothing else. Git records a version only when she chooses: first she picks what goes in (`git add`), then she saves the snapshot with a message (`git commit`). This lesson shows those steps on a computer, one command at a time, and the same ideas on GitHub’s website for your phone."},
   goals:[
     "Describe the working tree, the staging area and the repository, and which commands move work between them",
     "Start a repository with `git init`, read `git status`, stage with `git add` and commit with `git commit -m`",
     "Write clear commit messages",
     "Read history with `git log --oneline` and changes with `git diff`"
   ],
   learn:[
    {h:"Three places your work is kept", body:[
      {lead:"Making a commit is like posting a parcel: you choose what goes in the box, close it, and write a label."},
      "**Time for this lesson:** about 20 minutes of reading and about 65 minutes of practice. Three **Your turn** tasks **need a computer** with Git set up (Lesson 2). Two **work on a phone**, on GitHub’s website. Phone-only today? Do the phone tasks, and read the computer ones with their outputs.",
      "On a computer, Git keeps your work in three places:",
      {list:[
        "The **[[working-tree|working tree]]** is your project folder as you see it: the files you open and edit. Saving a file in your editor changes the working tree, and nothing else.",
        "The **[[staging-area|staging area]]** is the open parcel: the exact contents of the **next** commit. You put files in with [[git-add|`git add`]]. (Some guides call it the **index**.)",
        "The **repository** is the hidden `.git` folder, which holds every commit ever made. `git commit` closes the parcel, labels it with your message, and adds it to the history."
      ]},
      {fig:'<svg viewBox="0 0 340 380"><defs><marker id="t2u7a2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><rect class="d-lup" x="10" y="10" width="320" height="74" rx="8" stroke-width="2"/><text x="170" y="36" text-anchor="middle">Working tree</text><text class="s" x="170" y="56" text-anchor="middle">the files in your folder</text><text class="s" x="170" y="73" text-anchor="middle">what you see and edit</text><path class="d-ink" d="M110,88 L110,148" stroke-width="2" marker-end="url(#t2u7a2)"/><text class="mono" x="120" y="122">git add</text><rect class="d-gold" x="10" y="152" width="320" height="74" rx="8" stroke-width="2"/><text x="170" y="178" text-anchor="middle">Staging area</text><text class="s" x="170" y="198" text-anchor="middle">the next commit, being packed</text><text class="s" x="170" y="215" text-anchor="middle">(also called the index)</text><path class="d-ink" d="M110,230 L110,290" stroke-width="2" marker-end="url(#t2u7a2)"/><text class="mono" x="120" y="264">git commit</text><rect class="d-sage" x="10" y="294" width="320" height="74" rx="8" stroke-width="2"/><text x="170" y="320" text-anchor="middle">Repository (.git)</text><text class="s" x="170" y="340" text-anchor="middle">every commit, kept safely</text><text class="s" x="170" y="357" text-anchor="middle">git log lists them</text></svg>', alt:"Three stacked boxes. Top: the working tree, the files in your folder, what you see and edit. Middle: the staging area, the next commit being packed, also called the index. Bottom: the repository, the .git folder, where every commit is kept; git log lists them. An arrow labeled git add goes from the working tree to the staging area. An arrow labeled git commit goes from the staging area to the repository.", cap:"`git add` puts work in the parcel; `git commit` closes it and adds it to the history."},
      "Why have a staging area at all? Because it lets you **choose**. Suppose you fixed a typo in the menu and, in the same hour, started a half-finished new page. You can stage just the typo fix and commit it with a clear message. The unfinished page stays out until it’s ready. Each commit then holds one sensible change.",
      "GitHub’s website hides the staging area: when you tap **Commit changes**, it stages and commits in one step. On a computer you do the two steps yourself."
    ]},
    {h:"Start a repository", body:[
      "Amara starts a repository for her garden club’s website. In her terminal, she makes a folder with [[mkdir|`mkdir`]], moves into it with [[cd|`cd`]] (both from Unit 6), then runs [[git-init|`git init`]]:",
      {code:"mkdir garden-club\ncd garden-club\ngit init", lang:"sh", label:"Three commands, one per line"},
      {code:"$ git init\nInitialized empty Git repository in /home/amara/garden-club/.git/", lang:"txt", label:"Output", cap:"Your folder’s path will be different. `mkdir` and `cd` print nothing when they work. (In PowerShell, `mkdir` prints a short table about the new folder. That’s fine too.)"},
      "`git init` creates the hidden `.git` folder. That’s all: no files are touched, and nothing is saved yet. Next, ask Git what it sees. **[[git-status|`git status`]] is the command you’ll run most.** It is always safe, it changes nothing, and it usually tells you what to do next.",
      {code:"$ git status\nOn branch main\n\nNo commits yet\n\nnothing to commit (create/copy files and use \"git add\" to track)", lang:"txt", label:"Output"},
      {h:"Where am I?"},
      "Git commands work only **inside** a repository’s folder. If you open a new terminal and forget to `cd` into the project, Git says so:",
      {code:"$ git status\nfatal: not a git repository (or any of the parent directories): .git", lang:"txt", label:"Output"},
      "“Fatal” sounds scary, but nothing is damaged. It means “I found no `.git` folder here”. Move into the project with `cd garden-club` and try again.",
      {warn:"Run `git init` once, in the project’s own folder. Don’t run it in your [[home-directory|home folder]] or your Documents folder: Git would then treat everything inside as one giant project. If you do it by mistake, delete only the `.git` folder it made."},
      {h:"Your turn 1 · needs a computer · about 5 minutes"},
      {ol:[
        "Open a terminal. Type `mkdir garden-club` and press [[kbd:Enter]]. Then `cd garden-club`, then `git init`.",
        "Type `git status` and press [[kbd:Enter]]. You should see `No commits yet` and `nothing to commit`.",
        "Type `cd ..` (go up one folder), then `git status` again. You should see `fatal: not a git repository`. Type `cd garden-club` to go back in."
      ]}
    ]},
    {h:"Stage, then commit", body:[
      "Amara creates two files in her code editor: `index.html` and `style.css`. Then she asks Git again:",
      {code:"$ git status\nOn branch main\n\nNo commits yet\n\nUntracked files:\n  (use \"git add <file>...\" to include in what will be committed)\n\tindex.html\n\tstyle.css\n\nnothing added to commit but untracked files present (use \"git add\" to track)", lang:"txt", label:"Output"},
      "**Untracked** means Git can see the files but isn’t keeping history for them yet. She stages one file and looks again:",
      {code:"git add index.html\ngit status", lang:"sh", label:"Two commands"},
      {code:"$ git status\nOn branch main\n\nNo commits yet\n\nChanges to be committed:\n  (use \"git rm --cached <file>...\" to unstage)\n\tnew file:   index.html\n\nUntracked files:\n  (use \"git add <file>...\" to include in what will be committed)\n\tstyle.css", lang:"txt", label:"Output", cap:"`index.html` is staged (“to be committed”). `style.css` is still untracked."},
      "Look at the hint in parentheses: Git always says how to undo the step you just took. Lesson 4 is about undoing. Now she stages the other file and commits. The message goes in quotes after `-m`:",
      {code:'git add style.css\ngit commit -m "Add home page and basic styles"', lang:"sh", label:"Two commands"},
      {code:"$ git commit -m \"Add home page and basic styles\"\n[main (root-commit) e5a98f1] Add home page and basic styles\n 2 files changed, 13 insertions(+)\n create mode 100644 index.html\n create mode 100644 style.css", lang:"txt", label:"Output", cap:"`root-commit` means the very first commit. `e5a98f1` is its short hash; yours will differ. “13 insertions” means 13 new lines."},
      "Now `git status` says `nothing to commit, working tree clean`: every file in the folder matches the last commit. From here the rhythm is always the same:",
      {ol:["Edit files and save them.","`git status` to see what changed.","`git add` the files that belong in this change.","`git commit -m \"…\"` with a clear message."]},
      {h:"Your turn 2 · needs a computer · about 10 minutes"},
      "Open your `garden-club` folder in VS Code (**File → Open Folder**), as in Unit 1. Create `index.html` with these lines and save it:",
      {code:"<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Riverside Garden Club</title>\n</head>\n<body>\n  <h1>Riverside Garden Club</h1>\n  <p>We meet every Saturday at 9:00.</p>\n</body>\n</html>", lang:"html", label:"index.html"},
      {ol:[
        "In the terminal (inside `garden-club`), run `git status`. You should see `index.html` under **Untracked files**.",
        "Run `git add index.html`, then `git status`. Now it is under **Changes to be committed**.",
        "Run `git commit -m \"Add home page\"`. You should see `(root-commit)`, a short hash and `1 file changed, 11 insertions(+)`.",
        "Run `git status` once more: `nothing to commit, working tree clean`."
      ]},
      {tip:"**On Windows** you may see `warning: in the working copy of 'index.html', LF will be replaced by CRLF the next time Git touches it`. It is only a warning. Windows and other systems end lines with different invisible characters, and Git is telling you it will handle that for you. Nothing is wrong."},
      {tip:"**If a strange screen full of `~` lines appears**, you probably forgot `-m`, and Git opened a text editor called **Vim** for your message. Press [[kbd:I]], type your message, press [[kbd:Esc]], type `:wq` and press [[kbd:Enter]]. To leave without committing: [[kbd:Esc]], then `:q!` and [[kbd:Enter]]."}
    ]},
    {h:"Writing good commit messages", body:[
      "A [[commit-message|commit message]] is a note to your future self and to everyone else on the project. In a year, the history is how you will find out why something is the way it is. These habits are widely used (Pro Git describes them too):",
      {list:[
        "**A short summary line**, about 50 characters or fewer. It should complete the sentence “If applied, this commit will…”. Write “Add opening hours”, not “Added opening hours” or “opening hours stuff”.",
        "**Say what and why**, not how. The changes themselves show how.",
        "**One change per commit.** “Fix menu link” and “Add events page” are two commits, so either can be undone alone."
      ]},
      {table:[
        ["Unclear","Clear"],
        ["`update`","`Change meeting time to 8:30`"],
        ["`fixed stuff`","`Fix broken link to About page`"],
        ["`more changes`","`Add alt text to garden photos`"],
        ["`final version!!`","`Add seed swap to events page`"]
      ]},
      {h:"Your turn 3 · works on a phone · about 6 minutes"},
      "On GitHub’s website, add the same home page to your `git-practice` repository from Lesson 1.",
      {ol:[
        "Open `git-practice`. Tap **Add file**, then **Create new file**. (If you don’t see **Add file**, look for a **+** button above the file list.)",
        "In the file name box, type `index.html`.",
        "In the big box, type the eleven lines of `index.html` from Your turn 2. Tip: the two-space indents are optional; the page works without them.",
        "Tap **Commit changes…**. Write the message `Add home page`. Keep **Commit directly to the main branch**, and tap **Commit changes**."
      ]},
      "**Expected result:** `index.html` appears in the file list next to `README.md`, with your message beside it."
    ]},
    {h:"Looking back: log and diff", body:[
      "Amara has made three commits. [[git-log|`git log --oneline`]] lists them, one short line each, newest first:",
      {code:"$ git log --oneline\naa74433 Add About page and link to it\n6c5e38a Change meeting time to 8:30\ne5a98f1 Add home page and basic styles", lang:"txt", label:"Output", cap:"Plain `git log` shows the full hash, the author, the date and the message for each commit. If the list is long, Git shows one screen at a time: press [[kbd:Space]] for more and [[kbd:Q]] to quit."},
      "Before a commit, **[[git-diff-term|`git diff`]]** shows what you’ve changed but not yet staged. Here Amara changed the meeting time from 9:00 to 8:30, and saved the file:",
      {code:"$ git diff\ndiff --git a/index.html b/index.html\nindex 998e01b..5c4aa1b 100644\n--- a/index.html\n+++ b/index.html\n@@ -6,6 +6,6 @@\n </head>\n <body>\n   <h1>Riverside Garden Club</h1>\n-  <p>We meet every Saturday at 9:00.</p>\n+  <p>We meet every Saturday at 8:30.</p>\n </body>\n </html>", lang:"txt", label:"Output"},
      "How to read it, line by line:",
      {list:[
        "`--- a/index.html` and `+++ b/index.html`: the old version (a) and the new version (b) of the same file. You can skip the two lines above them.",
        "`@@ -6,6 +6,6 @@` is a **hunk header**. A hunk is one piece of the file with changes in it. `-6,6` means “in the old version, this piece starts at line 6 and is 6 lines long”. `+6,6` says the same for the new version.",
        "A line that starts with `-` was removed. A line that starts with `+` was added. Git shows a changed line as one removed line and one added line.",
        "A line that starts with a space is unchanged. Git shows three of these above and below each change, so you know where you are."
      ]},
      "After `git add index.html`, plain `git diff` shows **nothing**, because the folder now matches the staging area. To see what is staged, use `git diff --staged`. Checking it just before every commit is a good habit.",
      {h:"Your turn 4 · needs a computer · about 10 minutes"},
      {ol:[
        "In `index.html`, change `9:00` to `8:30` and save.",
        "Run `git diff`. Find the `-` line with 9:00 and the `+` line with 8:30.",
        "Run `git add index.html`, then `git diff` (empty), then `git diff --staged` (your change again).",
        "Run `git commit -m \"Change meeting time to 8:30\"`, then `git log --oneline`. You should see two lines, newest first."
      ]},
      {h:"Your turn 5 · works on a phone · about 8 minutes"},
      {ol:[
        "In `git-practice`, open `index.html` and tap the **pencil**. Change `9:00` to `8:30`.",
        "Tap **Preview** and turn on **Show diff**: the old line is marked in red (removed) and the new line in green (added).",
        "Tap **Commit changes…**, write `Change meeting time to 8:30`, and commit to `main`.",
        "On the file’s page, tap **History**. It lists only the commits that changed `index.html`: on a computer, `git log --oneline -- index.html` gives the same list. Open the newest one and find the red and green lines."
      ]}
    ]},
    {h:"Two shortcuts, and common misconceptions", body:[
      "Two shortcuts save typing. Use them with care:",
      {list:[
        "`git add .` (with a period) stages **every** change in the current folder and below, including new files. Run `git status` first, so nothing unexpected slips in.",
        "`git commit -am \"…\"` stages and commits, in one step, the changes to files Git **already tracks**. New files are skipped: they still need `git add`."
      ]},
      {h:"Common misconceptions"},
      {list:[
        "**“`git add` means ‘track this file from now on’.”** It stages the file’s **current** contents. Edit it again, and you must add it again.",
        "**“Saving in my editor saves to Git.”** Only a commit records a version.",
        "**“`git diff` shows nothing, so I have no changes.”** Your changes may be staged: try `git diff --staged`, or just `git status`.",
        "**“A messy history means I’m doing it wrong.”** Everyone commits typos. Clear messages matter more than a perfect history."
      ]}
    ]}
   ],
   try:[
    {id:"t2u7-l2-x9", type:"mcq", after:1, q:"Mei opens a new terminal, types `git status`, and sees `fatal: not a git repository (or any of the parent directories): .git`. What is the most likely reason?", options:[
      {t:"She isn’t inside her project’s folder yet", ok:true, why:"Right. A new terminal usually starts in the home folder. Git found no `.git` folder there. `cd` into the project and run it again."},
      {t:"Her repository has been deleted", why:"Nothing has been deleted. Git simply looked in the wrong folder: the one the terminal opened in."},
      {t:"Git isn’t installed", why:"If Git weren’t installed, the terminal would say the command `git` was not found. Here Git ran and answered."},
      {t:"She must run `git init` again in her project", why:"Her project already has a `.git` folder. Running `git init` in the wrong folder would make a second, unwanted repository."}
    ]},
    {id:"t2u7-l2-x2", type:"mcq", after:5, q:"Priya runs `git status` and sees `index.html` under **Changes to be committed** and also under **Changes not staged for commit**. What does that mean?", options:[
      {t:"She staged the file, then edited it again", ok:true, why:"Right. The staged version and the newer edits are different. Staging copies the file at that moment. The second listing is the newer edits. `git add index.html` again would stage those too."},
      {t:"Git is confused and the repository is damaged", why:"This is a normal state, and `git status` is describing it accurately."},
      {t:"There are two different files called `index.html`", why:"It’s one file, in two states: the staged copy and the working tree copy."},
      {t:"The commit will include both versions", why:"A commit takes only what’s staged. The later edits stay out until she adds them."}
    ]},
    {id:"t2u7-l2-x3", type:"order", after:4, q:"Kenji wants to commit a new `menu.html` page. Put his steps in order.", items:[
      {t:"Create and save `menu.html` in his editor", why:"The file must exist in the working tree first."},
      {t:"Run `git status` and see `menu.html` listed as untracked", why:"A quick look confirms what Git sees before staging."},
      {t:"Run `git add menu.html`", why:"Stages the file for the next commit."},
      {t:"Run `git diff --staged` to check what will be committed", why:"A habit that catches surprises before they’re recorded."},
      {t:"Run `git commit -m \"Add menu page\"`", why:"Records the staged snapshot with a clear message."}
    ]},
    {id:"t2u7-l2-x4", type:"sort", after:3, q:"Which commit messages follow good practice?", buckets:["Clear","Needs work"], items:[
      {t:"Fix broken link to About page", b:0, why:"Short, says what changed, and reads as “this commit will fix…”."},
      {t:"update", b:1, why:"Every commit is an update; this tells a future reader nothing."},
      {t:"Add alt text to garden photos", b:0, why:"A clear, single change in the imperative mood."},
      {t:"Changed lots of things in the CSS and also the menu and fixed a typo", b:1, why:"Several unrelated changes in one commit, and too long for a summary line. Split it into separate commits."},
      {t:"asdf", b:1, why:"Meaningless. In a year nobody will know what this commit was for."},
      {t:"Move meetings to Sunday", b:0, why:"Says exactly what changed, in under 50 characters."}
    ]},
    {id:"t2u7-l2-x5", type:"spot", after:4, q:"Here is part of a `git diff`. Tap every line that shows a change (something added or removed).", ask:"a change", mono:true, parts:[
      {t:"@@ -8,3 +8,3 @@", flag:false, why:"A hunk header: it says where in the file the change is, but it isn’t a change itself."}, "\n",
      {t:"   <h1>Riverside Garden Club</h1>", flag:false, why:"Starts with a space: unchanged context, shown so you know where you are."}, "\n",
      {t:"-  <p>Open 9:00 to 12:00.</p>", flag:true, why:"Starts with `-`: this line was removed (it’s the old version)."}, "\n",
      {t:"+  <p>Open 8:30 to 12:00.</p>", flag:true, why:"Starts with `+`: this line was added (the new version). Together with the `-` line, it shows one changed line."}, "\n",
      {t:"   <p><a href=\"about.html\">About</a></p>", flag:false, why:"Unchanged context after the change."}
    ]},
    {id:"t2u7-l2-x10", type:"number", after:5, q:"`git log --oneline` shows 5 lines. Kenji then makes 2 commits. After that he edits `menu.html` and runs `git add menu.html`, but doesn’t commit. How many lines does `git log --oneline` show now?", answer:7, tol:0, unit:"lines", why:"`git log` lists commits only, one line each. 5 + 2 = **7**. The staged change isn’t a commit yet, so it isn’t listed.", wrongs:[
      {v:8, tol:0, why:"The last change was staged with `git add`, but not committed. Only commits appear in the log."},
      {v:5, tol:0, why:"His two new commits are added to the history, newest first."},
      {v:2, tol:0, why:"The log shows the whole history, not just today’s commits."}
    ]},
    {id:"t2u7-l2-x8", type:"explain", after:5, q:"Rosa fixed a broken link in `about.html` and has also half-rewritten `contact.html`. Explain how Git’s staging area lets her commit just the link fix, and why that is useful.", hint:"Think of packing a parcel: what goes in the box before you close and label it?", model:"Git keeps work in three places. The working tree is the files she edits. The staging area is the contents of the next commit, like an open parcel. The repository is every commit made. Saving a file only changes the working tree. Rosa can run `git add about.html` to put just the link fix in the parcel and leave `contact.html` out. Then she runs `git commit -m \"Fix broken link on about page\"` to close and label it. Each commit then holds one sensible change with a clear message. This makes the history easy to read and to undo.", points:["Names the working tree, staging area and repository", "Says `git add` stages only the chosen file’s changes", "Says the unfinished file is left out of the commit", "Says this keeps one logical change per commit"]}
   ],
   apply:{intro:"Build a small repository with a real history, then read it. The computer steps use Git; the phone steps use GitHub’s website.", tasks:[
     {t:"A third commit, and the history (about 15 minutes)", how:{
       win:["In VS Code, create `style.css` in `garden-club` with one line, such as `h1 { color: green; }`, and save it.","In PowerShell, inside `garden-club`: `git status`, `git add style.css`, `git commit -m \"Add basic styles\"`.","Run `git log --oneline`. You should see three commits, newest first."],
       mac:["Create `style.css` in `garden-club` with one line, such as `h1 { color: green; }`, and save it.","In Terminal, inside `garden-club`: `git status`, `git add style.css`, `git commit -m \"Add basic styles\"`.","Run `git log --oneline`. You should see three commits."],
       chromeos:["Create `style.css` in `garden-club` with one line, such as `h1 { color: green; }`. In the Linux Terminal, `nano style.css` opens a simple editor: [[kbd:Ctrl]] + [[kbd:O]] then [[kbd:Enter]] saves, [[kbd:Ctrl]] + [[kbd:X]] exits.","Run `git status`, `git add style.css`, `git commit -m \"Add basic styles\"`.","Run `git log --oneline`. You should see three commits."],
       phone:["In `git-practice`, tap **Add file → Create new file**, name it `style.css`, and type `h1 { color: green; }`.","Commit with the message `Add basic styles`.","Open the clock icon with **Commits** and check the list: five commits, newest first (two from Lesson 1, and three from this lesson)."]
     }, write:"Paste your `git log --oneline` output, or list your commit messages."}
   ], proof:"A repository with at least three commits with clear messages, and one diff you can explain line by line."},
   read:[
     {book:"progit", where:"Chapter 2, “Git Basics”: 2.1 Getting a Git Repository, 2.2 Recording Changes to the Repository, 2.3 Viewing the Commit History"},
     {book:"swc", where:"Version Control with Git → “Creating a Repository”, “Tracking Changes” and “Exploring History”"},
     {book:"missing", where:"“Version Control and Git” → “Staging area” and “Git command-line interface” (Basics)"}
   ]
  },
  /* ===================== LESSON 4 · Undoing safely (id l7) ===================== */
  {id:"t2u7-l7", title:"Undoing safely", minutes:80,
   hook:{q:"Hana edits `style.css` for ten minutes and saves it. She never runs `git add`. Now she hates the change. Can Git give her back the version from her last commit?", options:["No: Git can only undo commits","Yes: one command puts the committed version back, and her edits are thrown away","Only if she pushed to GitHub first","Only if she restarts her computer"], answer:1, reveal:"Yes. `git restore style.css` copies the last committed version back into her folder. But it throws her ten minutes of edits away, with no undo, so she must be sure. Git can undo almost anything. The right tool depends on where the mistake is: in your folder, in the staging area, or in a commit. This lesson gives one tool for each place, and shows the one command to be careful with."},
   goals:[
     "Throw away unwanted edits with `git restore`, and unstage with `git restore --staged`",
     "Undo a commit safely with `git revert`, and read `HEAD` and `HEAD~1`",
     "Fix your last commit before sharing it with `git commit --amend` or `git reset --soft HEAD~1`",
     "Explain why `git reset --hard` is dangerous",
     "Undo changes on GitHub’s website"
   ],
   learn:[
    {h:"Where is the mistake?", body:[
      {lead:"Git makes most mistakes fixable. First, find where the mistake is."},
      "**Time for this lesson:** about 20 minutes of reading and about 60 minutes of practice. Three **Your turn** tasks **need a computer** and use the `garden-club` repository from Lesson 3. Three **work on a phone**, in your `git-practice` repository.",
      "Remember the three places from Lesson 3: the working tree (your folder), the staging area (the next commit) and the repository (the commits). Each place has its own undo tool:",
      {table:[
        ["Where the mistake is","Example","Tool in this lesson"],
        ["Working tree","You edited a file and want the old version back","`git restore file`"],
        ["Staging area","You ran `git add` on the wrong file","`git restore --staged file`"],
        ["A commit","A commit added something wrong","`git revert`"],
        ["Your last commit, not yet shared","The message has a typo","`git commit --amend`"]
      ]},
      "First, a short form of `git status` that you will see in this lesson. `git status --short` gives one line per file. ` M` (a space, then M) means “modified, not staged”. `M ` (M, then a space) means “modified and staged”. `??` means “untracked”."
    ]},
    {h:"Throw away edits: git restore", body:[
      "Amara added a test line to `index.html` and saved it. She doesn’t want it. First she looks at what changed:",
      {code:"$ git status --short\n M index.html\n$ git diff\ndiff --git a/index.html b/index.html\nindex 55884a7..b0fa9a4 100644\n--- a/index.html\n+++ b/index.html\n@@ -10,3 +10,4 @@\n   <p><a href=\"about.html\">About us</a></p>\n </body>\n </html>\n+  <p>TEST TEST</p>", lang:"txt", label:"Output"},
      "The diff shows exactly one added line. She is sure, so she restores the file:",
      {code:"$ git restore index.html\n$ git status\nOn branch main\nnothing to commit, working tree clean", lang:"txt", label:"Output"},
      "**[[git-restore|`git restore file`]]** copies the staged version of the file back into your folder. When nothing is staged, that is the version from the last commit.",
      {warn:"`git restore file` is one of the few Git commands that can lose work. Edits that were never staged or committed are thrown away, with no undo. Run `git diff file` first and be sure."},
      {h:"Your turn 1 · needs a computer · about 5 minutes"},
      {ol:[
        "In your `garden-club` folder, add the line `<p>TEST TEST</p>` at the end of `index.html` and save.",
        "Run `git status --short`. You should see ` M index.html`.",
        "Run `git diff`. You should see one `+` line with TEST TEST.",
        "Run `git restore index.html`, then `git status`. You should see `nothing to commit, working tree clean`. Open the file: the test line is gone."
      ]}
    ]},
    {h:"Unstage: git restore --staged", body:[
      "Amara wrote some notes in `notes.txt` and staged them by mistake. She wants to keep the file, but not in the next commit. `git status` shows the way out in its hint:",
      {code:"$ git add notes.txt\n$ git status\nOn branch main\nChanges to be committed:\n  (use \"git restore --staged <file>...\" to unstage)\n\tnew file:   notes.txt", lang:"txt", label:"Output"},
      {code:"$ git restore --staged notes.txt\n$ git status\nOn branch main\nUntracked files:\n  (use \"git add <file>...\" to include in what will be committed)\n\tnotes.txt\n\nnothing added to commit but untracked files present (use \"git add\" to track)", lang:"txt", label:"Output", cap:"`notes.txt` is out of the parcel, and still in her folder with all its text."},
      {h:"Before the very first commit"},
      "In a brand-new repository with no commits, this command fails, because there is no last commit to copy from:",
      {code:"$ git restore --staged notes.txt\nfatal: could not resolve HEAD", lang:"txt", label:"Output"},
      "That is why, before the first commit, `git status` suggests a different command: `git rm --cached file` (you saw it in Lesson 3). It also unstages the file and leaves it in your folder:",
      {code:"$ git rm --cached notes.txt\nrm 'notes.txt'", lang:"txt", label:"Output", cap:"Despite the `rm`, the file is **not** deleted from your folder. `--cached` means “only from the staging area”."},
      {h:"Your turn 2 · needs a computer · about 5 minutes"},
      {ol:[
        "In `garden-club`, create `notes.txt` with any line of text, and save it.",
        "Run `git add notes.txt`, then `git status`: it is under **Changes to be committed**.",
        "Run `git restore --staged notes.txt`, then `git status`: it is back under **Untracked files**, and still in your folder.",
        "Delete `notes.txt` in your editor or file manager, so your folder is clean again."
      ]}
    ]},
    {h:"Undo a commit: git revert", body:[
      "Amara committed green headings, then decided they were a mistake. Here is her history:",
      {code:"$ git log --oneline\necdbd34 Make headings green\naa74433 Add About page and link to it\n6c5e38a Change meeting time to 8:30\ne5a98f1 Add home page and basic styles", lang:"txt", label:"Output"},
      "Many undo commands use the name **[[head-git|`HEAD`]]**. `HEAD` means “the commit I’m on now”, usually the newest one. So here, `HEAD` is `ecdbd34`. **`HEAD~1`** means “one commit before `HEAD`”: here, `aa74433`. `HEAD~2` would be two commits back.",
      "**[[git-revert|`git revert`]]** undoes a commit by making a **new** commit that does the opposite. `--no-edit` accepts Git’s suggested message, so no editor opens:",
      {code:"$ git revert --no-edit HEAD\n[main d9868df] Revert \"Make headings green\"\n Date: Sat Mar 14 10:38:00 2026 +0100\n 1 file changed, 1 insertion(+), 1 deletion(-)\n$ git log --oneline\nd9868df Revert \"Make headings green\"\necdbd34 Make headings green\naa74433 Add About page and link to it\n6c5e38a Change meeting time to 8:30\ne5a98f1 Add home page and basic styles", lang:"txt", label:"Output", cap:"Your hashes and date will differ. Instead of `HEAD`, you can give any commit’s short hash: `git revert ecdbd34`."},
      "The mistake is still in the history, followed by a commit that undoes it. That is useful: nothing is hidden, and people who already have the old commits aren’t confused. That is why `git revert` is the safe way to undo a commit, even after others have it.",
      {h:"Your turn 3 · needs a computer · about 8 minutes"},
      {ol:[
        "In `garden-club`, change the heading text in `index.html` to something silly, and save.",
        "Run `git commit -am \"Make heading silly\"`. (`-am` stages and commits files Git already tracks, from Lesson 3.)",
        "Run `git revert --no-edit HEAD`.",
        "Run `git log --oneline`. The two newest lines should be `Revert \"Make heading silly\"` and `Make heading silly`. Open `index.html`: the old heading is back."
      ]}
    ]},
    {h:"Fix your last commit before sharing", body:[
      "Sometimes the newest commit is wrong in a small way, and you haven’t shared it yet (Lesson 7 shows how to share commits). Then you can **replace** it instead of adding a revert.",
      "**A typo in the message:** `git commit --amend -m \"…\"` replaces the last commit with a new one that has the corrected message:",
      {code:"$ git commit -am \"Add a note abuot the footer\"\n[main 963d447] Add a note abuot the footer\n 1 file changed, 1 insertion(+)\n$ git commit --amend -m \"Add a note about the footer\"\n[main 0fc87e7] Add a note about the footer\n Date: Sat Mar 14 10:42:00 2026 +0100\n 1 file changed, 1 insertion(+)", lang:"txt", label:"Output", cap:"The hash changed from `963d447` to `0fc87e7`: it is a new commit, and the old one is no longer in the history."},
      "**Redo the whole commit:** `git reset --soft HEAD~1` moves your branch back to the commit before (`HEAD~1`). The commit disappears from the history, but its changes stay staged, ready to commit again:",
      {code:"$ git reset --soft HEAD~1\n$ git status\nOn branch main\nChanges to be committed:\n  (use \"git restore --staged <file>...\" to unstage)\n\tmodified:   style.css", lang:"txt", label:"Output"},
      {warn:"Use `--amend` and `reset` only on commits **you haven’t shared**. They replace history. If others already have the old commit, use `git revert` instead."},
      {h:"One file as it was in an old commit"},
      "To get one file back as it was in any older commit, give `git restore` that commit’s hash with `--source`. Here Amara looks at the first version of her home page:",
      {code:"$ git restore --source e5a98f1 index.html\n$ git status --short\n M index.html", lang:"txt", label:"Output", cap:"The old version is now in her folder, as an ordinary unstaged change. She can commit it, or throw it away again with `git restore index.html`."}
    ]},
    {h:"The dangerous one: git reset --hard", body:[
      "You will see `git reset --hard` in answers online. It makes your folder and your staging area match a commit, and **throws away every uncommitted change** to the files Git tracks. Here Amara had one unstaged and one staged change:",
      {code:"$ git status --short\n M index.html\nM  style.css\n$ git reset --hard HEAD\nHEAD is now at fb3c956 Add a note about footer styles\n$ git status --short", lang:"txt", label:"Output", cap:"The last command printed nothing: both changes are gone. No warning, no question, no undo."},
      {key:"Prefer the gentle tools: `git restore` for files, `git revert` for commits. Treat `git reset --hard` as “delete my uncommitted work”."}
    ]},
    {h:"Undoing on GitHub’s website", body:[
      "GitHub’s website has no `restore` or `revert` button for a single commit. You can still undo things there, by hand, in the same three places.",
      {h:"Your turn 4 · works on a phone · about 3 minutes"},
      {ol:[
        "In `git-practice`, open `README.md` and tap the **pencil**. Delete a line.",
        "Tap **Cancel changes** (next to **Commit changes…**). If GitHub asks whether to discard your changes, confirm."
      ]},
      "**Expected result:** the README is unchanged, and the commit list has no new commit. Like `git restore`, this threw away edits that were never committed.",
      {h:"Your turn 5 · works on a phone · about 8 minutes"},
      "Make a mistake on purpose, then undo it with a new commit, as `git revert` does.",
      {ol:[
        "Open `index.html`, tap the **pencil**, and change the heading to `Riverside Garden Clubb`. Commit with the message `Change heading`.",
        "Open the clock icon with **Commits** and tap **Change heading**. Read its red line (the old heading) and its green line (the new one).",
        "Go back to `index.html`, tap the **pencil**, and type the old heading back.",
        "Commit with the message `Revert \"Change heading\"`."
      ]},
      "**Expected result:** the heading is correct again, and the history shows both commits: the mistake, then the undo.",
      {h:"Your turn 6 · works on a phone · about 6 minutes"},
      {ol:[
        "Open `index.html` and tap **History**.",
        "Tap the oldest commit in the list, **Add home page**. Its green lines show the file’s first version. Find the meeting time: it says `9:00`.",
        "Open `index.html`, tap the **pencil**, change `8:30` back to `9:00`, and commit with the message `Go back to the 9:00 meeting time`."
      ]},
      "This is what `git restore --source` does on a computer: it brings back a line, or a whole file, from an older commit. Nothing that was ever committed is lost.",
      {h:"Common misconceptions"},
      {list:[
        "**“Undoing a commit means deleting it.”** `git revert` undoes it by adding a new commit, which is safer.",
        "**“`git restore` is always safe.”** It throws away uncommitted edits for good. Check with `git diff` first.",
        "**“`git rm --cached` deletes my file.”** It only removes the file from the staging area. The file stays in your folder.",
        "**“`HEAD~1` is the first commit.”** It is the commit just before the one you’re on."
      ]}
    ]}
   ],
   try:[
    {id:"t2u7-l2-x1", type:"match", after:2, q:"Match each command with where it moves your work.", pairs:[
      ["`git add file`","From the working tree into the staging area","It copies the file’s current contents into the next commit."],
      ["`git commit -m \"…\"`","From the staging area into the repository, as a new commit","It records exactly what’s staged, with your message."],
      ["`git restore --staged file`","From the last commit back into the staging area (unstaging)","Your edits stay in the working tree; only the staged copy goes back."],
      ["`git restore file`","From the staging area back into the working tree, discarding edits","Unstaged edits in that file are thrown away."]
    ]},
    {id:"t2u7-l2-x7", type:"mcq", after:2, q:"Tomás edited `style.css`, didn’t stage it, and now wants the version from his last commit back. He runs `git diff style.css` and sees the edits he no longer wants. What should he run?", options:[
      {t:"`git restore style.css`", ok:true, why:"Right. It replaces the file in the working tree with the staged version, which here is the last commit’s. The unwanted edits are discarded, so checking with `git diff` first was wise."},
      {t:"`git restore --staged style.css`", why:"That only unstages. His edits aren’t staged, so nothing would change."},
      {t:"`git revert HEAD`", why:"That undoes the last **commit**, which isn’t the problem. His unwanted changes aren’t committed."},
      {t:"`git commit -m \"Undo\"`", why:"Nothing is staged, so there’s nothing to commit. And committing the edits would keep them, not remove them."}
    ]},
    {id:"t2u7-l7-x1", type:"mcq", after:3, q:"`git log --oneline` shows:\n\n`7c1e2aa Add events page`\n`5d4ad43 Make headings green`\n`aa74433 Add About page`\n\nAmara is on the newest commit. Which commit is `HEAD~1`?", options:[
      {t:"`5d4ad43 Make headings green`", ok:true, why:"Right. `HEAD` is the commit you’re on, `7c1e2aa`. `HEAD~1` is one commit before it."},
      {t:"`7c1e2aa Add events page`", why:"That is `HEAD` itself, the commit she is on. `HEAD~1` is one step back."},
      {t:"`aa74433 Add About page`", why:"That is two commits back: `HEAD~2`."},
      {t:"The very first commit in the repository", why:"`HEAD~1` counts back from where you are now, not from the start of the history."}
    ]},
    {id:"t2u7-l2-x6", type:"mcq", after:3, q:"Mei committed “Add price list” an hour ago and already shared it with her team on GitHub. The prices were wrong. What’s the safest way to undo that commit?", options:[
      {t:"`git revert` with that commit’s hash", ok:true, why:"Right. It adds a new commit undoing the old one. Revert keeps the history intact, so it’s safe even after others have the commit."},
      {t:"`git reset --hard HEAD~1`", why:"That removes the commit from her branch and throws away uncommitted work. Rewriting shared history causes problems for everyone who already has it."},
      {t:"Delete the `.git` folder and start again", why:"That deletes the entire history instead of one commit."},
      {t:"`git restore price-list.html`", why:"`git restore` only discards uncommitted edits in the working tree. It doesn’t undo a commit."}
    ]},
    {id:"t2u7-l7-x2", type:"sort", after:5, q:"Can this command throw away work that was never committed?", buckets:["Yes, it can","No, it can’t"], items:[
      {t:"`git restore index.html`", b:0, why:"It replaces your unstaged edits in that file with the staged or committed version. The edits are gone for good."},
      {t:"`git reset --hard HEAD`", b:0, why:"It throws away every staged and unstaged change to tracked files."},
      {t:"`git restore --staged index.html`", b:1, why:"It only takes the file out of the staging area. Your edits stay in the file."},
      {t:"`git revert --no-edit HEAD`", b:1, why:"It adds a new commit that undoes the last one. (Git refuses to revert while you have uncommitted changes in the way, so it never overwrites them.)"},
      {t:"`git reset --soft HEAD~1`", b:1, why:"It removes the last commit from the history, but keeps its changes staged. Your folder isn’t touched."},
      {t:"`git rm --cached notes.txt`", b:1, why:"It removes the file from the staging area only. The file stays in your folder."}
    ]},
    {id:"t2u7-l7-x3", type:"mcq", after:2, q:"Ana has just run `git init` and staged `diary.txt` by mistake. She hasn’t made any commit yet. Which command takes it out of the staging area and keeps the file?", options:[
      {t:"`git rm --cached diary.txt`", ok:true, why:"Right. Before the first commit, this is the command `git status` suggests. `--cached` means only the staging area is changed."},
      {t:"`git restore --staged diary.txt`", why:"In a repository with no commits, this fails with `fatal: could not resolve HEAD`. It works after the first commit."},
      {t:"`git revert diary.txt`", why:"`git revert` undoes commits, and there are none yet. It also takes a commit, not a file name."},
      {t:"`git reset --hard`", why:"That throws away uncommitted work. Far too strong, and not what she wants."}
    ]}
   ],
   apply:{intro:"Practice each undo on purpose, so you know what it does before you need it.", tasks:[
     {t:"Fix a commit message (needs a computer, about 5 minutes)", how:["In `garden-club`, change any line, save, and run `git commit -am \"Fix teh footer\"` (with the typo).","Run `git commit --amend -m \"Fix the footer\"`.","Run `git log --oneline`. Only the corrected message appears, with a new hash."], write:"Paste the two newest lines of your `git log --oneline`."},
     {t:"Choose the right tool (works on a phone, about 5 minutes)", how:["Write the command you would use in each of these four situations.","Situation 1: you edited `style.css` and want the committed version back.","Situation 2: you staged `notes.txt` by mistake, after your first commit.","Situation 3: a commit you already shared added a wrong price.","Situation 4: your last commit has a typo in its message, and you haven’t shared it.","Check your answers with the table in **Where is the mistake?**"], write:"Your four commands."}
   ], proof:"A commit message fixed with `--amend`, a revert commit in your history, and the right undo tool for four situations."},
   read:[
     {book:"progit", where:"Chapter 2, “Git Basics”: 2.4 Undoing Things"},
     {book:"missing", where:"“Version Control and Git” → “Git command-line interface” (Undo)"}
   ]
  },
  /* ===================== LESSON 5 · Branches and merging (id l3) ===================== */
  {id:"t2u7-l3", title:"Branches and merging", minutes:85,
   hook:{q:"Hana’s project has 2,000 files. She runs `git branch new-design` to start a branch. Roughly how much extra disk space does the new branch take?", options:["About the same as the whole project: Git copies every file","About half, because only some files are copied","A few dozen bytes: one tiny file that holds a commit’s ID","Nothing until she switches to it, then a full copy"], answer:2, reveal:"A few dozen bytes. In a test, the new branch was a single file of 41 bytes: a commit’s 40-character hash plus an end-of-line character. A branch isn’t a copy of your files. It is a label that points at a commit, and it moves. That’s why branching is instant, and why Git users make branches even for small experiments. This lesson shows how to create branches, switch between them and merge them back together."},
   goals:[
     "Explain what a branch is (a movable label on a commit) and what `HEAD` points at",
     "Create and switch branches with `git switch -c` and `git switch`, and list them with `git branch`",
     "Merge a branch, and tell a fast-forward merge from a merge commit",
     "Delete a merged branch with `git branch -d`",
     "Create, use and merge a branch on GitHub’s website"
   ],
   learn:[
    {h:"Why branches?", body:[
      {lead:"A branch lets you try something without putting the working version at risk."},
      "**Time for this lesson:** about 20 minutes of reading and about 65 minutes of practice. Two **Your turn** tasks **need a computer** (the `garden-club` repository). Three **work on a phone** (`git-practice`).",
      "Picture the garden club’s live website. GitHub Pages publishes it from the `main` branch, as in Unit 5. Amara wants to build an events page, which will take a few evenings. Meanwhile someone reports a typo on the home page that should be fixed today. If she does everything on `main`, a half-built events page could go live together with the typo fix.",
      "With branches she keeps the two apart:",
      {list:[
        "`main` always holds the working site. The typo fix is committed there and goes live.",
        "A branch called `events-page` holds the unfinished work. When it’s ready, she **merges** it into `main`: she brings its commits into `main`."
      ]},
      "A **[[branch-git|branch]]** is a separate line of commits. Inside Git it is very simple: **a branch is a label that points at one commit**. When you commit on a branch, its label moves forward to the new commit by itself. Creating a branch just makes a new label. That is why it is instant and takes almost no space.",
      "Git also keeps a special pointer called **[[head-git|`HEAD`]]**, which you met in Lesson 4. It means “where you are now”. Normally `HEAD` points at a branch, such as `main`, and that branch points at a commit.",
      {key:"A branch is a movable label on a commit. `HEAD` tells Git which branch you’re on."}
    ]},
    {h:"Creating and switching branches", body:[
      "`git branch` lists the branches. A star marks the one you’re on. `git switch -c name` creates a branch and switches to it in one step (`-c` stands for create):",
      {code:"$ git branch\n* main\n$ git switch -c events-page\nSwitched to a new branch 'events-page'", lang:"txt", label:"Output"},
      "Amara creates `events.html`, then adds and commits it as usual. The commit belongs to `events-page`. Watch her folder when she switches back to `main`. [[ls|`ls`]] lists the files in the folder (Unit 6):",
      {code:"$ ls\nabout.html  events.html  index.html  style.css\n$ git switch main\nSwitched to branch 'main'\n$ ls\nabout.html  index.html  style.css", lang:"txt", label:"Output"},
      "`events.html` disappeared! It isn’t lost. Switching branches makes your folder match the commit that branch points at, and `events.html` exists only in `events-page`’s commit. `git switch events-page` brings it back.",
      {h:"When Git refuses to switch"},
      "If you have uncommitted changes that switching would overwrite, Git stops rather than lose them:",
      {code:"$ git status --short\n M events.html\n$ git switch main\nerror: Your local changes to the following files would be overwritten by checkout:\n\tevents.html\nPlease commit your changes or stash them before you switch branches.\nAborting", lang:"txt", label:"Output", cap:"“Aborting” means the switch didn’t happen. Nothing changed."},
      "Commit the changes on the branch where they belong, or throw them away with `git restore`. Then switch. (`stash` is a third way, which puts changes aside; Pro Git section 7.3 explains it if you want it later.)",
      "If switching **wouldn’t** overwrite anything, Git lets you switch, and your uncommitted edits come with you. They belong to no branch until you commit them. Run `git status` after switching, so that doesn’t surprise you.",
      {h:"Your turn 1 · needs a computer · about 10 minutes"},
      {ol:[
        "In `garden-club`, run `git switch -c events-page`. You should see `Switched to a new branch 'events-page'`.",
        "In your editor, create `events.html` with a heading `<h1>Events</h1>` and one paragraph. Save it.",
        "Run `git add events.html`, then `git commit -m \"Add events page\"`.",
        "Run `git switch main`, then `ls` (or look in your file manager). `events.html` is gone. (In PowerShell, `ls` shows a table: look in the **Name** column.)",
        "Run `git switch events-page`, then `ls`. It’s back. Finish with `git switch main`."
      ]}
    ]},
    {h:"Merging: fast-forward or merge commit", body:[
      "To bring a branch’s work into `main`, first switch to **the branch that should receive the work**. Then merge the other branch into it:",
      {code:"git switch main\ngit merge events-page", lang:"sh", label:"Two commands"},
      {code:"$ git merge events-page\nUpdating fb3c956..f33b6a6\nFast-forward\n events.html | 11 +++++++++++\n 1 file changed, 11 insertions(+)\n create mode 100644 events.html", lang:"txt", label:"Output"},
      "Git chooses one of two kinds of [[merge|merge]], depending on the history:",
      {fig:'<svg viewBox="0 0 340 378"><defs><marker id="t2u7a3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><text x="10" y="18">1. Fast-forward</text><path class="d-ink" d="M54,62 L106,62 M134,62 L186,62" stroke-width="2"/><circle class="d-lup" cx="40" cy="62" r="14" stroke-width="2"/><text x="40" y="67" text-anchor="middle">A</text><circle class="d-lup" cx="120" cy="62" r="14" stroke-width="2"/><text x="120" y="67" text-anchor="middle">B</text><circle class="d-lup" cx="200" cy="62" r="14" stroke-width="2"/><text x="200" y="67" text-anchor="middle">C</text><rect class="d-gold" x="150" y="18" width="100" height="22" rx="5" stroke-width="1.5"/><text x="200" y="34" text-anchor="middle">events-page</text><rect class="d-sage" x="95" y="86" width="50" height="22" rx="5" stroke-width="1.5"/><text x="120" y="102" text-anchor="middle">main</text><path class="d-ink" d="M147,97 L170,97" stroke-width="2" marker-end="url(#t2u7a3)"/><rect class="d-sage" x="175" y="86" width="50" height="22" rx="5" stroke-width="1.5" stroke-dasharray="4 3"/><text x="200" y="102" text-anchor="middle">main</text><text class="s" x="10" y="134">main had no new commits, so its label just</text><text class="s" x="10" y="150">moves forward to C. No new commit is made.</text><text x="10" y="186">2. Merge commit</text><rect class="d-gold" x="132" y="194" width="96" height="22" rx="5" stroke-width="1.5"/><text x="180" y="210" text-anchor="middle">new-colors</text><path class="d-ink" d="M54,286 L96,286 M124,286 L166,286 M194,286 L256,286 M121,277 L169,241 M191,241 L259,277" stroke-width="2"/><circle class="d-lup" cx="40" cy="286" r="14" stroke-width="2"/><text x="40" y="291" text-anchor="middle">A</text><circle class="d-lup" cx="110" cy="286" r="14" stroke-width="2"/><text x="110" y="291" text-anchor="middle">B</text><circle class="d-lup" cx="180" cy="232" r="14" stroke-width="2"/><text x="180" y="237" text-anchor="middle">C</text><circle class="d-lup" cx="180" cy="286" r="14" stroke-width="2"/><text x="180" y="291" text-anchor="middle">D</text><circle class="d-gold" cx="270" cy="286" r="14" stroke-width="2"/><text x="270" y="291" text-anchor="middle">M</text><rect class="d-sage" x="245" y="310" width="50" height="22" rx="5" stroke-width="1.5"/><text x="270" y="326" text-anchor="middle">main</text><text class="s" x="10" y="356">Both branches moved on, so Git makes a new</text><text class="s" x="10" y="372">merge commit, M, with two parents: C and D.</text></svg>', alt:"Two pictures. First, fast-forward: commits A, B and C in a row. The events-page label is on C and the main label is on B. An arrow shows main moving forward to C; no new commit is made, because main had no new commits. Second, merge commit: commits A and B, then the history splits. Commit C is on the new-colors branch and commit D is on main. A new merge commit M joins them and has two parents, C and D. The main label is on M.", cap:"Fast-forward when only one side moved; a merge commit when both did."},
      {list:[
        "**[[fast-forward|Fast-forward]].** If `main` has no new commits since the branch started, Git simply moves the `main` label forward to the branch’s newest commit. No new commit is needed. That’s what happened above.",
        "**Merge commit.** If both branches have new commits, Git combines them and records a **merge commit** with two parents. Git writes the message “Merge branch 'new-colors'” for you. With `--no-edit`, it uses that message without opening an editor."
      ]},
      "Here `main` got a new events item while the `new-colors` branch changed the CSS:",
      {code:"$ git merge --no-edit new-colors\nMerge made by the 'ort' strategy.\n style.css | 1 +\n 1 file changed, 1 insertion(+)\n$ git log --oneline --graph\n*   1c06da1 Merge branch 'new-colors'\n|\\  \n| * 57dab77 Make subheadings dark green\n* | 2fcd75e Add harvest supper to events\n|/  \n* f33b6a6 Add events page\n* fb3c956 Add a note about footer styles\n…", lang:"txt", label:"Output", cap:"`--graph` draws the branches with text: each `*` is a commit, and the lines show where the history split and joined. “ort” is the name of Git’s usual merging method; you don’t need to do anything with it. The list continues below `…`."},
      {h:"Deleting a merged branch"},
      "When a branch is merged, delete its label with `git branch -d name`. The commits stay in the history; only the label goes. Git refuses `-d` if the branch has commits that aren’t merged into the branch you’re on. That protects unfinished work:",
      {code:"$ git branch -d new-colors\nDeleted branch new-colors (was 57dab77).\n$ git branch -d draft-menu\nerror: the branch 'draft-menu' is not fully merged.\nIf you are sure you want to delete it, run 'git branch -D draft-menu'", lang:"txt", label:"Output", cap:"Capital `-D` deletes anyway. Use it only when you really want to drop that work."},
      {h:"Your turn 2 · needs a computer · about 10 minutes"},
      {ol:[
        "On `main`, run `git merge events-page`. Look for `Fast-forward` in the output.",
        "Run `git branch -d events-page`. You should see `Deleted branch events-page`.",
        "Now make a merge commit. Run `git switch -c new-colors`, add `h2 { color: darkgreen; }` to `style.css`, and run `git commit -am \"Make subheadings dark green\"`. (No `style.css` yet? Create it, and run `git add style.css` before the commit.)",
        "Run `git switch main`. Add a second paragraph to `events.html`, and run `git commit -am \"Add harvest supper to events\"`.",
        "Run `git merge --no-edit new-colors`. Look for `Merge made by the 'ort' strategy.` Then run `git log --oneline --graph` and find the place where the lines split and join."
      ]},
      {tip:"Name branches after what they’re for, in small letters with hyphens: `events-page`, `fix-menu-link`, `new-colors`. Older guides use `git checkout -b name` and `git checkout name`; they do the same job as `git switch -c name` and `git switch name`."}
    ]},
    {h:"Branches on GitHub’s website", body:[
      "GitHub’s website has a **branch menu** above the file list. It shows the branch you’re looking at, usually `main`. You can create branches there and switch between them, just like `git switch`.",
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      {ol:[
        "Open `git-practice`. Tap the branch menu (it says **main**).",
        "In the box **Find or create a branch…**, type `events-page`.",
        "Tap the **Create branch** option that appears under the box. It names `events-page` and says it starts from `main`."
      ]},
      "**Expected result:** the branch menu now says **events-page**. The files are the same as on `main`, because the new label points at the same commit.",
      {h:"Your turn 4 · works on a phone · about 6 minutes"},
      {ol:[
        "Check that the branch menu says **events-page**. Tap **Add file**, then **Create new file**.",
        "Name it `events.html` and type `<h1>Events</h1>` and one paragraph.",
        "Tap **Commit changes…**, write `Add events page`, and check that it will commit to **events-page**. Tap **Commit changes**.",
        "Open the branch menu and choose **main**."
      ]},
      "Predict first: will `events.html` be in the file list on `main`? Then look."
    ]},
    {h:"Merging on GitHub’s website", body:[
      "On `main`, `events.html` is **not** listed. It exists only on `events-page`, exactly like `events.html` on a computer before the merge.",
      "On GitHub’s website you merge branches through a page called a **pull request**. It asks: “please merge the commits on this branch into that branch”. Lesson 9 covers pull requests fully, with reviews and discussions. Here you use just the buttons to merge.",
      {h:"Your turn 5 · works on a phone · about 8 minutes"},
      {ol:[
        "On the repository’s front page, you may see a yellow banner that names `events-page`, with a button **Compare & pull request**. Tap it. (No banner? Tap **Pull requests**, then **New pull request**. Choose **base: main** and **compare: events-page**.)",
        "Check the arrow: **base: main ← compare: events-page**. Tap **Create pull request**.",
        "On the next page, tap **Merge pull request**, then **Confirm merge**.",
        "Tap **Delete branch**. Like `git branch -d`, it removes only the label.",
        "Go back to the front page, on `main`. `events.html` is now listed."
      ]},
      {tip:"GitHub’s **Merge pull request** button, on its usual setting, makes a merge commit, even when Git on a computer would fast-forward. Open the commit list: the newest commit is **Merge pull request #1 from …**."},
      {h:"Common misconceptions"},
      {list:[
        "**“A branch is a copy of my files.”** It’s a label pointing at a commit. Files only change when you switch.",
        "**“Switching branches deleted my file.”** It is safe in the other branch’s commits. Switch back and it returns.",
        "**“`git merge events-page` merges main into events-page.”** It merges the named branch **into the branch you’re on**. Switch to the receiving branch first.",
        "**“Deleting a merged branch deletes its work.”** The commits stay in the history; only the label goes."
      ]}
    ]}
   ],
   try:[
    {id:"t2u7-l3-x1", type:"mcq", after:0, q:"Which description of a Git branch is accurate?", options:[
      {t:"A movable label that points at a commit", ok:true, why:"Right. It moves forward when you commit on it. That’s why branches are instant to create and take almost no space."},
      {t:"A full copy of the project in a separate folder", why:"Git doesn’t copy files to make a branch. Your one folder changes to match whichever branch you switch to."},
      {t:"A backup of the repository on GitHub", why:"Branches exist locally too, with or without GitHub. A backup copy elsewhere is a remote or a clone."},
      {t:"A list of files that someone else is allowed to edit", why:"Branches aren’t about permissions; they’re separate lines of commits."}
    ]},
    {id:"t2u7-l3-x7", type:"mcq", after:1, q:"Lucía runs `git switch fix-menu` and gets “Your local changes to the following files would be overwritten by checkout”. What does it mean?", options:[
      {t:"Switching would overwrite her uncommitted edits", ok:true, why:"Right. Git stopped to protect them. Commit them on the current branch, or undo them with `git restore`, then switch."},
      {t:"The branch `fix-menu` doesn’t exist in her repository", why:"Then Git would say it can’t find that branch. This message is about uncommitted changes."},
      {t:"Her repository is damaged", why:"Nothing is damaged. Git refused the switch precisely so nothing is lost."},
      {t:"Git has already overwritten her changes", why:"No: “Aborting” means the switch didn’t happen, and her edits are untouched."}
    ]},
    {id:"t2u7-l3-x2", type:"order", after:2, q:"Ana wants to build a gallery page on a branch and then bring it into `main`. Put her commands in order.", items:[
      {t:"`git switch -c gallery`", why:"Creates the branch and moves onto it, so new commits go there."},
      {t:"`git add gallery.html`", why:"Stages the new page on the gallery branch."},
      {t:"`git commit -m \"Add photo gallery page\"`", why:"Records the work on the gallery branch."},
      {t:"`git switch main`", why:"You merge **into** the branch you’re on, so switch to the receiving branch first."},
      {t:"`git merge gallery`", why:"Brings the gallery commits into main."},
      {t:"`git branch -d gallery`", why:"The work is merged, so the label can go. The commits stay in main’s history."}
    ]},
    {id:"t2u7-l3-x3", type:"mcq", after:2, q:"Dmitri makes a branch, commits twice on it, and nobody commits to `main` meanwhile. He switches to `main` and merges. What does Git do?", options:[
      {t:"A fast-forward: it moves the `main` label to the branch’s latest commit, without a new commit", ok:true, why:"Right. With no new commits on `main`, there’s nothing to combine, so `main` just catches up."},
      {t:"It creates a merge commit with two parents", why:"That happens when both branches have new commits. Here only one side moved."},
      {t:"It reports a merge conflict", why:"Conflicts need both sides to have changed the same lines. `main` didn’t change at all."},
      {t:"It copies the files and deletes the branch", why:"Merging doesn’t delete branches; you do that yourself with `git branch -d`."}
    ]},
    {id:"t2u7-l3-x9", type:"number", after:2, q:"`main` has 6 commits. Dmitri makes a branch from it and commits 3 times on the branch. Nobody commits on `main`. He switches to `main` and runs `git merge` with his branch. How many commits does `main`’s history have now?", answer:9, tol:0, unit:"commits", why:"`main` had no new commits, so this is a fast-forward: the `main` label moves to the branch’s newest commit. No merge commit is made. 6 + 3 = **9**.", wrongs:[
      {v:10, tol:0, why:"A merge commit is made only when both branches have new commits. Here only the branch moved, so it is a fast-forward."},
      {v:6, tol:0, why:"The merge brings the branch’s 3 commits into `main`’s history."},
      {v:3, tol:0, why:"`main` keeps its own 6 commits; the branch’s 3 are added after them."}
    ]},
    {id:"t2u7-l3-x8", type:"explain", after:4, q:"The garden club’s site publishes from `main`. Explain why Amara should build a new events page on a separate branch, and what she does when it is ready.", hint:"What would go live if she committed a half-built page to `main`?", model:"Because the site publishes from `main`, anything committed there goes live. Suppose Amara built the events page on `main`. A half-finished page could be published along with any urgent fix, such as a typo on the home page. On a separate branch, `events-page`, the unfinished work stays off the live site. `main` keeps the working version. So she can still fix and publish the typo on `main` today. A branch is just a movable label on a commit, so it is cheap to make. When the page is ready, she switches to `main` and merges `events-page` into it.", points:["Says `main` holds the working, published site", "Says unfinished work on a branch doesn’t go live", "Says urgent fixes can still be made on `main`", "Says she merges the branch into `main` when it is ready"]}
   ],
   apply:{intro:"Use a branch for a real, small change, so it becomes a habit.", tasks:[
     {t:"A branch for a small change (about 10 minutes)", how:{
       win:["In `garden-club`, run `git switch -c fix-typo`. Change one word in `index.html`, then `git commit -am \"Fix typo on home page\"`.","Run `git switch main`, then `git merge fix-typo`. Was it a fast-forward?","Run `git branch -d fix-typo`, then `git log --oneline --graph`."],
       mac:["In `garden-club`, run `git switch -c fix-typo`. Change one word in `index.html`, then `git commit -am \"Fix typo on home page\"`.","Run `git switch main`, then `git merge fix-typo`. Was it a fast-forward?","Run `git branch -d fix-typo`, then `git log --oneline --graph`."],
       chromeos:["In the Linux Terminal, inside `garden-club`, run `git switch -c fix-typo`. Change one word in `index.html`, then `git commit -am \"Fix typo on home page\"`.","Run `git switch main`, then `git merge fix-typo`. Was it a fast-forward?","Run `git branch -d fix-typo`, then `git log --oneline --graph`."],
       phone:["In `git-practice`, create a branch `fix-typo` from the branch menu.","On that branch, edit `README.md`, change one word, and commit to `fix-typo`.","Open a pull request from `fix-typo` into `main`, merge it, and delete the branch."]
     }, write:"What did Git (or GitHub) print or show when you merged?"}
   ], proof:"A branch created, committed on, merged into `main` and deleted, on a computer or on GitHub’s website."},
   read:[
     {book:"progit", where:"Chapter 3, “Git Branching”: 3.1 Branches in a Nutshell, 3.2 Basic Branching and Merging (up to “Basic Merge Conflicts”), 3.3 Branch Management", note:"Pro Git uses `git checkout -b`; `git switch -c` does the same job."},
     {book:"missing", where:"“Version Control and Git” → “Git command-line interface” → “Branching and merging”"}
   ]
  },
  /* ===================== LESSON 6 · Merge conflicts (id l8) ===================== */
  {id:"t2u7-l8", title:"Merge conflicts", minutes:75,
   hook:{q:"On one branch, Amara changes the meeting time sentence to “Sunday at 8:30”. On another branch, Kenji changes the same sentence to “Saturday at 10:00”. What does Git do when the branches are merged?", options:["It keeps the newer change","It keeps the version on `main`","It stops and asks a person to choose","It deletes both changes"], answer:2, reveal:"It stops and asks. Git can combine changes to different lines on its own, but it can’t know which of two different sentences is right. So it marks the spot in the file and waits for you. This is a merge conflict. It sounds alarming, but it is a normal part of working with branches, and you fix it with your editor and two commands. This lesson walks through one on a computer and one on GitHub’s website."},
   goals:[
     "Say when Git can merge on its own and when a conflict happens",
     "Read the conflict markers `<<<<<<<`, `=======` and `>>>>>>>`",
     "Resolve a conflict step by step, or back out with `git merge --abort`",
     "Resolve a conflict in a pull request on GitHub’s website"
   ],
   learn:[
    {h:"When Git needs your help", body:[
      {lead:"Most merges finish on their own. A conflict happens only when two branches changed the same lines in different ways."},
      "**Time for this lesson:** about 15 minutes of reading and about 60 minutes of practice. Two **Your turn** tasks **need a computer** (`garden-club`). Three **work on a phone** (`git-practice`).",
      "Git compares each branch with the commit where the two branches split. Then it combines the changes:",
      {table:[
        ["What the two branches did","What Git does"],
        ["Changed different files","Merges on its own"],
        ["Changed different parts of the same file","Merges on its own"],
        ["Made exactly the same change to a line","Merges on its own: there is nothing to choose"],
        ["Changed the same line (or lines right next to each other) in different ways","**Conflict**: it asks you"],
        ["One changed a file, the other deleted it","**Conflict**: it asks you"]
      ]},
      "A **[[merge-conflict|merge conflict]]** is not an error, and nothing is broken. Git has merged everything it could, and it marks the one spot where a person must decide."
    ]},
    {h:"A conflict, step by step", body:[
      "On `main`, Amara moved meetings to Sunday. On the `winter-hours` branch, she changed the same sentence to a winter time. Now she merges:",
      {code:"$ git merge winter-hours\nAuto-merging index.html\nCONFLICT (content): Merge conflict in index.html\nAutomatic merge failed; fix conflicts and then commit the result.\n$ git status\nOn branch main\nYou have unmerged paths.\n  (fix conflicts and run \"git commit\")\n  (use \"git merge --abort\" to abort the merge)\n\nUnmerged paths:\n  (use \"git add <file>...\" to mark resolution)\n\tboth modified:   index.html", lang:"txt", label:"Output"},
      "`git status` lists the file as **both modified** and gives the two ways forward: fix it and commit, or abort. She opens `index.html` in her editor:",
      {code:"<body>\n  <h1>Riverside Garden Club</h1>\n<<<<<<< HEAD\n  <p>We meet every Sunday at 8:30.</p>\n=======\n  <p>We meet every Saturday at 10:00 in winter.</p>\n>>>>>>> winter-hours\n  <p><a href=\"about.html\">About us</a></p>\n</body>", lang:"txt", label:"index.html, in the middle of the merge"},
      "Git wrote both versions into the file, fenced off by three **conflict markers**:",
      {fig:'<svg viewBox="0 0 340 286"><defs><marker id="t2u7a4" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><rect class="d-rose" x="10" y="10" width="320" height="28" rx="4" stroke-width="1.5"/><text class="mono" x="18" y="29">&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD</text><text class="s" x="322" y="29" text-anchor="end">start: your side</text><rect class="d-lup" x="10" y="40" width="320" height="28" rx="4" stroke-width="1.5"/><text class="mono" x="18" y="59">Sunday at 8:30.</text><text class="s" x="322" y="59" text-anchor="end">main (where you are)</text><rect class="d-rose" x="10" y="70" width="320" height="28" rx="4" stroke-width="1.5"/><text class="mono" x="18" y="89">=======</text><text class="s" x="322" y="89" text-anchor="end">divider</text><rect class="d-gold" x="10" y="100" width="320" height="28" rx="4" stroke-width="1.5"/><text class="mono" x="18" y="119">Saturday at 10:00</text><text class="s" x="322" y="119" text-anchor="end">winter-hours</text><rect class="d-rose" x="10" y="130" width="320" height="28" rx="4" stroke-width="1.5"/><text class="mono" x="18" y="149">&gt;&gt;&gt;&gt;&gt;&gt;&gt; winter-hours</text><text class="s" x="322" y="149" text-anchor="end">end of conflict</text><path class="d-ink" d="M170,164 L170,194" stroke-width="2" marker-end="url(#t2u7a4)"/><text class="s" x="182" y="184">you decide</text><rect class="d-sage" x="10" y="200" width="320" height="28" rx="4" stroke-width="1.5"/><text class="mono" x="18" y="219">Sunday at 8:30 (10:00 in winter).</text><text class="s" x="10" y="256">Delete the three marker lines, keep what’s right,</text><text class="s" x="10" y="274">then git add the file and git commit.</text></svg>', alt:"The parts of a conflict, top to bottom. A marker line of seven less-than signs and the word HEAD starts the conflict: your side. Then your branch’s version, main, Sunday at 8:30. A line of seven equals signs is the divider. Then the other branch’s version, winter-hours, Saturday at 10:00. A line of seven greater-than signs and the branch name ends the conflict. An arrow labeled you decide leads to the resolved line: Sunday at 8:30, 10:00 in winter. Note: delete the three marker lines, keep what is right, then git add the file and git commit.", cap:"Conflict markers fence off the two versions. The result can be one side, the other, or a mix."},
      {list:[
        "`<<<<<<< HEAD` starts the conflict. The lines after it are **your** side: the branch you’re on (`HEAD`, here `main`).",
        "`=======` divides the two versions.",
        "The lines after it are the **incoming** side: the branch you are merging in.",
        "`>>>>>>> winter-hours` ends the conflict, with the incoming branch’s name."
      ]}
    ]},
    {h:"Resolve it calmly", body:[
      {ol:[
        "Run `git status` to see which files have conflicts (**both modified**).",
        "Open each file and search for `<<<<<<<`.",
        "Edit the text so it says what it should. Keep one side, the other, or a mix. **Delete all three marker lines.** If you’re not sure which is right, ask whoever made the other change.",
        "Save, then run `git add` with the file name. This tells Git the conflict is resolved.",
        "When every file is resolved, run `git commit --no-edit`, which keeps Git’s message “Merge branch '…'”."
      ]},
      "Amara keeps both facts in one sentence, `We meet every Sunday at 8:30 (10:00 in winter).`, deletes the markers and saves. Then:",
      {code:"$ git add index.html\n$ git status\nOn branch main\nAll conflicts fixed but you are still merging.\n  (use \"git commit\" to conclude merge)\n\nChanges to be committed:\n\tmodified:   index.html\n$ git commit --no-edit\n[main 60c7ae8] Merge branch 'winter-hours'\n$ git log --oneline --graph\n*   60c7ae8 Merge branch 'winter-hours'\n|\\  \n| * ed7f387 Give winter meeting time\n* | 549843f Move meetings to Sunday\n|/  \n…", lang:"txt", label:"Output", cap:"The merge is done. The history continues below `…`."},
      {warn:"Don’t commit a file that still contains `<<<<<<<`, `=======` or `>>>>>>>` lines. Git won’t stop you, and in a web page those lines show up as text on the live site. Search for `<<<<<<<` before you commit."},
      {tip:"Many editors help with conflicts. VS Code highlights them and offers buttons such as **Accept Current Change**, **Accept Incoming Change** and **Accept Both Changes**. Check the result anyway."},
      {h:"Your turn 1 · needs a computer · about 15 minutes"},
      {ol:[
        "In `garden-club`, on `main`, run `git switch -c winter-hours`. Change the meeting time sentence in your `index.html` paragraph to `We meet every Saturday at 10:00 in winter.` Save, then run `git commit -am \"Give winter meeting time\"`.",
        "Run `git switch main`. Change **the same sentence** to `We meet every Sunday at 8:30.` Save, then run `git commit -am \"Move meetings to Sunday\"`.",
        "Run `git merge winter-hours`. You should see `CONFLICT (content): Merge conflict in index.html`. Run `git status`.",
        "Open `index.html`, find `<<<<<<<`, write the sentence you want, delete the three marker lines, and save.",
        "Run `git add index.html`, then `git commit --no-edit`, then `git log --oneline --graph`. You should see the merge commit at the top.",
        "Run `git branch -d winter-hours`."
      ]}
    ]},
    {h:"Backing out: git merge --abort", body:[
      "Changed your mind halfway? Merged the wrong branch? `git merge --abort` puts everything back exactly as it was before the merge started. Any resolving you typed is thrown away:",
      {code:"$ git merge summer-hours\nAuto-merging index.html\nCONFLICT (content): Merge conflict in index.html\nAutomatic merge failed; fix conflicts and then commit the result.\n$ git merge --abort\n$ git status\nOn branch main\nnothing to commit, working tree clean", lang:"txt", label:"Output"},
      {h:"Your turn 2 · needs a computer · about 8 minutes"},
      {ol:[
        "Run `git switch -c summer-hours`. Change your meeting sentence again, to a summer time. Save and run `git commit -am \"Give summer meeting time\"`.",
        "Run `git switch main`. Change the same sentence in a different way. Save and run `git commit -am \"Say which months are winter\"`.",
        "Run `git merge summer-hours`. You should see a CONFLICT.",
        "Run `git merge --abort`, then `git status`. You should see `nothing to commit, working tree clean`, as if nothing happened.",
        "Run `git branch -D summer-hours` (capital D) to delete the unmerged practice branch."
      ]}
    ]},
    {h:"Conflicts on GitHub’s website", body:[
      "On GitHub, a conflict shows up in a pull request: the page says the branch has conflicts that must be resolved, and the merge button is not available. For simple conflicts like this one, GitHub offers an editor in the browser.",
      {h:"Your turn 3 · works on a phone · about 8 minutes"},
      "First, make two branches change the same line.",
      {ol:[
        "In `git-practice`, open the branch menu and create a branch `winter-hours` from `main`.",
        "On `winter-hours`, open `index.html`, tap the **pencil**, and change the meeting sentence to `We meet every Saturday at 10:00 in winter.` Commit to `winter-hours`.",
        "Switch the branch menu to **main**. Edit the **same sentence** in `index.html` to `We meet every Sunday at 8:30.` Commit to `main`."
      ]},
      {h:"Your turn 4 · works on a phone · about 4 minutes"},
      {ol:[
        "Tap **Pull requests**, then **New pull request**. Choose **base: main** and **compare: winter-hours**.",
        "Read the message at the top. GitHub says the branches **can’t be automatically merged**. Tap **Create pull request** anyway.",
        "Scroll down. The pull request says the branch has conflicts, and shows a **Resolve conflicts** button."
      ]},
      {h:"Your turn 5 · works on a phone · about 8 minutes"},
      {ol:[
        "Tap **Resolve conflicts**. The editor shows the same three kinds of marker lines, with a branch name after `<<<<<<<` and after `>>>>>>>`.",
        "Edit the text to `We meet every Sunday at 8:30 (10:00 in winter).` Delete all three marker lines.",
        "Tap **Mark as resolved**, then **Commit merge**. (If GitHub asks how to update the branch, choose to continue updating `winter-hours`.)",
        "Back on the pull request, tap **Merge pull request**, then **Confirm merge**, then **Delete branch**.",
        "Open `index.html` on `main`. It shows your combined sentence and no markers."
      ]},
      {tip:"GitHub’s editor can resolve only simple conflicts, where both sides changed the same lines. For other kinds (for example, a file deleted on one side), its **Resolve conflicts** button is not available, and you resolve on a computer."}
    ]},
    {h:"Keeping conflicts small", body:[
      "Conflicts are normal, not a sign of a mistake. You can make them rarer and smaller:",
      {list:[
        "**Keep branches short.** A branch that lasts a day conflicts far less than one that lasts a month.",
        "**Merge `main` into your branch now and then** (`git switch events-page`, then `git merge main`). You meet small conflicts early, on your own branch.",
        "**Avoid needless changes.** Reformatting a whole file touches every line and can conflict with everyone.",
        "**Talk.** If two people need to change the same page, agree who does which part."
      ]},
      {h:"Common misconceptions"},
      {list:[
        "**“A conflict means Git failed or I broke something.”** It means two changes touched the same lines, and a person has to choose. Git has done the rest.",
        "**“Two people editing the same file always causes a conflict.”** Only the same (or neighboring) lines, changed differently, do.",
        "**“I must keep one side exactly.”** You can keep either side, both, or write something new.",
        "**“Git checks that I removed the markers.”** It doesn’t. Search for `<<<<<<<` yourself."
      ]}
    ]}
   ],
   try:[
    {id:"t2u7-l3-x5", type:"sort", after:0, q:"Will these merges conflict? Both branches started from the same commit.", buckets:["Merges automatically","Merge conflict"], items:[
      {t:"One branch edits `about.html`, the other edits `style.css`", b:0, why:"Different files: Git combines them without asking."},
      {t:"Both edit `index.html`: one changes the heading, the other changes the footer, far apart", b:0, why:"Same file but different lines. Git merges different parts of a file automatically."},
      {t:"Both change the same sentence in `index.html` in different ways", b:1, why:"Same lines changed differently: Git can’t choose, so it asks you."},
      {t:"One branch adds `events.html`; the other changes `index.html`", b:0, why:"A new file and an unrelated edit don’t clash."},
      {t:"One branch deletes `menu.html`; the other edits `menu.html`", b:1, why:"Git can’t know whether you want the file deleted or kept with the edit: a modify/delete conflict."}
    ]},
    {id:"t2u7-l8-x1", type:"mcq", after:1, q:"Amara is on `main` and runs `git merge winter-hours`. In the conflicted file, which version comes between `=======` and `>>>>>>> winter-hours`?", options:[
      {t:"The version from `winter-hours`, the branch she is merging in", ok:true, why:"Right. The incoming branch’s lines come after the divider, and its name follows `>>>>>>>`."},
      {t:"The version from `main`, the branch she is on", why:"Her own branch (`HEAD`) comes first, between `<<<<<<< HEAD` and `=======`."},
      {t:"The version from before either branch changed it", why:"Git’s usual markers show only the two sides. The older version isn’t shown."},
      {t:"Git’s suggested answer", why:"Git doesn’t suggest an answer. It shows both versions and leaves the choice to you."}
    ]},
    {id:"t2u7-l3-x4", type:"spot", after:1, q:"This file is in the middle of a merge conflict. Tap every line that must be **deleted** before you commit.", ask:"must be deleted", mono:true, parts:[
      {t:"<h2>Opening hours</h2>", flag:false, why:"Outside the conflict: both branches agree on this line, so keep it."}, "\n",
      {t:"<<<<<<< HEAD", flag:true, why:"A conflict marker. All three markers must go."}, "\n",
      {t:"<p>Monday to Friday, 9:00–17:00</p>", flag:false, why:"One side’s version. It might be kept, combined or deleted, depending on what’s right; it isn’t automatically wrong."}, "\n",
      {t:"=======", flag:true, why:"The divider between the two versions: a marker, so delete it."}, "\n",
      {t:"<p>Monday to Saturday, 9:00–17:00</p>", flag:false, why:"The other side’s version. You decide what to keep; it isn’t automatically wrong either."}, "\n",
      {t:">>>>>>> new-hours", flag:true, why:"The end marker, with the incoming branch’s name. Delete it."}
    ]},
    {id:"t2u7-l8-x2", type:"order", after:2, q:"Put Kenji’s steps for resolving a conflict in `about.html` in order.", items:[
      {t:"Read the CONFLICT message and run `git status`", why:"`git status` lists the conflicted files as “both modified”."},
      {t:"Open `about.html` and search for `<<<<<<<`", why:"The markers show where the two versions are."},
      {t:"Write the right text and delete all three marker lines, then save", why:"The file must contain only the final text, with no markers."},
      {t:"Run `git add about.html`", why:"Adding the file tells Git that this conflict is resolved."},
      {t:"Run `git commit --no-edit`", why:"The commit finishes the merge, with Git’s message “Merge branch '…'”."}
    ]},
    {id:"t2u7-l8-x3", type:"number", after:2, q:"A merge stops with conflicts in two places in `index.html` and one place in `about.html`. Each conflict has the usual markers. How many marker lines must be deleted before committing?", answer:9, tol:0, unit:"lines", why:"Each conflict has three marker lines: `<<<<<<<`, `=======` and `>>>>>>>`. There are 3 conflicts, so 3 × 3 = **9**.", wrongs:[
      {v:6, tol:0, why:"`about.html` has a conflict too, so there are three conflicts in all, not two."},
      {v:3, tol:0, why:"Three marker lines belong to each conflict. With three conflicts, that is nine."},
      {v:2, tol:0, why:"Each conflict has three markers, including the `=======` divider in the middle."}
    ]},
    {id:"t2u7-l3-x6", type:"mcq", after:3, q:"Halfway through resolving three conflicted files, Oluwaseun realizes he merged the wrong branch. What’s the cleanest way out?", options:[
      {t:"`git merge --abort`, which returns everything to how it was before the merge", ok:true, why:"Right. Git suggests this in `git status` during a merge. Then he can merge the right branch."},
      {t:"Delete the `.git` folder", why:"That destroys the entire history. Far too drastic: the merge can simply be aborted."},
      {t:"Commit the files with the markers still in, then fix them later", why:"That records a broken merge with marker lines in the files. Abort instead."},
      {t:"`git branch -d main`", why:"Deleting `main` isn’t possible while you’re on it, and wouldn’t undo the merge anyway."}
    ]}
   ],
   apply:{intro:"Explain a conflict in your own words. You can do this on any device.", tasks:[
     {t:"Explain your conflict (works on a phone, about 10 minutes)", how:["Copy the conflict from Your turn 1 or Your turn 5, with its three marker lines.","Under each part, write what it is: your side, the divider, the incoming side, the end.","Write the line you chose, and why."], write:"The conflict, your labels and your chosen line."}
   ], proof:"A conflict resolved and merged, on a computer or on GitHub. On a computer, a merge you backed out of with `git merge --abort`. The parts of a conflict, explained in your own words."},
   read:[
     {book:"progit", where:"Chapter 3, “Git Branching”: 3.2 Basic Branching and Merging → “Basic Merge Conflicts”"},
     {book:"swc", where:"Version Control with Git → “Conflicts”"}
   ]
  },
  /* ===================== LESSON 7 · Connecting to GitHub (id l4) ===================== */
  {id:"t2u7-l4", title:"Connecting to GitHub: push and clone", minutes:80,
   hook:{q:"Kaito runs `git push` for the first time. Git asks for his GitHub username and then a password. He types his GitHub account password. What happens?", options:["It works: that’s what the prompt is for","It fails: GitHub no longer accepts account passwords for Git commands; it needs another sign-in method","It works, but only for public repositories","GitHub locks his account for a day"], answer:1, reveal:"It fails. GitHub stopped accepting account passwords for Git commands on August 13, 2021. Git now needs another way to prove who you are. The easiest ways sign you in once through your browser, and then Git never asks again. This lesson connects the repository on your computer to GitHub, signs you in safely, and sends your commits there."},
   goals:[
     "Explain what a remote is, and what `git push` and `git clone` copy",
     "Sign Git in to GitHub safely, without your password",
     "Put a local repository on GitHub with `git remote add` and `git push -u`",
     "Copy a GitHub repository to your computer with `git clone`"
   ],
   learn:[
    {h:"Remotes: the same repository, somewhere else", body:[
      {lead:"So far, your `garden-club` repository has been only on your computer. A remote is another copy of it, usually on GitHub, that you can send commits to and get commits from."},
      "**Time for this lesson:** about 20 minutes of reading and about 60 minutes of practice. Three **Your turn** tasks **work on a phone**. Two **need a computer**, and sign-in can take a while the first time.",
      "A **[[remote|remote]]** is a named address of another copy of the repository. The usual name for the main one is **`origin`**. It isn’t a special word: it is just the name most guides use, and the name `git clone` gives automatically.",
      {fig:'<svg viewBox="0 0 340 346"><defs><marker id="t2u7a5" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><rect class="d-gold" x="30" y="10" width="280" height="72" rx="8" stroke-width="2"/><text x="170" y="38" text-anchor="middle">GitHub: garden-club</text><text class="s" x="170" y="58" text-anchor="middle">the remote, called origin</text><text class="s" x="170" y="74" text-anchor="middle">commits + history, online</text><path class="d-ink" d="M55,200 L55,90" stroke-width="2" marker-end="url(#t2u7a5)"/><text class="mono" x="62" y="140">push</text><path class="d-ink" d="M115,88 L115,198" stroke-width="2" marker-end="url(#t2u7a5)"/><text class="mono" x="122" y="160">pull</text><path class="d-ink" d="M225,200 L225,90" stroke-width="2" marker-end="url(#t2u7a5)"/><text class="mono" x="232" y="140">push</text><path class="d-ink" d="M285,88 L285,198" stroke-width="2" marker-end="url(#t2u7a5)"/><text class="mono" x="292" y="160">pull</text><rect class="d-lup" x="10" y="204" width="150" height="72" rx="8" stroke-width="2"/><text x="85" y="232" text-anchor="middle">Amara’s laptop</text><text class="s" x="85" y="252" text-anchor="middle">full copy</text><text class="s" x="85" y="268" text-anchor="middle">+ all history</text><rect class="d-lup" x="180" y="204" width="150" height="72" rx="8" stroke-width="2"/><text x="255" y="232" text-anchor="middle">Kenji’s laptop</text><text class="s" x="255" y="252" text-anchor="middle">full copy</text><text class="s" x="255" y="268" text-anchor="middle">+ all history</text><text class="s" x="10" y="306">push sends commits the remote doesn’t have;</text><text class="s" x="10" y="322">pull gets commits you don’t have and merges them.</text><text class="s" x="10" y="338">git clone makes the first copy, with origin set.</text></svg>', alt:"A GitHub repository called garden-club, the remote named origin, at the top. Below it, Amara’s laptop and Kenji’s laptop, each with a full copy and all history. From each laptop, an arrow labeled push goes up to GitHub and an arrow labeled pull comes down. Notes: push sends commits the remote doesn’t have; pull gets commits you don’t have and merges them; git clone makes the first copy, with origin set.", cap:"Everyone has a complete repository. GitHub is the shared meeting point, not the only copy."},
      {table:[
        ["Command","What it copies","Lesson"],
        ["`git push`","Sends your new commits on the current branch to the remote","This one"],
        ["`git clone URL`","Downloads a whole repository, with its history, into a new folder, and names its address `origin`","This one"],
        ["`git pull`","Gets the remote’s new commits and merges them into your branch","Lesson 8"]
      ]},
      {key:"Nothing moves between your computer and GitHub until you [[push|push]] or [[pull|pull]]. Commits made on your laptop stay on your laptop until you push them."}
    ]},
    {h:"Signing in safely", body:[
      "Anyone may download a public repository, but only people with permission may push to it. So Git must prove to GitHub that it is you. **Your GitHub password doesn’t work for this.** Use the route for your computer:",
      {table:[
        ["Computer","Recommended route"],
        ["Windows 10 or 11","**Git Credential Manager**, which came with Git for Windows. On your first push, a window opens: choose to sign in with your browser, and approve in the browser. It then remembers you. Nothing to set up now."],
        ["Mac or Chromebook","**GitHub CLI**, GitHub’s own command-line tool, called `gh`. Install it once, then run `gh auth login`. It signs you in through your browser and sets Git up to use that sign-in."]
      ]},
      "For `gh auth login`, answer its questions like this: **GitHub.com**, then **HTTPS**, then **Yes** to signing Git in with your GitHub credentials, then **Login with a web browser**. The order can vary between versions. It shows a one-time code; copy it, press [[kbd:Enter]], and paste the code into the page that opens.",
      {tip:"**Other ways: tokens and SSH keys.** You may read about two more. A [[personal-access-token|personal access token]] is a long random string you create on GitHub and paste when Git asks for a “password”. An [[ssh-key|SSH key]] is a pair of files: one private, which stays on your computer, and one public, whose name ends in `.pub`, which you add to GitHub. Both work, but they take more steps. If you ever need them, follow GitHub’s own guides, step by step."},
      {warn:"Treat tokens and private SSH keys like passwords. Never paste them into a repository, a chat, a forum post or an AI tool. If you ever make a token, give it an expiry date and only the access it needs (GitHub calls these **fine-grained** tokens), and keep it in a [[password-manager|password manager]]. Only type your GitHub details into github.com itself, and be suspicious of any message that asks you for a token."}
    ]},
    {h:"Put your local repository on GitHub", body:[
      "To put `garden-club` on GitHub, Amara first creates an **empty** repository there. Empty matters: the history is coming from her computer, so GitHub must not make its own first commit.",
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      {ol:[
        "Open **github.com/new**. Name the repository `garden-club`.",
        "Choose **Public** or **Private**. Public means anyone can see the files and the whole history. Private means only you and people you invite. Either is fine for practice; never put secrets in either.",
        "Leave **Add README** **off**. Don’t add a `.gitignore` or a license either.",
        "Tap **Create repository**.",
        "Read the page that opens. Find the box **…or push an existing repository from the command line**. Copy its three lines into your notes: they hold your own address, ready for your computer."
      ]},
      "Here are Amara’s three lines, with her made-up username `amara-m`:",
      {code:"git remote add origin https://github.com/amara-m/garden-club.git\ngit branch -M main\ngit push -u origin main", lang:"sh", label:"Three commands", cap:"Use the lines GitHub shows you, with your own username."},
      {list:[
        "`git remote add origin URL` saves the address under the name `origin`. `git remote -v` lists your remotes and their addresses.",
        "`git branch -M main` names the current branch `main`. If it is already called `main`, nothing changes.",
        "`git push -u origin main` sends the `main` branch to `origin`. `-u` also links your `main` to GitHub’s `main` (Git calls it `origin/main`). After this first time, plain `git push` is enough."
      ]},
      {code:"$ git push -u origin main\n…\nTo https://github.com/amara-m/garden-club.git\n * [new branch]      main -> main\nbranch 'main' set up to track 'origin/main'.", lang:"txt", label:"Output", cap:"Tested with a stand-in for GitHub on the same computer; the address has been replaced. Git also prints some progress lines (the `…`), which vary."},
      {h:"Your turn 2 · needs a computer · about 20 minutes"},
      {ol:[
        "**Mac or Chromebook only:** install the GitHub CLI. Mac: download the installer from **cli.github.com**, or run `brew install gh` if you use Homebrew. Chromebook: follow the Debian steps linked from cli.github.com. Then run `gh auth login` and answer as above.",
        "In your terminal, `cd` into `garden-club`. Run `git status` and check it says `nothing to commit, working tree clean`. Commit anything left over first.",
        "Type your three lines from Your turn 1, one at a time.",
        "On Windows, a sign-in window may open during the push. Sign in with your browser.",
        "Reload the repository page on GitHub. Your files are there. Open the clock icon with **Commits**: every commit from Lessons 3 to 6 is there, with your messages."
      ]}
    ]},
    {h:"Clone: copy a repository to your computer", body:[
      "Kenji joins the club’s project. On the repository page he taps the green **Code** button and copies the **HTTPS** address. Then, in a normal folder (not inside another repository), he [[clone|clones]] it:",
      {code:"git clone https://github.com/amara-m/garden-club.git\ncd garden-club", lang:"sh", label:"Two commands"},
      {code:"$ git clone https://github.com/amara-m/garden-club.git\nCloning into 'garden-club'...\n…\n$ cd garden-club\n$ git log --oneline -3\n31ae8f9 Say which months are winter\n60c7ae8 Merge branch 'winter-hours'\n549843f Move meetings to Sunday", lang:"txt", label:"Output", cap:"`-3` shows only the newest three commits. Kenji has the files and the full history."},
      "`git clone` made a new folder called `garden-club`, with all the files, every commit, and `origin` already set to the address.",
      {warn:"Clone into a normal folder, **not inside another repository**. Before cloning, run `git status`: it should say `fatal: not a git repository`. If it shows a branch instead, you are inside a repository. Move out with `cd ..` and check again."},
      {h:"Your turn 3 · works on a phone · about 4 minutes"},
      {ol:[
        "Open your `git-practice` repository. Tap the green **Code** button. Under **HTTPS**, copy the address. It ends in `.git`.",
        "In your notes, write the clone command for it: `git clone` followed by a space and the address.",
        "Under it, write the `cd` command that moves into the new folder. (The folder has the repository’s name.)"
      ]},
      {h:"Your turn 4 · needs a computer · about 10 minutes"},
      {ol:[
        "In your terminal, go to a normal folder, such as your Documents folder. (If you are inside `garden-club`, run `cd ..` first.) Run `git status` and check that it says `fatal: not a git repository`.",
        "Run your clone command for `git-practice` from Your turn 3. It is private, so Git signs you in.",
        "Run your `cd` command, then `git log --oneline`. You should see every commit you made on GitHub’s website, from Lesson 1 onward.",
        "Run `git remote -v`. You should see two lines starting with `origin` and your address."
      ]}
    ]},
    {h:"Editing in the browser, and common misconceptions", body:[
      "On a computer or tablet, GitHub also offers **github.dev**: the VS Code editor, running in the browser. On a repository page, press the [[kbd:.]] (period) key, or change `github.com` to `github.dev` in the address. You can edit several files and commit them together. It needs a keyboard and a large screen, so it suits a computer better than a phone. It can’t run your site’s code or Git commands.",
      {tip:"**GitHub Desktop** (Windows and macOS) clones and pushes with buttons. Use **File → Clone Repository**, and the button in the top bar, which changes between **Fetch origin**, **Pull origin** and **Push origin** as needed."},
      {h:"Common misconceptions"},
      {list:[
        "**“Committing puts my work on GitHub.”** Commits stay on your computer until you push.",
        "**“`origin` is a special GitHub word.”** It’s just the usual name for the main remote.",
        "**“Git wants my GitHub password.”** It needs a sign-in through your browser (Git Credential Manager or `gh`), a token or an SSH key.",
        "**“A private repository is a safe place for passwords.”** Everyone you invite, and every clone, gets a copy. Keep secrets out of all repositories (Lesson 10)."
      ]}
    ]}
   ],
   try:[
    {id:"t2u7-l4-x2", type:"mcq", after:0, q:"Fatima makes three commits on her laptop at a café with no Wi-Fi. Her colleague checks the GitHub repository. What does the colleague see?", options:[
      {t:"None of them, until she pushes", ok:true, why:"Right. They exist only on Fatima’s laptop: committing is local. Pushing is the step that sends commits to GitHub."},
      {t:"All three, because Git syncs automatically", why:"Git never syncs on its own. Nothing moves until a push or a pull."},
      {t:"The commits, but not their messages", why:"Nothing has reached GitHub yet, messages or otherwise."},
      {t:"An error saying Fatima is offline", why:"GitHub doesn’t know about her local repository at all until she pushes."}
    ]},
    {id:"t2u7-l4-x3", type:"sort", after:1, q:"Safe ways to let Git sign in to GitHub, or not?", buckets:["Safe","Not safe"], items:[
      {t:"`gh auth login` and sign in through the browser", b:0, why:"GitHub’s own CLI signs you in on github.com and stores the credential securely."},
      {t:"Git Credential Manager’s browser sign-in", b:0, why:"Included with Git for Windows; you sign in on GitHub itself and it stores the credential securely."},
      {t:"Paste a token into a file in the repository so you don’t forget it", b:1, why:"Anything committed can end up public, and the history keeps it. Tokens must never go in a repository."},
      {t:"An SSH key whose public half is added to your GitHub settings", b:0, why:"Only the public key is shared; the private key stays on your computer."},
      {t:"Send your token to a friend in a chat so they can push for you", b:1, why:"A token acts as you. Add the friend as a collaborator on the repository instead."},
      {t:"A fine-grained token with an expiry date, kept in a password manager", b:0, why:"Limited access, expiring, and stored safely: GitHub’s recommended kind of token."}
    ]},
    {id:"t2u7-l4-x4", type:"order", after:2, q:"Put the steps to publish an existing local repository on GitHub in order.", items:[
      {t:"Create an empty repository on GitHub (no README)", why:"The history is coming from your computer, so the GitHub side should start empty."},
      {t:"Copy the repository’s address from the page GitHub shows next", why:"The address only exists once the repository has been created."},
      {t:"`git remote add origin https://github.com/…/garden-club.git`", why:"Tells your local repository where the remote is, using the address you copied."},
      {t:"`git push -u origin main`", why:"Needs `origin` to exist. Sends the commits and links `main` to `origin/main` for future pushes and pulls."},
      {t:"Reload the repository page and check the commits arrived", why:"Confirms the push worked."}
    ]},
    {id:"t2u7-l4-x9", type:"mcq", after:2, q:"Sione pushes `main` for the first time with `git push -u origin main`. What does the `-u` do?", options:[
      {t:"It links his `main` to GitHub’s `main`, so later he can just type `git push`", ok:true, why:"Right. Git then prints `branch 'main' set up to track 'origin/main'`, and plain `git push` knows where to go."},
      {t:"It uploads only the files he changed", why:"Git always sends only the commits GitHub doesn’t have yet. That is how every push works, with or without `-u`."},
      {t:"It updates GitHub’s copy even if someone else pushed first", why:"No option of `-u` does that. Lesson 8 shows what happens when someone pushed first."},
      {t:"It makes the repository public", why:"Visibility is chosen on GitHub, not by a Git command."}
    ]},
    {id:"t2u7-l4-x10", type:"spot", after:3, q:"Ama ran some commands in her terminal. Tap every output that shows she is **inside** a repository, where she should **not** clone.", ask:"inside a repository", mono:true, parts:[
      {t:"On branch main", flag:true, why:"`git status` named a branch, so this folder is inside a repository. Move out with `cd ..` before cloning."}, "\n",
      {t:"fatal: not a git repository (or any of the parent directories): .git", flag:false, why:"This is the answer you want before cloning: Git found no repository here."}, "\n",
      {t:"Your branch is up to date with 'origin/main'.", flag:true, why:"Only a repository has a branch linked to `origin`. She is inside one."}, "\n",
      {t:"Initialized empty Git repository in /home/ama/notes/.git/", flag:true, why:"`git init` just made this folder a repository. Cloning inside it would put one repository inside another."}, "\n",
      {t:"Cloning into 'garden-club'...", flag:false, why:"This is what `git clone` prints as it starts. It doesn’t say anything about the folder she was in."}
    ]},
    {id:"t2u7-l4-x11", type:"mcq", after:2, q:"Lucía creates a **public** repository for her practice site. What can strangers see?", options:[
      {t:"Every file, and every old commit with its message and author", ok:true, why:"Right. Public means everything in the repository can be read and copied by anyone, old commits included. That is why secrets must never be committed, and why a noreply email helps."},
      {t:"Only the newest version of each file", why:"The whole history is public too. Anyone can open old commits."},
      {t:"Only the README", why:"Every file in a public repository can be read."},
      {t:"Nothing, unless she sends them the address", why:"Public repositories can be found through search and through her profile."}
    ]}
   ],
   apply:{intro:"Put the repository you built on GitHub, and get a GitHub repository onto your computer. If you have only a phone, prepare the commands.", tasks:[
     {t:"Push and clone (about 25 minutes)", how:{
       win:["Do Your turn 2: push `garden-club` with the three lines from GitHub’s page. Sign in with your browser when the window opens.","Do Your turn 4: clone `git-practice` into your Documents folder.","Reload `garden-club` on GitHub and check the commit list."],
       mac:["Install `gh`, run `gh auth login`, then do Your turn 2: push `garden-club`.","Do Your turn 4: clone `git-practice` into your Documents folder.","Reload `garden-club` on GitHub and check the commit list."],
       chromeos:["Install `gh` (Debian steps from cli.github.com), run `gh auth login`, then do Your turn 2: push `garden-club`.","Do Your turn 4: clone `git-practice` in the Linux Terminal.","Reload `garden-club` on GitHub in Chrome and check the commit list."],
       phone:["Do Your turns 1 and 3: create the empty `garden-club` repository, and save your push and clone commands in your notes.","Open your `git-practice` commit list and count the commits. When you clone it on a computer, `git log --oneline` will show the same number."]
     }, write:"Paste the last lines of your push output, or your saved commands."}
   ], proof:"`garden-club` on GitHub with its full history, and `git-practice` cloned to your computer. On a phone only: an empty `garden-club` repository and your commands saved for later."},
   read:[
     {book:"progit", where:"Chapter 2, “Git Basics”: 2.5 Working with Remotes; Chapter 6, “GitHub”: 6.1 Account Setup and Configuration"},
     {book:"ghdocs", where:"Get started → Git basics → About remote repositories; Caching your GitHub credentials in Git"},
     {book:"swc", where:"Version Control with Git → “Remotes in GitHub”", note:"This episode uses SSH keys to sign in. HTTPS with a credential manager or `gh`, as in this lesson, is an equally good choice."}
   ]
  },
  /* ===================== LESSON 8 · Pull, push and working together (id l9) ===================== */
  {id:"t2u7-l9", title:"Pull, push and working together", minutes:80,
   hook:{q:"Amara runs `git fetch`. It downloads two new commits that Kenji pushed. Do the files in her folder change?", options:["Yes: fetch copies Kenji’s changes into her files","No: fetch only downloads the commits; her files change when she merges them","Yes, but only the files Kenji changed","No: fetch only checks whether there are new commits, and downloads nothing"], answer:1, reveal:"No. `git fetch` downloads the new commits into her repository, but leaves her branch and her files alone. `git pull` does a fetch and then a merge, and the merge is what changes her files. This lesson is about the everyday rhythm of working with others: pull first, work, then push. You’ll also meet a rejected push on purpose, so the first real one doesn’t worry you."},
   goals:[
     "Follow the daily loop: pull, commit, push",
     "Tell `git fetch` from `git pull`, and read “ahead” and “behind” in `git status`",
     "Fix a rejected push with `git pull`, then `git push`, and never with `--force`",
     "Update a GitHub Pages site by pushing, or by committing on the website"
   ],
   learn:[
    {h:"The daily loop", body:[
      {lead:"When several people share a repository, every working session follows the same three steps."},
      "**Time for this lesson:** about 20 minutes of reading and about 60 minutes of practice. Three **Your turn** tasks **work on a phone**. Two **need a computer**, with the `garden-club` repository you pushed in Lesson 7.",
      {ol:[
        "**`git pull`** first, to get everyone else’s new commits.",
        "Edit, `git add`, `git commit`, as in Lesson 3. Commit as often as you like: it all stays on your computer.",
        "**`git push`** to share your commits."
      ]},
      "[[pull|`git pull`]] is two steps in one. First it **fetches**: it downloads the remote’s new commits into your repository. Then it **merges** them into your current branch, as in Lesson 5. You can also fetch alone, with `git fetch`. That is always safe: it changes no files, so you can look before you merge.",
      "`git status` compares your branch with what Git last fetched from GitHub. After Kenji made a commit on his laptop, it said:",
      {code:"$ git status\nOn branch main\nYour branch is ahead of 'origin/main' by 1 commit.\n  (use \"git push\" to publish your local commits)\n\nnothing to commit, working tree clean", lang:"txt", label:"Output", cap:"**Ahead** means: you have commits that GitHub doesn’t have yet. Push them."},
      "And after `git fetch` brought in two commits that Amara had pushed:",
      {code:"$ git fetch\nFrom https://github.com/amara-m/garden-club\n   9e58ca2..689a1bc  main       -> origin/main\n$ git status\nOn branch main\nYour branch is behind 'origin/main' by 2 commits, and can be fast-forwarded.\n  (use \"git pull\" to update your local branch)", lang:"txt", label:"Output", cap:"**Behind** means: GitHub has commits you don’t have. Pull them. (Tested with a stand-in for GitHub; the address has been replaced.)"},
      {warn:"`git status` only knows what Git last fetched. “Up to date” can be out of date if a teammate pushed a minute ago. Run `git pull` (or `git fetch`) when you start work."}
    ]},
    {h:"When a push is rejected", body:[
      "Kenji pushed a commit that changed `about.html`. Amara hadn’t pulled. She committed a change to `index.html` and tried to push:",
      {code:"$ git push\nTo https://github.com/amara-m/garden-club.git\n ! [rejected]        main -> main (fetch first)\nerror: failed to push some refs to 'https://github.com/amara-m/garden-club.git'\nhint: Updates were rejected because the remote contains work that you do not\nhint: have locally. This is usually caused by another repository pushing to\nhint: the same ref. If you want to integrate the remote changes, use\nhint: 'git pull' before pushing again.\nhint: See the 'Note about fast-forwards' in 'git push --help' for details.", lang:"txt", label:"Output", cap:"Tested with a stand-in for GitHub; the address has been replaced. The hint wording varies a little between Git versions."},
      "Nothing is wrong, and nothing was lost. GitHub refused the push so that it wouldn’t throw away Kenji’s commit. The fix is in the hint: `git pull`, then `git push`.",
      {h:"The first pull may ask a question"},
      "On a new Git setup, that pull may stop with a long hint instead:",
      {code:"$ git pull\nFrom https://github.com/amara-m/garden-club\n   31ae8f9..9e58ca2  main       -> origin/main\nhint: You have divergent branches and need to specify how to reconcile them.\nhint: You can do so by running one of the following commands sometime before\nhint: your next pull:\nhint: \nhint:   git config pull.rebase false  # merge\nhint:   git config pull.rebase true   # rebase\nhint:   git config pull.ff only       # fast-forward only\n…\nfatal: Need to specify how to reconcile divergent branches.", lang:"txt", label:"Output"},
      "**Divergent** means both sides have new commits: Kenji’s on GitHub, Amara’s on her laptop. Git asks how to combine them. The simplest choice for beginners is to **merge**, as in Lesson 5. Set it once, for every repository on your computer:",
      {code:"git config --global pull.rebase false", lang:"sh", label:"Type this once"},
      {code:"$ git pull\nMerge made by the 'ort' strategy.\n about.html | 1 +\n 1 file changed, 1 insertion(+)\n$ git log --oneline --graph -4\n*   689a1bc Merge branch 'main' of https://github.com/amara-m/garden-club\n|\\  \n| * 9e58ca2 Welcome new members on About page\n* | b110832 Add next work day\n|/  \n…\n$ git push\nTo https://github.com/amara-m/garden-club.git\n   9e58ca2..689a1bc  main -> main", lang:"txt", label:"Output", cap:"The pull made a merge commit, joining Kenji’s commit and Amara’s. Then her push went through."},
      {tip:"Because this pull makes a merge commit, Git may open your text editor with a ready-made message, “Merge branch 'main' of …”. Just save and close it. If it is Vim (a screen of `~` lines), press [[kbd:Esc]], type `:wq` and press [[kbd:Enter]]."},
      "If both of you changed the **same lines**, the pull stops with a merge conflict instead. You resolve it exactly as in Lesson 6, commit, then push.",
      {warn:"Online answers sometimes suggest `git push --force` to get past a rejection. **Don’t**, on any branch other people use. It replaces GitHub’s history with yours and **deletes their commits from it**. Pull and merge instead."}
    ]},
    {h:"Practice with a pretend teammate", body:[
      "You can meet a rejected push safely on your own: GitHub’s website plays your teammate.",
      {h:"Your turn 1 · works on a phone · about 4 minutes"},
      "Play Kenji. In your browser, open your `garden-club` repository on GitHub. (Phone only, with no computer? Use `git-practice` for all the phone tasks.)",
      {ol:[
        "Open `index.html` and tap the **pencil**.",
        "Under the `<h1>` line, add `<p>New members are always welcome.</p>`.",
        "Commit directly to `main` with the message `Welcome new members`."
      ]},
      {h:"Your turn 2 · needs a computer · about 15 minutes"},
      "Now be Amara, on your computer. **Don’t pull yet.**",
      {ol:[
        "In `garden-club`, open `style.css`, add the line `p { line-height: 1.5; }` and save. (A different file from Kenji’s, so there will be no conflict.)",
        "Run `git commit -am \"Space out paragraphs\"`.",
        "Run `git push`. You should see `! [rejected]` and the hint about `git pull`.",
        "Run `git config --global pull.rebase false`, then `git pull`. If an editor opens, save and close it. You should see `Merge made by the 'ort' strategy.`",
        "Run `git log --oneline --graph -4` and find both commits joined by a merge commit. Then run `git push`. This time it goes through."
      ]},
      {h:"Your turn 3 · works on a phone · about 4 minutes"},
      {ol:[
        "Open the commit list of `garden-club` on GitHub. The newest commit is **Merge branch 'main' of https://github.com/…**. Tap it.",
        "Near the top, find **2 parents**, with two short hashes: Kenji’s commit and yours.",
        "Phone only? In `git-practice`, open the commit **Merge pull request #1 from …** (Lesson 5). It has 2 parents too: every merge commit does."
      ]}
    ]},
    {h:"Publishing your Pages site with Git", body:[
      "Your Unit 5 site is a repository on GitHub, and [[github-pages|GitHub Pages]] publishes it from one branch, usually `main`. Each new commit on that branch starts a new **deploy**: GitHub builds and publishes the site again. It doesn’t matter whether the commit was pushed from a computer or made on the website.",
      "With Git on a computer, you clone the site once. Then you edit, and preview the page in your browser straight from the folder. You commit, and push only when it looks right. If a push breaks something, `git revert` the bad commit and push again. Pages publishes the fixed version.",
      {h:"Your turn 4 · works on a phone · about 8 minutes"},
      {ol:[
        "Open your Unit 5 site’s repository and open `index.html`.",
        "Tap the **pencil**, make one small change, such as a sentence in a paragraph.",
        "Commit directly to `main`, with a clear message.",
        "Tap the **Actions** tab. Wait until the newest run shows a green check mark. It usually takes a minute or two.",
        "Open your live site and reload it. Your change is there."
      ]},
      {h:"Your turn 5 · needs a computer · about 15 minutes"},
      {ol:[
        "Go to a normal folder (not inside a repository). Copy your site’s HTTPS address from the green **Code** button, and run `git clone` with it. Then `cd` into the new folder.",
        "Change something small in `index.html`. Open the file in your browser to preview it.",
        "Run `git commit -am \"…\"` with a clear message, then `git push`.",
        "Watch the **Actions** tab for the green check mark, then reload your live site."
      ]},
      {key:"With Git, publishing is “commit, push, wait for the green check mark”. The live site always matches the newest commit on the publishing branch."},
      {h:"Common misconceptions"},
      {list:[
        "**“`git fetch` changes my files.”** It only downloads commits. `git pull` (fetch and merge) changes your files.",
        "**“A rejected push means I broke something.”** It means someone else pushed first. Pull, then push.",
        "**“`--force` fixes rejected pushes.”** It can delete other people’s work from the shared branch.",
        "**“`git status` checks GitHub live.”** It compares with what Git last fetched."
      ]}
    ]}
   ],
   try:[
    {id:"t2u7-l4-x1", type:"match", after:0, q:"Match each command with what it does.", pairs:[
      ["`git clone URL`","Copies a whole repository and its history into a new folder","It also sets up `origin` to point at the URL."],
      ["`git push`","Sends your new local commits to the remote","Only commits the remote doesn’t have yet are sent."],
      ["`git fetch`","Downloads new commits from the remote without changing your files","Safe at any time; your branch and working tree stay as they are."],
      ["`git pull`","Downloads new commits and merges them into your current branch","A fetch plus a merge."]
    ]},
    {id:"t2u7-l9-x1", type:"mcq", after:0, q:"Kenji runs `git status` and reads: “Your branch is behind 'origin/main' by 2 commits, and can be fast-forwarded.” What should he do?", options:[
      {t:"Run `git pull` to get the 2 commits", ok:true, why:"Right. GitHub has 2 commits he doesn’t have, and he has none of his own to combine, so the pull is a simple fast-forward."},
      {t:"Run `git push` to send his 2 commits", why:"“Behind” means GitHub has commits he lacks. “Ahead” would mean he has commits to push."},
      {t:"Nothing: “behind” is an error he can ignore", why:"It isn’t an error. It tells him his copy is missing 2 commits from GitHub."},
      {t:"Delete his folder and clone again", why:"Far too drastic. A pull brings in the 2 commits and keeps his own work."}
    ]},
    {id:"t2u7-l4-x5", type:"number", after:0, q:"Kenji’s `main` matched GitHub this morning. Since then he has made 4 commits and pushed after the first 2. He hasn’t pulled, and nobody else has pushed. `git status` says his branch is ahead of `origin/main` by how many commits?", answer:2, tol:0, unit:"commits", why:"He pushed after 2 commits, so GitHub has those. The 2 commits made after the push exist only on his laptop: ahead by 4 − 2 = 2.", wrongs:[
      {v:4, why:"That counts every commit today, but the first 2 were already pushed, so GitHub has them."},
      {v:0, why:"Only true if he had pushed after his last commit. The last 2 commits haven’t been pushed yet."},
      {v:6, why:"Pushing doesn’t add commits; it copies the existing ones to GitHub. He made 4 in total."}
    ]},
    {id:"t2u7-l4-x6", type:"mcq", after:1, q:"Priya’s `git push` is rejected: “Updates were rejected because the remote contains work that you do not have locally.” What should she do?", options:[
      {t:"`git pull`, resolve any conflicts, then `git push` again", ok:true, why:"Right. Someone pushed first. Pulling brings their commits in and merges them with hers; then her push goes through."},
      {t:"`git push --force`", why:"That would replace the remote branch with her history and delete the other person’s commits from it."},
      {t:"Delete her local folder and clone again", why:"She’d lose her unpushed commits. Pulling keeps everyone’s work."},
      {t:"Wait an hour and push again", why:"The rejection isn’t temporary. Until she has the other commits locally, it will keep happening."}
    ]},
    {id:"t2u7-l4-x8", type:"explain", after:1, q:"Amara’s `git push` is rejected because Kenji pushed a commit first. Explain what is happening, the right way to fix it, and why `git push --force` is the wrong fix.", hint:"What does GitHub have that Amara’s computer doesn’t?", model:"Commits stay on each person’s computer until they push. Kenji pushed a commit that Amara doesn’t have yet, so GitHub refuses her push rather than let it overwrite his work. Nothing is broken. The fix is to run `git pull`, which fetches Kenji’s commit and combines it with hers (often with a merge commit), then `git push` again. `git push --force` would replace the remote’s history with hers, deleting Kenji’s commit from the shared branch, so it should never be used on a branch other people use.", points:["Says the remote has a commit Amara doesn’t have", "Says GitHub refuses so her push doesn’t overwrite it", "Gives the fix: `git pull`, then `git push`", "Says `--force` would delete Kenji’s work from the shared branch"]},
    {id:"t2u7-l4-x7", type:"mcq", after:3, q:"Tomás pushes a commit to his GitHub Pages repository’s `main` branch, which is the publishing source. What happens next?", options:[
      {t:"Pages starts a new deploy, and the live site updates", ok:true, why:"Right. When the run in the Actions tab gets a green check mark, the live site shows the new version. A push is a new commit on the publishing branch, exactly like a commit made on the website."},
      {t:"Nothing until he presses Publish in Settings → Pages", why:"Once Pages is set up, every new commit on the publishing branch deploys automatically."},
      {t:"The site updates instantly, with no deploy", why:"There is a deploy run, which usually takes a few minutes."},
      {t:"Only files edited on the website are published; pushed files are ignored", why:"Pages doesn’t care how a commit was made. Pushed commits deploy the same way."}
    ]}
   ],
   apply:{intro:"Make the daily loop a habit on a real project.", tasks:[
     {t:"One day of the loop (about 15 minutes)", how:{
       win:["In your site’s folder (Your turn 5), run `git pull` first, even if you think nothing changed.","Make two small commits, with a clear message each. Run `git status`: it should say you are ahead by 2 commits.","Run `git push`, then `git status`: “up to date”."],
       mac:["In your site’s folder, run `git pull` first.","Make two small commits. Run `git status`: ahead by 2 commits.","Run `git push`, then `git status`: “up to date”."],
       chromeos:["In your site’s folder, in the Linux Terminal, run `git pull` first.","Make two small commits. Run `git status`: ahead by 2 commits.","Run `git push`, then `git status`: “up to date”."],
       phone:["Open your site’s repository and its commit list. Note the newest commit.","Make two small commits on the website, each with a clear message.","Check the **Actions** tab: a new run started for your newest commit. Wait for its green check mark."]
     }, write:"Paste what `git status` said before and after your push, or the two commit messages."}
   ], proof:"A rejected push fixed with pull and push (computer), a merge commit with two parents found on GitHub, and your Pages site updated by a commit."},
   read:[
     {book:"progit", where:"Chapter 2, “Git Basics”: 2.5 Working with Remotes (“Fetching and Pulling from Your Remotes”, “Pushing to Your Remotes”); Chapter 3: 3.5 Remote Branches"},
     {book:"swc", where:"Version Control with Git → “Collaborating”"},
     {book:"missing", where:"“Version Control and Git” → “Git command-line interface” → “Remotes”"}
   ]
  },
  /* ===================== LESSON 9 · Pull requests, reviews and issues (id l5) ===================== */
  {id:"t2u7-l5", title:"Pull requests, reviews and issues", minutes:85,
   hook:{q:"Despite its name, what does a pull request ask for?", options:["To download someone else’s repository","To run `git pull` on GitHub’s computers","For the commits on one branch to be merged into another branch","For permission to see a private repository"], answer:2, reveal:"It asks for a merge. A pull request says: “please pull my work in”, that is, merge the commits on my branch into yours. You used one in Lesson 5 just for its merge button. In this lesson you use the whole page: a description, a review, a merge and even an undo. You’ll also meet forks, for projects you can’t push to, and issues, for reporting problems."},
   goals:[
     "Explain forks, and how a pull request proposes changes from a branch or a fork",
     "Open, review and merge a pull request, and undo it with **Revert**",
     "Write helpful review comments",
     "Report a problem in an issue, and close it from a pull request with `Fixes #`"
   ],
   learn:[
    {h:"Pull requests", body:[
      {lead:"A pull request turns “I changed something” into a page where others can see the change, discuss it and approve it before it reaches `main`."},
      "**Time for this lesson:** about 20 minutes of reading and about 65 minutes of practice. Four **Your turn** tasks **work on a phone**. One **needs a computer**.",
      "A **[[pull-request|pull request]]** (PR) is a proposal: “please merge the commits on this branch into that branch”. It is a page on GitHub. (GitLab calls the same thing a merge request.) It has three tabs:",
      {list:[
        "**Conversation**: the description, and everyone’s comments.",
        "**Commits**: the commits on the branch.",
        "**Files changed**: the diff, with red and green lines, as in Lesson 3."
      ]},
      "If someone asks for a change, you don’t open a new PR. You commit on the same branch, and the new commits appear in the PR by themselves.",
      "Many teams make every change on a branch and merge it through a PR. Careful people working alone do this too: each change gets a second look and a record of why it was made.",
      {h:"Opening one"},
      {ol:[
        "Commit your work on a branch. On a computer, push the branch: `git push -u origin add-contact`.",
        "On GitHub, a yellow banner offers **Compare & pull request**. (Or open **Pull requests → New pull request** and choose the branches.)",
        "Check **base** (where the work should go, usually `main`) and **compare** (your branch).",
        "Write a clear title and a description: what changed, why, and how to check it.",
        "Tap **Create pull request**. If the work isn’t ready for review yet, choose **Create draft pull request** from the button’s menu instead."
      ]},
      {h:"Your turn 1 · works on a phone · about 8 minutes"},
      {ol:[
        "Open `garden-club` on GitHub (phone only: `git-practice`). From the branch menu, create a branch `add-contact`.",
        "On `add-contact`, open `index.html`, tap the **pencil**, and add `<p>Contact: hello@example.com</p>` before `</body>`. Commit to `add-contact` with the message `Add contact line`.",
        "Tap **Compare & pull request** (or **Pull requests → New pull request**, with **base: main** and **compare: add-contact**).",
        "Title: `Add contact line to home page`. Description: `Visitors asked how to reach us. Check: the home page shows the address at the bottom.`",
        "Tap **Create pull request**."
      ]},
      "**Expected result:** a page with your title and a number such as **#2**. Open **Files changed**: one green line."
    ]},
    {h:"Reviews: kind and useful", body:[
      "On the **Files changed** tab, a reviewer reads the diff and can comment on any line. Then they open **Review changes** (in GitHub’s newer layout, the button may say **Submit review**), write a summary, choose one of three options and tap **Submit review**:",
      {list:[
        "**Comment**: general feedback, without a decision.",
        "**Approve**: “this is ready to merge”.",
        "**Request changes**: “please fix something first”."
      ]},
      "You can’t approve your own pull request; someone else must. Good reviews are specific and kind. Compare:",
      {table:[
        ["Unhelpful","Helpful"],
        ["“This is wrong.”","“This link goes to `About.html`, but the file is `about.html`, so it will give a 404 on Pages.”"],
        ["“Why would you do it like this??”","“Could we use a list here? It would be easier to read with a screen reader.”"],
        ["(silence, then merge)","“Looks good. I checked it on my phone too. Approving.”"]
      ]},
      "When you receive a review, remember it is about the change, not about you. Reply to each comment, push fixes to the same branch, and say thank you.",
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      {ol:[
        "In your pull request, open **Files changed** and read the diff.",
        "Tap **Review changes** (or **Submit review**, in GitHub’s newer layout). Write a short, helpful comment, for example: `The address is at the bottom, which is where visitors look for it. One idea: make it a link.`",
        "Choose **Comment** (**Approve** isn’t available on your own PR) and tap **Submit review**."
      ]},
      "**Expected result:** your review appears on the **Conversation** tab.",
      {tip:"The **GitHub Mobile** app (iPhone and Android) is good for reading pull requests, reviewing and commenting from a phone."}
    ]},
    {h:"Merging, and undoing a merge", body:[
      "When a PR is approved, someone with permission to write to the repository taps **Merge pull request**. A menu next to the button offers three methods. The repository’s owner can switch some off:",
      {list:[
        "**Create a merge commit** keeps every commit and adds a merge commit, as in Lesson 5.",
        "**Squash and merge** combines all the PR’s commits into one commit on `main`.",
        "**Rebase and merge** copies the commits onto `main` one by one, without a merge commit."
      ]},
      "For beginners, the default, **Create a merge commit**, is fine. After merging, GitHub offers **Delete branch**. On a computer, then run `git switch main` and `git pull` to get the merged result.",
      "A merged PR has one more button: **Revert**. It creates a **new** pull request that undoes the merge. Merge that one, and the change is gone, with the history kept, just like `git revert` (Lesson 4).",
      {h:"Your turn 3 · works on a phone · about 8 minutes"},
      {ol:[
        "In your PR, tap **Merge pull request**, then **Confirm merge**, then **Delete branch**. Check `index.html` on `main`: the contact line is there.",
        "Back on the merged PR, scroll down and tap **Revert**. GitHub opens a new pull request called **Revert \"Add contact line to home page\"**.",
        "Tap **Create pull request**, then **Merge pull request** and **Confirm merge**.",
        "Check `index.html` on `main` again. The contact line is gone. Open the commit list: both merges are there."
      ]}
    ]},
    {h:"Forks: contributing to other people’s projects", body:[
      "You can push to your own repositories, and to ones where the owner has made you a **collaborator** (someone allowed to push). For every other project, there is a fork.",
      "A **[[fork|fork]]** is your own copy of another person’s repository, made on GitHub, under your account. You can push to your fork freely. When you have something to offer the original project, you open a pull request from your fork to it.",
      {table:[
        ["Term","Where it is","Used for"],
        ["Branch","Inside one repository","Separate lines of work by people who can push there"],
        ["Clone","On your computer","Working on your computer with any repository you can read"],
        ["Fork","On GitHub, under your account","Contributing to a project you can’t push to"]
      ]},
      {fig:'<svg viewBox="0 0 340 392"><defs><marker id="t2u7a6" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><rect class="d-gold" x="10" y="10" width="200" height="64" rx="8" stroke-width="2"/><text x="110" y="36" text-anchor="middle">Original repository</text><text class="s" x="110" y="58" text-anchor="middle">garden-club/recipes</text><path class="d-ink" d="M60,78 L60,146" stroke-width="2" marker-end="url(#t2u7a6)"/><text x="70" y="108">Fork</text><text class="s" x="70" y="126">on GitHub</text><rect class="d-sage" x="10" y="150" width="200" height="64" rx="8" stroke-width="2"/><text x="110" y="176" text-anchor="middle">Your fork</text><text class="s" x="110" y="198" text-anchor="middle">your-name/recipes</text><path class="d-ink" d="M60,218 L60,286" stroke-width="2" marker-end="url(#t2u7a6)"/><text class="mono" x="70" y="256">git clone</text><rect class="d-lup" x="10" y="290" width="200" height="64" rx="8" stroke-width="2"/><text x="110" y="316" text-anchor="middle">Your computer</text><text class="s" x="110" y="338" text-anchor="middle">branch, edit, commit</text><path class="d-ink" d="M228,320 L228,186 L214,186" stroke-width="2" marker-end="url(#t2u7a6)"/><text class="mono" x="236" y="258">git push</text><path class="d-ink" d="M228,180 L228,42 L214,42" stroke-width="2" stroke-dasharray="6 4" marker-end="url(#t2u7a6)"/><text x="236" y="106">pull</text><text x="236" y="124">request</text><text class="s" x="10" y="380">The owner reviews, then merges into the original.</text></svg>', alt:"A flow. The original repository, garden-club/recipes, is forked on GitHub to make your fork, your-name/recipes. Your fork is cloned with git clone to your computer, where you branch, edit and commit. An arrow labeled git push goes from your computer back up to your fork. From your fork, an arrow labeled pull request goes up to the original repository. Note: the owner reviews, then merges into the original.", cap:"Fork on GitHub, clone, commit on a branch, push to your fork, then open a pull request to the original."},
      "To fork, open the project on GitHub, tap **Fork**, then **Create fork**. Often you don’t even need to. If you tap the **pencil** on a file in a project you can’t push to, GitHub forks the project for you. Then it turns your edit into a pull request."
    ]},
    {h:"Issues: bugs, ideas and plans", body:[
      "An **[[github-issue|issue]]** is a numbered discussion about one problem or idea: a bug report, a feature request or a task. Each gets a number, such as `#12`, that you can mention anywhere on GitHub. Issues and pull requests share the same numbers in a repository.",
      "A useful bug report says:",
      {list:["What you did (steps someone else can follow).","What you expected to happen.","What happened instead, with the exact error message or a screenshot.","Your device and browser, if it might matter."]},
      {ex:"Title: Events page link gives 404 on phones\n\nSteps: open the home page on a phone, tap “Events”.\nExpected: the events page.\nActual: “404 File not found”.\nNotes: the link is href=\"Events.html\" but the file\nis events.html.", label:"A clear issue", mono:true},
      "A pull request can close an issue for you. If its description says `Fixes #12`, then merging the PR into `main` closes issue 12 automatically. `Closes #12` and `Resolves #12` work too.",
      "Before opening an issue in someone else’s project, search its existing issues, and read its `CONTRIBUTING` file if it has one.",
      {h:"Your turn 4 · works on a phone · about 10 minutes"},
      {ol:[
        "In the same repository, tap the **Issues** tab, then **New issue**. (If GitHub offers templates, choose a blank issue.)",
        "Title: `Home page has no opening hours`. Description: write steps, what you expected and what you saw, as in the example.",
        "Tap **Create** (on some pages the button says **Submit new issue**). Note its number, for example **#4**.",
        "Make a branch `add-hours`, add `<p>Garden open daily, 8:00 to 18:00.</p>` to `index.html` on it, and commit to `add-hours`.",
        "Open a pull request. In its description, write `Fixes #` and your issue’s number, such as `Fixes #4`. Create it, then merge it.",
        "Open the **Issues** tab and tap **Closed** (the list shows open issues first). Your issue is there, closed, with a link to the pull request."
      ]}
    ]},
    {h:"From a computer, and common misconceptions", body:[
      "On a computer, the only new step is pushing a branch. Amara pushed one to GitHub:",
      {code:"$ git push -u origin fix-menu-link\nTo https://github.com/amara-m/garden-club.git\n * [new branch]      fix-menu-link -> fix-menu-link\nbranch 'fix-menu-link' set up to track 'origin/fix-menu-link'.", lang:"txt", label:"Output", cap:"Tested with a stand-in for GitHub; the address has been replaced. GitHub itself also prints a few lines starting with `remote:`, including a link for opening a pull request."},
      {h:"Your turn 5 · needs a computer · about 15 minutes"},
      {ol:[
        "In `garden-club`, run `git pull`, then `git switch -c add-footer`.",
        "Add `<footer>Riverside Garden Club</footer>` before `</body>` in `index.html`, save, and run `git commit -am \"Add footer\"`.",
        "Run `git push -u origin add-footer`.",
        "On GitHub, tap **Compare & pull request**, describe the change, create the PR, and merge it.",
        "In the terminal: `git switch main`, then `git pull`. You should see `Fast-forward` and your footer in `index.html`."
      ]},
      {h:"Common misconceptions"},
      {list:[
        "**“A pull request pulls something.”** It asks the owner to pull your work in, by merging it.",
        "**“I need a fork to make a pull request.”** In a repository you can push to, a branch is enough. Forks are for projects you can’t push to.",
        "**“To fix a review comment, I open a new pull request.”** Push more commits to the same branch; they appear in the PR.",
        "**“An issue contains the fix.”** An issue describes a problem or idea. The fix comes in a pull request."
      ]}
    ]}
   ],
   try:[
    {id:"t2u7-l5-x9", type:"mcq", after:0, q:"Mei opens **New pull request** and sees **base: main ← compare: new-menu**. What will merging this PR do?", options:[
      {t:"Bring the commits on `new-menu` into `main`", ok:true, why:"Right. **base** is where the work goes; **compare** is the branch with the work."},
      {t:"Bring the commits on `main` into `new-menu`", why:"The arrow points from compare to base: `new-menu` flows into `main`."},
      {t:"Delete `new-menu` and copy its files into a new repository", why:"Merging never creates a repository. Deleting the branch is a separate, optional button."},
      {t:"Nothing, until she also runs `git merge` on her computer", why:"Merging the PR on GitHub does the merge. Afterwards she runs `git pull` to get it on her computer."}
    ]},
    {id:"t2u7-l5-x2", type:"order", after:2, q:"Put the life of a pull request in order.", items:[
      {t:"Create a branch and commit the change", why:"The work happens on its own branch so `main` stays untouched."},
      {t:"Push the branch to GitHub", why:"GitHub can only show a pull request for commits it has."},
      {t:"Open a pull request with a clear title and description", why:"This is the proposal that reviewers will read."},
      {t:"A reviewer requests changes; push more commits to the same branch", why:"New commits on the branch appear in the PR automatically."},
      {t:"The reviewer approves and the PR is merged", why:"Merging brings the branch’s commits into `main`."},
      {t:"Delete the branch, then `git switch main` and `git pull` locally", why:"Tidy up, and get the merged result onto your computer."}
    ]},
    {id:"t2u7-l5-x1", type:"mcq", after:3, q:"Sione wants to fix a typo in a community recipe project on GitHub. He isn’t a collaborator. What’s the usual route?", options:[
      {t:"Fork it, fix it on a branch, then open a pull request", ok:true, why:"Right. A fork gives him a copy he can push to. He commits the fix on a branch there. The pull request asks the owners of the original to merge it."},
      {t:"Clone it and `git push` the fix directly to the original", why:"Without write access his push would be rejected. That’s exactly what forks and pull requests are for."},
      {t:"Email the owners his password so they can add him", why:"Never share passwords. Owners can invite collaborators by username if they want to."},
      {t:"Open an issue containing the whole corrected file", why:"An issue can report the typo, but a pull request is how a change is proposed and merged."}
    ]},
    {id:"t2u7-l5-x6", type:"match", after:4, q:"Match each GitHub feature with its job.", pairs:[
      ["Issue","Reports a bug or proposes an idea, as a numbered discussion","Issues are for describing problems and plans; they don’t contain code changes."],
      ["Pull request","Proposes merging the commits on a branch, with review","The PR shows the diff and collects comments before merging."],
      ["Fork","Your own copy of someone else’s repository, under your account","You can push to your fork, then open a PR to the original."],
      ["`Fixes #12` in a PR description","Closes issue 12 automatically when the PR is merged","A closing keyword links the change to the problem it solves."]
    ]},
    {id:"t2u7-l5-x10", type:"number", after:4, q:"Pull request #9 says in its description: `Fixes #3` and `Fixes #5`. It also mentions “see #7 for background”. How many issues are closed when #9 is merged into `main`?", answer:2, tol:0, unit:"issues", why:"Only numbers after a closing word such as **Fixes** are closed: #3 and #5. Mentioning #7 without a closing word just links to it. So **2** issues close.", wrongs:[
      {v:3, tol:0, why:"“see #7” has no closing word such as Fixes, Closes or Resolves, so issue 7 stays open."},
      {v:0, tol:0, why:"`Fixes #` followed by a number closes that issue when the PR is merged into the default branch."},
      {v:1, tol:0, why:"Each `Fixes #` closes its own issue, so both #3 and #5 close."}
    ]},
    {id:"t2u7-l5-x8", type:"explain", after:5, q:"Explain what a pull request is, and why many teams, and even careful people working alone, merge every change through one.", hint:"Despite the name, who pulls what? What does the PR page let people do?", model:"A pull request is a proposal: “please merge the commits on this branch into that branch”. Despite the name, you don’t pull anything. You ask for your work to be pulled in. It is a page on GitHub. People can see the changes line by line on the Files changed tab. They can discuss, review and improve them. New commits pushed to the branch appear automatically. Finally, someone with write access merges it. Make every change on a branch and merge it through a pull request. This gives each change a second look. It also keeps a record of why it was made, while `main` stays working.", points:["Says a pull request proposes merging one branch into another", "Says the changes can be seen, discussed and reviewed before merging", "Says it gives a second look and a record of why, keeping `main` working"]}
   ],
   apply:{intro:"Find a real project you’d like to help one day, and read how it works.", tasks:[
     {t:"Read a real project’s pull requests (works on a phone, about 10 minutes)", how:["Open a public project on GitHub that you use or like. Tap its **Pull requests** tab.","Open one merged pull request. Read its description, the **Files changed** tab and the comments.","Open the **Issues** tab and read one issue. Does it give steps, what was expected and what happened?","Look for a `CONTRIBUTING` file in its file list."], write:"Copy one helpful review comment you found, and say why it helps."}
   ], proof:"A pull request with a description and a review, merged and then reverted. An issue closed by a pull request. On a computer, a branch you pushed and merged."},
   read:[
     {book:"progit", where:"Chapter 6, “GitHub”: 6.2 Contributing to a Project"},
     {book:"swc", where:"Version Control with Git → “Collaborating”"},
     {book:"ghdocs", where:"Pull requests → About pull requests; Fork a repo; Issues → Creating an issue"}
   ]
  },
  /* ===================== LESSON 10 · Keeping a repository clean and safe (id l10) ===================== */
  {id:"t2u7-l10", title:"Keeping a repository clean and safe", minutes:75,
   hook:{q:"Ana accidentally commits a file containing a password for her email newsletter service and pushes it to a public repository. Two minutes later she deletes the file, commits and pushes again. What should she do now?", options:["Nothing: the file is deleted, so the password is safe","Change the password at the service straight away; it’s still in the history and may already have been copied","Make the repository private; that removes the password from view","Delete the last commit; that erases the password everywhere"], answer:1, reveal:"Change the password straight away. Deleting the file removes it only from the newest commit. The earlier commit, with the password, is still in the history. Automated tools scan public repositories for secrets within minutes. GitHub’s own guidance says to cancel or change a leaked secret first. This lesson shows how to keep secrets and clutter out of a repository, and how to add a license and a README."},
   goals:[
     "Keep files out of Git with `.gitignore`, and stop tracking a file with `git rm --cached`",
     "Never commit secrets, and know the right first step if one leaks",
     "Add a license, and say what happens without one",
     "Write a README that says what the project is"
   ],
   learn:[
    {h:"Keeping things out: .gitignore", body:[
      {lead:"Some files should never be committed. A `.gitignore` file tells Git to leave them alone."},
      "**Time for this lesson:** about 20 minutes of reading and about 55 minutes of practice. Three **Your turn** tasks **work on a phone**. One **needs a computer**.",
      "Which files? Clutter made by your computer (`.DS_Store` on a Mac, `Thumbs.db` on Windows), drafts, large exports, and above all **secrets**. A **[[gitignore|`.gitignore`]]** file, at the top of the repository, lists names and patterns for Git to ignore:",
      {code:"# Operating system clutter\n.DS_Store\nThumbs.db\n\n# Secrets: never commit these\n.env\n\n# Work in progress\ndrafts/", lang:"txt", label:".gitignore"},
      {list:[
        "A line starting with `#` is a comment, for people.",
        "A plain name, such as `Thumbs.db`, matches a file with that name in any folder.",
        "A `/` at the end, such as `drafts/`, matches a folder and everything in it.",
        "`*` matches any characters, so `*.log` matches every file whose name ends in `.log`."
      ]},
      "Here is Amara’s folder before and after she saved that `.gitignore`. `git status --short` lists untracked files with `??`:",
      {code:"$ git status --short\n?? .DS_Store\n?? .env\n?? Thumbs.db\n?? drafts/\n$ git status --short\n?? .gitignore", lang:"txt", label:"Output", cap:"After: only `.gitignore` itself is listed. Commit it like any other file, so everyone on the project ignores the same things."},
      "To find out why a file is ignored, ask Git. It prints the file name and line number of the rule:",
      {code:"$ git check-ignore -v .env\n.gitignore:6:.env\t.env", lang:"txt", label:"Output", cap:"Line 6 of `.gitignore`, the rule `.env`, matches the file `.env`."},
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      {ol:[
        "Open `garden-club` on GitHub (phone only: `git-practice`). Tap **Add file → Create new file**.",
        "Name it `.gitignore` (with the dot at the start).",
        "Type the lines of the `.gitignore` above: the three comments, `.DS_Store`, `Thumbs.db`, `.env` and `drafts/`.",
        "Commit directly to `main` with the message `Ignore clutter, drafts and secrets`."
      ]},
      {tip:"When you create a new repository on GitHub, you can also pick a ready-made `.gitignore` for your language or tools."}
    ]},
    {h:"Ignoring doesn’t stop tracking", body:[
      "`.gitignore` only affects files Git is **not already tracking**. If you committed a file before ignoring it, Git keeps tracking it. Amara committed `settings.json`, then added it to `.gitignore`. Git still saw her next change to it:",
      {code:"$ git status --short\n M .gitignore\n M settings.json", lang:"txt", label:"Output"},
      "To stop tracking a file but keep your copy, use `git rm --cached` (from Lesson 4), then commit:",
      {code:"$ git rm --cached settings.json\nrm 'settings.json'\n$ git commit -am \"Stop tracking settings.json\"\n[main 425d9a2] Stop tracking settings.json\n 2 files changed, 1 insertion(+), 1 deletion(-)\n delete mode 100644 settings.json", lang:"txt", label:"Output", cap:"“delete mode” means Git no longer tracks the file. It is still in Amara’s folder, and `.gitignore` now applies to it. Its old versions stay in the history."},
      {h:"Your turn 2 · needs a computer · about 10 minutes"},
      {ol:[
        "In `garden-club`, run `git pull` to get the `.gitignore` from Your turn 1. (No phone task done? Create `.gitignore` in your editor with the same lines, and commit it.)",
        "Create an empty `.env` file. In PowerShell: `New-Item .env -ItemType File` (it prints a short table about the file; that’s fine). In bash or zsh (Mac, Chromebook, Git Bash): `touch .env`.",
        "Make a folder `drafts` with `mkdir drafts`, and create a file inside it the same way (for example `touch drafts/plan.txt`).",
        "Run `git status --short`. Neither `.env` nor `drafts/` should appear.",
        "Run `git check-ignore -v .env`. You should see `.gitignore`, a line number and `.env`."
      ]},
      {tip:"**Windows:** create `.env` and `.gitignore` with a command or in VS Code, not in Notepad. Notepad often saves them as `.env.txt`, which Git doesn’t ignore."}
    ]},
    {h:"Secrets: never commit them", body:[
      "A **[[secret-key|secret]]** is anything that works like a password: passwords, keys and tokens for online services, and private SSH keys. In a public repository, **anyone** can read it, including programs that scan new commits for exactly this. Even in a private repository, everyone with access, and every clone, has a copy.",
      {list:[
        "Keep secrets out of your files. If a tool needs one, put it in a file such as `.env`, list that file in `.gitignore`, and commit an example file (`.env.example`) with made-up values instead.",
        "Run `git status` and `git diff --staged` before every commit, and read what you are about to commit.",
        "A static site, such as a GitHub Pages site, can’t keep any secret: everything it sends to the browser is public. If a service gives you a secret key, it doesn’t belong in a Pages site at all."
      ]},
      "GitHub may block a push that contains a known kind of secret. This is called **push protection**. It is a helpful safety net, not a guarantee: it recognizes only certain formats.",
      {h:"If a secret was committed"},
      {ol:[
        "**First, at once: cancel or change the secret at the service.** Change the password, or delete the key or token and make a new one. GitHub’s guidance is clear that this comes first, and that it may be all you need to do.",
        "Check the service for any use you don’t recognize.",
        "Remove it from your files and commit. If it was in its own file, such as `.env`, run `git rm --cached .env`, add the file to `.gitignore`, and commit. The old commits still contain the secret, which is why step 1 comes first.",
        "Only if needed, clean the history with a tool such as `git-filter-repo`, following GitHub’s guide “Removing sensitive data from a repository”. This is hard: it rewrites history, needs a force push agreed with everyone, and doesn’t reach copies that others already made."
      ]},
      {key:"Once a secret has been pushed, assume it has been seen. Changing it is the fix; deleting it from the files is just tidying up."}
    ]},
    {h:"Licenses", body:[
      "Anyone can view a public repository on GitHub, and GitHub’s terms let others fork it there. But without a **[[software-licence|license]]**, normal copyright applies: others may not reuse your code in their own projects. If you want people to reuse it, add a `LICENSE` file that says what they may do.",
      "choosealicense.com, made by GitHub, explains the common choices:",
      {table:[
        ["License","In short"],
        ["MIT","People may do almost anything, if they keep your copyright notice"],
        ["Apache 2.0","Like MIT, plus clear rules about patents"],
        ["GPL 3.0","Anyone who shares a changed version must share it under the GPL too"],
        ["CC BY 4.0","For writing and images: reuse is allowed with credit"]
      ]},
      "This is general information, not legal advice. Work for an employer or a school may have its own rules.",
      {h:"Your turn 3 · works on a phone · about 6 minutes"},
      {ol:[
        "In your repository, tap **Add file → Create new file**. Type `LICENSE` as the file name, in capital letters.",
        "A button **Choose a license template** appears. Tap it.",
        "Pick a license, such as **MIT License**, and read the summary GitHub shows.",
        "Tap **Review and submit**, then **Commit changes…**, and commit to `main`."
      ]},
      "**Expected result:** a `LICENSE` file in the list. On the repository’s front page, GitHub now names the license."
    ]},
    {h:"READMEs and good habits", body:[
      "A **[[readme|README]]** (`README.md`) is the front page of a repository: what the project is, how to use or view it, and how to help. GitHub shows it below the file list. The `.md` means it is written in Markdown, a way of formatting plain text: a line starting with `#` becomes a heading.",
      {h:"Your turn 4 · works on a phone · about 6 minutes"},
      {ol:[
        "Open your repository’s `README.md` (in `garden-club`, create it with **Add file → Create new file** if it doesn’t exist yet).",
        "Write three short parts. First, a heading: `#` and the project’s name. Then one sentence on what the project is. Then one sentence on how to view it, such as its Pages address.",
        "Tap **Preview** to check the heading, then commit to `main`."
      ]},
      {h:"Good habits"},
      {list:[
        "`git status` before and after everything. It is free, and it explains itself.",
        "Pull before you start; commit small changes with clear messages; push when a piece of work is done.",
        "Make a branch for anything you’re not sure about. Keep `main` working.",
        "Read your diff before committing. Never commit secrets.",
        "Prefer `git revert` to rewriting shared history. Never `push --force` to a shared branch.",
        "Keep two-factor authentication on for GitHub, and keep tokens in a password manager.",
        "Your computer and GitHub are two copies, but not a full backup plan. Keep other copies of anything precious (Unit 5)."
      ]},
      {h:"Common misconceptions"},
      {list:[
        "**“Adding a file to `.gitignore` removes it from the repository.”** It only stops Git from noticing untracked files. Tracked files need `git rm --cached`.",
        "**“Deleting a leaked password from the files makes it safe.”** It is still in the history. Change the password first.",
        "**“Public means anyone may reuse my code.”** Public means visible. Reuse needs a license.",
        "**“A private repository is a safe place for secrets.”** Everyone with access, and every clone, has a copy."
      ]}
    ]}
   ],
   try:[
    {id:"t2u7-l5-x3", type:"sort", after:0, q:"Should it be committed, or listed in `.gitignore`?", buckets:["Commit it","Ignore it"], items:[
      {t:"`index.html`", b:0, why:"Your site’s content: exactly what the repository is for."},
      {t:"`.env` holding an API key", b:1, why:"Secrets never go in a repository. Ignore it, and commit a `.env.example` with placeholders instead."},
      {t:"`.DS_Store` (made by macOS Finder)", b:1, why:"Operating-system clutter that changes constantly and means nothing to the project."},
      {t:"`.gitignore` itself", b:0, why:"Commit it, so everyone working on the project ignores the same files."},
      {t:"`README.md`", b:0, why:"The repository’s front page. Definitely commit it."},
      {t:"`debug.log`, rewritten by a tool every time it runs", b:1, why:"Generated output that changes on every run and can be recreated at any time. Ignore it (a `*.log` pattern covers every log file)."}
    ]},
    {id:"t2u7-l10-x1", type:"mcq", after:0, q:"A tool in Kenji’s project writes `build.log`, `test.log` and `errors.log` every time it runs. Which **one** line in `.gitignore` ignores all three?", options:[
      {t:"`*.log`", ok:true, why:"Right. `*` matches any characters, so `*.log` matches every file whose name ends in `.log`."},
      {t:"`log/`", why:"A trailing `/` matches a **folder** called `log`. These are files, not a folder."},
      {t:"`# .log`", why:"A line starting with `#` is a comment, so Git ignores the line itself, not the files."},
      {t:"`build.log`", why:"That matches only `build.log`. The other two would still appear."}
    ]},
    {id:"t2u7-l5-x4", type:"spot", after:2, q:"Mei is about to commit these files. Tap each one that should **not** be committed.", ask:"should not be committed", mono:true, parts:[
      {t:"index.html", flag:false, why:"The home page: this belongs in the repository."}, "\n",
      {t:"style.css", flag:false, why:"The stylesheet: part of the site."}, "\n",
      {t:"config.js  (contains apiKey = \"sk_live_…\")", flag:true, why:"A live secret key. Remove it, keep it out of the repository, and if it was ever pushed, revoke it at the service."}, "\n",
      {t:"images/logo.png", flag:false, why:"A site image: commit it."}, "\n",
      {t:"Thumbs.db", flag:true, why:"Windows thumbnail clutter. Add it to `.gitignore`."}, "\n",
      {t:"id_ed25519  (from ~/.ssh)", flag:true, why:"A **private** SSH key. It must never leave your computer. (The `.pub` file is the shareable half.)"}, "\n",
      {t:".gitignore", flag:false, why:"Commit it so the ignore rules are shared."}
    ]},
    {id:"t2u7-l5-x5", type:"mcq", after:2, q:"Kenji realizes a database password he pushed to a public repository last week is still in the history. What should he do **first**?", options:[
      {t:"Change the password at the database (revoke or rotate it)", ok:true, why:"Right. GitHub’s guidance puts this first: once changed, the leaked one is useless. Cleaning the history is optional and comes after."},
      {t:"Rewrite the history with `git-filter-repo`", why:"It may help later, but it doesn’t stop anyone who already copied the password, and forks and clones keep it."},
      {t:"Make the repository private", why:"Anyone who saw or cloned it in the past week still has it. The password itself must change."},
      {t:"Add the file to `.gitignore`", why:"That only affects untracked files in the future. It does nothing about the copy already pushed."}
    ]},
    {id:"t2u7-l10-x2", type:"order", after:2, q:"Hana finds that a token for her photo service was pushed to her public repository in a file called `.env`. Put her steps in order.", items:[
      {t:"Delete the token at the photo service and make a new one", why:"First, at once. Once it is canceled, the leaked token is useless to anyone who copied it."},
      {t:"Check the service for any use she doesn’t recognize", why:"Someone may have used the token before she canceled it."},
      {t:"Run `git rm --cached .env` and add `.env` to `.gitignore`", why:"Stops Git tracking the file, while keeping her copy with the new token."},
      {t:"Commit and push", why:"Records the change. The old commits still hold the old token, which is why it had to be canceled first."}
    ]},
    {id:"t2u7-l5-x7", type:"mcq", after:3, q:"Hana publishes a small JavaScript game in a public GitHub repository with no LICENSE file. Lucía wants to copy the code into her own project. What’s the position?", options:[
      {t:"She can view and fork it, but not reuse the code", ok:true, why:"Right. GitHub’s terms let people view and fork public repositories, but reuse needs a license. Hana can add one, such as MIT, if she wants to allow it."},
      {t:"Public means anyone can reuse it for anything", why:"Public means visible. Without a license, copyright still applies."},
      {t:"No one, including Lucía, can even view it without a license", why:"Viewing and forking on GitHub are allowed for public repositories. The license is about reuse."},
      {t:"Lucía may reuse it if she makes her copy private", why:"Making a copy private doesn’t create permission to reuse someone else’s code."}
    ]}
   ],
   apply:{intro:"Check your own repositories for clutter and secrets, and give one of them a license and a README.", tasks:[
     {t:"A safety check of your repositories (works on a phone, about 15 minutes)", how:["Open each of your repositories on GitHub, including your Unit 5 site.","Look through the files for passwords, keys, tokens or personal details such as a home address or phone number.","If you find a real secret: change it at the service first, then remove the file and commit.","Make sure each repository you care about has a `README.md` that says what it is, and add a `LICENSE` where you want others to reuse your work."], write:"What did you check, and did you find anything that shouldn’t be there?"}
   ], proof:"A committed `.gitignore` that keeps `.env` and `drafts/` out, a LICENSE, and a README that says what the project is."},
   read:[
     {book:"swc", where:"Version Control with Git → “Ignoring Things” and “Licensing”"},
     {book:"progit", where:"Chapter 2, “Git Basics”: 2.2 Recording Changes to the Repository → “Ignoring Files”"},
     {book:"ghdocs", where:"Get started → Ignoring files; Removing sensitive data from a repository"}
   ]
  }
  ],
  checkpoint:["t2u7-q02","t2u7-q05","t2u7-q12","t2u7-q19","t2u7-q16","t2u7-q23","t2u7-q26","t2u7-q33","t2u7-q35","t2u7-q38","t2u7-q41","t2u7-q44"],
  cpBank:[
    {id:"t2u7-cp01", lesson:"t2u7-l6", level:1, q:"Kofi has just installed Git on a new laptop. Which command sets the name shown on every commit he makes on it?", options:[{t:"None: Git uses his GitHub username automatically", why:"Git runs on his computer and doesn’t know about his GitHub account. He sets `user.name` himself, and it needn’t match his username."}, {t:"`git config --global user.email \"Kofi Boateng\"`", why:"`user.email` holds an email address, not a name. The name goes in `user.name`."}, {t:"`git config --global user.name \"Kofi Boateng\"`", ok:true, why:"`user.name` is the name recorded on your commits, and `--global` applies it to every repository on this computer."}, {t:"`git commit -m \"Kofi Boateng\"`", why:"`-m` sets a commit’s message, which describes the change. It doesn’t set the author."}]},
    {id:"t2u7-cp02", lesson:"t2u7-l1", level:2, q:"Lucía wants version history for her research notes, which are plain text files. She doesn’t want them online anywhere. What does she need?", options:[{t:"Only Git on her computer; GitHub is optional", ok:true, why:"Git keeps the whole history inside her project folder, on her own computer. GitHub is just one place to share a copy."}, {t:"A GitHub account, because Git stores the history on GitHub", why:"The history is stored in her project, on her computer. GitHub is a separate website for sharing."}, {t:"A private GitHub repository, because Git can’t work without one", why:"Git works fully offline: committing, `git log` and `git diff` all happen on her own computer."}, {t:"Nothing: version control only works for program code", why:"Git suits any plain-text files, such as notes, web pages or data in CSV."}]},
    {id:"t2u7-cp03", lesson:"t2u7-l2", level:1, q:"Which command lists, one line each, only the commits that changed `menu.html`?", options:[{t:"`git diff menu.html`", why:"That shows the unstaged changes in the file now, not its past commits."}, {t:"`git status menu.html`", why:"`git status` shows the current state of files, not their history."}, {t:"`git show menu.html`", why:"`git show` takes a commit, such as a hash, and shows that one commit in full."}, {t:"`git log --oneline -- menu.html`", ok:true, why:"`--oneline` gives one short line per commit, and `-- menu.html` limits the list to commits that changed that file."}]},
    {id:"t2u7-cp04", lesson:"t2u7-l7", level:2, q:"Mia’s last commit has a typo in its message. She hasn’t pushed it, and she wants to redo the commit while keeping her changes. What fits best?", options:[{t:"`git reset --hard HEAD~1`", why:"`--hard` also throws away the changes in her files. She wants to keep them."}, {t:"`git reset --soft HEAD~1`, then commit again", ok:true, why:"For a last commit that isn’t shared, `reset --soft HEAD~1` moves back to the commit before (`HEAD~1`) and leaves the changes staged, ready to commit with a better message. (`git commit --amend` would also do the job.)"}, {t:"`git revert HEAD`", why:"Revert adds a new commit that undoes the changes, which suits shared commits. She wants to redo an unshared one and keep the changes."}, {t:"Delete the project’s hidden `.git` folder and start again", why:"That destroys the whole history. One unshared commit can be redone with `reset --soft`."}]},
    {id:"t2u7-cp05", lesson:"t2u7-l7", level:3, q:"Omar wants `style.css` exactly as it was in commit `a1b2c3d`, without changing any other file. Which command does that?", options:[{t:"`git reset --hard a1b2c3d`", why:"That moves the whole branch back and throws away uncommitted work in every tracked file instead of one file."}, {t:"`git revert a1b2c3d`", why:"Revert undoes the changes that commit made. It doesn’t bring back the file as it was at that commit."}, {t:"`git restore --source a1b2c3d style.css`", ok:true, why:"It puts that old version of one file into the working tree. He then commits it if he wants to keep it."}, {t:"`git show a1b2c3d`", why:"`git show` only displays that commit. It changes no files."}]},
    {id:"t2u7-cp06", lesson:"t2u7-l2", level:2, q:"Nadia created a new file, `contact.html`, and edited `index.html`, which Git already tracks. She runs `git commit -am \"Add contact page\"`. What goes into the commit?", options:[{t:"Both files", why:"`-a` skips new, untracked files, so `contact.html` is left out."}, {t:"Only `contact.html`", why:"It’s the other way round: tracked files are included, and new ones are skipped."}, {t:"Nothing, because `-a` needs a `git add` first", why:"`-a` does the staging itself for tracked files. It just skips new ones."}, {t:"Only the change to `index.html`", ok:true, why:"`-a` stages changes to files Git already tracks. New files are skipped and still need `git add`."}]},
    {id:"t2u7-cp07", lesson:"t2u7-l3", level:2, q:"Ivo is on `main` and runs `git branch -d draft-menu`, but that branch has commits that aren’t merged into `main`. What happens?", options:[{t:"The branch and all its commits are deleted", why:"`-d` refuses in this case. When it does delete a merged branch, only the label goes; the commits stay."}, {t:"Git refuses, to protect the unmerged work", ok:true, why:"`-d` deletes only branches whose commits are merged into the branch you’re on, so you can’t lose unfinished work by mistake."}, {t:"Git merges it into `main` first, then deletes it", why:"Git never merges on its own. Merging is a separate command you choose to run."}, {t:"Git deletes the branch’s files from his folder but keeps the label", why:"Git refuses the delete, so nothing changes, neither the label nor his files."}]},
    {id:"t2u7-cp08", lesson:"t2u7-l3", level:3, q:"Kenji edits `about.html` on `main` but doesn’t commit. Then he runs `git switch -c fix-typo`. Where are his edits now?", options:[{t:"They move with him to `fix-typo`, still uncommitted", ok:true, why:"Uncommitted edits belong to no branch yet. Switching here overwrites nothing, so the edits simply stay in his working tree."}, {t:"They stay behind on `main` and vanish from his folder", why:"Only committed work belongs to a branch. Uncommitted edits stay in the working tree when he switches."}, {t:"Git refuses to switch until he commits", why:"Git refuses only when switching would overwrite uncommitted changes. A new branch from the same commit overwrites nothing."}, {t:"Git commits them to `main` automatically first", why:"Git never commits for you. A commit happens only when you run `git commit`."}]},
    {id:"t2u7-cp09", lesson:"t2u7-l4", level:1, q:"Ama cloned a repository last month. She wants to check which address `origin` points to. Which command shows it?", options:[{t:"`git status`", why:"`git status` says how your branch compares with the remote, but it doesn’t show the remote’s address."}, {t:"`git log --oneline`", why:"That lists commits, not remotes."}, {t:"`git remote -v`", ok:true, why:"`git remote -v` lists the repository’s remotes with their addresses. After a clone, `origin` is the address you cloned from."}, {t:"`git config --global --list`", why:"That shows your settings for every repository, such as your name and email. A remote belongs to one repository."}]},
    {id:"t2u7-cp10", lesson:"t2u7-l9", level:3, q:"Amara’s `git pull` stops with a merge conflict in `index.html`: she and Kenji changed the same line. What should she do?", options:[{t:"Run `git push --force` so her version replaces his on GitHub", why:"That would delete Kenji’s commit from the remote’s history. Resolve the conflict instead."}, {t:"Delete her local repository and clone a fresh copy again", why:"That throws away her unpushed commits. Conflicts are normal and can be resolved."}, {t:"Push first, then pull again", why:"Her push is rejected until she has merged Kenji’s work. Resolve the conflict first."}, {t:"Resolve it: edit, remove markers, `git add`, commit, push", ok:true, why:"A pull merges, so its conflicts are resolved like any merge conflict. Once the merge is committed, her push will go through."}]},
    {id:"t2u7-cp11", lesson:"t2u7-l5", level:3, q:"Kenji made a branch called `winter-hours` with two commits on his laptop. On GitHub, the branch isn’t listed and there’s no **Compare & pull request** banner. What did he miss?", options:[{t:"Pushing it: `git push -u origin winter-hours`", ok:true, why:"Branches and commits stay on his computer until he pushes them. Once the branch is on GitHub, he can open a pull request from it."}, {t:"Merging `winter-hours` into `main` on his laptop first", why:"A pull request is how a branch gets reviewed before it’s merged. Merging first skips that."}, {t:"Forking his own repository", why:"Forks are for projects you can’t push to. He can push his branch directly."}, {t:"Writing `Fixes #12` in a commit message", why:"That closes an issue when a pull request is merged. It doesn’t put his branch on GitHub."}]},
    {id:"t2u7-cp12", lesson:"t2u7-l10", level:2, q:"Sara committed `settings.json` (no secrets in it) and later added it to `.gitignore`. Git still tracked it, so she ran `git rm --cached settings.json` and committed. What’s true now?", options:[{t:"It’s deleted from her computer and from every earlier commit", why:"`--cached` only stops tracking: her copy stays on disk. And earlier commits are never changed, so the old versions are still there."}, {t:"Git keeps tracking it until she pushes the change to GitHub", why:"Tracking happens in her own repository. The commit already stopped it; pushing only shares that commit."}, {t:"Her copy is kept, and old versions stay in the history", ok:true, why:"`git rm --cached` removes the file from Git’s tracking, not from her folder. Now `.gitignore` applies to it, and its earlier versions stay in the history."}, {t:"It’s gone from her folder, but Git still records her future edits", why:"It’s the other way round: the file stays in her folder, and because it’s untracked and ignored, Git no longer records her edits."}]}
  ],
  codex:[
   {id:"why-version-control", title:"Version control, and why Git", aka:["version control","VCS","source control","revision control","Git vs GitHub","GitLab","Codeberg"], tags:["git","basics"],
    summary:"Version control records a history of meaningful snapshots of a project; Git is the most widely used system, and GitHub is one website for sharing Git repositories.",
    levels:{
     starter:[
      "If you’ve ever had `report_final.docx` and `report_final_v2_REAL.docx` side by side, you’ve met the problem version control solves. Instead of many copies with hopeful names, you keep **one** set of files, and a version control system keeps the history: every saved version, what changed, who changed it, when, and a note saying why.",
      "**Git** is the most widely used version control system for code. It’s a free program you install on your computer, and it works without an internet connection or an account.",
      "**GitHub** is a website where you can put a copy of a Git project to share it and work on it with others. GitLab, Codeberg and Bitbucket do the same job. Think of Git as a camera and GitHub as a photo-sharing site.",
      {key:"Git is the program; GitHub is one place to share what Git records."}
     ],
     builder:[
      "Version control is worth it whenever a project is made of **text files** that change over time: websites, programs, data in CSV, notes or books written in Markdown or LaTeX. It gives you:",
      {list:["**History**: every version, with messages explaining why.","**Undo**: bring back any file, or reverse any change.","**Branches**: try ideas without breaking the working version.","**Collaboration**: combine several people’s work, and see who did what.","**Backup**: every clone holds the full history."]},
      "Cloud **version history** (as in online documents) is simpler: automatic, per file, with no messages. Git is deliberate: you choose when a set of changes is worth recording, across the whole project at once.",
      {table:[["Service","Run by"],["GitHub","GitHub, a Microsoft company"],["GitLab","GitLab Inc.; also self-hostable"],["Codeberg","Codeberg e.V., a non-profit"],["Bitbucket","Atlassian"]]},
      "Because they all host ordinary Git repositories, you can move a project between them by pushing it to a new remote.",
      "A useful habit from the start: one repository per project, kept in its own folder, with commits at natural stopping points (“the menu page works”, “fixed the broken link”). That way the history reads like a diary of the project, and any step can be undone on its own.",
      "Git doesn’t replace backups. A repository on your laptop and a copy on a hosting service are two copies, but a deleted account or a mistaken force-push can still lose one of them."
     ],
     pro:[
      "Git is a **distributed** version control system: every clone is a complete repository with the full history, not a working copy checked out from a central server (as in older systems such as Subversion). That is why almost every operation is local and fast, and why work continues offline. Hosting services are a convention for coordination, not a technical requirement.",
      "Linus Torvalds wrote Git in 2005 for Linux kernel development, after the project lost free use of its previous proprietary tool, BitKeeper. Its design goals included speed, strong support for non-linear development (thousands of parallel branches) and data integrity.",
      "Integrity comes from **content addressing**: every object is named by a hash of its contents (SHA-1 by default; newer Git versions can create SHA-256 repositories). Changing any file, message or parent in history changes every later hash, so tampering is detectable.",
      "Git is weak at large binary files: it can’t show meaningful diffs, and every version of a large file stays in every clone. Projects with large media use Git LFS (Large File Storage) or keep such files elsewhere.",
      "MIT’s Missing Semester lecture argues that Git is best learned from its data model upward; once snapshots, commits and references make sense, the commands follow.",
      "Git also underlies many other tools: package managers fetch code from Git repositories, website hosts deploy on every push, and editors show changed lines using Git’s data."
     ]
    },
    related:["git-basics","commits-history","github-remotes"],
    read:[{book:"progit", where:"1.1 About Version Control, 1.2 A Short History of Git, 1.3 What is Git?"},{book:"missing", where:"“Version Control and Git” → “Git’s data model”"}],
    sources:[{t:"Pro Git, 1.1 About Version Control", url:"https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control"},{t:"MIT Missing Semester (2026): Version Control and Git", url:"https://missing.csail.mit.edu/2026/version-control/"}], checked:"2026-11"},

   {id:"git-basics", title:"Installing and setting up Git", aka:["install Git","git config","user.name","user.email","noreply email","init.defaultBranch","Git for Windows","GitHub Desktop"], tags:["git","setup"],
    summary:"Install Git, check it with `git --version`, then set your name, a private commit email and `main` as the default branch name.",
    levels:{
     starter:[
      "Git is a program, so you install it once per computer:",
      {list:["**Windows**: Git for Windows, from git-scm.com.","**Mac**: type `git --version` in Terminal; macOS offers to install Apple’s command line developer tools, which include Git.","**Chromebook**: turn on the Linux development environment, then install Git in its Terminal.","**Linux**: your package manager."]},
      "Then tell Git who you are, because every commit records an author:",
      {code:'git config --global user.name "Your Name"\ngit config --global user.email "you@example.com"', lang:"sh"},
      "The email is public in any history you share. GitHub gives you a private **noreply** address for this: Settings → Emails → **Keep my email addresses private**.",
      "Prefer buttons? **GitHub Desktop** (Windows and macOS) does the same things without typing.",
      "Check it worked with `git --version`, and check your settings with `git config --global --list`."
     ],
     builder:[
      "A sensible first setup:",
      {code:'git config --global user.name "Amara Mensah"\ngit config --global user.email "you@example.com"\ngit config --global init.defaultBranch main\ngit config --global pull.rebase false\ngit config --global --list', lang:"sh", cap:"Use your own name, and your GitHub noreply address in place of you@example.com."},
      {list:[
        "`--global` stores settings for every repository on this computer (in `~/.gitconfig`). Leave it out, inside a repository, to override a setting there only.",
        "`init.defaultBranch main` makes new repositories start on `main`, matching GitHub; without it, many Git versions use `master` and print a hint.",
        "`pull.rebase false` makes `git pull` merge when histories have diverged, instead of stopping to ask.",
        "Git shows setting names in lower case (`init.defaultbranch`); they’re case-insensitive."
      ]},
      "GitHub’s noreply address looks like `ID+username@users.noreply.github.com` for accounts created after 18 July 2017. Changing your email only affects new commits.",
      "If a commit opens Vim unexpectedly: press [[kbd:Esc]], type `:wq` and press [[kbd:Enter]] to save, or `:q!` to abandon. You can set another editor with `core.editor`.",
      "On Windows, the commands are the same in PowerShell and in Git Bash, the bash terminal that comes with Git for Windows. On ChromeOS, the Linux container is Debian, so `sudo apt install git` installs it; `sudo` asks for administrator rights for that one command."
     ],
     pro:[
      "Config has three levels: `--system` (all users), `--global` (you) and `--local` (one repository), with later levels overriding earlier ones. `git config --list --show-origin` shows each setting and the file it came from.",
      "On Windows, the Git for Windows installer asks about line endings (`core.autocrlf`). Its default converts Windows CRLF to LF in the repository and back on checkout, which avoids whole-file diffs when people on different systems edit the same files. A `.gitattributes` file can set this per project.",
      "Identity is not authentication: `user.email` is just text written into commits, and anyone can type any email. GitHub links commits to accounts by email; to prove authorship, sign commits (SSH or GPG signing) so GitHub shows them as **Verified**.",
      "GitHub can block pushes that would expose your private email (Settings → Emails, “Block command line pushes that expose my email”).",
      "GitHub Desktop runs on Windows (64-bit) and macOS. On Linux and ChromeOS, the command line or an editor’s built-in Git panel (such as VS Code’s Source Control) fills the same role.",
      "Package-manager versions of Git can lag behind the latest release; Homebrew on macOS and the Git for Windows installer track recent versions closely. This unit’s `git switch` and `git restore` need Git 2.23 (2019) or later, and `init.defaultBranch` needs Git 2.28 (2020) or later. Git’s developers plan to make `main` the built-in default in Git 3.0, but until then the setting is still worth making."
     ]
    },
    related:["why-version-control","commits-history","github-remotes"],
    read:[{book:"progit", where:"1.5 Installing Git; 1.6 First-Time Git Setup"},{book:"swc", where:"Version Control with Git → “Setting Up Git”"}],
    sources:[{t:"Pro Git, 1.6 First-Time Git Setup", url:"https://git-scm.com/book/en/v2/Getting-Started-First-Time-Git-Setup"},{t:"GitHub Docs: Setting your commit email address", url:"https://docs.github.com/en/account-and-profile/how-tos/email-preferences/setting-your-commit-email-address"},{t:"GitHub Docs: Installing GitHub Desktop", url:"https://docs.github.com/en/desktop/installing-and-authenticating-to-github-desktop/installing-github-desktop"}], checked:"2026-11"},

   {id:"commits-history", title:"Commits, staging and undoing", aka:["git init","git status","git add","git commit","staging area","index","git log","git restore","git revert","git reset","commit message","HEAD"], tags:["git","commits"],
    summary:"Stage changes with `git add`, record them with `git commit`, read history with `git log`, and undo with `restore` (files) or `revert` (commits).",
    levels:{
     starter:[
      "Your work is kept in three places: the **working tree** (your folder), the **staging area** (what the next commit will contain) and the **repository** (every commit, in `.git`).",
      {code:'git init\ngit status\ngit add index.html\ngit commit -m "Add home page"\ngit log --oneline', lang:"sh"},
      "`git init` starts a repository. `git status` says what’s changed and is always safe. `git add` puts a file’s **current** contents in the staging area. `git commit` records what’s staged, with your message. `git log --oneline` lists commits, newest first.",
      "Good messages are short and specific, like “Fix broken link to About page”.",
      "`git diff` shows exactly what you changed before you commit, and `git log` lets you look back at every commit with its message, author and date. Nothing is recorded until you commit."
     ],
     builder:[
      "Everyday undo, by situation:",
      {table:[
        ["Situation","Command"],
        ["Discard unstaged edits to a file","`git restore file`"],
        ["Unstage a file, keeping the edits","`git restore --staged file`"],
        ["Get a file as it was in an old commit","`git restore --source <hash> file`"],
        ["Undo a commit, even a shared one","`git revert <hash>`"],
        ["Fix the message of your last unshared commit","`git commit --amend -m \"…\"`"],
        ["Redo your last unshared commit","`git reset --soft HEAD~1`"]
      ]},
      "`git restore file` throws away edits with no undo; check with `git diff file` first. `git revert` adds a new commit that reverses an old one, so history stays honest and others aren’t affected.",
      "Message conventions (Pro Git, 5.2): a summary of about 50 characters in the imperative (“Add”, “Fix”), a blank line, then a body explaining why. One logical change per commit.",
      "`git add .` stages everything in the folder; `git commit -am` stages and commits changes to already-tracked files only. Run `git status` first.",
      "`git log --oneline -- file` lists only commits that changed one file; `git show <hash>` shows one commit in full. Plain `git log` opens a pager when the list is long: [[kbd:Space]] for more, [[kbd:Q]] to quit."
     ],
     pro:[
      "`HEAD` is a reference to the current branch (`.git/HEAD` contains `ref: refs/heads/main`). `HEAD~1` is its parent, `HEAD~2` the grandparent; `HEAD^2` is a merge’s second parent.",
      "`git reset` moves the current branch to another commit and then, depending on the mode, updates the staging area (`--mixed`, the default) or the staging area and working tree too (`--hard`). `--soft` moves only the branch. `--hard` discards uncommitted work irrecoverably; committed work it moves away from can usually be found again for a while with `git reflog`.",
      "Rewriting commits others already have (reset, `commit --amend`, rebase) forces them to reconcile diverged histories. Keep it to unpushed work.",
      "`git restore` and `git switch` (Git 2.23, 2019) split the many jobs of the older `git checkout`, which you’ll still see in older guides: `git checkout -- file` is `git restore file`.",
      "Commits are immutable objects. A commit stores a tree (a snapshot of the folder), parent hashes, author and committer (each with a timestamp) and the message; its hash covers all of that.",
      "`git commit --amend` replaces the last commit with a new one (new hash), useful to fix a typo in a message before pushing. Like reset, it rewrites history, so don’t amend commits others already have."
     ]
    },
    related:["git-diff","branches-merging","git-good-habits"],
    read:[{book:"progit", where:"2.2 Recording Changes to the Repository; 2.3 Viewing the Commit History; 2.4 Undoing Things; 7.7 Reset Demystified"},{book:"swc", where:"Version Control with Git → “Tracking Changes”, “Exploring History”"}],
    sources:[{t:"Pro Git, 2.2 Recording Changes to the Repository", url:"https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository"},{t:"Pro Git, 2.4 Undoing Things", url:"https://git-scm.com/book/en/v2/Git-Basics-Undoing-Things"}], checked:"2026-11"},

   {id:"git-diff", title:"Reading a diff", aka:["git diff","git diff --staged","git show","unified diff","hunk"], tags:["git","commits"],
    summary:"`git diff` shows line-by-line changes: `-` lines were removed, `+` lines were added; `--staged` compares what’s staged with the last commit.",
    levels:{
     starter:[
      "A **diff** shows exactly what changed between two versions of a file. Lines that start with `-` were removed; lines that start with `+` were added; a changed line appears as one of each.",
      {code:"-  <p>We meet every Saturday at 9:00.</p>\n+  <p>We meet every Saturday at 8:30.</p>", lang:"txt"},
      "`git diff` shows changes you haven’t staged yet. `git diff --staged` shows what will go into your next commit. On GitHub, the same thing is shown with red and green lines whenever you open a commit or a pull request’s **Files changed** tab.",
      "Reading the diff before every commit is one of the best habits in Git.",
      "A diff never changes anything: it’s just a way of looking. Run it as often as you like."
     ],
     builder:[
      "A full diff has a header and one or more **hunks**:",
      {code:"diff --git a/index.html b/index.html\nindex 6edb4e0..53114e5 100644\n--- a/index.html\n+++ b/index.html\n@@ -6,6 +6,6 @@", lang:"txt"},
      {list:["`a/` is the old version, `b/` the new one.","`@@ -6,6 +6,6 @@` means: from line 6, 6 lines in the old version; from line 6, 6 lines in the new.","Lines starting with a space are unchanged context (3 lines either side by default)."]},
      {table:[["Command","Compares"],["`git diff`","Working tree with staging area"],["`git diff --staged`","Staging area with last commit"],["`git diff HEAD`","Working tree with last commit"],["`git diff abc123 def456`","Two commits"],["`git show abc123`","One commit with its parent"]]},
      "Add `--stat` for a summary (files and counts) instead of every line.",
      "On GitHub, any commit page and a pull request’s **Files changed** tab show the same information with color: red for removed lines, green for added ones. You can switch between unified and split (side-by-side) views, which is easier on a wide screen.",
      "`git diff --stat` and `git show --stat` list files with counts of added and removed lines, a quick way to check that a commit touches only what you expect."
     ],
     pro:[
      "Git doesn’t store diffs; it computes them on demand from snapshots, using the Myers algorithm by default (`--diff-algorithm=histogram` or `patience` can give more readable results for moved code).",
      "`git diff --word-diff` shows changes within lines, which helps for prose. `-w` ignores whitespace changes, useful when someone reindented a file.",
      "Line endings (CRLF vs LF) or a changed file mode can make whole files appear changed; the `old mode`/`new mode` header or `^M` characters are the clue.",
      "Binary files show only “Binary files differ”. A `.gitattributes` entry with a `textconv` driver can make some formats diffable (for example converting documents to text first).",
      "The same unified format is used by `git format-patch` and `git apply`, so a diff can be emailed and applied elsewhere, which is how the Linux kernel still accepts contributions.",
      "`git diff A..B` and `git diff A B` are the same for commits; `git diff A...B` (three dots) compares B with the merge base of A and B, which is what a pull request shows: the changes the branch introduced, ignoring what happened on `main` meanwhile.",
      "`git log -p` shows each commit’s diff in the history, and `git log -S text` (the “pickaxe”) finds commits that added or removed a given string, which is powerful for answering “when did this line appear?”"
     ]
    },
    related:["commits-history","merge-conflicts"],
    read:[{book:"progit", where:"2.2 Recording Changes to the Repository → “Viewing Your Staged and Unstaged Changes”"}],
    sources:[{t:"Pro Git, 2.2 Recording Changes to the Repository", url:"https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository"},{t:"Git reference: git-diff", url:"https://git-scm.com/docs/git-diff"}], checked:"2026-11"},

   {id:"branches-merging", title:"Branches and merging", aka:["git branch","git switch","git checkout","git merge","fast-forward","merge commit","HEAD"], tags:["git","branches"],
    summary:"A branch is a movable label on a commit; switch with `git switch`, combine with `git merge` (fast-forward or merge commit).",
    levels:{
     starter:[
      "A **branch** lets you work on something new without disturbing the working version. `main` holds the version that works; a branch such as `events-page` holds an experiment.",
      {code:"git switch -c events-page\n# …edit, add, commit…\ngit switch main\ngit merge events-page", lang:"sh"},
      "Switching branches changes the files in your folder to match that branch. Merging brings one branch’s commits into the branch you’re on.",
      "Creating a branch is instant: it’s just a label pointing at a commit, not a copy of your files.",
      "`git branch` lists branches (a star marks yours). When a branch has been merged, delete its label with `git branch -d name`; its commits stay in the history."
     ],
     builder:[
      "Two kinds of merge:",
      {list:["**Fast-forward**: the receiving branch has no new commits, so its label simply moves forward. No new commit.","**Merge commit**: both branches have new commits, so Git combines them in a new commit with two parents."]},
      {table:[["Task","Command"],["List branches","`git branch`"],["Create and switch","`git switch -c name`"],["Switch","`git switch name`"],["Merge into current","`git merge name`"],["Delete merged branch","`git branch -d name`"],["See the shape","`git log --oneline --graph --all`"]]},
      "Git refuses to switch if uncommitted changes would be overwritten, and refuses `-d` on a branch that isn’t merged into the current branch (use `-D` only if you really mean to drop its commits).",
      "Old guides use `git checkout -b name` and `git checkout name`; they do the same job.",
      "Name branches by purpose, in lower case with hyphens (`fix-menu-link`, `events-page`). On GitHub, the branch menu on a repository page creates and switches branches, and pull requests do the merging (see the pull requests entry). GitHub Pages publishes from one branch, so keeping `main` working means the live site keeps working.",
      "`git log --oneline --graph` draws the history as lines: a `*` is a commit, and `|\\` and `|/` show where branches split and join. It’s the quickest way to see whether a merge was a fast-forward."
     ],
     pro:[
      "Internally a branch is just a name and a commit hash: in the long-standing “files” format, a small file under `.git/refs/heads/` (or a line in `.git/packed-refs`); newer “reftable” repositories keep the same information in a compact table; `HEAD` normally contains `ref: refs/heads/<branch>`. Checking out a commit directly gives a **detached HEAD**: commits made there belong to no branch until you create one (`git switch -c name`).",
      "A non-fast-forward merge finds the **merge base** (the best common ancestor) and does a three-way merge of base, ours and theirs. Git’s default strategy is now `ort`. `git merge --no-ff` forces a merge commit even when a fast-forward is possible, which some teams prefer so each feature shows as a unit.",
      "The alternative to merging is **rebasing**, which replays your commits on top of another branch for a linear history. It rewrites commits, so it should only be used on commits others don’t have.",
      "Hosting services add protections: GitHub can protect a branch (require pull requests, reviews or passing checks before merging, and block force pushes).",
      "Branches are cheap enough that many teams use **trunk-based development**: very short-lived branches merged into `main` within a day or two, with automated checks. Others use longer-lived release branches. Pro Git 3.4 describes common workflows.",
      "`git branch -v` shows each branch’s latest commit, and `git branch --merged` lists branches already merged into the current one, which are safe to delete."
     ]
    },
    related:["merge-conflicts","pull-requests","commits-history"],
    read:[{book:"progit", where:"3.1 Branches in a Nutshell; 3.2 Basic Branching and Merging; 3.3 Branch Management; 3.6 Rebasing"},{book:"missing", where:"“Version Control and Git” → “Branching and merging”"}],
    sources:[{t:"Pro Git, 3.1 Branches in a Nutshell", url:"https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell"},{t:"Pro Git, 3.2 Basic Branching and Merging", url:"https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging"}], checked:"2026-11"},

   {id:"merge-conflicts", title:"Merge conflicts", aka:["conflict markers","<<<<<<<","merge --abort","resolve conflicts","both modified"], tags:["git","branches"],
    summary:"A conflict happens when two branches change the same lines; edit the file between the markers, delete the markers, `git add`, then `git commit`.",
    levels:{
     starter:[
      "Git merges most changes by itself. When two branches change **the same lines** (or lines right next to each other) differently, it stops and asks you to choose. That’s a **merge conflict**, and it’s normal.",
      "Git marks the spot in the file:",
      {code:"<<<<<<< HEAD\n  <p>We meet every Sunday at 8:30.</p>\n=======\n  <p>We meet every Saturday at 10:00 in winter.</p>\n>>>>>>> winter-hours", lang:"txt"},
      "The top part is your branch; the bottom part is the branch you’re merging in. Write what the text should say, delete the three marker lines, save, then `git add` the file and `git commit`. If you’d rather stop, `git merge --abort` puts everything back.",
      "Conflicts are normal and fixable. Nothing is lost: both versions are right there in the file for you to choose from."
     ],
     builder:[
      "A calm routine:",
      {ol:["`git status`: files listed as “both modified” have conflicts.","In each, search for `<<<<<<<`. Between it and `=======` is `HEAD` (yours); between `=======` and `>>>>>>> name` is theirs.","Edit to the correct result (one side, the other, or a combination) and remove all markers.","`git add file` for each resolved file.","`git commit` (Git suggests a message). Then test the result."]},
      "Other kinds: a **modify/delete** conflict (one side deleted a file the other edited) asks you to `git add` the file to keep it or `git rm` it to delete it.",
      "Editors help: VS Code highlights conflicts with **Accept Current Change**, **Accept Incoming Change** and **Accept Both Changes**. GitHub’s **Resolve conflicts** button handles simple text conflicts in a pull request.",
      "Prevention: short-lived branches, merging `main` into your branch often, no mass reformatting, and talking to each other.",
      "Leftover markers are the classic mistake: Git doesn’t check for them, so a web page can go live with `=======` on it. Search for `<<<<<<<` before committing.",
      "After resolving, check the result works: preview the page or run the code. A merge without conflicts can still combine two changes that don’t work together."
     ],
     pro:[
      "`git config --global merge.conflictStyle zdiff3` (or `diff3`) adds a third section showing the **base** version, between `|||||||` and `=======`. Seeing what both sides started from often makes the right answer obvious.",
      "During a conflict, `git diff` shows a combined diff, and `git checkout --ours file` / `--theirs file` take one side wholesale (note that during a rebase, “ours” and “theirs” are swapped from what you might expect).",
      "`git log --merge` lists the commits that touched the conflicted files; `git mergetool` launches a configured graphical tool.",
      "`git rerere` (“reuse recorded resolution”) remembers how you resolved a conflict and repeats it if the same conflict reappears, which helps with long-running branches.",
      "A conflict-free merge can still be wrong: Git only checks text, not meaning. Two compatible-looking edits can break a page together, so preview or test after every merge.",
      "Conflicts in the middle of a `git pull` are ordinary merge conflicts and are resolved the same way. If the pull was a rebase (`pull.rebase true`), you resolve per replayed commit and continue with `git rebase --continue`, or back out with `git rebase --abort`.",
      "Binary files (images, PDFs) can’t be merged line by line; Git keeps your version in the working tree and reports a conflict, and you choose one side with `git checkout --ours` or `--theirs` and add it."
     ]
    },
    related:["branches-merging","git-diff"],
    read:[{book:"progit", where:"3.2 Basic Branching and Merging → “Basic Merge Conflicts”"},{book:"swc", where:"Version Control with Git → “Conflicts”"}],
    sources:[{t:"Pro Git, 3.2 Basic Branching and Merging", url:"https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging"},{t:"GitHub Docs: Resolving a merge conflict using the command line", url:"https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/resolving-a-merge-conflict-using-the-command-line"}], checked:"2026-11"},

   {id:"github-remotes", title:"Remotes: clone, push and pull", aka:["remote","origin","git clone","git push","git pull","git fetch","personal access token","SSH key","gh auth login","Git Credential Manager","github.dev"], tags:["git","github"],
    summary:"A remote is another copy of the repository; clone to copy it, pull to get new commits, push to send yours, and sign in with a token, credential manager, `gh` or SSH, never your password.",
    levels:{
     starter:[
      "A **remote** is another copy of your repository, usually on GitHub. Its usual name is `origin`.",
      {list:["`git clone URL` downloads a repository with all its history.","`git pull` gets other people’s new commits.","`git push` sends your new commits."]},
      "Nothing moves until you push or pull: commits stay on your computer until you push them.",
      "To push, Git must sign you in to GitHub. Your GitHub password won’t work; use a sign-in through the browser (Git Credential Manager, included with Git for Windows, or the GitHub CLI’s `gh auth login`), or a personal access token or an SSH key. Never share tokens or private keys.",
      "Every copy is complete: if GitHub were unavailable for a day, everyone could keep committing and push later."
     ],
     builder:[
      "Publishing an existing local repository: create an **empty** repository on GitHub, then:",
      {code:"git remote add origin https://github.com/USER/REPO.git\ngit branch -M main\ngit push -u origin main", lang:"sh"},
      "The daily loop is **pull, work and commit, push**. If a push is rejected because “the remote contains work that you do not have locally”, someone pushed first: `git pull` (resolving any conflicts), then push. Set `git config --global pull.rebase false` so pulls merge rather than stopping on diverged histories.",
      {table:[["Sign-in","Notes"],["Git Credential Manager","Browser sign-in; bundled with Git for Windows"],["`gh auth login`","GitHub CLI; can configure Git for you"],["Personal access token","Paste as the “password”; prefer fine-grained, with expiry"],["SSH key","`ssh-keygen -t ed25519`; add the `.pub` half to GitHub"]]},
      "Without installing anything: GitHub’s pencil editor, or **github.dev** (press [[kbd:.]] on a repository), which commits from the browser.",
      "`git remote -v` lists remotes and their addresses. If a push or pull says “Authentication failed”, the stored credential is usually wrong or expired: sign in again with your credential manager or `gh auth login`, or replace the token.",
      "`git clone` creates a new folder named after the repository; run `cd` into it before using other Git commands. Don’t clone inside another repository’s folder."
     ],
     pro:[
      "`git fetch` updates **remote-tracking branches** such as `origin/main`, your local record of where the remote’s branches were at the last fetch. `git status` compares against those, so “up to date” can be stale until you fetch. `git pull` = fetch + merge (or rebase, with `pull.rebase true`, or fast-forward only with `pull.ff only`).",
      "`-u` (`--set-upstream`) records the upstream in config (`branch.main.remote`, `branch.main.merge`), so plain push and pull know where to go.",
      "`git push --force` overwrites the remote branch; `--force-with-lease` refuses if the remote moved since your last fetch, which is safer when you must rewrite your own branch. Never force-push shared branches.",
      "HTTPS works through most firewalls and proxies; SSH uses port 22 (GitHub also offers SSH over port 443). Fine-grained tokens can be limited to specific repositories and permissions, and organizations can require approval for them.",
      "github.dev runs in the browser’s sandbox without cloning, keeping work in browser storage until you commit; it can’t run a terminal or build steps (Codespaces can, as a paid-per-use service with a free monthly allowance).",
      "Git Credential Manager stores credentials in the operating system’s secure store (Windows Credential Manager, macOS Keychain, or libsecret on Linux) and handles OAuth sign-in and two-factor authentication through the browser, so no long-lived token is typed by hand."
     ]
    },
    related:["pull-requests","branches-merging","gitignore-secrets","github-pages"],
    read:[{book:"progit", where:"2.5 Working with Remotes; 3.5 Remote Branches; 6.1 Account Setup and Configuration"},{book:"swc", where:"Version Control with Git → “Remotes in GitHub”"}],
    sources:[{t:"GitHub Docs: About remote repositories", url:"https://docs.github.com/en/get-started/git-basics/about-remote-repositories"},{t:"GitHub Docs: Caching your GitHub credentials in Git", url:"https://docs.github.com/en/get-started/git-basics/caching-your-github-credentials-in-git"},{t:"GitHub Docs: Using VS Code for the Web from GitHub", url:"https://docs.github.com/en/codespaces/the-githubdev-web-based-editor"}], checked:"2026-11"},

   {id:"pull-requests", title:"Forks, pull requests, reviews and issues", aka:["pull request","PR","merge request","fork","code review","issue","Fixes #","draft pull request","squash and merge"], tags:["github","collaboration"],
    summary:"Propose changes from a branch (or a fork) with a pull request, review them kindly, track problems in issues, and link the two with `Fixes #n`.",
    levels:{
     starter:[
      "A **pull request** (PR) is a request to merge the commits on one branch into another, on a GitHub page where people can see the changes, comment and approve before anything is merged.",
      "If you can’t push to a project, **fork** it (your own copy on GitHub), make your change there, and open a pull request to the original.",
      "An **issue** is a numbered discussion for a bug or an idea. Write what you did, what you expected and what happened. A PR whose description says `Fixes #12` closes issue 12 when it’s merged.",
      "Reviews should be specific and kind: point to the line, say why, suggest a fix.",
      "Even in your own repository, a pull request is a good way to check a change before it reaches `main`, and it leaves a record of why the change was made."
     ],
     builder:[
      {ol:["Branch, commit, `git push -u origin branch`.","**Compare & pull request**; check base (`main`) and compare (your branch).","Describe what and why; mark it **draft** if not ready.","Reviewers comment on lines and finish with **Comment**, **Approve** or **Request changes**; reviewers can suggest exact replacement lines.","Push more commits to update the PR.","Merge (merge commit, squash, or rebase), delete the branch, then `git pull` locally."]},
      "Keep PRs small and focused: one change, easy to review. Link related issues. Run or preview the change before asking for review.",
      "GitHub Mobile lets you read, review and comment on PRs and issues from a phone.",
      "Before contributing to someone else’s project, read its README and `CONTRIBUTING` file, search existing issues, and follow its code of conduct.",
      "A good PR description says what changed, why, and how to check it, with screenshots for visual changes. A good review comments on specific lines, explains the reason, and suggests a fix; GitHub’s **suggestion** feature lets the author apply a proposed line with one click.",
      "Issues use the same numbering as PRs in a repository, so `#12` could be either. Mentioning `@username` notifies that person; use it only when you mean to."
     ],
     pro:[
      "Merge methods: **merge commit** preserves every commit plus a merge; **squash** makes one commit (tidy history, but individual commits are lost from `main`); **rebase and merge** replays commits linearly. Owners can allow or disallow each.",
      "Keep a fork current by adding the original as a second remote, conventionally `upstream`: `git remote add upstream URL`, then `git fetch upstream` and merge `upstream/main`. GitHub’s **Sync fork** button does the same on the website.",
      "Protected branches can require approvals, passing status checks (GitHub Actions) and up-to-date branches before merging. A `CODEOWNERS` file requests reviews from owners of particular paths automatically.",
      "Closing keywords (`close`, `fixes`, `resolves` and variants) only close issues when the PR is merged into the repository’s default branch.",
      "Issue templates and forms (in `.github/ISSUE_TEMPLATE/`) guide reporters to include the details maintainers need; labels such as `good first issue` help newcomers find a start.",
      "Draft PRs signal work in progress and can’t be merged until marked **Ready for review**. Reviews can be required by branch protection, and stale approvals can be dismissed automatically when new commits arrive.",
      "GitLab calls the same feature a merge request; the workflow (branch, push, propose, review, merge) is the same on every major hosting service."
     ]
    },
    related:["github-remotes","branches-merging","git-good-habits"],
    read:[{book:"progit", where:"6.2 Contributing to a Project; 6.3 Maintaining a Project"},{book:"swc", where:"Version Control with Git → “Collaborating”"}],
    sources:[{t:"GitHub Docs: About pull requests", url:"https://docs.github.com/en/pull-requests/get-started/about-pull-requests"},{t:"GitHub Docs: Fork a repository", url:"https://docs.github.com/en/pull-requests/how-tos/work-with-forks/fork-a-repo"},{t:"GitHub Docs: Creating an issue", url:"https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/creating-an-issue"}], checked:"2026-11"},

   {id:"gitignore-secrets", title:".gitignore and keeping secrets out", aka:[".gitignore","git rm --cached","secrets","API key","token","push protection",".env","leaked secret","git-filter-repo"], tags:["git","security"],
    summary:"List files Git should ignore in `.gitignore`; never commit secrets, and if one leaks, revoke or rotate it first.",
    levels:{
     starter:[
      "A `.gitignore` file lists files Git should leave alone, such as `.DS_Store`, `Thumbs.db`, drafts and secret files like `.env`. Commit the `.gitignore` itself so everyone shares it.",
      "**Never commit secrets**: passwords, API keys, tokens, private keys. A public repository can be read by anyone, including bots that search for secrets.",
      "If you commit one by mistake, **change it at the service immediately**. Deleting the file isn’t enough, because the old version is still in the history.",
      {key:"Leaked secret? Revoke or rotate first; tidy up second."},
      "GitHub offers ready-made `.gitignore` templates when you create a repository.",
      "`git status` stops listing ignored files, so the list you see is the list that matters."
     ],
     builder:[
      {code:"# comments start with #\n.DS_Store\nThumbs.db\n*.log\n.env\ndrafts/\n!keep.log", lang:"txt"},
      {list:["A plain name matches anywhere in the tree; a leading `/` anchors it to the repository’s top.","A trailing `/` matches only folders.","`*` matches anything except `/`; a double asterisk matches across folders.","`!` re-includes something a previous pattern excluded."]},
      "Ignoring doesn’t affect files already tracked. `git rm --cached file` stops tracking a file but leaves it on disk; commit that, and the earlier versions remain in history. `git check-ignore -v file` tells you which rule matches.",
      "Keep secrets in an ignored `.env` and commit a `.env.example` with placeholders. A static site can’t hold secrets at all, because everything it serves is public.",
      "GitHub **push protection** can block pushes containing recognized secret formats; treat it as a safety net.",
      "Before every commit, `git status` and `git diff --staged` are your best defense: read what is about to be recorded. If something sensitive is staged, `git restore --staged file` unstages it.",
      "GitHub’s **gitignore** templates (offered when you create a repository) and the `github/gitignore` collection give sensible starting lists for many languages and tools."
     ],
     pro:[
      "GitHub’s guidance on sensitive data: revoke or rotate the secret first; that may be sufficient. Rewriting history (with `git-filter-repo`) has heavy side effects: every later commit hash changes, collaborators must re-clone or carefully clean up, closed PR diffs can break, and copies in forks and existing clones aren’t affected. GitHub Support can remove cached views only where rotating the credential can’t mitigate the risk.",
      "Other ignore levels: `.git/info/exclude` (this clone only, not shared) and a global file set with `core.excludesFile` for your own editor and OS clutter.",
      "Secret scanning tools (GitHub secret scanning, gitleaks, trufflehog) can run in CI or as pre-commit hooks to catch secrets before they leave your computer.",
      "Private repositories reduce exposure but don’t make committing secrets safe: every collaborator, clone, backup and integration with read access gets a copy.",
      "Personal data counts too: email addresses, phone numbers and addresses in files or commit metadata persist in history in the same way.",
      "Removing a file in a new commit is not removal: every earlier commit still contains it, and `git log --all -- file` finds them.",
      "A pattern with a slash in the middle (`docs/drafts`) is relative to the `.gitignore` file’s folder; `.gitignore` files in subfolders apply to that subfolder."
     ]
    },
    related:["git-good-habits","github-remotes"],
    read:[{book:"swc", where:"Version Control with Git → “Ignoring Things”"},{book:"progit", where:"2.2 Recording Changes to the Repository → “Ignoring Files”"}],
    sources:[{t:"GitHub Docs: Ignoring files", url:"https://docs.github.com/en/get-started/git-basics/ignoring-files"},{t:"GitHub Docs: Removing sensitive data from a repository", url:"https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository"}], checked:"2026-11"},

   {id:"git-good-habits", title:"Good Git habits, READMEs and licenses", aka:["best practices","commit often","README","LICENSE","choosealicense","MIT license","GPL","open source license"], tags:["git","github","habits"],
    summary:"Check status often, commit small with clear messages, branch for experiments, never force-push shared work or commit secrets, and add a README and a license.",
    levels:{
     starter:[
      {list:["Run `git status` often; it’s always safe.","Pull before you start, push when you finish.","Commit small changes with clear messages.","Use a branch for anything uncertain; keep `main` working.","Read your diff before committing.","Never commit passwords or keys."]},
      "Give every repository a `README.md` that says what it is and how to use it.",
      "If you want others to reuse your work, add a **license**. Without one, normal copyright applies, even in a public repository. choosealicense.com explains the common ones.",
      "Prefer `git revert` to undo shared work, and never force-push a branch other people use.",
      "Turn on two-factor authentication for your GitHub account.",
      "Keep tokens and passwords out of every repository, and use your GitHub noreply address for commits."
     ],
     builder:[
      "Habits that prevent most trouble:",
      {list:[
        "**Small, focused commits**: easy to review, revert and understand.",
        "**Messages in the imperative**, about 50 characters, with a body for the why.",
        "**Short-lived branches**, merged often, to keep conflicts small.",
        "**Revert, don’t rewrite** shared history; never `git push --force` to a shared branch.",
        "**Pull requests** even for your own projects, for a second look and a record.",
        "**Two-factor authentication** on GitHub; tokens in a password manager."
      ]},
      {table:[["License","In short"],["MIT","Do almost anything; keep the copyright notice"],["Apache 2.0","Permissive, with explicit patent terms"],["GPL 3.0","Shared changed versions must stay GPL"],["CC BY 4.0","For writing and media: reuse with credit"]]},
      "On GitHub: **Add file → Create new file**, name it `LICENSE`, then **Choose a license template**. This is general information, not legal advice.",
      "A README usually covers: what the project is, how to run or view it, how to contribute, and the license. GitHub renders `README.md` as formatted text below the file list.",
      "Before you start each session, `git pull`; when you finish, `git push`. Check `git status` in between whenever you’re unsure what state things are in."
     ],
     pro:[
      "Without a license, GitHub’s Terms of Service still let other users view and fork public repositories on GitHub, but grant no right to reuse the code elsewhere. Licenses are identified by SPDX identifiers (`MIT`, `Apache-2.0`, `GPL-3.0-only`), which tools read to check compatibility.",
      "Copyleft licenses (GPL, AGPL) require derived works to carry the same license when distributed (AGPL also when offered over a network); permissive ones (MIT, BSD, Apache) don’t. Mixing licenses has compatibility rules, which is why organizations often have policies.",
      "A repository is not a backup plan on its own: a deleted GitHub account or a force-push can lose the hosted copy. Keep at least one other copy, and remember `git bundle` can pack a whole repository into one file.",
      "Mature projects add `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, issue templates, branch protection and automated checks. Signed commits and tags let others verify authorship.",
      "Many communities document conventions such as **Conventional Commits** (`fix:`, `feat:` prefixes) to automate changelogs; follow a project’s own rules when contributing.",
      "Git hooks (scripts in `.git/hooks`, or tools that manage them) can run formatters, tests or secret scanners automatically before each commit or push."
     ]
    },
    related:["commits-history","pull-requests","gitignore-secrets"],
    read:[{book:"progit", where:"5.2 Contributing to a Project → “Commit Guidelines”"},{book:"swc", where:"Version Control with Git → “Licensing” and “Open Science”"}],
    sources:[{t:"GitHub Docs: Licensing a repository", url:"https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository"},{t:"Choose an open source license", url:"https://choosealicense.com/"},{t:"Pro Git, 5.2 Contributing to a Project", url:"https://git-scm.com/book/en/v2/Distributed-Git-Contributing-to-a-Project"}], checked:"2026-11"}
  ],
  terms:[
   {id:"version-control", term:"Version control", def:"A system that records a history of a project’s files: what changed, when, by whom and why, so any earlier version can be seen or restored.", codex:"why-version-control"},
   {id:"git", term:"Git", def:"A free, open-source version control program that runs on your own computer and keeps a project’s full history in a hidden .git folder. It needs no account or internet connection.", codex:"why-version-control"},
   {id:"github", term:"GitHub", def:"A website run by a company where people store copies of Git repositories online, share them and work on them together. GitLab, Codeberg and Bitbucket are similar services.", codex:"why-version-control"},
   {id:"commit-git", term:"Commit (Git)", def:"A saved snapshot of the whole project, with a message, an author, a date, a link to the previous commit, and a unique ID (hash).", codex:"commits-history"},
   {id:"commit-hash", term:"Commit hash", def:"A commit’s unique ID: 40 characters (digits and the letters a to f) worked out from its contents, such as 1413f5f17ea0…. Usually shortened to the first seven.", codex:"commits-history"},
   {id:"working-tree", term:"Working tree", def:"Your project folder as you see it: the files you open and edit. Git compares it with the staging area and the last commit.", codex:"commits-history"},
   {id:"staging-area", term:"Staging area (index)", def:"Git’s waiting area for the next commit. git add copies a file’s current contents there; git commit records what it holds.", codex:"commits-history"},
   {id:"git-init", term:"git init", def:"The command that turns the current folder into a Git repository by creating the hidden .git folder. Run it once, in the project’s own folder.", codex:"commits-history"},
   {id:"git-status", term:"git status", def:"Shows which files are changed, staged or untracked, and which branch you’re on. It changes nothing, so it’s always safe to run.", codex:"commits-history"},
   {id:"git-add", term:"git add", def:"Copies a file’s current contents into the staging area, ready for the next commit. Edit the file again and you must add it again.", codex:"commits-history"},
   {id:"git-log", term:"git log", def:"Lists commits, newest first. git log --oneline shows one short line per commit; --graph draws branches.", codex:"commits-history"},
   {id:"git-diff-term", term:"git diff", def:"Shows line-by-line changes: lines starting with - were removed and + were added. --staged shows what the next commit will contain.", codex:"git-diff"},
   {id:"commit-message", term:"Commit message", def:"The note recorded with a commit. A good one is a short summary in the imperative, such as “Fix broken link to About page”, plus why if needed.", codex:"commits-history"},
   {id:"git-restore", term:"git restore", def:"Puts back an earlier version of a file. git restore file discards unstaged edits (no undo); git restore --staged file unstages it.", codex:"commits-history"},
   {id:"git-revert", term:"git revert", def:"Undoes a commit by making a new commit that reverses its changes. History is kept, so it’s safe even for commits others already have.", codex:"commits-history"},
   {id:"head-git", term:"HEAD", def:"Git’s pointer to where you are now: usually the current branch, and through it the latest commit on that branch. HEAD~1 is the commit before.", codex:"branches-merging"},
   {id:"branch-git", term:"Branch (Git)", def:"A movable label pointing at a commit, which moves forward as you commit. Branches let separate lines of work grow side by side.", codex:"branches-merging"},
   {id:"merge", term:"Merge", def:"Combining another branch’s commits into the branch you’re on, with git merge. Either a fast-forward or a new merge commit.", codex:"branches-merging"},
   {id:"fast-forward", term:"Fast-forward merge", def:"A merge where the receiving branch has no new commits, so Git just moves its label forward. No merge commit is made.", codex:"branches-merging"},
   {id:"merge-conflict", term:"Merge conflict", def:"When two branches changed the same (or neighboring) lines differently, Git marks the spot with <<<<<<<, ======= and >>>>>>> and asks you to choose.", codex:"merge-conflicts"},
   {id:"remote", term:"Remote", def:"A named address of another copy of the repository, usually on a hosting service. The main one is usually called origin.", codex:"github-remotes"},
   {id:"clone", term:"Clone", def:"To download a complete copy of a repository, with its whole history, using git clone. The copy remembers where it came from as origin.", codex:"github-remotes"},
   {id:"push", term:"Push", def:"Sending your new local commits to a remote with git push. Nothing reaches GitHub until you push.", codex:"github-remotes"},
   {id:"pull", term:"Pull", def:"Getting new commits from a remote and merging them into your current branch with git pull: a fetch followed by a merge.", codex:"github-remotes"},
   {id:"personal-access-token", term:"Personal access token", def:"A long random string you create on GitHub to use instead of a password when Git asks. Treat it like a password: keep it secret, limit it, let it expire.", codex:"github-remotes"},
   {id:"ssh-key", term:"SSH key", def:"A pair of keys for signing in without a password. The public half (.pub) goes in your GitHub settings; the private half never leaves your computer.", codex:"github-remotes"},
   {id:"noreply-email", term:"Noreply email (GitHub)", def:"A private address GitHub gives your account, such as 12345678+name@users.noreply.github.com, to use in commits instead of your real email.", codex:"git-basics"},
   {id:"fork", term:"Fork", def:"Your own copy of someone else’s repository, made on GitHub under your account, so you can change it and propose changes back with a pull request.", codex:"pull-requests"},
   {id:"pull-request", term:"Pull request (PR)", def:"A request, on GitHub, to merge the commits on one branch into another, with a page for viewing the changes, discussing and reviewing them.", codex:"pull-requests"},
   {id:"github-issue", term:"Issue (GitHub)", def:"A numbered discussion in a repository for a bug, an idea or a task. A pull request saying “Fixes #12” closes issue 12 when merged.", codex:"pull-requests"},
   {id:"gitignore", term:".gitignore", def:"A file listing names and patterns Git should ignore, such as .DS_Store or .env. It doesn’t affect files Git is already tracking.", codex:"gitignore-secrets"},
   {id:"software-licence", term:"License (software)", def:"A file, usually LICENSE, saying what others may do with your work. Without one, normal copyright applies, even in a public repository.", codex:"git-good-habits"}
  ],
  bank:[
   /* ---- Lesson 1 · What version control is ---- */
   {id:"t2u7-q01", lesson:"t2u7-l1", level:1, q:"What is the main difference between Git and GitHub?", options:[
     {t:"Git is a program; GitHub is a hosting website", ok:true, why:"Git keeps history on your computer and works locally without an account. GitHub is a website for sharing Git repositories. It is one hosting service among several."},
     {t:"They are two names for the same thing", why:"They’re separate: you can use Git with no GitHub account at all."},
     {t:"GitHub is the newer version of Git", why:"GitHub isn’t a version of Git; it’s a website that stores Git repositories."},
     {t:"Git is for websites, and GitHub is for apps and games", why:"Both can hold any project made of files; the difference is program versus hosting service."}
   ]},
   {id:"t2u7-q02", lesson:"t2u7-l1", level:1, q:"What does a Git commit record?", options:[
     {t:"A snapshot of the project, with its details", ok:true, why:"A commit is a snapshot of the whole project. It has a message, author, date, a link to its parent and a unique hash. This information makes it part of a history."},
     {t:"Only the one file that you changed most recently", why:"A commit covers every tracked file; unchanged ones just reuse stored copies."},
     {t:"An automatic save every few minutes", why:"Git never saves automatically. You choose when to commit."},
     {t:"A backup copy on GitHub", why:"A commit is saved in the repository where you make it. It reaches GitHub only if you make it there, or send it there later."}
   ]},
   {id:"t2u7-q03", lesson:"t2u7-l1", level:1, q:"Where does Git keep a repository’s history?", options:[
     {t:"In a hidden `.git` folder inside the project folder", ok:true, why:"Delete `.git` and the folder becomes an ordinary folder with no history."},
     {t:"Only on GitHub’s servers", why:"Git stores history locally. GitHub can hold another copy, but it isn’t required."},
     {t:"In a separate file next to each file you edit", why:"Git keeps everything together in one `.git` folder, not file by file."},
     {t:"In your computer’s recycle bin or trash", why:"The trash holds deleted files, not version history."}
   ]},
   {id:"t2u7-q08", lesson:"t2u7-l1", level:2, q:"Which of these projects suits Git best?", options:[
     {t:"A website made of HTML, CSS and a few images", ok:true, why:"Text files are where Git shines: it can show exactly which lines changed."},
     {t:"A folder of 400 GB of vacation videos", why:"Git struggles with large binary files: it can’t show what changed, and every version stays in every copy."},
     {t:"A single photo you edit once a year", why:"Git can store it, but can’t show changes inside it; ordinary backups or cloud version history suit it better."},
     {t:"A video game save file that changes every second", why:"Constant binary changes are a poor fit for deliberate, message-based commits."}
   ]},
   {id:"t2u7-q09", lesson:"t2u7-l1", level:3, q:"Tomás’s website has 50 files. He has made 100 commits, most of them one-line changes. Which describes the size of his repository’s history best?", options:[
     {t:"Small: each commit stores only new or changed content, and Git compresses it", ok:true, why:"Unchanged files are reused, not stored again, so 100 small commits add very little."},
     {t:"About 100 full copies of the website", why:"Each commit is a snapshot of the whole project, but unchanged files point to copies Git already has."},
     {t:"Only the newest version: Git throws older commits away", why:"Git keeps every commit. That is the point of a history."},
     {t:"It depends on how often he visits GitHub", why:"Size depends on what changed, not on visits. Git works the same with or without GitHub."}
   ]},
   {id:"t2u7-q51", lesson:"t2u7-l1", level:1, q:"On a repository’s page on GitHub, where do you open its history of commits?", options:[
     {t:"The clock icon with the word **Commits**, near the top of the file list", ok:true, why:"It opens the list of commits, newest first, with messages, authors and short hashes."},
     {t:"The README file", why:"The README describes the project. It doesn’t list commits."},
     {t:"The green **Code** button", why:"That button gives the address for cloning, among other things. The history is under **Commits**."},
     {t:"The **Settings** tab", why:"Settings change how the repository works. The history is under **Commits**."}
   ]},
   /* ---- Lesson 2 · Installing and setting up Git ---- */
   {id:"t2u7-q04", lesson:"t2u7-l6", level:2, q:"Which command checks that Git is installed?", options:[
     {t:"`git --version`", ok:true, why:"It prints the installed version, or an error if Git isn’t found. On a Mac it also offers to install the developer tools."},
     {t:"`git install`", why:"There’s no such Git command; Git is installed with an installer or a package manager."},
     {t:"`git status`", why:"That describes a repository. Outside one it just reports that this isn’t a repository."},
     {t:"`git check`", why:"There is no `git check` command. Git answers “'check' is not a git command”."}
   ]},
   {id:"t2u7-q05", lesson:"t2u7-l6", level:2, q:"Oluwaseun wants his commits to use his GitHub noreply address instead of his personal email. Where does he find that address?", options:[
     {t:"On GitHub, under Settings → Emails, after checking **Keep my email addresses private**", ok:true, why:"GitHub shows the noreply address there. He then puts it in `git config --global user.email \"…\"`."},
     {t:"In the output of `git --version`", why:"That only prints Git’s version number. Git on his computer doesn’t know his GitHub account."},
     {t:"In the output of `git config --global --list`, which creates it", why:"That list shows the email he has set. Git can’t create a GitHub address; only GitHub gives it out."},
     {t:"In the README of any of his repositories", why:"GitHub doesn’t put the address in READMEs. It is in his account’s email settings."}
   ]},
   {id:"t2u7-q06", lesson:"t2u7-l6", level:2, q:"What does `git config --global init.defaultBranch main` do?", options:[
     {t:"Names the first branch of new repositories `main`", ok:true, why:"This matches GitHub. Without it, many Git versions name the first branch `master` and print a hint."},
     {t:"Renames every branch on GitHub to `main`", why:"It’s a local setting for new repositories only; it doesn’t touch GitHub."},
     {t:"Prevents anyone from creating other branches", why:"It only names the first branch; you can still create any branches you like."},
     {t:"Deletes the `master` branch in existing repositories", why:"It affects only repositories created afterwards with `git init`."}
   ]},
   {id:"t2u7-q07", lesson:"t2u7-l6", level:3, q:"Mei uses a school Chromebook. The Linux development environment option is grayed out. What’s the realistic plan?", options:[
     {t:"Learn on GitHub’s website and the exercises for now", ok:true, why:"Her administrator has turned Linux off, as managed Chromebooks often do. Everything in the unit can be learned by reading and through the website, and she can use Git on another computer later."},
     {t:"Use `sudo` in Chrome’s address bar to force Linux on", why:"`sudo` is a Linux command; it doesn’t exist in the browser and can’t override administrator policy."},
     {t:"Install Git for Windows on the Chromebook", why:"Windows installers don’t run on ChromeOS."},
     {t:"Git can’t be learned without installing it", why:"The concepts, the website and the exercises all work without a local Git."}
   ]},
   {id:"t2u7-q10", lesson:"t2u7-l6", level:1, q:"Which is a free GitHub app for Windows and macOS that does commits and pushes with buttons?", options:[
     {t:"GitHub Desktop", ok:true, why:"It’s GitHub’s own app for Windows and macOS, using ordinary Git repositories."},
     {t:"Git Bash", why:"Git Bash is a terminal that comes with Git for Windows; you type commands in it."},
     {t:"GitHub Pages", why:"Pages publishes websites from a repository; it isn’t a Git app."},
     {t:"Codeberg", why:"Codeberg is a hosting service like GitHub, not a desktop app."}
   ]},
   {id:"t2u7-q52", lesson:"t2u7-l6", level:1, q:"Which command lists your Git settings, such as your name and email?", options:[
     {t:"`git config --global --list`", ok:true, why:"It prints one line per setting, such as `user.name=…` and `user.email=…`."},
     {t:"`git --version`", why:"That prints only Git’s version number."},
     {t:"`git log --oneline`", why:"That lists commits. Each commit shows an author, but this isn’t where your settings are listed."},
     {t:"`git status`", why:"That describes the files in a repository, not your settings."}
   ]},
   /* ---- Lesson 3 · Your first commits ---- */
   {id:"t2u7-q11", lesson:"t2u7-l2", level:1, q:"What does `git add index.html` do?", options:[
     {t:"Stages the file as it is now", ok:true, why:"It copies the file’s current contents into the staging area for the next commit."},
     {t:"Makes a commit of `index.html`", why:"Only `git commit` makes a commit; `git add` prepares it."},
     {t:"Uploads `index.html` to GitHub", why:"Nothing goes to GitHub until you push."},
     {t:"Tells Git to save the file automatically from now on", why:"Git never saves automatically. If you edit again, you add again."}
   ]},
   {id:"t2u7-q12", lesson:"t2u7-l2", level:3, q:"Kenji stages `menu.html`, then edits it again, then runs `git commit -m \"Update menu\"`. What does the commit contain?", options:[
     {t:"The version of `menu.html` from when he ran `git add`", ok:true, why:"The commit takes what’s staged. The later edit stays uncommitted in the working tree."},
     {t:"The latest version, including the second edit", why:"The second edit was never staged, so it isn’t in the commit."},
     {t:"Nothing: the commit fails because the file changed", why:"Git commits the staged version without complaint and shows the newer edit as unstaged."},
     {t:"Both versions as separate files", why:"A commit holds one version of each file: the staged one."}
   ]},
   {id:"t2u7-q13", lesson:"t2u7-l2", level:2, q:"In a diff, what does a line starting with `+` mean?", options:[
     {t:"The line was added in the newer version", ok:true, why:"`+` lines are additions; `-` lines are removals; a changed line shows as one of each."},
     {t:"The line is important", why:"Diffs don’t rate importance; `+` only means added."},
     {t:"The line contains a number", why:"`+` is a marker at the start of the line, not about its content."},
     {t:"The line is unchanged context", why:"Unchanged context lines start with a space."}
   ]},
   {id:"t2u7-q14", lesson:"t2u7-l2", level:2, q:"Hana runs `git diff` and sees nothing, but she knows she changed `style.css`. What’s the most likely reason?", options:[
     {t:"She already staged the change", ok:true, why:"Plain `git diff` compares the working tree with the staging area, so staged changes don’t appear. `git diff --staged` will show it."},
     {t:"Git lost her change", why:"Git doesn’t lose changes; `git status` would show the file under “Changes to be committed”."},
     {t:"CSS files can’t be diffed, only HTML files", why:"CSS is text; Git diffs it like any other text file."},
     {t:"She needs to push first", why:"Diffs are local and have nothing to do with pushing."}
   ]},
   {id:"t2u7-q15", lesson:"t2u7-l2", level:1, q:"Which commit message is clearest?", options:[
     {t:"Add opening hours to home page", ok:true, why:"Short, specific, and it completes “If applied, this commit will…”."},
     {t:"update", why:"Says nothing about what changed."},
     {t:"I changed some stuff in a few files today", why:"Vague, and in the past tense; the reader still doesn’t know what changed."},
     {t:"Fixed the opening hours and menu and footer", why:"Three unrelated changes in one commit, in the past tense. Split them into three commits, each with its own message."}
   ]},
   {id:"t2u7-q19", lesson:"t2u7-l2", level:2, q:"Which command shows commits one per line, newest first?", options:[
     {t:"`git log --oneline`", ok:true, why:"Each line shows a short hash and the message summary."},
     {t:"`git status --short`", why:"That lists changed files briefly, not commits."},
     {t:"`git diff --staged`", why:"That shows staged changes, not history."},
     {t:"`git show --all`", why:"`git show` displays one object in detail; it doesn’t list history one per line."}
   ]},
   {id:"t2u7-q20", lesson:"t2u7-l2", level:3, q:"Dmitri runs `git init` in his home folder by mistake, and now `git status` lists thousands of untracked files. What’s the right fix?", options:[
     {t:"Delete only the new `.git` folder", ok:true, why:"That’s the folder `git init` created in his home folder. Removing it turns the folder back into an ordinary one; his files are untouched. Then run `git init` in the project folder."},
     {t:"Run `git add .` to tidy them up", why:"That would stage his entire home folder, the opposite of what he wants."},
     {t:"Delete all the untracked files it lists", why:"Those are his real files. The problem is the misplaced `.git` folder, not the files."},
     {t:"Run `git reset --hard`", why:"There are no commits yet, and reset would not remove the repository anyway."}
   ]},
   /* ---- Lesson 4 · Undoing safely ---- */
   {id:"t2u7-q16", lesson:"t2u7-l7", level:3, q:"Priya accidentally staged `notes.txt` along with her real changes. She wants to keep the file and its contents but leave it out of this commit. What should she run?", options:[
     {t:"`git restore --staged notes.txt`", ok:true, why:"It unstages the file and leaves its contents untouched in the working tree."},
     {t:"`git restore notes.txt`", why:"That discards unstaged edits in the working tree, not what she wants, and leaves the staged copy in place."},
     {t:"`git revert notes.txt`", why:"`git revert` undoes commits, not staging, and takes a commit, not a file name."},
     {t:"Delete `notes.txt` from her folder", why:"She wants to keep the file. Unstaging is enough."}
   ]},
   {id:"t2u7-q17", lesson:"t2u7-l7", level:2, q:"Why is `git revert` safer than `git reset --hard` for undoing a commit that others already have?", options:[
     {t:"Revert adds an undoing commit; reset rewrites history", ok:true, why:"Revert adds a new commit that reverses the change, and keeps history intact. Reset rewrites history and discards uncommitted work. Others’ copies stay consistent with a revert. Nothing uncommitted is thrown away."},
     {t:"Revert is faster", why:"Speed isn’t the point; the difference is what happens to history and your work."},
     {t:"Reset only works on GitHub", why:"Reset is a local Git command."},
     {t:"Revert deletes the commit completely so nobody can see it", why:"The opposite: the original commit stays in history, followed by the revert."}
   ]},
   {id:"t2u7-q18", lesson:"t2u7-l7", level:3, q:"Amara has an hour of unstaged, uncommitted edits across five files. A forum answer tells her to run `git reset --hard` to fix an unrelated problem. What will happen to her edits?", options:[
     {t:"They will be thrown away, with no undo", ok:true, why:"`--hard` makes the working tree and staging area match a commit; uncommitted work is lost. Commit or copy it first, or use a gentler command."},
     {t:"They’ll be kept, because reset only affects commits", why:"`--hard` specifically resets the working tree and staging area too."},
     {t:"Git will ask before deleting anything", why:"It doesn’t ask. That’s why it’s dangerous."},
     {t:"They’ll be moved into a new branch", why:"Nothing is moved; uncommitted changes are discarded."}
   ]},
   {id:"t2u7-q53", lesson:"t2u7-l7", level:2, q:"Priya’s newest commit, which she hasn’t shared, has the message “Fix teh menu”. What is the simplest way to correct the message?", options:[
     {t:"`git commit --amend -m \"Fix the menu\"`", ok:true, why:"It replaces the last commit with one that has the corrected message. Fine for a commit nobody else has."},
     {t:"`git revert HEAD`", why:"That adds a commit that undoes the menu fix itself. She wants to keep the fix and change only the message."},
     {t:"`git reset --hard HEAD~1`", why:"That removes the commit and throws away its changes too."},
     {t:"Delete the hidden `.git` folder and start again", why:"That destroys the whole history. One message can be fixed with `--amend`."}
   ]},
   {id:"t2u7-q54", lesson:"t2u7-l7", level:1, q:"In `git revert HEAD`, what does `HEAD` mean?", options:[
     {t:"The commit you are on now, usually the newest", ok:true, why:"`HEAD` is “where you are now”. `HEAD~1` is the commit before it."},
     {t:"The very first commit in the repository", why:"`HEAD` counts from where you are now, not from the start."},
     {t:"The top line of the file you changed", why:"`HEAD` refers to a commit, not a line in a file."},
     {t:"The newest commit on GitHub", why:"`HEAD` is in your own repository. GitHub may have different commits until you pull or push."}
   ]},
   {id:"t2u7-q55", lesson:"t2u7-l7", level:2, q:"On GitHub’s website, Sione is halfway through editing `index.html` and wants to drop his edits. He hasn’t committed. What should he tap?", options:[
     {t:"**Cancel changes**", ok:true, why:"It throws away the edits he hasn’t committed, like `git restore` on a computer. No commit is made."},
     {t:"**Commit changes…**, with the message “Undo”", why:"That would save his unwanted edits as a commit, the opposite of what he wants."},
     {t:"**Delete file** in the file’s menu", why:"That would delete the whole file in a new commit."},
     {t:"**Revert**", why:"The Revert button is on merged pull requests. Here there is nothing committed to revert."}
   ]},
   /* ---- Lesson 5 · Branches and merging ---- */
   {id:"t2u7-q21", lesson:"t2u7-l3", level:2, q:"Which statement about Git branches is **false**?", options:[
     {t:"Creating a branch copies every file into a new folder", ok:true, why:"This is the false one. A branch is only a label on a commit; your one folder changes to match when you switch."},
     {t:"A branch is a label that points at a commit", why:"This is true. That label is all a branch is."},
     {t:"The label moves forward when you commit on that branch", why:"This is true. Each new commit moves the branch you’re on."},
     {t:"A new branch takes only a few dozen bytes", why:"This is true. In a test, a branch was a 41-byte file holding one commit’s hash."}
   ]},
   {id:"t2u7-q22", lesson:"t2u7-l3", level:1, q:"Which command creates a branch called `gallery` and switches to it?", options:[
     {t:"`git switch -c gallery`", ok:true, why:"`-c` creates the branch, and `switch` moves you onto it. (`git checkout -b gallery` is the older equivalent.)"},
     {t:"`git branch -d gallery`", why:"`-d` deletes a branch."},
     {t:"`git merge gallery`", why:"That merges an existing branch into the current one."},
     {t:"`git init gallery`", why:"That would create a new repository in a folder called `gallery`."}
   ]},
   {id:"t2u7-q23", lesson:"t2u7-l3", level:3, q:"Ana is on `main` and runs `git merge events`. Which way does the work flow?", options:[
     {t:"From `events` into `main`, the branch she’s on", ok:true, why:"`git merge name` brings the named branch into the current branch."},
     {t:"From `main` into `events`", why:"It’s the other way round: you merge into the branch you’re on."},
     {t:"Both branches are deleted and a new one is made", why:"Merging doesn’t delete or create branches."},
     {t:"Only the file names are merged, not the contents", why:"A merge combines the actual changes in the commits."}
   ]},
   {id:"t2u7-q24", lesson:"t2u7-l3", level:2, q:"Amara runs `git merge new-colors` and Git prints `Merge made by the 'ort' strategy.` What does that tell her about the two branches?", options:[
     {t:"Both had new commits since they split, so Git made a merge commit", ok:true, why:"When both sides moved on, Git combines them in a new commit with two parents."},
     {t:"Only `new-colors` had new commits", why:"Then Git would print `Fast-forward` and make no new commit."},
     {t:"There was a conflict that she must resolve", why:"A conflict prints `CONFLICT` and `Automatic merge failed`. This merge finished."},
     {t:"Git deleted `new-colors` after merging it", why:"Merging never deletes a branch. She deletes it herself with `git branch -d`."}
   ]},
   {id:"t2u7-q29", lesson:"t2u7-l3", level:3, q:"Sione switches from `new-design` to `main` and `design.css` disappears from his folder. What happened?", options:[
     {t:"It exists only on `new-design`", ok:true, why:"The file exists only in `new-design`’s commits, and switching makes the folder match the branch’s latest commit. Switching back will bring it back."},
     {t:"Git deleted the file permanently", why:"It’s safely stored in the branch’s commits."},
     {t:"The file moved to the trash", why:"Git doesn’t use the trash; the file is in the repository’s history."},
     {t:"He must restore it from GitHub", why:"It’s in his local repository; `git switch new-design` is enough."}
   ]},
   {id:"t2u7-q56", lesson:"t2u7-l3", level:3, q:"On GitHub’s website, Ana creates `gallery.html` on a branch called `gallery`. Then she switches the branch menu to `main`, and `gallery.html` isn’t listed. Why?", options:[
     {t:"The file is only in the `gallery` branch’s commit until the branch is merged", ok:true, why:"Each branch shows the files of the commit it points at. After a merge into `main`, the file appears there too."},
     {t:"GitHub deleted the file when she switched", why:"Nothing was deleted. Switch back to `gallery` and the file is there."},
     {t:"New files take a day to appear on GitHub", why:"Commits appear at once. She is simply looking at another branch."},
     {t:"Files can only be created on `main`", why:"You can create files on any branch. That is what branches are for."}
   ]},
   /* ---- Lesson 6 · Merge conflicts ---- */
   {id:"t2u7-q25", lesson:"t2u7-l8", level:2, q:"In a conflicted file, what is between `<<<<<<< HEAD` and `=======`?", options:[
     {t:"Your current branch’s version of those lines", ok:true, why:"`HEAD` is where you are. The incoming branch’s version comes after `=======`."},
     {t:"The incoming branch’s version", why:"That’s between `=======` and `>>>>>>>`."},
     {t:"Git’s recommended answer", why:"Git doesn’t recommend; it shows both versions and leaves the choice to you."},
     {t:"Lines that are safe to delete", why:"They may be exactly what you want to keep. Only the marker lines must go."}
   ]},
   {id:"t2u7-q26", lesson:"t2u7-l8", level:3, q:"Lucía resolved a conflict, saved the file and ran `git commit`, but forgot to delete the `=======` line. Her page is published from `main`. What will visitors see?", options:[
     {t:"A line of equals signs appearing as text on the page", ok:true, why:"Git doesn’t check for leftover markers. Search for `<<<<<<<` and `=======` before committing."},
     {t:"Nothing: browsers hide conflict markers from visitors", why:"To a browser, the markers are ordinary text."},
     {t:"Git blocked the commit, so nothing changed", why:"Git doesn’t stop you committing files that contain markers."},
     {t:"An error page instead of her site", why:"HTML is forgiving; the page loads with the stray text in it."}
   ]},
   {id:"t2u7-q27", lesson:"t2u7-l8", level:3, q:"On two branches, Kenji and Hana each change line 12 of `style.css` from `color: green;` to `color: darkgreen;`. Exactly the same change. What happens at the merge?", options:[
     {t:"Git merges without a conflict, because there is nothing to choose", ok:true, why:"Both sides made the identical change, so the result is clear. A conflict needs two **different** changes to the same lines."},
     {t:"A conflict, because both changed the same line", why:"Same line, but the same change. Git sees that both sides agree, so it doesn’t ask."},
     {t:"Git keeps two copies of the line", why:"The line appears once, with the change both made."},
     {t:"Git refuses to merge two edits of the same file", why:"Git merges edits to the same file all the time. It asks only when the edits disagree."}
   ]},
   {id:"t2u7-q28", lesson:"t2u7-l8", level:2, q:"Halfway through a conflict, Ana has typed a new version of the line, but she hasn’t run `git add`. Then she runs `git merge --abort`. What happens to the text she typed?", options:[
     {t:"It is thrown away: the files go back to how they were before the merge", ok:true, why:"`git merge --abort` returns everything to the state before the merge started, including the conflicted files."},
     {t:"It is kept, and the merge finishes", why:"Abort cancels the merge. Nothing is merged and her typed text is not kept."},
     {t:"It is committed automatically", why:"Git never commits for you. Abort undoes the whole merge."},
     {t:"Git refuses to abort because she typed in the file", why:"Abort works at any point before the merge is committed."}
   ]},
   {id:"t2u7-q30", lesson:"t2u7-l8", level:2, q:"Which habit makes merge conflicts smaller and rarer?", options:[
     {t:"Short-lived branches that merge `main` in often", ok:true, why:"Small, frequent merges meet small conflicts early."},
     {t:"Reformatting every file before each commit", why:"Mass reformatting touches every line and causes conflicts with everyone."},
     {t:"Working on one long branch for months", why:"The longer branches drift apart, the bigger the conflicts."},
     {t:"Never telling teammates which files you’re editing", why:"Talking about who edits what prevents many conflicts."}
   ]},
   {id:"t2u7-q57", lesson:"t2u7-l8", level:2, q:"In GitHub’s conflict editor, Kenji has written the right text and deleted the three marker lines. What does he tap next?", options:[
     {t:"**Mark as resolved**, then **Commit merge**", ok:true, why:"Marking each file resolved, then committing the merge, finishes the resolution. Then the pull request can be merged."},
     {t:"**Delete branch**", why:"That removes the branch label. It doesn’t save his resolved text."},
     {t:"**Close pull request**", why:"That gives up on the pull request without merging."},
     {t:"Nothing: GitHub saves and merges the text automatically", why:"GitHub waits for him to mark the file resolved and commit the merge."}
   ]},
   /* ---- Lesson 7 · Connecting to GitHub ---- */
   {id:"t2u7-q31", lesson:"t2u7-l4", level:1, q:"What is `origin` in Git?", options:[
     {t:"The usual name for the main remote", ok:true, why:"It’s often the repository you cloned from. It’s a conventional name, set automatically by `git clone`."},
     {t:"The first commit in a repository", why:"That’s the root commit; `origin` names a remote."},
     {t:"A special GitHub-only command", why:"It’s an ordinary remote name; any hosting service works."},
     {t:"The original author of the project, who created it", why:"`origin` refers to a location, not a person."}
   ]},
   {id:"t2u7-q33", lesson:"t2u7-l4", level:3, q:"Git asks Fatima for a password when she pushes over HTTPS. She has no credential manager set up. What should she type?", options:[
     {t:"A personal access token she created on GitHub", ok:true, why:"GitHub no longer accepts account passwords for Git; a token goes where the password prompt asks."},
     {t:"Her GitHub account password", why:"Password sign-in for Git was removed; it will fail."},
     {t:"Her email password", why:"Never type another service’s password there; it wouldn’t work and would expose it."},
     {t:"Nothing: press Enter to skip", why:"The push would fail without credentials."}
   ]},
   {id:"t2u7-q34", lesson:"t2u7-l4", level:2, q:"Which part of an SSH key pair do you add to your GitHub settings?", options:[
     {t:"The public key, in the file ending `.pub`", ok:true, why:"The public half can be shared; GitHub uses it to recognize your private key."},
     {t:"The private key", why:"The private key must never leave your computer."},
     {t:"Both halves", why:"Only the public half goes to GitHub."},
     {t:"Your passphrase", why:"The passphrase protects the private key on your computer; you never give it to GitHub."}
   ]},
   {id:"t2u7-q36", lesson:"t2u7-l4", level:2, q:"Before pushing an existing local repository to a new GitHub repository, why should the GitHub repository be created empty (no README)?", options:[
     {t:"Otherwise GitHub has a commit that your history lacks", ok:true, why:"Then the first push is rejected until you combine the two histories. An empty remote can simply receive your history."},
     {t:"READMEs aren’t allowed on repositories that receive pushes", why:"You can add a README later; it just shouldn’t exist before the first push from a separate history."},
     {t:"Empty repositories are faster", why:"Speed isn’t the issue; matching histories is."},
     {t:"GitHub deletes the README when you push", why:"GitHub doesn’t delete it; the push is refused instead."}
   ]},
   {id:"t2u7-q37", lesson:"t2u7-l4", level:1, q:"How do you open github.dev for a repository?", options:[
     {t:"Press the period (.) key on its page", ok:true, why:"You can also change `github.com` to `github.dev` in the address. Both open the browser version of the VS Code editor."},
     {t:"Install it from your phone’s or computer’s app store", why:"It runs in the browser; there’s nothing to install."},
     {t:"Run `git dev` in a terminal", why:"There’s no such command."},
     {t:"It only opens from GitHub Desktop", why:"It’s opened from the website."}
   ]},
   {id:"t2u7-q39", lesson:"t2u7-l4", level:2, q:"Which is the safest way to handle a personal access token?", options:[
     {t:"Limit its access, give it an expiry date and store it safely", ok:true, why:"Give it only the access it needs and an expiry date, and keep it in a password manager. Limited, expiring tokens kept securely reduce the damage if one leaks."},
     {t:"Save it in a text file in the repository so it’s always handy", why:"Anything in a repository can become public, and history keeps it."},
     {t:"Share it with teammates so they can push", why:"A token acts as you. Add teammates as collaborators instead."},
     {t:"Use one token with full access forever", why:"Unlimited, permanent tokens are the most dangerous if leaked."}
   ]},
   /* ---- Lesson 8 · Pull, push and working together ---- */
   {id:"t2u7-q32", lesson:"t2u7-l9", level:2, q:"What’s the difference between `git fetch` and `git pull`?", options:[
     {t:"`fetch` only downloads; `pull` also merges", ok:true, why:"`fetch` downloads new commits without changing your files; `pull` is a fetch followed by a merge into your branch."},
     {t:"They are identical", why:"`fetch` never changes your branch or files; `pull` does."},
     {t:"`fetch` uploads your commits and `pull` downloads them", why:"Uploading is `push`. Both `fetch` and `pull` download."},
     {t:"`pull` only works on GitHub Desktop", why:"`git pull` is a standard Git command."}
   ]},
   {id:"t2u7-q35", lesson:"t2u7-l9", level:3, q:"Amara’s push was rejected, so she ran `git pull` and then `git push`. On GitHub’s commit list, which commit now appears that neither she nor Kenji wrote a message for?", options:[
     {t:"A merge commit, “Merge branch 'main' of …”", ok:true, why:"Her pull joined Kenji’s commit and hers with a merge commit, and Git wrote its message. Her push sent it to GitHub."},
     {t:"A commit called “Rejected push”", why:"A rejected push doesn’t create anything. Nothing was sent."},
     {t:"A copy of every commit, made by GitHub", why:"GitHub stores the commits it receives. It doesn’t copy them."},
     {t:"None: a pull never makes a commit", why:"A pull makes a merge commit when both sides had new commits, as here."}
   ]},
   {id:"t2u7-q38", lesson:"t2u7-l9", level:3, q:"Tomás made 5 commits to his Pages site on his laptop, previewing each locally, but the live site hasn’t changed. What did he most likely forget?", options:[
     {t:"`git push`: commits stay on his laptop until he pushes them", ok:true, why:"Pages only sees commits that reach the publishing branch on GitHub."},
     {t:"To turn Pages off and on again", why:"Pages is set up; it just hasn’t received any new commits."},
     {t:"To delete the old site first", why:"Each deploy replaces the site; nothing needs deleting."},
     {t:"To make the commits on GitHub’s website instead", why:"Pushed commits deploy exactly like website commits."}
   ]},
   {id:"t2u7-q40", lesson:"t2u7-l9", level:3, q:"Kenji’s `git pull` stops with “You have divergent branches and need to specify how to reconcile them.” What’s going on, and what’s a simple fix?", options:[
     {t:"Both sides have new commits; tell Git to merge them", ok:true, why:"Git wants to know how to combine diverged histories. Setting `git config --global pull.rebase false` makes pulls merge them, the simplest choice for beginners."},
     {t:"His repository is corrupted and must be cloned again", why:"Nothing is broken; Git is asking a question."},
     {t:"He must `git push --force` first", why:"That would overwrite the remote’s commits."},
     {t:"His internet connection dropped", why:"The fetch worked; the message is about combining histories."}
   ]},
   {id:"t2u7-q58", lesson:"t2u7-l9", level:1, q:"Kofi’s `git status` says: “Your branch is ahead of 'origin/main' by 3 commits.” What does it mean?", options:[
     {t:"He has 3 commits that GitHub doesn’t have yet", ok:true, why:"“Ahead” means local commits waiting to be pushed. `git push` sends them."},
     {t:"GitHub has 3 commits he doesn’t have yet", why:"That would be “behind”. Then he would pull."},
     {t:"His branch has 3 merge conflicts", why:"Conflicts show as “both modified”. “Ahead” counts commits."},
     {t:"He has 3 files that are staged", why:"Staged files are listed under “Changes to be committed”, not counted as “ahead”."}
   ]},
   {id:"t2u7-q59", lesson:"t2u7-l9", level:3, q:"Kenji pushed a commit a minute ago. Amara runs `git status` without fetching, and it says “Your branch is up to date with 'origin/main'”. Why?", options:[
     {t:"`git status` compares with what Git last fetched, not with GitHub right now", ok:true, why:"Her repository doesn’t know about Kenji’s push until she runs `git fetch` or `git pull`."},
     {t:"Kenji’s push failed", why:"Not necessarily. Her `git status` can’t tell, because it doesn’t contact GitHub."},
     {t:"Git ignores commits made by other people", why:"A pull brings everyone’s commits. She just hasn’t fetched them yet."},
     {t:"Her copy updates itself every few minutes", why:"Git never updates by itself. Nothing moves until she fetches or pulls."}
   ]},
   /* ---- Lesson 9 · Pull requests, reviews and issues ---- */
   {id:"t2u7-q41", lesson:"t2u7-l5", level:1, q:"What is a pull request?", options:[
     {t:"A request to merge one branch into another", ok:true, why:"On GitHub, it proposes merging the commits on one branch into another, with a page where people can discuss and review it first."},
     {t:"The `git pull` command, run on GitHub’s servers", why:"Despite the name, a PR isn’t a pull; it asks the owner to merge your work."},
     {t:"A request to download a repository", why:"That’s cloning."},
     {t:"A bug report", why:"That’s an issue. A PR contains changes."}
   ]},
   {id:"t2u7-q42", lesson:"t2u7-l5", level:2, q:"When do you need a fork rather than just a branch?", options:[
     {t:"When you can’t push to the repository", ok:true, why:"To contribute to a repository you don’t have permission to push to, you fork it. Your fork is a copy you can push to. Then you open a pull request to the original."},
     {t:"Whenever you start work on any new feature", why:"In a repository you can push to, a branch is enough."},
     {t:"When you want to work offline", why:"A clone handles offline work; forks are on GitHub."},
     {t:"When you want to delete a repository", why:"Forking has nothing to do with deleting."}
   ]},
   {id:"t2u7-q43", lesson:"t2u7-l5", level:2, q:"A PR description says `Fixes #8`. What happens when the PR is merged into the default branch?", options:[
     {t:"Issue 8 is closed automatically", ok:true, why:"Closing keywords link the PR to the issue and close it on merge."},
     {t:"Commit number 8 is reverted", why:"`#8` refers to issue or PR number 8, not a commit."},
     {t:"Eight files are fixed", why:"It’s a reference to issue 8, not a count."},
     {t:"Nothing; it’s just a comment for people to read", why:"GitHub recognizes closing keywords such as “Fixes”."}
   ]},
   {id:"t2u7-q46", lesson:"t2u7-l5", level:3, q:"A reviewer writes on Priya’s PR: “This is wrong.” Which rewrite would be most helpful?", options:[
     {t:"“The link says `Events.html` but the file is `events.html`, so it gives a 404. Could you fix the E?”", ok:true, why:"It names the line, says why it matters, and suggests a fix, kindly."},
     {t:"“This is very wrong, and I think it needs a lot more work before anyone can merge it.”", why:"Longer, but no more useful: it still doesn’t say what is wrong or why."},
     {t:"“Did you even test this before you opened the pull request? Please be more careful.”", why:"Unkind and unspecific. Reviews are about the change, not the person."},
     {t:"Approve it without comment, and fix the problem later yourself", why:"The problem would go live, and Priya wouldn’t learn what was wrong."}
   ]},
   {id:"t2u7-q49", lesson:"t2u7-l5", level:2, q:"Mei opens an issue about a broken link. Which detail helps the maintainer most?", options:[
     {t:"The steps to see the problem: “Open the home page on a phone and tap Events”", ok:true, why:"Steps let someone else see the bug for themselves, which is the fastest way to fix it."},
     {t:"A note that the problem is very urgent", why:"Urgency doesn’t help anyone find the problem. Steps, expected and actual results do."},
     {t:"A screenshot of a page that works correctly", why:"A screenshot helps when it shows the problem, such as the error page."},
     {t:"Her guess at which file is wrong, without saying what she did", why:"A guess can help, but without steps the maintainer can’t check it."}
   ]},
   {id:"t2u7-q60", lesson:"t2u7-l5", level:2, q:"A merged pull request broke the site’s menu. What does the **Revert** button on that pull request do?", options:[
     {t:"It creates a new pull request that undoes the merge; merging it finishes the undo", ok:true, why:"Like `git revert`, it adds an undoing change and keeps the history."},
     {t:"It deletes the merged commits from the history", why:"Nothing is deleted. The undo is a new change on top."},
     {t:"It reopens the old pull request", why:"Revert makes a new pull request. The old one stays merged."},
     {t:"It changes the site back at once, with no review", why:"The revert is a pull request, so it can be checked before you merge it."}
   ]},
   /* ---- Lesson 10 · Keeping a repository clean and safe ---- */
   {id:"t2u7-q44", lesson:"t2u7-l10", level:3, q:"Ana committed `.env` with an API key last month, and only now adds `.env` to `.gitignore`. Is the key now protected?", options:[
     {t:"No: it’s still in the history", ok:true, why:"`.gitignore` doesn’t affect already-tracked files, and the key is in the history. She must revoke the key, then `git rm --cached .env` and commit. Revocation stops misuse; untracking stops future commits of the file."},
     {t:"Yes: ignoring the file removes it from history", why:"Ignoring never changes history. It doesn’t even stop tracking an already-tracked file."},
     {t:"Yes, as long as the repository is private", why:"Anyone with access, and any clone, still has the key. It should be changed."},
     {t:"No, but deleting the repository’s README fixes it", why:"The README is unrelated."}
   ]},
   {id:"t2u7-q45", lesson:"t2u7-l10", level:2, q:"Which `.gitignore` line ignores a whole folder called `drafts`?", options:[
     {t:"`drafts/`", ok:true, why:"A trailing slash matches a folder (and everything in it)."},
     {t:"`#drafts`", why:"`#` starts a comment, so this line does nothing."},
     {t:"`!drafts`", why:"`!` re-includes a path that an earlier pattern excluded; it doesn’t ignore it."},
     {t:"`drafts.txt`", why:"That matches a file named `drafts.txt`, not the folder."}
   ]},
   {id:"t2u7-q47", lesson:"t2u7-l10", level:3, q:"Dmitri pushed an access token to his public repository three months ago. Which step **may not be needed at all**?", options:[
     {t:"Rewriting the history to remove the token", ok:true, why:"GitHub’s guidance: once the token is canceled, it is useless, and that may be enough. Rewriting history is hard and doesn’t reach copies others made."},
     {t:"Canceling the token and making a new one", why:"This is always needed, and it comes first. After three months in public, assume it was copied."},
     {t:"Checking the service for use he doesn’t recognize", why:"Needed: someone may have used the token while it was public."},
     {t:"Removing the token from his files and committing", why:"Needed, so the next commits don’t carry a secret, even an old one."}
   ]},
   {id:"t2u7-q48", lesson:"t2u7-l10", level:2, q:"Hana wants anyone to reuse her game’s code freely, as long as they keep her name in the copyright notice. What should she add to her public repository?", options:[
     {t:"A `LICENSE` file with a permissive license, such as MIT", ok:true, why:"The MIT license allows almost any reuse, as long as the copyright notice is kept. Without a license, normal copyright applies."},
     {t:"Nothing: public repositories may be reused by anyone", why:"Public means visible. Without a license, others may view and fork it on GitHub, but not reuse the code."},
     {t:"A `.gitignore` file that lists her code files", why:"`.gitignore` tells Git which files to leave out. It says nothing about who may reuse the code."},
     {t:"Make the repository private", why:"That would stop others from seeing the code at all, the opposite of what she wants."}
   ]},
   {id:"t2u7-q50", lesson:"t2u7-l10", level:2, q:"Which file is best listed in `.gitignore`?", options:[
     {t:"`Thumbs.db`, made automatically by Windows", ok:true, why:"Operating-system clutter means nothing to the project and changes constantly."},
     {t:"`index.html`", why:"Your site’s home page belongs in the repository."},
     {t:"`.gitignore`", why:"Commit it, so everyone shares the same ignore rules."},
     {t:"`LICENSE`", why:"The license should be committed so everyone can read it."}
   ]},
   {id:"t2u7-q61", lesson:"t2u7-l10", level:2, q:"Kenji keeps a real API key in `.env`, which is listed in `.gitignore`. Why does he also commit a file called `.env.example`?", options:[
     {t:"It shows others which settings they need, with made-up values instead of real secrets", ok:true, why:"Teammates copy it to their own `.env` and add their own keys. No real secret is ever committed."},
     {t:"It is a backup of the real key, in case he loses `.env`", why:"Then the real key would be in the repository. The example must hold made-up values only."},
     {t:"Git needs it before `.gitignore` works", why:"`.gitignore` works on its own. The example file is for people."},
     {t:"It hides `.env` from GitHub’s push protection", why:"It hides nothing. It is a harmless example file."}
   ]}
  ]
});
